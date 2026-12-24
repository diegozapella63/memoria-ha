# MemorIA 1.119.0: as medidas das telas (as contas sem a tela estão no tests/medidas.test.mjs).
#  - as capas: todas do mesmo tamanho; o nome inteiro, em quantas linhas precisar; no computador, os grupos de poucas
#    capas lado a lado;
#  - as escolhas em botões: 50 px, nenhuma linha com vão no fim e nenhuma palavra partida, nos Filtros e nas janelas;
#  - o dedo: 44 px no lápis, no × do horário, no Fechar tudo da janela e nas setas de virar; a caixinha da folha, a linha toda;
#  - os cantos (o cartão com 20 px; o botão, a escolha e o campo com 12) e a chave de 50×30, iguais nos 8 apps;
#  - o Rolar: a linha vermelha antes do texto, da data e das caixinhas; 18 px entre os cartões do Agora;
#  - as caixas de Hora na letra do app, com o relógio nos Períodos do dia; os papéis de até 120 px;
#  - escrevendo, os códigos do negrito e da cor quase somem, menos os da parte em que o cursor está.
#
# Usa a prévia (sem servidor): cd frontend && npm run build, e então
#   python3 tests/medidas_check.py [pasta das fotos]
import os, sys, tempfile
from datetime import datetime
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
# a palavra que aparece em mais de uma linha
PARTIDA = """const partida = (x) => { const w = document.createTreeWalker(x, NodeFilter.SHOW_TEXT), r = document.createRange(); let n;
  while ((n = w.nextNode())) for (const m of n.data.matchAll(/\\S+/g)) { r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); if (new Set([...r.getClientRects()].filter((c) => c.width > 0.5).map((c) => Math.round(c.top))).size > 1) return m[0]; }
  return ''; };"""
# as fileiras de escolhas à vista: quantas são, e o que está fora (o vão no fim da linha, a altura, a palavra partida)
FILEIRAS = """(el) => { """ + PARTIDA + """ window.semCorte.conferir(el.renderRoot);
  const visto = (x) => x.getClientRects().length > 0, janela = el.renderRoot.querySelector('.sheet'), fora = []; let n = 0;
  for (const g of el.renderRoot.querySelectorAll('.chip-row:not(.who-filter, .cat-filter), .chip-track, .time-list, .seg:not(.more-tabs)')) {
    if (!visto(g) || (janela && !janela.contains(g))) continue;
    const s = getComputedStyle(g), q = g.getBoundingClientRect(), esq = q.left + parseFloat(s.paddingLeft), dir = q.right - parseFloat(s.paddingRight);
    const f = [...g.children].filter(visto).map((x) => [x, x.getBoundingClientRect()]); if (!f.length) continue; n++;
    const linhas = []; for (const [, b] of f) { const l = linhas.find((k) => Math.abs(k[0].top - b.top) < 3); l ? l.push(b) : linhas.push([b]); }
    const nome = g.className + ' (' + linhas.map((l) => l.length).join('+') + ')';
    if (linhas.some((l) => Math.abs(Math.max(...l.map((b) => b.right)) - dir) > 1.5 || Math.abs(Math.min(...l.map((b) => b.left)) - esq) > 1.5)) fora.push(nome + ': vão no fim');
    if (f.some(([, b]) => Math.round(b.height) !== 50)) fora.push(nome + ': altura ' + f.map(([, b]) => Math.round(b.height)));
    const p = f.filter(([x]) => !x.querySelector('select')).map(([x]) => partida(x)).filter(Boolean); if (p.length) fora.push(nome + ': partida ' + p);
  }
  return [n, fora]; }"""
# a área que recebe o toque de um botão: até onde, de cada lado do meio dele, o ponto ainda é dele (até 24 px)
# (medida dois quadros depois: a página rola com scroll-behavior: smooth, e num computador devagar o botão ainda está fora)
ALVO = """async (b) => { b.scrollIntoView({ block: 'center', behavior: 'instant' }); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  const raiz = b.getRootNode(), q = b.getBoundingClientRect(), cx = q.left + q.width / 2, cy = q.top + q.height / 2;
  const meu = (x, y) => { const e = raiz.elementFromPoint(x, y); return !!e && b.contains(e); };
  const ate = (dx, dy) => { let k = 0; while (k < 60 && meu(cx + dx * (k + 1), cy + dy * (k + 1))) k++; return k; };
  return [ate(-1, 0) + ate(1, 0) + 1, ate(0, -1) + ate(0, 1) + 1]; }"""
