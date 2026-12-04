/* Task [03][CA] · Criativos da Black: C1 Lista Black, C2 Reposição e C3 Escoras e Elevador (eKyte 10793335) */
const R = 'Válido de 10/11 a 30/11/2026, até 23h59, ou enquanto durar o estoque. Sem prorrogação.';
const D03 = '[03][CA] Criativos da Black: C1 Lista Black, C2 Reposição e C3 Escoras e Elevador';
const FUNDO = 'linear-gradient(160deg,#0B0B0B 30%,#B3001B)';
const V = (secoes) => [{ data: '2026-10-27', nota: '', secoes }];
const VISUAL = 'Usar o KV da Black (tarefa de KV deste projeto): fundo preto, vermelho TS Teck, cinza e branco. Nada de laranja, nada de azul com vermelho. Foto real do equipamento (em obra ou em fundo branco tratado). Sem imagem de IA de equipamento.';

module.exports = [
  /* ================= C1 · VÍDEO DA FÁBRICA ================= */
  {
    id: 'c1-video-fabrica', tipo: 'motion', rascunho: false, entrega: '2026-11-03',
    titulo: 'C1 · Vídeo da fábrica chamando para a Lista Black',
    contexto: {
      demanda: D03,
      situacao: 'Quem nunca comprou da TS Teck não sabe que ela fabrica. E ninguém sabe ainda que vai ter Black.',
      mecanismo: 'A fábrica é a prova. O convite é simples: entrar na lista e ver as condições 14 horas antes.',
      resultado: '150 cadastros na Lista Black até 09/11.',
      objetivo: 'Cadastros (anúncio Meta · Lista Black, 03 a 09/11)',
      canal: 'Feed 4:5 (1080x1350) e stories/Reels 9:16 (1080x1920) · 15 a 20s',
      observacao: 'Funciona sem som: todo texto aparece na tela. Usar imagens do videomaker interno da TS Teck. Na versão story, deixar o CTA acima da área do botão do Instagram. ' + VISUAL
    },
    versoes: V([
      { nome: 'Referência', texto: 'Ritmo de bastidor industrial: cortes rápidos, som de fábrica (opcional) e virada para o preto da Black no final.' },
      { nome: '0 a 3s', texto: 'Texto na tela: "Novembro vai ser preto na TS Teck."\nCena: Faísca de solda em close, câmera lenta.' },
      { nome: '3 a 8s', texto: 'Texto na tela: "Direto de uma fábrica de 32 mil m²..."\nCena: Plano aberto do galpão, torres de elevador e lotes de escoras.' },
      { nome: '8 a 13s', texto: 'Texto na tela: "...condições em elevador, mini grua, escoras e acessórios."\nCena: 4 cortes de 1s, um por produto, com o nome embaixo.' },
      { nome: '13 a 17s', texto: 'Texto na tela: "Quem está na Lista Black vê primeiro: 09/11, às 18h."\nCena: As luzes do galpão apagam; fica só a marca TS Teck em vermelho.' },
      { nome: '17 a 20s', texto: 'Texto na tela: Botão "Quero entrar na Lista Black" + "Black TS Teck · 10 a 30/11"\nCena: Fundo preto do KV com o botão pulsando uma vez.' }
    ])
  },

  /* ================= C2 · CARROSSEL DE ACESSÓRIOS ================= */
  {
    id: 'c2-carrossel-acessorios', tipo: 'carrossel', rascunho: false, entrega: '2026-11-27',
    titulo: 'C2 · Carrossel de acessórios com preço (Black Friday)',
    contexto: {
      demanda: D03,
      situacao: 'Acessório é compra rápida, mas o cliente costuma pedir orçamento e esperar. No fim de semana, ninguém atende.',
      mecanismo: 'Preço na cara, selos de pronta entrega e parcelado, estoque contado. Compra direto no site.',
      resultado: 'Pedidos de acessórios no site de 27 a 30/11.',
      objetivo: 'Compras (anúncio Meta · Black Friday, 27 a 30/11)',
      canal: 'Carrossel feed 1080x1350 (8 cards) + versão story 9:16 com os cards 1, 2, 6 e 8',
      observacao: 'A VALIDAR: preços Black (a Gabriela e a Vitória fecham os preços), conteúdo e preço do Kit Reposição Andaime, número de parcelas. Preço "de" = preço de outubro (print guardado). Itens escolhidos pelos mais vendidos nos pedidos com acessório. ' + VISUAL
    },
    versoes: V([
      { nome: 'Card 1 (capa)', texto: 'BLACK FRIDAY TS TECK\nMenor preço do ano em acessórios\nSó até 30/11, às 23h59' },
      { nome: 'Card 2 · Rodízio com trava', texto: 'Rodízio com trava\nDe R$ 95 por R$ [BLACK]\nSelos: Pronta entrega · Parcelado no cartão' },
      { nome: 'Card 3 · Sapata ajustável', texto: 'Sapata ajustável\nDe R$ [OUTUBRO] por R$ [BLACK]\nSelos: Pronta entrega · Parcelado no cartão' },
      { nome: 'Card 4 · Ancoragem', texto: 'Porca de ancoragem 5/8\nDe R$ 9,20 por R$ [BLACK]\nBarra e flange de ancoragem também na Black\nSelo: Pronta entrega' },
      { nome: 'Card 5 · Piso, escada e diagonal', texto: 'Piso metálico 1,50 m · R$ [BLACK]\nEscada 2,00 m · R$ [BLACK]\nDiagonal 1,50 m · R$ [BLACK]\nSelo: Pronta entrega' },
      { nome: 'Card 6 · Kit Reposição Andaime', texto: 'KIT REPOSIÇÃO ANDAIME\n[4 rodízios com trava + 4 sapatas ajustáveis]\nPor R$ [BLACK]\nRestam [X] kits' },
      { nome: 'Card 7 · Prova', texto: 'Direto da fábrica\n35 anos · mais de 5.000 obras\nEstoque contado: quando acabar, acabou.' },
      { nome: 'Card 8 (CTA)', texto: 'Compre agora no site\n[Botão] Comprar acessórios\n' + R },
      { nome: 'Direcionamento visual', texto: 'Cada produto em foto real com fundo branco tratado, dentro do card preto do KV.\nPreço "de" riscado em cinza, preço Black grande em branco, selo vermelho.\nContador "restam X" com aparência de etiqueta, atualizado todo dia até 9h.' }
    ])
  },

  /* ================= C3 · ESCORA ================= */
  {
    id: 'c3-arte-escora', tipo: 'meta', rascunho: false, entrega: '2026-11-10',
    pagina: 'TS Teck', dominio: 'tsteckequipamentos.com.br', fundo: FUNDO,
    titulo: 'C3 · Peça da escora (feed e story)',
    contexto: {
      demanda: D03,
      situacao: 'Escoramento é a categoria mais comparada por preço.',
      mecanismo: 'Preço Black por faixa de quantidade + lote novo com quantidade fechada + contador.',
      resultado: 'Conversas no WhatsApp pedindo orçamento de escoras.',
      objetivo: 'Conversas no WhatsApp (anúncio Meta · Black Antecipada, 10 a 26/11)',
      canal: 'Feed 1080x1350 e story 1080x1920',
      observacao: 'A legenda deste anúncio está na peça "C3 · Escoras e andaime · anúncio da Black Antecipada". Não citar origem das escoras. ' + VISUAL
    },
    versoes: V([
      { nome: 'Headline (na arte)', chave: 'arteTitulo', opcoes: [ 'Escoras do lote novo com preço Black.', 'Quanto mais escoras, melhor o preço.' ] },
      { nome: 'Sub (na arte)', chave: 'arteSub', texto: 'Preço por faixa de quantidade. Orçamento por escrito, válido até 30/11.' },
      { nome: 'Selo (na arte)', chave: 'arteSelo', texto: 'Lote fechado · restam [X]%' },
      { nome: 'Botão (na arte)', chave: 'arteCta', texto: 'Pedir orçamento no WhatsApp' },
      { nome: 'Rodapé (na arte)', texto: R },
      { nome: 'Direcionamento visual', texto: 'Foto real de escoras metálicas montadas sob laje (ou lote empilhado na fábrica).\nSelo "restam X%" como barra de progresso vermelha.\nVersão story: headline no topo, foto no meio, botão acima da área de resposta.' }
    ])
  },

  /* ================= C3 · ELEVADOR ================= */
  {
    id: 'c3-arte-elevador', tipo: 'meta', rascunho: false, entrega: '2026-11-10',
    pagina: 'TS Teck', dominio: 'tsteckequipamentos.com.br', fundo: FUNDO,
    titulo: 'C3 · Peça do elevador (feed e story)',
    contexto: {
      demanda: D03,
      situacao: 'Elevador é o produto de maior valor e o que mais trava na decisão.',
      mecanismo: 'Condição à escolha + montagens limitadas em dez/jan + bônus para quem fecha antes.',
      resultado: 'Conversas no WhatsApp com quem tem obra começando.',
      objetivo: 'Conversas no WhatsApp (anúncio Meta · Black Antecipada, 10 a 26/11)',
      canal: 'Feed 1080x1350 e story 1080x1920',
      observacao: 'A legenda deste anúncio está na peça "C3 · Elevador e Mini Grua · anúncio da Black Antecipada". Não dizer que o elevador "não para" ou "não quebra". ' + VISUAL
    },
    versoes: V([
      { nome: 'Headline (na arte)', chave: 'arteTitulo', opcoes: [ 'Elevador de cremalheira com condição Black à sua escolha.', 'Sua obra começa em dezembro? Garanta a montagem agora.' ] },
      { nome: 'Sub (na arte)', chave: 'arteSub', texto: 'Montagem e treinamento inclusos, entrada mais parcelas ou preço de 2026 para 2027. Você escolhe.' },
      { nome: 'Selo (na arte)', chave: 'arteSelo', texto: 'Só [N] montagens em dez/jan' },
      { nome: 'Botão (na arte)', chave: 'arteCta', texto: 'Falar com um consultor' },
      { nome: 'Rodapé (na arte)', texto: R },
      { nome: 'Direcionamento visual', texto: 'Foto real de elevador TS Teck instalado em fachada de prédio em obra, céu ao fundo (azul só no céu).\nSelo de montagens como etiqueta vermelha.\nSe a Gabriela não validar as 3 condições, a sub vira: "Condição Black à sua escolha. Válida até 30/11."' }
    ])
  }
];
