# MemorIA 1.73.3 (o dono, com o print de um caderno em Blocos: "ao lado inferior direito colocar botão para abrir a edição
# do bloco, pensar também no modo lista para mostrar isso"): o lápis (Editar bloco) em cada caderno, embaixo à direita, na
# altura dos horários e sem cobrir nenhum; na Lista e nas linhas do Buscar, no fim da linha, antes da seta. O toque abre o
# Ajustes do bloco daquele bloco e não abre o bloco; o toque no resto do caderno e da linha continua abrindo. Fica no Tab;
# no Selecionar do Buscar, não há. 390 px (escuro), 320 px (claro) e o computador (1280 px, a lista em duas colunas).
#
# Usa a prévia (sem servidor): cd frontend && npm run build, depois
#   python3 tests/lapis_check.py [pasta das capturas]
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


# cada caderno: o lápis à vista, dentro da capa, no canto de baixo à direita, centrado na altura dos horários e sem cobrir
# nenhum deles
CAPAS = """(el) => [...el.renderRoot.querySelectorAll('.shelf .capa')].map((c) => {
  const cv = c.querySelector('.cover').getBoundingClientRect(), l = c.querySelector('.lapis');
  if (!l) return [c.querySelector('.sticker b').textContent.trim(), 'sem lápis'];
  const r = l.getBoundingClientRect(), cs = getComputedStyle(l);
  const chips = [...c.querySelectorAll('.when span')].map((s) => s.getBoundingClientRect());
  const ultima = chips[chips.length - 1];
  const vista = r.width >= 28 && r.height >= 28 && cs.display !== 'none' && cs.visibility === 'visible';
  const canto = r.right <= cv.right && r.right >= cv.right - 14 && r.bottom <= cv.bottom && r.bottom >= cv.bottom - 14;
  const altura = Math.abs((r.top + r.bottom) / 2 - (ultima.top + ultima.bottom) / 2) <= 4;
  const livre = chips.every((s) => s.right <= r.left || s.bottom <= r.top);
  return [c.querySelector('.sticker b').textContent.trim(), vista, canto, altura, livre, l.getAttribute('aria-label'), l.tabIndex];
})"""
# cada linha (Lista e Buscar): o lápis à vista, dentro da linha, à direita, antes da seta, sem cobrir o nome
LINHAS = """(el, sel) => [...el.renderRoot.querySelectorAll(sel)].map((w) => {
  const row = w.querySelector('.block-row'), rr = row.getBoundingClientRect(), l = w.querySelector('.lapis');
  if (!l) return [row.querySelector('.label').textContent.trim(), 'sem lápis'];
  const r = l.getBoundingClientRect(), ch = row.querySelector('.chev').getBoundingClientRect(), g = row.querySelector('.grow').getBoundingClientRect();
  const cs = getComputedStyle(l);
  const vista = r.width >= 34 && r.height >= 34 && cs.display !== 'none' && cs.visibility === 'visible';
  // 1.121.0: até 360 px o nome usa a linha toda, e o lápis fica embaixo dele
    const nome = row.querySelector('.label').getBoundingClientRect(), estreita = innerWidth <= 360;
    const lugar = r.right <= ch.left && r.top >= rr.top && r.bottom <= rr.bottom && (estreita ? r.top >= nome.bottom - 2 : r.right >= ch.left - 20 && r.left >= g.right - 1);
  const meio = estreita || Math.abs((r.top + r.bottom) / 2 - (rr.top + rr.bottom) / 2) <= 2;
  return [row.querySelector('.label').textContent.trim(), vista, lugar, meio, l.getAttribute('aria-label'), l.tabIndex];
})"""


def texts(loc):
    return [" ".join(t.split()) for t in loc.all_inner_texts()]


