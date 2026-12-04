// 03/12/2026: lista os arquivos de uma pasta pública do Drive (e das subpastas) para o "Subir em massa" do portal adm.
// Usa a visualização embutida do Drive (a mesma de quando a pasta é aberta por link), sem login.
const ID = /^[\w-]{20,}$/;

function decode(s) {
  return s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (m, n) => String.fromCharCode(+n)).replace(/&#x([0-9a-f]+);/gi, (m, n) => String.fromCharCode(parseInt(n, 16)));
}

async function lista(id) {
  const r = await fetch('https://drive.google.com/embeddedfolderview?id=' + id, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!r.ok) throw new Error('pasta ' + r.status);
  const s = await r.text();
  const out = [];
  const re = /href="(https:\/\/drive\.google\.com\/[^"]*?(folders\/|file\/d\/)([\w-]+)[^"]*)"[\s\S]*?flip-entry-title">([^<]*)<[\s\S]*?flip-entry-last-modified"><div>([^<]*)</g;
  let m;
  while ((m = re.exec(s))) out.push({ pasta: m[2] === 'folders/', id: m[3], nome: decode(m[4]), modificado: decode(m[5]) });
  if (!out.length) {
    const re2 = /href="(https:\/\/drive\.google\.com\/[^"]*?(folders\/|file\/d\/)([\w-]+)[^"]*)"[\s\S]*?flip-entry-title">([^<]*)</g;
    while ((m = re2.exec(s))) out.push({ pasta: m[2] === 'folders/', id: m[3], nome: decode(m[4]), modificado: '' });
  }
  return out;
}

module.exports = async (req, res) => {
  const id = String((req.query && req.query.id) || '');
  if (!ID.test(id)) { res.status(400).json({ erro: 'id inválido' }); return; }
  const arquivos = [];
  let pastas = 0;
  async function anda(fid, caminho, nivel) {
    if (nivel > 4 || pastas > 60 || arquivos.length > 600) return;
    pastas++;
    const itens = await lista(fid);
    for (const it of itens) {
      if (it.pasta) await anda(it.id, caminho + it.nome + '/', nivel + 1);
      else arquivos.push({ id: it.id, nome: it.nome, caminho: caminho + it.nome, modificado: it.modificado });
    }
  }
  try {
    await anda(id, '', 0);
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ arquivos });
  } catch (e) {
    res.status(502).json({ erro: 'Não consegui abrir a pasta. Confira se ela está compartilhada para quem tem o link.', detalhe: String(e.message || e) });
  }
};
