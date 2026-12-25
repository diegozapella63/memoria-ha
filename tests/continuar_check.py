# MemorIA 1.127.0 (as ideias aprovadas): na Nova folha, o Continuar com a última folha que a pessoa escreveu hoje; no ⋯ da folha,
# o Limpar marcados com o Desfazer; e o pé das janelas (Adicionar, Salvar) sempre à vista, preso embaixo.
#
# Usa a prévia (sem servidor): cd frontend && npm run build, e então
#   python3 tests/continuar_check.py [pasta das fotos]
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


# o pé da janela: à vista, encostado no fim dela, por cima do que rola, com o fundo da janela e os botões inteiros
PE = """(el) => { const s = el.renderRoot.querySelector('.sheet'), p = s.querySelector(':scope > .sheet-actions'), r = s.getBoundingClientRect(), q = p.getBoundingClientRect();
  const b = p.querySelector('.btn.primary').getBoundingClientRect(), no = el.renderRoot.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
  return {rola: s.scrollHeight - s.clientHeight, fim: Math.round(r.bottom - q.bottom), dentro: b.top >= r.top && b.bottom <= innerHeight, toca: !!no && !!no.closest('.btn.primary'),
    lados: [Math.round(q.left - r.left), Math.round(r.right - q.right)], fundo: getComputedStyle(p).backgroundColor === getComputedStyle(s).backgroundColor, folga: Math.round(r.bottom - b.bottom)}; }"""

