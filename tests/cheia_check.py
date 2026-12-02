# MemorIA 1.30.0: Tela cheia (telas largas, o computador ou a TV): o botão ao lado do Conversar e do Falar, no bloco e no
# Agora. Ligada, somem a linha dos botões e a de quando o bloco abre sozinho, a folha cresce e a barra de baixo fica
# escondida (uma faixa fina à vista), aparecendo com o mouse nela, com Sair da tela cheia. Esc também sai. Abaixo de
# 1100 px, nada de Tela cheia. 1660 px (claro e escuro), 1100 e 1099 px. 1.70.0: o botão com o nome ao lado do ícone, sem o
# botão dos ajustes ao lado do nome do bloco e, na Tela cheia, sem o ⋯ da folha. 1.74.2: o botão só no Agora (o bloco
# sem ele e sem a linha do Abre sozinho); ligada ali, o bloco também abre na Tela cheia.
#
# Usa a prévia (sem servidor): cd frontend && npm run build, depois
#   python3 tests/cheia_check.py [pasta das capturas]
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
NAV = "(el) => { const r = el.renderRoot.querySelector('nav').getBoundingClientRect(); return [Math.round(r.top), Math.round(r.bottom)]; }"
LEAF = "(el) => Math.round(el.renderRoot.querySelector('.pad .leaf').getBoundingClientRect().height)"

