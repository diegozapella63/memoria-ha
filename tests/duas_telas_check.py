# MemorIA 1.119.0: nada do que se escreve se perde. O servidor de verdade e duas telas (o celular da Ana e o computador do
# Beto) na mesma folha: cada um marca caixas e escreve ao mesmo tempo, em linhas diferentes (fica tudo, em uma folha só) e na
# mesma linha (as duas versões, e só duas); a folha e o bloco apagados no outro aparelho; o Desfazer da folha (com os horários)
# e o do bloco; a conexão que cai (o servidor é parado e volta), com o app aberto e com o app fechado; apagar sem conexão; e um
# texto maior que uma folha. Uma casa inventada (tests/fixtures/casa.mjs).
#   python3 tests/duas_telas_check.py [pasta das fotos]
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


def ate(fn, t=8):
    """Espera fn() ficar verdade (ou o tempo acabar) e devolve o último valor."""
    end = time.time() + t
    v = fn()
    while not v and time.time() < end:
        time.sleep(0.1)
        v = fn()
    return v


tmp = Path(tempfile.mkdtemp(prefix="memoria-duas-"))
(tmp / "media").mkdir()
subprocess.run(["node", "-e", "import('./tests/fixtures/casa.mjs').then((m) => require('fs').writeFileSync(process.argv[1], JSON.stringify(m.casa(Date.now()))))", str(tmp / "memoria.json")], cwd=REPO, check=True)
ha_port, port = free_port(), free_port()
ha = subprocess.Popen(["node", "dev/fake-ha.mjs"], cwd=REPO, env=dict(os.environ, FAKE_HA_PORT=str(ha_port), FAKE_MEDIA_DIR=str(tmp / "media")), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
wait_port(ha_port)
env = dict(os.environ, MEMORIA_DEV="1", PORT=str(port), HA_WS_URL=f"ws://127.0.0.1:{ha_port}/api/websocket", HA_REST_URL=f"http://127.0.0.1:{ha_port}/api", HA_TOKEN="dev", DATA_DIR=str(tmp), MEDIA_DIR=str(tmp / "media"), SHARE_DIR=str(tmp / "share"))
srv = None


def sobe():
    global srv
    srv = subprocess.Popen(["node", "memoria/rootfs/app/server.js"], cwd=REPO, env=env, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    return wait_port(port)


def para():
    time.sleep(2.2)  # o arquivo é gravado um instante depois da última mudança
    srv.kill()
    srv.wait()


check(sobe(), "o servidor está de pé")
BASE = f"http://127.0.0.1:{port}/"
SEM = "Sem conexão. O que você escrever fica guardado neste aparelho."

try:
    with sync_playwright() as p:
        b = p.chromium.launch()
        errs = []

        def tela(ctx):
            pg = ctx.new_page()
            pg.on("pageerror", lambda e: errs.append(str(e)))
            pg.goto(BASE)
            pg.locator("memoria-app").locator("main .page").first.wait_for()
            pg.wait_for_timeout(400)
            return pg

        fone = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, has_touch=True, is_mobile=True)
        comp = b.new_context(viewport={"width": 1280, "height": 900})
        for c in (fone, comp):
            c.set_default_timeout(8000)
        ana, beto = tela(fone), tela(comp)
        el = lambda pg, js, arg=None: pg.locator("memoria-app").evaluate(js, arg)
        # as folhas de um bloco como o servidor as tem, e como uma tela mostra
        textos = lambda pg, bloco: el(pg, "async (el, b) => (await el.api.bootstrap()).data.pages.filter((p) => p.block === b).sort((x, y) => x.created - y.created).map((p) => p.text)", bloco)
        aberta = lambda pg: el(pg, "(el) => (el._page(el._pad && el._pad.page) || {}).text")
        aviso = lambda pg: el(pg, "(el) => (el._toast && el._toast.text) || ''")
        limpo = lambda pg: el(pg, "(el) => el._saving.size === 0 && !localStorage.getItem('memoria.nao-salvo')")

        def bloco(nome, *folhas):
            """Um bloco novo, com as folhas; as duas telas abrem a primeira."""
            ids = el(ana, """async (el, [nome, folhas]) => {
              const b = await el.api.saveBlock({ name: nome });
              const ids = [b.id];
              for (const text of folhas) { ids.push((await el.api.savePage({ block: b.id, text })).id); await new Promise((r) => setTimeout(r, 5)); }
              return ids;
            }""", [nome, list(folhas)])
            for pg in (ana, beto):
                ate(lambda: el(pg, "(el, id) => !!el._page(id)", ids[-1]))
                el(pg, "(el, [b, p]) => el._openPage(b, p)", ids[:2])
                pg.wait_for_timeout(350)
            return ids

        def cursor(pg, pos=None):
            """A pessoa toca na folha (no celular, só o toque abre o teclado: teclado.js) e põe o cursor na letra pos (sem dizer, no fim)."""
            bx = pg.locator("memoria-app").locator(".pad .leaf").first.bounding_box()
            pg.mouse.click(bx["x"] + bx["width"] / 2, bx["y"] + bx["height"] * 0.7)
            pg.wait_for_timeout(100)
            el(pg, """(el, pos) => {
              const p = el._page(el._pad.page), at = pos == null ? p.text.length : pos;
              const tas = [...el.renderRoot.querySelectorAll(".pad textarea.ink")];
              const seg = tas.length > 1 && at > tas[0].value.length, ta = seg ? tas[1] : tas[0];
              ta.focus({ preventScroll: true });
              const n = seg ? at - tas[0].value.length - 1 : at;
              ta.setSelectionRange(n, n);
            }""", pos)
            pg.wait_for_timeout(150)

        def onde(pg):
            """O texto da folha com o cursor em |."""
            return el(pg, "(el) => { const ta = el.renderRoot.activeElement; if (!ta || !ta.matches('textarea.ink')) return 'sem o cursor'; const t = el._page(el._pad.page).text, at = el._absOf(ta, ta.selectionStart); return t.slice(0, at) + '|' + t.slice(at); }")

        # ---------- ME-F02: a mesma folha nas duas telas
        lista, folha = bloco("Compras da festa", "Festa\n☐ Pão\n☐ Leite\n☐ Ovos\n☐ Café")[:2]
        caixas = [pg.locator("memoria-app").locator(".ink-view:not(.measure) .chk") for pg in (ana, beto)]
        caixas[0].nth(0).click(no_wait_after=True)
        caixas[1].nth(1).click(no_wait_after=True)
        caixas[0].nth(2).click(no_wait_after=True)
        caixas[1].nth(3).click(no_wait_after=True)
        todas = "Festa\n☑ Pão\n☑ Leite\n☑ Ovos\n☑ Café"
        check(ate(lambda: aberta(ana) == todas and aberta(beto) == todas), f"cada um marcou duas caixas: as quatro marcadas nas duas telas ({aberta(ana)!r})")
        check(textos(ana, lista) == [todas], f"em uma folha só ({textos(ana, lista)})")

        cursor(ana, 5)
        cursor(beto)
        for i in range(4):  # os dois escrevendo ao mesmo tempo, com pausas em que cada um salva
            ana.keyboard.type([" da", " Ana", " e do", " Beto"][i], delay=40)
            beto.keyboard.type([" com", " leite", " e", " mel"][i], delay=40)
            ana.wait_for_timeout([700, 100, 900, 50][i])
        juntos = "Festa da Ana e do Beto\n☑ Pão\n☑ Leite\n☑ Ovos\n☑ Café com leite e mel"
        check(ate(lambda: aberta(ana) == juntos and aberta(beto) == juntos and limpo(ana) and limpo(beto)), f"os dois escreveram em linhas diferentes: tudo nas duas telas ({aberta(ana)!r} e {aberta(beto)!r})")
        check(textos(ana, lista) == [juntos], "e na única folha do bloco")
        check(onde(ana) == juntos.replace("Beto\n", "Beto|\n"), f"o cursor da Ana ficou no lugar ({onde(ana)!r})")
        check(onde(beto) == juntos + "|", f"e o do Beto também ({onde(beto)!r})")
        ana.screenshot(path=str(SHOTS / "duas-junto-390.png"))
        check(aviso(ana) == "" and aviso(beto) == "", "sem aviso nenhum")

        jantar, _ = bloco("Jantar", "Jantar:")
        cursor(ana)
        cursor(beto)
        el(beto, "(el) => { el._segura = el.api.savePage; el.api.savePage = async (x) => (await new Promise((r) => (el._solta = r)), el._segura.call(el.api, x)); }")
        beto.keyboard.type(" lasanha")
        beto.wait_for_timeout(750)
        ana.keyboard.type(" pizza")
        ate(lambda: textos(ana, jantar) == ["Jantar: pizza"])
        el(beto, "(el) => { el.api.savePage = el._segura; el._solta(); }")
        check(ate(lambda: "virou uma folha nova" in aviso(beto)), f"na mesma linha: a versão do Beto vira uma folha nova ({aviso(beto)!r})")
        beto.wait_for_timeout(300)
        beto.screenshot(path=str(SHOTS / "duas-conflito-1280.png"))
        check(onde(beto) == "Jantar: lasanha|", f"e ele continua escrevendo nela ({onde(beto)!r})")
        for parte in (" de", " queijo", " com", " salada"):
            beto.keyboard.type(parte)
            ana.keyboard.type("!")
            beto.wait_for_timeout(750)
        duas = ["Jantar: pizza!!!!", "Jantar: lasanha de queijo com salada"]
        check(ate(lambda: textos(ana, jantar) == duas), f"e só há duas folhas, por mais que os dois escrevam ({textos(ana, jantar)})")

        # ---------- ME-F05: a folha e o bloco apagados no outro aparelho
        recados, r1 = bloco("Recados", "Ligar para a escola", "Outro recado")[:2]
        cursor(ana)
        ana.keyboard.type(" amanhã cedo")
        el(beto, "(el, id) => el.api.deletePage(id)", r1)
        check(ate(lambda: aviso(ana) == "Esta folha foi apagada em outro aparelho. O que você escreveu virou uma folha nova."), f"o Beto apagou a folha em que a Ana escrevia: o aviso ({aviso(ana)!r})")
        ana.wait_for_timeout(300)
        ana.screenshot(path=str(SHOTS / "duas-apagada-390.png"))
        check(onde(ana) == "Ligar para a escola amanhã cedo|", f"e a Ana continua na folha nova ({onde(ana)!r})")
        ana.keyboard.type("!")
        check(ate(lambda: textos(beto, recados) == ["Outro recado", "Ligar para a escola amanhã cedo!"]), f"com tudo o que ela escreveu ({textos(beto, recados)})")
        el(beto, "(el, b) => el._openPage(b)", recados)
        beto.wait_for_timeout(300)
        ana.locator("memoria-app").evaluate("(el, b) => el.api.deleteBlock(b)", recados)
        check(ate(lambda: aviso(beto) == "Este bloco foi apagado em outro aparelho." and el(beto, "(el) => el._view().name") == "shelf"), f"o bloco apagado: o Beto volta para Blocos, com o aviso ({aviso(beto)!r})")

        # ---------- ME-F01 e ME-T13: o Desfazer
        remedios, d1 = bloco("Remédios da Ana", "☐ Vitamina", "Segunda folha")[:2]
        el(ana, "(el, id) => el.api.savePage({ id, times: ['07:00', '19:00'], dur: 60 })", d1)
        ate(lambda: el(ana, "(el, id) => (el._page(id).times || []).length", d1) == 2)
        antes = el(ana, "(el, id) => { const { updated, ...p } = el._page(id); return p; }", d1)
        a = ana.locator("memoria-app")

        def apaga_folha(pg):
            """O ⋯ da folha › a lixeira › Apagar folha."""
            q = pg.locator("memoria-app")
            q.locator('.pad [aria-label="Opções da folha"]').first.click()
            q.locator('.sheet [aria-label="Apagar folha"]').click()
            q.locator(".sheet .btn.danger", has_text="Apagar folha").click()

        apaga_folha(ana)
        ate(lambda: textos(beto, remedios) == ["Segunda folha"])
        a.locator(".toast button", has_text="Desfazer").click()
        ate(lambda: len(textos(beto, remedios)) == 2)
        depois = el(beto, "async (el, id) => { const { updated, ...p } = (await el.api.bootstrap()).data.pages.find((p) => p.id === id) || {}; return p; }", d1)
        check(depois == antes, f"Desfazer a folha apagada: ela volta igual, com os horários e o Fica no Agora ({depois})")
        ana.wait_for_timeout(400)
        a.locator("nav .tab", has_text="Blocos").click()
        ana.wait_for_timeout(400)
        el(ana, "(el, b) => el._openBlockSheet(el._block(b))", remedios)
        a.locator('.sheet [aria-label="Apagar bloco"]').click()
        ana.wait_for_timeout(300)
        texto = a.locator(".sheet").inner_text()
        ana.screenshot(path=str(SHOTS / "duas-apagar-bloco-390.png"))
        check("As 2 folhas deste bloco também serão apagadas." in texto and "Não dá para desfazer" not in texto, f"a confirmação do bloco, sem o «Não dá para desfazer» ({texto!r})")
        a.locator(".sheet .btn.danger", has_text="Apagar bloco").click()
        check(ate(lambda: textos(beto, remedios) == []), "o bloco saiu com as folhas")
        ana.wait_for_timeout(200)
        ana.screenshot(path=str(SHOTS / "duas-desfazer-bloco-390.png"))
        a.locator(".toast button", has_text="Desfazer").click()
        check(ate(lambda: len(textos(beto, remedios)) == 2 and el(beto, "(el, b) => (el._block(b) || {}).name", remedios) == "Remédios da Ana"), f"e o Desfazer traz o bloco e as folhas, nas duas telas ({textos(beto, remedios)})")
        check(aviso(ana) == "Bloco de volta aos blocos", f"com o aviso ({aviso(ana)!r})")

        # ---------- ME-F07, F09 e C01: sem conexão
        viagem, v1 = bloco("Viagem", "Malas", "Documentos")[:2]
        cursor(ana)
        para()
        faixa = a.locator(".offline")
        faixa.wait_for()
        check(faixa.inner_text().strip() == SEM, f"o servidor caiu: a faixa diz o que acontece ({faixa.inner_text()!r})")
        ana.keyboard.type(" e mochilas")
        ana.wait_for_timeout(900)
        for w, h in ((390, 844), (320, 740)):
            ana.set_viewport_size({"width": w, "height": h})
            ana.wait_for_timeout(250)
            ana.screenshot(path=str(SHOTS / f"duas-sem-conexao-{w}.png"))
        ana.set_viewport_size({"width": 390, "height": 844})
        g = el(ana, "() => Object.values(JSON.parse(localStorage.getItem('memoria.nao-salvo') || '{}')).map((x) => x.text)")
        check(g == ["Malas e mochilas"], f"o que ela escreve fica guardado no aparelho ({g})")
        apaga_folha(beto)
        beto.wait_for_timeout(300)
        check(aviso(beto) == "Sem conexão: a folha não foi apagada" and aberta(beto) == "Malas", f"apagar sem conexão: a folha fica, e a tela diz ({aviso(beto)!r}, {aberta(beto)!r})")
        check(sobe(), "o servidor voltou")
        check(ate(lambda: el(ana, "(el) => el._online") and el(beto, "(el) => el._online") and textos(beto, viagem) == ["Malas e mochilas", "Documentos"], 25), f"e o texto foi sozinho ({textos(beto, viagem) if el(beto, '(el) => el._online') else 'sem conexão'})")
        check(ate(lambda: limpo(ana) and not faixa.count()), "sem a faixa, e sem nada guardado no aparelho")
        check(onde(ana) == "Malas e mochilas|", f"a Ana ainda com o cursor no lugar ({onde(ana)!r})")

        para()
        faixa.wait_for()
        ana.keyboard.type(" novas")
        ana.wait_for_timeout(200)
        ana.close()  # o app fecha sem ter salvado
        sobe()
        check(ate(lambda: el(beto, "(el) => el._online && !el._aReler"), 25) and textos(beto, viagem)[0] == "Malas e mochilas", "o app da Ana fechou sem conexão: o servidor não tem o que ela escreveu")
        el(beto, "(el, [b, id]) => el.api.savePage({ id, block: b, text: 'Lista da viagem\\nMalas e mochilas' })", [viagem, v1])
        ana = tela(fone)
        a = ana.locator("memoria-app")
        check(ate(lambda: textos(beto, viagem) == ["Lista da viagem\nMalas e mochilas novas", "Documentos"]), f"ela abre de novo: o texto vai, junto com o que mudou no meio ({textos(beto, viagem)})")
        check(ate(lambda: limpo(ana)), "e o aparelho não guarda mais nada")

        # ---------- 1.121.0: Adicionar sem conexão, e a janela descartada antes de ela voltar: esse bloco não nasce depois
        def novo_bloco(nome):
            el(ana, "(el) => el._openBlockSheet(null)")
            a.locator(".sheet input[type=text]").first.fill(nome)
            a.locator(".sheet .btn.primary").click()

        para()
        a.locator(".offline").wait_for()
        novo_bloco("Feira de sábado")
        a.locator(".sheet .btn.primary").click(force=True)  # outro toque, enquanto espera
        el(ana, "(el) => el._fechar()")
        a.locator(".sair-descartar").click()
        a.locator(".sheet").wait_for(state="detached")
        novo_bloco("Feira de domingo")
        sobe()
        # a tentativa de conexão que falha antes de ele subir devolve o pedido na hora: a janela fica aberta, com o nome, e ela toca de novo
        ate(lambda: el(ana, "(el) => el._online"), 25)
        if not ate(lambda: el(ana, "(el) => !el._sheet"), 2):
            a.locator(".sheet .btn.primary").click()
        feiras = lambda: el(beto, "async (el) => (await el.api.bootstrap()).data.blocks.map((b) => b.name).filter((n) => n.startsWith('Feira de'))")
        ate(lambda: el(beto, "(el) => el._online") and feiras(), 25)
        ana.wait_for_timeout(1500)
        check(feiras() == ["Feira de domingo"], f"Adicionar sem conexão e Descartar: só nasce o bloco que ela quis ({feiras()})")
        check(ate(lambda: el(ana, "(el) => !el._sheet && el._block(el._view().id)?.name") == "Feira de domingo"), "e a tela abre nele")

        # ---------- ME-F06: um texto maior que uma folha
        ata = bloco("Ata", "Ata da reunião\n", "A folha seguinte")[0]
        comprido = "\n".join(f"linha {i}" for i in range(12000))
        cursor(ana)
        el(ana, """(el, t) => { const ta = el.renderRoot.activeElement; ta.setRangeText(t, ta.selectionStart, ta.selectionEnd, "end"); ta.dispatchEvent(new Event("input", { bubbles: true, composed: true })); }""", comprido)
        # o aviso, quando ele aparece na tela (130 mil letras num computador ocupado demoram a desenhar)
        dito = ana.locator("memoria-app").locator(".toast span", has_text="folhas seguidas").first.inner_text(timeout=30000)
        check(dito == "O texto não cabe numa folha só: ficou em 3 folhas seguidas.", f"colar 130 mil letras: o aviso ({dito!r})")
        ana.wait_for_timeout(300)
        ana.screenshot(path=str(SHOTS / "duas-comprido-390.png"))
        ate(lambda: len(textos(beto, ata)) == 4 and limpo(ana), 15)
        t = textos(beto, ata)
        check(len(t) == 4 and t[3] == "A folha seguinte" and "\n".join(t[:3]) == "Ata da reunião\n" + comprido, f"em 3 folhas seguidas, antes da que já vinha depois, sem perder nada ({[len(x) for x in t]})")
        check(onde(ana).endswith("linha 11999|"), f"e o cursor no fim do que foi colado ({onde(ana)[-20:]!r})")

        check(errs == [], f"sem erro na página ({errs})")
        b.close()
finally:
    for pr in (srv, ha):
        pr.kill()
        pr.wait()
    shutil.rmtree(tmp, ignore_errors=True)

print(f"\n{n_ok} PASS, {len(failed)} FAIL; fotos em {SHOTS}")
sys.exit(1 if failed else 0)
