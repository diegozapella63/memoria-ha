# MemorIA 1.35.0: no computador (1000 px ou mais), a barra lateral dos outros apps no lugar da barra de baixo: o nome
# com o ícone, Adicionar, Agora, Buscar, Blocos e Mais (a tela aberta marcada), os blocos (um toque abre; o aberto
# marcado) e a versão. As telas ficam no meio do resto, as janelas viram uma janela no meio, o nome sai do alto (fica o
# Olá) e a barra de escrever continua. Na Tela cheia e abaixo de 1000 px, sem a lateral. 1280 px (claro e escuro),
# 1660 (Tela cheia) e 999.
#
# Usa a prévia (sem servidor): cd frontend && npm run build, depois
#   python3 tests/lateral_check.py [pasta das capturas]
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


SEEN = "(el, s) => { const x = el.renderRoot.querySelector(s); return !!x && x.getClientRects().length > 0 && getComputedStyle(x).display !== 'none'; }"
BOX = "(el, s) => { const r = el.renderRoot.querySelector(s).getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.bottom)]; }"
# 1.108.3: sem o número vermelho do Agora (as anotações abertas agora)
CUR = "(el) => [...el.renderRoot.querySelectorAll('.side [aria-current=\"page\"]')].map((x) => { const c = x.cloneNode(true); c.querySelectorAll('.side-badge').forEach((b) => b.remove()); return c.textContent.replace(/\\s+/g, ' ').trim(); })"

