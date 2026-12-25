# MemorIA 1.119.0: a busca e os filtros de Blocos e de Folhas.
#  - a casa sem nenhum bloco: o Agora, Blocos e Folhas dizem o que houve e têm o Novo bloco, qualquer que seja o Agrupar por;
#  - no Filtros, cada grupo com o título e o ícone (De quem é, Categoria), e só o que há para filtrar;
#  - a categoria inativa: no Filtros, só com algum bloco à vista nela; no Alterar e no bloco novo, nunca;
#  - o que os filtros escondem todo: a frase e o Limpar filtros; tudo arquivado: o Incluir arquivados;
#  - o Seu dia segue a busca e os filtros;
#  - procurar palavras separadas, com cada uma marcada e a lista inteira;
#  - com o Usar categorias desligado, nenhuma tela diz o nome de uma categoria.
#
# Usa a prévia (sem servidor): cd frontend && npm run build, e então
#   python3 tests/filtros_check.py [pasta das fotos]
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


# os dados da prévia (e do servidor imitado) mudados pelo teste: muda(d) recebe os dados
MUDA = """async (el, muda) => { const d = structuredClone(el.api.data); (new Function('d', muda))(d); el.api.data = d; el._data = structuredClone(d); el._enterView && el._enterView(); el.requestUpdate(); await el.updateComplete; }"""
# o vão entre o título do grupo e os botões dele, e entre um grupo e o seguinte
VAOS = """(el) => { const f = [...el.renderRoot.querySelectorAll('.filtros > .field')].map((x) => [x.querySelector('.flabel').getBoundingClientRect(), x.querySelector('.pick').getBoundingClientRect(), x.getBoundingClientRect()]);
  return { dentro: f.map(([t, p]) => Math.round(p.top - t.bottom)), entre: f.slice(1).map(([t], i) => Math.round(t.top - f[i][2].bottom)) }; }"""

