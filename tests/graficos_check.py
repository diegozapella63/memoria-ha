# MemorIA 1.104.0 (o dono: «gráficos que realmente importam, que tragam coisas boas ou ruins»): Mais › Gráficos. Os 3
# números do alto (o ruim em vermelho), os gráficos na ordem (Blocos parados primeiro, Hábito de escrita com o calendário,
# Checklists abertos há muito tempo, Ritmo de escrita, Quem escreve; 1.108.2, o dono: "pode tirar essa info dos relatórios e
# gráficos": sem o Abrem sozinhos, sem escrita), Abrir e Arquivar num bloco parado (com Desfazer), um item velho que abre a
# folha, o diário parado em vermelho e o Quem escreve juntando dados. 390 e 320 px, claro e escuro, e 1280 px (1.108.2, o
# dono: "e essas bordas fora do padrão no memoria?", "no resolvia tá lindo": os cartões de uma linha com a altura do maior).
# 1.119.0: o Filtros igual ao de Folhas (o cartão, o título e os botões com as mesmas medidas; fechado no celular, com o que
# vale ao lado do nome), nenhuma palavra do Resumo partida em 320 px, a linha dos números sem vão e as telas sem folha.
#
# Usa a prévia (sem servidor), com blocos velhos inventados postos pela página: cd frontend && npm run build, depois
#   python3 tests/graficos_check.py [pasta das capturas]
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


# blocos inventados: um parado há 120 dias (com um item aberto desde então) e um que abre de manhã e ninguém escreve
VELHOS = """(el) => {
  const d = el.api.data, now = Date.now(), day = 86400000;
  d.blocks.push({ id: "receitas001", name: "Receitas antigas", color: "rosa", paper: "pautado", periods: [], times: [], order: 9, created: now - 200 * day, updated: now - 120 * day });
  d.blocks.push({ id: "alonga00001", name: "Alongamento", color: "verde", paper: "pautado", periods: ["manha"], times: [], order: 10, created: now - 60 * day, updated: now - 60 * day });
  d.pages.push({ id: "pgrecei0001", block: "receitas001", text: "Bolo de fubá\\n☐ Comprar fubá", times: [], created: now - 150 * day, updated: now - 120 * day });
  d.pages.push({ id: "pgalong0001", block: "alonga00001", text: "Pescoço e ombros", times: [], created: now - 60 * day, updated: now - 60 * day });
  el._applyReset(structuredClone(d));
}"""
Q = "(el, s) => [...el.renderRoot.querySelectorAll(s)].map((x) => x.textContent.replace(/\\s+/g, ' ').trim())"
IDS = "(el) => [...el.renderRoot.querySelectorAll('.graf-grid > .panel')].map((p) => p.id)"
# as linhas da grade: [[id, altura], ...] dos cartões com o mesmo alto
LINHAS = """(el) => { const l = {}; for (const p of el.renderRoot.querySelectorAll('.graf-grid > .panel')) { const r = p.getBoundingClientRect();
  (l[Math.round(r.top)] ||= []).push([p.id, Math.round(r.height), Math.round(r.width)]); } return Object.values(l); }"""
BLOCO = "(el, id) => { const b = el._data.blocks.find((x) => x.id === id); return b ? { archived: !!b.archived, periods: b.periods || [], times: b.times || [] } : null; }"
TOAST = "(el) => { const t = el.renderRoot.querySelector('.toast'); return t ? t.textContent.replace(/\\s+/g, ' ').trim() : ''; }"
OVER = "(el) => { const p = el.renderRoot.querySelector('.graf-page'); return [document.documentElement.scrollWidth - innerWidth, p.scrollWidth - p.clientWidth]; }"
CUT = "(el) => [...el.renderRoot.querySelectorAll('.graf-acoes .btn')].filter((b) => b.scrollWidth > b.clientWidth + 1).map((b) => b.textContent.trim())"


# 1.119.0: as medidas do cartão do Filtros (o de Folhas e o dos Gráficos têm de dar o mesmo)
CAIXA = """(el) => { const p = el.renderRoot.querySelector('.panel.alto-lista'); if (!p) return null;
  const m = (s, ks) => { const e = s ? p.querySelector(s) : p; if (!e) return null; const c = getComputedStyle(e); return ks.map((k) => c[k]).concat(s ? Math.round(e.getBoundingClientRect().height) : []); };
  const letra = ['fontSize', 'fontWeight', 'color'], bot = [...letra, 'borderTopWidth', 'borderRadius', 'backgroundColor', 'padding'];
  return { painel: m('', ['padding', 'borderRadius', 'marginBottom', 'backgroundColor', 'borderTopWidth', 'width']), cabeca: m('.filters-label', letra), dentro: [getComputedStyle(p.querySelector('.filtros')).margin],
    titulo: m('.filtros .field > .flabel', letra), pessoa: m('.who-filter .pick:not(.on)', bot), ligado: m('.who-filter .pick.on', bot), arquivados: m('.search-opts .pick', bot) }; }"""
