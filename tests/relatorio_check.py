# MemorIA 1.5.0: Mais › Relatório, a page made by the server (like the other apps): the header of the apps (the card
# with the stripe in the color of the app, the icon, MemorIA · anotações, the title, the count and when), the
# category and the block to choose (boxes in the look of the app; the choice comes back next time), Voltar and Baixar
# PDF side by side, the charts, the blocks with their sheets and the mark of CorrerIA Code at the end. The page in the
# theme of the app; the PDF made by the server. An invented house (tests/fixtures/casa.mjs).
#
# 1.73.0 (o dono: "pq o relatório do inventaria trás e deixa o menu lateral e quando eu faço isso no do memoria e no do
# resolvia ele faz totalmente diferente?"; "Igual ao InventarIA"): a screen of the app (/relatorio), with the top of
# every screen (‹ Mais) and the side bar on the computer; the report is the part the server makes (relatorio?parte=1)
# in the <rel-corpo>; the category, the block and Baixar PDF on top; Voltar returns to where it was.
#
# 1.119.0: the choices in the Filtros of Blocos (the title and the icon of each one; folded on the phone the first time,
# with what is on beside the name), Baixar PDF always in sight; the title only on top of the screen; the months in small
# letters; the bars on the same grey as the Gráficos; no word of the numbers cut at 320 px; the house without sheets.
# Starts dev/fake-ha.mjs and the server (Node 22) on free ports:
#   python3 tests/relatorio_check.py [folder for the screenshots]
import json, os, shutil, socket, subprocess, sys, tempfile, time
from pathlib import Path
from playwright.sync_api import sync_playwright

REPO = Path(__file__).resolve().parent.parent
SHOTS = Path(sys.argv[1] if len(sys.argv) > 1 else os.environ.get("MEMORIA_SHOTS", Path(tempfile.gettempdir()) / "memoria-shots"))
SHOTS.mkdir(parents=True, exist_ok=True)

n_ok, failed = 0, []


def check(c, label):
    global n_ok
    print(("PASS " if c else "FAIL ") + label, flush=True)
    if c:
        n_ok += 1
    else:
        failed.append(label)


def free_port():
    s = socket.socket()
    s.bind(("127.0.0.1", 0))
    port = s.getsockname()[1]
    s.close()
    return port


def wait_port(port, t=10):
    end = time.time() + t
    while time.time() < end:
        try:
            socket.create_connection(("127.0.0.1", port), 0.3).close()
            return True
        except OSError:
            time.sleep(0.1)
    return False


OVER = """() => {
  const W = window.innerWidth, bad = [];
  for (const e of document.querySelectorAll("main *")) {
    const r = e.getBoundingClientRect();
    if (r.width && (r.right > W + 1 || r.left < -1)) bad.push(e.tagName.toLowerCase() + "." + [...e.classList].join(".") + " " + Math.round(r.left) + ".." + Math.round(r.right));
  }
  if (document.documentElement.scrollWidth > W) bad.push("page " + document.documentElement.scrollWidth);
  return bad.slice(0, 4);
}"""

# 1.119.0: the words of the numbers cut in two lines, and how far the last number of each line is from the edge
PARTIDAS = """(el) => { const r = el.renderRoot.querySelector('rel-corpo').shadowRoot, out = [];
  for (const e of r.querySelectorAll('.resumo .rt, .resumo small')) for (const n of e.childNodes) for (const m of n.data.matchAll(/\\S+/g)) {
    const g = document.createRange(); g.setStart(n, m.index); g.setEnd(n, m.index + m[0].length); if (g.getClientRects().length > 1) out.push(m[0]); }
  return out; }"""
LINHAS = """(el) => { const g = el.renderRoot.querySelector('rel-corpo').shadowRoot.querySelector('.resumo'), r = g.getBoundingClientRect(), l = {};
  for (const x of g.children) { const b = x.getBoundingClientRect(); (l[Math.round(b.top)] ||= []).push(b.right); }
  return Object.values(l).map((d) => [d.length, Math.round(r.right - Math.max(...d))]); }"""
