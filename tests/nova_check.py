# MemorIA 1.119.0: na Nova folha, o que se cola não se perde. Um toque fora da janela, o X ou o Voltar com um texto colado, ou
# com o que a IA leu e a pessoa corrigiu: a pergunta «Salvar as mudanças?», como nas outras janelas (o Salvar cria a folha no
# bloco escolhido). A mensagem maior que a IA lê de uma vez fica inteira, como veio, com o motivo; a maior que uma folha segue
# na seguinte. E a Revisar folha: 18 px entre a caixa e os botões, e quem organizou (a mensagem) ou leu (as fotos).
#
# Usa a prévia (sem servidor): cd frontend && npm run build, e então
#   python3 tests/nova_check.py [pasta das fotos]
import base64, os, sys, tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright

REPO = Path(__file__).resolve().parent.parent
PREVIEW = os.environ.get("MEMORIA_PREVIEW_URL") or (REPO / "preview" / "memoria-preview.html").as_uri()
SHOTS = Path(sys.argv[1] if len(sys.argv) > 1 else os.environ.get("MEMORIA_SHOTS", Path(tempfile.gettempdir()) / "memoria-shots"))
SHOTS.mkdir(parents=True, exist_ok=True)
FOTO = base64.b64decode("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==")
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
    for w, tema in ((390, "light"), (1280, "dark")):
        fone = w < 700
        tag = f"{w} px"
        ctx = b.new_context(viewport={"width": w, "height": 844}, color_scheme=tema, has_touch=fone, is_mobile=fone, device_scale_factor=2 if fone else 1)
        ctx.set_default_timeout(8000)
        pg = ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(PREVIEW)
        a = pg.locator("memoria-app")
        a.locator(".page-title").first.wait_for()
        pg.wait_for_timeout(400)
        folhas = lambda bloco: a.evaluate("(el, b) => el._pagesOf(b).map((p) => p.text)", bloco)
        quantas = lambda: a.evaluate("(el) => el._data.pages.length")
        pergunta = a.locator(".sair-caixa")
        campo = a.locator(".sheet textarea").first
        fora = lambda: pg.mouse.click(w / 2, 6)

        def cola(texto=None):
            """Adicionar uma folha › Colar mensagem, com o texto."""
            a.evaluate("(el) => el._openNew()")
            pg.wait_for_timeout(450)
            a.locator(".sheet .imp-opt", has_text="Colar mensagem").click()
            pg.wait_for_timeout(300)
            if texto:  # de uma vez, como uma colagem (o fill do Playwright põe linha por linha: 34 mil letras levam 20 s)
                campo.evaluate("(ta, t) => { ta.focus(); ta.setRangeText(t, 0, ta.value.length, 'end'); ta.dispatchEvent(new Event('input', { bubbles: true, composed: true })); }", texto)
                pg.wait_for_timeout(80)

        def saiu():
            a.locator(".sheet").wait_for(state="detached", timeout=30000)  # 70 mil letras num computador ocupado demoram a desenhar
            pg.wait_for_timeout(250)

        def aviso(com):
            """O aviso de baixo que tem este pedaço, quando ele aparece na tela."""
            return a.locator(".toast span", has_text=com).first.inner_text(timeout=30000)

        n0 = quantas()
        cola("Reunião sexta 10h")
        fora()
        pg.wait_for_timeout(300)
        check(pergunta.is_visible() and "Salvar as mudanças?" in pergunta.inner_text(), f"{tag}: texto colado e um toque fora: a pergunta")
        pg.screenshot(path=str(SHOTS / f"nova-pergunta-{w}.png"))
        fora()
        pg.wait_for_timeout(250)
        check(not pergunta.count() and campo.input_value() == "Reunião sexta 10h", f"{tag}: um toque fora da pergunta continua na janela, com o texto")
        a.locator(".sheet .sheet-head").get_by_label("Fechar", exact=True).click()
        pergunta.locator("button", has_text="Descartar").click()
        saiu()
        check(quantas() == n0, f"{tag}: Descartar: nenhuma folha")

        cola("Reunião sexta 10h")
        a.locator(".sheet .block-pick .pick", has_text="Ideias").click()
        fora()
        pergunta.locator("button", has_text="Salvar").click()
        saiu()
        check(folhas("ideias00001")[-1] == "Reunião sexta 10h", f"{tag}: Salvar: a folha no bloco escolhido ({folhas('ideias00001')[-1]!r})")
        check(a.evaluate("(el) => el._view().name === 'block' && el._page(el._pad.page).text") == "Reunião sexta 10h", f"{tag}: e ela abre")

        # o Voltar: do Colar para as opções, das opções a pergunta, e com a pergunta aberta fecha sem salvar
        n0 = quantas()
        cola("Outro recado")
        pg.go_back()
        pg.wait_for_timeout(400)
        check(a.locator(".sheet .imp-opt").count() > 0 and not pergunta.count(), f"{tag}: o Voltar vai do Colar mensagem para as opções")
        pg.go_back()
        pg.wait_for_timeout(500)
        check(pergunta.is_visible() and a.locator(".sheet").count() == 1, f"{tag}: o Voltar de novo: a pergunta")
        pg.go_back()
        saiu()
        check(quantas() == n0, f"{tag}: e com a pergunta aberta, fecha sem salvar")
        cola("Mais um recado")
        fora()
        pg.wait_for_timeout(250)
        pg.go_back()
        saiu()
        check(quantas() == n0 and a.evaluate("(el) => el._view().name") == "block", f"{tag}: também com a pergunta por cima do Colar mensagem")

        # sem texto, nada a perguntar
        cola()
        a.locator(".sheet .block-pick .pick", has_text="Trabalho").click()
        fora()
        saiu()
        check(quantas() == n0, f"{tag}: só o bloco escolhido, sem texto: fecha sem perguntar")

        # o que a IA organizou e a pessoa corrigiu
        cola("Lista da feira\nbanana\nmaçã")
        a.locator(".sheet .btn.primary", has_text="Organizar").click()
        a.locator(".sheet textarea.review-text").wait_for()
        pg.wait_for_timeout(200)
        check(a.locator(".sheet .sheet-note.top").inner_text() == "Organizado por Google AI Task.", f"{tag}: a mensagem é organizada ({a.locator('.sheet .sheet-note.top').inner_text()!r})")
        campo.fill("Lista da feira da Ana\nbanana\nmaçã\nuva")
        vaos = a.evaluate("""(el) => { const c = [...el.renderRoot.querySelector('.sheet').children].filter((x) => x.getClientRects().length).map((x) => x.getBoundingClientRect());
          const i = [...el.renderRoot.querySelector('.sheet').children].filter((x) => x.getClientRects().length).findIndex((x) => x.matches('.review-text')); return c.slice(i + 1).map((r, k) => Math.round(r.top - c[i + k].bottom)); }""")
        check(vaos and all(v == 18 for v in vaos), f"{tag}: Revisar folha: 18 px entre a caixa, os botões e o bloco ({vaos})")
        pg.screenshot(path=str(SHOTS / f"nova-revisar-{w}.png"))
        fora()
        pergunta.locator("button", has_text="Salvar").click()
        saiu()
        todas = a.evaluate("(el) => el._data.pages.map((p) => p.text)")
        check("Lista da feira da Ana\nbanana\nmaçã\nuva" in todas, f"{tag}: corrigido na Revisar folha e fechado: o Salvar guarda o corrigido")

        # as fotos: lidas
        a.evaluate("(el) => el._openNew()")
        pg.wait_for_timeout(400)
        a.locator("#mm-photos").set_input_files({"name": "folha.png", "mimeType": "image/png", "buffer": FOTO})
        a.locator(".sheet textarea.review-text").wait_for()
        check(a.locator(".sheet .sheet-note.top").inner_text() == "Lido por Google AI Task.", f"{tag}: as fotos são lidas")
        fora()
        pergunta.locator("button", has_text="Descartar").click()
        saiu()

        # a mensagem maior que a IA lê: inteira, com o motivo (antes, a folha parava no meio)
        linhas = [f"linha {i} da conversa" for i in range(1500)]
        cola("\n".join(linhas))
        a.locator(".sheet .btn.primary", has_text="Organizar").click()
        a.locator(".sheet textarea.review-text").wait_for()
        pg.wait_for_timeout(200)
        nota = a.locator(".sheet .imp-error.soft").inner_text().strip()
        check(nota == "Mensagem grande demais para a IA. Ela fica como veio.", f"{tag}: 34 mil letras: o motivo ({nota!r})")
        pg.screenshot(path=str(SHOTS / f"nova-grande-{w}.png"))
        a.locator(".sheet .btn.primary", has_text="Adicionar").click()
        saiu()
        check(a.evaluate("(el) => el._page(el._pad.page).text") == "\n".join(linhas), f"{tag}: e a folha com todas as linhas, até a última")

        # maior que uma folha: segue na outra
        linhas = [f"linha {i} da conversa" for i in range(3000)]
        cola("\n".join(linhas))
        a.locator(".sheet .btn.outline", has_text="Como está").click()
        dito = aviso("folhas seguidas")
        check(dito == "O texto não cabe numa folha só: ficou em 2 folhas seguidas.", f"{tag}: 70 mil letras: o aviso ({dito!r})")
        saiu()
        duas = a.evaluate("(el) => { const l = el._pagesOf(el._pad.block); return l.slice(l.findIndex((p) => p.id === el._pad.page)).map((p) => p.text); }")
        check(len(duas) == 2 and "\n".join(duas) == "\n".join(linhas), f"{tag}: em duas folhas seguidas, sem perder uma linha ({[len(x) for x in duas]})")
        check(errs == [], f"{tag}: sem erro na página ({errs})")
        ctx.close()
    b.close()

print(f"\n{n_ok} PASS, {len(failed)} FAIL; fotos em {SHOTS}")
sys.exit(1 if failed else 0)
