/* Monta o index.html da TS Teck a partir do portal da Creamy + peças das 3 tasks.
   Uso: node _build/build.js  (na pasta ts-teck-portalcopy) */
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '..');
const file = path.join(dir, 'index.html');
let h = fs.readFileSync(file, 'utf8');
const TOKEN = process.argv[2];
if (!TOKEN) throw new Error('Passe o token adm como argumento');

const pecas = [...require('./pecas-01.js'), ...require('./pecas-03.js'), ...require('./pecas-06.js')];

function troca(de, para, todas) {
  if (!h.includes(de)) throw new Error('Não achei: ' + de.slice(0, 80));
  h = todas ? h.split(de).join(para) : h.replace(de, para);
}

// Marca
troca('<title>Creamy · Portal de Copy</title>', '<title>TS Teck · Portal de Copy</title>');
troca('<span class="brand-logo">creamy<span>.</span></span><b>Portal de Copy</b>', '<span class="brand-logo">TS TECK<span>.</span></span><b>Portal de Copy</b>');
troca('<span class="brand-logo">creamy<span>.</span></span><div><b>Creamy Dermos</b><small>Portal de Copy</small></div>', '<span class="brand-logo">TS TECK<span>.</span></span><div><b>TS Teck Equipamentos</b><small>Portal de Copy · Black 2026</small></div>');
troca('Portal de aprovação de COPY · Creamy', 'Portal de aprovação de COPY · TS Teck (Black de 20 dias, Q4 2026)');
troca("Creamy · Portal de Copy", "TS Teck · Portal de Copy", true);
troca("const SLUG = 'creamy-copy';", "const SLUG = 'tsteck-copy';");
troca("const PORTAL_ADM_TOKEN = '1801a7c3';", "const PORTAL_ADM_TOKEN = '" + TOKEN + "';");

// Tipos de peça
const tiposIni = h.indexOf('const TIPOS = {'), tiposFim = h.indexOf('};', tiposIni) + 2;
h = h.slice(0, tiposIni) + `const TIPOS = {
  meta:      { nome: 'Anúncio Meta',      grupo: 'Anúncios Meta',       desc: 'Legenda, título e botão dos anúncios no Instagram e Facebook, e o texto das artes C3.' },
  carrossel: { nome: 'Carrossel',         grupo: 'Carrosséis',          desc: 'Texto de cada card do carrossel de acessórios da Black Friday.' },
  motion:    { nome: 'Vídeo',             grupo: 'Vídeos',              desc: 'Roteiro cena a cena do vídeo da fábrica, com o texto que aparece na tela.' },
  google:    { nome: 'Anúncio Google',    grupo: 'Anúncios Google',     desc: 'Títulos e descrições dos anúncios de pesquisa, com contagem regressiva.' },
  email:     { nome: 'E-mail',            grupo: 'E-mails',             desc: 'Os 5 e-mails da régua da base: assunto, pré-cabeçalho e corpo.' },
  whatsapp:  { nome: 'WhatsApp',          grupo: 'WhatsApp',            desc: 'Mensagens dos vendedores, confirmação da lista e respostas do robô.' },
  organico:  { nome: 'Post orgânico',     grupo: 'Posts do esquenta',   desc: 'Posts de prova do esquenta: fábrica, 35 anos e TOP Fornecedor Cyrela.' },
  story:     { nome: 'Story',             grupo: 'Stories do esquenta', desc: 'Sequências de stories tela a tela, com as figurinhas.' },
  lp:        { nome: 'Landing page',      grupo: 'Landing pages',       desc: 'Textos das páginas, dobra por dobra.' },
  roteiro:   { nome: 'Roteiro',           grupo: 'Roteiros',            desc: 'Roteiros de vídeo.' },
  outro:     { nome: 'Copy',              grupo: 'Outras copies',       desc: 'Outros textos para aprovar.' }
};` + h.slice(tiposFim);

