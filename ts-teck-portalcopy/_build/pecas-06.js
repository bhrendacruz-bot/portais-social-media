/* Task [06][CA] · Conteúdo de prova para o esquenta (eKyte 10793312) */
const D06 = '[06][CA] Conteúdo de prova do esquenta: fábrica de 32 mil m², 35 anos, TOP Fornecedor Cyrela';
const V = (secoes) => [{ data: '2026-10-27', nota: '', secoes }];
const CANAL_POST = 'Instagram e Facebook · feed';
const OBS_VIDEO = 'Usar vídeos do time interno de videomaker da TS Teck (fábrica, equipe e equipamento reais). Nada de imagem de IA com equipamento que não existe. Cores: preto, vermelho, cinza e branco.';

module.exports = [
  /* ================= POSTS ================= */
  {
    id: 'o1-fabrica', tipo: 'organico', rascunho: false, entrega: '2026-11-03',
    titulo: 'Post 1 · Fábrica de 32 mil m² (Reels)',
    contexto: {
      demanda: D06,
      situacao: 'Quem compra equipamento pesado tem medo de fornecedor que atrasa ou some depois da venda.',
      mecanismo: 'Mostrar o tamanho e o funcionamento da fábrica: quem fabrica tem peça, equipe e prazo.',
      resultado: 'Confiança antes da oferta e entrada na Lista Black.',
      objetivo: 'Prova (esquenta) · post marcado para impulsionamento ★',
      canal: CANAL_POST + ' · Reels 9:16, 20 a 30s · 03/11',
      observacao: OBS_VIDEO
    },
    versoes: V([
      { nome: 'Capa do Reels', texto: '32 mil m² de fábrica. Por dentro.' },
      { nome: 'Cena 1 (0 a 3s)', texto: 'Texto na tela: "Isso aqui é uma fábrica de 32 mil m²."\nCena: Drone ou plano aberto entrando no galpão, com a linha de produção em movimento.' },
      { nome: 'Cena 2 (3 a 10s)', texto: 'Texto na tela: "Aqui nascem elevadores de cremalheira, mini gruas, escoras e andaimes."\nCena: Cortes rápidos de solda, corte de tubo, pintura e montagem de uma torre de elevador.' },
      { nome: 'Cena 3 (10 a 18s)', texto: 'Texto na tela: "Quando sua obra precisa de peça, ela não vem de longe. Sai daqui."\nCena: Estoque de peças organizado, alguém separando um rodízio e uma sapata.' },
      { nome: 'Cena 4 (18 a 25s)', texto: 'Texto na tela: "Em novembro, essa fábrica prepara a nossa primeira Black."\nCena: Equipe olhando para a câmera, luzes do galpão apagando com só a marca acesa em vermelho.' },
      { nome: 'Cena final', texto: 'Texto na tela: "Lista Black · condições em 09/11, às 18h · link na bio"' },
      { nome: 'Legenda', limite: 125, dica: true, texto: 'São 32 mil m² onde a gente fabrica cada elevador, mini grua, escora e andaime que vai para a sua obra. É por isso que a peça de reposição não demora e a manutenção é feita por quem conhece o equipamento por dentro.\n\nEm novembro, essa fábrica prepara a primeira Black da TS Teck. Quem entrar na Lista Black recebe as condições no dia 09/11, às 18h, antes de todo mundo. O link está na bio.\n\n#tsteck #construcaocivil #engenhariacivil #elevadordecremalheira #escorametalica' }
    ])
  },
  {
    id: 'o2-35-anos', tipo: 'organico', rascunho: false, entrega: '2026-11-05',
    titulo: 'Post 2 · 35 anos de fábrica própria (carrossel)',
    contexto: {
      demanda: D06,
      situacao: 'O mercado tem muito fornecedor novo e concorrente que só revende.',
      mecanismo: 'Contar a trajetória em números concretos: 35 anos, 5.000 obras, 32 mil m².',
      resultado: 'Autoridade e lembrança de marca antes da Black.',
      objetivo: 'Prova (esquenta) · post marcado para impulsionamento ★',
      canal: CANAL_POST + ' · carrossel 1080x1350, 6 cards · 05/11',
      observacao: 'A VALIDAR com a Ingrid: ano de fundação e marcos da linha do tempo (card 3). Se não houver foto antiga, usar a foto mais antiga disponível da fábrica. Confirmar se podemos citar Cyrela, Plano&Plano, Cury e Eztec no card 5.'
    },
    versoes: V([
      { nome: 'Card 1 (capa)', texto: '35 anos fabricando o que segura a sua obra.' },
      { nome: 'Card 2', texto: 'Antes de vender o primeiro equipamento, a TS Teck aprendeu a fabricar.\nE nunca parou.' },
      { nome: 'Card 3 · linha do tempo', texto: '[ANO DE FUNDAÇÃO] · Primeira fábrica\n[ANO] · Primeiro elevador de cremalheira\n[ANO] · Fábrica de 32 mil m²\n2026 · Mais de 5.000 obras atendidas\n(anos a validar)' },
      { nome: 'Card 4', texto: '35 anos significa: projeto, peça e manutenção feitos por quem fabrica.\nSem intermediário.' },
      { nome: 'Card 5', texto: 'Mais de 5.000 obras.\nConstrutoras como Cyrela, Plano&Plano, Cury e Eztec já subiram prédios com equipamento TS Teck.' },
      { nome: 'Card 6 (CTA)', texto: 'Para comemorar, vem aí a primeira Black da TS Teck.\nEntre na Lista Black · link na bio' },
      { nome: 'Legenda', limite: 125, dica: true, texto: '35 anos de fábrica própria. Mais de 5.000 obras atendidas. Uma fábrica de 32 mil m² que projeta, fabrica e faz a manutenção dos próprios equipamentos.\n\nEsse é o tamanho da confiança que a gente leva para cada canteiro. E é com ela que vamos fazer a nossa primeira Black, em novembro.\n\nEntre na Lista Black pelo link da bio e receba as condições antes. Qual foi a primeira obra em que você trabalhou com a TS Teck? Conta aqui. 👇' }
    ])
  },
  {
    id: 'o3-cyrela', tipo: 'organico', rascunho: false, entrega: '2026-11-07',
    titulo: 'Post 3 · TOP Fornecedor Cyrela',
    contexto: {
      demanda: D06,
      situacao: 'Quem decide a compra quer saber se outras construtoras grandes confiam no fornecedor.',
      mecanismo: 'Prova social de peso: reconhecimento de uma das maiores construtoras do país.',
      resultado: 'Credibilidade para quem está avaliando a TS Teck antes da Black.',
      objetivo: 'Prova (esquenta) · post marcado para impulsionamento ★',
      canal: CANAL_POST + ' · Reels ou estático 1080x1350 · 07/11',
      observacao: 'PENDÊNCIAS com a TS Teck: 1) nome exato e ano do reconhecimento "TOP Fornecedor Cyrela"; 2) autorização para usar o nome e o logo da Cyrela; 3) foto ou vídeo do troféu/certificado e, se possível, de equipamento em obra da Cyrela.'
    },
    versoes: V([
      { nome: 'Texto da arte / capa', opcoes: [ 'TOP Fornecedor Cyrela [ANO]. Quando a construtora escolhe, ela escolhe quem entrega.', 'Uma das maiores construtoras do Brasil nos chama de TOP Fornecedor.' ] },
      { nome: 'Roteiro (se for Reels, 15 a 20s)', texto: 'Cena 1: Close do troféu ou certificado. Texto: "TOP Fornecedor Cyrela [ANO]"\nCena 2: Elevador TS Teck em obra da Cyrela (se autorizado). Texto: "Prazo, segurança e assistência na obra."\nCena 3: Equipe da TS Teck com o reconhecimento. Texto: "Esse prêmio é de quem está no canteiro todo dia."\nCena final: "Lista Black · condições em 09/11 · link na bio"' },
      { nome: 'Legenda', limite: 125, dica: true, texto: 'Recebemos o reconhecimento de TOP Fornecedor da Cyrela [em ANO]. Para a gente, ele mostra o que mais importa numa obra: equipamento no prazo, montagem segura e assistência quando precisa.\n\nObrigado ao time que está no canteiro todos os dias, e à Cyrela pela confiança.\n\nEm novembro, essa mesma TS Teck faz a sua primeira Black. Entre na Lista Black pelo link da bio.' }
    ])
  },

  /* ================= STORIES ================= */
  {
    id: 's1-fabrica', tipo: 'story', rascunho: false, entrega: '2026-11-03',
    titulo: 'Story 1 · Bastidor da fábrica',
    contexto: { demanda: D06, objetivo: 'Prova + entrada na Lista Black', canal: 'Instagram stories · 9:16 · 3 telas · 03/11', observacao: OBS_VIDEO },
    versoes: V([
      { nome: 'Tela 1', texto: 'Vídeo: caminhando pela fábrica.\nTexto: "Você sabia que tudo que a TS Teck aluga e vende é fabricado aqui?"\nFigurinha: enquete "Sabia / Não sabia"' },
      { nome: 'Tela 2', texto: 'Vídeo: solda e montagem de uma torre.\nTexto: "São 32 mil m² de fábrica. Peça de reposição sai daqui, não de longe."' },
      { nome: 'Tela 3', texto: 'Vídeo: galpão com luz apagando e a marca em vermelho.\nTexto: "Em novembro, essa fábrica prepara a primeira Black da TS Teck. Condições em 09/11, às 18h."\nFigurinha: link "Entrar na Lista Black" (tsteckequipamentos.com.br/black)' }
    ])
  },
  {
    id: 's2-35-anos', tipo: 'story', rascunho: false, entrega: '2026-11-05',
    titulo: 'Story 2 · 35 anos em números',
    contexto: { demanda: D06, objetivo: 'Prova + interação', canal: 'Instagram stories · 9:16 · 3 telas · 05/11', observacao: 'Repostar o carrossel do Post 2 na tela 3.' },
    versoes: V([
      { nome: 'Tela 1', texto: 'Foto antiga da fábrica (ou a mais antiga disponível).\nTexto: "Quantos anos você acha que a TS Teck tem?"\nFigurinha: quiz "15 / 25 / 35"' },
      { nome: 'Tela 2', texto: 'Foto atual da fábrica.\nTexto: "35 anos. Mais de 5.000 obras. 32 mil m² de fábrica."' },
      { nome: 'Tela 3', texto: 'Repost do carrossel "35 anos".\nTexto: "E para comemorar, vem aí a primeira Black."\nFigurinha: contagem regressiva "Lista Black: 09/11, 18h"' }
    ])
  },
  {
    id: 's3-cyrela', tipo: 'story', rascunho: false, entrega: '2026-11-07',
    titulo: 'Story 3 · Reconhecimento Cyrela',
    contexto: { demanda: D06, objetivo: 'Prova social + entrada na Lista Black', canal: 'Instagram stories · 9:16 · 3 telas · 07/11', observacao: 'Mesmas pendências do Post 3 (nome, ano e autorização da Cyrela).' },
    versoes: V([
      { nome: 'Tela 1', texto: 'Close do troféu ou certificado.\nTexto: "Esse reconhecimento tem um significado especial para a gente."' },
      { nome: 'Tela 2', texto: 'Equipamento TS Teck em obra.\nTexto: "TOP Fornecedor Cyrela [ANO]: prazo, segurança e assistência na obra."' },
      { nome: 'Tela 3', texto: 'Equipe com o reconhecimento.\nTexto: "Faltam 2 dias para as condições da Lista Black."\nFigurinha: link "Entrar na Lista Black" + contagem regressiva para 09/11, 18h' }
    ])
  }
];
