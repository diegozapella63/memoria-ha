# MemorIA 1.9.0: De quem é. In the block's sheet, Todos or a person of the house (the people of Home Assistant; without
# them, a name to write). A block of a person opens by itself only in that person's Agora (and their Seu dia); Blocos
# still shows every block, with "de Beto" on the sticker and on the block's screen. A login that is not a person of
# the house (a shared tablet) sees every block. 390 and 320 px, light and dark.
#
# Uses the preview (no server; Ana uses it, Treino is Beto's, Diário is Ana's): cd frontend && npm run build, then
#   python3 tests/dono_check.py [folder for the screenshots]
import os, sys, tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright

REPO = Path(__file__).resolve().parent.parent
# the preview over http (tests/visual.sh): Chromium does not always keep what a file:// page saves across a reload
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
  for (const e of el.renderRoot.querySelectorAll(".page *, .sheet *")) {
    if (e.closest(".cat-filter, .who-filter, .more-tabs, .tline")) continue;
    const r = e.getBoundingClientRect();
    if (r.width && (r.right > W + 1 || r.left < -1)) bad.push(e.tagName.toLowerCase() + "." + [...e.classList].join(".") + " " + Math.round(r.left) + ".." + Math.round(r.right));
  }
  if (document.documentElement.scrollWidth > W) bad.push("page " + document.documentElement.scrollWidth);
  return bad.slice(0, 4);
}"""


def view(a):
    return a.evaluate("(el) => el._view().name")


def texts(loc):
    return [" ".join(t.split()) for t in loc.all_inner_texts()]


def in_agora(a):
    return a.evaluate("(el) => [...new Set(el._schedule().map((e) => el._block(e.block).name))].sort()")


def open_sheet(a, pg, name):
    a.locator("nav .tab", has_text="Blocos").click()
    pg.wait_for_timeout(400)
    a.locator(".cover", has_text=name).click()
    pg.wait_for_timeout(500)
    a.evaluate("(el) => el._openBlockSheet(el._block(el._view().id))")  # 1.74.2: sem a linha do Abre sozinho, o Ajustes do bloco (o lápis de Blocos)
    pg.wait_for_timeout(500)


def save(a, pg):
    a.locator(".sheet .sheet-actions .btn.primary").click()
    pg.wait_for_timeout(600)


with sync_playwright() as p:
    b = p.chromium.launch()
    for scheme, w in (("light", 390), ("dark", 390), ("dark", 320)):
        tag = f"{scheme} {w}px"
        ctx = b.new_context(viewport={"width": w, "height": 844}, device_scale_factor=2, color_scheme=scheme, has_touch=True, is_mobile=True)
        # 1.117.0: na primeira vez, no celular, os Filtros, o Agrupar por e o Ver como começam fechados: aqui, abertos
        ctx.add_init_script("try{for(const k of ['blocos.filtros','buscar.filtros','blocos.agrupar-fechado','blocos.ver-fechado','buscar.agrupar.fechado'])if(localStorage.getItem('memoria.'+k)===null)localStorage.setItem('memoria.'+k,'false')}catch(e){}")
        ctx.set_default_timeout(8000)
        # 1.52.0: Blocos › Agrupar por começa na Categoria; aqui, a estante sem grupos (Nenhum), a ordem de sempre
        ctx.add_init_script("try{if(localStorage.getItem('memoria.blocos.agrupar')===null)localStorage.setItem('memoria.blocos.agrupar','\"nenhum\"')}catch(e){}")
        pg = ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(PREVIEW)
        a = pg.locator("memoria-app")
        a.locator(".page-title").first.wait_for()
        pg.wait_for_timeout(500)

        # ---- Agora is Ana's: her Diário and everyone's, not Beto's Treino
        check(a.evaluate("(el) => el._me()") == "Ana", f"{tag}: Ana uses the preview")
        check(in_agora(a) == ["Diário", "Trabalho"], f"{tag}: Agora: Diário and Trabalho, not Treino ({in_agora(a)})")
        chips = texts(a.locator(".tline .tchip"))
        check(not any("Treino" in c for c in chips), f"{tag}: no Treino in the line of the day ({chips})")

        # ---- Blocos (1.10.0): Ana's and everyone's to begin with; Beto (his and everyone's) or Todos at the top
        a.locator("nav .tab", has_text="Blocos").click()
        pg.wait_for_timeout(500)
        who = a.locator(".who-filter .pick")
        check(texts(who) == ["Ana", "Beto", "Todos"] and who.nth(0).get_attribute("aria-checked") == "true", f"{tag}: de quem: Ana (first, chosen), Beto, Todos ({texts(who)})")
        stickers = texts(a.locator(".shelf .cover:not(.add) .sticker small"))
        # 1.81.0: the sticker with the name and whose; the count of sheets went to the corner (.when)
        names0 = texts(a.locator(".shelf .cover:not(.add) .sticker b"))
        check(names0 == ["Trabalho", "Diário", "Ideias"] and stickers == ["de Ana"], f"{tag}: Ana's and everyone's, not Beto's Treino ({names0}, {stickers})")
        check(a.locator(".page .status").count() == 0, f"{tag}: 1.59.0: no count line under the title")
        # 1.14.0: the buttons of each row at the top the same size (the categories too), filling the row; 1.62.4 (o dono: "se
        # tem muitos ele se perde… o certo é ele descer para uma nova linha"): a grid, the others go down to the next line,
        # nothing scrolls sideways, and a long name ends in «…» (text-overflow: ellipsis); 1.85.0/1.86.1: two to a line in a
        # card of 380 px or less (the phone), filling the width
        rows = a.evaluate("""(el) => ['.who-filter', '.cat-filter'].map((s) => { const row = el.renderRoot.querySelector(s); if (!row) return null;
          const bs = [...row.querySelectorAll('.pick')].map((b) => b.getBoundingClientRect());
          const tops = [...new Set(bs.map((b) => Math.round(b.top)))];
          return { w: tops.map((t) => [...new Set(bs.filter((b) => Math.round(b.top) === t).map((b) => Math.round(b.width)))]), h: [...new Set(bs.map((b) => Math.round(b.height)))], top: tops,
            line: tops.map((t) => bs.filter((b) => Math.round(b.top) === t).length),
            cut: [...row.querySelectorAll('.pick span:not(.dot)')].filter((x) => x.scrollWidth > x.clientWidth + 1 && getComputedStyle(x).textOverflow !== 'ellipsis').length,
            fill: tops.map((t) => { const l = bs.filter((b) => Math.round(b.top) === t); return Math.round(Math.max(...l.map((b) => b.right)) - Math.min(...l.map((b) => b.left))); }), room: Math.round(row.clientWidth), scroll: row.scrollWidth > row.clientWidth + 1 }; })""")
        for name, r in zip(("de quem", "categorias"), rows):
            if r:
                check(all(len(w) == 1 for w in r["w"]) and len(r["h"]) == 1 and all(n == 2 for n in r["line"][:-1]) and r["line"][-1] <= 2 and r["cut"] == 0 and not r["scroll"],
                      f"{tag}: {name}: the buttons the same size, two to a line, a long name ends in «…» ({r})")
                # 1.119.0: every line to the edge, the last one too (the one left alone takes the whole line)
                check(all(abs(f - r["room"]) <= 2 for f in r["fill"]), f"{tag}: {name}: they fill the row ({r})")
        check(rows[0] and rows[1] and rows[0]["h"] == rows[1]["h"], f"{tag}: both rows the same height")
        who.nth(1).click()
        pg.wait_for_timeout(300)
        names = texts(a.locator(".shelf .cover:not(.add) .sticker b"))
        check(names == ["Treino", "Trabalho", "Ideias"], f"{tag}: Beto: his Treino and everyone's ({names})")
        who.nth(2).click()
        pg.wait_for_timeout(300)
        stickers = texts(a.locator(".shelf .cover:not(.add) .sticker small"))
        check(stickers == ["de Beto", "de Ana"] and len(texts(a.locator(".shelf .cover:not(.add) .sticker b"))) == 4, f"{tag}: Todos: every block, with whose ({stickers})")
        pg.reload()
        a.locator(".page-title").first.wait_for()
        pg.wait_for_timeout(400)
        a.locator("nav .tab", has_text="Blocos").click()
        pg.wait_for_timeout(400)
        check(a.locator(".who-filter .pick.on").inner_text().strip() == "Todos", f"{tag}: the choice is kept on this device")

        # ---- Buscar (1.10.0): de quem too (its own choice, Ana's and everyone's to begin with) and Incluir arquivados always
        a.locator("nav .tab", has_text="Folhas").click()
        pg.wait_for_timeout(400)
        bwho = a.locator(".who-filter .pick")
        check(texts(bwho) == ["Ana", "Beto", "Todos"] and bwho.nth(0).get_attribute("aria-checked") == "true", f"{tag}: Buscar: de quem, Ana to begin with ({texts(bwho)})")
        check(texts(a.locator(".search-opts .pick")) == ["Incluir arquivados"], f"{tag}: Buscar: Incluir arquivados")
        # 1.12.0: os botões do mesmo tamanho (De quem lado a lado, Incluir arquivados embaixo com a largura toda), alinhados
        geo = a.evaluate("""(el) => { const r = (x) => x.getBoundingClientRect(); const who = [...el.renderRoot.querySelectorAll('.who-filter .pick')].map(r);
          const arch = r(el.renderRoot.querySelector('.search-opts .pick'));
          return { w: who.map((b) => Math.round(b.width)), h: [...who.map((b) => Math.round(b.height)), Math.round(arch.height)],
            left: Math.round(who[0].left) - Math.round(arch.left), right: Math.round(Math.max(...who.map((b) => b.right))) - Math.round(arch.right) }; }""")
        # 1.119.0: o que sobra sozinho (Todos) ocupa a linha toda
        check(abs(geo["w"][0] - geo["w"][1]) <= 1 and abs(geo["w"][2] - (2 * geo["w"][0] + 8)) <= 2 and max(geo["h"]) - min(geo["h"]) <= 1, f"{tag}: Buscar: os botões do mesmo tamanho ({geo})")
        check(abs(geo["left"]) <= 1 and abs(geo["right"]) <= 1, f"{tag}: Buscar: Incluir arquivados alinhado com o De quem ({geo})")
        pg.screenshot(path=str(SHOTS / f"dono-buscar-{scheme}-{w}.png"))
        a.locator(".search-box input").fill("supino")
        pg.wait_for_timeout(300)
        check(a.locator(".result").count() == 0, f"{tag}: Ana: not in Beto's Treino")
        bwho.nth(1).click()
        pg.wait_for_timeout(300)
        metas = texts(a.locator(".result .r-meta"))
        check(len(metas) == 1 and metas[0].startswith("Treino"), f"{tag}: Beto: found in his Treino ({metas})")
        bwho.nth(0).click()
        pg.wait_for_timeout(200)
        a.locator(".search-box input").fill("")
        pg.screenshot(path=str(SHOTS / f"dono-{scheme}-{w}-buscar.png"))
        a.locator("nav .tab", has_text="Blocos").click()
        pg.wait_for_timeout(400)
        day = texts(a.locator(".day-row .label"))
        check("Treino" not in day and "Diário" in day, f"{tag}: Seu dia without Beto's Treino ({day})")
        check(a.evaluate(OVER) == [], f"{tag}: nothing out of the screen on the shelf {a.evaluate(OVER)}")
        pg.screenshot(path=str(SHOTS / f"dono-{scheme}-{w}-blocos.png"))

        # ---- Treino's screen and sheet: de Beto; De quem é with Todos, Ana and Beto
        a.locator(".cover", has_text="Treino").click()
        pg.wait_for_timeout(500)
        check("de beto" in a.locator(".detail-head .overline").inner_text().lower(), f"{tag}: the block's screen says whose")
        a.evaluate("(el) => el._openBlockSheet(el._block(el._view().id))")  # 1.74.2: sem a linha do Abre sozinho, o Ajustes do bloco (o lápis de Blocos)
        pg.wait_for_timeout(500)
        pick = a.locator(".sheet .owner-pick .pick")
        check(texts(pick) == ["Todos", "Ana", "Beto"], f"{tag}: De quem é: Todos and the people of the house ({texts(pick)})")
        check(pick.nth(2).get_attribute("aria-checked") == "true", f"{tag}: Beto chosen")
        widths = [round(x["width"]) for x in pick.evaluate_all("(els) => els.map((e) => e.getBoundingClientRect().toJSON())")]
        check(abs(widths[0] - widths[1]) <= 1 and abs(widths[2] - (2 * widths[0] + 8)) <= 2, f"{tag}: the choices with the same width, the last one the whole line ({widths})")
        check(a.locator(".sheet .owner-pick + .field-hint").count() == 0 and "Só aparece no Agora" not in a.locator(".sheet").inner_text(), f"{tag}: 1.23.0: without the note Só aparece no Agora de …")
        check(a.evaluate(OVER) == [], f"{tag}: nothing out of the screen in the sheet {a.evaluate(OVER)}")
        a.locator(".sheet .owner-pick").scroll_into_view_if_needed()
        pg.screenshot(path=str(SHOTS / f"dono-{scheme}-{w}-folha.png"))
        pick.nth(0).click()
        pg.wait_for_timeout(200)
        check(a.locator(".sheet .owner-pick + .field-hint").count() == 0, f"{tag}: Todos: no hint")
        save(a, pg)
        check(a.evaluate("(el) => 'owner' in el._block('treino00001')") is False, f"{tag}: Treino is everyone's now")
        check("Treino" in in_agora(a), f"{tag}: and opens in Ana's Agora ({in_agora(a)})")

        # ---- Diário to Beto: it leaves Ana's Agora (and it is still on the shelf)
        open_sheet(a, pg, "Diário")
        a.locator(".sheet .owner-pick .pick", has_text="Beto").click()
        save(a, pg)
        check(a.evaluate("(el) => el._block('diario00001').owner") == "Beto", f"{tag}: Diário is Beto's")
        check("Diário" not in in_agora(a), f"{tag}: out of Ana's Agora ({in_agora(a)})")
        a.locator("nav .tab", has_text="Agora").click()
        pg.wait_for_timeout(500)
        cur = a.evaluate("(el) => el._pad && el._block(el._pad.block).name")
        check(cur != "Diário", f"{tag}: Agora shows another block ({cur})")
        a.locator("nav .tab", has_text="Blocos").click()
        pg.wait_for_timeout(400)
        check(a.locator(".cover", has_text="Diário").count() == 1, f"{tag}: Diário still on the shelf")

        # ---- a new block is everyone's
        fab = a.locator("nav .tab.fab")  # 1.61.1: o + da barra (no computador, o Adicionar da lateral) cria o bloco
        (fab if fab.is_visible() else a.locator(".add-top")).click()
        pg.wait_for_timeout(500)
        check(a.locator(".sheet .owner-pick .pick.on").inner_text().strip() == "Todos", f"{tag}: a new block: Todos")
        pg.go_back()
        pg.wait_for_timeout(400)
        check(a.evaluate("(el) => el._sheet") is None, f"{tag}: Back closes the sheet")

        # ---- without the people of Home Assistant: the name is written
        a.evaluate("(el) => { el._people = []; el.api.people = async () => ({ people: [], person: 'Ana' }); }")
        open_sheet(a, pg, "Ideias")
        inp = a.locator('.sheet input[aria-label="De quem é"]')
        check(inp.count() == 1 and inp.get_attribute("placeholder") == "Todos" and a.locator(".sheet .owner-pick").count() == 0, f"{tag}: no people: a name to write, Todos when empty")
        inp.fill("Carla")
        pg.wait_for_timeout(200)
        check("Só aparece no Agora" not in a.locator(".sheet").inner_text(), f"{tag}: the name written, no note")
        save(a, pg)
        check(a.evaluate("(el) => el._block('ideias00001').owner") == "Carla", f"{tag}: saved as Carla's")

        # ---- a login that is not a person of the house (a shared tablet): every block
        a.evaluate("(el) => { el._user = { name: 'Tablet', person: '' }; el._cache = { ...el._cache, data: null }; el.requestUpdate(); }")
        pg.wait_for_timeout(300)
        check(in_agora(a) == ["Diário", "Trabalho", "Treino"], f"{tag}: a shared tablet sees every block ({in_agora(a)})")

        check(not errs, f"{tag}: no page errors {errs}")
        ctx.close()
    b.close()

print(f"{n_ok} checks passed" if not failed else f"{len(failed)} FAILED, {n_ok} passed")
print(f"screenshots in {SHOTS}")
sys.exit(1 if failed else 0)