with sync_playwright() as p:
    b = p.chromium.launch()
    for scheme, w in (("light", 1280), ("dark", 1280), ("light", 1660), ("light", 999)):
        tag = f"{scheme} {w}px"
        H = 860
        ctx = b.new_context(viewport={"width": w, "height": H}, color_scheme=scheme)
        ctx.set_default_timeout(8000)
        pg = ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(PREVIEW)
        a = pg.locator("memoria-app")
        a.locator(".page-title").first.wait_for()
        pg.wait_for_timeout(500)
        if w < 1000:
            check(not a.evaluate(SEEN, ".side"), f"{tag}: sem a lateral")
            check(a.evaluate(SEEN, "nav .tabs"), f"{tag}: a barra de baixo")
            check(a.evaluate(SEEN, ".eyebrow .brand"), f"{tag}: o nome no alto")
            check(a.locator(".eyebrow .brand .app-ic").count() >= 1, f"{tag}: 1.53.1: o ícone do app antes do nome, como nos outros apps")
            check(not errs, f"{tag}: sem erros {errs}")
            ctx.close()
            continue
        if w >= 1660:
            a.evaluate("(el) => el._go('/bloco/ideias00001')")
            pg.wait_for_timeout(600)
            check(a.evaluate(SEEN, ".side"), f"{tag}: a lateral antes da Tela cheia")
            # 1.74.2: a Tela cheia liga no Agora (no bloco não há o botão) e o bloco abre nela
            check(a.locator(".dh-brand .full-btn").count() == 0, f"{tag}: 1.74.2: no bloco, sem a Tela cheia")
            a.evaluate("(el) => el._go('/', true)")
            pg.wait_for_timeout(500)
            a.locator(".brand-head .full-btn").click()
            pg.wait_for_timeout(300)
            a.evaluate("(el) => el._go('/bloco/ideias00001')")
            pg.wait_for_timeout(500)
            check(not a.evaluate(SEEN, ".side"), f"{tag}: na Tela cheia, sem a lateral")
            check(a.evaluate(SEEN, "nav .tabs"), f"{tag}: na Tela cheia, a faixa da barra de baixo, como antes")
            check(a.evaluate(BOX, ".pad")[0] < 60, f"{tag}: na Tela cheia, o caderno com a tela toda")
            pg.screenshot(path=str(SHOTS / f"lateral-cheia-{w}.png"))
            pg.keyboard.press("Escape")
            pg.wait_for_timeout(400)
            check(a.evaluate(SEEN, ".side"), f"{tag}: saindo, a lateral volta")
            check(not errs, f"{tag}: sem erros {errs}")
            ctx.close()
            continue

        # ---- a lateral, no lugar da barra de baixo
        check(a.evaluate(BOX, ".side")[0:3] == [0, 0, 272], f"{tag}: a lateral na esquerda, com 272 ({a.evaluate(BOX, '.side')})")
        check(not a.evaluate(SEEN, "nav .tabs"), f"{tag}: sem a barra de baixo")
        check(a.evaluate(BOX, "main")[0] == 272, f"{tag}: a tela no resto")
        check(a.locator(".side-brand").inner_text().strip() == "MemorIA" and a.locator(".side-brand svg.app-ic").count() == 1, f"{tag}: o nome com o ícone")
        links = [x.strip().split("\n")[0] for x in a.locator(".side-link").all_inner_texts()]
        # 1.60.0: o Relatório também, antes do Mais
        check(links == ["Agora", "Folhas", "Blocos", "Gráficos", "Relatório", "Mais"], f"{tag}: Agora, Buscar, Blocos, Gráficos, Relatório e Mais ({links})")
        check(a.evaluate(CUR) == ["Agora"], f"{tag}: o Agora marcado ({a.evaluate(CUR)})")
        names = [x.strip() for x in a.locator(".side-list .sl-name").all_inner_texts()]
        shelf = a.evaluate("(el) => el._blocks().filter((b) => el._ofWho(b, el._shelfWho())).map((b) => b.name)")
        check(names == shelf and len(names) >= 2, f"{tag}: os blocos em uso, na ordem ({names})")
        # 1.69.0 (o dono: "opção de busca aqui, sempre visivel para buscar o conteudo de dentro dos blocos"): o Procurar à
        # vista também com um bloco só (o Blocos de uma pessoa só mostra um), e ele acha pelo que está escrito nas folhas
        check(a.locator(".side-busca input").is_visible(), f"{tag}: o Procurar na lateral")
        src = (Path(__file__).resolve().parent.parent / "frontend" / "src" / "memoria-app.js").read_text(encoding="utf-8")
        side = src[src.index("  _renderSide(view) {"):src.index("  _olharHaPath() {")]
        check("blocks.length > 1" not in side and '<label class="side-busca">' in side, f"{tag}: o Procurar sem depender de dois blocos")
        check(a.locator(".side-foot").inner_text().startswith("MemorIA "), f"{tag}: a versão embaixo")
        # 1.63.0 (o dono: "deixa do lado direito também"): o Adicionar no alto, à direita, como no ResolvIA
        check(a.locator(".side .side-add").count() == 0, f"{tag}: sem o Adicionar na lateral")
        add = a.evaluate(BOX, ".add-top")
        check(add[0] > 900 and add[3] - add[1] == 50, f"{tag}: o Adicionar no alto, à direita, com 50 px (1.73.1, a altura da família) ({add})")
        check(not a.evaluate(SEEN, ".eyebrow .brand") and "olá" in a.locator(".eyebrow").first.inner_text().lower(), f"{tag}: no alto, só o Olá")
        pg.screenshot(path=str(SHOTS / f"lateral-agora-{scheme}.png"))

        # ---- um bloco: abre e fica marcado
        first = a.locator(".side-list").nth(1)
        bname = first.locator(".sl-name").inner_text().strip()
        first.click()
        pg.wait_for_timeout(600)
        v = a.evaluate("(el) => el._view()")
        check(v["name"] == "block" and len(a.evaluate(CUR)) == 1, f"{tag}: a tela do bloco, só ele marcado ({v}, {a.evaluate(CUR)})")
        check(a.locator('.side-list[aria-current="page"] .sl-name').inner_text().strip() == bname, f"{tag}: o {bname} marcado")
        pg.screenshot(path=str(SHOTS / f"lateral-bloco-{scheme}.png"))

        # ---- Blocos e Mais
        a.locator('.side-link:has-text("Blocos")').click()
        pg.wait_for_timeout(500)
        check(a.evaluate(CUR) == ["Blocos"], f"{tag}: Blocos marcado ({a.evaluate(CUR)})")
        pw = a.evaluate(BOX, ".page")
        # 1.70.0 (o dono: "deixa da mesma largura do resolvia"): a tela com até 1040 px, como no ResolvIA (era 880)
        room = a.evaluate("(el) => el.renderRoot.querySelector('main').clientWidth")
        mid = a.evaluate("(el) => { const m = el.renderRoot.querySelector('main').getBoundingClientRect(), p = el.renderRoot.querySelector('.page').getBoundingClientRect(); return Math.round((p.left - m.left) - (m.left + el.renderRoot.querySelector('main').clientWidth - p.right)); }")
        check(pw[2] == min(1040, room) and abs(mid) <= 1, f"{tag}: 1.70.0: a tela com até 1040, no meio do resto ({pw}, {room})")
        # 1.70.1 (o dono: "no memoria em telas grandes também quebrar em 2 colunas"; no ResolvIA: "o que é duas colunas é os
        # itens dentro de cada lista" e "deixa sem as linhas"): cada grupo na largura toda, um embaixo do outro, e os blocos
        # dele (em Lista) em duas colunas, na ordem de sempre (uma linha e depois a outra), sem linhas; um sozinho à esquerda
        GRPS = "(el) => [...el.renderRoot.querySelectorAll('.page .shelf-grp')].map((g) => { const r = g.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.bottom), g.querySelector('.grp-h b').textContent]; })"
        ROWS = """(el) => [...el.renderRoot.querySelectorAll('.page .shelf-grp')].map((g) => { const l = g.querySelector('.panel.shelf-list'); if (!l) return null; const lr = l.getBoundingClientRect();
          return { lista: [Math.round(lr.left), Math.round(lr.width)], linhas: [...l.querySelectorAll('.block-row')].map((r) => { const b = r.getBoundingClientRect(), s = getComputedStyle(r);
            return [Math.round(b.left), Math.round(b.top), Math.round(b.width), s.borderTopWidth, s.borderBottomWidth, r.querySelector('.label').textContent.trim()]; }) }; })"""
        dentro = a.evaluate("(el) => { const r = el.renderRoot.querySelector('.page').getBoundingClientRect(), s = getComputedStyle(el.renderRoot.querySelector('.page')); return Math.round(r.width - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight)); }")

        def grupos_ok(nome):
            g = a.evaluate(GRPS)
            check(len(g) >= 2 and all(abs(x[2] - dentro) <= 1 and x[0] == g[0][0] for x in g) and all(g[i + 1][1] >= g[i][3] for i in range(len(g) - 1)),
                  f"{tag}: 1.70.1: {nome}: cada grupo na largura toda, um embaixo do outro ({g}, {dentro})")
            rs = [x for x in a.evaluate(ROWS) if x]
            dois = [x for x in rs if len(x["linhas"]) >= 2]
            check(bool(dois), f"{tag}: 1.70.1: {nome}: um grupo com dois blocos ou mais ({rs})")
            for x in dois:
                l = x["linhas"]
                check(l[0][1] == l[1][1] and l[1][0] > l[0][0] + l[0][2] - 1 and l[0][2] < x["lista"][1] / 2 + 1
                      and (len(l) < 3 or (l[2][0] == l[0][0] and l[2][1] > l[0][1])), f"{tag}: 1.70.1: {nome}: os blocos em duas colunas, uma linha e depois a outra ({l})")
            um = [x for x in rs if len(x["linhas"]) == 1]
            for x in um:
                l = x["linhas"][0]
                check(l[0] == x["lista"][0] and l[2] < x["lista"][1] / 2 + 1, f"{tag}: 1.70.1: {nome}: um bloco sozinho fica à esquerda, na meia largura ({x})")
            lin = [r for x in rs for r in x["linhas"]]
            check(lin and all(r[3] == "0px" and r[4] == "0px" for r in lin), f"{tag}: 1.70.1: {nome}: sem linhas entre os blocos ({sorted({(r[3], r[4]) for r in lin})})")

        a.locator(".who-filter .pick", has_text="Todos").click()
        a.locator(".agrupar-seg:not(.ver-seg) button", has_text="De quem").click()
        a.locator(".agrupar .ver-seg button", has_text="Lista").click()
        pg.wait_for_timeout(400)
        grupos_ok("Blocos")
        pg.screenshot(path=str(SHOTS / f"lateral-blocos-{scheme}.png"), full_page=True)
        # em Capas, 1.119.0: os grupos com até três capas lado a lado (o dono, na 1.70.0: "em telas grandes também quebrar em 2
        # colunas"), as capas de cada um numa linha só e todas do mesmo tamanho; a Lista continua com um grupo por linha
        a.locator(".agrupar .ver-seg button", has_text="Capas").click()
        pg.wait_for_timeout(400)
        capas = a.evaluate("""(el) => [...el.renderRoot.querySelectorAll('.shelf-grps > .shelf-grp')].map((g) => {
          const c = [...g.querySelectorAll('.shelf > *')].map((x) => x.getBoundingClientRect()), r = g.getBoundingClientRect();
          return { n: c.length, alto: Math.round(r.top), largura: Math.round(r.width), linhas: new Set(c.map((x) => Math.round(x.top))).size, capas: c.map((x) => Math.round(x.width)) }; })""")
        lado = [x for x in capas if sum(1 for y in capas if y["alto"] == x["alto"]) > 1]
        larguras = [w for x in capas for w in x["capas"]]
        check(len(capas) >= 2 and len(lado) >= 2 and all(x["n"] <= 3 and x["linhas"] == 1 for x in lado) and max(larguras) - min(larguras) <= 1 and max(larguras) <= 165,
              f"{tag}: 1.119.0: em Capas, os grupos pequenos lado a lado, as capas todas iguais ({capas})")
        # o Buscar também
        a.locator('.side-link:has-text("Folhas")').click()
        pg.wait_for_timeout(500)
        a.locator(".who-filter .pick", has_text="Todos").click()
        a.locator(".agrupar-seg button", has_text="De quem").click()
        pg.wait_for_timeout(400)
        grupos_ok("Folhas")
        pg.screenshot(path=str(SHOTS / f"lateral-buscar-{scheme}.png"), full_page=True)
        a.locator('.side-link:has-text("Blocos")').click()
        pg.wait_for_timeout(500)
        a.locator('.side-link:has-text("Mais")').click()
        pg.wait_for_timeout(500)
        check(a.evaluate("(el) => el._view().name") == "more" and a.evaluate(CUR) == ["Mais"], f"{tag}: Mais marcado")
        a.evaluate("(el) => el._go('/config/aparencia')")
        pg.wait_for_timeout(500)
        check(a.evaluate(CUR) == ["Mais"], f"{tag}: nas Configurações, Mais marcado")

        # 1.108.4 (o dono: «na verdade em todos os apps o botão de adicionar lá do topo não pode ficar sendo renomeado, deve
        # sempre se chamar Adicionar»): em toda tela com o botão do alto, o texto é só Adicionar; o nome começa por ele
        nomes = {}
        for path in ("/", "/blocos", "/bloco/ideias00001", "/buscar", "/categorias", "/mais", "/graficos", "/relatorio", "/sobre", "/config/aparencia"):
            a.evaluate(f"(el) => el._go({path!r})")
            pg.wait_for_timeout(400)
            bt = a.locator(".add-top")
            if bt.count() == 1: nomes[path] = [bt.inner_text().strip(), bt.get_attribute("aria-label")]
        check(len(nomes) >= 8 and all(n[0] == "Adicionar" and n[1].startswith("Adicionar") for n in nomes.values()) and nomes.get("/blocos", [0, 0])[1] == "Adicionar: novo bloco",
              f"{tag}: o botão do alto sempre Adicionar, em toda tela ({nomes})")
        a.evaluate("(el) => el._go('/config/aparencia')")
        pg.wait_for_timeout(400)
        # ---- Adicionar: a janela no meio do resto da tela
        a.locator(".add-top").click()
        pg.wait_for_timeout(600)
        sh = a.evaluate(BOX, ".sheet")
        check(sh[0] > 272 and sh[3] < H - 20 and sh[1] > 20, f"{tag}: a janela no meio, fora da lateral ({sh})")
        pg.screenshot(path=str(SHOTS / f"lateral-janela-{scheme}.png"))
        pg.mouse.click(120, H - 120)  # fora da janela: fecha
        pg.wait_for_timeout(400)

        # ---- escrevendo: a barra de escrever continua, na largura do resto
        a.locator('.side-link:has-text("Agora")').click()
        pg.wait_for_timeout(500)
        a.locator(".side-list").first.click()
        pg.wait_for_timeout(600)
        ink = a.locator(".pad .ink-view, .pad .ink.blank").first
        if ink.count():
            ink.click()
            pg.wait_for_timeout(500)
            if a.evaluate("(el) => el._editing != null"):
                wb = a.evaluate(BOX, "nav.write")
                check(a.evaluate(SEEN, "nav.write") and wb[0] == 272 and wb[2] == w - 272, f"{tag}: a barra de escrever, no resto da tela ({wb})")
                pg.screenshot(path=str(SHOTS / f"lateral-escrever-{scheme}.png"))
        check(not errs, f"{tag}: sem erros {errs}")
        ctx.close()
    b.close()

print(f"\n{n_ok} ok, {len(failed)} falharam")
if failed:
    sys.exit(1)
