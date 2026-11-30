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
CUR = "(el) => [...el.renderRoot.querySelectorAll('.side [aria-current=\"page\"]')].map((x) => x.textContent.replace(/\\s+/g, ' ').trim())"

with sync_playwright() as p:
    b = p.chromium.launch()
    for scheme, w in (("light", 1280), ("dark", 1280), ("light", 1660), ("light", 999)):
        tag = f"{scheme} {w}px"
        H = 860
        ctx = b.new_context(viewport={"width": w, "height": H}, color_scheme=scheme)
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
            a.locator(".dh-brand .full-btn").click()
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
        links = [x.strip() for x in a.locator(".side-link").all_inner_texts()]
        # 1.60.0: o Relatório também, antes do Mais
        check(links == ["Agora", "Buscar", "Blocos", "Relatório", "Mais"], f"{tag}: Agora, Buscar, Blocos, Relatório e Mais ({links})")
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
        check(add[0] > 900 and add[3] - add[1] == 44, f"{tag}: o Adicionar no alto, à direita ({add})")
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
        # 1.70.0 (o dono: "no memoria em telas grandes também quebrar em 2 colunas"; o PADROES.md, «Tela grande»): os grupos
        # em duas colunas, na ordem de sempre; os dois de uma linha com a altura do maior; um fechado só com o título
        GRPS = "(el) => [...el.renderRoot.querySelectorAll('.grupos > .shelf-grp')].map((g) => { const r = g.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height), g.querySelector('.grp-h b').textContent]; })"
        check(a.evaluate("(el) => el._shelfComo()") == "cat", f"{tag}: agrupado por Categoria, de início")
        g = a.evaluate(GRPS)
        nomes = a.evaluate("(el) => el._shelfGroups(el._blocks().filter((b) => el._ofWho(b, el._shelfWho())), el._shelfComo()).map((x) => x.nome)")
        check(len(g) >= 2 and g[0][1] == g[1][1] and g[1][0] > g[0][0] + g[0][2] and abs(g[0][2] - g[1][2]) <= 1 and g[0][3] == g[1][3], f"{tag}: 1.70.0: Blocos: os grupos em duas colunas, lado a lado, da mesma altura ({g})")
        check([x[4] for x in g] == nomes, f"{tag}: 1.70.0: na ordem de sempre ({[x[4] for x in g]})")
        a.locator(".grupos > .shelf-grp .grp-h").first.click()
        pg.wait_for_timeout(300)
        g2 = a.evaluate(GRPS)
        check(g2[0][3] < g[0][3] and g2[1][3] == g[1][3], f"{tag}: 1.70.0: um grupo fechado fica só com o título ({g2})")
        a.locator(".grupos > .shelf-grp .grp-h").first.click()
        pg.wait_for_timeout(300)
        pg.screenshot(path=str(SHOTS / f"lateral-blocos-{scheme}.png"), full_page=True)
        # o Buscar também
        a.locator('.side-link:has-text("Buscar")').click()
        pg.wait_for_timeout(500)
        if a.locator(".grupos > .shelf-grp").count() >= 2:
            g = a.evaluate(GRPS)
            check(g[0][1] == g[1][1] and g[1][0] > g[0][0] + g[0][2], f"{tag}: 1.70.0: Buscar: os grupos em duas colunas ({g})")
        a.locator('.side-link:has-text("Blocos")').click()
        pg.wait_for_timeout(500)
        a.locator('.side-link:has-text("Mais")').click()
        pg.wait_for_timeout(500)
        check(a.evaluate("(el) => el._view().name") == "more" and a.evaluate(CUR) == ["Mais"], f"{tag}: Mais marcado")
        a.evaluate("(el) => el._go('/config/aparencia')")
        pg.wait_for_timeout(500)
        check(a.evaluate(CUR) == ["Mais"], f"{tag}: nas Configurações, Mais marcado")

        # ---- Adicionar: a janela no meio do resto da tela
        a.locator(".add-top").click()
        pg.wait_for_timeout(600)
        sh = a.evaluate(BOX, ".sheet")
        check(sh[0] > 272 and sh[3] < H - 20 and sh[1] > 20, f"{tag}: a janela no meio, fora da lateral ({sh})")
        check(not a.evaluate(SEEN, ".sheet .grab"), f"{tag}: sem o puxador")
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
