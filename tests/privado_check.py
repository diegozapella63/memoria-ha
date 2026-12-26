# MemorIA 1.133.0 (a ideia ME-N02): a chave Só eu vejo no Ajustes do bloco: embaixo do De quem é, liga e escolhe a pessoa do login,
# outra pessoa desliga, tira a opção Gemini Notebook, o que aparece em Blocos e no alto da folha, e some sem o login do Home Assistant.
#
# Usa a prévia (sem servidor): cd frontend && npm run build, e então
#   python3 tests/privado_check.py [pasta das fotos]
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


MEDE = """(el) => { const r = el.renderRoot, q = (x) => x.getBoundingClientRect(), s = r.querySelector('.so-eu'), o = r.querySelector('.block-opts .opt-rows'), g = r.querySelector('.owner-pick'), c = (x) => { const y = getComputedStyle(x); return [y.fontSize, y.fontWeight, y.color].join(' '); };
  return {esq: Math.round(q(s).left - q(o).left), dir: Math.round(q(s).right - q(o).right), vao: Math.round(q(s).top - q(g).bottom), nome: c(s.querySelector('.label')) === c(o.querySelector('.label')), dica: c(s.querySelector('.hint')) === c(o.querySelector('.hint')),
    corta: [...s.querySelectorAll('.label, .hint')].filter((x) => x.scrollWidth > x.clientWidth + 1).length, lado: document.documentElement.scrollWidth - innerWidth}; }"""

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
        pg.wait_for_timeout(300)
        bid = a.evaluate("async (el) => { const b = await el.api.saveBlock({name: 'Meu caderno', color: 'uva', owner: 'Beto'}); await el.api.savePage({block: b.id, text: 'Domingo no parque'}); return b.id; }")
        pg.wait_for_timeout(250)
        bloco = lambda: a.evaluate("(el, id) => { const b = el._block(id); return [b.so || '', b.owner || '']; }", bid)
        ajustes = lambda: (a.evaluate("(el, id) => el._openBlockSheet(el._block(id))", bid), a.locator(".so-eu").wait_for(), pg.wait_for_timeout(350))
        dono = lambda: a.locator(".owner-pick .pick.on").inner_text().strip()
        chave = a.locator(".so-eu .switch")
        marcada = lambda: a.locator(".so-eu input").evaluate("(x) => x.checked")
        salva = lambda: (a.locator(".sheet-actions .btn.primary").click(), a.locator(".sheet-actions").wait_for(state="detached"), pg.wait_for_timeout(300))

        ajustes()
        check(not marcada() and dono() == "Beto", f"{tag}: a chave começa desligada")
        m = a.evaluate(MEDE)
        check(m == {"esq": 0, "dir": 0, "vao": m["vao"], "nome": True, "dica": True, "corta": 0, "lado": 0} and 4 <= m["vao"] <= 12, f"{tag}: o quadro é igual ao das Opções ({m})")
        chave.click()
        check(marcada() and dono() == "Ana", f"{tag}: ligar escolhe a pessoa deste login")
        a.locator(".so-eu").scroll_into_view_if_needed()
        pg.wait_for_timeout(200)
        pg.screenshot(path=str(SHOTS / f"so-ajustes-{w}.png"))
        a.locator(".owner-pick .pick", has_text="Beto").click()
        check(not marcada(), f"{tag}: escolher outra pessoa desliga")
        a.locator(".owner-pick .pick", has_text="Ana").click()
        check(not marcada(), f"{tag}: escolher a pessoa do login não liga sozinho")
        chave.click()
        salva()
        check(bloco() == ["u-ana", "Ana"], f"{tag}: salvo ({bloco()})")

        a.evaluate("(el) => el._go('/blocos')")
        pg.wait_for_timeout(400)
        check("só eu vejo" in " ".join(a.locator(".shelf-grp [data-resultado]", has_text="Meu caderno").first.inner_text().split()).lower(), f"{tag}: Blocos diz que só eu vejo")
        a.locator(".shelf-grp [data-resultado]", has_text="Meu caderno").first.scroll_into_view_if_needed()
        pg.wait_for_timeout(200)
        pg.screenshot(path=str(SHOTS / f"so-blocos-{w}.png"))
        a.evaluate("(el, id) => el._go('/bloco/' + id)", bid)
        pg.wait_for_timeout(500)
        check(a.locator("text=/só eu vejo/i").count() >= 1, f"{tag}: o alto da folha também")
        pg.screenshot(path=str(SHOTS / f"so-folha-{w}.png"))

        # com o Controle por pessoa desligado, a chave continua no bloco que já a tem, para dar para desligar
        a.evaluate("(el) => el._saveSettings({ app: { owners_off: true } })")
        pg.wait_for_timeout(250)
        ajustes()
        check(marcada() and a.locator(".owner-pick").count() == 0, f"{tag}: sem o Controle por pessoa, a chave fica no bloco que a tem")
        chave.click()
        salva()
        check(bloco()[0] == "", f"{tag}: desligada e salva")
        a.evaluate("(el, id) => el._openBlockSheet(el._block(id))", bid)
        a.locator(".sheet-actions").wait_for()
        check(a.locator(".so-eu").count() == 0, f"{tag}: e aí some")
        a.evaluate("(el) => el._closeSheet()")
        a.evaluate("(el) => el._saveSettings({ app: { owners_off: null } })")
        pg.wait_for_timeout(300)

        # no Novo bloco também, e nunca sem o login
        a.evaluate("(el) => el._openBlockSheet(null)")
        a.locator(".so-eu").wait_for()
        a.locator(".sheet input[type=text]").first.fill("Cartas")
        chave.click()
        salva()
        check(a.evaluate("(el) => { const b = el._allBlocks().find((x) => x.name === 'Cartas'); return [b.so, b.owner]; }") == ["u-ana", "Ana"], f"{tag}: Novo bloco já nasce só dela")
        a.evaluate("(el) => { el._user = { ...el._user, login: false }; el._openBlockSheet(null); }")
        a.locator(".sheet-actions").wait_for()
        check(a.locator(".so-eu").count() == 0, f"{tag}: sem o login do Home Assistant, a chave não aparece")
        check(not errs, f"{tag}: sem erro na página ({errs[:2]})")
        ctx.close()
    b.close()

print(f"\n{n_ok} ok, {len(failed)} falhas")
for f in failed:
    print("  FALHOU: " + f)
sys.exit(1 if failed else 0)
