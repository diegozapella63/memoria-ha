# Folhas (o Buscar de antes) e o Selecionar. 1.121.0 (o dono aprovou: a tela Folhas mostra as folhas): uma linha por folha, da
# mais nova para a mais antiga, com a primeira linha do texto, o bloco e o dia; o Filtros e o Agrupar por, agora das folhas; e a
# lista comprida, que entra aos poucos sem a tela pular. O Selecionar (1.15.0: marcar vários blocos e mudar a categoria e o De
# quem é de uma vez, com o Desfazer) fica em Blocos, em Lista.
# Ana na prévia: Trabalho, Diário (dela) e Ideias; Treino é do Beto, e Viagem está arquivado. 390 e 320 px, claro e escuro, e o
# computador.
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
FOLHAS = "(el) => [...el.renderRoot.querySelectorAll('.folha .label')].map((x) => x.textContent.trim())"
NAMES = "(el) => [...el.renderRoot.querySelectorAll('.page .shelf-list .block-row .label')].map((x) => x.textContent.trim())"
PRESSED = "(el) => [...el.renderRoot.querySelectorAll('.shelf-list .block-row.selr.on .label')].map((x) => x.textContent.trim())"
BLOCK = "(el) => Object.fromEntries(el._data.blocks.map((b) => [b.name, [b.category || '', b.owner || '']]))"
DA_ANA = ["Hoje", "Reunião das 10h", "Semana", "Domingo", "Bolo de cenoura", "Ideias para a casa"]
# 1.73.2 (o dono: "modo selecionar não está mostrando a opção de checkbox de seleção"): a caixinha de cada linha,
# à vista (24 px, a borda de 2 px, dentro da linha); vazia (sem fundo, o ✓ transparente) ou marcada (cheia na cor do app).
# 1.77.0 (o dono: "o check de seleção de cada linha fique em um lugar só na esquerda"): na ponta esquerda, antes do ícone
MARKS = """(el) => {
  const h = getComputedStyle(el.renderRoot.querySelector('.root')).getPropertyValue('--mm-cor-app').trim().replace('#', '');
  const app = `rgb(${parseInt(h.slice(0, 2), 16)}, ${parseInt(h.slice(2, 4), 16)}, ${parseInt(h.slice(4, 6), 16)})`;
  return [...el.renderRoot.querySelectorAll('.shelf-list .block-row.selr')].map((r) => {
    const m = r.querySelector('.sel-mark');
    if (!m) return [r.querySelector('.label').textContent.trim(), 'sem caixinha'];
    const b = m.getBoundingClientRect(), rr = r.getBoundingClientRect(), cs = getComputedStyle(m), ck = getComputedStyle(m.querySelector('svg')).color;
    const vista = b.width >= 22 && b.height >= 22 && b.left >= rr.left && b.right <= rr.right + 1 && b.top >= rr.top && b.bottom <= rr.bottom && cs.visibility === 'visible' && cs.borderTopWidth === '2px' && cs.borderTopStyle === 'solid'
      && r.firstElementChild === m && b.right <= r.querySelector('.tile').getBoundingClientRect().left;
    const fundo = cs.backgroundColor === app ? 'app' : cs.backgroundColor === 'rgba(0, 0, 0, 0)' ? 'vazia' : cs.backgroundColor;
    return [r.querySelector('.label').textContent.trim(), vista, fundo, ck === 'rgba(0, 0, 0, 0)' ? 'sem ✓' : 'com ✓', r.getAttribute('aria-checked')];
  });
}"""
# 1.234 folhas nos blocos da casa, uma por hora, da mais nova para a mais antiga
MUITAS = """(el) => {
  const blocos = el._data.blocks.filter((b) => !b.archived && b.owner !== 'Beto'), agora = Date.now();
  el._data = { ...el._data, pages: Array.from({ length: 1234 }, (_, i) => ({ id: 'muitas' + String(i).padStart(4, '0'), block: blocos[i % blocos.length].id, text: 'Folha ' + i + '\\nMais uma linha', times: [], created: agora - i * 3600e3, updated: agora - i * 3600e3 })) };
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

        # ---- as folhas já vêm, sem escrever nada: as dos blocos da Ana e as de todos, da mais nova para a mais antiga
        check(a.evaluate(FOLHAS) == DA_ANA, f"{tag}: Folhas mostra as folhas, da mais nova para a mais antiga ({a.evaluate(FOLHAS)})")
        check(a.locator(".sel-head .sel-n").inner_text().strip() == "6 folhas" and a.locator("[data-sel-start]").count() == 0, f"{tag}: quantas são, sem o Selecionar")
        hint = a.locator(".folha .hint").first.text_content()
        check(hint.startswith("Diário · "), f"{tag}: o bloco e o dia embaixo do nome ({hint})")
        tile = a.locator(".folha .tile").first.evaluate("t => [getComputedStyle(t).backgroundColor, t.querySelectorAll('svg').length]")
        outro = a.locator(".folha .tile").nth(1).evaluate("t => getComputedStyle(t).backgroundColor")
        check(tile[1] == 1 and tile[0] != outro, f"{tag}: o ícone na cor do bloco de cada uma ({tile}, {outro})")
        check(a.evaluate(OVER) == [], f"{tag}: inside the screen {a.evaluate(OVER)}")
        # 1.46.5: opening the tab does not focus the field (the keyboard of the phone stays down), as in ResolvIA
        check(a.evaluate("(el) => !el.renderRoot.activeElement || el.renderRoot.activeElement.tagName !== 'INPUT'"), f"{tag}: Folhas opens without the focus in the field")
        pg.screenshot(path=str(SHOTS / f"buscar-{scheme}-{w}-folhas.png"))
        # 1.72.0 (o PADROES.md, «Toda busca igual»; o dono: "falta de padrão dos buscar"): só «Procurar» dentro, e o fundo
        # cinza do Procurar das Configurações (era branco)
        campo = a.locator(".search-box input")
        check(campo.get_attribute("placeholder") == "Procurar" and campo.get_attribute("aria-label") == "Procurar nas folhas", f"{tag}: Procurar inside (1.98.0: a tela se chama Folhas)")
        caixa = a.locator(".search-box").evaluate("b => [getComputedStyle(b).backgroundColor, getComputedStyle(b).borderRadius, b.offsetHeight]")
        cartao = a.evaluate("(el) => getComputedStyle(el.renderRoot.querySelector('.panel')).backgroundColor")
        check(caixa[0] != cartao and caixa[1] == "12px" and caixa[2] == 50, f"{tag}: the gray of the fields, not the card ({caixa}, {cartao})")
        # o nome do bloco também vale, sem acento: as folhas do Diário
        campo.fill("diar")
        pg.wait_for_timeout(300)
        check(a.evaluate(FOLHAS) == ["Hoje", "Domingo"], f"{tag}: o nome do bloco traz as folhas dele, sem acento ({a.evaluate(FOLHAS)})")
        # as palavras em qualquer ordem, com o pedaço achado e a marca só no resultado
        campo.fill("outubro ORCAMENTO")
        pg.wait_for_timeout(500)
        achou = a.locator(".folha").evaluate_all("(l) => l.map((x) => [x.querySelector('.label').textContent.trim(), [...x.querySelectorAll('mark')].map((m) => m.textContent)])")
        check(achou == [["Reunião das 10h", ["Orçamento", "outubro"]], ["Semana", ["orçamento", "outubro"]]], f"{tag}: as palavras em qualquer ordem, marcadas no pedaço achado ({achou})")
        check(a.locator(".sel-head .sel-n").inner_text().strip() == "2 folhas encontradas", f"{tag}: quantas achou")
        check(" · " in a.locator(".folha .trecho").first.inner_text(), f"{tag}: as linhas do pedaço separadas por « · » ({a.locator('.folha .trecho').first.inner_text()!r})")
        campo.fill("folhas")
        pg.wait_for_timeout(500)
        check(pg.evaluate("() => !CSS.highlights.has('busca-rapida') || CSS.highlights.get('busca-rapida').size === 0"), f"{tag}: nada marcado fora dos resultados (o Filtros, a contagem)")
        check("Nada com esse nome. Tente outra palavra." in a.locator(".page").inner_text(), f"{tag}: nada achado, com o que fazer")
        campo.fill("")
        pg.wait_for_timeout(300)

        # ---- um toque abre a folha, no bloco dela; o Voltar traz a lista
        a.locator(".folha", has_text="Bolo de cenoura").click()
        pg.wait_for_timeout(500)
        onde = a.evaluate("(el) => [el._view().name, el._view().id, el._page(el._pad.page).text.split('\\n')[0]]")
        check(onde == ["block", "ideias00001", "Bolo de cenoura"], f"{tag}: um toque abre a folha ({onde})")
        pg.go_back()
        pg.wait_for_timeout(500)
        check(a.evaluate(FOLHAS) == DA_ANA, f"{tag}: e o Voltar traz a lista")

        # ---- o Filtros: a de outra pessoa, as arquivadas, a categoria
        a.locator(".who-filter .pick", has_text="Todos").click()
        pg.wait_for_timeout(300)
        todas = a.evaluate(FOLHAS)
        check(len(todas) == 8 and {"Treino A — peito e tríceps", "Treino B — costas e bíceps"} <= set(todas), f"{tag}: De quem é Todos: as do Beto também ({todas})")
        a.locator(".search-opts .pick").click()
        pg.wait_for_timeout(300)
        todas = a.evaluate(FOLHAS)
        check(todas[-2:] == ["Mala", "Roteiro da serra"] and len(todas) == 10, f"{tag}: Incluir arquivados: as do bloco arquivado, no fim ({todas})")
        check(a.locator(".folha", has_text="Mala").locator(".hint").last.inner_text().strip().endswith("arquivado"), f"{tag}: e a linha diz que está arquivado")
        # ---- 1.50.0 (o dono: "filtro por categoria"): a categoria nos Filtros, como em Blocos
        cats = [t.strip() for t in a.locator(".filtros .cat-filter .pick").all_inner_texts()]
        check(cats[0] == "Todas" and len(cats) >= 3, f"{tag}: the categories in Filtros ({cats})")
        a.locator(".filtros .cat-filter .pick").nth(1).click()
        pg.wait_for_timeout(300)
        depois = a.evaluate(FOLHAS)
        check(sorted(depois) == sorted(["Hoje", "Domingo", "Treino A — peito e tríceps", "Treino B — costas e bíceps"]), f"{tag}: a category: only the sheets of its blocks ({depois})")
        check(pg.evaluate("() => localStorage.getItem('memoria.buscar.categoria')") not in (None, '""'), f"{tag}: kept on the device")
        a.locator(".filtros .cat-filter .pick", has_text="Todas").click()
        pg.wait_for_timeout(300)
        check(a.evaluate(FOLHAS) == todas, f"{tag}: Todas: all again")
        # ---- 1.25.0: Filtros fecha e abre De quem e Incluir arquivados; fechado fica guardado e diz o que está valendo
        filt = a.locator(".filters-label")
        check(filt.locator("svg.lbl-ic").count() == 1 and filt.get_attribute("aria-expanded") == "true", f"{tag}: Filtros, with its icon, open")
        filt.click()
        pg.wait_for_timeout(300)
        check(a.locator(".who-filter").count() == 0 and a.locator(".search-opts").count() == 0, f"{tag}: closed, the filters hide")
        # 1.52.0 (PADROES.md): fechado, o que está valendo ao lado do nome
        check(" ".join(a.locator(".filters-label").inner_text().split()).startswith("Filtros · Todos"), f"{tag}: closed, what is on beside it ({a.locator('.filters-label').inner_text()!r})")
        check("Mala" in a.evaluate(FOLHAS), f"{tag}: closed, the filters still count")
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
        check(a.evaluate(FOLHAS) == DA_ANA, f"{tag}: de volta às da Ana")

        # ---- 1.66.0 (o dono: "opção de agrupar por nenhum, categoria ou pessoa, e claro a opção de abrir tudo/fechar
        # tudo"): o Agrupar por no cartão do Filtros, os grupos em cartões e o Abrir tudo e o Fechar tudo ao lado da busca.
        # 1.121.0: das folhas; de início o Nenhum, com as mais novas da casa em cima
        seg = a.locator(".panel.alto-lista .agrupar-seg button")
        ops = [t.strip() for t in seg.all_inner_texts()]
        check(ops[-1] == "Nenhum" and len(ops) >= 2 and a.locator(".agrupar-seg button.on").inner_text().strip() == "Nenhum", f"{tag}: Agrupar por no cartão do Filtros, no Nenhum de início ({ops})")
        # 1.103.0: com o Nenhum, as folhas num cartão só, e o Abrir tudo à vista
        check(a.locator(".shelf-grp").count() == 1 and a.locator(".busca-linha > .dobrar-tudo:not([hidden])").count() == 1, f"{tag}: o Nenhum num cartão só, com o Abrir tudo")
        a.locator(".agrupar-seg button", has_text="Categoria").click()
        pg.wait_for_timeout(300)
        grupos = a.locator(".shelf-grp").evaluate_all("(g) => g.map((x) => [x.querySelector('.grp-h b').textContent, x.querySelector('.grp-n').textContent, x.querySelectorAll('.folha').length])")
        check(grupos == [["Pessoal", "2 folhas", 2], ["Trabalho", "2 folhas", 2], ["Sem categoria", "2 folhas", 2]], f"{tag}: agrupado por Categoria, cada grupo num cartão com quantas folhas ({grupos})")
        # 1.81.0 (o dono: "Em todos os buscar e selecionar que tem padroniza o fechar e abrir ao lado do campo procurar"):
        # o Abrir tudo e o Fechar tudo na linha da busca, à direita do campo, à vista também com um grupo só (1.68.1)
        dt = a.locator(".busca-linha > .dobrar-tudo")
        check(dt.is_visible() and a.locator(".sel-head > .dobrar-tudo").count() == 0, f"{tag}: o Abrir tudo e o Fechar tudo ao lado do Procurar")
        d, c = dt.bounding_box(), a.locator(".busca-linha .search-box").bounding_box()
        check(d["x"] >= c["x"] + c["width"] - 1, f"{tag}: à direita do campo ({d}, {c})")
        dt.click()
        pg.wait_for_timeout(400)
        check(a.locator(".folha").count() == 0 and a.locator(".shelf-grp").count() == 3, f"{tag}: o Fechar tudo fecha os grupos")
        dt.click()
        pg.wait_for_timeout(400)
        check(a.locator(".folha").count() == 6, f"{tag}: e o Abrir tudo abre")
        seg.filter(has_text="Nenhum").click()
        pg.wait_for_timeout(300)

        # ---- Nova (+): a Nova folha, sem o Novo bloco (1.61.2, o dono: "eliminar novo bloco daqui, aqui se refere a folha")
        a.locator("nav .tab.fab").click()
        sheet.wait_for()
        pg.wait_for_timeout(400)
        opts = [t.split("\n")[0].strip() for t in sheet.locator(".imp-opt b").all_inner_texts()]
        check("Novo bloco" not in opts and sheet.locator("h3").inner_text().strip() == "Nova folha", f"{tag}: Nova folha, sem o Novo bloco ({opts})")
        pg.go_back()
        pg.wait_for_timeout(400)
        check(a.locator(".sheet").count() == 0, f"{tag}: Back closes it")

        # ---- Selecionar, em Blocos › Lista: dois blocos, Alterar a categoria e o De quem é de uma vez, Desfazer
        a.locator("nav .tab", has_text="Blocos").click()
        pg.wait_for_timeout(400)
        check(a.locator("[data-sel-start]").count() == 0, f"{tag}: em Capas, sem o Selecionar")
        a.evaluate("(el) => el._setShelfView('lista')")
        pg.wait_for_timeout(400)
        check(a.evaluate(NAMES) == ["Diário", "Trabalho", "Ideias"], f"{tag}: Blocos em Lista: os da Ana e os de todos ({a.evaluate(NAMES)})")
        check(a.locator(".sel-head .sel-n").inner_text().strip() == "3 blocos", f"{tag}: how many")
        before = a.evaluate(BLOCK)
        a.locator("[data-sel-start]").click()
        pg.wait_for_timeout(300)
        check(a.locator(".shelf-list .block-row.selr").count() == 3, f"{tag}: each line becomes a mark")
        marks = a.evaluate(MARKS)
        check(marks == [[n, True, "vazia", "sem ✓", "false"] for n in ("Diário", "Trabalho", "Ideias")], f"{tag}: the empty box at the end of each line ({marks})")
        check(a.locator("[data-sel-change]").is_disabled(), f"{tag}: nothing marked: Alterar off")
        a.locator(".shelf-list .block-row.selr", has_text="Diário").click()
        a.locator(".shelf-list .block-row.selr", has_text="Ideias").click()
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
        a.locator(".shelf-list .block-row", has_text="Ideias").click(button="right")
        pg.wait_for_timeout(300)
        check(a.evaluate(PRESSED) == ["Ideias"], f"{tag}: holding: Selecionar with it marked ({a.evaluate(PRESSED)})")
        check(a.evaluate("(el) => el._view().name") == "shelf", f"{tag}: and it doesn't open")
        a.locator("[data-sel-all]").click()
        pg.wait_for_timeout(200)
        check(len(a.evaluate(PRESSED)) == 3 and a.locator("[data-sel-all]").inner_text().strip() == "Nenhum", f"{tag}: Todos, then Nenhum")
        a.locator("[data-sel-all]").click()
        pg.wait_for_timeout(200)
        check(a.evaluate(PRESSED) == [], f"{tag}: Nenhum")
        pg.go_back()
        pg.wait_for_timeout(400)
        check(a.locator(".sel-bar").count() == 0 and a.evaluate("(el) => el._view().name") == "shelf", f"{tag}: Back leaves Selecionar, stays in Blocos")
        # os arquivados entram na seleção com o grupo deles aberto
        a.locator('[data-grupo="arquivados"] .grp-h').click()
        pg.wait_for_timeout(300)
        a.locator("[data-sel-start]").click()
        pg.wait_for_timeout(300)
        a.locator("[data-sel-all]").click()
        pg.wait_for_timeout(200)
        check(a.evaluate(PRESSED) == ["Diário", "Trabalho", "Ideias", "Viagem"], f"{tag}: com os Arquivados abertos, eles também ({a.evaluate(PRESSED)})")
        # a troca para Capas acaba a seleção
        a.evaluate("(el) => el._setShelfView('')")
        pg.wait_for_timeout(300)
        check(a.locator(".sel-bar").count() == 0 and a.evaluate("(el) => el._sel") is None, f"{tag}: em Capas, a seleção acaba")
        check(not errs, f"{tag}: no page errors {errs}")
        ctx.close()

    # ---- a lista comprida, no celular: a conta de todas, o resto entra sozinho perto do fim, sem a tela pular, e o Voltar da
    # folha no mesmo lugar (o dono, no PADROES.md: "a lista inteira de uma vez")
    ctx = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, color_scheme="light", has_touch=True, is_mobile=True)
    pg = ctx.new_page()
    pg.set_default_timeout(8000)
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(PREVIEW)
    a = pg.locator("memoria-app")
    a.locator(".page").first.wait_for()
    a.evaluate(MUITAS)
    a.evaluate("(el) => el._go('/buscar')")
    pg.wait_for_timeout(700)
    check(a.locator(".sel-head .sel-n").inner_text().strip() == "1.234 folhas" and a.locator(".folha").count() == 200, f"a conta é a de todas, com as primeiras 200 desenhadas ({a.locator('.sel-head .sel-n').inner_text()}, {a.locator('.folha').count()})")
    check(not a.locator(".page").get_by_text("Ver mais").count(), "sem o botão Ver mais")
    ROLA = """(el, passo) => new Promise((ok) => {
      const main = el.renderRoot.querySelector('main');
      const linhas = () => [...el.renderRoot.querySelectorAll('.folha')];
      let pulo = 0, n = 0;
      const anda = () => {
        const v = linhas().find((x) => x.getBoundingClientRect().bottom > 120);
        const antes = v.getBoundingClientRect().top;
        main.scrollBy({ top: passo, behavior: 'instant' });
        requestAnimationFrame(() => requestAnimationFrame(() => {
          if (v.isConnected) pulo = Math.max(pulo, Math.abs(antes - passo - v.getBoundingClientRect().top));
          if (++n < 400 && main.scrollTop + main.clientHeight < main.scrollHeight - 2) anda();
          else ok([linhas().map((x) => x.dataset.folha), Math.round(pulo), n]);
        }));
      };
      anda();
    })"""
    ids, pulo, passos = a.evaluate(ROLA, 700)
    check(ids == [f"muitas{i:04d}" for i in range(1234)], f"rolando até o fim, a lista inteira, cada folha uma vez ({len(ids)}, {passos} passos)")
    check(pulo <= 700, f"sem a tela pular enquanto elas entram ({pulo}px)")
    # abre uma folha do meio e volta: a linha dela no mesmo lugar
    a.evaluate("(el) => el.renderRoot.querySelector('[data-folha=\"muitas0700\"]').scrollIntoView({ block: 'center', behavior: 'instant' })")
    pg.wait_for_timeout(400)
    LUGAR = "(el) => { const l = el.renderRoot.querySelector('[data-folha=\"muitas0700\"]'); return l && Math.round(l.getBoundingClientRect().top); }"
    antes = a.evaluate(LUGAR)
    a.locator('[data-folha="muitas0700"]').click()
    pg.wait_for_timeout(600)
    check("Folha 700" in a.evaluate("(el) => el._page(el._pad.page).text"), "um toque abre a do meio")
    pg.go_back()
    pg.wait_for_timeout(700)
    depois = a.evaluate(LUGAR)
    check(depois is not None and abs(depois - antes) <= 8, f"o Voltar da folha, com a linha dela no mesmo lugar da tela ({antes}, {depois})")
    # outra busca recomeça do alto
    a.locator(".search-box input").fill("folha 7")
    pg.wait_for_timeout(500)
    check(a.locator(".sel-head .sel-n").inner_text() == "312 folhas encontradas", f"a busca vale para todas ({a.locator('.sel-head .sel-n').inner_text()})")
    a.locator(".search-box input").fill("folha 1233")
    pg.wait_for_timeout(500)
    check(a.evaluate(FOLHAS) == ["Folha 1233"], f"e acha a última ({a.evaluate(FOLHAS)})")
    check(not errs, f"lista comprida: no page errors {errs}")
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
      const l = x.closest('.bl-linha, .folha');
      const nome = l && l.querySelector('.label');
      return [x.matches('.page .search-box input, .page .busca-rapida input') ? 'busca' : x.classList.contains('lapis') ? 'lápis' : x.classList.contains('folha') ? 'folha' : x.classList.contains('block-row') ? 'bloco' : x.localName, nome ? nome.textContent.trim() : '']; }"""

    def aperta(*teclas):
        for t in teclas:
            pg.keyboard.press(t)
            pg.wait_for_timeout(60)
        return pg.evaluate(ONDE)

    campo.fill("i")
    pg.wait_for_timeout(400)
    tudo = [["folha", t.strip()] for t in a.locator(".page .folha .label").all_text_contents()]
    check(len(tudo) >= 5, f"Folhas achou várias ({len(tudo)})")
    campo.focus()
    colunas = a.locator(".page .folha").evaluate_all("(l) => l.map((x) => Math.round(x.getBoundingClientRect().left))")
    check(len(set(colunas)) == 2 and [aperta("ArrowDown") for _ in tudo] == tudo, "da busca, a seta para baixo passa por todas as folhas achadas, também em duas colunas")
    pg.screenshot(path=str(SHOTS / "buscar-setas.png"))
    check(aperta("Home") == tudo[0] and aperta("End") == tudo[-1], "o Home e o End, na primeira e na última")
    aperta("Home")
    check(aperta("ArrowUp") == ["busca", ""], "para cima na primeira, a busca")
    depois = aperta("Tab")
    check(depois[1] == "" and depois[0] != "busca", f"o Tab pula as folhas achadas ({depois})")
    campo.focus()
    aperta("ArrowDown", "Enter")
    pg.wait_for_timeout(500)
    check(a.locator(".page .search-box input").count() == 0 and a.evaluate("(el) => el._page(el._pad.page).text.split('\\n')[0]") == tudo[0][1], "o Enter abre a folha")
    # em Blocos, em Lista: também o lápis de cada linha
    a.evaluate("(el) => { el._go('/blocos'); el._setShelfView('lista'); }")
    pg.wait_for_timeout(500)
    campo = a.locator(".page .busca-rapida input")
    campo.fill("i")
    pg.wait_for_timeout(500)
    blocos = [["bloco", t.strip()] for t in a.locator(".page .bl-linha .label").all_text_contents()]
    campo.focus()
    check(len(blocos) >= 2 and aperta("ArrowDown") == blocos[0] and aperta("ArrowRight") == ["lápis", blocos[0][1]] and aperta("ArrowLeft") == blocos[0], f"em Blocos, para o lado, o lápis do mesmo bloco, e de volta ({blocos})")
    marcas = pg.evaluate("() => [...(CSS.highlights.get('busca-rapida') || [])].map((r) => !!r.startContainer.parentElement.closest('.alto-lista, .sel-head'))")
    check(len(marcas) > 0 and not any(marcas), f"o que se procura marcado só nos resultados, e não no Filtros ({marcas})")
    # a lista comprida pelo teclado: a seta passa das 200, e o End vai à última de todas
    a.evaluate(MUITAS)
    a.evaluate("(el) => el._go('/buscar')")
    pg.wait_for_timeout(700)
    campo = a.locator(".page .search-box input")
    campo.fill("")
    pg.wait_for_timeout(300)
    campo.focus()
    aperta("ArrowDown")
    for i in range(224):
        pg.keyboard.press("ArrowDown")
        if i == 180:  # com a rolagem suave, a lista chega um pouco depois das setas: espera entrarem as seguintes
            a.locator(".folha").nth(230).wait_for(state="attached")
    pg.wait_for_timeout(400)
    onde = pg.evaluate(ONDE)
    check(onde == ["folha", "Folha 224"], f"a seta para baixo segue além das 200 primeiras ({onde})")
    onde = aperta("End")
    pg.wait_for_timeout(500)
    onde = pg.evaluate(ONDE)
    check(onde == ["folha", "Folha 1233"], f"o End vai à última de todas ({onde})")
    check(aperta("ArrowUp") == ["folha", "Folha 1232"], f"e dela se sobe ({pg.evaluate(ONDE)})")
    check(not errs, f"setas: no page errors {errs}")
    ctx.close()
    b.close()

print(f"{n_ok} checks passed" if not failed else f"{len(failed)} FAILED, {n_ok} passed")
print(f"screenshots in {SHOTS}")
sys.exit(1 if failed else 0)
