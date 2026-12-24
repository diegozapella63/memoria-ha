# MemorIA 1.51.0 (o dono: "do mesmo jeito que criamos esse agrupar por… a gente precisa adicionar ele em outros locais"; o
# modelo é o dos Consumíveis do InventarIA): Blocos › Agrupar por Nenhum (como sempre), Categoria, De quem é e Horário, numa
# barra só, do mesmo tamanho; cada grupo com o ícone, o nome e quantos, que fecha pelo título; o título Agrupar por fecha o
# bloco (com o escolhido ao lado); o aparelho lembra. Em blocos e em lista. 390 e 320 px, claro e escuro. 1.70.0: o Procurar
# bloco à vista também com um bloco só, com o Abrir tudo e o Fechar tudo à direita dele.
#
# Usa a prévia (sem servidor): cd frontend && npm run build, depois
#   python3 tests/agrupar_check.py [pasta das capturas]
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


def texts(loc):
    return [" ".join(t.split()) for t in loc.all_inner_texts()]


HORAS = ["Manhã", "Tarde", "Noite", "Sem horário"]

# 1.86.1 (o dono: "deixar os botões atendendo a largura da tela, igual nos outros botoões ali"): em cada linha de botões
# dos filtros, os botões do mesmo tamanho e a linha até a borda da grade, sem vão no fim (1.119.0: toda linha, também a
# última: o botão que sobra sozinho ocupa a linha toda)
FILL = """(app) => [...app.shadowRoot.querySelectorAll('.alto-lista .chip-track')].map((t) => {
  const b = t.getBoundingClientRect(), ps = [...t.querySelectorAll('.pick')].map((p) => p.getBoundingClientRect());
  const tops = [...new Set(ps.map((p) => Math.round(p.top)))], linhas = tops.map((y) => ps.filter((p) => Math.round(p.top) === y));
  return linhas.map((l) => ({ vao: Math.round(b.right - Math.max(...l.map((p) => p.right))), largs: [...new Set(l.map((p) => Math.round(p.width)))] })); }).flat()"""


def fill_ok(pg, a, tag):
    rows = pg.evaluate(FILL, a.element_handle())
    check(rows and all(abs(r["vao"]) <= 1 and len(r["largs"]) == 1 for r in rows), f"{tag}: os botões dos filtros até a borda, do mesmo tamanho em cada linha ({rows})")


