# MemorIA 1.130.0 (a ideia ME-N01): no ⋯ da folha, o Pôr na lista de compras: os itens da folha com o círculo e o nome para corrigir, o
# que já está na lista ou foi comprado há poucos dias desmarcado, o aviso com o Desfazer e o EconomIA que não responde.
#
# Usa a prévia (sem servidor): cd frontend && npm run build, e então
#   python3 tests/compras_check.py [pasta das fotos]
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


TEXTO = "Bolo da vó\\n☐ 2 xícaras (chá) de leite\\n☐ 3 ovos\\n☑ Farinha de trigo\\n☐ Café\\n☐ 1 lata de leite condensado bem cremoso para a cobertura e o recheio"
LINHAS = """(el) => [...el.renderRoot.querySelectorAll('.compra')].map((l) => [l.querySelector('[role=checkbox]').getAttribute('aria-checked') === 'true',
  l.querySelector('input').value, (l.querySelector('.field-hint') || {textContent: ''}).textContent])"""
# o círculo no meio do campo; nada passa da largura; entre um item e outro, o mesmo vão
MEDE = """(el) => { const s = el.renderRoot.querySelector('.sheet'), l = [...s.querySelectorAll('.compra')], q = (x) => x.getBoundingClientRect();
  return {sobra: s.scrollWidth - s.clientWidth, meio: Math.max(...l.map((x) => Math.abs((q(x.querySelector('.sel-mark')).top + q(x.querySelector('.sel-mark')).bottom) / 2 - (q(x.querySelector('input')).top + q(x.querySelector('input')).bottom) / 2))),
    esq: Math.round(q(l[0].querySelector('.sel-mark')).left - q(s.querySelector('.sheet-note')).left), dir: Math.round(q(s.querySelector('.sheet-actions .primary')).right - Math.max(...l.map((x) => q(x.querySelector('input')).right))), altos: [...new Set(l.map((x) => Math.round(q(x.querySelector('input')).height)))],
    letra: getComputedStyle(l[0].querySelector('input')).fontSize, colunas: new Set(l.map((x) => Math.round(q(x).left))).size, pe: Math.round(q(s.querySelector('.sheet-actions .btn')).top - q(l[l.length - 1]).bottom),
    botoes: [...s.querySelectorAll('.sheet-actions .btn')].map((b) => [Math.round(q(b).width), b.scrollWidth <= b.clientWidth])}; }"""

