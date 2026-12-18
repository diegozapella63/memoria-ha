# MemorIA 1.112.0 (o dono: "se eu clico em expandir, o scroll sobe e some o uso da ia, tendo que ir no scroll de novo, pq?
# parece um bug geral nos apps"): o título do cartão tocado fica no mesmo lugar da tela, no meio e no fim da página (o
# sempular.js, o mesmo do ResolvIA e do EconomIA; o modelo é o cr_sempular da CronologIA). No fim da página, fechar encurta a
# página: a folga embaixo segura o título, e sai quando o cartão abre de novo. Computador e celular.
#
# Usa a prévia (sem servidor): cd frontend && npm run build, depois
#   python3 tests/sempular_check.py
import os, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

REPO = Path(__file__).resolve().parent.parent
PREVIEW = os.environ.get("MEMORIA_PREVIEW_URL") or (REPO / "preview" / "memoria-preview.html").as_uri()

n_ok, failed = 0, []


def check(c, label):
    global n_ok
    print(("PASS " if c else "FAIL ") + label, flush=True)
    if c:
        n_ok += 1
    else:
        failed.append(label)


SEL = ".panel.dobra > .mais-head"
# a caixa que rola em volta dos cartões (a mesma conta do sempular.js), e os títulos à vista
JS = """window.__sp = { caixa(h) { for (let n = h; n; ) { n = n.parentElement || (n.parentNode && n.parentNode.host) || null;
    if (!n || n === document.body || n === document.documentElement) break; const o = getComputedStyle(n).overflowY;
    if ((o === 'auto' || o === 'scroll') && n.scrollHeight > n.clientHeight) return n; } return document.scrollingElement; },
  heads(el, sel) { return [...el.renderRoot.querySelectorAll(sel)].filter((h) => h.getBoundingClientRect().height > 0); },
  rola(el, sel) { const h = this.heads(el, sel)[0]; const p = this.caixa(h); return [Math.round(p.scrollTop), Math.round(p.scrollHeight - p.clientHeight)]; },
  calmo(el, sel) { return new Promise((ok) => { let ant = '', iguais = 0, n = 0; const olha = () => { const H = this.heads(el, sel);
    const p = H.length ? this.caixa(H[0]) : document.scrollingElement;
    const agora = p.scrollHeight + ':' + p.scrollTop + ':' + H.map((x) => Math.round(x.getBoundingClientRect().top)).join(',');
    iguais = agora === ant ? iguais + 1 : 0; ant = agora; if (iguais >= 4 || ++n > 80) ok(iguais >= 4); else setTimeout(olha, 120); }; olha(); }); } };"""
TOPO = "(el, i) => Math.round(window.__sp.heads(el, '" + SEL + "')[i].getBoundingClientRect().top)"
FOLGA = "() => { const f = window.semPular._estado().folga; return f ? f.px : 0; }"

with sync_playwright() as p:
    b = p.chromium.launch()
    erros, folgas = [], []
    for w, h, path in ((1150, 800, "/config/integracoes"), (1150, 800, "/graficos"), (390, 844, "/config/integracoes")):
        ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=1, has_touch=w < 1000)
        ctx.set_default_timeout(8000)
        pg = ctx.new_page()
        pg.on("pageerror", lambda e: erros.append(str(e)))
        pg.goto(PREVIEW)
        a = pg.locator("memoria-app")
        a.locator(".page-title").first.wait_for()
        pg.evaluate(JS)
        a.evaluate("(el, p) => el._go(p)", path)
        pg.wait_for_timeout(400)
        a.evaluate("(el, s) => window.__sp.calmo(el, s)", SEL)
        nome = f"{path} {w}px"

        def tocar(i):
            x, y = a.evaluate("(el, [s, i]) => { const r = window.__sp.heads(el, s)[i].getBoundingClientRect(); return [r.left + 24, r.top + r.height / 2]; }", [SEL, i])
            alvo = a.evaluate("(el, [s, i, x, y]) => { const t = el.renderRoot.elementFromPoint(x, y); return !!t && window.__sp.heads(el, s)[i].contains(t); }", [SEL, i, x, y])
            check(alvo, f"{nome}: o título {i} está à vista, nada por cima dele")
            pg.mouse.click(x, y)
            pg.wait_for_timeout(1100)  # o título fica preso por 1 s
            a.evaluate("(el, s) => window.__sp.calmo(el, s)", SEL)

        n = a.evaluate("(el, s) => window.__sp.heads(el, s).length", SEL)
        check(n >= 3, f"{nome}: cartões que fecham ({n})")
        # no meio da página: fechar e abrir não mexe o título
        i = n // 2
        a.evaluate("(el, [s, i]) => window.__sp.heads(el, s)[i].scrollIntoView({ block: 'center' })", [SEL, i])
        a.evaluate("(el, s) => window.__sp.calmo(el, s)", SEL)
        y0 = a.evaluate(TOPO, i); tocar(i)
        y1 = a.evaluate(TOPO, i); tocar(i)
        y2 = a.evaluate(TOPO, i)
        check(abs(y1 - y0) < 2 and abs(y2 - y0) < 2, f"{nome}: no meio, fechar e abrir sem pular ({y0}, {y1}, {y2})")
        # no fim da página: o último cartão aberto à vista
        a.evaluate("(el, s) => { const p = window.__sp.caixa(window.__sp.heads(el, s)[0]); p.scrollTop = p.scrollHeight; }", SEL)
        a.evaluate("(el, s) => window.__sp.calmo(el, s)", SEL)
        r0 = a.evaluate("(el, s) => window.__sp.rola(el, s)", SEL)
        vis = a.evaluate("""(el, s) => window.__sp.heads(el, s).map((h, i) => [i, h.getBoundingClientRect(), h.parentElement.classList.contains('fechada')])
          .filter(([, r, f]) => !f && r.top > 60 && r.bottom < innerHeight - 40).map(([i]) => i)""", SEL)
        check(r0[0] >= r0[1] - 1 and bool(vis), f"{nome}: no fim da página ({r0}), um cartão aberto à vista ({vis})")
        if vis:
            k = vis[-1]
            y0 = a.evaluate(TOPO, k); tocar(k)
            y1 = a.evaluate(TOPO, k); f1 = pg.evaluate(FOLGA); r1 = a.evaluate("(el, s) => window.__sp.rola(el, s)", SEL)
            tocar(k)
            y2 = a.evaluate(TOPO, k); f2 = pg.evaluate(FOLGA)
            check(abs(y1 - y0) < 2 and abs(y2 - y0) < 2, f"{nome}: no fim, fechar e abrir sem pular ({y0}, {y1}, {y2})")
            # no computador, os cartões em duas colunas: fechar um nem sempre encurta a página (aí não precisa de folga)
            curta = r1[1] - f1 < r0[0] - 1
            folgas.append(f1)
            check((f1 > 0) == curta and f2 == 0, f"{nome}: a folga embaixo só quando a página encurta, e sai quando o cartão abre ({f1}, {f2}; {r0}, {r1})")
        ctx.close()
    check(any(folgas), f"a folga segurou o título no fim da página em algum caso ({folgas})")
    check(not erros, f"sem erro na página ({erros[:3]})")
    b.close()

print(f"{n_ok} checks passed" if not failed else f"{n_ok} passed, {len(failed)} FAILED: {failed}")
sys.exit(1 if failed else 0)
