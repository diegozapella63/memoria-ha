# MemorIA 1.106.0 (o dono: «Podem fazer o Gemini no memória também»): «Mandar ao Gemini Notebook» nas Opções do Ajustes do
# bloco. Sem o CorrerIA ligado aqui ou sem o Gemini Notebook conectado lá (o estado.json do CorrerIA, inventado pela página
# com el.api.nb), nada aparece; conectado: o botão, o status (na fila, enviado, o erro, já estava igual) e a chave «Mandar de
# novo quando mudar» (desligada de início) com a frase da cópia nova; desconectado com a janela aberta, some. 390 px claro e
# escuro e 1280 px.
#
# Usa a prévia (sem servidor): cd frontend && npm run build, e então
#   python3 tests/notebook_check.py [pasta das capturas]
import os, sys, tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright

REPO = Path(__file__).resolve().parent.parent
PREVIEW = os.environ.get("MEMORIA_PREVIEW_URL") or (REPO / "preview" / "memoria-preview.html").as_uri()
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


OVER = """(el) => {
  const W = window.innerWidth, bad = [];
  for (const e of el.renderRoot.querySelectorAll(".sheet *")) {
    const r = e.getBoundingClientRect();
    if (r.width && (r.right > W + 1 || r.left < -1)) bad.push(e.tagName.toLowerCase() + "." + [...e.classList].join(".") + " " + Math.round(r.left) + ".." + Math.round(r.right));
  }
  const s = el.renderRoot.querySelector(".sheet");
  for (const e of el.renderRoot.querySelectorAll(".block-opts .opt-rows *")) {
    const r = e.getBoundingClientRect(), q = s.getBoundingClientRect();
    if (r.width && (r.right > q.right + 1 || r.left < q.left - 1)) bad.push("fora da janela " + e.className);
  }
  return bad.slice(0, 4);
}"""

NB = "(el, v) => { el.api.notebookState(); Object.assign(el.api.nb, v); el.api.emitNotebook(); }"
STATUS = "(el, v) => { el.api.notebookState(); el.api.nb.blocos[v.id] = v.st; el.api.emitNotebook(); }"


def abrir(a, bid):
    a.evaluate("(el, id) => { el._closeSheet(); el._openBlockSheet(el._block(id)); }", bid)
    a.locator(".sheet .block-opts").wait_for()


def status(a):
    loc = a.locator(".sheet .nb-status")
    return " ".join(loc.inner_text().split()) if loc.count() else ""