with sync_playwright() as p:
    b = p.chromium.launch()
    for scheme, w, h in (("dark", 390, 844), ("light", 320, 700), ("light", 1280, 900)):
        tag = f"{scheme} {w}px"
        movel = w < 1000
        ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=2 if movel else 1, color_scheme=scheme, has_touch=movel, is_mobile=movel)
        # 1.117.0: na primeira vez, no celular, os Filtros, o Agrupar por e o Ver como começam fechados: aqui, abertos
        ctx.add_init_script("try{for(const k of ['blocos.filtros','buscar.filtros','blocos.agrupar-fechado','blocos.ver-fechado','buscar.agrupar.fechado'])if(localStorage.getItem('memoria.'+k)===null)localStorage.setItem('memoria.'+k,'false')}catch(e){}")
        ctx.set_default_timeout(8000)
        # Blocos sem grupos (Nenhum), em Capas
        ctx.add_init_script("try{localStorage.setItem('memoria.blocos.agrupar','\"nenhum\"')}catch(e){}")
        pg = ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(PREVIEW)
        a = pg.locator("memoria-app")
        a.locator(".page-title").first.wait_for()
        pg.wait_for_timeout(400)
        a.evaluate("(el) => el._go('/blocos')")
        pg.wait_for_timeout(500)
        view = lambda: a.evaluate("(el) => el._view().name")
        sheet = a.locator(".sheet")

        # ---- nos cadernos
        capas = a.evaluate(CAPAS)
        nomes = [c[0] for c in capas]
        check(len(capas) >= 3 and all(c[1:] == [True, True, True, True, "Editar bloco", 0] for c in capas), f"{tag}: o lápis em cada caderno, embaixo à direita, na altura dos horários ({capas})")
        pg.screenshot(path=str(SHOTS / f"lapis-{scheme}-{w}-capas.png"))
        alvo = nomes[1]
        a.locator(".shelf .capa", has_text=alvo).locator(".lapis").click()
        sheet.wait_for()
        pg.wait_for_timeout(300)
        titulo = sheet.locator(".sheet-head h3").inner_text().strip()
        nome = sheet.locator("input[type=text]").first.input_value()
        check(titulo == "Ajustes do bloco" and nome == alvo, f"{tag}: o lápis abre o Ajustes de {alvo} ({titulo}, {nome})")
        check(view() == "shelf", f"{tag}: e não abre o bloco ({view()})")
        pg.screenshot(path=str(SHOTS / f"lapis-{scheme}-{w}-ajustes.png"))
        pg.go_back()
        pg.wait_for_timeout(400)
        check(sheet.count() == 0 and view() == "shelf", f"{tag}: o Voltar fecha a janela e fica em Blocos")
        a.locator(".shelf .capa", has_text=alvo).locator(".cover .sticker").click()
        pg.wait_for_timeout(500)
        check(view() == "block", f"{tag}: o toque no caderno continua abrindo o bloco")
        pg.go_back()
        pg.wait_for_timeout(500)

        # ---- na Lista
        a.locator(".agrupar .ver-seg button", has_text="Lista").click()
        pg.wait_for_timeout(400)
        linhas = a.evaluate(LINHAS, ".shelf-list .bl-linha")
        check(len(linhas) == len(nomes) and all(l[1:] == [True, True, True, "Editar bloco", 0] for l in linhas), f"{tag}: na Lista, o lápis no fim de cada linha, antes da seta ({linhas})")
        bordas = a.evaluate("(el) => [...el.renderRoot.querySelectorAll('.shelf-list .bl-linha > .block-row')].map((r) => getComputedStyle(r).borderTopWidth)")
        # 1.103.0: o Agrupar por Nenhum é um grupo só, e no computador o grupo fica em duas colunas, sem as linhas (1.70.1)
        if w >= 1000:
            check(bordas and all(x == "0px" for x in bordas), f"{tag}: no computador, o grupo em duas colunas, sem as linhas ({bordas})")
        else:
            check(bordas[0] == "0px" and all(x == "1px" for x in bordas[1:]), f"{tag}: a linha fina entre os blocos, sem a de cima ({bordas})")
        pg.screenshot(path=str(SHOTS / f"lapis-{scheme}-{w}-lista.png"))
        a.locator(".shelf-list .bl-linha", has_text=alvo).locator(".lapis").click()
        sheet.wait_for()
        pg.wait_for_timeout(300)
        check(sheet.locator("input[type=text]").first.input_value() == alvo and view() == "shelf", f"{tag}: na Lista, o lápis abre o Ajustes, não o bloco")
        sheet.locator(".sheet-head button[aria-label=Fechar]").click()
        pg.wait_for_timeout(400)
        a.locator(".shelf-list .bl-linha", has_text=alvo).locator(".block-row .label").click()
        pg.wait_for_timeout(500)
        check(view() == "block", f"{tag}: o toque na linha continua abrindo o bloco")
        pg.go_back()
        pg.wait_for_timeout(500)
        if not movel:
            # 1.118.0: com o Procurar à vista, a lista sai do Tab (o dono: "o tab não pode navegar dentro deles e sim somente ir para a próxima"); a seta do lado vai da linha para o lápis dela
            a.locator(".shelf-list .bl-linha").first.locator(".block-row").focus()
            pg.keyboard.press("ArrowRight")
            foco = a.evaluate("(el) => { const f = el.renderRoot.activeElement; return f ? f.className : ''; }")
            check("lapis" in foco, f"{tag}: a seta do lado vai da linha para o lápis dela ({foco})")
            pg.keyboard.press("Tab")
            foco = a.evaluate("(el) => { const f = el.renderRoot.activeElement; return f && f.closest('.bl-linha') ? f.className : ''; }")
            check(not foco, f"{tag}: e o Tab sai da lista ({foco})")
        a.locator(".agrupar .ver-seg button", has_text="Capas").click()
        pg.wait_for_timeout(300)

        # ---- em Folhas, sem o lápis (1.121.0: são as folhas); no Selecionar de Blocos, em Lista, também não
        a.locator("nav .tab", has_text="Folhas").click() if movel else a.evaluate("(el) => el._go('/buscar')")
        pg.wait_for_timeout(500)
        check(a.locator(".folha").count() >= 1 and a.locator(".page .lapis").count() == 0, f"{tag}: em Folhas, sem o lápis")
        a.evaluate("(el) => { el._go('/blocos'); el._setShelfView('lista'); }")
        pg.wait_for_timeout(500)
        busca = a.evaluate(LINHAS, ".shelf-list .bl-linha")
        check(len(busca) >= 1 and all(l[1:] == [True, True, True, "Editar bloco", 0] for l in busca), f"{tag}: em Blocos, o lápis em cada linha ({busca})")
        if a.locator("[data-sel-start]").count():
            a.locator("[data-sel-start]").click()
            pg.wait_for_timeout(300)
            check(a.locator(".shelf-list .lapis").count() == 0 and a.locator(".shelf-list .block-row.selr").count() >= 1, f"{tag}: no Selecionar, o lápis some")
            a.locator(".sel-head .icon-btn").click()
            pg.wait_for_timeout(300)
        check(not errs, f"{tag}: no page errors {errs[:2]}")
        ctx.close()

    # ---- na Tela cheia não há lápis (como os três pontinhos da folha)
    ctx = b.new_context(viewport={"width": 1280, "height": 900}, color_scheme="dark")
    # 1.117.0: na primeira vez, no celular, os Filtros, o Agrupar por e o Ver como começam fechados: aqui, abertos
    ctx.add_init_script("try{for(const k of ['blocos.filtros','buscar.filtros','blocos.agrupar-fechado','blocos.ver-fechado','buscar.agrupar.fechado'])if(localStorage.getItem('memoria.'+k)===null)localStorage.setItem('memoria.'+k,'false')}catch(e){}")
    ctx.set_default_timeout(8000)
    ctx.add_init_script("try{localStorage.setItem('memoria.blocos.agrupar','\"nenhum\"')}catch(e){}")
    pg = ctx.new_page()
    pg.goto(PREVIEW)
    a = pg.locator("memoria-app")
    a.locator(".page-title").first.wait_for()
    a.evaluate("(el) => el._go('/blocos')")
    pg.wait_for_timeout(400)
    # o atributo full (o que a Tela cheia põe no app), lido logo depois de pôr, antes de o app desenhar de novo
    vis = a.evaluate("async (el) => { await el.updateComplete; const n = el.renderRoot.querySelectorAll('.lapis').length; el.setAttribute('full', ''); const v = [...el.renderRoot.querySelectorAll('.lapis')].filter((l) => getComputedStyle(l).display !== 'none').length; el.removeAttribute('full'); return n > 0 ? v : -1; }")
    check(vis == 0, f"Tela cheia: nenhum lápis à vista ({vis})")
    ctx.close()
    b.close()

print(f"\n{n_ok} checks passed" + (f", {len(failed)} FAILED:" if failed else ""))
for f in failed:
    print("  - " + f)
print(f"screenshots in {SHOTS}")
sys.exit(1 if failed else 0)
