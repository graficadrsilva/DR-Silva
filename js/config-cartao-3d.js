/* =====================================================================
   CARTÕES DE VISITA EM 3D: CAMINHOS DOS ARQUIVOS
   Para trocar uma imagem, substitua o arquivo mantendo o nome, ou mude o caminho aqui.
   ATENÇÃO: abra o site por um servidor (por exemplo, npm run dev).
   Abrindo o HTML direto pelo arquivo, o navegador bloqueia texturas e HDRI.
   ===================================================================== */
window.CARTAO_3D={
  // Iluminação e reflexos (HDRI): .hdr (recomendado) ou imagem .jpg/.png equirretangular (2:1)
  hdri:'imagens/hdri/estudio.hdr',
  hdriForca:1.0,      // intensidade dos reflexos (0 a 3)
  hdriAutoAjuste:true,// true = mantém o mesmo brilho com qualquer HDRI
  exposicao:1.0,      // brilho geral da cena

  // Arte do cartão (proporção 9 x 5 cm, ex.: 1024 x 569 px)
  arteFrente:'imagens/cartao/arte-frente.png',
  arteVerso:'imagens/cartao/arte-verso.png',

  // Normal maps (azulados). Fosca = papel sem verniz; lisa = área com verniz.
  normalFosca:'imagens/cartao/normal-fosca.png',
  normalLisa:'imagens/cartao/normal-lisa.png',
  forcaNormalFosca:1.0,   // relevo do papel (0 a 1)
  forcaNormalLisa:0.6,    // relevo do verniz (0 a 1)

  // Máscara do verniz localizado: branco = com verniz, preto = sem verniz
  mascaraFrente:'imagens/cartao/mascara-verniz-frente.png',
  mascaraVerso:'imagens/cartao/mascara-verniz-verso.png',

  // Rugosidade: 0 = espelho, 1 = totalmente fosco
  rugosidadeFosca:0.85,
  rugosidadeLisa:0.08,

  // Sombra e fundo
  sombra:true,          // sombra do cartão atrás dele
  forcaSombra:0.2,      // 0 a 1
  versoMesmosCantos:true, // true = verso com os cantos arredondados nas mesmas posições da frente
  tempoMinimoCarregamento:2000, // tempo mínimo da animação de carregamento, em milissegundos
  hdriFundo:false       // true = mostra o HDRI como fundo (bom para conferir se ele carregou)
};
