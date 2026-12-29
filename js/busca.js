// Busca flexível: ignora acentos, aceita pedaços e finais de palavras, qualquer ordem e pequenos erros.
window.Busca = (() => {
  const VAZIAS = ['de', 'da', 'do', 'das', 'dos', 'para', 'pra', 'com', 'em', 'e', 'o', 'a', 'um', 'uma'];
  // Palavras que o cliente usa e que valem como outra
  const SINONIMOS = { cx: 'caixa', camiseta: 'camisa', blusa: 'camisa', copo: 'caneca', travesseiro: 'almofada', placa: 'plac' };
  const limpa = t => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

  // quantas letras precisam mudar para o termo virar o começo (ou o fim) da palavra
  function distancia(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[a.length][b.length];
  }
  function parecido(termo, palavra) {
    if (termo.length < 4 || /\d/.test(termo)) return false;
    const folga = termo.length >= 8 ? 2 : 1;
    for (let n = termo.length - folga; n <= termo.length + folga; n++)
      if (distancia(termo, palavra.slice(0, n)) <= folga || distancia(termo, palavra.slice(-n)) <= folga) return true;
    return false;
  }
  function pontoTermo(termo, titulo, extra) {
    const formas = [termo, SINONIMOS[termo], termo.length > 3 ? termo.replace(/(oes|es|s)$/, '') : null].filter(Boolean);
    let melhor = 0;
    for (const f of formas) {
      if ((' ' + titulo).includes(' ' + f)) return 4;
      if (titulo.includes(f)) melhor = Math.max(melhor, 3);
      else if (f.length > 2 && extra.includes(f)) melhor = Math.max(melhor, 1);
    }
    if (!melhor && titulo.split(' ').some(p => parecido(termo, p))) melhor = 2;
    return melhor;
  }
  // 0 = não combina; quanto maior, melhor o resultado
  function pontos(consulta, titulo, extra = '') {
    let termos = limpa(consulta).split(' ').filter(Boolean);
    const uteis = termos.filter(t => !VAZIAS.includes(t));
    if (uteis.length) termos = uteis;
    const t = limpa(titulo), x = limpa(extra);
    let total = 0;
    for (const termo of termos) {
      const p = pontoTermo(termo, t, x);
      if (!p) return 0;
      total += p;
    }
    return total || 1;
  }
  return { pontos };
})();