with sync_playwright() as p:
    b = p.chromium.launch()
    for w, h, tema in ((390, 844, "light"), (320, 640, "dark"), (1280, 800, "light")):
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
        opcao = sheet.locator(".menu-row", has_text="Pôr na lista de compras")
        toast = lambda: " ".join(a.locator(".toast").inner_text().split())
        bloco = a.evaluate("(el) => el._blocks()[0].id")
        nova = lambda texto: a.evaluate("async (el, [b, t]) => { const p = await el.api.savePage({block: b, text: t}); return p.id; }", [bloco, texto])
        menu = lambda pid: (a.evaluate("(el, id) => { el._closeSheet(); el._abreFolha ? 0 : 0; el._openSheet('pagemenu', {page: id, times: [], dur: 0, block: el._page(id).block}); }", pid), pg.wait_for_timeout(400))
        abrir = lambda: a.evaluate("(el) => { for (const f of el.renderRoot.querySelectorAll('.sheet .field.page-opts .flabel')) if (!f.closest('.field').querySelector('.menu-row')?.offsetHeight) f.click(); }")

        # ---- a linha no ⋯: só com itens na folha e com o EconomIA aceitando
        texto = TEXTO.replace("\\n", "\n")
        pid = nova(texto)
        semnada = nova("Ligar para a Carla\nLevar o guarda-chuva")
        pg.wait_for_timeout(300)
        menu(semnada)
        check(opcao.count() == 0, f"{tag}: sem itens na folha, a opção não aparece")
        menu(pid)
        check(opcao.count() == 1, f"{tag}: com itens, o Pôr na lista de compras no ⋯")
        a.evaluate("(el) => { el.api.compras = false; el.api.emit({kind: 'compras', on: false}); }")
        pg.wait_for_timeout(200)
        check(opcao.count() == 0, f"{tag}: o EconomIA deixou de aceitar, a opção some")
        a.evaluate("(el) => { el.api.compras = true; el.api.emit({kind: 'compras', on: true}); el.api.lista.add('Ovos'); }")
        pg.wait_for_timeout(200)
        abrir()
        pg.wait_for_timeout(300)
        opcao.scroll_into_view_if_needed()
        pg.screenshot(path=str(SHOTS / f"compras-menu-{w}.png"))

        # ---- a janela: cada item com o nome limpo e, embaixo, a linha da folha e o que o EconomIA sabe
        opcao.click()
        sheet.locator(".compra").first.wait_for()
        pg.wait_for_timeout(350)
        tem = a.evaluate(LINHAS)
        check(tem == [[True, "Leite", "2 xícaras (chá) de leite"], [False, "Ovos", "3 ovos · já está na lista"], [False, "Farinha de trigo", ""],
                      [False, "Café", "Comprado ontem"], [True, "Leite condensado bem cremoso", "1 lata de leite condensado bem cremoso para a cobertura e o recheio"]], f"{tag}: os itens, com o que já tem desmarcado ({tem})")
        por = sheet.locator(".sheet-actions .btn.primary")
        check(por.inner_text().strip() == "Pôr 2 itens", f"{tag}: o botão diz quantos vão")
        m = a.evaluate(MEDE)
        check(m["sobra"] <= 0 and m["meio"] <= 1 and abs(m["esq"]) <= 2 and abs(m["dir"]) <= 1 and m["altos"] == [50] and m["letra"] == "16px" and all(c for _, c in m["botoes"]) and m["colunas"] == (2 if w > 1000 else 1), f"{tag}: as medidas ({m})")
        check(m["pe"] >= 17 or w < 1000, f"{tag}: 18 px até os botões ({m['pe']})")
        check(a.evaluate("(el) => !['INPUT', 'TEXTAREA'].includes((el.renderRoot.activeElement || {}).tagName)"), f"{tag}: nada abre o teclado sozinho")
        pg.screenshot(path=str(SHOTS / f"compras-{w}.png"))

        # ---- o círculo e o nome: corrigir marca; sem nenhum marcado, um aviso
        circulo = lambda n: sheet.locator(".compra [role=checkbox]").nth(n)
        circulo(0).click()
        circulo(4).click()
        por.click()
        pg.wait_for_timeout(200)
        check(toast() == "Marque pelo menos um item." and sheet.locator(".compra").count() == 5, f"{tag}: sem nada marcado, o aviso")
        circulo(0).click()
        sheet.locator(".compra input").nth(1).fill("Ovos caipiras")
        pg.wait_for_timeout(100)
        check(a.evaluate(LINHAS)[1] == [True, "Ovos caipiras", "3 ovos"], f"{tag}: corrigir o nome marca o item")
        por.click()
        pg.wait_for_timeout(700)
        check(a.evaluate("(el) => [el._sheet, [...el.api.lista].sort()]") == [None, ["Leite", "Ovos", "Ovos caipiras"]] and toast() == "2 itens postos na lista de compras Desfazer", f"{tag}: na lista, com o aviso ({toast()})")
        a.locator(".toast button", has_text="Desfazer").click()
        pg.wait_for_timeout(400)
        check(a.evaluate("(el) => [...el.api.lista]") == ["Ovos"] and toast() == "Itens fora da lista de compras", f"{tag}: o Desfazer tira só o que entrou")
        check(a.evaluate("(el, id) => el._page(id).text", pid) == texto, f"{tag}: a folha não muda")

        # ---- o EconomIA que não responde: o motivo e o Tentar de novo; ao pôr, a janela fica
        a.evaluate("(el) => { const e = Object.assign(new Error('O EconomIA não respondeu. Espere um pouco e tente de novo.'), {code: 'economia_error'}); el.__saber = el.api.comprasSaber; el.api.comprasSaber = async () => { throw e; }; el.__por = el.api.comprasPor; el.api.comprasPor = async () => { throw e; }; }")
        a.evaluate("(el, id) => el._openCompras(id)", pid)
        sheet.locator(".nao-veio").wait_for()
        check("O EconomIA não respondeu." in sheet.locator(".nao-veio").inner_text() and sheet.locator(".compra").count() == 0, f"{tag}: sem resposta, o motivo na janela")
        pg.screenshot(path=str(SHOTS / f"compras-erro-{w}.png"))
        a.evaluate("(el) => { el.api.comprasSaber = el.__saber; }")
        sheet.locator(".nao-veio .btn").click()
        sheet.locator(".compra").first.wait_for()
        por.click()
        pg.wait_for_timeout(400)
        check(toast().startswith("O EconomIA não respondeu.") and sheet.locator(".compra").count() == 5 and por.is_enabled(), f"{tag}: não deu para pôr: a janela fica como estava")
        a.evaluate("(el) => { el.api.comprasPor = el.__por; }")
        sheet.locator(".sheet-actions .btn.outline").click()
        pg.wait_for_timeout(400)
        check(a.evaluate("(el) => el._sheet") is None, f"{tag}: o Cancelar fecha")
        check(not errs, f"{tag}: sem erros na página ({errs})")
        ctx.close()
    b.close()

print(f"\n{n_ok} ok, {len(failed)} com falha")
for f in failed:
    print("  FAIL", f)
sys.exit(1 if failed else 0)
