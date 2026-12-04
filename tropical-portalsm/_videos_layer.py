import json, shutil
P = 'index.html'
shutil.copy(P, r'..\_backup-antes-pautas\tropical-antes-videos-0411.html')
s = open(P, encoding='utf-8').read()
assert 'VIDEOS_NOV_TROPICAL_0411' not in s
d = json.loads(open('_videos_nov.json', encoding='utf-8').read())
if isinstance(d, str): d = json.loads(d)
O = d['o']

def swap_prod(k, nova):
    """Troca só a primeira linha (Produção: ...) do direcionamento, mantendo o resto aprovado."""
    t = O[k]['direcionamento']
    first, rest = t.split('\n', 1)
    assert first.startswith('Produção'), k
    return nova + '\n' + rest

CUID_ALC = 'Cuidados: só adultos com aparência acima de 25 anos; nada de "brisa", "viagem", efeito, coragem ou sedução; sem virar copo, sem quantidade, sem desafio de beber; "Beba com moderação" na tela.'
JOYCE = 'Produção: roteiro para a Joyce gravar. Celular na vertical (9:16), luz do ambiente acesa, takes curtos de 3 a 6 segundos e som ambiente limpo. Gravar 2 ou 3 vezes cada cena e mandar tudo bruto: a edição fica com a V4.'
JOYCE_ADEGA = 'Produção: roteiro para a Joyce gravar na adega parceira (ou a própria adega grava, no jeito dela). Celular na vertical (9:16), luz do próprio lugar, takes curtos de 3 a 6 segundos e som ambiente limpo. Mandar os vídeos brutos para a V4, que edita e coloca os textos.'
BUXO = 'Produção: roteiro para o Buxo gravar, no jeito dele de falar. Celular na vertical (9:16), luz natural, takes curtos e reação de verdade. Pode adaptar as falas, desde que mantenha a mensagem e o produto em destaque. A edição pode ser dele ou da V4.'

L = {}
# ---------- Joyce ----------
L['pp-2026-11-04-tr'] = {'formato': 'Reel (gravado pela Joyce)', 'direcionamento': swap_prod('pp-2026-11-04-tr', JOYCE_ADEGA)}
L['pp-2026-11-09-tr'] = {'formato': 'Reel (gravado pela Joyce)', 'direcionamento': swap_prod('pp-2026-11-09-tr', JOYCE).replace('Quem aparece: equipe da fábrica (rosto só com autorização).', 'Quem aparece: a Joyce gravando; equipe da fábrica (rosto só com autorização).')}
L['pp-2026-11-11-tr'] = {'formato': 'Reel (gravado pela Joyce)', 'direcionamento': swap_prod('pp-2026-11-11-tr', JOYCE).replace('Quem aparece: equipe de envase e qualidade.', 'Quem aparece: a Joyce gravando; equipe de envase e qualidade.')}
L['pp-2026-11-24-tr'] = {'formato': 'Reel (gravado pela Joyce)', 'direcionamento': swap_prod('pp-2026-11-24-tr', JOYCE_ADEGA)}

