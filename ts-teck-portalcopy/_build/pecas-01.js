/* Task [01][CP] · Copy da Black de 20 dias: 3 vitrines, anúncios e régua da base (eKyte 10793304) */
const R = 'Válido de 10/11 a 30/11/2026, até 23h59, ou enquanto durar o estoque. Sem prorrogação.';
const D01 = '[01][CP] Copy da Black: vitrines, anúncios Meta e Google, e-mails e WhatsApp';
const FUNDO = 'linear-gradient(160deg,#0B0B0B 30%,#B3001B)';
const META = { pagina: 'TS Teck', dominio: 'tsteckequipamentos.com.br', fundo: FUNDO };
const V = (secoes, data) => [{ data: data || '2026-10-27', nota: '', secoes }];
const CD = (dias) => '{COUNTDOWN(2026/11/30 23:59:00,' + dias + ')}';

module.exports = [
  /* ================= META ADS (legenda, título, descrição) ================= */
  Object.assign({
    id: 'c1-meta-lista-black', tipo: 'meta', rascunho: false, entrega: '2026-11-03',
    titulo: 'C1 · Lista Black · anúncio do vídeo da fábrica',
    contexto: {
      demanda: D01,
      situacao: 'A Black não tem peça pronta e quem compra equipamento ainda não sabe que vai ter condição em novembro.',
      mecanismo: 'Mostrar a fábrica (prova) e trocar a oferta por um benefício simples: entrar na lista e receber as condições 14 horas antes do mercado.',
      resultado: '150 cadastros na Lista Black até 09/11.',
      objetivo: 'Cadastros na página /black',
      publico: 'Clientes, públicos parecidos, construtoras, engenheiros e compras (SP e estados atendidos)',
      canal: 'Meta Ads · 03 a 09/11 · vídeo da fábrica (C1) no feed e nos stories',
      observacao: 'A arte e o roteiro do vídeo estão na peça "C1 · Vídeo da fábrica" (grupo Vídeos).'
    },
    versoes: V([
      { nome: 'Legenda', chave: 'principal', limite: 125, dica: true, opcoes: [
        'Novembro vai ser preto na TS Teck. Entre na Lista Black e receba as condições de elevador, mini grua, escoras e acessórios no dia 09/11, às 18h, 14 horas antes de todo mundo. O cadastro leva 30 segundos.',
        'Uma fábrica de 32 mil m² preparando a maior Black da nossa história. Quem está na Lista Black recebe as condições primeiro, no dia 09/11, às 18h. Cadastre-se e saia na frente.'
      ] },
      { nome: 'Título', chave: 'titulo', limite: 40, dica: true, texto: 'Entre na Lista Black TS Teck' },
      { nome: 'Descrição', chave: 'descricao', limite: 30, dica: true, texto: 'Condições 14h antes do mercado' },
      { nome: 'Botão (CTA)', chave: 'cta', texto: 'Cadastre-se' }
    ])
  }, META),

  Object.assign({
    id: 'c3-meta-elevador', tipo: 'meta', rascunho: false, entrega: '2026-11-10',
    titulo: 'C3 · Elevador e Mini Grua · anúncio da Black Antecipada',
    contexto: {
      demanda: D01,
      situacao: 'O ticket alto (Elevador e Mini Grua) foi a maior trava de conversão do Q3. Muita gente para em "só consulta de preço".',
      mecanismo: 'Dar um motivo real para decidir agora: condição à escolha, montagens limitadas em dez/jan e bônus para quem fecha antes.',
      resultado: 'Conversas no WhatsApp com quem tem obra para começar.',
      objetivo: 'Conversas no WhatsApp',
      publico: 'Construtoras, engenheiros, compras, visitantes do site e Lista Black',
      canal: 'Meta Ads · 10 a 26/11 · peça do elevador (C3) no feed e nos stories',
      observacao: 'A VALIDAR com a Gabriela: quais condições entram (montagem e treinamento, entrada mais parcelas, preço 2026 para 2027), número de montagens e bônus.'
    },
    versoes: V([
      { nome: 'Legenda', chave: 'principal', limite: 125, dica: true, opcoes: [
        'Black Antecipada TS Teck: elevador de cremalheira e mini grua com uma condição Black à sua escolha. As montagens de dezembro e janeiro são limitadas, e quem fecha até 16/11 ainda leva um bônus. Fale com um consultor e atualize seu orçamento.\n\n' + R,
        'Sua obra começa em dezembro ou janeiro? Temos [N, a validar] datas de montagem de elevador e mini grua para esse período, com condição Black à sua escolha. Garanta a sua antes que as datas acabem.\n\n' + R
      ] },
      { nome: 'Título', chave: 'titulo', limite: 40, dica: true, texto: 'Elevador e Mini Grua com condição Black' },
      { nome: 'Descrição', chave: 'descricao', limite: 30, dica: true, texto: 'Montagens limitadas em dez/jan' },
      { nome: 'Botão (CTA)', chave: 'cta', texto: 'Enviar mensagem' }
    ])
  }, META),

  Object.assign({
    id: 'c3-meta-escoras', tipo: 'meta', rascunho: false, entrega: '2026-11-10',
    titulo: 'C3 · Escoras e andaime · anúncio da Black Antecipada',
    contexto: {
      demanda: D01,
      situacao: '"Preço" e "concorrente mais barato" somam 123 perdas no CRM. Escoramento é a categoria mais comparada no Google.',
      mecanismo: 'Preço Black por faixa de quantidade, lote novo com quantidade fechada e contador "restam X".',
      resultado: 'Orçamentos de escoras e andaime com validade até 30/11.',
      objetivo: 'Conversas no WhatsApp',
      publico: 'Construtoras, engenheiros, compras, clientes de escora e andaime, visitantes do site',
      canal: 'Meta Ads · 10 a 26/11 · peça da escora (C3) no feed e nos stories',
      observacao: 'A VALIDAR até 24/10: regra de desconto das escoras (depois do custo de importação), tamanho do lote e condição de locação para obras de jan/fev. Não citar origem das escoras.'
    },
    versoes: V([
      { nome: 'Legenda', chave: 'principal', limite: 125, dica: true, opcoes: [
        'Escoras metálicas do lote novo com preço Black por faixa de quantidade. O lote tem quantidade fechada: quando acabar, acabou. Peça seu orçamento no WhatsApp e receba a condição por escrito, válida até 30/11.\n\n' + R,
        'Vai escorar laje em dezembro ou janeiro? Garanta agora as escoras do lote novo com preço Black. Quanto maior a quantidade, melhor a faixa. Orçamento por escrito, válido até 30/11.\n\n' + R
      ] },
      { nome: 'Título', chave: 'titulo', limite: 40, dica: true, texto: 'Escoras do lote novo com preço Black' },
      { nome: 'Descrição', chave: 'descricao', limite: 30, dica: true, texto: 'Lote fechado. Restam [X]' },
      { nome: 'Botão (CTA)', chave: 'cta', texto: 'Enviar mensagem' }
    ])
  }, META),

  Object.assign({
    id: 'c2-meta-reposicao', tipo: 'meta', rascunho: false, entrega: '2026-11-27',
    titulo: 'C2 · Reposição · anúncio do carrossel da Black Friday',
    contexto: {
      demanda: D01,
      situacao: 'Rodízio, piso, sapata e porca de ancoragem são os itens que mais aparecem nos 108 pedidos com acessório.',
      mecanismo: 'Menor preço do ano, pronta entrega e parcelado no cartão, só por 4 dias e com estoque contado.',
      resultado: 'Compras no site sem precisar de vendedor (inclusive no fim de semana).',
      objetivo: 'Compras de acessórios no site',
      publico: 'Clientes de escora e andaime, visitantes do site e Lista Black',
      canal: 'Meta Ads · 27 a 30/11 · carrossel de acessórios (C2)',
      observacao: 'A VALIDAR: preços Black de cada item e número de parcelas (Santander/Getnet, até 31/10). Se o pagamento online não estiver pronto, o botão vira "Comprar pelo WhatsApp".'
    },
    versoes: V([
      { nome: 'Legenda', chave: 'principal', limite: 125, dica: true, opcoes: [
        'Black Friday TS Teck: rodízio, sapata, piso, escada e ancoragem com o menor preço do ano. Pronta entrega, direto da fábrica, e parcelado no cartão. Só até segunda, 30/11, às 23h59, e o estoque é contado.\n\n' + R,
        'Hora de trocar a sapata gasta e o rodízio que não trava. Na Black Friday TS Teck, os acessórios de reposição estão com o menor preço do ano, em pronta entrega. 4 dias, estoque contado.\n\n' + R
      ] },
      { nome: 'Título', chave: 'titulo', limite: 40, dica: true, texto: 'Menor preço do ano em acessórios' },
      { nome: 'Descrição', chave: 'descricao', limite: 30, dica: true, texto: 'Só até 30/11, às 23h59' },
      { nome: 'Botão (CTA)', chave: 'cta', texto: 'Comprar agora' }
    ])
  }, META),

  /* ================= GOOGLE SEARCH ================= */
  {
    id: 'g-acessorios', tipo: 'google', rascunho: false, entrega: '2026-11-27',
    titulo: 'Search · Acessórios de reposição',
    contexto: {
      demanda: D01,
      situacao: 'Busca de quem já sabe o que quer: sapata, rodízio, barra de ancoragem.',
      mecanismo: 'Menor preço do ano + pronta entrega + contagem regressiva até o fim da Black.',
      objetivo: 'Compras no site',
      canal: 'Google · anúncio responsivo de pesquisa · 27 a 30/11',
      observacao: 'O título com {COUNTDOWN} é preenchido pelo Google com o tempo que falta (ex.: "Acaba em 2 dias"). Lucas confere o formato na configuração. Usar no máximo 1 título de contagem por anúncio.'
    },
    versoes: V([
      { nome: 'Título 1', chave: 'titulo', limite: 30, texto: 'Black Friday TS Teck' },
      { nome: 'Título 2', chave: 'titulo', limite: 30, texto: 'Menor Preço do Ano em Peças' },
      { nome: 'Título 3', chave: 'titulo', limite: 30, texto: 'Rodízio com Trava e Sapata' },
      { nome: 'Título 4', limite: 30, texto: 'Barra e Porca de Ancoragem' },
      { nome: 'Título 5', limite: 30, texto: 'Pronta Entrega da Fábrica' },
      { nome: 'Título 6', limite: 30, texto: 'Kit Reposição Andaime' },
      { nome: 'Título 7', limite: 30, texto: 'Só Até 30/11, às 23h59' },
      { nome: 'Título 8', limite: 30, texto: 'Fábrica Própria há 35 Anos' },
      { nome: 'Título 9 (se o parcelamento for confirmado)', limite: 30, texto: 'Parcele no Cartão' },
      { nome: 'Título 10 · contagem regressiva', texto: 'Acaba em ' + CD(4) },
      { nome: 'Descrição 1', chave: 'descricao', limite: 90, texto: 'Rodízio, sapata, piso, escada e ancoragem com o menor preço do ano. Compre no site.' },
      { nome: 'Descrição 2', chave: 'descricao', limite: 90, texto: 'Pronta entrega, direto da fábrica. Estoque contado: quando acabar, a oferta termina.' },
      { nome: 'Descrição 3', limite: 90, texto: 'Kit Reposição Andaime com preço fechado. Black Friday só até segunda, 30/11, 23h59.' },
      { nome: 'Descrição 4', limite: 90, texto: '35 anos de fábrica própria e mais de 5.000 obras atendidas. Compre de quem fabrica.' }
    ])
  },
  {
    id: 'g-escoras', tipo: 'google', rascunho: false, entrega: '2026-11-10',
    titulo: 'Search · Escoras e andaime',
    contexto: {
      demanda: D01,
      situacao: 'Categoria com leilão disputado no Google e muita comparação de preço.',
      mecanismo: 'Preço Black por faixa, lote novo fechado e orçamento por escrito até 30/11.',
      objetivo: 'Orçamentos de escoras e andaime',
      canal: 'Google · anúncio responsivo de pesquisa · 10 a 30/11',
      observacao: 'Não citar origem das escoras. Faixas de quantidade e tamanho do lote a validar até 24/10.'
    },
    versoes: V([
      { nome: 'Título 1', chave: 'titulo', limite: 30, texto: 'Escoras Metálicas Black' },
      { nome: 'Título 2', chave: 'titulo', limite: 30, texto: 'Escora com Preço Black' },
      { nome: 'Título 3', chave: 'titulo', limite: 30, texto: 'Andaime Tubular Black TS Teck' },
      { nome: 'Título 4', limite: 30, texto: 'Lote Novo de Escoras' },
      { nome: 'Título 5', limite: 30, texto: 'Preço por Faixa de Quantidade' },
      { nome: 'Título 6', limite: 30, texto: 'Orçamento Válido Até 30/11' },
      { nome: 'Título 7', limite: 30, texto: 'Fabricante com 35 Anos' },
      { nome: 'Título 8', limite: 30, texto: 'Venda e Locação de Escoras' },
      { nome: 'Título 9', limite: 30, texto: 'Peça Seu Orçamento Hoje' },
      { nome: 'Título 10 · contagem regressiva', texto: 'Black Acaba em ' + CD(5) },
      { nome: 'Descrição 1', chave: 'descricao', limite: 90, texto: 'Escoras do lote novo com preço Black por faixa de quantidade. Lote com quantidade fechada.' },
      { nome: 'Descrição 2', chave: 'descricao', limite: 90, texto: 'Orçamento com validade por escrito até 30/11. Fale com um consultor e garanta a condição.' },
      { nome: 'Descrição 3', limite: 90, texto: 'Fábrica própria de 32 mil m² e mais de 5.000 obras atendidas. Escoramento de quem fabrica.' },
      { nome: 'Descrição 4', limite: 90, texto: 'Black Antecipada até 26/11, com bônus para quem fecha antes. Peça seu orçamento agora.' }
    ])
  },
  {
    id: 'g-elevador', tipo: 'google', rascunho: false, entrega: '2026-11-10',
    titulo: 'Search · Elevador de cremalheira e Mini Grua',
    contexto: {
      demanda: D01,
      situacao: 'Elevador e Mini Grua são 89% da receita de 2026, com venda típica de R$ 126,9 mil. Quem busca já tem obra.',
      mecanismo: 'Condição Black à escolha, montagens limitadas em dez/jan e prazo até 30/11.',
      objetivo: 'Conversas e orçamentos',
      canal: 'Google · anúncio responsivo de pesquisa · 10 a 30/11',
      observacao: 'A Descrição 2 depende da Gabriela confirmar as 3 condições. Se alguma sair, ajusto o texto.'
    },
    versoes: V([
      { nome: 'Título 1', chave: 'titulo', limite: 30, texto: 'Elevador de Cremalheira Black' },
      { nome: 'Título 2', chave: 'titulo', limite: 30, texto: 'Mini Grua com Condição Black' },
      { nome: 'Título 3', chave: 'titulo', limite: 30, texto: 'Black Antecipada TS Teck' },
      { nome: 'Título 4', limite: 30, texto: 'Condição Black à Sua Escolha' },
      { nome: 'Título 5', limite: 30, texto: 'Montagens Limitadas Dez/Jan' },
      { nome: 'Título 6', limite: 30, texto: 'Orçamento Válido Até 30/11' },
      { nome: 'Título 7', limite: 30, texto: 'Fábrica Própria de 32 mil m²' },
      { nome: 'Título 8', limite: 30, texto: 'Fabricante com 35 Anos' },
      { nome: 'Título 9', limite: 30, texto: 'Fale com um Consultor Hoje' },
      { nome: 'Título 10 · contagem regressiva', texto: 'Black Acaba em ' + CD(5) },
      { nome: 'Descrição 1', chave: 'descricao', limite: 90, texto: 'Elevador de cremalheira e Mini Grua com condição Black à sua escolha. Válido até 30/11.' },
      { nome: 'Descrição 2', chave: 'descricao', limite: 90, texto: 'Escolha: montagem e treinamento inclusos, entrada mais parcelas ou preço 2026 em 2027.' },
      { nome: 'Descrição 3', limite: 90, texto: 'Número fixo de montagens em dezembro e janeiro. Garanta já a data da sua obra.' },
      { nome: 'Descrição 4', limite: 90, texto: 'Fábrica própria de 32 mil m², 35 anos e mais de 5.000 obras. Fale com um consultor.' }
    ])
  },

  /* ================= E-MAILS (régua da base) ================= */
  {
    id: 'e1-convite-lista', tipo: 'email', rascunho: false, entrega: '2026-11-03',
    titulo: 'E-mail 1 · Convite para a Lista Black',
    contexto: {
      demanda: D01,
      situacao: 'A base (4.089 contatos) não sabe que vai ter Black.',
      mecanismo: 'Convite simples com um benefício claro: receber as condições 14 horas antes.',
      resultado: 'Cadastros na Lista Black.',
      publico: 'Envio primeiro para orçamentos em aberto (A1 e A2), depois para a base inteira',
      canal: 'E-mail · 03/11 (segunda) · remetente "Gabriela, da TS Teck"',
      observacao: 'Botão com UTM de e-mail. Meta: 25% de abertura e 2,5% de cliques.'
    },
    versoes: V([
      { nome: 'Remetente', texto: 'Gabriela, da TS Teck' },
      { nome: 'Assunto', chave: 'assunto', limite: 50, dica: true, opcoes: [ 'Novembro vai ser preto na TS Teck', '[Nome], quer ver as condições antes?' ] },
      { nome: 'Pré-cabeçalho', chave: 'preheader', limite: 90, dica: true, texto: 'Entre na Lista Black e receba tudo no dia 09/11, às 18h.' },
      { nome: 'Corpo do e-mail', texto: 'Olá, [Nome],\n\nPela primeira vez, a TS Teck vai fazer uma Black de verdade: 20 dias de condições em elevador de cremalheira, mini grua, escoras, andaime e acessórios.\n\nA campanha abre no dia 10/11. Mas quem está na Lista Black recebe as condições antes, no dia 09/11, às 18h. São 14 horas de vantagem para garantir montagem, lote e preço antes do mercado.\n\nO cadastro leva 30 segundos: nome, empresa, WhatsApp e o que você precisa.\n\n[BOTÃO] Quero entrar na Lista Black\n\nUm abraço,\nGabriela\nTS Teck Equipamentos\n\nFábrica própria de 32 mil m² · 35 anos · mais de 5.000 obras atendidas' },
      { nome: 'Rodapé', texto: 'Condições válidas de 10/11 a 30/11/2026, até 23h59, ou enquanto durar o estoque. Sem prorrogação. Você recebe este e-mail porque já falou com a TS Teck. Não quer mais receber? [Descadastrar].' }
    ])
  },
  {
    id: 'e2-condicoes-lista', tipo: 'email', rascunho: false, entrega: '2026-11-09',
    titulo: 'E-mail 2 · Condições liberadas para a Lista (09/11, 18h)',
    contexto: {
      demanda: D01,
      situacao: 'Quem entrou na lista espera a promessa: as condições antes de todo mundo.',
      mecanismo: 'Cumprir a promessa na hora marcada e mostrar as 3 vitrines de uma vez.',
      resultado: 'Pedidos de orçamento já na primeira manhã da Black.',
      publico: 'Só quem está na Lista Black',
      canal: 'E-mail · 09/11 (segunda), 18h · remetente "Gabriela, da TS Teck"'
    },
    versoes: V([
      { nome: 'Remetente', texto: 'Gabriela, da TS Teck' },
      { nome: 'Assunto', chave: 'assunto', limite: 50, dica: true, opcoes: [ 'Liberado para você: as condições da Black', 'Você está 14 horas na frente' ] },
      { nome: 'Pré-cabeçalho', chave: 'preheader', limite: 90, dica: true, texto: 'Elevador, mini grua, escoras e acessórios. O mercado só vê amanhã às 8h.' },
      { nome: 'Corpo do e-mail', texto: 'Olá, [Nome],\n\nComo prometido, você vê primeiro. Amanhã às 8h a Black abre para todo mundo. Até lá, as condições são só da lista:\n\nELEVADOR DE CREMALHEIRA E MINI GRUA\nCondição Black à sua escolha: [montagem e treinamento inclusos / entrada mais parcelas / preço de 2026 para entrega em 2027, a validar]. Temos [N] datas de montagem em dezembro e janeiro.\n\nESCORAS METÁLICAS E ANDAIME\nPreço Black por faixa de quantidade, com escoras do lote novo. O lote tem quantidade fechada.\n\nBÔNUS PARA QUEM FECHA ANTES\nAté 16/11: [bônus maior, a validar]. De 17 a 26/11: [bônus menor]. Depois disso, não tem bônus.\n\nACESSÓRIOS DE REPOSIÇÃO\nNa Black Friday, de 27 a 30/11, rodízio, sapata, piso, escada e ancoragem com o menor preço do ano, no site.\n\n[BOTÃO] Falar com um consultor no WhatsApp\n\nTodo orçamento sai com validade por escrito até 30/11.\n\nUm abraço,\nGabriela' },
      { nome: 'Rodapé', texto: R + ' Não combina com outras promoções.' }
    ], '2026-10-27')
  },
  {
    id: 'e3-abertura-antecipada', tipo: 'email', rascunho: false, entrega: '2026-11-10',
    titulo: 'E-mail 3 · Abriu a Black Antecipada (versão por grupo)',
    contexto: {
      demanda: D01,
      situacao: 'Cada grupo da base tem um motivo diferente para comprar agora.',
      mecanismo: 'Mesmo e-mail, primeiro parágrafo diferente para cada grupo, e um botão só.',
      resultado: 'Orçamentos atualizados com a condição Black (meta: 40 até 30/11).',
      publico: 'A (orçamentos em aberto), Clientes, C (perdeu por preço ou pagamento) e Restante',
      canal: 'E-mail · 10/11 (terça), 8h · remetente "Gabriela, da TS Teck"',
      observacao: 'Cada contato entra em um grupo só, na ordem: A, Clientes, C, Restante.'
    },
    versoes: V([
      { nome: 'Remetente', texto: 'Gabriela, da TS Teck' },
      { nome: 'Assunto', chave: 'assunto', limite: 50, dica: true, opcoes: [ 'Abriu: Black Antecipada TS Teck', 'Seu orçamento ganhou condição Black' ] },
      { nome: 'Pré-cabeçalho', chave: 'preheader', limite: 90, dica: true, texto: 'Condição Black válida até 30/11. Bônus maior para quem fecha até 16/11.' },
      { nome: 'Abertura · grupo A (orçamento em aberto)', texto: 'Olá, [Nome],\n\nSeu orçamento de [equipamento] pode ser atualizado com a condição Black, e temos [N] datas de montagem em dezembro e janeiro. Quem fecha até 16/11 ainda leva [bônus maior].' },
      { nome: 'Abertura · Clientes', texto: 'Olá, [Nome],\n\nVocê já trabalha com equipamento TS Teck. Na Black Antecipada, as escoras do lote novo estão com preço por faixa de quantidade, e elevador e mini grua têm condição Black à sua escolha.' },
      { nome: 'Abertura · grupo C (perdeu por preço ou pagamento)', texto: 'Olá, [Nome],\n\nDa última vez, a conta não fechou. Na Black, de 10 a 30/11, conseguimos uma condição diferente, e agora também parcelamos no cartão. Vale refazer a conta?' },
      { nome: 'Abertura · Restante da base', texto: 'Olá, [Nome],\n\nA Black da TS Teck começou hoje: 20 dias de condições em elevador de cremalheira, mini grua, escoras, andaime e acessórios.' },
      { nome: 'Corpo (igual para todos)', texto: 'O que está valendo:\n\n• Elevador e Mini Grua: condição Black à sua escolha e montagens limitadas em dez/jan.\n• Escoras e andaime: preço Black por faixa de quantidade, lote novo com quantidade fechada.\n• Bônus: [maior] até 16/11, [menor] de 17 a 26/11.\n• Acessórios: menor preço do ano de 27 a 30/11, no site.\n\nTodo orçamento sai com validade por escrito até 30/11.\n\n[BOTÃO] Atualizar meu orçamento no WhatsApp\n\nFábrica própria de 32 mil m², 35 anos e mais de 5.000 obras atendidas.\n\nUm abraço,\nGabriela' },
      { nome: 'Rodapé', texto: R + ' Não combina com outras promoções nem descontos já negociados.' }
    ])
  },
  {
    id: 'e4-black-friday', tipo: 'email', rascunho: false, entrega: '2026-11-27',
    titulo: 'E-mail 4 · Black Friday de acessórios',
    contexto: {
      demanda: D01,
      situacao: 'Cliente de andaime e escora sempre precisa repor peça, e muitos perderam compra por frete ou forma de pagamento.',
      mecanismo: 'Menor preço do ano, pronta entrega, parcelado e estoque contado. Compra no site, sem esperar vendedor.',
      resultado: 'Pedidos no site de 27 a 30/11.',
      publico: 'Clientes de escora e andaime primeiro, depois a base inteira',
      canal: 'E-mail · 27/11 (sexta), 8h'
    },
    versoes: V([
      { nome: 'Remetente', texto: 'Gabriela, da TS Teck' },
      { nome: 'Assunto', chave: 'assunto', limite: 50, dica: true, opcoes: [ 'Black Friday: menor preço do ano em acessórios', '4 dias para repor sapata, rodízio e ancoragem' ] },
      { nome: 'Pré-cabeçalho', chave: 'preheader', limite: 90, dica: true, texto: 'Pronta entrega, direto da fábrica. Só até segunda, 30/11, às 23h59.' },
      { nome: 'Corpo do e-mail', texto: 'Olá, [Nome],\n\nAbriu a Black Friday TS Teck. Por 4 dias, os acessórios de reposição estão com o menor preço do ano, em pronta entrega e parcelados no cartão:\n\n• Rodízio com trava: de R$ 95 por [R$ Black]\n• Sapata ajustável: de [R$] por [R$ Black]\n• Porca de ancoragem 5/8: de R$ 9,20 por [R$ Black]\n• Piso metálico 1,50 m, escada 2,00 m e diagonal 1,50 m: [preços Black]\n\nKIT REPOSIÇÃO ANDAIME\n[4 rodízios com trava e 4 sapatas ajustáveis, a validar] por [R$ Black].\n\nO estoque é contado e atualizado no site. Quando um item acabar, a oferta dele termina.\n\n[BOTÃO] Comprar acessórios\n\nNo sábado, das 9h às 13h, tem plantão no WhatsApp para tirar dúvidas.\n\nUm abraço,\nGabriela' },
      { nome: 'Rodapé', texto: R + ' Limite de 2 kits por CNPJ. Preço "de" = preço praticado em outubro de 2026.' }
    ])
  },
  {
    id: 'e5-ultimo-dia', tipo: 'email', rascunho: false, entrega: '2026-11-30',
    titulo: 'E-mail 5 · Último dia (30/11)',
    contexto: {
      demanda: D01,
      situacao: 'Quem abriu ou clicou e não comprou precisa de um aviso claro de fim.',
      mecanismo: 'Prazo real, sem prorrogação, lembrando o que acaba.',
      resultado: 'Fechamentos e compras de última hora.',
      publico: 'Quem clicou em qualquer e-mail da campanha + orçamentos Black em aberto',
      canal: 'E-mail · 30/11 (segunda), 9h'
    },
    versoes: V([
      { nome: 'Remetente', texto: 'Gabriela, da TS Teck' },
      { nome: 'Assunto', chave: 'assunto', limite: 50, dica: true, opcoes: [ 'Hoje, 23h59: acaba a Black TS Teck', 'Seu orçamento Black vence hoje' ] },
      { nome: 'Pré-cabeçalho', chave: 'preheader', limite: 90, dica: true, texto: 'Não vai ter prorrogação. Depois das 23h59, valem as condições normais.' },
      { nome: 'Corpo do e-mail', texto: 'Olá, [Nome],\n\nHoje é o último dia da Black TS Teck. À meia-noite, acaba:\n\n• A condição Black de elevador e mini grua, e as datas de montagem que ainda restam em dez/jan.\n• O preço Black das escoras do lote novo.\n• O menor preço do ano em acessórios de reposição.\n\nNão vai ter prorrogação. A regra vale para todos os clientes, e é por isso que ela é justa.\n\nSe você tem um orçamento com a gente, ele vale até hoje, 23h59.\n\n[BOTÃO] Fechar meu pedido agora\n\nUm abraço,\nGabriela' },
      { nome: 'Rodapé', texto: R }
    ])
  },

  /* ================= WHATSAPP ================= */
  {
    id: 'w-confirmacao-lista', tipo: 'whatsapp', rascunho: false, entrega: '2026-11-03',
    titulo: 'WhatsApp · Confirmação automática da Lista Black',
    contexto: { demanda: D01, objetivo: 'Confirmar o cadastro e reforçar a data', publico: 'Quem se cadastra na página /black', canal: 'WhatsApp automático · logo após o cadastro (03 a 09/11)' },
    versoes: V([{ nome: 'Mensagem', chave: 'mensagem', texto: 'Olá, [Nome]! Seu nome já está na Lista Black da TS Teck. ✅\n\nNo dia 09/11, às 18h, você recebe aqui as condições de elevador, mini grua, escoras e acessórios, 14 horas antes do mercado.\n\nSe quiser adiantar: qual equipamento você vai precisar e para quando?' }])
  },
  {
    id: 'w-lista-0911', tipo: 'whatsapp', rascunho: false, entrega: '2026-11-09',
    titulo: 'WhatsApp · Condições para a Lista (09/11, 18h)',
    contexto: { demanda: D01, objetivo: 'Cumprir a promessa da lista e abrir conversa', publico: 'Lista Black', canal: 'WhatsApp · 09/11, 18h' },
    versoes: V([{ nome: 'Mensagem', chave: 'mensagem', texto: 'Olá, [Nome]! Como prometido, você vê primeiro. 🖤\n\nAmanhã às 8h a Black TS Teck abre para todo mundo. Até lá, é só da lista:\n\n• Elevador e Mini Grua: condição Black à sua escolha e [N] montagens em dez/jan\n• Escoras: preço Black por faixa de quantidade, lote novo\n• Bônus maior para quem fecha até 16/11\n\nQuer que eu já prepare seu orçamento com a condição?' }])
  },
  {
    id: 'w-a1-elevador', tipo: 'whatsapp', rascunho: false, entrega: '2026-11-10',
    titulo: 'WhatsApp · A1 · Orçamento de Elevador ou Mini Grua (10/11)',
    contexto: { demanda: D01, situacao: '316 orçamentos de Elevador e Mini Grua em aberto. 52% de quem parou de responder voltou quando o vendedor chamou de novo.', objetivo: 'Atualizar o orçamento com a condição Black', publico: 'Orçamentos em aberto (A1 e A2)', canal: 'WhatsApp do vendedor · 10/11 · meta: todos contatados até 13/11' },
    versoes: V([{ nome: 'Mensagem', chave: 'mensagem', texto: 'Olá, [Nome], aqui é [vendedor], da TS Teck. Tudo bem?\n\nAbriu hoje a nossa Black Antecipada, e lembrei do seu orçamento de [equipamento] para a obra em [cidade].\n\nConsigo atualizar com uma condição Black à sua escolha, e ainda tenho [N] datas de montagem em dezembro e janeiro. Quem fecha até 16/11 leva também [bônus].\n\nPosso atualizar seu orçamento?' }])
  },
  {
    id: 'w-segundo-contato', tipo: 'whatsapp', rascunho: false, entrega: '2026-11-12',
    titulo: 'WhatsApp · Segundo contato (12/11)',
    contexto: { demanda: D01, objetivo: 'Retomar quem não respondeu', publico: 'A1 e A2 sem resposta', canal: 'WhatsApp do vendedor · 12/11' },
    versoes: V([{ nome: 'Mensagem', chave: 'mensagem', texto: '[Nome], passando rápido: das [N] montagens de dez/jan, já restam [X].\n\nSe a sua obra começa nesse período, vale garantir a data agora. Quer que eu reserve enquanto você decide o resto?' }])
  },
  {
    id: 'w-bonus-1611', tipo: 'whatsapp', rascunho: false, entrega: '2026-11-16',
    titulo: 'WhatsApp · Bônus maior acaba hoje (16/11)',
    contexto: { demanda: D01, objetivo: 'Antecipar fechamentos', publico: 'Orçamentos Black em aberto', canal: 'WhatsApp do vendedor · 16/11, manhã' },
    versoes: V([{ nome: 'Mensagem', chave: 'mensagem', texto: 'Bom dia, [Nome]! Um aviso importante: o bônus maior da Black ([bônus]) vale só até hoje, 23h59.\n\nA partir de amanhã, o bônus fica menor, e na Black Friday não tem bônus.\n\nSeu orçamento está pronto. Fechamos hoje?' }])
  },
  {
    id: 'w-montagens-2411', tipo: 'whatsapp', rascunho: false, entrega: '2026-11-24',
    titulo: 'WhatsApp · Restam montagens (24/11)',
    contexto: { demanda: D01, objetivo: 'Escassez real de datas de montagem', publico: 'Orçamentos de Elevador e Mini Grua em aberto', canal: 'WhatsApp do vendedor · 24/11' },
    versoes: V([{ nome: 'Mensagem', chave: 'mensagem', texto: '[Nome], atualização honesta: restam [X] datas de montagem para dezembro e janeiro.\n\nA Black Antecipada vai até 26/11, e a condição do seu orçamento vale até 30/11. Quer que eu segure uma data para a sua obra?' }])
  },
  {
    id: 'w-b1-escora', tipo: 'whatsapp', rascunho: false, entrega: '2026-11-27',
    titulo: 'WhatsApp · B1 · Clientes de escora e andaime (27/11)',
    contexto: { demanda: D01, objetivo: 'Venda de acessórios e kits', publico: 'Clientes de escora e andaime', canal: 'WhatsApp · 27/11' },
    versoes: V([{ nome: 'Mensagem', chave: 'mensagem', texto: 'Olá, [Nome]! Começou a Black Friday TS Teck, e vai só até segunda, 30/11.\n\nRodízio, sapata e ancoragem estão com o menor preço do ano, em pronta entrega e parcelados no cartão:\n[link com UTM]\n\nQuer que eu monte o kit de reposição da sua obra?' }])
  },
  {
    id: 'w-c1-preco', tipo: 'whatsapp', rascunho: false, entrega: '2026-11-10',
    titulo: 'WhatsApp · C1 · Perdeu por preço ou pagamento (10/11)',
    contexto: { demanda: D01, situacao: '123 perdas por preço e 37 por forma de pagamento no CRM.', objetivo: 'Reabrir negociação', publico: 'Grupo C', canal: 'WhatsApp do vendedor · 10/11' },
    versoes: V([{ nome: 'Mensagem', chave: 'mensagem', texto: 'Olá, [Nome], aqui é [vendedor], da TS Teck.\n\nDa última vez, a conta do seu orçamento não fechou. Na Black, de 10 a 30/11, consigo uma condição diferente, e agora também parcelamos no cartão.\n\nQuer que eu refaça a conta?' }])
  },
  {
    id: 'w-ultimo-dia', tipo: 'whatsapp', rascunho: false, entrega: '2026-11-30',
    titulo: 'WhatsApp · Orçamento vence hoje (30/11)',
    contexto: { demanda: D01, objetivo: 'Fechamento', publico: 'Todos os orçamentos Black em aberto', canal: 'WhatsApp do vendedor · 30/11, manhã' },
    versoes: V([{ nome: 'Mensagem', chave: 'mensagem', texto: 'Bom dia, [Nome]. Hoje é o último dia da Black TS Teck: a condição do seu orçamento vence hoje, às 23h59, e não vai ter prorrogação.\n\nSe fizer sentido para a sua obra, consigo fechar com você ainda hoje. Posso te mandar o pedido?' }])
  },
  {
    id: 'w-respostas-robo', tipo: 'whatsapp', rascunho: false, entrega: '2026-11-03',
    titulo: 'WhatsApp · Respostas prontas do robô',
    contexto: { demanda: D01, objetivo: 'Responder rápido as dúvidas mais comuns, inclusive no fim de semana', canal: 'Robô de atendimento (Chatwoot) · 03/11 a 01/12', observacao: 'Número de parcelas a validar até 31/10. Confirmar se o domínio oficial é tsteckequipamentos.com.br.' },
    versoes: V([
      { nome: 'Quando é a Black?', chave: 'mensagem', texto: 'A Black TS Teck vai de 10 a 30/11: Black Antecipada de 10 a 26/11 (elevador, mini grua, escoras e andaime) e Black Friday de 27 a 30/11 (acessórios com o menor preço do ano). Termina em 30/11, às 23h59, sem prorrogação.' },
      { nome: 'Como entro na Lista Black?', texto: 'É só se cadastrar em tsteckequipamentos.com.br/black. Quem está na lista recebe as condições no dia 09/11, às 18h, 14 horas antes do mercado.' },
      { nome: 'Parcela no cartão?', texto: 'Sim! Os acessórios podem ser parcelados em até [X] vezes no cartão, direto no site. Para equipamentos, nosso consultor monta a melhor condição com você.' },
      { nome: 'Quero um orçamento', texto: 'Ótimo! Para o consultor montar seu orçamento com a condição Black, me conta: 1) qual equipamento, 2) quantidade e 3) cidade da obra.' },
      { nome: 'Fim de semana (28 e 29/11)', texto: 'Olá! No sábado, atendemos das 9h às 13h. Fora desse horário, você pode comprar os acessórios da Black Friday direto no site: [link]. Na segunda cedo, um consultor responde por aqui.' },
      { nome: 'Pedido de prorrogação (a partir de 01/12)', texto: 'Olá, [Nome]. A condição Black terminou em 30/11, às 23h59, e a regra vale para todos os clientes. Mas posso te passar a nossa condição regular, e em dezembro temos a Revisão antes do recesso. Quer que eu te mostre?' }
    ])
  }
];