CAMPOS = "(el) => [...el.renderRoot.querySelectorAll('.rep-tools .field')].map((f) => [f.querySelector('.flabel').textContent.trim(), f.querySelectorAll('.flabel svg').length, f.querySelector('[role=radiogroup]').getAttribute('aria-labelledby')])"
MEDIDA = "(el) => [...el.renderRoot.querySelectorAll('.rep-tools .chip-row, .rep-tools a.btn')].map((x) => { const r = x.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height), Math.round(r.bottom), Math.round(r.left)]; })"

tmp = Path(tempfile.mkdtemp(prefix="memoria-rel-"))
(tmp / "media").mkdir()
subprocess.run(["node", "-e", "import('./tests/fixtures/casa.mjs').then((m) => require('fs').writeFileSync(process.argv[1], JSON.stringify(m.casa(Date.now()))))", str(tmp / "memoria.json")], cwd=REPO, check=True)
ha_port, port = free_port(), free_port()
env = dict(os.environ, FAKE_HA_PORT=str(ha_port), FAKE_MEDIA_DIR=str(tmp / "media"))
procs = [subprocess.Popen(["node", "dev/fake-ha.mjs"], cwd=REPO, env=env, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)]
wait_port(ha_port)
env = dict(os.environ, MEMORIA_DEV="1", PORT=str(port), HA_WS_URL=f"ws://127.0.0.1:{ha_port}/api/websocket", HA_REST_URL=f"http://127.0.0.1:{ha_port}/api", HA_TOKEN="dev", DATA_DIR=str(tmp), MEDIA_DIR=str(tmp / "media"), SHARE_DIR=str(tmp / "share"))
procs.append(subprocess.Popen(["node", "memoria/rootfs/app/server.js"], cwd=REPO, env=env, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL))
check(wait_port(port), "the server is up")
BASE = f"http://127.0.0.1:{port}/"

