# MemorIA 1.113.0 (o dono: "no cadastro de comodos também temos que ter o recurso de informar uma cor, igual as categorias, e
# essa cor deve refletir nos botões dos comodos em todos os apps"; "também termos cores para as pessoas e pets e os botões se
# entenderem nessas cores em todos os apps"): na prévia (a Cozinha laranja do InventarIA, a Ana rosa e o Beto menta da
# CronologIA), o pontinho na cor no Cômodo e no De quem é do bloco e no De quem de Blocos; marcado, o fundo tingido e a borda;
# o ícone dos grupos de Agrupar por na cor; o tema igual. 390 px claro e 1280 px escuro.
#
#   cd frontend && npm run build, então python3 tests/cores_check.py [pasta das capturas]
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


# a régua da skill padroes-tela (medidas.md): o elemento contra a referência do mesmo papel; [] quando iguais
REGUA = """(app, [novo, ref]) => {
  const r = app.shadowRoot, a = r.querySelector(novo), b = r.querySelector(ref);
  if (!a || !b) return ['não achei ' + (a ? ref : novo)];
  const P = ['font-size', 'font-weight', 'line-height', 'font-family', 'text-transform', 'letter-spacing', 'padding-top',
    'padding-bottom', 'border-top-width', 'border-top-left-radius', 'column-gap', 'flex-direction'];
  const med = (e) => { const c = getComputedStyle(e), o = {}; for (const p of P) o[p] = c.getPropertyValue(p);
    o.altura = Math.round(e.getBoundingClientRect().height); return o; };
  const A = med(a), B = med(b);
  return Object.keys(A).filter(k => A[k] !== B[k]).map(k => `${k}: ${A[k]} ≠ ${B[k]} (referência)`);
}"""
CSS = "(e, p) => getComputedStyle(e).getPropertyValue(p)"
VAR = "(e, v) => { const t = document.createElement('span'); t.style.color = `var(${v})`; e.appendChild(t); const c = getComputedStyle(t).color; t.remove(); return c; }"
LARANJA, ROSA, MENTA = (255, 162, 62), (255, 119, 169), (78, 211, 166)
rgb = lambda c: f"rgb({c[0]}, {c[1]}, {c[2]})"


def tinto(c, dark):
    return f"rgba({c[0]}, {c[1]}, {c[2]}, {0.17 if dark else 0.15})"