# as linhas de um grupo de botões ou de números: [quantos, a distância do último até a borda], de cada linha
LINHA_CHEIA = """(el, [grupo, item]) => { const g = el.renderRoot.querySelector(grupo), r = g.getBoundingClientRect(), l = {};
  for (const x of g.querySelectorAll(item)) { const b = x.getBoundingClientRect(); (l[Math.round(b.top)] ||= []).push(b.right); }
  return Object.values(l).map((d) => [d.length, Math.round(r.right - Math.max(...d))]); }"""
# as palavras que ficaram em duas linhas (partidas no meio)
PARTIDAS = """(el, s) => { const out = []; for (const e of el.renderRoot.querySelectorAll(s)) { const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
  for (let n; (n = w.nextNode()); ) for (const m of n.data.matchAll(/\\S+/g)) { const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); if (r.getClientRects().length > 1) out.push(m[0]); } } return out; }"""


def graficos(a, pg):
    a.evaluate("(el) => el._go('/graficos')")
    pg.wait_for_timeout(700)


with sync_playwright() as p:
    b = p.chromium.launch()
    for scheme, w in (("light", 390), ("dark", 390), ("light", 320), ("dark", 1280)):
        tag = f"{scheme} {w}px"
        ctx = b.new_context(viewport={"width": w, "height": 860}, color_scheme=scheme, has_touch=w < 1000)
        ctx.set_default_timeout(8000)
        pg = ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(PREVIEW)
        a = pg.locator("memoria-app")
        a.locator(".page-title").first.wait_for()
        pg.wait_for_timeout(400)
        a.evaluate(VELHOS)
        graficos(a, pg)

        # ---- a ordem: os números, depois os gráficos (Blocos parados primeiro)
        ids = a.evaluate(IDS)
        check(ids == ["mg-resumo", "mg-parados", "mg-habito", "mg-checklists", "mg-ritmo", "mg-pessoas"], f"{tag}: os gráficos na ordem, sem o Abrem sozinhos ({ids})")
        check("Abrem" not in a.locator(".graf-page").inner_text(), f"{tag}: nada do Abrem sozinhos, sem escrita")
        nums = a.evaluate(Q, "#mg-resumo .graf-kpi")
        check(len(nums) == 3 and "Parados" in nums[0] and "Sem escrever" in nums[1] and "Itens abertos" in nums[2], f"{tag}: os 3 números ({nums})")
        kpis = a.evaluate("(el) => [...el.renderRoot.querySelectorAll('#mg-resumo .graf-kpi')].map((k) => Math.round(k.getBoundingClientRect().top))")
        check(w < 640 or len(set(kpis)) == 1, f"{tag}: os 3 números numa linha, sem buraco ({kpis})")
        if w >= 1000:
            linhas = a.evaluate(LINHAS)
            iguais = all(len({h for _, h, _ in l}) == 1 for l in linhas)
            check(iguais and [len(l) for l in linhas] == [1, 2, 2, 1], f"{tag}: como no ResolvIA, duas colunas e os cartões de uma linha com a altura do maior ({linhas})")
        check(a.locator("#mg-resumo .graf-kpi.ruim[data-n=parados]").count() == 1, f"{tag}: Parados em vermelho (um bloco há 120 dias)")
        check(a.locator("#mg-resumo .graf-kpi .graf-kpi-ic svg").count() == 3, f"{tag}: o ícone em cada número")
        cor = a.evaluate("(el) => getComputedStyle(el.renderRoot.querySelector('#mg-resumo .graf-kpi.ruim b')).color")
        check(cor in ("rgb(217, 45, 32)", "rgb(255, 107, 94)"), f"{tag}: o vermelho da família ({cor})")

        # ---- Blocos parados: o ranking, 🔴 mais de 60 dias, Abrir e Arquivar
        rows = a.evaluate(Q, "#mg-parados .graf-bar-name")
        check(rows[:1] == ["Receitas antigas"], f"{tag}: o mais parado primeiro ({rows})")
        check(a.locator("#mg-parados .graf-bar-row").first.locator(".graf-bar-val.ruim").count() == 1, f"{tag}: 120 dias em vermelho")
        check(a.locator("#mg-parados .panel-lead.ruim").count() == 1, f"{tag}: a linha de cima diz o ruim")
        acoes = a.evaluate(Q, "#mg-parados .graf-bar-row:first-child .graf-acoes .btn")
        check(acoes == ["Abrir", "Arquivar"], f"{tag}: Abrir e Arquivar ({acoes})")
        larg = a.evaluate("(el) => [...el.renderRoot.querySelectorAll('#mg-parados .graf-bar-row:first-child .graf-acoes .btn')].map((b) => Math.round(b.getBoundingClientRect().width))")
        check(len(set(larg)) == 1, f"{tag}: os dois botões do mesmo tamanho ({larg})")
        check(a.evaluate(CUT) == [], f"{tag}: nenhum botão cortado ({a.evaluate(CUT)})")
        cortado = a.evaluate("(el) => [...el.renderRoot.querySelectorAll('.graf-kpi-t, .graf-bar-name span')].filter((x) => x.scrollWidth > x.clientWidth + 1).map((x) => x.textContent)")
        check(cortado == [], f"{tag}: nenhum nome cortado ({cortado})")

        # ---- Hábito de escrita: o calendário de 16 semanas
        check(a.locator("#mg-habito .graf-cal i").count() == 16 * 7, f"{tag}: 16 semanas de domingo a sábado")
        check(a.locator("#mg-habito .graf-cal i.n1, #mg-habito .graf-cal i.n2, #mg-habito .graf-cal i.n3, #mg-habito .graf-cal i.n4").count() >= 20, f"{tag}: os dias com escrita pintados")
        check(a.locator("#mg-habito .graf-legenda").count() == 1, f"{tag}: Menos … Mais")
        lead = a.evaluate(Q, "#mg-habito .panel-lead")
        check(len(lead) == 1 and lead[0].startswith(("Escrito hoje", "Última escrita")), f"{tag}: o hábito em dia ({lead})")

        # ---- Checklists; Quem escreve
        itens = a.evaluate(Q, "#mg-checklists .graf-bar-name")
        check(itens[:1] == ["Comprar fubá"], f"{tag}: o item aberto mais velho primeiro ({itens})")
        check(a.evaluate(Q, "#mg-checklists .graf-bar-det")[:1] == ["Receitas antigas"], f"{tag}: o bloco do item embaixo")
        quem = a.evaluate(Q, "#mg-pessoas .graf-bar-name")
        check(quem == ["Ana", "Beto"], f"{tag}: quem escreve, do registro ({quem})")
        check(a.locator("#mg-ritmo .graf-col").count() == 6, f"{tag}: o ritmo dos 6 meses")

        # ---- 1.119.0: o Resumo: a palavra inteira, a linha dos números sem vão
        check(a.evaluate(PARTIDAS, ".graf-kpi-t, .graf-kpi small") == [], f"{tag}: nenhuma palavra do Resumo partida ({a.evaluate(PARTIDAS, '.graf-kpi-t, .graf-kpi small')})")
        cheias = a.evaluate(LINHA_CHEIA, ["#mg-resumo .graf-kpis", ".graf-kpi"])
        check([n for n, _ in cheias] == ([3] if w >= 640 else [2, 1]) and all(abs(d) <= 1 for _, d in cheias), f"{tag}: as linhas dos números vão até a borda ({cheias})")
        # ---- 1.119.0: o Filtros: fechado no celular na primeira vez, aberto no computador; o que vale ao lado do nome
        cab = a.locator(".graf-page .filters-label")
        aberto = cab.get_attribute("aria-expanded") == "true"
        check(cab.count() == 1 and aberto == (w >= 1000), f"{tag}: o Filtros {'aberto' if w >= 1000 else 'fechado'} na primeira vez")
        if not aberto:
            check(" ".join(cab.inner_text().split()) == "Filtros · Todos", f"{tag}: fechado, o que vale ao lado ({cab.inner_text()!r})")
            cab.click()
            pg.wait_for_timeout(300)
        nomes = a.evaluate(Q, ".graf-page .alto-lista .pick")
        check(nomes == ["Ana", "Beto", "Da casa", "Todos", "Incluir arquivados"], f"{tag}: De quem é e o Incluir arquivados ({nomes})")
        cheias = a.evaluate(LINHA_CHEIA, [".graf-page .who-filter .chip-track", ".pick"]) + a.evaluate(LINHA_CHEIA, [".graf-page .search-opts", ".pick"])
        check(all(abs(d) <= 1 for _, d in cheias), f"{tag}: as linhas de botões vão até a borda ({cheias})")
        vao = a.evaluate("(el) => { const r = (s) => el.renderRoot.querySelector(s).getBoundingClientRect(); return Math.round(r('.graf-grid').top - r('.alto-lista').bottom); }")
        check(vao == 18, f"{tag}: 18 px até o primeiro cartão ({vao})")
        daqui = a.evaluate(CAIXA)
        a.evaluate("(el) => el._go('/buscar')")
        pg.wait_for_timeout(600)
        if a.locator(".filters-label[aria-expanded=false]").count():
            a.locator(".filters-label[aria-expanded=false]").first.click()
            pg.wait_for_timeout(300)
        a.locator(".who-filter .pick", has_text="Todos").click()
        pg.wait_for_timeout(300)
        de_folhas = a.evaluate(CAIXA)
        check(daqui == de_folhas and None not in daqui.values(), f"{tag}: a caixa Filtros igual à de Folhas ({ {k: (daqui[k], de_folhas[k]) for k in daqui if daqui[k] != de_folhas[k]} })")
        graficos(a, pg)

        over = a.evaluate(OVER)
        check(over[0] <= 0 and over[1] <= 0, f"{tag}: nada passa da borda ({over})")
        check(not errs, f"{tag}: sem erros {errs}")
        pg.screenshot(path=str(SHOTS / f"graficos-{scheme}-{w}.png"), full_page=True)

        if (scheme, w) != ("light", 390):
            ctx.close()
            continue

        # ---- as ações (uma vez)
        a.locator("#mg-parados .graf-bar-row").first.get_by_role("button", name="Abrir").click()
        pg.wait_for_timeout(700)
        v = a.evaluate("(el) => el._view()")
        check(v.get("name") == "block" and v.get("id") == "receitas001", f"Abrir: o bloco parado aberto ({v})")
        graficos(a, pg)
        a.locator("#mg-parados .graf-bar-row").first.get_by_role("button", name="Arquivar").click()
        pg.wait_for_timeout(500)
        check(a.evaluate(BLOCO, "receitas001")["archived"], "Arquivar: o bloco arquivado")
        check(a.evaluate(TOAST).startswith("Bloco arquivado"), f"Arquivar: o aviso com Desfazer ({a.evaluate(TOAST)})")
        check("Receitas antigas" not in a.evaluate(Q, "#mg-parados .graf-bar-name"), "Arquivar: sai dos parados")
        a.locator(".toast").get_by_role("button", name="Desfazer").click()
        pg.wait_for_timeout(500)
        check(not a.evaluate(BLOCO, "receitas001")["archived"], "Desfazer: o bloco de volta")
        check(a.evaluate(Q, "#mg-parados .graf-bar-name")[:1] == ["Receitas antigas"], "Desfazer: de volta aos parados")

        a.locator("#mg-checklists .graf-bar-row").first.click()
        pg.wait_for_timeout(700)
        v = a.evaluate("(el) => el._view()")
        check(v.get("name") == "block" and v.get("id") == "receitas001", f"o item velho abre a folha dele ({v})")
        graficos(a, pg)

        # ---- 1.119.0: o Filtros muda os números; o que não deixa folha diz isso e tem o botão
        resumo = lambda: a.evaluate(Q, "#mg-resumo .panel-lead")
        todos = resumo()
        a.locator(".who-filter .pick", has_text="Beto").click()
        pg.wait_for_timeout(300)
        check(resumo() != todos and a.evaluate(Q, ".who-filter .pick.on") == ["Beto"], f"o Beto: só os blocos dele ({todos} {resumo()})")
        a.locator(".graf-page .filters-label").click()
        pg.wait_for_timeout(300)
        check(" ".join(a.locator(".graf-page .filters-label").inner_text().split()) == "Filtros · Beto", "fechado: Filtros · Beto")
        a.locator(".graf-page .filters-label").click()
        a.evaluate("(el) => { el._guardaDados = structuredClone(el.api.data); const d = structuredClone(el.api.data); d.pages = d.pages.filter((p) => (d.blocks.find((b) => b.id === p.block) || {}).owner !== 'Beto'); el._applyReset(d); }")
        pg.wait_for_timeout(400)
        nada = a.locator(".graf-page .busca-nada")
        check(nada.count() == 1 and " ".join(nada.inner_text().split()) == "Nenhuma folha com esses filtros. Limpar filtros" and a.locator(".graf-page .graf-grid").count() == 0, "sem folha do Beto: a frase e o Limpar filtros")
        pg.screenshot(path=str(SHOTS / "graficos-sem-folha-dele.png"))
        nada.locator(".btn").click()
        pg.wait_for_timeout(300)
        check(a.evaluate(Q, ".who-filter .pick.on") == ["Todos"] and a.locator(".graf-page .graf-grid").count() == 1, "o Limpar filtros traz tudo de volta")
        a.evaluate("(el) => { const d = structuredClone(el.api.data); d.pages = []; el._applyReset(d); }")
        pg.wait_for_timeout(400)
        lido = " ".join(a.locator(".graf-page").inner_text().split())
        check("Os gráficos aparecem quando houver folhas escritas." in lido and a.locator(".graf-page .panel").count() == 1 and a.locator(".graf-page .now-order").count() == 0, f"a casa sem folha: um cartão só ({lido[:160]!r})")
        larg = a.evaluate("(el) => [...el.renderRoot.querySelectorAll('.graf-page .sheet-actions .btn')].map((b) => [b.textContent.trim(), Math.round(b.getBoundingClientRect().width), Math.round(b.getBoundingClientRect().height)])")
        check([x[0] for x in larg] == ["Ver blocos", "Adicionar"] and len({tuple(x[1:]) for x in larg}) == 1, f"os botões do mesmo tamanho ({larg})")
        pg.screenshot(path=str(SHOTS / "graficos-sem-folhas.png"))
        a.locator(".graf-page .sheet-actions .btn", has_text="Adicionar").click()
        pg.wait_for_timeout(500)
        check(a.locator(".sheet").count() == 1, "o Adicionar abre a janela de sempre")
        a.evaluate("(el) => el._closeSheet()")
        pg.wait_for_timeout(400)
        a.evaluate("(el) => el._applyReset(el._guardaDados)")
        graficos(a, pg)

        # ---- o diário parado: 20 dias depois, em vermelho
        a.evaluate("async (el) => { el._now = Date.now() + 20 * 86400000; await el.updateComplete; }")
        lead = a.evaluate(Q, "#mg-habito .panel-lead.ruim")
        check(len(lead) == 1 and lead[0].startswith("Diário parado: nada escrito há"), f"o diário parado ({lead})")
        check(a.locator("#mg-resumo .graf-kpi.ruim[data-n=sem_escrever]").count() == 1, "Sem escrever em vermelho")
        pg.screenshot(path=str(SHOTS / "graficos-diario-parado.png"), full_page=True)
        # ---- sem histórico ainda: o Quem escreve junta dados
        a.evaluate("async (el) => { el._now = Date.now(); el._hist = { desde: '', edicoes: [], marcas: [], checks: {} }; await el.updateComplete; }")
        vazio = a.evaluate(Q, "#mg-pessoas .graf-empty")
        check(vazio == ["Ainda juntando dados: o gráfico aparece com 2 semanas de histórico."], f"Quem escreve juntando dados ({vazio})")
        # ---- 1.110.2 (o dono: «falei para você fazer a ordem dos cards igual do resolvia que fica direto na aba lá embaixo
        # num botão ordem dos cards»; «Tem que ficar na aba no botão lá debaixo»): o botão Ordem dos cartões no fim dos
        # Gráficos abre a janela, cada cartão com a alça e a chave Mostrar; arrastar o Ritmo de escrita para o alto e
        # desligar o Hábito de escrita; os Gráficos seguem, e a ordem fica (ida e volta)
        a.evaluate("(el) => el._go('/config/opcoes')")
        pg.wait_for_timeout(700)
        check(a.locator("#graficos-ordem").count() == 0 and "Ordem dos cartões" not in a.locator(".page").first.inner_text(), "Configurações › Opções: sem o cartão Gráficos")
        graficos(a, pg)
        fim = a.evaluate("(el) => { const p = el.renderRoot.querySelector('.graf-page'); return p.lastElementChild.className; }")
        btn = a.locator(".graf-page .now-order")
        estilo = a.evaluate("(el) => { const s = getComputedStyle(el.renderRoot.querySelector('.graf-page .now-order')); return [s.display, s.justifyContent, s.minHeight, s.fontWeight, s.fontSize]; }")
        check(btn.count() == 1 and btn.inner_text().strip() == "Ordem dos cartões" and "now-order" in fim and estilo == ["flex", "center", "50px", "600", "14px"],
              f"Gráficos: o Ordem dos cartões, o último da aba, como o do Agora do ResolvIA ({fim}, {estilo})")
        btn.scroll_into_view_if_needed()
        pg.screenshot(path=str(SHOTS / "graficos-ordem-botao-390.png"))
        btn.click()
        pg.wait_for_timeout(600)
        box = a.locator(".sheet")
        check(box.locator("h3").first.inner_text().strip() == "Ordem dos cartões" and "A ordem dos Gráficos e quais cartões aparecem, para todos da casa." in box.inner_text(), "a janela: Ordem dos cartões e a frase")
        check(box.locator(".now-reset:disabled").count() == 1, "na ordem de sempre: o Voltar à ordem de sempre apagado (1.110.3)")
        nomes = a.evaluate(Q, ".sheet .nc-row .label")
        check(nomes == ["Resumo", "Blocos parados", "Hábito de escrita", "Listas por marcar há muito tempo", "Ritmo de escrita", "Quem escreve"] and box.locator(".nc-row .grip").count() == 6
              and box.locator("input[aria-label='Mostrar Ritmo de escrita']").count() == 1, f"Ordem dos cartões: cada cartão com a alça e a chave ({nomes})")
        alca = box.locator(".nc-row[data-card=ritmo] .grip").bounding_box()
        topo = box.locator(".nc-row").first.bounding_box()
        pg.mouse.move(alca["x"] + alca["width"] / 2, alca["y"] + alca["height"] / 2)
        pg.mouse.down()
        pg.mouse.move(alca["x"] + alca["width"] / 2, topo["y"] + 4, steps=14)
        pg.mouse.up()
        pg.wait_for_timeout(600)
        nomes = a.evaluate(Q, ".sheet .nc-row .label")
        check(nomes[:2] == ["Ritmo de escrita", "Resumo"], f"arrastado pela alça: o Ritmo de escrita no alto ({nomes[:3]})")
        box.locator("input[aria-label='Mostrar Hábito de escrita']").uncheck()
        pg.wait_for_timeout(500)
        check(box.locator(".nc-row.off[data-card=habito]").count() == 1, "o escondido fica apagado")
        check(box.locator(".now-reset:enabled").count() == 1, "com uma ordem própria: Voltar à ordem de sempre, que se pode tocar")
        pg.screenshot(path=str(SHOTS / "graficos-ordem-390.png"))
        a.locator(".sheet .icon-btn[aria-label='Fechar']").click()
        pg.wait_for_timeout(500)
        graficos(a, pg)
        ids = a.evaluate(IDS)
        check(ids[:2] == ["mg-ritmo", "mg-resumo"] and "mg-habito" not in ids and len(ids) == 5, f"os Gráficos na ordem nova, sem o Hábito de escrita ({ids})")
        a.locator(".graf-page .now-order").click()
        pg.wait_for_timeout(500)
        check(a.evaluate(Q, ".sheet .nc-row .label")[:2] == ["Ritmo de escrita", "Resumo"], "a ordem ficou (ida e volta)")
        a.locator(".sheet .now-reset").click()
        pg.wait_for_timeout(500)
        # 1.110.3 (o dono: «também deve ter o botão voltar ao original, o mesmo do resolvia»): it stays, disabled
        check(a.evaluate(Q, ".sheet .nc-row .label")[:2] == ["Resumo", "Blocos parados"] and a.locator(".sheet .now-reset:disabled").count() == 1, "Voltar à ordem de sempre: the order of always, the button disabled")
        a.locator(".sheet .icon-btn[aria-label='Fechar']").click()
        pg.wait_for_timeout(400)
        a.evaluate("(el) => el._saveSettings({ app: { charts_order: null, charts_hidden: null } })")
        pg.wait_for_timeout(300)
        graficos(a, pg)
        ids = a.evaluate(IDS)
        check(ids[:2] == ["mg-resumo", "mg-parados"] and len(ids) == 6, f"de volta à ordem de sempre ({ids})")
        check(not errs, f"as ações sem erros {errs}")
        ctx.close()
    b.close()

print(f"\n{n_ok} ok, {len(failed)} falharam")
if failed:
    for f in failed:
        print("  -", f)
    sys.exit(1)