try:
    with sync_playwright() as p:
        b = p.chromium.launch()
        for scheme, w in (("light", 390), ("dark", 390), ("light", 320)):
            tag = f"{scheme} {w}px"
            ctx = b.new_context(viewport={"width": w, "height": 844}, device_scale_factor=2, color_scheme=scheme, has_touch=True, is_mobile=True)
            ctx.set_default_timeout(8000)
            pg = ctx.new_page()
            errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)))
            pg.goto(BASE)
            a = pg.locator("memoria-app")
            a.locator(".page-title").first.wait_for()
            pg.wait_for_timeout(600)
            a.locator("nav .tab", has_text="Mais").click()
            pg.wait_for_timeout(500)
            accent = a.evaluate("(el) => el._accent().fill")
            url0 = pg.url
            a.locator(".more-row", has_text="Relatório").click()
            pg.locator("rel-corpo .cab").wait_for()
            pg.wait_for_timeout(300)
            check(pg.url == url0 and a.evaluate("(el) => el._view().name") == "relatorio", f"{tag}: a screen of the app, the same page ({pg.url})")
            check(a.locator(".brand-head .uplink", has_text="Mais").count() == 1, f"{tag}: the top of every screen, with ‹ Mais")
            # 1.86.2 (o dono: "os relatórios também não mostram o titulo"): o título da tela, com o ícone, como as outras
            check(a.locator(".brand-head h1.page-title").inner_text().strip() == "Relatório" and a.locator(".brand-head h1.page-title .page-ic").count() == 1, f"{tag}: o título Relatório, com o ícone")
            corpo = "(el) => el.renderRoot.querySelector('rel-corpo')"
            tema = a.evaluate(f"(el) => {{ const r = ({corpo})(el).shadowRoot; return [getComputedStyle(r.querySelector('.cab')).backgroundColor, getComputedStyle(r.querySelector('main')).getPropertyValue('--a').trim()]; }}")
            lum = sum(int(x) for x in __import__("re").findall(r"\d+", tema[0])[:3])
            check(lum < 200 if scheme == "dark" else lum > 600, f"{tag}: the report in the theme of the app ({tema[0]})")
            check(tema[1].upper() == accent.upper(), f"{tag}: the color of the app ({tema[1]} {accent})")
            # the header of the apps
            cab = pg.locator("rel-corpo .cab")
            check(" ".join(cab.locator(".app").inner_text().split()) == "MemorIA · anotações", f"{tag}: MemorIA · anotações")
            ia = a.evaluate(f"(el) => {{ const b = ({corpo})(el).shadowRoot.querySelector('.cab .wm b'); return [b.textContent, getComputedStyle(b).color, getComputedStyle(b.parentElement).color]; }}")
            check(ia[0] == "IA" and ia[1] != ia[2], f"{tag}: the IA in the color of the app")
            stripe = a.evaluate(f"(el) => {{ const c = ({corpo})(el).shadowRoot.querySelector('.cab'); return [getComputedStyle(c).borderLeftWidth, getComputedStyle(c).borderLeftColor]; }}")
            check(stripe[0] == "6px", f"{tag}: the stripe ({stripe})")
            check(cab.locator("h1").count() == 0, f"{tag}: 1.119.0: the title is the one of the screen, once")
            sub = cab.locator("p").inner_text().strip()
            check(sub.startswith("4 blocos · 5 folhas · ") and " às " in sub, f"{tag}: the count and when ({sub})")
            check(cab.locator("svg.ic").count() == 1, f"{tag}: the icon")
            # 1.119.0: the Filtros of Blocos: folded the first time on the phone, with what is on; Baixar PDF in sight
            fl = a.locator(".rep-tools .filters-label")
            check(fl.get_attribute("aria-expanded") == "false" and " ".join(fl.inner_text().split()) == "Filtros · Todos os blocos" and a.locator(".rep-tools .pick").count() == 0 and a.locator(".rep-tools a.btn").is_visible(), f"{tag}: 1.119.0: Filtros folded, Baixar PDF in sight ({fl.inner_text()!r})")
            fl.tap()
            pg.wait_for_timeout(300)
            campos = a.evaluate(CAMPOS)
            check(campos == [["Categoria", 1, "rep-cat"], ["Bloco", 1, "rep-bloco"]], f"{tag}: 1.119.0: each choice with its title and icon ({campos})")
            # on top: the category, the block and Baixar PDF, the same width
            bx = [a.locator(s).bounding_box() for s in (".rep-tools [aria-labelledby=rep-cat]", ".rep-tools [aria-labelledby=rep-bloco]", ".rep-tools a.btn")]
            card = a.locator(".rep-tools > .panel").bounding_box()
            check(round(bx[0]["width"]) == round(bx[1]["width"]) and abs(bx[2]["width"] - card["width"]) < 1.5 and abs(bx[2]["y"] - card["y"] - card["height"] - 18) < 1.5
                  and (a.locator(".rep-tools a.btn").inner_text()).strip() == "Baixar PDF", f"{tag}: 1.121.1: the category and the block in the card, Baixar PDF 18 px below it, as wide ({[round(x['width']) for x in bx]} {card})")
            heads = [h.strip() for h in pg.locator("rel-corpo .g h3").all_inner_texts()]
            # 1.104.0: the charts of Mais › Gráficos (o dono: «gráficos que realmente importam»), the numbers above them
            # 1.108.2 (o dono: "pode tirar essa info dos relatórios e gráficos"): without Abrem sozinhos, sem escrita
            check(heads == ["Blocos parados", "Hábito de escrita", "Listas por marcar há muito tempo", "Ritmo de escrita", "Quem escreve"], f"{tag}: 1.104.0: the charts of Gráficos ({heads})")
            nums = [" ".join(t.split()) for t in pg.locator("rel-corpo .resumo > div").all_inner_texts()]
            check(len(nums) == 3 and nums[0].startswith("Parados") and not any("Abrem" in n for n in nums), f"{tag}: 1.104.0: the 3 numbers ({nums})")
            check(a.evaluate(PARTIDAS) == [] and a.evaluate(LINHAS) == [[2, 0], [1, 0]], f"{tag}: 1.119.0: no word cut in the numbers, no gap in the lines ({a.evaluate(PARTIDAS)} {a.evaluate(LINHAS)})")
            check(pg.locator("rel-corpo .g[data-g=habito] .cal").count() == 1, f"{tag}: 1.104.0: the calendar of the habit")
            meses = pg.locator("rel-corpo .cols small").all_inner_texts()
            check(len(meses) == 6 and all(m == m.lower() for m in meses), f"{tag}: 1.119.0: the months in small letters ({meses})")
            fundo = a.evaluate(f"(el) => {{ const r = ({corpo})(el).shadowRoot, d = document.createElement('i'); el.renderRoot.append(d); d.style.background = 'color-mix(in srgb, var(--rv-text) 8%, transparent)'; const c = getComputedStyle(d).backgroundColor; d.remove(); return [c, ...['.cal .n0', '.cols .ct'].map((s) => getComputedStyle(r.querySelector(s)).backgroundColor)]; }}")
            check(len(set(fundo)) == 1, f"{tag}: 1.119.0: the back of the bars is the text, very light, as in the Gráficos ({fundo})")
            blocks = [h.strip() for h in pg.locator("rel-corpo .bloco h2 > span:first-child").all_inner_texts()]
            check(blocks == ["Mercado", "Reforma da cozinha", "Inglês", "Ideias soltas"], f"{tag}: the blocks ({blocks})")
            check(pg.locator("rel-corpo .folha").count() == 5, f"{tag}: the sheets with text")
            marca = pg.locator("rel-corpo .marca")
            check(" ".join(marca.inner_text().split()).lower() == "correria code desenvolvimento de softwares" and marca.locator(".raio svg").count() == 1, f"{tag}: the mark of CorrerIA Code at the end")
            check(pg.locator("text=Ana Souza").count() == 0, f"{tag}: no name of the house")
            check(not pg.evaluate(OVER), f"{tag}: nothing past the edge {pg.evaluate(OVER)}")
            pg.screenshot(path=str(SHOTS / f"relatorio-{scheme}-{w}.png"))

            # 1.127.0 (o dono, com o print da caixa fechada: "deveria aparecer todas na tela, conforme padrão"): one button each
            cats, blocos = a.locator("[aria-labelledby=rep-cat] .pick"), a.locator("[aria-labelledby=rep-bloco] .pick")
            nomes = lambda loc: [o.strip() for o in loc.all_inner_texts()]
            marcado = lambda loc: loc.evaluate_all("(x) => x.filter((b) => b.classList.contains('on') && b.getAttribute('aria-checked') === 'true').map((b) => b.innerText.trim())")
            check(nomes(cats) == ["Todas", "Casa", "Estudos", "Sem categoria"] and marcado(cats) == ["Todas"], f"{tag}: the categories, all on the screen ({nomes(cats)})")
            med = a.locator(".rep-tools .pick").evaluate_all("(x) => x.map((b) => { const r = b.getBoundingClientRect(), g = b.parentElement.getBoundingClientRect(), u = [...b.parentElement.children].filter((c) => Math.abs(c.getBoundingClientRect().top - r.top) < 2).pop().getBoundingClientRect(); return [Math.round(r.height), Math.round(g.right - u.right), b.scrollWidth <= b.clientWidth, !!b.querySelector('.dot, .i')]; })")
            check(len({m[0] for m in med}) == 1 and med[0][0] >= 44 and all(abs(m[1]) <= 1 and m[2] and m[3] for m in med), f"{tag}: buttons of one height, whole names, each line up to the edge ({med})")
            cats.filter(has_text="Casa").tap()
            pg.wait_for_timeout(1200)
            sub = pg.locator("rel-corpo .cab p").inner_text().strip()
            check(sub.startswith("Casa · 2 blocos · 3 folhas"), f"{tag}: Casa ({sub})")
            check(nomes(blocos) == ["Todos", "Mercado", "Reforma da cozinha"], f"{tag}: the blocks of Casa ({nomes(blocos)})")
            blocos.filter(has_text="Reforma da cozinha").tap()
            pg.wait_for_timeout(1200)
            check(pg.locator("rel-corpo .cab p").inner_text().strip().startswith("Reforma da cozinha · 1 folha"), f"{tag}: one block")
            check(pg.locator("rel-corpo .g").count() == 5, f"{tag}: 1.104.0: one block, the charts of it (1.108.2: 5, without Abrem sozinhos)")
            kept = json.loads(pg.evaluate("() => localStorage.getItem('memoria.relatorio')"))
            check(kept == {"categoria": "catcasa0001", "bloco": "reforma0001"}, f"{tag}: the choice is kept ({kept})")
            # Baixar PDF: the file of what is on screen
            href = a.locator(".rep-tools a.btn").get_attribute("href")
            check("/relatorio.pdf?" in href and "categoria=catcasa0001" in href and "bloco=reforma0001" in href, f"{tag}: Baixar PDF of what is chosen ({href})")
            res = pg.request.get(href)
            body = res.body()
            check(res.status == 200 and res.headers["content-type"] == "application/pdf" and body[:8] == b"%PDF-1.4", f"{tag}: the PDF comes")
            check('filename="anotacoes-reforma-da-cozinha-' in res.headers.get("content-disposition", ""), f"{tag}: its name ({res.headers.get('content-disposition')})")
            check(a.locator(".rep-tools a.btn").get_attribute("download").startswith("anotacoes-reforma-da-cozinha-"), f"{tag}: download with the name")
            # 1.129.0 (o dono: "RELATORIOS DEIXAR TER ORDEM DOS CARTÕES EM TODOS OS APPS"): the order and the hidden cards, on the screen and in the PDF
            ordem = lambda: a.evaluate("(el) => [...el.renderRoot.querySelector('rel-corpo').shadowRoot.querySelectorAll('main > .resumo, .g, .bloco')].map((x) => x.dataset.g || x.classList[0])")
            sempre = ["resumo", "parados", "habito", "checklists", "ritmo", "pessoas", "bloco"]
            check(ordem() == sempre and a.locator(".relatorio-tela > :last-child").get_attribute("class") == "now-order", f"{tag}: 1.129.0: the order of always, and the button at the end ({ordem()})")
            vao = a.evaluate("(el) => Math.round(el.renderRoot.querySelector('.relatorio-tela .now-order').getBoundingClientRect().top - el.renderRoot.querySelector('rel-corpo').getBoundingClientRect().bottom)")
            check(vao == 18, f"{tag}: 1.129.3: 18 px from the end of the report to the button ({vao})")
            a.locator(".relatorio-tela .now-order").tap()
            pg.wait_for_timeout(500)
            linhas = a.locator(".sheet .now-cards .row").all_inner_texts()
            check([x.strip() for x in linhas] == ["Resumo", "Blocos parados", "Hábito de escrita", "Listas por marcar há muito tempo", "Ritmo de escrita", "Quem escreve", "Blocos e folhas"], f"{tag}: 1.129.0: a line for each card ({linhas})")
            check(a.evaluate("(el) => { const s = el.renderRoot.querySelector('.sheet'); return [...s.querySelectorAll('*')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.right > innerWidth + 1 || r.left < -1); }).length; }") == 0, f"{tag}: 1.129.0: the window, nothing past the edge")
            pg.screenshot(path=str(SHOTS / f"relatorio-ordem-{scheme}-{w}.png"))
            a.locator(".sheet .now-cards .row", has_text="Resumo").locator(".switch").tap()
            pg.wait_for_timeout(200)
            a.evaluate("(el) => el._saveSettings({ app: { relatorio_ordem: ['ritmo', 'blocos'] } })")
            a.locator(".sheet .sheet-head .icon-btn, .sheet .x").first.tap()
            pg.wait_for_timeout(1200)
            check(ordem() == ["ritmo", "bloco", "parados", "habito", "checklists", "pessoas"], f"{tag}: 1.129.0: the new order, without the Resumo ({ordem()})")
            check("ordem=ritmo%2Cblocos%2Cparados%2Chabito%2Cchecklists%2Cpessoas" in a.locator(".rep-tools a.btn").get_attribute("href"), f"{tag}: 1.129.0: the PDF in the same order")
            pg.locator("rel-corpo .cab").scroll_into_view_if_needed()
            pg.screenshot(path=str(SHOTS / f"relatorio-na-ordem-{scheme}-{w}.png"), full_page=True)
            a.evaluate("(el) => el._saveSettings({ app: { relatorio_ordem: null, relatorio_ocultos: ['resumo', 'parados', 'habito', 'checklists', 'ritmo', 'pessoas', 'blocos'] } })")
            pg.wait_for_timeout(1200)
            check(ordem() == [] and pg.locator("rel-corpo .vazio").inner_text().strip() == "Todos os cartões estão escondidos. Mostre algum em Ordem dos cartões." and a.locator(".relatorio-tela .now-order").count() == 1, f"{tag}: 1.129.0: all hidden: the phrase, and the button stays")
            pg.screenshot(path=str(SHOTS / f"relatorio-sem-cartoes-{scheme}-{w}.png"))
            a.evaluate("(el) => el._saveSettings({ app: { relatorio_ocultos: null } })")
            pg.wait_for_timeout(1200)
            check(ordem() == sempre, f"{tag}: 1.129.0: and everything comes back ({ordem()})")
            # Voltar: back to Mais; opening again keeps the choice
            pg.go_back()
            pg.wait_for_timeout(800)
            check(a.evaluate("(el) => el._view().name") == "more", f"{tag}: Voltar goes back to Mais ({pg.url})")
            a.locator(".more-row", has_text="Relatório").click()
            pg.locator("rel-corpo .cab").wait_for()
            pg.wait_for_timeout(800)
            check(marcado(blocos) == ["Reforma da cozinha"] and pg.locator("rel-corpo .cab p").inner_text().strip().startswith("Reforma da cozinha"), f"{tag}: opening again, the same choice")
            cats.filter(has_text="Todas").tap()
            pg.wait_for_timeout(1200)
            check(pg.locator("rel-corpo .cab p").inner_text().strip().startswith("4 blocos · 5 folhas"), f"{tag}: Todas as categorias: everything again")
            check(json.loads(pg.evaluate("() => localStorage.getItem('memoria.relatorio')")) == {"categoria": "", "bloco": ""}, f"{tag}: and that is kept")
            check(not errs, f"{tag}: no page errors {errs}")
            ctx.close()
        # on the computer: the side bar stays, Relatório marked; Voltar goes back to where it was
        ctx = b.new_context(viewport={"width": 1280, "height": 900}, color_scheme="light")
        ctx.set_default_timeout(8000)
        pg = ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(BASE)
        a = pg.locator("memoria-app")
        a.locator(".page-title").first.wait_for()
        pg.wait_for_timeout(600)
        a.locator(".side .side-link", has_text="Relatório").click()
        pg.locator("rel-corpo .cab").wait_for()
        cur = a.locator('.side .side-link[aria-current="page"]').inner_text().strip()
        check(a.locator(".side").is_visible() and cur == "Relatório", f"computer: the side bar stays, with Relatório marked ({cur!r})")
        # 1.86.2 (o dono: "pq o gráfico mostra o mais, se ele não veio da sessão mais?"): pela barra lateral, sem o ‹ Mais
        check(a.locator(".brand-head .uplink").count() == 0 and a.locator(".brand-head h1.page-title").inner_text().strip() == "Relatório", "computer: o título, sem o ‹ Mais")
        # 1.119.0: open on the computer; 1.127.0: the two groups of buttons one under the other, the width of the card
        campos, m = a.evaluate(CAMPOS), a.evaluate(MEDIDA)
        check([c[0] for c in campos] == ["Categoria", "Bloco"] and len(m) == 3 and (m[0][0], m[0][3]) == (m[1][0], m[1][3]) and m[1][2] - m[1][1] > m[0][2] and m[0][0] > 800 and m[2][:2] == [280, 50], f"computer: Categoria and Bloco one under the other, Baixar PDF with 280 px ({campos} {m})")
        check(a.evaluate(LINHAS) == [[3, 0]], f"computer: the 3 numbers in a line ({a.evaluate(LINHAS)})")
        pg.screenshot(path=str(SHOTS / "relatorio-computador.png"))
        a.locator(".rep-tools .filters-label").click()
        pg.wait_for_timeout(300)
        larg = a.evaluate("(el) => { const p = el.renderRoot.querySelector('.rep-tools'), c = p.querySelector('.panel').getBoundingClientRect(), b = p.querySelector('a.btn').getBoundingClientRect(); return [Math.round(b.width), Math.round(c.right - b.right), Math.round(b.top - c.bottom)]; }")
        check(larg == [280, 0, 18], f"computer: folded, Baixar PDF stays below the card, on the right ({larg})")
        a.locator(".rep-tools .filters-label").click()
        pg.wait_for_timeout(300)
        pg.go_back()
        pg.wait_for_timeout(800)
        check(a.evaluate("(el) => el._view().name") == "now", f"computer: Voltar goes back to Agora ({a.evaluate('(el) => el._view().name')})")
        # 1.118.0: opened without the server: the reason and Tentar de novo; back, it opens by itself
        procs[1].terminate()
        procs[1].wait(10)
        pg.wait_for_timeout(600)
        a.locator(".side .side-link", has_text="Relatório").click()
        falta = a.locator(".nao-veio")
        falta.wait_for()
        check(falta.locator("p").inner_text() == "Sem conexão com o Home Assistant." and falta.locator(".btn", has_text="Tentar de novo").count() == 1, f"without the server: the reason and the button ({falta.inner_text()!r})")
        pg.screenshot(path=str(SHOTS / "relatorio-sem-servidor.png"))
        procs[1] = subprocess.Popen(["node", "memoria/rootfs/app/server.js"], cwd=REPO, env=env, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        pg.locator("rel-corpo .cab").wait_for(timeout=40000)
        check(falta.count() == 0, "back: the Relatório opens by itself")
        # 1.119.0: the house without sheets: when the report shows up, and Adicionar
        a.evaluate("(el) => { const d = structuredClone(el._data); d.pages = []; el._applyReset(d); }")
        pg.wait_for_timeout(400)
        lido = " ".join(a.locator(".relatorio-tela").inner_text().split())
        check("O relatório aparece quando houver folhas escritas." in lido and [x.strip() for x in a.locator(".relatorio-tela .sheet-actions .btn").all_inner_texts()] == ["Ver blocos", "Adicionar"] and a.locator("rel-corpo").count() == 0, f"without sheets: the sentence and the buttons ({lido!r})")
        pg.screenshot(path=str(SHOTS / "relatorio-sem-folhas.png"))
        # the first sheet comes (from another device): the report opens, asked again
        a.evaluate("(el) => { el._repHtml = ''; const d = structuredClone(el._data); d.pages = [{ id: 'pgprimeira1', block: d.blocks[0].id, text: 'A primeira', times: [], order: 0, created: Date.now(), updated: Date.now() }]; el._applyReset(d); }")
        pg.locator("rel-corpo .cab").wait_for()
        check(a.locator(".rep-tools .filters-label").count() == 1, "the first sheet: the report opens by itself")
        check(not errs, f"computer: no page errors {errs}")
        ctx.close()
        b.close()
finally:
    for pr in procs:
        pr.terminate()
    for pr in procs:
        try:
            pr.wait(10)
        except subprocess.TimeoutExpired:
            pr.kill()
    shutil.rmtree(tmp, ignore_errors=True)  # os dados do servidor de teste (as capturas ficam em SHOTS)

print(f"{n_ok} checks passed" if not failed else f"{len(failed)} FAILED, {n_ok} passed")
print(f"screenshots in {SHOTS}")
sys.exit(1 if failed else 0)
