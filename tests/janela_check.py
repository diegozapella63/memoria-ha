# MemorIA 1.74.0 («Adicionar pelo CorrerIA»; o dono: "não queria escrever as telas do zero no correria para inserir, ele
# deveria abrir a tela do próprio app"): a página do app dentro de um quadro (iframe) da mesma origem, como o CorrerIA
# abre, com o <tela>/?novo=<tipo>&janela=1: só a janela de cadastro daquele tipo, na página toda (sem a barra de baixo, a
# barra lateral, o alto e o fundo escuro da janela), os avisos para a página em volta (pronto, salvo com o nome, fechou;
# um tipo que não há: fechou com erro "tipo"), a ordem fechar (sem mudança fecha; com mudança, a pergunta «Salvar as
# mudanças?», e o fechar de novo fecha sem salvar) e nenhuma entrada no histórico do navegador. Salva de verdade: sobe o
# dev/fake-ha.mjs e o servidor com a casa inventada de tests/fixtures/casa.mjs, e confere no /api/export/json. E o caminho
# /novo/<tipo> (o painel do Home Assistant passa o caminho): o app normal, com a janela daquele tipo aberta.
#   python3 tests/janela_check.py [pasta das capturas]
import json, os, shutil, socket, subprocess, sys, tempfile, time, urllib.request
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


tmp = Path(tempfile.mkdtemp(prefix="memoria-janela-"))
(tmp / "media").mkdir()
subprocess.run(["node", "-e", "import('./tests/fixtures/casa.mjs').then((m) => require('fs').writeFileSync(process.argv[1], JSON.stringify(m.casa(Date.now()))))", str(tmp / "memoria.json")], cwd=REPO, check=True)
ha_port, port = free_port(), free_port()
env = dict(os.environ, FAKE_HA_PORT=str(ha_port), FAKE_MEDIA_DIR=str(tmp / "media"))
procs = [subprocess.Popen(["node", "dev/fake-ha.mjs"], cwd=REPO, env=env, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)]
wait_port(ha_port)
env = dict(os.environ, MEMORIA_DEV="1", PORT=str(port), HA_WS_URL=f"ws://127.0.0.1:{ha_port}/api/websocket", HA_REST_URL=f"http://127.0.0.1:{ha_port}/api", HA_TOKEN="dev", DATA_DIR=str(tmp), MEDIA_DIR=str(tmp / "media"), SHARE_DIR=str(tmp / "share"))
procs.append(subprocess.Popen(["node", "memoria/rootfs/app/server.js"], cwd=REPO, env=env, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL))
check(wait_port(port), "o servidor subiu")
BASE = f"http://127.0.0.1:{port}"


def dados():
    with urllib.request.urlopen(f"{BASE}/api/export/json") as r:
        return json.loads(r.read().decode("utf-8"))


# a página em volta (o CorrerIA), da mesma origem: o quadro, e cada aviso que chega dele guardado em window.avisos
CASCA = """<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;height:100%}iframe{border:0;width:100%;height:100%;display:block}</style></head>
<body><iframe id="q"></iframe><script>
window.avisos = [];
addEventListener('message', (e) => { if (e.source === document.getElementById('q').contentWindow && e.origin === location.origin) window.avisos.push(e.data); });
// um quadro novo a cada janela, como o CorrerIA (trocar o src de um quadro já aberto põe uma entrada no histórico)
window.abrir = (src) => { window.avisos = []; const v = document.getElementById('q'), n = document.createElement('iframe'); n.id = 'q'; n.src = src; v.replaceWith(n); };
window.ordem = (msg) => document.getElementById('q').contentWindow.postMessage(msg, location.origin);
</script></body></html>"""


def esperar(pg, pred, ms=8000):
    end = time.time() + ms / 1000
    while time.time() < end:
        av = pg.evaluate("window.avisos")
        if pred(av):
            return av
        pg.wait_for_timeout(100)
    return pg.evaluate("window.avisos")


