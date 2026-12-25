# MemorIA 1.101.0 (o dono: "amei a ideia de duas colunas nas config. faz em TODOS os apps na config."; "deixar os cards sempre
# alinhados igual fizemos no ronda… eles sempre 'encerram' junto seus cards"): no computador, os cartões de cada aba das
# Configurações em linhas de dois (o busca.js, igual nos três apps em Lit), os dois de uma linha terminando juntos; procurando,
# um cartão sozinho usa a largura toda; no celular, um embaixo do outro.
#
# Uses the preview (no server): cd frontend && npm run build, then
#   python3 tests/config_colunas_check.py [folder for the screenshots]
import os, sys, tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright

REPO = Path(__file__).resolve().parent.parent
PREVIEW = os.environ.get("MEMORIA_PREVIEW_URL") or (REPO / "preview" / "memoria-preview.html").as_uri()
SHOTS = Path(sys.argv[1] if len(sys.argv) > 1 else os.environ.get("MEMORIA_SHOTS", Path(tempfile.gettempdir()) / "memoria-shots"))
SHOTS.mkdir(parents=True, exist_ok=True)
KIDS = "(g) => [...g.children].flatMap(c => c.classList.contains('cfg-junto') ? [...c.children] : [c]).filter(c => !c.classList.contains('sr'))"
MEDE = """(el) => { const KIDS = """ + KIDS + """; const g = el.renderRoot.querySelector('.config-page .cfg-pares'); if (!g) return null;
  const cs = KIDS(g).filter(c => c.getClientRects().length).map(c => ({r: c.getBoundingClientRect(), f: c.classList.contains('fechada')})), linhas = {};
  cs.forEach(c => (linhas[Math.round(c.r.top)] ||= []).push(c));
  const ls = Object.values(linhas);
  // duas colunas, no máximo dois por linha, os dois abertos de uma linha terminando juntos e alguma linha com dois
  return [new Set(cs.map(c => Math.round(c.r.left))).size, ls.every(l => l.length <= 2),
    ls.every(l => l.length < 2 || l.some(c => c.f) || Math.abs(l[0].r.bottom - l[1].r.bottom) <= 1), ls.some(l => l.length === 2)]; }"""

# nenhum botão sai do cartão dele (o Criar backup passava da borda do cartão de meia largura)
FORA = """(el) => { const g = el.renderRoot.querySelector('.config-page .cfg-pares'), fora = [];
  for (const p of g.querySelectorAll('.panel')) { const r = p.getBoundingClientRect(); if (!r.width) continue;
    for (const b of p.querySelectorAll('.btn')) { const q = b.getBoundingClientRect();
      if (q.width && (q.left < r.left - 1 || q.right > r.right + 1)) fora.push((b.textContent || '').trim()); } }
  return fora; }"""

n_ok, failed = 0, []


