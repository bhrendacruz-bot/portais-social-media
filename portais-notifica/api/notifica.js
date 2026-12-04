// Recebe os eventos dos portais (cliente aprovou, pediu ajuste, comentou...) e manda para o Google Chat.
const ACAO = {
  aprovado: ['✅', 'aprovou'], ajustes: ['🔧', 'pediu ajuste'], naoaprova: ['❌', 'não aprovou'],
  agendado: ['📅', 'marcou como agendado'], aprovajuste: ['🟣', 'marcou em aprovação de ajustes'], '': ['↩️', 'tirou o status']
};
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).end();
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } }
  b = b || {};
  const origin = String(b.origin || '');
  if (!/^https:\/\/[a-z0-9-]+-portalsm\.vercel\.app$/.test(origin)) return res.status(400).json({ ok: false });
  const hook = process.env.GCHAT_WEBHOOK;
  if (!hook) return res.status(200).json({ ok: false, motivo: 'webhook ainda não configurado' });
  const key = String(b.key || '');
  const fase = key.startsWith('pp-') ? (key.endsWith('~copy') ? 'Copy' : 'Pauta') : 'Criativo';
  const d = String(b.data || key.replace(/^pp-/, '')).slice(0, 10).split('-');
  const quando = d.length === 3 ? d[2] + '/' + d[1] : '';
  let emoji, acao;
  if (b.tipo === 'post_comments') { emoji = '💬'; acao = 'comentou'; }
  else if (b.tipo === 'post_fields') { emoji = '✏️'; acao = 'editou ' + (b.campo === 'legenda' ? 'a legenda' : b.campo === 'roteiro' ? 'o roteiro' : 'o texto'); }
  else { [emoji, acao] = ACAO[b.status || ''] || ['🔔', 'mudou o status para ' + b.status]; }
  const cliente = String(b.cliente || b.slug || '').trim();
  let txt = emoji + ' *' + cliente + '* ' + acao + ' · ' + fase + ' · ' + quando + (b.formato ? ' · ' + b.formato : '');
  if (b.tema) txt += '\n' + String(b.tema).slice(0, 160);
  if (b.comentario) txt += '\n💬 "' + String(b.comentario).slice(0, 600) + '"';
  txt += '\n👉 ' + origin + '/' + (fase === 'Criativo' ? '#post=' + encodeURIComponent(key) : '');
  try {
    const r = await fetch(hook, { method: 'POST', headers: { 'Content-Type': 'application/json; charset=UTF-8' }, body: JSON.stringify({ text: txt }) });
    return res.status(200).json({ ok: r.ok });
  } catch (e) { return res.status(200).json({ ok: false }); }
};
