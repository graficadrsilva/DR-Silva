// Carrossel de vídeos: passa sozinho quando o vídeo termina e pode ser arrastado.
(async () => {
  const banner = document.querySelector('.banner');
  if (!banner) return;
  const janela = banner.querySelector('.banner-janela');
  const pontos = banner.querySelector('.banner-pontos');
  const slides = [...janela.querySelectorAll('video')];

  let atual = 0, espera, inicioX = null, dx = 0, ocupado = false, visivel = true;
  const indice = i => (i + slides.length) % slides.length;

  function posicionar(v, x, animar) {
    v.style.transition = animar ? 'transform .5s ease' : 'none';
    v.style.transform = `translateX(${x}px)`;
    v.style.visibility = 'visible';
  }

  // Toca o vídeo atual; se não puder tocar, passa para o próximo após 6 segundos.
  function tocar() {
    clearTimeout(espera);
    if (!visivel || document.hidden || inicioX !== null) return;
    const v = slides[atual];
    v.loop = slides.length === 1;
    v.muted = true;
    const reserva = () => {
      clearTimeout(espera);
      if (v === slides[atual] && visivel && slides.length > 1) espera = setTimeout(() => ir(1), 6000);
    };
    if (v.error) return reserva();
    if (v.ended) v.currentTime = 0;
    v.play().catch(reserva);
  }

  function pausar() {
    clearTimeout(espera);
    slides[atual].pause();
  }

  function marcar() {
    [...pontos.children].forEach((b, i) => b.setAttribute('aria-current', i === atual));
  }

  // sentido: 1 = próximo, -1 = anterior
  function ir(sentido, destino = indice(atual + sentido)) {
    if (ocupado || destino === atual) return;
    ocupado = true;
    pausar();
    const w = janela.clientWidth;
    const sai = slides[atual], entra = slides[destino];
    entra.currentTime = 0;
    posicionar(entra, sentido * w + dx, false);
    entra.offsetWidth; // aplica a posição inicial antes de animar
    posicionar(sai, -sentido * w, true);
    posicionar(entra, 0, true);
    atual = destino;
    dx = 0;
    marcar();
    setTimeout(() => {
      slides.forEach((v, i) => { if (i !== atual) { v.pause(); v.style.visibility = 'hidden'; } });
      ocupado = false;
      tocar();
    }, 520);
  }

  // Liga os eventos de um vídeo e cria a bolinha dele
  function registrar(v, i) {
    v.addEventListener('ended', () => { if (v === slides[atual]) ir(1); });
    v.addEventListener('error', () => { if (v === slides[atual]) tocar(); });
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', `Vídeo ${i + 1}`);
    b.onclick = () => ir(i > atual ? 1 : -1, i);
    pontos.append(b);
  }
  posicionar(slides[0], 0, false);

  if (slides.length > 1) {
    slides.forEach(registrar);
    marcar();
    banner.querySelector('.anterior').onclick = () => ir(-1);
    banner.querySelector('.proximo').onclick = () => ir(1);

    // Arrastar com o dedo ou com o mouse
    janela.addEventListener('pointerdown', e => {
      if (ocupado || e.button !== 0) return;
      inicioX = e.clientX;
      dx = 0;
      pausar();
      janela.setPointerCapture(e.pointerId);
      janela.classList.add('arrastando');
    });
    janela.addEventListener('pointermove', e => {
      if (inicioX === null) return;
      dx = e.clientX - inicioX;
      const w = janela.clientWidth, lado = dx < 0 ? 1 : -1;
      slides.forEach((v, i) => { if (i !== atual) v.style.visibility = 'hidden'; });
      posicionar(slides[atual], dx, false);
      posicionar(slides[indice(atual + lado)], lado * w + dx, false);
    });
    const soltar = e => {
      if (inicioX === null) return;
      inicioX = null;
      janela.classList.remove('arrastando');
      const lado = dx < 0 ? 1 : -1;
      if (e.type === 'pointerup' && Math.abs(dx) > Math.min(80, janela.clientWidth * .15)) return ir(lado);
      // arrasto curto: volta para o lugar
      posicionar(slides[atual], 0, true);
      if (dx) posicionar(slides[indice(atual + lado)], lado * janela.clientWidth, true);
      dx = 0;
      tocar();
    };
    janela.addEventListener('pointerup', soltar);
    janela.addEventListener('pointercancel', soltar);
  } else {
    banner.querySelectorAll('.banner-seta').forEach(b => b.remove());
  }

  // Pausa quando o banner sai da tela ou a aba fica escondida
  new IntersectionObserver(([e]) => {
    visivel = e.isIntersecting;
    visivel ? tocar() : pausar();
  }, { threshold: .25 }).observe(janela);
  document.addEventListener('visibilitychange', () => document.hidden ? pausar() : tocar());

  // Procura vídeos extras (03.mp4, 04.mp4...) até o primeiro que não abrir.
  // Carrega cada um como vídeo, o que funciona também ao abrir o index.html direto do computador.
  const abrir = src => new Promise(resolve => {
    const v = document.createElement('video');
    v.onloadedmetadata = () => resolve(v);
    v.onerror = () => resolve(null);
    Object.assign(v, { muted: true, playsInline: true, preload: 'metadata', className: 'banner-slide', src });
    v.load();
  });
  for (let n = slides.length + 1; n <= 20; n++) {
    const v = await abrir(`imagens/videos/${String(n).padStart(2, '0')}.mp4`);
    if (!v) break;
    janela.append(v);
    slides.push(v);
    registrar(v, slides.length - 1);
  }
})();