with sync_playwright() as p:
    b = p.chromium.launch()
    for scheme, w in (("light", 1660), ("dark", 1660), ("light", 1100), ("light", 1099)):
        tag = f"{scheme} {w}px"
        H = 950
        ctx = b.new_context(viewport={"width": w, "height": H}, color_scheme=scheme)
        ctx.set_default_timeout(8000)
        pg = ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(PREVIEW)
        a = pg.locator("memoria-app")
        a.locator(".page-title").first.wait_for()
        pg.wait_for_timeout(500)
        a.evaluate("(el) => el._go('/bloco/ideias00001')")
        pg.wait_for_timeout(700)
        # 1.74.2 (o dono: "o botão de tela cheia do memoria só deve aparecer na aba agora e não dentro da aba dos blocos"):
        # na tela do bloco, a linha do MemorIA (.dh-brand) só com o Conversar e o Falar (e o Adicionar)
        check(a.locator(".dh-brand .full-btn").count() == 0, f"{tag}: 1.74.2: no bloco, sem a Tela cheia")
        AGORA = "(el) => el._go('/', true)"
        if w < 1100:
            a.evaluate(AGORA)
            pg.wait_for_timeout(500)
            check(a.locator(".full-btn").count() == 0, f"{tag}: abaixo de 1100 px, sem Tela cheia também no Agora")
            check(not errs, f"{tag}: sem erros {errs}")
            ctx.close()
            continue

        row = [x.get_attribute("aria-label") for x in a.locator(".dh-brand button").all() if x.is_visible()]
        check(row[:2] == ["Conversar com a IA", "Falar: adicionar folha falando"] and "Tela cheia" not in row, f"{tag}: no bloco, o Conversar e o Falar, sem a Tela cheia ({row})")
        # 1.70.0 (o dono: "no memoria tira esse botão"): ao lado do nome, só o Voltar (sem o botão dos ajustes)
        tit = [x.get_attribute("aria-label") for x in a.locator(".dh-title-row button").all()]
        check(tit == ["Voltar"], f"{tag}: 1.70.0: sem o botão dos ajustes ao lado do nome ({tit})")
        check(a.locator('.leaf-top [aria-label="Opções da folha"]').count() >= 1, f"{tag}: fora da Tela cheia, o ⋯ da folha")
        before = a.evaluate(LEAF)
        # ---- o botão fica no Agora, ao lado do Conversar e do Falar
        a.evaluate(AGORA)
        pg.wait_for_timeout(600)
        btn = a.locator(".brand-head .full-btn")
        row = [x.get_attribute("aria-label") for x in a.locator(".brand-head .head-row button").all() if x.is_visible()]
        check(btn.count() == 1 and row[:3] == ["Conversar com a IA", "Falar: adicionar folha falando", "Tela cheia"], f"{tag}: no Agora, a Tela cheia ao lado do Conversar e do Falar ({row})")
        # 1.70.0 (o dono: "no modo tela grande pode colocar o label ali de tela cheia"): o nome ao lado do ícone, como o
        # Conversar e o Falar (o .mic-top com o .top-lbl), da mesma altura
        lbl = btn.locator(".top-lbl")
        check(lbl.count() == 1 and lbl.is_visible() and lbl.inner_text().strip() == "Tela cheia" and btn.locator("svg").count() == 1, f"{tag}: 1.70.0: Tela cheia com o nome ao lado do ícone")
        alt = [round(x.bounding_box()["height"]) for x in a.locator(".brand-head .head-row .mic-top").all() if x.is_visible()]
        check(len(alt) >= 2 and len(set(alt)) == 1, f"{tag}: 1.70.0: do mesmo tamanho do Conversar e do Falar ({alt})")
        btn.click()
        pg.wait_for_timeout(400)
        # ligada no Agora, o bloco também abre na Tela cheia
        a.evaluate("(el) => el._go('/bloco/ideias00001')")
        pg.wait_for_timeout(500)
        check(a.evaluate("(el) => el.hasAttribute('full')"), f"{tag}: ligada")
        check(not a.evaluate(SEEN, ".dh-brand") and not a.evaluate(SEEN, ".dh-title-row .icon-btn") and not a.evaluate(SEEN, ".when-line"), f"{tag}: somem os botões do alto e o Abre sozinho")
        # 1.70.0 (o dono: "no modo tela cheia do memoria, não deve habilitar os ... para alterar a folha"): só leitura, sem o ⋯
        check(a.locator('.leaf-top [aria-label="Opções da folha"]').count() == 0, f"{tag}: 1.70.0: na Tela cheia, sem o ⋯ da folha")
        check(a.evaluate(SEEN, ".dh-text h1"), f"{tag}: o nome do bloco fica")
        after = a.evaluate(LEAF)
        check(after > before + 20, f"{tag}: a folha cresce (1.42.0 e 1.74.2: o alto ficou mais baixo, a folha já começa maior) ({before} → {after})")
        span = a.evaluate("(el) => { const r = el.renderRoot.querySelector('.pad').getBoundingClientRect(); return [Math.round(r.left), Math.round(r.right)]; }")
        check(span[0] <= 60 and span[1] >= w - 60, f"{tag}: o caderno na largura toda, pouca borda dos lados ({span} de {w})")
        nav = a.evaluate(NAV)
        check(nav[0] >= H - 10, f"{tag}: a barra de baixo escondida, só uma faixa fina ({nav})")
        # 1.74.2 (o dono: "ao entrar na tela cheia, ter botão lá no topo direito de sair da tela cheia, igual o correria")
        sair = a.locator(".full-sair")
        sb = sair.bounding_box() if sair.count() == 1 else None
        check(sb is not None and sb["y"] <= 20 and sb["x"] + sb["width"] >= w - 24 and round(sb["height"]) == 44 and sair.inner_text().strip() == "Sair da tela cheia", f"{tag}: 1.74.2: o Sair da tela cheia no alto à direita ({sb})")
        # o fim do texto do nome (o h1 ocupa a linha toda) e o alto do caderno
        fim = a.evaluate("(el) => { const r = document.createRange(); r.selectNodeContents(el.renderRoot.querySelector('.dh-text h1')); return Math.round(r.getBoundingClientRect().right); }")
        topo = a.evaluate("(el) => Math.round(el.renderRoot.querySelector('.pad').getBoundingClientRect().top)")
        check(sb is not None and fim < sb["x"] and sb["y"] + sb["height"] <= topo + 1, f"{tag}: 1.74.2: sem cobrir o nome do bloco nem o caderno ({fim}, {topo}, {sb})")
        pg.screenshot(path=str(SHOTS / f"cheia-{scheme}-{w}.png"))
        # o mouse na faixa: a barra aparece, com Sair da tela cheia
        pg.mouse.move(w / 2, H - 3)
        pg.wait_for_timeout(400)
        nav = a.evaluate(NAV)
        check(nav[0] <= H - 60 and nav[1] <= H + 1, f"{tag}: com o mouse embaixo, a barra aparece ({nav})")
        ex = a.locator("nav .full-exit")
        check(ex.count() == 1 and ex.inner_text().strip() == "Sair da tela cheia" and ex.locator("svg").count() == 1, f"{tag}: com Sair da tela cheia")
        tabs = a.locator("nav .tabs").bounding_box()
        eb = ex.bounding_box()
        check(eb["x"] >= tabs["x"] + tabs["width"] and eb["x"] + eb["width"] <= w, f"{tag}: o Sair ao lado das abas, sem passar por cima")
        pg.screenshot(path=str(SHOTS / f"cheia-{scheme}-{w}-barra.png"))
        pg.mouse.move(w / 2, H / 2)
        pg.wait_for_timeout(400)
        check(a.evaluate(NAV)[0] >= H - 10, f"{tag}: o mouse sai, a barra se esconde")
        # a tela cheia não rola: nada além do caderno, mesmo com uma folha comprida
        a.evaluate("(el) => { const p = el._pagesOf('ideias00001')[1]; el._putPage({ ...p, text: Array.from({ length: 90 }, (_, i) => 'Linha ' + (i + 1)).join('\\n') }); el.requestUpdate(); }")
        pg.wait_for_timeout(500)
        tail = a.evaluate("(el) => { const m = el.renderRoot.querySelector('main'); return [m.scrollHeight, m.clientHeight]; }")
        check(tail[0] <= tail[1] + 2, f"{tag}: a tela cheia não rola, mesmo com uma folha comprida ({tail})")
        pg.screenshot(path=str(SHOTS / f"cheia-{scheme}-{w}-comprida.png"))
        # 1.30.2: só leitura: o clique no texto (nas duas páginas, numa folha sem links também) não entra na escrita
        a.evaluate("(el) => { const p = el._pagesOf('ideias00001')[1]; el._putPage({ ...p, text: 'Texto simples\\nsem links' }); el.requestUpdate(); }")
        pg.wait_for_timeout(400)
        for side in ("left", "right"):
            a.locator(f".pad .leaf.{side}").click(position={"x": 260, "y": 90})
            pg.wait_for_timeout(300)
            st = a.evaluate("(el) => [el._editing, el.renderRoot.activeElement && el.renderRoot.activeElement.tagName, el.renderRoot.querySelectorAll('nav.write').length]")
            check(st == [None, None, 0] or (st[0] is None and st[1] != "TEXTAREA" and st[2] == 0), f"{tag}: o clique na página da {'esquerda' if side == 'left' else 'direita'} não entra na escrita ({st})")
        check(a.locator(".pad .leaf-top .tool").count() == 0, f"{tag}: sem a Caixa de marcar no alto da folha")
        pg.keyboard.type("x")
        pg.wait_for_timeout(200)
        check(a.evaluate("(el) => el._pagesOf('ideias00001')[1].text") == "Texto simples\nsem links", f"{tag}: e digitar não muda a folha")
        # o caderno ainda vira as folhas
        a.locator(".pad .edge.prev").click()
        pg.wait_for_timeout(400)
        check(a.evaluate("(el) => el._pagesOf('ideias00001').findIndex((p) => p.id === el._pad.page)") == 0 and a.evaluate("(el) => el._editing") is None, f"{tag}: as setas das bordas viram a folha, sem escrever")
        # 1.31.0: as setas do teclado viram as folhas, em roda: depois da última, a primeira; antes da primeira, a última
        IDX = "(el) => el._pagesOf('ideias00001').findIndex((p) => p.id === el._pad.page)"
        n = a.evaluate("(el) => el._pagesOf('ideias00001').length")
        seen = [a.evaluate(IDX)]
        for _ in range(n):
            pg.keyboard.press("ArrowRight")
            pg.wait_for_timeout(250)
            seen.append(a.evaluate(IDX))
        check(n > 1 and seen == list(range(n)) + [0], f"{tag}: → passa as folhas e, depois da última, volta à primeira ({seen})")
        pg.keyboard.press("ArrowLeft")
        pg.wait_for_timeout(250)
        check(a.evaluate(IDX) == n - 1, f"{tag}: ← na primeira vai à última")
        check(a.locator(".pad .edge.next.new").count() == 0 and a.locator(".pad .edge.next").get_attribute("aria-label") == "Primeira folha", f"{tag}: na última, a borda leva à primeira (sem folha nova)")
        a.locator(".pad .edge.next").click()
        pg.wait_for_timeout(300)
        check(a.evaluate(IDX) == 0 and a.evaluate("(el) => el._editing") is None, f"{tag}: a borda também volta à primeira, sem escrever")
        check(a.locator(".pad .edge.prev").get_attribute("aria-label") == "Última folha", f"{tag}: na primeira, a borda da esquerda leva à última")
        check(a.locator('.leaf-top [aria-label="Opções da folha"]').count() == 0, f"{tag}: 1.70.0: virando as folhas, nenhuma tem o ⋯")
        pg.mouse.move(w / 2, H / 2)
        # o Agora também
        a.locator("nav .tab", has_text="Agora").evaluate("(e) => e.click()")
        pg.wait_for_timeout(600)
        if a.locator(".pad").count():
            check(a.evaluate("(el) => el.hasAttribute('full')") and not a.evaluate(SEEN, ".brand-head .head-row"), f"{tag}: no Agora também (sem a linha do MemorIA, Conversar e Falar)")
            pg.screenshot(path=str(SHOTS / f"cheia-{scheme}-{w}-agora.png"))
        # 1.30.1: na tela cheia, o Agora é da casa: os blocos de todos, não só os de quem está usando
        a.evaluate("(el) => { el._data = { ...el._data, blocks: el._data.blocks.map((b) => b.id === 'treino00001' ? { ...b, owner: 'Beto', periods: [], times: ['00:00'] } : b.owner === 'Beto' ? b : { ...b, periods: [], times: [] }), pages: el._data.pages.map((p) => ({ ...p, times: [] })) }; el._fullAgora(); el.requestUpdate(); }")
        pg.wait_for_timeout(500)
        mine = a.evaluate("(el) => el._me()")
        names = a.evaluate("(el) => el._schedule().map((e) => el._block(e.block).name)")
        check(mine == "Ana" and "Treino" in names and a.evaluate("(el) => el._pad && el._block(el._pad.block).name") == "Treino", f"{tag}: na tela cheia, o Agora de Ana mostra o bloco de Beto ({names})")
        pg.screenshot(path=str(SHOTS / f"cheia-{scheme}-{w}-todos.png"))
        # Esc sai
        pg.keyboard.press("Escape")
        pg.wait_for_timeout(400)
        check(not a.evaluate("(el) => el.hasAttribute('full')") and a.evaluate(NAV)[1] <= H + 1 and a.evaluate(NAV)[0] < H - 40, f"{tag}: Esc sai da tela cheia, a barra de volta")
        check(a.locator("nav .full-exit").count() == 0, f"{tag}: e o Sair some")
        names = a.evaluate("(el) => el._schedule().map((e) => el._block(e.block).name)")
        check("Treino" not in names and a.evaluate("(el) => el._pad") is None, f"{tag}: fora da tela cheia, o Agora volta a ser de Ana ({names})")
        # no Agora sem nada agora, o mesmo botão liga e desliga
        hb = a.locator(".brand-head .full-btn")
        check(hb.count() == 1 and hb.get_attribute("aria-label") == "Tela cheia", f"{tag}: o Agora vazio também tem Tela cheia")
        hb.click()
        pg.wait_for_timeout(400)
        check(a.evaluate("(el) => el._full") and a.evaluate("(el) => el._pad && el._block(el._pad.block).name") == "Treino", f"{tag}: ligada pelo Agora, o bloco de Beto")
        # 1.31.1: nada agora para ninguém (só os próximos horários): a tela cheia também esconde o alto e a barra
        a.evaluate("(el) => { el._data = { ...el._data, blocks: el._data.blocks.map((b) => ({ ...b, periods: [], times: [] })), pages: el._data.pages.map((p) => ({ ...p, times: [] })) }; el._fullAgora(); el.requestUpdate(); }")
        pg.mouse.move(w / 2, H / 2)
        pg.wait_for_timeout(500)
        check(a.evaluate("(el) => !el._pad") and a.evaluate(SEEN, ".now-empty"), f"{tag}: nada agora")
        check(a.evaluate("(el) => el.hasAttribute('full')") and not a.evaluate(SEEN, ".brand-head .head-row"), f"{tag}: nada agora: sem a linha do MemorIA, Conversar e Falar")
        check(a.evaluate(NAV)[0] >= H - 10, f"{tag}: nada agora: a barra de baixo escondida")
        pg.screenshot(path=str(SHOTS / f"cheia-{scheme}-{w}-nada.png"))
        pg.keyboard.press("Escape")
        pg.wait_for_timeout(400)
        # pelo Sair da tela cheia também
        a.locator(".brand-head .full-btn").click() if a.locator(".brand-head .full-btn").count() else btn.click()
        pg.wait_for_timeout(300)
        pg.mouse.move(w / 2, H - 3)
        pg.wait_for_timeout(400)
        a.locator("nav .full-exit").click()
        pg.wait_for_timeout(400)
        check(not a.evaluate("(el) => el.hasAttribute('full')"), f"{tag}: Sair da tela cheia sai")
        check(a.locator(".full-sair").count() == 0, f"{tag}: 1.74.2: fora da Tela cheia, sem o Sair do alto")
        # 1.74.2: o do alto à direita também sai
        a.locator(".brand-head .full-btn").click()
        pg.wait_for_timeout(300)
        a.locator(".full-sair").click()
        pg.wait_for_timeout(300)
        check(not a.evaluate("(el) => el.hasAttribute('full')") and a.locator(".full-sair").count() == 0, f"{tag}: 1.74.2: o Sair do alto sai")
        check(not errs, f"{tag}: sem erros {errs}")
        ctx.close()
    b.close()

print(f"{n_ok} checks passed" if not failed else f"{len(failed)} FAILED of {n_ok + len(failed)}")
print(f"screenshots in {SHOTS}")
sys.exit(1 if failed else 0)
