// Listas de seleção com visual próprio. O <select> original continua guardando o valor.
(() => {
  const prontos = new Map();
  let aberta = null;

  function fechar() {
    if (!aberta) return;
    aberta.lista.hidden = true;
    aberta.botao.setAttribute('aria-expanded', 'false');
    aberta = null;
  }

  // "Nome: R$ 10,00" vira nome à esquerda e preço à direita
  function preencher(el, texto) {
    const m = texto.match(/^(.*): (R\$.*)$/);
    const nome = document.createElement('span');
    nome.textContent = m ? m[1] : texto;
    el.replaceChildren(nome);
    if (m) {
      const preco = document.createElement('b');
      preco.textContent = m[2];
      el.append(preco);
    }
  }

  function montar(select) {
    if (prontos.has(select)) return;
    const caixa = document.createElement('div');
    caixa.className = 'sel';
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'sel-botao';
    botao.setAttribute('aria-expanded', 'false');
    const lista = document.createElement('div');
    lista.className = 'sel-lista';
    lista.hidden = true;
    caixa.append(botao, lista);
    select.classList.add('sel-original');
    select.tabIndex = -1;
    select.after(caixa);
    let anterior = '';

    function atualizar() {
      const opcoes = [...select.options];
      const assinatura = opcoes.map(o => o.text).join('|') + '#' + select.selectedIndex;
      if (assinatura === anterior) return;
      anterior = assinatura;
      preencher(botao, select.selectedOptions[0]?.text || '');
      lista.replaceChildren(...opcoes.map((o, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'sel-opcao';
        b.setAttribute('aria-pressed', i === select.selectedIndex);
        preencher(b, o.text);
        b.onclick = () => {
          select.selectedIndex = i;
          fechar();
          atualizar();
          botao.focus();
          select.dispatchEvent(new Event('change', { bubbles: true }));
        };
        return b;
      }));
    }

    botao.onclick = () => {
      if (aberta?.lista === lista) return fechar();
      fechar();
      lista.hidden = false;
      botao.setAttribute('aria-expanded', 'true');
      aberta = { lista, botao, caixa };
      const marcada = lista.querySelector('[aria-pressed="true"]');
      if (marcada) {
        lista.scrollTop = marcada.offsetTop - lista.clientHeight / 2;
        marcada.focus({ preventScroll: true });
      }
      lista.scrollIntoView({ block: 'nearest' });
    };

    // Teclado: setas andam pela lista, Esc fecha só a lista
    caixa.addEventListener('keydown', e => {
      if (lista.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); fechar(); botao.focus(); }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const itens = [...lista.children];
        const i = itens.indexOf(document.activeElement) + (e.key === 'ArrowDown' ? 1 : -1);
        itens[Math.max(0, Math.min(itens.length - 1, i))].focus();
      }
    });

    prontos.set(select, atualizar);
    atualizar();
  }

  function varrer() {
    document.querySelectorAll('#calc select, #cat select').forEach(montar);
    prontos.forEach((atualizar, select) => select.isConnected ? atualizar() : prontos.delete(select));
  }

  const observador = new MutationObserver(varrer);
  ['calc', 'cat'].forEach(id => {
    const el = document.getElementById(id);
    if (el) observador.observe(el, { childList: true, subtree: true });
  });
  document.addEventListener('selecao:atualizar', varrer);
  document.addEventListener('click', e => { if (aberta && !e.composedPath().includes(aberta.caixa)) fechar(); });
  varrer();
})();