with sync_playwright() as p:
    b = p.chromium.launch()
    for w, h, tema in ((390, 844, "light"), (320, 568, "dark"), (1280, 720, "light")):
        fone = w < 700
        tag = f"{w} px"
        ctx = b.new_context(viewport={"width": w, "height": h}, color_scheme=tema, has_touch=fone, is_mobile=fone, device_scale_factor=2 if fone else 1)
        ctx.set_default_timeout(8000)
        pg = ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(PREVIEW)
        a = pg.locator("memoria-app")
        a.locator(".page-title").first.wait_for()
        pg.wait_for_timeout(400)
        sheet = a.locator(".sheet")
        vai = lambda path: (a.evaluate("(el, p) => el._go(p)", path), pg.wait_for_timeout(350))
        nova = lambda: (a.evaluate("(el) => el._openNew()"), pg.wait_for_timeout(450))
        fecha = lambda: (a.evaluate("(el) => el._closeSheet()"), pg.wait_for_timeout(400))
        continuar = sheet.locator(".imp-opt", has_text="Continuar:")

        # ---- Continuar: nada escrito hoje, nada na janela; escrita, é a primeira escolha e abre a folha
        vai("/buscar")
        nova()
        check(continuar.count() == 0, f"{tag}: sem folha escrita hoje, sem o Continuar")
        fecha()
        bloco = a.evaluate("(el) => el._blocks()[0].id")
        pid = a.evaluate("async (el, b) => { const p = await el.api.savePage({block: b, text: 'Lista da semana\\n☑ Arroz\\n☐ Café\\n☑ Pão integral'}); return p.id; }", bloco)
        pg.wait_for_timeout(300)
        nova()
        nome = a.evaluate("(el) => el._blocks()[0].name")
        check(continuar.count() == 1 and " ".join(continuar.inner_text().split()) == f"Continuar: Lista da semana {nome}", f"{tag}: o Continuar com o nome da folha e o bloco")
        ordem = a.evaluate("(el) => [...el.renderRoot.querySelectorAll('.sheet button.imp-opt, .sheet .field, .sheet .new-strip')].findIndex((x) => /Continuar:/.test(x.textContent))")
        check(ordem == 0, f"{tag}: é a primeira escolha da janela")
        vaos = a.evaluate("""(el) => { const c = el.renderRoot.querySelector('.sheet .imp-options'), r = c.getBoundingClientRect(), d = c.nextElementSibling.getBoundingClientRect(), t = el.renderRoot.querySelector('.sheet .sheet-head').getBoundingClientRect();
            return [Math.round(r.top - t.bottom), Math.round(d.top - r.bottom)]; }""")
        check(vaos[0] >= 14 and vaos[1] >= 12, f"{tag}: o Continuar com respiro em cima e embaixo ({vaos})")
        pg.screenshot(path=str(SHOTS / f"continuar-{w}.png"))
        continuar.click()
        pg.wait_for_timeout(700)
        check(a.evaluate("(el) => [el._view().name, el._pad.page, el._sheet]") == ["block", pid, None], f"{tag}: um toque abre a folha")
        nova()
        check(continuar.count() == 0, f"{tag}: com ela aberta, sem o Continuar")
        fecha()

        # ---- ⋯ › Limpar marcados
        abre = lambda: (a.evaluate("(el) => el._openPageMenu()"), pg.wait_for_timeout(450))
        abre()
        ops = sheet.locator(".field.page-opts")
        if "shut" in (ops.get_attribute("class") or ""):
            ops.locator("> .flabel").click()
            pg.wait_for_timeout(250)
        limpar = sheet.locator(".menu-row", has_text="Limpar marcados")
        check(limpar.count() == 1, f"{tag}: o Limpar marcados no ⋯ da folha")
        limpar.scroll_into_view_if_needed()
        pg.wait_for_timeout(150)
        pg.screenshot(path=str(SHOTS / f"limpar-{w}.png"))
        limpar.click()
        pg.wait_for_timeout(500)
        texto = lambda: a.evaluate("(el, id) => el._page(id).text", pid)
        check(texto() == "Lista da semana\n☐ Café", f"{tag}: saem as linhas marcadas")
        toast = a.locator(".toast")
        check("2 itens tirados da folha" in toast.inner_text(), f"{tag}: o aviso conta ({toast.inner_text()!r})")
        a.evaluate("async (el, id) => { await el.api.savePage({id, text: el._page(id).text + '\\n☐ Sal'}); }", pid)
        pg.wait_for_timeout(300)
        toast.locator("button").click()
        pg.wait_for_timeout(900)
        check(sorted(texto().split("\n")) == sorted("Lista da semana\n☑ Arroz\n☐ Café\n☑ Pão integral\n☐ Sal".split("\n")), f"{tag}: o Desfazer traz de volta, com o que entrou depois ({texto()!r})")
        a.evaluate("async (el, id) => { await el.api.savePage({id, text: 'Lista da semana\\n☐ Café'}); }", pid)
        pg.wait_for_timeout(300)
        abre()
        check(sheet.locator(".menu-row").count() >= 2 and sheet.locator(".menu-row", has_text="Limpar marcados").count() == 0, f"{tag}: sem nada marcado, a opção não aparece")

        # o aviso com uma janela aberta fica em cima do pé dela
        if fone and toast.count():
            r = a.evaluate("(el) => [el.renderRoot.querySelector('.toast').getBoundingClientRect().bottom, el.renderRoot.querySelector('.sheet .btn.primary').getBoundingClientRect().top]")
            check(r[0] <= r[1], f"{tag}: o aviso não cobre o Salvar ({r})")

        # ---- o pé das janelas: o ⋯ da folha, o bloco e a categoria
        def pe(nome):
            m = a.evaluate(PE)
            check(m["fim"] == 0 and m["dentro"] and m["toca"] and m["lados"] == [0, 0] and m["fundo"] and m["folga"] in (21, 22, 23), f"{tag}: {nome}: o botão verde à vista, no fim da janela ({m})")
            return m
        pe("⋯ da folha")
        fecha()
        a.evaluate("(el) => el._openBlockSheet(el._blocks()[0])")
        pg.wait_for_timeout(500)
        a.evaluate("(el) => el.renderRoot.querySelectorAll('.sheet .field.dobravel.shut > .flabel').forEach((l) => l.click())")
        pg.wait_for_timeout(400)
        m = pe("Ajustes do bloco, no começo")
        check(m["rola"] > 100, f"{tag}: a janela do bloco rola ({m['rola']} px)")
        pg.screenshot(path=str(SHOTS / f"pe-{w}.png"))
        a.evaluate("(el) => { const s = el.renderRoot.querySelector('.sheet'); s.scrollTop = s.scrollHeight / 3; }")
        pg.wait_for_timeout(200)
        pe("Ajustes do bloco, no meio")
        a.evaluate("(el) => { const s = el.renderRoot.querySelector('.sheet'); s.scrollTop = s.scrollHeight; }")
        pg.wait_for_timeout(200)
        pe("Ajustes do bloco, no fim")
        vao = a.evaluate("(el) => { const p = el.renderRoot.querySelector('.sheet > .sheet-actions'), v = p.previousElementSibling.getBoundingClientRect(), q = p.querySelector('.btn').getBoundingClientRect(); return Math.round(q.top - v.bottom); }")
        linha = lambda: a.evaluate("(el) => getComputedStyle(el.renderRoot.querySelector('.sheet > .sheet-actions')).boxShadow.split(' 0px -12px 0px 0px, ')[1].replace(/ 0px -13px.*/, '')")
        check(abs(vao - 18) <= 1, f"{tag}: 18 px do último campo aos botões ({vao})")
        no_fim = linha()
        a.evaluate("(el) => { el.renderRoot.querySelector('.sheet').scrollTop = 0; }")
        pg.wait_for_timeout(200)
        some = lambda cor: cor.replace("/", ",").replace(" ", "").endswith(",0)")  # transparente, em rgba ou oklab
        check(some(no_fim) and not some(linha()), f"{tag}: a linha em cima do pé só com mais coisa para baixo ({linha()} / {no_fim})")
        check(vao >= 8, f"{tag}: no fim, o que vem antes não encosta nos botões ({vao} px)")
        fecha()
        check(not errs, f"{tag}: sem erro na tela {errs[:2]}")
        ctx.close()
    b.close()

print(f"{n_ok} ok, {len(failed)} failed")
sys.exit(1 if failed else 0)