with sync_playwright() as p:
    b = p.chromium.launch()
    for scheme, w in (("light", 390), ("dark", 1280)):
        tag = f"{scheme} {w}px"
        dark = scheme == "dark"
        ctx = b.new_context(viewport={"width": w, "height": 900}, device_scale_factor=2, color_scheme=scheme)
        # 1.117.0: na primeira vez, no celular, os Filtros, o Agrupar por e o Ver como começam fechados: aqui, abertos
        ctx.add_init_script("try{for(const k of ['blocos.filtros','buscar.filtros','blocos.agrupar-fechado','blocos.ver-fechado','buscar.agrupar.fechado'])if(localStorage.getItem('memoria.'+k)===null)localStorage.setItem('memoria.'+k,'false')}catch(e){}")
        ctx.set_default_timeout(8000)
        pg = ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(PREVIEW)
        a = pg.locator("memoria-app")
        a.locator(".page-title").first.wait_for()
        pg.wait_for_timeout(500)
        a.evaluate("(el) => el._toggleInv('rooms_on', true)")
        pg.wait_for_timeout(600)
        a.evaluate("(el) => el._go('/blocos')")
        pg.wait_for_timeout(600)
        acento = a.evaluate("(el) => getComputedStyle(el).getPropertyValue('--rv-accent')")
        # ---------- Blocos › Filtros › De quem
        quem = a.locator(".who-filter .pick")
        ana, beto, todos = quem.filter(has_text="Ana"), quem.filter(has_text="Beto"), quem.filter(has_text="Todos")
        check(ana.locator(".dot").evaluate(CSS, "background-color") == rgb(ROSA), f"{tag}: De quem, a Ana em rosa")
        check(beto.locator(".dot").evaluate(CSS, "background-color") == rgb(MENTA), f"{tag}: o Beto em menta")
        check(todos.locator(".dot").count() == 0 and todos.locator("svg").count() == 1, f"{tag}: Todos neutro, com o ícone")
        # ---------- o Ajustes do bloco: Cômodo e De quem é
        a.evaluate("(el) => el._openBlockSheet(el._data.blocks.find((b) => !b.archived))")
        pg.wait_for_timeout(500)
        sheet = a.locator(".sheet")
        coz = sheet.locator(".room-pick .pick", has_text="Cozinha")
        check("list" in (coz.get_attribute("class") or "").split() and coz.locator(".dot").evaluate(CSS, "background-color") == rgb(LARANJA), f"{tag}: Cômodo, a Cozinha com o pontinho laranja")
        semcor = sheet.locator(".room-pick .pick:not(.list):not(.all-rooms)").last
        check(semcor.locator(".dot").count() == 0 and semcor.locator("svg").count() == 1, f"{tag}: o cômodo sem cor, com a porta")
        check(coz.evaluate(CSS, "background-color") == semcor.evaluate(CSS, "background-color"), f"{tag}: desmarcada, o fundo de qualquer botão")
        r = a.evaluate(REGUA, [".sheet .room-pick .pick.list:not(.on)", ".sheet .room-pick .pick:not(.list):not(.on):not(.all-rooms)"])
        check(r == [], f"{tag}: régua, o cômodo com cor contra o sem cor: {r}")
        check(round(coz.locator(".dot").evaluate("(e) => e.getBoundingClientRect().width")) == 10, f"{tag}: o pontinho de 10 px, como o das categorias")
        btn = sheet.locator(".btn.primary").last
        antes = (btn.evaluate(CSS, "background-color"), sheet.evaluate(CSS, "background-color"))
        coz.click()
        pg.wait_for_timeout(200)
        coz = sheet.locator(".room-pick .pick.on", has_text="Cozinha")
        check(coz.evaluate(CSS, "background-color") == tinto(LARANJA, dark) and coz.evaluate(CSS, "border-top-color") == rgb(LARANJA), f"{tag}: marcada, o fundo tingido e a borda laranja")
        check(coz.evaluate(CSS, "color") == sheet.evaluate(VAR, "--rv-text"), f"{tag}: o texto na cor do texto do tema")
        dono = sheet.locator(".owner-pick .pick")
        check(dono.filter(has_text="Ana").locator(".dot").evaluate(CSS, "background-color") == rgb(ROSA), f"{tag}: De quem é, a Ana em rosa")
        dono.filter(has_text="Beto").click()
        pg.wait_for_timeout(200)
        b_on = sheet.locator(".owner-pick .pick.on", has_text="Beto")
        check(b_on.evaluate(CSS, "background-color") == tinto(MENTA, dark) and b_on.evaluate(CSS, "border-top-color") == rgb(MENTA), f"{tag}: o Beto marcado, tingido de menta")
        r = a.evaluate(REGUA, [".sheet .owner-pick .pick.list:not(.on)", ".sheet .owner-pick .pick:not(.list):not(.on)"])
        check(r == [], f"{tag}: régua, a pessoa com cor contra o Todos: {r}")
        depois = (btn.evaluate(CSS, "background-color"), sheet.evaluate(CSS, "background-color"))
        check(antes == depois, f"{tag}: a janela e o botão principal na cor do app ({depois})")
        sheet.screenshot(path=str(SHOTS / f"cores-{scheme}-{w}-bloco.png"))
        btn.click()
        pg.wait_for_timeout(600)
        # ---------- Agrupar por › Cômodo e › De quem é (os blocos de todos: o bloco agora é do Beto)
        a.locator(".who-filter .pick", has_text="Todos").click()
        pg.wait_for_timeout(300)
        a.locator(".agrupar-seg:not(.ver-seg) button", has_text="Cômodo").click()
        pg.wait_for_timeout(400)
        t_coz = a.locator(".shelf-grp[data-grupo='comodo:cozinha'] > .grp-h .tile")
        check(t_coz.count() == 1 and t_coz.evaluate(CSS, "background-color") == tinto(LARANJA, dark), f"{tag}: o grupo da Cozinha com o ícone em laranja")
        sem = a.locator(".shelf-grp[data-grupo='comodo:-'] > .grp-h .tile")
        check(sem.count() == 0 or sem.evaluate(CSS, "background-color") != tinto(LARANJA, dark), f"{tag}: Sem cômodo na cor do app")
        a.locator(".page").first.screenshot(path=str(SHOTS / f"cores-{scheme}-{w}-comodos.png"))
        a.locator(".agrupar-seg:not(.ver-seg) button", has_text="De quem").click()
        pg.wait_for_timeout(400)
        t_beto = a.locator(".shelf-grp[data-grupo='quem:Beto'] > .grp-h .tile")
        check(t_beto.count() == 1 and t_beto.evaluate(CSS, "background-color") == tinto(MENTA, dark), f"{tag}: o grupo do Beto com o ícone em menta")
        check(a.evaluate("(el) => getComputedStyle(el).getPropertyValue('--rv-accent')") == acento, f"{tag}: o tema do app igual ({acento.strip()})")
        check(not errs, f"{tag}: sem erros na página {errs[:2]}")
        ctx.close()
    b.close()

print(f"{n_ok} checks passed" + (f", FAILED: {failed}" if failed else ""))
sys.exit(1 if failed else 0)