with sync_playwright() as p:
    b = p.chromium.launch()
    for scheme, w in (("light", 390), ("dark", 320)):
        tag = f"{scheme} {w}px"
        ctx = b.new_context(viewport={"width": w, "height": 844}, device_scale_factor=2, color_scheme=scheme, has_touch=True, is_mobile=True)
        ctx.set_default_timeout(8000)
        pg = ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(PREVIEW)
        a = pg.locator("memoria-app")
        a.locator(".page-title").first.wait_for()
        pg.wait_for_timeout(500)
        a.locator("nav .tab", has_text="Blocos").click()
        pg.wait_for_timeout(500)
        n_blocos = a.locator(".shelf .cover:not(.add)").count()
        # 1.117.0 (o PADROES.md, «O alto das listas»): na primeira vez, no celular, os três começam fechados, com o que vale ao
        # lado, e um toque abre
        topo = [a.locator(s) for s in ("#blocos-filtros", "#blocos-agrupar", "#blocos-ver")]
        check([x.get_attribute("aria-expanded") for x in topo] == ["false"] * 3 and all("·" in x.inner_text() for x in topo) and a.locator(".agrupar-seg").count() == 0, f"{tag}: na primeira vez, Filtros, Agrupar por e Ver como fechados, com o que vale ao lado")
        for x in topo:
            x.click()
            pg.wait_for_timeout(200)
        ops = texts(a.locator(".agrupar-seg:not(.ver-seg) button"))
        # 1.52.0 (PADROES.md): de início, a que mais ajuda (Categoria); o Nenhum por último
        check(ops[0] == "Categoria" and ops[-2] == "Horário" and ops[-1] == "Nenhum", f"{tag}: Categoria (de início)… Horário e Nenhum ({ops})")
        check(a.locator(".agrupar-seg:not(.ver-seg) button.on").inner_text().strip() == "Categoria" and a.locator(".shelf-grp").count() >= 1, f"{tag}: por Categoria de início")
        # o Filtros (De quem e a categoria) fecha como os outros, com o que está valendo ao lado
        filt = a.locator("#blocos-filtros")
        check(filt.get_attribute("aria-expanded") == "true" and a.locator(".alto-lista .who-filter").count() == 1, f"{tag}: Blocos › Filtros aberto, com o De quem")
        fb, gb = filt.bounding_box(), a.locator("#blocos-agrupar").bounding_box()
        check(abs(fb["height"] - gb["height"]) < 1 and pg.evaluate("(e) => getComputedStyle(e).fontSize", filt.element_handle()) == "15px", f"{tag}: Filtros e Agrupar por do mesmo tamanho, 15 px")
        # 1.62.4 (o dono: "se tem muitos ele se perde… o certo é ele descer para uma nova linha"): os botões dos filtros descem
        # de linha, todos dentro da largura, do mesmo tamanho, nada rola para o lado
        fora = pg.evaluate("""(app) => { const r = app.shadowRoot; const out = [];
          for (const row of r.querySelectorAll('.alto-lista .who-filter, .alto-lista .cat-filter')) {
            const b = row.getBoundingClientRect(); if (row.scrollWidth > row.clientWidth + 1) out.push('rola');
            for (const p of row.querySelectorAll('.pick')) { const c = p.getBoundingClientRect(); if (c.left < b.left - 1 || c.right > b.right + 1) out.push(p.textContent.trim()); } }
          return out; }""", a.element_handle())
        check(not fora, f"{tag}: os filtros cabem na largura, sem rolar ({fora})")
        fill_ok(pg, a, tag)
        filt.click()
        pg.wait_for_timeout(200)
        fb, gb = filt.bounding_box(), a.locator("#blocos-agrupar").bounding_box()
        check(a.locator(".who-filter").count() == 0 and "·" in filt.inner_text() and abs(gb["y"] - (fb["y"] + fb["height"])) < 1, f"{tag}: fechado, o que vale ao lado, e o Agrupar por logo embaixo, sem vão ({filt.inner_text()!r})")
        filt.click()
        pg.wait_for_timeout(200)
        boxes = [x.bounding_box() for x in a.locator(".agrupar-seg:not(.ver-seg) button").all()]
        # 1.85.0: até 440 px, quatro escolhas ou mais em duas colunas (duas linhas), todas do mesmo tamanho
        check(len({round(x["y"]) for x in boxes}) == (2 if len(boxes) >= 4 else 1) and max(x["width"] for x in boxes) - min(x["width"] for x in boxes) < 2, f"{tag}: em duas colunas, do mesmo tamanho")
        # Horário
        a.locator(".agrupar-seg:not(.ver-seg) button", has_text="Horário").click()
        pg.wait_for_timeout(300)
        nomes = texts(a.locator(".shelf-grp:not(.seu-dia, .arquivados) .grp-h b"))
        check(nomes and all(n in HORAS for n in nomes) and nomes == sorted(nomes, key=HORAS.index), f"{tag}: Horário: na ordem do dia ({nomes})")
        conta = [int(t.split()[0]) for t in texts(a.locator(".shelf-grp:not(.seu-dia, .arquivados) .grp-n"))]
        capas = [g.locator(".cover").count() for g in a.locator(".shelf-grp:not(.seu-dia, .arquivados)").all()]
        check(conta == capas and sum(capas) >= n_blocos, f"{tag}: quantos no título ({conta}), cada bloco em cada período em que abre")
        check(a.locator(".nova-bloco").count() == 0, f"{tag}: sem o Novo bloco no fim: o + da barra cria")
        pg.screenshot(path=str(SHOTS / f"agrupar-hora-{scheme}-{w}.png"), full_page=True)
        # 1.56.0 (PADROES.md: "o Adicionar do meio sabe onde está"): em Blocos, o + cria um bloco
        fab = a.locator("nav .tab.fab")
        check(fab.get_attribute("aria-label") == "Adicionar: novo bloco" and fab.get_attribute("title") == "Novo bloco", f"{tag}: em Blocos, o + diz Adicionar: novo bloco (1.108.4)")
        fab.click()
        pg.wait_for_timeout(500)
        check(a.locator(".sheet h3").inner_text().strip() == "Novo bloco", f"{tag}: o + abre o Novo bloco")
        pg.go_back()
        pg.wait_for_timeout(500)
        check(a.locator(".sheet").count() == 0, f"{tag}: o Voltar fecha")
        # Categoria: o ícone na cor de cada uma
        a.locator(".agrupar-seg:not(.ver-seg) button", has_text="Categoria").click()
        pg.wait_for_timeout(300)
        check(a.locator('.shelf-grp .grp-h[style*="--c"]').count() >= 1, f"{tag}: Categoria: o ícone na cor da categoria")
        # 1.66.0 (o dono: "deve estar tudo dentro de um card para não ficar solto assim, igual o app resolvia"): cada grupo é um
        # cartão, com a borda e os cantos do .panel; o Abrir tudo e o Fechar tudo ao lado da busca (ou numa linha fina)
        estilo = "(s => [s.borderTopWidth, s.borderTopLeftRadius, s.backgroundColor])(getComputedStyle(el))"
        check(a.locator(".shelf-grp").first.evaluate(f"el => {estilo}") == a.locator(".panel.alto-lista").evaluate(f"el => {estilo}"), f"{tag}: o grupo é um cartão")
        check(a.locator(".dobrar-tudo").count() == 1, f"{tag}: o Abrir tudo e o Fechar tudo em Blocos")
        # um grupo fecha pelo título
        g0 = a.locator(".shelf-grp").first
        g0.locator(".grp-h").click()
        pg.wait_for_timeout(200)
        check(g0.locator(".cover").count() == 0 and g0.locator(".grp-h").get_attribute("aria-expanded") == "false", f"{tag}: o grupo fecha pelo título")
        # em lista
        a.locator(".agrupar .ver-seg button", has_text="Lista").click()
        pg.wait_for_timeout(300)
        check(a.locator(".shelf-grp .shelf-list .block-row").count() >= 1 and a.locator(".nova-bloco").count() == 0, f"{tag}: em lista, os grupos com as linhas, sem o Novo bloco")
        # 1.70.1: as duas colunas dos blocos de um grupo são só do computador; no celular, uma coluna, com as linhas
        check(a.locator(".shelf-grp .shelf-list").first.evaluate("(e) => getComputedStyle(e).display") != "grid", f"{tag}: 1.70.1: no celular, os blocos de um grupo numa coluna só")
        check(not pg.evaluate("() => document.documentElement.scrollWidth > innerWidth"), f"{tag}: nada passa da largura")
        pg.screenshot(path=str(SHOTS / f"agrupar-lista-{scheme}-{w}.png"), full_page=True)
        # o bloco fecha pelo título, com o escolhido ao lado; o aparelho lembra
        # 1.85.0: o Agrupar por e o Ver como, duas linhas que fecham cada uma
        a.locator("#blocos-agrupar").click()
        a.locator("#blocos-ver").click()
        pg.wait_for_timeout(200)
        vals = texts(a.locator(".agrupar-val"))
        check(a.locator(".agrupar-seg").count() == 0 and vals == ["· Categoria", "· Lista"], f"{tag}: fechados, cada um com o escolhido ao lado ({vals})")
        pg.reload()
        a.locator(".page-title").first.wait_for()
        pg.wait_for_timeout(500)
        a.locator("nav .tab", has_text="Blocos").click()
        pg.wait_for_timeout(400)
        check(a.locator(".agrupar.fechado").count() == 2 and a.locator(".shelf-grp").count() >= 1 and a.locator(".shelf-grp.shut:not(.arquivados)").count() == 1, f"{tag}: o aparelho lembra a escolha, os dois fechados e o grupo fechado")
        a.locator("#blocos-agrupar").click()
        a.locator("#blocos-ver").click()
        a.locator(".agrupar-seg:not(.ver-seg) button", has_text="Nenhum").click()
        a.locator(".agrupar .ver-seg button", has_text="Capas").click()
        pg.wait_for_timeout(300)
        # 1.103.0 (o dono: "Abrir e fechar tudo deve sempre aparecer, mesmo quando marcado nenhum"): o Nenhum é um grupo só,
        # Blocos, com todos os blocos, e o Abrir tudo à vista
        g = a.locator(".shelf-grp:not(.seu-dia, .arquivados)")
        check(g.count() == 1 and "Blocos" in g.locator(".grp-h b").inner_text() and a.locator(".shelf-grp .cover:not(.add)").count() == n_blocos, f"{tag}: de volta ao Nenhum, num cartão só")
        check(a.locator(".busca-linha > .dobrar-tudo:not([hidden])").count() == 1, f"{tag}: o Abrir tudo também com o Nenhum")
        # 1.70.0 (o dono: "na parte de blocos colocar a busca rapida, ao lado esquerdo do abrir e fechar, igual nos outros
        # apps"): o Procurar bloco à vista também com um bloco só, com o Abrir tudo e o Fechar tudo à direita dele
        a.evaluate("(el) => { el._data = { ...el._data, blocks: el._data.blocks.filter((b) => b.id === 'ideias00001') }; el.requestUpdate(); }")
        pg.wait_for_timeout(400)
        a.locator(".agrupar-seg:not(.ver-seg) button", has_text="Horário").click()
        pg.wait_for_timeout(400)
        campo, dob = a.locator(".busca-linha #busca-blocos"), a.locator(".busca-linha > .dobrar-tudo")
        check(a.evaluate("(el) => el._allBlocks().length") == 1 and campo.is_visible(), f"{tag}: 1.70.0: com um bloco só, o Procurar bloco à vista")
        cb, db = campo.bounding_box(), dob.bounding_box() if dob.is_visible() else None
        check(db is not None and db["x"] >= cb["x"] + cb["width"] and abs((db["y"] + db["height"] / 2) - (cb["y"] + cb["height"] / 2)) < 2 and db["x"] + db["width"] <= w,
              f"{tag}: 1.70.0: o Abrir tudo e o Fechar tudo à direita da busca, na mesma linha ({cb}, {db})")
        check(a.locator(".page > .dobrar-linha").count() == 0, f"{tag}: 1.70.0: sem a linha fina sozinha")
        campo.fill("zzz")
        pg.wait_for_timeout(300)
        check(a.locator(".busca-nada p").inner_text().strip() == "Nada com esse nome. Tente outra palavra." and a.locator(".busca-nada button").inner_text().strip() == "Limpar", f"{tag}: 1.70.0: a busca diz quando nada casa, com o Limpar")
        a.locator(".busca-linha .busca-x").click()
        pg.wait_for_timeout(300)
        check(a.locator(".shelf .cover:not(.add)").count() == 1 and not pg.evaluate("() => document.documentElement.scrollWidth > innerWidth"), f"{tag}: 1.70.0: o X limpa, nada passa da largura")
        check(not errs, f"{tag}: sem erros na tela ({errs[:2]})")
        ctx.close()
    # 1.86.1: no computador, o cartão largo: os botões crescem até a borda (antes, o auto-fill deixava colunas vazias no fim)
    for w in (1280, 1600):
        ctx = b.new_context(viewport={"width": w, "height": 900}, color_scheme="light")
        pg = ctx.new_page()
        pg.goto(PREVIEW)
        a = pg.locator("memoria-app")
        a.locator(".page-title").first.wait_for()
        a.locator('.side-link:has-text("Blocos")').click()
        pg.wait_for_timeout(500)
        if a.locator("#blocos-filtros").get_attribute("aria-expanded") != "true":
            a.locator("#blocos-filtros").click()
            pg.wait_for_timeout(200)
        fill_ok(pg, a, f"computador {w}px")
        ctx.close()
    b.close()

print(f"{n_ok} checks passed" + (f", FAILED: {failed}" if failed else ""))
sys.exit(1 if failed else 0)
