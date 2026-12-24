# MemorIA 1.5.0: categories of the blocks. Mais › Categorias (a row of the menu, its own screen): add, rename,
# recolor and delete (confirmed; the blocks stay, without a category; Back, a tap outside and Cancelar return
# to the category). The block's sheet: Sem categoria, the categories and Nova (written right there). Blocos: chips by
# category (only with categories; Sem categoria when some block has none), the choice kept on this device; a new
# block from a filtered shelf goes into that category. Mais › Relatório in the preview only explains (1.73.0: on its screen).
# 390 and 320 px, light and dark.
#
# Uses the preview (no server): cd frontend && npm run build, then
#   python3 tests/categorias_check.py [folder for the screenshots]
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
    if (e.closest(".cat-filter, .who-filter, .more-tabs")) continue;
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


with sync_playwright() as p:
    b = p.chromium.launch()
    for scheme, w in (("light", 390), ("dark", 390), ("dark", 320)):
        tag = f"{scheme} {w}px"
        ctx = b.new_context(viewport={"width": w, "height": 844}, device_scale_factor=2, color_scheme=scheme, has_touch=True, is_mobile=True)
        # 1.117.0: na primeira vez, no celular, os Filtros, o Agrupar por e o Ver como começam fechados: aqui, abertos
        ctx.add_init_script("try{for(const k of ['blocos.filtros','buscar.filtros','blocos.agrupar-fechado','blocos.ver-fechado','buscar.agrupar.fechado'])if(localStorage.getItem('memoria.'+k)===null)localStorage.setItem('memoria.'+k,'false')}catch(e){}")
        ctx.set_default_timeout(8000)
        pg = ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        # 1.10.0: Blocos and Buscar start on the blocks of the person using it (Ana) and everyone's: here, every block
        ctx.add_init_script("localStorage.setItem('memoria.blocos.pessoa', '\"*\"'); localStorage.setItem('memoria.buscar.pessoa', '\"*\"')")
        pg.goto(PREVIEW)
        a = pg.locator("memoria-app")
        a.locator(".page-title").first.wait_for()
        pg.wait_for_timeout(500)

        # ---- the menu: Categorias, Relatório, Configurações, Sobre (the last)
        a.locator("nav .tab", has_text="Mais").click()
        pg.wait_for_timeout(500)
        rows = [" ".join(r.split()) for r in texts(a.locator(".more-menu .more-row b"))]
        check(rows == ["Categorias", "Gráficos", "Relatório", "Configurações", "Sobre"], f"{tag}: the menu ({rows})")
        # o Mais: uma linha do que é cada tela (o PADROES.md), não quais categorias há
        sub = texts(a.locator(".more-row", has_text="Categorias").locator(".mb > span"))
        check(sub == ["Para agrupar os blocos, cada uma com a sua cor."], f"{tag}: Categorias says what it is for ({sub})")
        # Relatório in the preview: the screen of the report (1.73.0), which explains (the report is made by the server); Back
        # goes back to the menu
        a.locator(".more-row", has_text="Relatório").click()
        pg.wait_for_timeout(500)
        check(view(a) == "relatorio" and "Na prévia, o relatório não abre." in pg.locator("rel-corpo p").inner_text(), f"{tag}: Relatório in the preview explains")
        pg.go_back()
        pg.wait_for_timeout(500)

        # ---- Mais › Categorias
        a.locator(".more-row", has_text="Categorias").click()
        pg.wait_for_timeout(600)
        check(view(a) == "categorias" and a.locator(".page-title").first.inner_text().strip() == "Categorias", f"{tag}: Categorias open")
        check(a.locator(".uplink").inner_text().strip() == "Mais" and a.locator("nav .tab.on").inner_text().strip() == "Mais", f"{tag}: ‹ Mais, Mais lit")
        cats = texts(a.locator(".cat-row .grow"))
        check(cats == ["Pessoal 2 blocos: Treino, Diário", "Trabalho 1 bloco: Trabalho"], f"{tag}: the categories and their blocks ({cats})")
        check(a.locator(".nova-cat").count() == 0, f"{tag}: 1.62.1: with categories, no Nova categoria at the end (the + makes one)")
        # 1.100.0 (o dono: "criar dois cards Ativos e Inativos na aba categorias e criar o abrir tudo/fechar tudo"): o cartão
        # Ativas (sem inativas, só ele) e o Fechar tudo ao lado do Procurar
        check(a.locator("#cats-ativas .mais-head h2").inner_text().strip() == "Ativas" and a.locator("#cats-inativas").count() == 0, f"{tag}: the card Ativas, no Inativas yet")
        check(a.locator(".busca-linha .dobrar-tudo").is_visible() and a.locator(".busca-linha .dobrar-tudo").inner_text().strip() == "Fechar tudo", f"{tag}: Fechar tudo beside Procurar")
        check(not a.evaluate(OVER), f"{tag}: Categorias: nothing past the edge {a.evaluate(OVER)}")
        pg.screenshot(path=str(SHOTS / f"categorias-{scheme}-{w}.png"))
        # 1.59.0 (o dono: "ter a busca de categorias aqui"): the field at the top filters the categories
        a.locator("#busca-cats").fill("trab")
        pg.wait_for_timeout(300)
        check(texts(a.locator(".cat-row .grow")) == ["Trabalho 1 bloco: Trabalho"] and a.locator(".page .status").count() == 0, f"{tag}: Procurar categoria: Trabalho ({texts(a.locator('.cat-row .grow'))})")
        a.locator(".busca-x").click()
        pg.wait_for_timeout(300)
        check(len(texts(a.locator(".cat-row .grow"))) == 2, f"{tag}: the X: all of them again")

        # 1.56.0 (PADROES.md: "o Adicionar do meio sabe onde está"): here, the + makes a category
        fab = a.locator("nav .tab.fab")
        check(fab.get_attribute("aria-label") == "Adicionar: nova categoria" and fab.get_attribute("title") == "Nova categoria", f"{tag}: the + says Adicionar: nova categoria (1.108.4)")
        fab.click()
        pg.wait_for_timeout(500)
        check(a.locator(".sheet h3").inner_text().strip() == "Nova categoria", f"{tag}: the + opens Nova categoria")
        pg.go_back()
        pg.wait_for_timeout(500)
        check(a.locator(".sheet").count() == 0 and view(a) == "categorias", f"{tag}: Back closes it, still in Categorias")

        # new: an empty name can't be saved; a repeated one is refused
        a.locator("nav .tab.fab").click()
        pg.wait_for_timeout(500)
        sheet = a.locator(".sheet")
        check(sheet.locator("h3").inner_text().strip() == "Nova categoria", f"{tag}: the sheet Nova categoria")
        check(a.evaluate("(el) => el.renderRoot.activeElement && el.renderRoot.activeElement.matches('.sheet input[type=text]')"), f"{tag}: the cursor in the name")
        save = sheet.locator(".btn.primary")
        nome = sheet.locator("input[type=text]")
        # 1.72.0 (o PADROES.md, «Campo obrigatório»): o nome tem a borda na cor do app; Salvar sem ele fica na janela, com a
        # borda vermelha até escrever (o foco só no computador: o campoRecusado, no tests/padroes-campos.test.mjs)
        check(nome.get_attribute("aria-required") == "true" and nome.get_attribute("aria-invalid") == "false", f"{tag}: the name is required")
        save.click()
        pg.wait_for_timeout(300)
        check(a.evaluate("(el) => el._sheet") == "category" and nome.get_attribute("aria-invalid") == "true", f"{tag}: no name, no saving: the border goes red")
        nome.fill("pessoal")
        check(nome.get_attribute("aria-invalid") == "false", f"{tag}: writing takes the red away")
        save.click()
        pg.wait_for_timeout(500)
        check("Já existe a categoria pessoal" in a.locator(".toast").inner_text() and a.evaluate("(el) => el._sheet") == "category", f"{tag}: a repeated name is refused, the sheet stays")
        sheet.locator("input[type=text]").fill("Estudos")
        sheet.get_by_role("radio", name="Azul", exact=True).click()  # 1.117.0: a cor em botões com o nome
        pg.screenshot(path=str(SHOTS / f"categoria-nova-{scheme}-{w}.png"))
        save.click()
        pg.wait_for_timeout(600)
        check(a.evaluate("(el) => el._sheet") is None and texts(a.locator(".cat-row .label"))[-1] == "Estudos", f"{tag}: Estudos created")
        check(a.evaluate("(el) => el._cats().find((c) => c.name === 'Estudos').color") == "azul", f"{tag}: in Azul")

        # rename
        a.locator(".cat-row", has_text="Estudos").click()
        pg.wait_for_timeout(500)
        check(sheet.locator("h3").inner_text().strip() == "Categoria" and sheet.locator("input[type=text]").input_value() == "Estudos", f"{tag}: the sheet of a category")
        sheet.locator("input[type=text]").fill("Cursos")
        sheet.locator(".btn.primary").click()
        pg.wait_for_timeout(600)
        check("Cursos" in texts(a.locator(".cat-row .label")), f"{tag}: renamed")

        # delete: Back, the X and Cancelar return to the category; 1.100.0 (o dono: "ao excluir a categoria, se ela já estiver
        # sendo usada em blocos, ele deve ser inativado"): in use, Apagar makes it inactive (Inativas), and the blocks keep it
        a.locator(".cat-row", has_text="Pessoal").click()
        pg.wait_for_timeout(500)
        for how in ("back", "fora", "cancelar"):
            sheet.locator(".btn.danger").click()
            pg.wait_for_timeout(500)
            check(a.evaluate("(el) => el._sheet") == "confirm" and "Está em 2 blocos: vai para Inativas" in sheet.inner_text() and sheet.locator("h3").inner_text().strip() == "Inativar “Pessoal”?", f"{tag}: Apagar asks first ({how})")
            if how == "back":
                pg.go_back()
            elif how == "fora":
                pg.touchscreen.tap(w / 2, 60)
            else:
                sheet.locator(".btn.outline", has_text="Cancelar").click()
            pg.wait_for_timeout(600)
            check(a.evaluate("(el) => el._sheet") == "category" and sheet.locator("input[type=text]").input_value() == "Pessoal", f"{tag}: {how} returns to the category")
        pg.screenshot(path=str(SHOTS / f"categoria-{scheme}-{w}.png"))
        sheet.locator(".btn.danger").click()
        pg.wait_for_timeout(400)
        pg.screenshot(path=str(SHOTS / f"categoria-inativar-{scheme}-{w}.png"))
        sheet.locator(".sheet-actions .btn.primary", has_text="Inativar").click()
        pg.wait_for_timeout(700)
        check(a.evaluate("(el) => el._sheet") is None and "Categoria inativa" in a.locator(".toast").inner_text(), f"{tag}: Pessoal inactive")
        check(texts(a.locator("#cats-ativas .cat-row .label")) == ["Trabalho", "Cursos"], f"{tag}: out of Ativas ({texts(a.locator('#cats-ativas .cat-row .label'))})")
        ina = a.locator("#cats-inativas")
        check(ina.count() == 1 and "fechada" in (ina.get_attribute("class") or "") and ina.locator(".mh-count").inner_text().strip() == "1 categoria", f"{tag}: the card Inativas, closed at first, with 1")
        check(a.evaluate("(el) => el._data.blocks.filter((b) => b.name === 'Treino' || b.name === 'Diário').every((b) => b.category === el._cats().find((c) => c.name === 'Pessoal').id)"), f"{tag}: its blocks keep it")
        ina.locator(".mais-head").click()
        pg.wait_for_timeout(300)
        check(texts(ina.locator(".cat-row .label")) == ["Pessoal"] and not a.evaluate(OVER), f"{tag}: opened: Pessoal there")
        pg.screenshot(path=str(SHOTS / f"categorias-inativas-{scheme}-{w}.png"))
        ina.locator(".cat-row", has_text="Pessoal").click()
        pg.wait_for_timeout(500)
        check(sheet.locator(".cat-opts input[role=switch]").is_checked() and sheet.locator(".sheet-actions .btn.danger").count() == 0, f"{tag}: its sheet: Inativa on; in use, no Apagar")
        pg.go_back()
        pg.wait_for_timeout(500)
        # with no block in it any more, Apagar deletes it
        a.evaluate("async (el) => { for (const b of el._data.blocks.filter((x) => x.name === 'Treino' || x.name === 'Diário')) el._onEvent({kind: 'block', block: await el.api.saveBlock({id: b.id, category: ''})}); }")
        pg.wait_for_timeout(600)
        ina.locator(".cat-row", has_text="Pessoal").click()
        pg.wait_for_timeout(500)
        sheet.locator(".sheet-actions .btn.danger").click()
        pg.wait_for_timeout(400)
        check("Nenhum bloco usa esta categoria." in sheet.inner_text(), f"{tag}: without blocks, Apagar for real")
        pg.screenshot(path=str(SHOTS / f"categoria-apagar-{scheme}-{w}.png"))
        sheet.locator(".sheet-actions .btn.danger").click()
        pg.wait_for_timeout(700)
        check(a.evaluate("(el) => el._sheet") is None and "Pessoal" not in texts(a.locator(".cat-row .label")), f"{tag}: Pessoal deleted")
        check(a.evaluate("(el) => el._data.blocks.filter((b) => b.name === 'Treino' || b.name === 'Diário').every((b) => !b.category)"), f"{tag}: its blocks without a category")
        check(view(a) == "categorias", f"{tag}: still on Categorias")
        pg.go_back()
        pg.wait_for_timeout(500)
        check(view(a) == "more", f"{tag}: Back from Categorias: the menu ({view(a)})")

        # ---- the block's sheet: Sem categoria, the categories, Nova written there
        a.locator("nav .tab", has_text="Blocos").click()
        pg.wait_for_timeout(600)
        chips = texts(a.locator(".cat-filter .pick"))
        check(chips == ["Todas", "Trabalho", "Cursos", "Sem categoria"], f"{tag}: Blocos: the chips ({chips})")
        check(a.locator(".cat-filter .pick.on").inner_text().strip() == "Todas", f"{tag}: Todas at first")
        a.locator(".cover", has_text="Treino").click()
        pg.wait_for_timeout(600)
        over = (a.locator(".detail-head .overline").inner_text() if a.locator(".detail-head .overline").count() else "").strip().lower()
        check("pessoal" not in over and "folha" not in over and "quadriculado" not in over, f"{tag}: Treino has no category on its screen, and (1.42.0) no count of sheets nor the paper ({over})")
        a.evaluate("(el) => el._openBlockSheet(el._block(el._view().id))")  # 1.74.2: sem a linha do Abre sozinho, o Ajustes do bloco (o lápis de Blocos)
        pg.wait_for_timeout(500)
        picks = texts(sheet.locator(".cat-pick .pick"))
        check(picks == ["Sem categoria", "Trabalho", "Cursos", "Nova"], f"{tag}: the block's sheet: {picks}")
        check(sheet.locator(".cat-pick .pick.on").inner_text().strip() == "Sem categoria", f"{tag}: Sem categoria marked")
        sheet.locator(".cat-pick .pick", has_text="Nova").click()
        pg.wait_for_timeout(400)
        nc = sheet.locator(".new-cat input")
        check(nc.count() == 1 and a.evaluate("(el) => el.renderRoot.activeElement && el.renderRoot.activeElement.matches('.new-cat input')"), f"{tag}: Nova: the name, with the cursor in it")
        nc.fill("Saúde")
        pg.screenshot(path=str(SHOTS / f"bloco-categoria-{scheme}-{w}.png"))
        check(not a.evaluate(OVER), f"{tag}: the block's sheet: nothing past the edge {a.evaluate(OVER)}")
        sheet.locator(".btn.primary", has_text="Salvar").click()
        pg.wait_for_timeout(800)
        made = a.evaluate("(el) => { const c = el._cats().find((x) => x.name === 'Saúde'); const b = el._data.blocks.find((x) => x.name === 'Treino'); return [!!c, c && b.category === c.id]; }")
        check(made == [True, True], f"{tag}: Saúde created and Treino in it ({made})")
        check(a.locator(".detail-head .overline").inner_text().strip().lower().startswith("saúde"), f"{tag}: the block's screen says the category")
        a.evaluate("(el) => el._openBlockSheet(el._block(el._view().id))")  # 1.74.2: sem a linha do Abre sozinho, o Ajustes do bloco (o lápis de Blocos)
        pg.wait_for_timeout(500)
        sheet.locator(".cat-pick .pick", has_text="Cursos").click()
        sheet.locator(".btn.primary", has_text="Salvar").click()
        pg.wait_for_timeout(700)
        check(a.evaluate("(el) => el._cat(el._data.blocks.find((x) => x.name === 'Treino').category).name") == "Cursos", f"{tag}: moved to Cursos")

        # ---- Blocos: the filter, kept on this device
        a.locator("nav .tab", has_text="Blocos").click()
        pg.wait_for_timeout(600)
        a.locator(".cat-filter .pick", has_text="Trabalho").click()
        pg.wait_for_timeout(400)
        covers = texts(a.locator(".cover:not(.add) .sticker b"))
        check(covers == ["Trabalho"], f"{tag}: Trabalho: its blocks ({covers})")
        check(a.locator(".page .status").count() == 0, f"{tag}: 1.59.0: no count line under the title")
        check(not a.evaluate(OVER), f"{tag}: Blocos: nothing past the edge {a.evaluate(OVER)}")
        pg.screenshot(path=str(SHOTS / f"blocos-categoria-{scheme}-{w}.png"))
        a.locator(".cat-filter .pick", has_text="Sem categoria").click()
        pg.wait_for_timeout(400)
        covers = texts(a.locator(".cover:not(.add) .sticker b"))
        check(covers == ["Diário", "Ideias"], f"{tag}: Sem categoria ({covers})")
        a.locator(".cat-filter .pick", has_text="Cursos").click()
        pg.wait_for_timeout(300)
        pg.reload()
        a.locator(".page-title").first.wait_for()
        pg.wait_for_timeout(600)
        a.locator("nav .tab", has_text="Blocos").click()
        pg.wait_for_timeout(500)
        # the preview starts again from its sample (Pessoal back, Cursos gone): the kept choice that no longer exists is Todas
        check(a.locator(".cat-filter .pick.on").inner_text().strip() == "Todas", f"{tag}: a kept category that is gone: Todas")
        a.locator(".cat-filter .pick", has_text="Pessoal").click()
        # (a slow machine: the choice on screen, and so kept, before the reload)
        a.locator(".cat-filter .pick.on", has_text="Pessoal").wait_for(timeout=5000)
        pg.wait_for_timeout(300)
        pg.reload()
        a.locator(".page-title").first.wait_for()
        pg.wait_for_timeout(600)
        a.locator("nav .tab", has_text="Blocos").click()
        a.locator(".cat-filter").wait_for()
        pg.wait_for_timeout(500)
        check(a.locator(".cat-filter .pick.on").inner_text().strip() == "Pessoal", f"{tag}: the choice is kept after a reload")
        # a new block from here goes into Pessoal (1.61.1: the + of the bar makes it; no Novo bloco at the end)
        a.locator("nav .tab.fab").click()
        pg.wait_for_timeout(500)
        check(sheet.locator(".cat-pick .pick.on").inner_text().strip() == "Pessoal", f"{tag}: a new block from Pessoal comes in Pessoal")
        pg.go_back()
        pg.wait_for_timeout(400)
        check(not errs, f"{tag}: no page errors {errs}")
        ctx.close()
    b.close()

print(f"{n_ok} checks passed" if not failed else f"{len(failed)} FAILED, {n_ok} passed")
print(f"screenshots in {SHOTS}")
sys.exit(1 if failed else 0)
