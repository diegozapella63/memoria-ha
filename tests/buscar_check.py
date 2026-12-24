# MemorIA 1.15.0: Buscar already shows the blocks (of De quem, without the archived ones unless Incluir arquivados);
# Selecionar (or holding a finger on a block) marks several and Alterar changes the category and whose they are at once,
# like the ResolvIA (each field starting on Manter), with Desfazer; Back leaves Selecionar. And Nova (+) has Novo bloco.
# Ana in the preview: Trabalho, Diário (hers) and Ideias; Treino is Beto's, Viagem archived. 390 and 320 px, light/dark.
#
# Uses the preview (no server): cd frontend && npm run build, then
#   python3 tests/buscar_check.py [folder for the screenshots]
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
  for (const e of el.renderRoot.querySelectorAll(".page *, .sheet *")) {
    if (e.closest(".chip-row")) continue;
    const r = e.getBoundingClientRect();
    if (r.width && (r.right > W + 1 || r.left < -1)) bad.push(e.tagName.toLowerCase() + "." + [...e.classList].join(".") + " " + Math.round(r.left) + ".." + Math.round(r.right));
  }
  if (document.documentElement.scrollWidth > W) bad.push("page " + document.documentElement.scrollWidth);
  return bad.slice(0, 4);
}"""
NAMES = "(el) => [...el.renderRoot.querySelectorAll('.search-blocks .block-row .label')].map((x) => x.textContent.trim())"
PRESSED = "(el) => [...el.renderRoot.querySelectorAll('.search-blocks .block-row.selr.on .label')].map((x) => x.textContent.trim())"
BLOCK = "(el) => Object.fromEntries(el._data.blocks.map((b) => [b.name, [b.category || '', b.owner || '']]))"
# 1.73.2 (o dono: "modo selecionar não está mostrando a opção de checkbox de seleção"): a caixinha de cada linha,
# à vista (24 px, a borda de 2 px, dentro da linha); vazia (sem fundo, o ✓ transparente) ou marcada (cheia na cor do app).
# 1.77.0 (o dono: "o check de seleção de cada linha fique em um lugar só na esquerda"): na ponta esquerda, antes do ícone
MARKS = """(el) => {
  const h = getComputedStyle(el.renderRoot.querySelector('.root')).getPropertyValue('--mm-cor-app').trim().replace('#', '');
  const app = `rgb(${parseInt(h.slice(0, 2), 16)}, ${parseInt(h.slice(2, 4), 16)}, ${parseInt(h.slice(4, 6), 16)})`;
  return [...el.renderRoot.querySelectorAll('.search-blocks .block-row.selr')].map((r) => {
    const m = r.querySelector('.sel-mark');
    if (!m) return [r.querySelector('.label').textContent.trim(), 'sem caixinha'];
    const b = m.getBoundingClientRect(), rr = r.getBoundingClientRect(), cs = getComputedStyle(m), ck = getComputedStyle(m.querySelector('svg')).color;
    const vista = b.width >= 22 && b.height >= 22 && b.left >= rr.left && b.right <= rr.right + 1 && b.top >= rr.top && b.bottom <= rr.bottom && cs.visibility === 'visible' && cs.borderTopWidth === '2px' && cs.borderTopStyle === 'solid'
      && r.firstElementChild === m && b.right <= r.querySelector('.tile').getBoundingClientRect().left;
    const fundo = cs.backgroundColor === app ? 'app' : cs.backgroundColor === 'rgba(0, 0, 0, 0)' ? 'vazia' : cs.backgroundColor;
    return [r.querySelector('.label').textContent.trim(), vista, fundo, ck === 'rgba(0, 0, 0, 0)' ? 'sem ✓' : 'com ✓', r.getAttribute('aria-checked')];
  });
}"""

with sync_playwright() as p:
    b = p.chromium.launch()
    for scheme, w in (("dark", 390), ("light", 320)):
        tag = f"{scheme} {w}px"
        ctx = b.new_context(viewport={"width": w, "height": 844}, device_scale_factor=2, color_scheme=scheme, has_touch=True, is_mobile=True)
        ctx.set_default_timeout(8000)
        pg = ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(PREVIEW)
        a = pg.locator("memoria-app")
        a.locator(".page-title").first.wait_for()
        a.locator("nav .tab", has_text="Folhas").click()
        pg.wait_for_timeout(500)
        sheet = a.locator(".sheet")

        # ---- 1.117.0 (o PADROES.md, «O alto das listas»): na primeira vez, no celular, o Filtros e o Agrupar por começam
        # fechados, com o que vale ao lado; um toque abre
        topo = [a.locator(".filters-label"), a.locator("#buscar-agrupar")]
        check([x.get_attribute("aria-expanded") for x in topo] == ["false", "false"] and all("·" in x.inner_text() for x in topo) and a.locator(".who-filter").count() == 0, f"{tag}: na primeira vez, o Filtros e o Agrupar por fechados, com o que vale ao lado")
        for x in topo:
            x.click()
            pg.wait_for_timeout(200)

        # ---- the blocks come already
        # 1.66.0: Buscar › Agrupar por Categoria de início: os blocos na ordem dos grupos (Pessoal, Trabalho, sem categoria)
        check(a.evaluate(NAMES) == ["Diário", "Trabalho", "Ideias"], f"{tag}: Buscar shows Ana's blocks and everyone's ({a.evaluate(NAMES)})")
        check(a.locator(".sel-head .sel-n").inner_text().strip() == "3 blocos", f"{tag}: how many")
        hint = a.locator(".search-blocks .block-row .hint").first.inner_text()
        check(hint.startswith("Pessoal · "), f"{tag}: the category in the line ({hint})")
        check(a.evaluate(OVER) == [], f"{tag}: inside the screen {a.evaluate(OVER)}")
        # 1.46.5: opening the tab does not focus the field (the keyboard of the phone stays down), as in ResolvIA
        check(a.evaluate("(el) => !el.renderRoot.activeElement || el.renderRoot.activeElement.tagName !== 'INPUT'"), f"{tag}: Buscar opens without the focus in the field")
        pg.screenshot(path=str(SHOTS / f"buscar-{scheme}-{w}-blocos.png"))
        # 1.72.0 (o PADROES.md, «Toda busca igual»; o dono: "falta de padrão dos buscar"): só «Procurar» dentro, e o fundo
        # cinza do Procurar das Configurações (era branco)
        campo = a.locator(".search-box input")
        check(campo.get_attribute("placeholder") == "Procurar" and campo.get_attribute("aria-label") == "Procurar nas folhas", f"{tag}: Procurar inside (1.98.0: a tela se chama Folhas)")
        caixa = a.locator(".search-box").evaluate("b => [getComputedStyle(b).backgroundColor, getComputedStyle(b).borderRadius, b.offsetHeight]")
        cartao = a.evaluate("(el) => getComputedStyle(el.renderRoot.querySelector('.panel')).backgroundColor")
        check(caixa[0] != cartao and caixa[1] == "12px" and caixa[2] == 50, f"{tag}: the gray of the fields, not the card ({caixa}, {cartao})")
        a.locator(".search-box input").fill("diar")
        pg.wait_for_timeout(300)
        check(a.evaluate(NAMES) == ["Diário"], f"{tag}: a word filters the blocks by name, accents don't matter ({a.evaluate(NAMES)})")
        a.locator(".search-box input").fill("")
        pg.wait_for_timeout(300)
        a.locator(".search-blocks .block-row").first.click()
        pg.wait_for_timeout(500)
        check(a.evaluate("(el) => el._view().name") == "block", f"{tag}: a tap opens the block")
        pg.go_back()
        pg.wait_for_timeout(500)

        # ---- Selecionar: two blocks, Alterar the category and whose they are at once, Desfazer
        before = a.evaluate(BLOCK)
        a.locator("[data-sel-start]").click()
        pg.wait_for_timeout(300)
        check(a.locator(".search-blocks .block-row.selr").count() == 3, f"{tag}: each line becomes a mark")
        marks = a.evaluate(MARKS)
        check(marks == [[n, True, "vazia", "sem ✓", "false"] for n in ("Diário", "Trabalho", "Ideias")], f"{tag}: the empty box at the end of each line ({marks})")
        check(a.locator("[data-sel-change]").is_disabled(), f"{tag}: nothing marked: Alterar off")
        a.locator(".search-blocks .block-row.selr", has_text="Diário").click()
        a.locator(".search-blocks .block-row.selr", has_text="Ideias").click()
        pg.wait_for_timeout(300)
        check(a.evaluate(PRESSED) == ["Diário", "Ideias"], f"{tag}: a tap marks (and doesn't open)")
        marks = a.evaluate(MARKS)
        want = [["Diário", True, "app", "com ✓", "true"], ["Trabalho", True, "vazia", "sem ✓", "false"], ["Ideias", True, "app", "com ✓", "true"]]
        check(marks == want, f"{tag}: the box marked in the color of the app, the other one empty ({marks})")
        check(a.locator(".sel-head .sel-n").inner_text().strip() == "2 selecionados", f"{tag}: how many marked")
        check(a.locator("[data-sel-change]").inner_text().strip() == "Alterar 2 blocos", f"{tag}: Alterar 2 blocos")
        nav = a.locator("nav").bounding_box()
        bar = a.locator(".sel-bar").bounding_box()
        check(bar["y"] + bar["height"] <= nav["y"] + 1, f"{tag}: the bar above the tabs ({bar}, {nav})")
        check(a.evaluate(OVER) == [], f"{tag}: selecting, inside the screen {a.evaluate(OVER)}")
        pg.screenshot(path=str(SHOTS / f"buscar-{scheme}-{w}-selecionar.png"))
        a.locator("[data-sel-change]").click()
        sheet.wait_for()
        pg.wait_for_timeout(300)
        check(sheet.locator("h3").inner_text().strip() == "Alterar 2 blocos", f"{tag}: the window")
        heads = [t.strip() for t in sheet.locator(".flabel").all_inner_texts()]
        check(heads == ["Categoria", "De quem é"], f"{tag}: Categoria and De quem é ({heads})")
        # 1.74.2 (o dono: "deixar opção de abrir/retrair tudo"): os dois campos fecham, e o Fechar tudo no alto da janela
        # 1.100.1 (o dono: "gostei da ideia 1, pode seguir"): no cabeçalho, antes do X, sem a linha fina embaixo
        dt = sheet.locator(".sheet-head > .dobrar-tudo.dt-cab")
        check(dt.count() == 1 and dt.is_visible() and sheet.locator(".field.dobravel").count() == 2 and sheet.locator(".dt-janela").count() == 0, f"{tag}: 1.74.2: o Abrir tudo e o Fechar tudo no Alterar")
        dt.click()
        pg.wait_for_timeout(250)
        vals = [x.get_attribute("data-val") for x in sheet.locator(".field.shut > .flabel").all()]
        check(vals == ["Manter", "Manter"], f"{tag}: 1.74.2: fechados, o Manter ao lado do título ({vals})")
        dt.click()
        pg.wait_for_timeout(250)
        check(sheet.locator(".field.shut").count() == 0, f"{tag}: 1.74.2: o Abrir tudo abre de novo")
        ons = [t.strip() for t in sheet.locator(".bulk-pick .pick.on").all_inner_texts()]
        check(ons == ["Manter", "Manter"], f"{tag}: both start on Manter ({ons})")
        check(sheet.locator("[data-bulk-ok]").is_disabled(), f"{tag}: nothing changed: Aplicar off")
        sheet.locator(".bulk-pick").nth(0).locator(".pick", has_text="Trabalho").click()
        sheet.locator(".bulk-pick").nth(1).locator(".pick", has_text="Beto").click()
        pg.wait_for_timeout(200)
        check(not sheet.locator("[data-bulk-ok]").is_disabled(), f"{tag}: something chosen: Aplicar on")
        cut = a.evaluate("(el) => [...el.renderRoot.querySelectorAll('.bulk-pick .pick span')].filter((x) => x.scrollWidth > x.clientWidth + 1).map((x) => x.textContent)")
        check(cut == [], f"{tag}: nothing cut in the window {cut}")
        check(a.evaluate(OVER) == [], f"{tag}: the window inside the screen {a.evaluate(OVER)}")
        pg.screenshot(path=str(SHOTS / f"buscar-{scheme}-{w}-alterar.png"))
        sheet.locator("[data-bulk-ok]").click()
        pg.wait_for_timeout(900)
        now = a.evaluate(BLOCK)
        check(now["Diário"] == ["cattrabalho", "Beto"] and now["Ideias"] == ["cattrabalho", "Beto"], f"{tag}: both in Trabalho, of Beto ({now})")
        check(now["Trabalho"] == before["Trabalho"], f"{tag}: the one not marked stays")
        toast = a.locator(".toast")
        check("2 blocos alterados" in toast.inner_text(), f"{tag}: the notice ({toast.inner_text()})")
        check(a.locator(".sel-bar").count() == 0, f"{tag}: Selecionar ends")
        check(a.evaluate(NAMES) == ["Trabalho"], f"{tag}: Ana's list: Beto's blocks leave it ({a.evaluate(NAMES)})")
        toast.locator("button").click()
        pg.wait_for_timeout(900)
        check(a.evaluate(BLOCK) == before, f"{tag}: Desfazer: as before")

        # ---- holding a finger starts Selecionar with that one; Todos/Nenhum; Back leaves
        a.locator(".search-blocks .block-row", has_text="Ideias").click(button="right")
        pg.wait_for_timeout(300)
        check(a.evaluate(PRESSED) == ["Ideias"], f"{tag}: holding: Selecionar with it marked ({a.evaluate(PRESSED)})")
        check(a.evaluate("(el) => el._view().name") == "search", f"{tag}: and it doesn't open")
        a.locator("[data-sel-all]").click()
        pg.wait_for_timeout(200)
        check(len(a.evaluate(PRESSED)) == 3 and a.locator("[data-sel-all]").inner_text().strip() == "Nenhum", f"{tag}: Todos, then Nenhum")
        a.locator("[data-sel-all]").click()
        pg.wait_for_timeout(200)
        check(a.evaluate(PRESSED) == [], f"{tag}: Nenhum")
        pg.go_back()
        pg.wait_for_timeout(400)
        check(a.locator(".sel-bar").count() == 0 and a.evaluate("(el) => el._view().name") == "search", f"{tag}: Back leaves Selecionar, stays in Buscar")
        # only one person's view: Todos shows Beto's Treino too
        a.locator(".who-filter .pick", has_text="Todos").click()
        pg.wait_for_timeout(300)
        check(a.evaluate(NAMES) == ["Treino", "Diário", "Trabalho", "Ideias"], f"{tag}: De quem Todos: Beto's too ({a.evaluate(NAMES)})")
        a.locator(".search-opts .pick").click()
        pg.wait_for_timeout(300)
        check("Viagem" in a.evaluate(NAMES), f"{tag}: Incluir arquivados: the archived one too")
        # ---- 1.50.0 (o dono: "filtro por categoria"): a categoria nos Filtros, como em Blocos
        cats = [t.strip() for t in a.locator(".filtros .cat-filter .pick").all_inner_texts()]
        check(cats[0] == "Todos" and len(cats) >= 3, f"{tag}: the categories in Filtros ({cats})")
        antes = a.evaluate(NAMES)
        a.locator(".filtros .cat-filter .pick").nth(1).click()
        pg.wait_for_timeout(300)
        depois = a.evaluate(NAMES)
        check(0 < len(depois) < len(antes), f"{tag}: a category: only its blocks ({depois})")
        check(pg.evaluate("() => localStorage.getItem('memoria.buscar.categoria')") not in (None, '""'), f"{tag}: kept on the device")
        a.locator(".filtros .cat-filter .pick", has_text="Todos").click()
        pg.wait_for_timeout(300)
        check(a.evaluate(NAMES) == antes, f"{tag}: Todos: all again")
        # ---- 1.25.0: Filtros fecha e abre De quem e Incluir arquivados; fechado fica guardado e diz o que está valendo
        filt = a.locator(".filters-label")
        check(filt.locator("svg.lbl-ic").count() == 1 and filt.get_attribute("aria-expanded") == "true", f"{tag}: Filtros, with its icon, open")
        filt.click()
        pg.wait_for_timeout(300)
        check(a.locator(".who-filter").count() == 0 and a.locator(".search-opts").count() == 0, f"{tag}: closed, the filters hide")
        # 1.52.0 (PADROES.md): fechado, o que está valendo ao lado do nome
        check(" ".join(a.locator(".filters-label").inner_text().split()).startswith("Filtros · Todos"), f"{tag}: closed, what is on beside it ({a.locator('.filters-label').inner_text()!r})")
        check("Viagem" in a.evaluate(NAMES), f"{tag}: closed, the filters still count")
        check(a.evaluate(OVER) == [], f"{tag}: Filtros inside the screen {a.evaluate(OVER)}")
        pg.screenshot(path=str(SHOTS / f"buscar-{scheme}-{w}-filtros.png"))
        pg.reload()
        a.locator(".page-title").first.wait_for()
        pg.wait_for_timeout(500)
        if a.evaluate("(el) => el._view().name") != "search":
            a.locator("nav .tab", has_text="Folhas").click()
            pg.wait_for_timeout(500)
        check(a.locator(".filters-label").get_attribute("aria-expanded") == "false", f"{tag}: kept closed after reloading")
        a.locator(".filters-label").click()
        pg.wait_for_timeout(300)
        check(a.locator(".who-filter").count() == 1, f"{tag}: open again")
        a.locator(".search-opts .pick").click()
        a.locator(".who-filter .pick", has_text="Ana").click()
        pg.wait_for_timeout(300)

        # ---- 1.66.0 (o dono: "opção de agrupar por nenhum, categoria ou pessoa, e claro a opção de abrir tudo/fechar
        # tudo"): o Agrupar por no cartão do Filtros, os grupos em cartões e o Abrir tudo e o Fechar tudo ao lado da busca
        if a.locator(".search-blocks .block-row").count():
            ops = [t.strip() for t in a.locator(".panel.alto-lista .agrupar-seg button").all_inner_texts()]
            check(ops[-1] == "Nenhum" and len(ops) >= 2, f"{tag}: Agrupar por no cartão do Filtros ({ops})")
            a.locator(".panel.alto-lista .agrupar-seg button", has_text="De quem é").click()
            pg.wait_for_timeout(300)
            check(a.locator(".shelf-grp .search-blocks .block-row").count() >= 1, f"{tag}: agrupado por De quem é, cada grupo num cartão")
            # 1.81.0 (o dono: "Em todos os buscar e selecionar que tem padroniza o fechar e abrir ao lado do campo procurar"):
            # o Abrir tudo e o Fechar tudo na linha da busca, à direita do campo, à vista também com um grupo só (1.68.1)
            check(a.locator(".busca-linha > .dobrar-tudo").is_visible() and a.locator(".sel-head > .dobrar-tudo").count() == 0,
                  f"{tag}: o Abrir tudo e o Fechar tudo ao lado do Procurar")
            d, c = a.locator(".busca-linha > .dobrar-tudo").bounding_box(), a.locator(".busca-linha .search-box").bounding_box()
            check(d["x"] >= c["x"] + c["width"] - 1, f"{tag}: à direita do campo ({d}, {c})")
            a.locator(".panel.alto-lista .agrupar-seg button", has_text="Nenhum").click()
            pg.wait_for_timeout(300)
            # 1.103.0: com o Nenhum, os blocos num cartão só, e o Abrir tudo continua à vista
            check(a.locator(".shelf-grp").count() == 1 and a.locator(".busca-linha > .dobrar-tudo:not([hidden])").count() == 1, f"{tag}: o Nenhum num cartão só, com o Abrir tudo")

        # ---- Nova (+): a Nova folha, sem o Novo bloco (1.61.2, o dono: "eliminar novo bloco daqui, aqui se refere a folha")
        a.locator("nav .tab.fab").click()
        sheet.wait_for()
        pg.wait_for_timeout(400)
        opts = [t.split("\n")[0].strip() for t in sheet.locator(".imp-opt b").all_inner_texts()]
        check("Novo bloco" not in opts and sheet.locator("h3").inner_text().strip() == "Nova folha", f"{tag}: Nova folha, sem o Novo bloco ({opts})")
        pg.go_back()
        pg.wait_for_timeout(400)
        check(a.locator(".sheet").count() == 0, f"{tag}: Back closes it")
        check(not errs, f"{tag}: no page errors {errs}")
        ctx.close()

    # ---- 1.118.0 (o dono: "quando eu escrevo tipo balança e aperto para seta para baixo, deveria navegar entre os itens, o
    # tab não pode navegar dentro deles e sim somente ir para a próxima"): no computador, os achados pelo teclado
    ctx = b.new_context(viewport={"width": 1280, "height": 900}, color_scheme="light")
    pg = ctx.new_page()
    pg.set_default_timeout(8000)
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(PREVIEW)
    a = pg.locator("memoria-app")
    a.locator(".page").first.wait_for()
    a.evaluate("(el) => el._go('/buscar')")
    pg.wait_for_timeout(500)
    campo = a.locator(".page .search-box input")
    ONDE = """() => { let x = document.activeElement;
      while (x && x.shadowRoot && x.shadowRoot.activeElement) x = x.shadowRoot.activeElement;
      const l = x.closest('.bl-linha, .result');
      const nome = l && l.querySelector('.label, .r-title');
      return [x.matches('.page .search-box input') ? 'busca' : x.classList.contains('lapis') ? 'lápis' : x.classList.contains('result') ? 'folha' : x.classList.contains('block-row') ? 'bloco' : x.localName, nome ? nome.textContent.trim() : '']; }"""

    def aperta(*teclas):
        for t in teclas:
            pg.keyboard.press(t)
            pg.wait_for_timeout(60)
        return pg.evaluate(ONDE)

    campo.fill("i")
    pg.wait_for_timeout(400)
    tudo = [["bloco", t.strip()] for t in a.locator(".page .search-blocks .label").all_text_contents()] + [["folha", t.strip()] for t in a.locator(".page .result .r-title").all_text_contents()]
    check(len({k for k, _ in tudo}) == 2, f"o Buscar achou blocos e folhas ({len(tudo)})")
    campo.focus()
    check([aperta("ArrowDown") for _ in tudo] == tudo, "da busca, a seta para baixo passa por todos os achados, dos blocos para as folhas")
    pg.screenshot(path=str(SHOTS / "buscar-setas.png"))
    check(aperta("Home") == tudo[0] and aperta("ArrowRight") == ["lápis", tudo[0][1]] and aperta("ArrowLeft") == tudo[0], "para o lado, o lápis do mesmo bloco, e de volta")
    check(aperta("ArrowUp") == ["busca", ""], "para cima no primeiro, a busca")
    depois = aperta("Tab")
    check(depois[1] == "" and depois[0] != "busca", f"o Tab pula os achados ({depois})")
    campo.focus()
    aperta("ArrowDown", "Enter")
    pg.wait_for_timeout(500)
    check(a.locator(".page .search-box input").count() == 0 and tudo[0][1] in a.locator(".page").first.inner_text(), "o Enter abre o bloco")
    check(not errs, f"setas: no page errors {errs}")
    ctx.close()
    b.close()

print(f"{n_ok} checks passed" if not failed else f"{len(failed)} FAILED, {n_ok} passed")
print(f"screenshots in {SHOTS}")
sys.exit(1 if failed else 0)