CATS = "d.categories = [%s].map((n, i) => ({ id: 'cat' + i + '0000000', name: n, color: ['lilas', 'azul', 'verde', 'ouro', 'turquesa', 'rosa', 'coral'][i], order: i, created: 1, updated: 1 })); d.blocks.forEach((b, i) => (b.category = 'cat' + i + '0000000'));"
SEIS = CATS % "'Pessoal', 'Trabalho', 'Casa', 'Escola', 'Viagens', 'Saúde'"
SETE = CATS % "'Pessoal', 'Trabalho', 'Casa da praia', 'Escola', 'Viagens', 'Saúde e exames', 'Condomínio'"
# um bloco para cada nome, sem categoria nem horário, com uma folha
BLOCOS = "const base = d.blocks[0]; d.blocks = [%s].map((n, i) => ({ ...base, id: 'bl' + i + '0000000', name: n, order: i, archived: null, periods: [], times: [], owner: '', category: '' })); d.pages = d.blocks.map((b, i) => ({ id: 'pg' + i + '000000', block: b.id, text: 'Folha', times: [], created: 1700000000000, updated: 1700000000000 }));"
NOMES = ["Rascunhos", "Viagem de férias para o litoral com a família toda", "Administração do condomínio", "Supermercado", "Diário", "Responsabilidades", "Aniversários da família"]
# grupos por categoria com 1, 2, 1, 3, 2 e 7 capas
GRUPOS = SEIS + "const base = d.blocks[0]; let k = 0; d.blocks = [1, 2, 1, 3, 2, 7].flatMap((q, c) => Array.from({ length: q }, () => ({ ...base, id: 'gr' + k + '0000000', name: 'Bloco ' + ++k, order: k, archived: null, periods: [], times: [], owner: '', category: 'cat' + c + '0000000' }))); d.pages = [];"