// Ilustrações e ícones dos tipos novos
troca('ILUS.outro = ILUS.roteiro;', `ILUS.outro = ILUS.roteiro;
ILUS.carrossel = '<svg viewBox="0 0 160 120" fill="none"><rect x="8" y="22" width="40" height="76" rx="8" fill="var(--red)" opacity=".25"/><rect x="112" y="22" width="40" height="76" rx="8" fill="var(--red)" opacity=".25"/><rect x="44" y="10" width="72" height="100" rx="10" stroke="var(--red)" stroke-width="5"/><rect x="56" y="24" width="48" height="40" rx="6" fill="var(--red)" opacity=".85"/><rect x="56" y="74" width="40" height="7" rx="3" fill="var(--red)"/><rect x="56" y="88" width="28" height="6" rx="3" fill="var(--red)" opacity=".4"/></svg>';
ILUS.organico = '<svg viewBox="0 0 160 120" fill="none"><rect x="40" y="6" width="80" height="108" rx="10" stroke="var(--red)" stroke-width="5"/><circle cx="56" cy="22" r="6" fill="var(--red)"/><rect x="66" y="19" width="34" height="6" rx="3" fill="var(--red)" opacity=".4"/><rect x="48" y="34" width="64" height="48" rx="6" fill="var(--red)" opacity=".85"/><path d="M52 94c3-4 7-4 10 0" stroke="var(--red)" stroke-width="4"/><rect x="72" y="92" width="34" height="6" rx="3" fill="var(--red)" opacity=".35"/></svg>';
ILUS.story = '<svg viewBox="0 0 160 120" fill="none"><rect x="54" y="4" width="52" height="112" rx="10" stroke="var(--red)" stroke-width="5"/><rect x="62" y="14" width="10" height="3" rx="1.5" fill="var(--red)"/><rect x="75" y="14" width="10" height="3" rx="1.5" fill="var(--red)" opacity=".4"/><rect x="88" y="14" width="10" height="3" rx="1.5" fill="var(--red)" opacity=".4"/><rect x="64" y="40" width="32" height="18" rx="9" fill="var(--red)"/><rect x="64" y="70" width="32" height="6" rx="3" fill="var(--red)" opacity=".35"/><rect x="64" y="82" width="22" height="6" rx="3" fill="var(--red)" opacity=".35"/></svg>';`);
troca('ICO.outro = ICO.roteiro;', `ICO.outro = ICO.roteiro;
ICO.carrossel = '<svg viewBox="0 0 24 24"><rect x="7" y="4" width="10" height="16" rx="2"/><path d="M4 7v10M20 7v10"/></svg>';
ICO.organico = '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="12" cy="12" r="3.5"/><circle cx="16.8" cy="7.2" r=".8"/></svg>';
ICO.story = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" stroke-dasharray="4 2.5"/><path d="M12 8v8M8 12h8"/></svg>';`);

// Modelos para "+ Nova peça"
troca("  outro: [ { nome: 'Texto' } ]\n};", `  outro: [ { nome: 'Texto' } ],
  carrossel: [ { nome: 'Card 1 (capa)' }, { nome: 'Card 2' }, { nome: 'Card 3' }, { nome: 'Card final (CTA)' }, { nome: 'Direcionamento visual' } ],
  organico: [ { nome: 'Capa / texto da arte' }, { nome: 'Roteiro ou cards' }, { nome: 'Legenda' } ],
  story: [ { nome: 'Tela 1' }, { nome: 'Tela 2' }, { nome: 'Tela 3' } ]
};`);

// Peças-base
const ini = h.indexOf('const PECAS_BASE = ['), fim = h.indexOf('/* ---------- utilidades ---------- */');
h = h.slice(0, ini) + '/* Lote 1 · Black de 20 dias (3 tasks do eKyte: 10793304, 10793335, 10793312). Gerado por _build/build.js em 26/10/2026. */\nconst PECAS_BASE = ' + JSON.stringify(pecas, null, 1) + ';\n\n' + h.slice(fim);

// "Sobre esta peça" mostra a demanda (task) primeiro
troca("const ctxItens = [['Situação atual', c.situacao]", "const ctxItens = [['Demanda (task)', c.demanda], ['Situação atual', c.situacao]");

// Prévias
troca("const pag = p.pagina || 'Creamy Skincare';", "const pag = p.pagina || 'TS Teck';");
troca("esc(p.dominio || 'lp.creamyskincare.com.br')", "esc(p.dominio || 'tsteckequipamentos.com.br')");
troca('<div class="u">creamyskincare.com.br › consultoras</div>', '<div class="u">tsteckequipamentos.com.br › black</div>');
troca("'<div class=\"pv-em\"><b>Creamy</b>", "'<div class=\"pv-em\"><b>Gabriela, da TS Teck</b>");
troca("esc(val('titulo').join(' | '))", "esc(val('titulo').slice(0, 3).join(' | '))");

// Mensagem para o cliente
troca("'Oi, Felipe! Tudo bem? As copies da Creamy estão no portal para avaliação:\\n'", "'Oie, Ingrid e Gabriela! Tudo bem? As copies da Black da TS Teck estão no portal para avaliação:\\n'");
troca('Ex.: Ajustei o título como o Felipe pediu.', 'Ex.: Ajustei o título como a Gabriela pediu.');

fs.writeFileSync(file, h);
console.log('ok ·', pecas.length, 'peças · token', TOKEN);