with sync_playwright() as p:
    b = p.chromium.launch()
    for w, tema in ((390, "dark"), (320, "light"), (1280, "light")):
        fone = w < 700
        tag = f"{w} px"
        ctx = b.new_context(viewport={"width": w, "height": 844}, color_scheme=tema, has_touch=fone, is_mobile=fone, device_scale_factor=2 if fone else 1)
        ctx.set_default_timeout(8000)
        pg = ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(PREVIEW)
        a = pg.locator("memoria-app")
        a.locator(".page-title").first.wait_for()
        pg.wait_for_timeout(300)
        inicio = a.evaluate("(el) => JSON.stringify(el.api.data)")

        def dados(muda=""):
            """A casa de antes, com a mudança."""
            a.evaluate("(el, x) => { el.api.data = JSON.parse(x); }", inicio)
            a.evaluate(MUDA, muda)
            pg.wait_for_timeout(150)

        def guarda(**k):
            """O que o aparelho lembra (memoria.<nome com pontos>); None: esquece."""
            a.evaluate("(el, k) => { for (const [n, v] of Object.entries(k)) v === null ? localStorage.removeItem(n) : localStorage.setItem(n, JSON.stringify(v)); el.requestUpdate(); }", {"memoria." + n.replace("_", "."): v for n, v in k.items()})
            pg.wait_for_timeout(150)

        def vai(rota):
            a.evaluate("(el, r) => el._go(r)", rota)
            pg.wait_for_timeout(350)

        def abre():
            for _ in range(a.locator(".filters-label[aria-expanded=false]").count()):
                a.locator(".filters-label[aria-expanded=false]").first.click()
                pg.wait_for_timeout(120)

        textos = lambda sel: [x.strip() for x in a.locator(sel).all_inner_texts()]
        cabe = lambda: a.evaluate("() => document.documentElement.scrollWidth <= window.innerWidth")

        # ---- a casa sem nenhum bloco
        dados("d.blocks = []; d.pages = [];")
        # 1.123.0 (o começo igual nos 8 apps): o Agora da casa nova é o «Vamos começar»: uma frase, o Novo bloco e o Importar backup, um
        # por linha no celular e lado a lado no computador; o cartão não dobra
        vai("")
        m = a.evaluate("(el) => [...el.renderRoot.querySelectorAll('.comeco-acts > .btn')].map((x) => { const r = x.getBoundingClientRect(); return [x.textContent.trim(), ...[r.left, r.width, r.height].map(Math.round)]; })")
        check(textos(".page .comeco h2") == ["Vamos começar"] and [x[0] for x in m] == ["Novo bloco", "Importar backup"] and a.locator(".comeco.dobra").count() == 0 and cabe(), f"{tag}: Agora sem nenhum bloco: o Vamos começar ({m})")
        check(abs(m[0][2] - m[1][2]) <= 1 and m[0][3] == m[1][3] == 50 and (m[0][1] == m[1][1]) == (w < 1000), f"{tag}: Agora sem nenhum bloco: os dois botões do mesmo tamanho ({m})")
        pg.screenshot(path=str(SHOTS / f"filtros-vazio-agora-{w}.png"))
        for rota, nome, h3 in (("/blocos", "Blocos", "Comece um bloco"), ("/buscar", "Folhas", "Nenhuma folha")):
            vai(rota)
            botoes = textos(".page > .sheet-actions .btn")
            check(textos(".page .empty h3") == [h3] and botoes == ["Importar backup", "Novo bloco"], f"{tag}: {nome} sem nenhum bloco: o que houve e os botões ({textos('.page .empty h3')} {botoes})")
            check(a.locator(".alto-lista, .search-box, .busca-rapida").count() == 0 and cabe(), f"{tag}: {nome} sem nenhum bloco: nada para procurar nem filtrar")
            m = a.evaluate("(el) => { const q = (s) => [...el.renderRoot.querySelectorAll(s)].map((x) => { const r = x.getBoundingClientRect(); return [r.left, r.right, r.height].map(Math.round); }); return [q('.now-empty')[0], ...q('.page > .sheet-actions .btn')]; }")
            check(m[1][0] == m[0][0] and m[2][1] == m[0][1] and abs((m[1][1] - m[1][0]) - (m[2][1] - m[2][0])) <= 1 and m[1][2] == m[2][2] == 50, f"{tag}: {nome} sem nenhum bloco: os dois botões do mesmo tamanho, na largura do cartão ({m})")
            pg.screenshot(path=str(SHOTS / f"filtros-vazio-{nome.lower()}-{w}.png"))
        vai("/blocos")
        for como in ("cat", "hora", "nenhum"):
            guarda(blocos_agrupar=como, blocos_vista="lista" if como == "hora" else None)
            check(textos(".page > .sheet-actions .btn") == ["Importar backup", "Novo bloco"], f"{tag}: Blocos vazio, Agrupar por {como}: o Novo bloco")
        guarda(blocos_agrupar=None, blocos_vista=None)
        a.locator(".page > .sheet-actions .btn", has_text="Novo bloco").click()
        a.locator(".sheet h3", has_text="Novo bloco").wait_for()
        pg.go_back()
        a.locator(".sheet").wait_for(state="detached")

        # ---- o Filtros: o título de cada grupo, com o ícone; a categoria inativa sem bloco à vista fora dele
        inativa = "d.categories.push({ id: 'catreforma1', name: 'Reforma antiga', color: 'coral', order: 2, inactive: true, created: 1, updated: 1 });"
        dados(inativa + "d.blocks.find((b) => b.id === 'viagem00001').category = 'catreforma1';")  # só no arquivado
        for rota, nome in (("/blocos", "Blocos"), ("/buscar", "Folhas")):
            vai(rota)
            abre()
            tit = a.evaluate("(el) => [...el.renderRoot.querySelectorAll('.filtros > .field > .flabel')].map((x) => [x.textContent.trim(), !!x.querySelector('svg.lbl-ic')])")
            check(tit == [["De quem é", True], ["Categoria", True]], f"{tag}: {nome} › Filtros: o título e o ícone de cada grupo ({tit})")
            v = a.evaluate(VAOS)
            check(all(7 <= x <= 8 for x in v["dentro"]) and v["entre"] == [18], f"{tag}: {nome} › Filtros: 8 px do título aos botões e 18 px entre os grupos ({v})")
            check(textos(".cat-filter .pick") == ["Todas", "Pessoal", "Trabalho", "Sem categoria"], f"{tag}: {nome}: sem a categoria inativa, que só o arquivado tem ({textos('.cat-filter .pick')})")
            check(cabe(), f"{tag}: {nome}: dentro da tela")
            pg.screenshot(path=str(SHOTS / f"filtros-{nome.lower()}-{w}.png"))
        a.locator(".search-opts .pick").click()
        pg.wait_for_timeout(200)
        check("Reforma antiga" in textos(".cat-filter .pick"), f"{tag}: Folhas com os arquivados: a inativa tem um bloco à vista")
        a.locator(".cat-filter .pick", has_text="Reforma antiga").click()
        pg.wait_for_timeout(200)
        check(textos(".folha .label") == ["Mala", "Roteiro da serra"], f"{tag}: e filtra por ela ({textos('.folha .label')})")
        a.locator(".search-opts .pick").click()
        pg.wait_for_timeout(200)
        check(a.locator(".cat-filter .pick.on").inner_text().strip() == "Todas" and len(textos(".folha .label")) == 6, f"{tag}: sem os arquivados, a inativa some e vale Todas")
        guarda(buscar_categoria=None, buscar_arquivados=None)
        # o Alterar e o bloco novo: só as ativas
        dados(inativa + "d.blocks.find((b) => b.id === 'ideias00001').category = 'catreforma1';")
        vai("/blocos")
        a.evaluate("(el) => el._setShelfView('lista')")
        pg.wait_for_timeout(300)
        a.evaluate("(el) => el._selStart('trabalho001')")
        pg.wait_for_timeout(200)
        a.locator("[data-sel-change]").click()
        a.locator(".sheet .bulk-pick").first.wait_for()
        op = textos(".sheet [aria-labelledby='bk-cat'] .pick")
        check(op == ["Manter", "Pessoal", "Trabalho", "Sem categoria"], f"{tag}: Alterar: só as categorias ativas ({op})")
        pg.go_back()
        a.locator(".sheet").wait_for(state="detached")
        a.evaluate("(el) => { el._selEnd(); el._setShelfView(''); }")
        pg.wait_for_timeout(300)
        vai("/blocos")
        a.locator(".cat-filter .pick", has_text="Reforma antiga").click()
        pg.wait_for_timeout(200)
        check(textos(".cover .sticker b") == ["Ideias"], f"{tag}: Blocos: a inativa com um bloco à vista filtra ({textos('.cover .sticker b')})")
        a.evaluate("(el) => el._openBlockSheet(null)")
        check(a.evaluate("(el) => el._form.category") == "", f"{tag}: o bloco novo não entra na categoria inativa do Filtros")
        pg.go_back()
        a.locator(".sheet").wait_for(state="detached")
        a.locator(".cat-filter .pick", has_text="Pessoal").click()
        a.evaluate("(el) => el._openBlockSheet(null)")
        check(a.evaluate("(el) => el._form.category") == "catpessoal1", f"{tag}: e na ativa, entra")
        pg.go_back()
        a.locator(".sheet").wait_for(state="detached")
        guarda(blocos_categoria=None)

        # ---- só o que há para filtrar
        dados("d.blocks = d.blocks.filter((b) => b.id === 'ideias00001'); d.pages = d.pages.filter((x) => x.block === 'ideias00001'); d.categories = [];")
        a.evaluate("(el) => { el._people = ['Ana']; el.requestUpdate(); }")
        vai("/buscar")
        check(a.locator(".alto-lista").count() == 0 and textos(".folha .label") == ["Bolo de cenoura", "Ideias para a casa"], f"{tag}: Folhas com um bloco e nada para filtrar: sem o cartão do Filtros")
        a.evaluate("(el) => { el._people = ['Ana', 'Beto']; el.requestUpdate(); }")
        pg.wait_for_timeout(150)
        abre()
        check(a.locator(".who-filter").count() == 1 and a.locator(".search-opts").count() == 0, f"{tag}: com mais uma pessoa, só o De quem é (sem o Incluir arquivados)")

        # ---- os filtros que não deixam nada, e a casa com tudo arquivado
        dados("d.blocks = d.blocks.filter((b) => b.owner === 'Beto');")
        for rota, nome, lista, frase, volta in (("/blocos", "Blocos", ".cover .sticker b", "Nenhum bloco com esses filtros.", ["Treino"]),
                                                ("/buscar", "Folhas", ".folha .label", "Nenhuma folha com esses filtros.", ["Treino B — costas e bíceps", "Treino A — peito e tríceps"])):
            vai(rota)
            check(a.locator(".busca-nada").inner_text().split("\n")[0] == frase and a.locator(".busca-nada .btn").inner_text().strip() == "Limpar filtros", f"{tag}: {nome}: os filtros não deixam nada: a frase e o botão")
            pg.screenshot(path=str(SHOTS / f"filtros-nada-{nome.lower()}-{w}.png"))
            a.locator(".busca-nada .btn").click()
            pg.wait_for_timeout(200)
            check(textos(lista) == volta and a.locator(".busca-nada").count() == 0, f"{tag}: {nome}: o Limpar filtros traz a lista de volta ({textos(lista)})")
        guarda(blocos_pessoa=None, buscar_pessoa=None)
        dados("d.blocks = d.blocks.filter((b) => b.archived);")
        check("Todas as folhas estão em blocos arquivados." in a.locator(".busca-nada").inner_text(), f"{tag}: Folhas com tudo arquivado diz isso")
        a.locator(".busca-nada .btn", has_text="Incluir arquivados").click()
        pg.wait_for_timeout(200)
        check(textos(".folha .label") == ["Mala", "Roteiro da serra"], f"{tag}: e o Incluir arquivados mostra")
        guarda(buscar_arquivados=None)

        # ---- o Seu dia com a busca e os filtros
        dados()
        vai("/blocos")
        dia = lambda: sorted(set(textos(".seu-dia .day-row .label")))
        inteiro = dia()
        check(inteiro == ["Diário", "Trabalho"], f"{tag}: o Seu dia, com os horários de hoje ({inteiro})")
        a.locator("#busca-blocos").fill("diário")
        pg.wait_for_timeout(200)
        check(dia() == ["Diário"], f"{tag}: procurando, só os do bloco achado ({dia()})")
        pg.screenshot(path=str(SHOTS / f"filtros-dia-{w}.png"))
        a.locator("#busca-blocos").fill("ideias")
        pg.wait_for_timeout(200)
        check(a.locator(".seu-dia").count() == 0 and textos(".cover .sticker b") == ["Ideias"], f"{tag}: o bloco achado não tem horário: sem o Seu dia")
        a.locator("#busca-blocos").fill("")
        abre()
        a.locator(".cat-filter .pick", has_text="Trabalho").click()
        pg.wait_for_timeout(200)
        check(dia() == ["Trabalho"], f"{tag}: e com a categoria do Filtros ({dia()})")
        a.locator(".cat-filter .pick", has_text="Todas").click()
        pg.wait_for_timeout(200)
        check(dia() == inteiro, f"{tag}: sem filtro, o dia inteiro")
        check(a.locator('[data-grupo="arquivados"] > .grp-h').get_attribute("tabindex") == "-1", f"{tag}: o título Arquivados fora do Tab, como os outros que abrem e fecham")

        # ---- procurar palavras separadas
        a.locator("#busca-blocos").fill("ana diario")
        pg.wait_for_timeout(200)
        check(textos(".cover .sticker b") == ["Diário"], f"{tag}: Blocos: as palavras em qualquer ordem, no nome e em de quem é ({textos('.cover .sticker b')})")
        a.locator("#busca-blocos").fill("")
        dados("d.pages.push({ id: 'pgracao00001', block: 'ideias00001', text: '🛒 Mercado\\n\\n☐ Ração do Rex\\n☐ Sabão', times: [], created: 5, updated: 5 });"
              "d.pages.push({ id: 'pgracao00002', block: 'ideias00001', text: 'Veterinário\\n\\nVacina do Rex na sexta; perguntar da ração', times: [], created: 9, updated: 9 });"
              "d.pages.push({ id: 'pgracao00003', block: 'ideias00001', text: 'Trocar a ração Rex por outra', times: [], created: 1, updated: 1 });")
        vai("/buscar")
        a.locator(".search-box input").fill("ração rex")
        pg.wait_for_timeout(500)
        achadas = textos(".folha .label")
        check(achadas == ["Trocar a ração Rex por outra", "Veterinário", "🛒 Mercado"], f"{tag}: as folhas com as duas palavras, a da frase primeiro ({achadas})")
        marcado = a.evaluate("(el) => [...el.renderRoot.querySelectorAll('.folha')].map((r) => [...r.querySelectorAll('mark')].map((m) => m.textContent))")
        check(marcado == [["ração Rex"], ["Rex", "ração"], ["Ração", "Rex"]], f"{tag}: cada palavra marcada ({marcado})")
        pg.screenshot(path=str(SHOTS / f"filtros-palavras-{w}.png"))
        if not fone:
            a.locator(".side-busca input").fill("rex sabão")
            pg.wait_for_timeout(200)
            check(textos(".side-list .sl-name") == ["Ideias"], f"{tag}: a barra lateral também ({textos('.side-list .sl-name')})")
            a.locator(".side-busca input").fill("")
        # a lista inteira, com a contagem certa
        dados("for (let i = 0; i < 100; i++) d.pages.push({ id: 'pgmuita' + String(i).padStart(5, '0'), block: 'ideias00001', text: 'Compra ' + i + '\\ncarvão', times: [], created: i + 1, updated: i + 1 });")
        a.locator(".search-box input").fill("carvao")
        pg.wait_for_timeout(900)
        check(a.locator(".sel-head .sel-n").inner_text() == "100 folhas encontradas" and a.locator(".folha").count() == 100, f"{tag}: todas as folhas achadas na lista ({a.locator('.sel-head .sel-n').inner_text()}, {a.locator('.folha').count()})")
        a.locator(".search-box input").fill("")

        # ---- o Agora sem horário diz onde escolher
        dados("d.blocks.forEach((b) => { b.periods = []; b.times = []; }); d.pages.forEach((x) => { x.times = []; });")
        vai("")
        check(a.locator(".now-empty p").first.inner_text() == "Um bloco ou uma folha com horário abre aqui sozinho. Escolha o horário no lápis do bloco, em Blocos, ou no ⋯ da folha.", f"{tag}: o Agora sem horário aponta o lápis de Blocos")

        # ---- o Usar categorias desligado: nenhuma tela diz o nome de uma
        dados("d.categories = [{ ...d.categories[0], name: 'Jardinagem' }]; d.blocks.forEach((b) => { b.category = d.categories[0].id; }); d.app.cats_off = true;")
        tudo = "(el) => el.renderRoot.textContent + [...el.renderRoot.querySelectorAll('*')].map((x) => (x.shadowRoot ? x.shadowRoot.textContent : '')).join('')"
        for rota in ("", "/buscar", "/blocos", "/bloco/diario00001", "/mais", "/graficos", "/relatorio"):
            vai(rota)
            pg.wait_for_timeout(500 if rota == "/relatorio" else 0)
            check("Jardinagem" not in a.evaluate(tudo), f"{tag}: sem categorias, {rota or 'o Agora'} não diz o nome de uma")
        vai("/blocos")
        a.locator("#busca-blocos").fill("jardinagem")
        pg.wait_for_timeout(200)
        check(a.locator(".cover").count() == 0 and "Nada com esse nome" in a.locator(".busca-nada").inner_text(), f"{tag}: e a busca de Blocos não acha por ela")
        check(not errs, f"{tag}: nenhum erro na página {errs}")
        ctx.close()
    b.close()

print(f"{n_ok} checks passed" if not failed else f"{len(failed)} FAILED, {n_ok} passed")
print(f"screenshots in {SHOTS}")
sys.exit(1 if failed else 0)