def check(c, label):
    global n_ok
    print(("PASS " if c else "FAIL ") + label, flush=True)
    if c:
        n_ok += 1
    else:
        failed.append(label)


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    pg.set_default_timeout(8000)
    erros = []
    pg.on("pageerror", lambda e: erros.append(str(e)))
    pg.goto(PREVIEW)
    a = pg.locator("memoria-app")
    a.locator(".page-title").first.wait_for()
    pg.wait_for_timeout(500)
    for aba, caminho in (("Dados", "/config/dados"), ("Integrações", "/config"), ("Aparência", "/config/aparencia"), ("Opções", "/config/opcoes")):
        a.evaluate(f"(el) => el._go('{caminho}')")
        pg.wait_for_timeout(1200)
        r = a.evaluate(MEDE)
        check(r == [2, True, True, True], f"computer: Configurações › {aba} in rows of two that end together ({r})")
        fora = a.evaluate(FORA)
        check(not fora, f"computer: Configurações › {aba}, every button inside its card ({fora})")
        pg.screenshot(path=str(SHOTS / f"config-colunas-{aba[:5].lower()}.png"), full_page=True)
    # 1.120.0: com 1000 px, o botão de 280 px sozinho passava 3 px do texto do cartão de meia largura
    pg.set_viewport_size({"width": 1000, "height": 900})
    for aba, caminho in (("Dados", "/config/dados"), ("Integrações", "/config")):
        a.evaluate(f"(el) => el._go('{caminho}')")
        pg.wait_for_timeout(900)
        passam = a.evaluate("""(el) => [...el.renderRoot.querySelectorAll('.config-page .panel .btn')].filter((b) => b.getClientRects().length).map((b) => {
          const p = b.closest('.panel'), P = p.getBoundingClientRect(), cs = getComputedStyle(p), r = b.getBoundingClientRect();
          return [b.textContent.trim(), Math.round(P.left + parseFloat(cs.paddingLeft) - r.left), Math.round(r.right - (P.right - parseFloat(cs.paddingRight)))]; }).filter((x) => x[1] > 0 || x[2] > 0)""")
        check(not passam, f"1000 px: Configurações › {aba}, every button in line with the text of its card ({passam})")
    pg.set_viewport_size({"width": 1280, "height": 900})
    a.evaluate("(el) => el._go('/config/opcoes')")
    pg.wait_for_timeout(900)
    # procurando, um cartão sozinho usa a largura toda
    a.locator("#busca-config, input[data-busca='config']").first.fill("planilha")
    pg.wait_for_timeout(900)
    larg = a.evaluate("(el) => { const KIDS = " + KIDS + "; const g = el.renderRoot.querySelector('.config-page .cfg-pares'), c = KIDS(g).find(c => c.getClientRects().length); return [g.classList.contains('mos-um'), Math.round(c.getBoundingClientRect().width), Math.round(g.getBoundingClientRect().width)]; }")
    check(larg[0] and abs(larg[1] - larg[2]) <= 1, f"computer: a search with one card, the whole width ({larg})")
    # nada encontrado: a frase aparece, e some com a busca limpa
    a.locator("#busca-config").fill("xyzw")
    pg.wait_for_timeout(500)
    antes = a.evaluate("(el) => el.renderRoot.querySelector('#config-nada').hidden")
    a.locator("#busca-config").fill("")
    pg.wait_for_timeout(500)
    depois = a.evaluate("(el) => el.renderRoot.querySelector('#config-nada').hidden")
    check(antes is False and depois is True, f"nothing found: the phrase shows, and goes away when the search is cleared ({antes}, {depois})")
    # os dados não abriram (o dados-aviso.js): o cartão na largura toda em cima dos outros, os botões que guardariam uma casa
    # vazia desligados, a faixa em toda tela e, no Agora, só o cartão com o Ver backups; resolvido, tudo volta
    a.evaluate("(el) => { el._go('/config/dados'); el._dadosMudou({voltou: '', nao_abriu: true, falha: ''}); }")
    pg.wait_for_timeout(900)
    r = a.evaluate("""(el) => { const g = el.renderRoot.querySelector('.config-page .cfg-pares'), c = g.querySelector('.dados-aviso');
      return [Math.round(c.getBoundingClientRect().width - g.getBoundingClientRect().width), [...g.querySelectorAll('#dados .btn:disabled')].map(b => b.textContent.trim()).join(', '),
        el.renderRoot.querySelector('.offline').textContent.trim()]; }""")
    check(r == [0, "Baixar CSV, Baixar JSON, Baixar ZIP, Criar backup", "O que você mudar agora não fica guardado: os dados não abriram."], f"the data did not open: the card, the buttons off and the band ({r})")
    a.evaluate("(el) => el._go('')")
    pg.wait_for_timeout(900)
    r = a.evaluate("(el) => [[...el.renderRoot.querySelectorAll('main .page > *')].map(x => x.classList[0]), Math.round(el.renderRoot.querySelector('.dados-aviso .btn').getBoundingClientRect().height)]")
    check(r[0][-1] == "panel" and len(r[0]) == 2 and r[1] == 50, f"the data did not open: Agora only with the card ({r})")
    a.evaluate("(el) => el._dadosMudou(null)")
    pg.wait_for_timeout(600)
    r = a.evaluate("(el) => [el.renderRoot.querySelectorAll('.dados-aviso, .offline').length, el.renderRoot.querySelectorAll('main .page > *').length]")
    check(r[0] == 0 and r[1] > 1, f"solved: no card, no band, the Agora of always ({r})")
    # 1.120.0: quem não administra o Home Assistant (o Beto) não vê o que importa, restaura ou apaga tudo; o que fica continua em
    # linhas de dois, o Criar backup na largura do botão sozinho e o último cartão na largura toda
    a.evaluate("(el) => { el._administra = () => false; el._go('/config/dados'); }")
    pg.wait_for_timeout(900)
    BETO = """(el) => { const g = el.renderRoot.querySelector('.config-page .cfg-pares'), ps = [...g.querySelectorAll('.panel')].filter(p => p.getClientRects().length);
      const L = (x) => Math.round(x.getBoundingClientRect().width), bs = [...g.querySelectorAll('.btn')].filter(x => x.getClientRects().length);
      return [ps.map(p => p.querySelector('h2, h3').textContent.trim()).join(', '), bs.map(x => x.textContent.trim()).join(', '), L(ps.at(-1)) === L(g), new Set(bs.map(L)).size]; }"""
    SO = ["Exportar, Backup na pasta share, Apagados, Onde ficam os dados", "Baixar CSV, Baixar JSON, Baixar ZIP, Criar backup, Ver apagados"]
    r = a.evaluate(BETO)
    check(r == [*SO, False, 1], f"someone who does not run the Home Assistant: only what is for everybody, in line ({r})")
    pg.screenshot(path=str(SHOTS / "config-colunas-beto.png"), full_page=True)
    achados = {}
    for termo in ("importar", "versões anteriores", "apagar tudo", "ver backups", "começar do zero"):
        a.locator("#busca-config").fill(termo)
        pg.wait_for_timeout(400)
        achados[termo] = a.evaluate("(el) => [...el.renderRoot.querySelectorAll('.config-page .panel')].filter(p => p.getClientRects().length).map(p => p.querySelector('h2, h3').textContent.trim()).filter(t => ['Importar', 'Versões anteriores', 'Começar do zero'].includes(t))")
    check(not any(achados.values()), f"and Procurar does not find those cards ({achados})")
    a.locator("#busca-config").fill("")
    a.evaluate("(el) => el._dadosMudou({voltou: '', nao_abriu: true, falha: ''})")
    pg.wait_for_timeout(600)
    r = a.evaluate("(el) => { const c = el.renderRoot.querySelector('.config-page .dados-aviso'); return [c.textContent.includes('Quem administra o Home Assistant pode restaurar uma versão.'), c.querySelectorAll('.btn').length]; }")
    check(r == [True, 0], f"the data did not open: who can solve it, with no button ({r})")
    pg.set_viewport_size({"width": 390, "height": 844})
    a.evaluate("(el) => el._dadosMudou(null)")
    pg.wait_for_timeout(700)
    r = a.evaluate(BETO)
    check(r == [*SO, True, 1], f"phone: the same, one below the other ({r})")
    pg.set_viewport_size({"width": 1280, "height": 900})
    a.evaluate("(el) => { delete el._administra; el.requestUpdate(); }")
    pg.wait_for_timeout(600)
    r = a.evaluate(BETO)[0]
    check(all(t in r for t in ("Importar", "Versões anteriores", "Começar do zero")), f"without knowing who it is: everything ({r})")
    a.evaluate("(el) => el._go('/config')")
    # no celular, uma coluna
    pg.set_viewport_size({"width": 390, "height": 844})
    pg.wait_for_timeout(900)
    r = a.evaluate(MEDE)
    check(r is not None and r[0] == 1 and not r[3], f"phone: one column ({r})")
    check(not erros, f"no page errors ({erros})")
    b.close()

print(f"{n_ok} checks passed" if not failed else f"{len(failed)} FAILED of {n_ok + len(failed)}")
print(f"screenshots in {SHOTS}")
sys.exit(1 if failed else 0)