# ---------- Buxo ----------
L['pp-2026-11-05-bc'] = {
 'formato': 'Reel (gravado por influenciador)',
 'tema': 'Quando você chega na adega e conhece todo mundo.',
 'objetivo': 'Frente: Conexão · Linha: Creators e famosos · Trend de identificação gravada pelo Buxo numa adega parceira: quem chega e já é de casa pede o Bem Casado de sempre. Mostra o produto na adega, do jeito que o público vive.',
 'direcionamento': BUXO + '\n\nLocal de gravação: adega parceira (sugestão: Adega do Fúlvio ou Adega Fontes), na porta, no balcão e no freezer.\nQuem aparece: o Buxo; o dono e o atendente da adega (com autorização).\nDuração: 20 a 30s\nOrdem de captação: chegada pela porta, cumprimentos, freezer, primeiro gole e convite.\n\nDIRECIONAMENTO DAS CENAS\nCena 1: Buxo entrando na adega, olhando para a câmera.\nCena 2: Buxo cumprimentando o dono no balcão, clima de amigo.\nCena 3: Atendente tirando o Bem Casado do freezer, garrafa trincando.\nCena 4: Licor servido no copo com gelo e o primeiro gole do Buxo.\nCena 5: Buxo chamando a câmera, com a adega ao fundo.\n\n' + CUID_ALC + ' #publi na legenda e a adega marcada em collab.',
 'legenda': 'FALAS E TEXTOS NA TELA\nCena 1\nFala: "Sabe quando você chega na adega e já conhece todo mundo?"\nTexto na tela: Quando você chega na adega e conhece todo mundo\n\nCena 2\nFala: "E aí! O de sempre?"\nTexto na tela: O dono já sabe o seu pedido…\n\nCena 3\nFala: Atendente: "Bem Casado trincando, separei pra você."\nTexto na tela: …o Bem Casado já está gelado…\n\nCena 4\nFala: "Agora sim. Esse é o meu lugar."\nTexto na tela: …e o rolê é em casa.\n\nCena 5\nFala: "Marca aqui a sua adega de confiança."\nTexto na tela: Beba com moderação\n\nLEGENDA\nQuando você chega na adega e já conhece todo mundo. 😂🍶\n\n[texto do Buxo]\n\nMarca aqui a sua adega de confiança. 👇\n\n#BemCasado #LicorCremoso #LicorDaVaquinha #TropicalMagic #PausaCremosa\n#publi\nBeba com moderação. Venda e consumo proibidos para menores de 18 anos.',
}
L['pp-2026-11-16-ap'] = {
 'formato': 'Reel (gravado por influenciador)',
 'direcionamento': swap_prod('pp-2026-11-16-ap', BUXO)
   .replace('Local de gravação: mesa de rolê em casa ou num espaço da Tropical, com luz colorida.', 'Local de gravação: mesa de rolê na casa do Buxo ou num espaço da Tropical, com luz colorida.')
   .replace('Quem aparece: turma de 4 a 5 adultos (aparência acima de 25 anos).', 'Quem aparece: o Buxo comandando o jogo e uma turma de 3 a 4 adultos (aparência acima de 25 anos).')
   .replace('Copinhos pequenos.', 'Copinhos pequenos. #publi na legenda.'),
 'legenda': O['pp-2026-11-16-ap']['legenda'].replace('Fala: "Valendo! Adivinha a cor pelo sabor."', 'Fala: Buxo: "Valendo! Adivinha a cor pelo sabor."').replace('#TropicalMagic\nBeba', '#TropicalMagic\n#publi\nBeba'),
}
L['pp-2026-11-17-bc'] = {
 'formato': 'Reel (gravado por influenciador)',
 'tema': 'Tira do freezer trincando.',
 'objetivo': 'Frente: Conexão · Linha: Ritual e textura · O ritual do gelado pelo Buxo, com os 4 momentos (tirar do gelo, servir, primeiro gole e convite). A garrafa embaçada é a cena da marca.',
 'direcionamento': BUXO + '\n\nLocal de gravação: cozinha ou estúdio da Buxo TV, com freezer e bancada clara.\nQuem aparece: o Buxo.\nDuração: 15 a 25s\nOrdem de captação: os 4 momentos: tirar do gelo, servir, primeiro gole e convite.\n\nDIRECIONAMENTO DAS CENAS\nCena 1: Porta do freezer abrindo e o Buxo pegando a garrafa trincando.\nCena 2: Dedo passando no vidro embaçado da garrafa, em close.\nCena 3: Licor cremoso caindo no copo com gelo, close na textura.\nCena 4: Primeiro gole e a reação real.\nCena 5: Buxo com o copo, chamando a câmera.\n\n' + CUID_ALC + ' #publi na legenda.',
 'legenda': 'FALAS E TEXTOS NA TELA\nCena 1\nFala: "Olha o estado dessa garrafa."\nTexto na tela: Tira do freezer trincando\n\nCena 2\nFala: "Trincando, do jeito certo."\n\nCena 3\nFala: "Olha essa textura… parece sobremesa."\nTexto na tela: Cremoso demais\n\nCena 4\nFala: "Gente… que isso."\n\nCena 5\nFala: "Você toma puro ou com gelo? Comenta aí."\nTexto na tela: Beba com moderação\n\nLEGENDA\nTirei do freezer trincando e o resto você já sabe. 🧊\n\n[texto do Buxo]\n\nVocê toma puro ou com gelo? Conta aqui. 👇\n\n#BemCasado #LicorCremoso #LicorDaVaquinha #TropicalMagic #PausaCremosa\n#publi\nBeba com moderação. Venda e consumo proibidos para menores de 18 anos.',
}
L['pp-2026-11-19-bc'] = {
 'formato': 'Reel (gravado por influenciador)',
 'direcionamento': swap_prod('pp-2026-11-19-bc', BUXO)
   .replace('Quem aparece: só mãos.', 'Quem aparece: as mãos do Buxo montando a taça; no fim, ele provando a primeira colherada.')
   .replace('"Beba com moderação" na tela ou na arte.', '"Beba com moderação" na tela ou na arte. #publi na legenda; se o Buxo quiser narrar, manter os textos na tela.'),
 'legenda': O['pp-2026-11-19-bc']['legenda'].replace('#TropicalMagic #PausaCremosa\nBeba', '#TropicalMagic #PausaCremosa\n#publi\nBeba'),
}