try:
    with sync_playwright() as p:
        b = p.chromium.launch()
        for scheme, w, h in (("dark", 390, 844), ("light", 320, 640), ("light", 1280, 860)):
            tag = f"{scheme} {w}px"
            movel = w < 1000
            ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=2 if movel else 1, color_scheme=scheme, has_touch=movel, is_mobile=movel)
            ctx.set_default_timeout(8000)
            ctx.route(f"{BASE}/casca.html", lambda r: r.fulfill(status=200, content_type="text/html; charset=utf-8", body=CASCA))
            pg = ctx.new_page()
            errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)))
            pg.goto(f"{BASE}/casca.html")
            hist0 = pg.evaluate("history.length")
            fr = pg.frame_locator("#q")
            app = fr.locator("memoria-app")

            # ---- o bloco: só a janela, na página toda; salva de verdade e avisa salvo com o nome
            pg.evaluate("window.abrir('./?novo=bloco&janela=1')")
            av = esperar(pg, lambda a: any(x.get("novo") == "pronto" for x in a))
            check({"novo": "pronto", "tipo": "bloco"} in av, f"{tag}: bloco: o aviso pronto ({av})")
            sheet = app.locator(".sheet")
            check(sheet.locator(".sheet-head h3").inner_text().strip() == "Novo bloco", f"{tag}: bloco: a janela Novo bloco de sempre")
            so = app.evaluate("""(el) => { const r = el.renderRoot, s = r.querySelector('.sheet').getBoundingClientRect(), cs = getComputedStyle(r.querySelector('.sheet'));
              const vis = (q) => [...r.querySelectorAll(q)].some((x) => x.getClientRects().length && getComputedStyle(x).display !== 'none');
              return { nav: vis('nav'), side: vis('.side'), page: vis('.page, main'), scrim: vis('.scrim'), grab: vis('.grab'),
                caixa: [Math.round(s.left), Math.round(s.top), Math.round(s.width), Math.round(s.height)], raio: cs.borderTopLeftRadius, sombra: cs.boxShadow,
                fundo: cs.backgroundColor, w: innerWidth, h: innerHeight }; }""")
            check(not so["nav"] and not so["side"] and not so["page"] and not so["scrim"] and not so["grab"], f"{tag}: bloco: sem a barra, a lateral, a tela de trás e o fundo escuro ({so})")
            check(so["caixa"] == [0, 0, so["w"], so["h"]] and so["raio"] == "0px" and so["sombra"] == "none", f"{tag}: bloco: a janela ocupa a página toda ({so['caixa']}, {so['raio']}, {so['sombra']})")
            pg.screenshot(path=str(SHOTS / f"janela-{scheme}-{w}-bloco.png"))
            sheet.locator("input[type=text]").first.fill(f"Caderno da Ana {w}")
            sheet.locator(".sheet-actions .btn.primary").click()
            av = esperar(pg, lambda a: any(x.get("novo") in ("salvo", "fechou") for x in a))
            check({"novo": "salvo", "tipo": "bloco", "nome": f"Caderno da Ana {w}"} in av and not any(x.get("novo") == "fechou" for x in av), f"{tag}: bloco: o aviso salvo com o nome, sem o fechou ({av})")
            check(any(x["name"] == f"Caderno da Ana {w}" for x in dados()["blocks"]), f"{tag}: bloco: gravado de verdade")
            check(pg.evaluate("history.length") == hist0, f"{tag}: bloco: nenhuma entrada no histórico ({pg.evaluate('history.length')} e {hist0})")

            # ---- a categoria: a ordem fechar sem mudança fecha
            pg.evaluate("window.abrir('./?novo=categoria&janela=1')")
            av = esperar(pg, lambda a: any(x.get("novo") == "pronto" for x in a))
            check({"novo": "pronto", "tipo": "categoria"} in av, f"{tag}: categoria: pronto")
            pg.evaluate("window.ordem({novo: 'fechar'})")
            av = esperar(pg, lambda a: any(x.get("novo") == "fechou" for x in a))
            check({"novo": "fechou", "tipo": "categoria"} in av, f"{tag}: categoria: fechar sem mudança fecha ({av})")
            # com mudança: a pergunta; o fechar de novo fecha sem salvar
            pg.evaluate("window.abrir('./?novo=categoria&janela=1')")
            esperar(pg, lambda a: any(x.get("novo") == "pronto" for x in a))
            app.locator(".sheet input[type=text]").first.fill("Receitas de Beto")
            pg.evaluate("window.ordem({novo: 'fechar'})")
            pg.wait_for_timeout(500)
            check(app.locator(".sair-caixa").is_visible() and not any(x.get("novo") == "fechou" for x in pg.evaluate("window.avisos")), f"{tag}: categoria: com mudança, a pergunta Salvar as mudanças?")
            pg.screenshot(path=str(SHOTS / f"janela-{scheme}-{w}-pergunta.png"))
            pg.evaluate("window.ordem({novo: 'fechar'})")
            av = esperar(pg, lambda a: any(x.get("novo") == "fechou" for x in a))
            check({"novo": "fechou", "tipo": "categoria"} in av, f"{tag}: categoria: o fechar com a pergunta aberta fecha sem salvar ({av})")
            check(not any(c["name"] == "Receitas de Beto" for c in dados()["categories"]), f"{tag}: categoria: não foi gravada")
            # salvar uma: o aviso salvo com o nome
            pg.evaluate("window.abrir('./?novo=categoria&janela=1')")
            esperar(pg, lambda a: any(x.get("novo") == "pronto" for x in a))
            app.locator(".sheet input[type=text]").first.fill(f"Viagens {w}")
            app.locator(".sheet .btn.primary").click()
            av = esperar(pg, lambda a: any(x.get("novo") in ("salvo", "fechou") for x in a))
            check({"novo": "salvo", "tipo": "categoria", "nome": f"Viagens {w}"} in av, f"{tag}: categoria: salvo ({av})")
            check(any(c["name"] == f"Viagens {w}" for c in dados()["categories"]), f"{tag}: categoria: gravada de verdade")

            # ---- a folha: Escrever, no bloco escolhido; e o X da janela avisa fechou
            pg.evaluate("window.abrir('./?novo=folha&janela=1')")
            av = esperar(pg, lambda a: any(x.get("novo") == "pronto" for x in a))
            check({"novo": "pronto", "tipo": "folha"} in av and app.locator(".sheet .sheet-head h3").inner_text().strip() == "Nova folha", f"{tag}: folha: a janela Nova folha")
            pg.screenshot(path=str(SHOTS / f"janela-{scheme}-{w}-folha.png"))
            # o Colar mensagem (uma sub-janela) abre e volta pelo botão dela, sem entrada no histórico
            app.locator(".sheet .imp-opt", has_text="Colar mensagem").click()
            pg.wait_for_timeout(300)
            check(app.locator(".sheet .sheet-head h3").inner_text().strip() == "Colar mensagem", f"{tag}: folha: o Colar mensagem")
            app.locator(".sheet .sheet-head .back").click()
            pg.wait_for_timeout(400)
            check(app.locator(".sheet .sheet-head h3").inner_text().strip() == "Nova folha", f"{tag}: folha: a seta volta para as opções")
            app.locator(".sheet .new-strip .main").click()
            pg.wait_for_timeout(300)
            check(app.locator(".sheet .sheet-head h3").inner_text().strip() == "Escrever", f"{tag}: folha: o Escrever fica na janela")
            alvo = app.locator(".sheet .block-pick .pick").nth(0)
            nome_bloco = alvo.inner_text().strip() if alvo.count() else ""
            if alvo.count():
                alvo.click()
            app.locator(".sheet textarea").fill(f"Lista da Ana {w}\nPão e café")
            app.locator(".sheet .sheet-actions .btn.primary").click()
            av = esperar(pg, lambda a: any(x.get("novo") in ("salvo", "fechou") for x in a))
            check({"novo": "salvo", "tipo": "folha", "nome": f"Lista da Ana {w}"} in av, f"{tag}: folha: salvo com a primeira linha ({av})")
            check(any(pg_["text"].startswith(f"Lista da Ana {w}") for pg_ in dados()["pages"]), f"{tag}: folha: gravada de verdade (no bloco {nome_bloco})")
            pg.evaluate("window.abrir('./?novo=folha&janela=1')")
            esperar(pg, lambda a: any(x.get("novo") == "pronto" for x in a))
            app.locator(".sheet .sheet-head button[aria-label=Fechar]").click()
            av = esperar(pg, lambda a: any(x.get("novo") == "fechou" for x in a))
            check({"novo": "fechou", "tipo": "folha"} in av, f"{tag}: folha: o X avisa fechou ({av})")

            # ---- um tipo que não há
            pg.evaluate("window.abrir('./?novo=consumivel&janela=1')")
            av = esperar(pg, lambda a: any(x.get("novo") == "fechou" for x in a))
            check({"novo": "fechou", "tipo": "consumivel", "erro": "tipo"} in av and not any(x.get("novo") == "pronto" for x in av), f"{tag}: um tipo que não há: fechou com erro ({av})")
            check(pg.evaluate("history.length") == hist0, f"{tag}: no fim, nenhuma entrada no histórico do navegador")

            # ---- o caminho /novo/<tipo> pelo painel do Home Assistant: o app normal, com a janela aberta e a entrada dela
            pg.evaluate("window.abrir('./')")
            app.locator(".page-title").first.wait_for()
            pg.wait_for_timeout(500)
            pg.evaluate("document.getElementById('q').contentWindow.postMessage({type: 'home-assistant/properties', route: {path: '/novo/bloco'}}, '*')")
            pg.wait_for_timeout(600)
            check(app.locator(".sheet .sheet-head h3").inner_text().strip() == "Novo bloco" and app.locator(".page").count() >= 1, f"{tag}: /novo/bloco: o app com a janela Novo bloco")
            check(app.evaluate("(el) => !!(history.state && history.state.rvSheet)"), f"{tag}: /novo/bloco: com a entrada de sempre no histórico")
            novos = [x for x in pg.evaluate("window.avisos") if isinstance(x, dict) and "novo" in x]
            check(novos == [], f"{tag}: /novo/bloco: fora do modo janela, nenhum aviso ({novos})")
            check(not errs, f"{tag}: sem erros na página {errs[:2]}")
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