with sync_playwright() as p:
    b = p.chromium.launch()
    for scheme, w, h in (("light", 390, 844), ("dark", 390, 844), ("light", 1280, 900)):
        tag = f"{scheme} {w}px"
        mobile = w < 700
        ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=2 if mobile else 1, color_scheme=scheme, has_touch=mobile, is_mobile=mobile)
        ctx.set_default_timeout(8000)
        pg = ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(PREVIEW)
        a = pg.locator("memoria-app")
        a.locator(".page-title").first.wait_for()
        pg.wait_for_timeout(400)
        bid = a.evaluate("(el) => el._data.blocks.find((b) => !b.archived).id")
        nome = a.evaluate("(el, id) => el._block(id).name", bid)

        # ---- desligado: o CorrerIA desligado e nada conectado; só conectado lá, sem o CorrerIA aqui, também não
        abrir(a, bid)
        check(a.locator(".sheet .nb-row").count() == 0 and "Gemini" not in a.locator(".sheet").inner_text(), f"{tag}: sem o CorrerIA nem o notebook, nada do Gemini Notebook")
        a.evaluate(NB, {"conectado": True})
        pg.wait_for_timeout(100)
        check(a.locator(".sheet .nb-row").count() == 0, f"{tag}: conectado no CorrerIA, mas o CorrerIA desligado aqui: escondido")
        a.evaluate("(el) => el.api.saveSettings({ app: { correria: true } })")
        a.evaluate(NB, {"conectado": False})
        pg.wait_for_timeout(150)
        check(a.locator(".sheet .nb-row").count() == 0, f"{tag}: o CorrerIA ligado, mas desconectado do Gemini Notebook: escondido")
        # o bloco novo também não tem (só o bloco que já existe)
        a.evaluate(NB, {"conectado": True})
        a.evaluate("(el) => { el._closeSheet(); el._openBlockSheet(null); }")
        pg.wait_for_timeout(150)
        check(a.locator(".sheet .nb-row").count() == 0, f"{tag}: o Novo bloco não tem o Gemini Notebook")

        # ---- conectado: o botão, sem status, e a chave desligada com a frase da cópia nova
        abrir(a, bid)
        row = a.locator(".sheet .nb-row")
        check(row.count() == 1, f"{tag}: conectado: a linha do Gemini Notebook nas Opções")
        btn = a.locator(".sheet .nb-mandar")
        check(btn.count() == 1 and " ".join(btn.inner_text().split()) == "Mandar ao Gemini Notebook", f"{tag}: o botão «Mandar ao Gemini Notebook»")
        check(status(a) == "", f"{tag}: nunca mandado: sem status")
        sw = a.locator('.sheet input[aria-label="Mandar de novo quando mudar"]')
        check(sw.count() == 1 and not sw.is_checked(), f"{tag}: «Mandar de novo quando mudar» desligado de início")
        dica = " ".join(a.locator(".sheet .block-opts").inner_text().split())
        check("Uma vez por semana, se o texto mudou." in dica and "Cada envio é uma cópia nova no notebook" in dica and "Quando deixar, a cópia antiga é trocada." in dica, f"{tag}: a frase da cópia nova e da troca")
        check("O que vai fica nos servidores do Google." in dica, f"{tag}: diz que o texto vai ao Google")
        bb, rb = btn.bounding_box(), row.bounding_box()
        for _ in range(20):  # a janela ainda pode estar abrindo (no GitHub mediu 851 de 855): mede quando o tamanho para de mudar
            pg.wait_for_timeout(100)
            agora = (btn.bounding_box(), row.bounding_box())
            if agora == (bb, rb):
                break
            bb, rb = agora
        check(bb["height"] >= 44 and bb["width"] >= rb["width"] - 4, f"{tag}: o botão na largura da linha ({bb['width']:.0f} de {rb['width']:.0f}, {bb['height']:.0f} px)")
        check(a.evaluate(OVER) == [], f"{tag}: nada passa da tela nem da janela ({a.evaluate(OVER)})")

        # ---- mandar: na fila, com o aviso
        btn.click()
        a.locator(".sheet .nb-status").wait_for()
        check(status(a) == "Na fila do CorrerIA", f"{tag}: «Na fila do CorrerIA» ({status(a)})")
        check("Na fila do CorrerIA" in a.locator(".toast").inner_text(), f"{tag}: o aviso da fila")
        check(a.evaluate("(el, id) => el.api.nb.blocos[id].estado", bid) == "fila", f"{tag}: o pedido chegou ao servidor")
        # ---- o CorrerIA diz como foi
        a.evaluate(STATUS, {"id": bid, "st": {"estado": "enviado", "texto": "Enviado ao Gemini Notebook em 13/12"}})
        pg.wait_for_timeout(100)
        check(status(a) == "Enviado ao Gemini Notebook em 13/12" and "ok" in a.locator(".sheet .nb-status").get_attribute("class"), f"{tag}: «Enviado ao Gemini Notebook em 13/12», verde")
        pg.screenshot(path=str(SHOTS / f"notebook-{scheme}-{w}-enviado.png"))
        a.evaluate(STATUS, {"id": bid, "st": {"estado": "erro", "texto": "Não foi enviado: O notebook chegou ao limite de fontes."}})
        pg.wait_for_timeout(100)
        check(status(a) == "Não foi enviado: O notebook chegou ao limite de fontes." and "bad" in a.locator(".sheet .nb-status").get_attribute("class"), f"{tag}: o motivo do erro em palavras simples, vermelho")
        cor = a.locator(".sheet .nb-status").evaluate("(e) => getComputedStyle(e).color")
        check(cor != a.locator(".sheet .nb-row .label").evaluate("(e) => getComputedStyle(e).color"), f"{tag}: o erro em outra cor ({cor})")
        a.evaluate(STATUS, {"id": bid, "st": {"estado": "repetido", "texto": "Já estava igual lá"}})
        pg.wait_for_timeout(100)
        check(status(a) == "Já estava igual lá", f"{tag}: «Já estava igual lá»")
        check(a.evaluate(OVER) == [], f"{tag}: com o status, nada passa ({a.evaluate(OVER)})")
        a.locator(".sheet .nb-row").scroll_into_view_if_needed()
        pg.screenshot(path=str(SHOTS / f"notebook-{scheme}-{w}.png"))

        # ---- a chave vale ao Salvar e fica no bloco
        sw.evaluate("(e) => e.click()")
        check(sw.is_checked(), f"{tag}: a chave liga")
        a.locator(".sheet .sheet-actions button", has_text="Salvar").click()
        pg.wait_for_timeout(250)
        check(a.evaluate("(el, id) => el.api.data.blocks.find((b) => b.id === id).nb_auto", bid) is True, f"{tag}: nb_auto salvo no bloco {nome}")
        abrir(a, bid)
        check(a.locator('.sheet input[aria-label="Mandar de novo quando mudar"]').is_checked(), f"{tag}: aberto de novo, a chave ligada")
        a.locator('.sheet input[aria-label="Mandar de novo quando mudar"]').evaluate("(e) => e.click()")
        a.locator(".sheet .sheet-actions button", has_text="Salvar").click()
        pg.wait_for_timeout(250)
        check(a.evaluate("(el, id) => 'nb_auto' in el.api.data.blocks.find((b) => b.id === id)", bid) is False, f"{tag}: desligada, sai do bloco")

        # ---- desconectado com a janela aberta: some
        abrir(a, bid)
        check(a.locator(".sheet .nb-row").count() == 1, f"{tag}: ainda conectado")
        a.evaluate(NB, {"conectado": False})
        pg.wait_for_timeout(150)
        check(a.locator(".sheet .nb-row").count() == 0, f"{tag}: desconectado lá: some da janela aberta")
        # e mandar sem estar conectado dá o aviso (a tela velha)
        a.evaluate("(el, id) => el._mandarAoNotebook(id)", bid)
        pg.wait_for_timeout(200)
        check("Não consegui mandar: O Gemini Notebook não está conectado no CorrerIA." in a.locator(".toast").inner_text(), f"{tag}: sem conexão, o aviso em palavras simples")

        check(not errs, f"{tag}: sem erro na página ({errs[:2]})")
        ctx.close()
    b.close()

print(f"\n{n_ok} ok, {len(failed)} falharam")
if failed:
    for f in failed:
        print("  -", f)
    sys.exit(1)