with sync_playwright() as p:
    b = p.chromium.launch()
    for w, tema in ((390, "dark"), (320, "light"), (1280, "light"), (1920, "dark")):
        fone = w < 700
        tag = f"{w} px"
        ctx = b.new_context(viewport={"width": w, "height": 844}, color_scheme=tema, has_touch=fone, is_mobile=fone)
        ctx.set_default_timeout(8000)
        pg = ctx.new_page()
        pg.clock.set_fixed_time(datetime(2026, 11, 9, 14, 0))  # o Agora mostra a folha da hora: depois das 19h, era outra, sem as caixinhas
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(PREVIEW)
        a = pg.locator("memoria-app")
        a.locator(".page-title").first.wait_for()
        pg.evaluate("() => document.fonts.ready.then(() => true)")
        pg.wait_for_timeout(300)
        inicio = a.evaluate("(el) => JSON.stringify(el.api.data)")

        def dados(muda=""):
            """A casa de antes, com a mudança."""
            a.evaluate("(el, x) => { el.api.data = JSON.parse(x); }", inicio)
            a.evaluate(MUDA, muda)
            pg.wait_for_timeout(200)

        def vai(rota):
            a.evaluate("(el, r) => el._go(r)", rota)
            pg.wait_for_timeout(300)

        def fecha():
            a.evaluate("(el) => el._closeSheet()")
            a.locator(".sheet").wait_for(state="detached")
            pg.wait_for_timeout(150)

        def fileiras(onde, de=1):
            pg.wait_for_timeout(150)
            n, fora = a.evaluate(FILEIRAS)
            check(n >= de and not fora, f"{tag}: {onde}: {n} fileiras de escolhas de 50 px, sem vão no fim e sem palavra partida {fora or ''}")

        cabe = lambda: a.evaluate("() => document.documentElement.scrollWidth <= window.innerWidth")

        # ---- as capas
        dados(BLOCOS % ", ".join(repr(n) for n in NOMES))
        vai("/blocos")
        c = a.evaluate("(el) => { " + PARTIDA + """ return [...el.renderRoot.querySelectorAll('.cover')].map((x) => { const q = x.getBoundingClientRect(), n = x.querySelector('.sticker b'), s = getComputedStyle(n);
          return { nome: n.textContent, tam: [q.width, q.height].map(Math.round).join('x'), letra: parseFloat(s.fontSize), linhas: Math.round(n.clientHeight / parseFloat(s.lineHeight)), partida: partida(n), passa: n.scrollWidth > n.clientWidth }; }); }""")
        check(len(c) == len(NOMES) and len({x["tam"] for x in c}) == 1, f"{tag}: todas as capas do mesmo tamanho, com o nome curto ou comprido ({sorted({x['tam'] for x in c})})")
        check(not [x for x in c if x["partida"] or x["passa"]], f"{tag}: nenhuma palavra partida nem passando da etiqueta ({[(x['nome'], x['partida']) for x in c if x['partida'] or x['passa']]})")
        check(all(x["linhas"] >= 1 and x["letra"] >= 14 for x in c) and max(x["letra"] for x in c) == 25, f"{tag}: o nome inteiro (1.121.0: sem limite de linhas); a letra de 25 px diminui só onde precisa ({[(x['nome'][:12], x['letra'], x['linhas']) for x in c]})")
        a.locator(".shelf-grp").first.scroll_into_view_if_needed()
        pg.screenshot(path=str(SHOTS / f"medidas-capas-{w}.png"))
        # a letra do app que chega depois do desenho: os nomes, medidos de novo
        ok = a.evaluate("async (el) => { const n = el.renderRoot.querySelector('.cover .sticker b'); n.style.fontSize = '14px'; document.fonts.dispatchEvent(new Event('loadingdone')); await new Promise((r) => setTimeout(r, 60)); return n.style.fontSize !== '14px'; }")
        check(ok, f"{tag}: a letra do app chegou: os nomes das capas medidos de novo")

        # ---- os grupos de poucas capas, lado a lado no computador
        dados(GRUPOS)
        a.evaluate("(el) => { localStorage.setItem('memoria.blocos.agrupar', JSON.stringify('cat')); el.requestUpdate(); }")
        pg.wait_for_timeout(250)
        g = a.evaluate("(el) => [...el.renderRoot.querySelectorAll('.shelf-grp')].map((x) => { const q = x.getBoundingClientRect(); return [x.querySelectorAll('.cover').length, Math.round(q.left), Math.round(q.top), Math.round(q.right), Math.round(x.querySelector('.cover').getBoundingClientRect().width)]; })")
        linhas = []
        for x in g:
            (linhas[-1] if linhas and abs(linhas[-1][0][2] - x[2]) < 3 else linhas.append([]) or linhas[-1]).append(x)
        como = [[x[0] for x in l] for l in linhas]
        espera = {390: [[1], [2], [1], [3], [2], [7]], 320: [[1], [2], [1], [3], [2], [7]], 1280: [[1, 2], [1], [3], [2], [7]], 1920: [[1, 2, 1], [3, 2], [7]]}[w]
        check(como == espera, f"{tag}: os grupos de uma e de duas capas lado a lado ({como})")
        check(all(l[0][1] == linhas[0][0][1] and l[-1][3] == linhas[0][-1][3] for l in linhas) and all(b[1] - a_[3] == 18 for l in linhas for a_, b in zip(l, l[1:])), f"{tag}: cada linha de grupos na largura toda, com 18 px entre eles ({g})")
        check(all(len({x[4] for x in l}) == 1 for l in linhas) and (fone or all(140 <= x[4] <= 166 for x in g)), f"{tag}: as capas de uma linha, iguais ({[[x[4] for x in l] for l in linhas]})")
        a.evaluate("(el) => { localStorage.removeItem('memoria.blocos.agrupar'); }")

        # ---- as escolhas em botões
        for nome, muda in (("três categorias", ""), ("seis categorias", SEIS), ("sete categorias", SETE)):
            dados(muda)
            for rota, tela, de in (("/blocos", "Blocos", 4), ("/buscar", "Folhas", 3)):
                vai(rota)
                a.evaluate("(el) => { for (const x of el.renderRoot.querySelectorAll('.filters-label[aria-expanded=false], .agrupar-l[aria-expanded=false]')) x.click(); }")
                fileiras(f"{tela}, {nome}", de)
            a.evaluate("(el) => el._openBlockSheet()")
            fileiras(f"Novo bloco, {nome}", 4)
            fecha()
        check(cabe(), f"{tag}: nada passa da tela")
        dados()
        vai("/blocos")
        for horas in (1, 2, 3, 4):
            a.evaluate("(el, h) => { el._openBlockSheet(el._block('treino00001')); el._setForm({ times: ['06:30', '09:00', '12:15', '19:45'].slice(0, h), periods: ['manha'], dur: 90 }); }", horas)
            fileiras(f"Ajustes do bloco, com {horas} de horário exato", 5)
            if horas == 1:
                v = a.evaluate("(el) => { const q = (s) => el.renderRoot.querySelector('.sheet ' + s).getBoundingClientRect(); return [Math.round(q('.time-list').top - q('.periods-pick').bottom), ...[...el.renderRoot.querySelectorAll('.sheet .sw-paper')].map((x) => Math.round(x.getBoundingClientRect().width))]; }")
                check(v[0] == 8, f"{tag}: 8 px entre os períodos e os horários ({v[0]})")
                check(len(v) == 5 and max(v[1:]) - min(v[1:]) <= 1 and max(v[1:]) <= 120, f"{tag}: os quatro papéis iguais, de até 120 px ({v[1:]})")
                if fone:
                    m = a.locator(".sheet .time-chip button").first.evaluate(ALVO)
                    check(min(m) >= 44, f"{tag}: o × do horário recebe o toque em 44 px ({m})")
                    m = a.locator(".sheet-head > .dobrar-tudo").evaluate(ALVO)
                    check(min(m) >= 44, f"{tag}: o Fechar tudo da janela também ({m})")
                pg.screenshot(path=str(SHOTS / f"medidas-ajustes-{w}.png"))
            fecha()
        a.evaluate("(el) => { el._go('/blocos'); el._setShelfView(true); }")
        pg.wait_for_timeout(300)
        a.evaluate("(el) => el._selStart('trabalho001')")
        a.locator("[data-sel-change]").first.click()
        fileiras("Alterar 1 bloco", 2)
        fecha()
        a.evaluate("(el) => { el._setShelfView(false); }")

        # ---- o dedo, no celular
        if fone:
            vai("/blocos")
            a.locator(".capa .lapis").first.scroll_into_view_if_needed()
            m = a.locator(".capa .lapis").first.evaluate(ALVO)
            check(min(m) >= 44, f"{tag}: o lápis da capa recebe o toque em 44 px ({m})")
            q = a.locator(".capa .lapis").first.bounding_box()
            check(round(q["width"]) == 30, f"{tag}: e o desenho dele é o de sempre ({q['width']})")
            pg.touchscreen.tap(q["x"] + q["width"] / 2 - 20, q["y"] + q["height"] / 2 - 12)
            a.locator(".sheet h3", has_text="Ajustes do bloco").wait_for()
            check(True, f"{tag}: o toque ao lado do desenho abre os Ajustes, e não o bloco")
            fecha()
            a.evaluate("(el) => { localStorage.setItem('memoria.blocos.vista', JSON.stringify('lista')); el.requestUpdate(); }")
            pg.wait_for_timeout(200)
            m = a.locator(".lapis.na-linha").first.evaluate(ALVO)
            check(min(m) >= 44, f"{tag}: o lápis da linha também ({m})")
            a.evaluate("(el) => { localStorage.removeItem('memoria.blocos.vista'); el.requestUpdate(); }")

        # ---- o Agora: 18 px entre os horários e a folha; as setas de virar e as caixinhas
        dados("const x = d.pages.find((q) => /^Reunião/.test(q.text)); x.text = 'Mercado\\n☐ Pão e leite\\n☑ Café\\n☐ Fruta';")
        vai("")
        v = a.evaluate("(el) => { const t = [...el.renderRoot.querySelectorAll('.tline .tchip')].map((x) => x.getBoundingClientRect().bottom), f = el.renderRoot.querySelector('.pad .leaf').getBoundingClientRect(); return Math.round(f.top - Math.max(...t)); }")
        check(v == 18, f"{tag}: Agora: 18 px entre os horários e a folha ({v})")
        check(cabe(), f"{tag}: Agora: nada passa da tela")
        if fone:
            caixas = a.locator(".leaf .chk")
            check(caixas.count() >= 3, f"{tag}: Agora: as caixinhas da folha ({caixas.count()})")
            ms = [caixas.nth(i).evaluate(ALVO) for i in range(caixas.count())]
            check(all(min(m) >= 31 for m in ms), f"{tag}: a caixinha recebe o toque na altura toda da linha, da seta de virar até o texto ({ms})")
            for lado in ("prev", "next"):
                e = a.locator(f".leaf .edge.{lado}")
                if e.count():
                    m = e.first.evaluate(ALVO)
                    check(m[0] >= 40, f"{tag}: a seta de virar ({lado}) recebe o toque em 44 px ({m})")
        a.evaluate("(el) => { el._data = { ...el._data, app: { ...el._data.app, view: 'rolar' } }; el.requestUpdate(); }")
        a.locator(".pad.roll .leaf").first.wait_for()
        pg.wait_for_timeout(250)
        r = a.evaluate("""(el) => { const f = el.renderRoot.querySelector('.pad.roll .leaf.pautado'); if (!f) return null; const q = f.getBoundingClientRect(), s = getComputedStyle(f, '::before'), linha = q.left + f.clientLeft + parseFloat(s.left) + parseFloat(s.width);
          const w = document.createTreeWalker(f, NodeFilter.SHOW_TEXT), g = document.createRange(); let n, menor = Infinity; while ((n = w.nextNode())) if (n.data.trim() && !n.parentElement.closest('textarea.behind')) { g.selectNodeContents(n); for (const c of g.getClientRects()) if (c.width > 1) menor = Math.min(menor, c.left); }
          for (const c of f.querySelectorAll('.chk')) menor = Math.min(menor, c.getBoundingClientRect().left);
          return [Math.round(linha - q.left), Math.round(menor - q.left)]; }""")
        check(r and r[0] < r[1], f"{tag}: Rolar: a linha vermelha antes do texto, da data e das caixinhas ({r})")
        if fone:
            ms = [a.locator(".pad.roll .leaf .chk").nth(i).evaluate(ALVO) for i in range(3)]
            check(all(m[0] >= 41 and m[1] >= 31 for m in ms), f"{tag}: Rolar: a caixinha, com 44 px de largura ({ms})")
        pg.screenshot(path=str(SHOTS / f"medidas-rolar-{w}.png"))
        v = a.evaluate("(el) => { const t = [...el.renderRoot.querySelectorAll('.tline .tchip')].map((x) => x.getBoundingClientRect().bottom), f = el.renderRoot.querySelector('.pad .leaf').getBoundingClientRect(); return Math.round(f.top - Math.max(...t)); }")
        check(v == 18, f"{tag}: Rolar: 18 px entre os horários e a folha ({v})")

        # ---- escrevendo: os códigos
        dados("const x = d.pages.find((q) => q.block === 'diario00001'); x.text = 'Lista\\n**Levar o notebook** e mais\\n{vermelho:Não esquecer} o documento';")
        a.evaluate("(el) => { const x = el._data.pages.find((q) => q.block === 'diario00001'); el._openPage('diario00001', x.id); }")
        folha = a.locator(".pad .leaf .ink-view").first
        folha.wait_for()
        pg.wait_for_timeout(300)
        q = folha.bounding_box()
        (pg.touchscreen.tap if fone else pg.mouse.click)(q["x"] + 30, q["y"] + 12)  # na primeira linha, fora dos códigos
        a.locator("textarea.ink.live").first.wait_for()
        pg.wait_for_timeout(200)
        forte = lambda: a.evaluate("(el) => [...el.renderRoot.querySelectorAll('.ink-mirror .mk')].map((m) => [m.textContent, +getComputedStyle(m).opacity > 0.9])")
        apagados = [["**", False], ["**", False], ["{vermelho:", False], ["}", False]]
        check(forte() == apagados, f"{tag}: escrevendo longe deles, os códigos quase somem ({forte()})")
        pg.keyboard.press("ArrowDown")
        pg.wait_for_timeout(150)
        check(forte() == [["**", True], ["**", True], ["{vermelho:", False], ["}", False]], f"{tag}: o cursor no negrito: os códigos dele à vista ({forte()})")
        a.locator("textarea.ink.live").first.evaluate("(t) => { const k = t.value.indexOf('esquecer'); t.setSelectionRange(k, k + 3); }")
        pg.wait_for_timeout(150)
        check(forte() == [["**", False], ["**", False], ["{vermelho:", True], ["}", True]], f"{tag}: a seleção na cor: os dela, e os do negrito somem de novo ({forte()})")
        alinha = a.evaluate("(el) => { const t = el.renderRoot.querySelector('textarea.ink.live'), m = t.parentElement.querySelector('.ink-mirror'); const c = (x) => { const s = getComputedStyle(x); return [s.fontSize, s.lineHeight, s.paddingLeft, s.width, s.letterSpacing].join(); }; return c(t) === c(m); }")
        check(alinha, f"{tag}: a letra desenhada continua em cima da que se escreve")
        pg.screenshot(path=str(SHOTS / f"medidas-codigos-{w}.png"))
        a.evaluate("(el) => el.renderRoot.activeElement && el.renderRoot.activeElement.blur()")

        # ---- a caixa de Hora na letra do app; a dos Períodos do dia com o relógio
        def caixa(abre):
            """A letra da caixa de escolher que se abre, e se o ícone dela é o relógio."""
            abre()
            c = pg.locator(".ss-sheet")
            c.wait_for()
            m = c.evaluate("(x) => [getComputedStyle(x.querySelector('.ss-opt')).fontFamily.split(',')[0].replace(/\\W+/g, ' ').trim(), /M12 6v6l4 2/.test(x.querySelector('.ss-ic').innerHTML)]")
            pg.locator(".ss-x").click()
            c.wait_for(state="detached")
            pg.wait_for_timeout(200)
            return m

        dados()
        vai("/blocos")
        a.evaluate("(el) => el._openBlockSheet(el._block('treino00001'))")
        m = caixa(lambda: a.locator(".sheet .add-time").click())
        check(m == ["MM Barlow", True], f"{tag}: a caixa da Hora do bloco: a letra do app e o relógio ({m})")
        m = caixa(lambda: a.locator(".sheet .dur-pick .pick", has_text="Outro tempo").click())
        check(m[0] == "MM Barlow", f"{tag}: a do Outro tempo, na letra do app ({m})")
        fecha()
        vai("/config/opcoes")
        m = caixa(lambda: a.locator("select.time-select").first.evaluate("(s) => window.__selectSheet.open(s)"))
        check(m == ["MM Barlow", True], f"{tag}: a dos Períodos do dia: a letra do app e o relógio ({m})")

        # ---- os cantos e a chave dos 8 apps (1.121.0; o dono: "Igualar nos 8"), no claro e no escuro
        cantos = lambda sel: sorted(set(a.evaluate("(el, s) => [...el.renderRoot.querySelectorAll(s)].filter((x) => x.getClientRects().length).map((x) => getComputedStyle(x).borderRadius)", sel)))
        # as chaves como estão e, de novo, com a primeira virada (a prévia abre com todas ligadas)
        CHAVES = """(el) => [...el.renderRoot.querySelectorAll('.switch')].filter((x) => x.getClientRects().length).map((x) => { const t = x.querySelector('.track'), q = t.getBoundingClientRect(), b = getComputedStyle(t, '::after');
          return [Math.round(q.width) + 'x' + Math.round(q.height), b.width, b.height, b.left, b.top, b.backgroundColor, x.querySelector('input').checked ? b.transform : ''].join(' '); })"""
        VIRA = "(el) => { const i = [...el.renderRoot.querySelectorAll('.switch input')].find((x) => x.getClientRects().length); i.checked = !i.checked; }"
        chaves = a.evaluate(CHAVES)
        a.evaluate(VIRA)
        pg.wait_for_timeout(400)
        chaves += a.evaluate(CHAVES)
        a.evaluate(VIRA)
        bola = "50x30 24px 24px 3px 3px rgb(255, 255, 255) "
        check(set(chaves) == {bola, bola + "matrix(1, 0, 0, 1, 20, 0)"}, f"{tag}: a chave de 50×30, a bolinha branca de 24 px, a 3 px da borda, que anda 20 ({sorted(set(chaves))})")
        check(cantos(".panel") == ["20px"] and cantos(".select") == ["12px"], f"{tag}: Opções: os cartões com cantos de 20 px e as caixas com 12 ({cantos('.panel')}, {cantos('.select')})")
        vai("/blocos")
        check(cantos(".panel, .shelf-grp") == ["20px"] and cantos(".busca-rapida input") == ["12px"], f"{tag}: Blocos: os cartões com 20 px e a busca com 12 ({cantos('.panel, .shelf-grp')}, {cantos('.busca-rapida input')})")
        a.evaluate("(el) => el._openBlockSheet(el._block('treino00001'))")
        pg.wait_for_timeout(250)
        for nome, sel in (("botões", ".sheet .btn"), ("escolhas", ".sheet .pick, .sheet .seg button"), ("campos", ".sheet .field input[type=text]")):
            check(cantos(sel) == ["12px"], f"{tag}: a janela do bloco: {nome} com cantos de 12 px ({cantos(sel)})")
        fecha()

        check(not errs, f"{tag}: sem erro na página {errs[:2]}")
        ctx.close()
    b.close()

print(f"\n{n_ok} ok, {len(failed)} falharam")
for f in failed:
    print("  FAIL " + f)
sys.exit(1 if failed else 0)