# ---------- IA (artistas) ----------
L['pp-2026-11-03-ap'] = {'formato': 'Reel (IA · motion)', 'direcionamento': swap_prod('pp-2026-11-03-ap', 'Produção: vídeo de IA tipo motion, feito pelos artistas (André). Animação das fotos reais das seis garrafas, das cores e dos textos, a partir da arte original do Guardião. Sem gravação.').replace(' arte de IA só com mãos, copos e bancadas reais por cima, para não ter cara de IA.', '')}
L['pp-2026-11-12-ap'] = {'formato': 'Reel (IA · storytelling)', 'direcionamento': swap_prod('pp-2026-11-12-ap', 'Produção: vídeo de IA tipo storytelling, feito pelos artistas (André), no mesmo estilo dos vídeos do Apito.')}
L['pp-2026-11-13-bc'] = {'formato': 'Reel (IA · storytelling)', 'direcionamento': swap_prod('pp-2026-11-13-bc', 'Produção: vídeo de IA tipo storytelling, feito pelos artistas (André), a partir da foto da Vaquinha já fotografada, no estilo dos vídeos do Apito.')}
L['pp-2026-11-27-ap'] = {'formato': 'Reel (IA · motion)', 'direcionamento': swap_prod('pp-2026-11-27-ap', 'Produção: vídeo de IA tipo motion, feito pelos artistas (André): a arte original do Guardião animada, a floresta acendendo nas seis cores e os textos animados. No fim, foto real de copos brindando, animada.').replace('Cena 4: Corte para copos reais brindando (adultos 25+).', 'Cena 4: Foto real de copos brindando, animada (adultos 25+).')}
L['pp-2026-11-30-tr'] = {'formato': 'Reel (IA · motion)', 'direcionamento': swap_prod('pp-2026-11-30-tr', 'Produção: vídeo de IA tipo motion, feito pelos artistas (André). Animação das fotos reais das garrafas, luz dourada e textos animados. Sem gravação.').replace(' arte de IA só com mãos, copos e bancadas reais por cima, para não ter cara de IA.', '')}

REMOVE = ['pp-2026-11-03-bc', 'pp-2026-11-10-bc', 'pp-2026-11-11-bc', 'pp-2026-11-25-bc', 'pp-2026-11-17-tr',
          'pp-2026-11-09-ap', 'pp-2026-11-10-ap', 'pp-2026-11-19-ap', 'pp-2026-11-20-ap', 'pp-2026-11-24-ap']

layer = ('/* ---------- VÍDEOS DE NOVEMBRO 04/11/2026: ficam só os 13 da lista da Bhrenda (Joyce, Buxo e artistas/IA); os outros Reels saem ---------- */\n'
         'const VIDEOS_NOV_TROPICAL_0411 = ' + json.dumps(L, ensure_ascii=False) + ';\n'
         'Object.keys(VIDEOS_NOV_TROPICAL_0411).forEach(k => { prePauta[k] = Object.assign(prePauta[k] || {}, VIDEOS_NOV_TROPICAL_0411[k]); });\n'
         'const REMOVE_VIDEOS_NOV_0411 = ' + json.dumps(REMOVE) + ';\n'
         'REMOVE_VIDEOS_NOV_0411.forEach(k => { delete prePauta[k]; });\n')
i = s.index('const PP_FIELDS')
s = s[:i] + layer + s[i:]
open(P, 'w', encoding='utf-8').write(s)
json.dump(L, open('_videos_final.json', 'w', encoding='utf-8'), ensure_ascii=False)
print('ok', len(L), 'removidos', len(REMOVE))
