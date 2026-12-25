"""MemorIA 1.122.0: no computador, o botão ao lado do nome recolhe a barra do lado para só os ícones das telas (o dono: "os menus dos 8 apps com opção de
retrair o menu da direita quando aberto em tela grande"), a tela ganha a largura e o aparelho lembra. No celular, nada muda.
Na prévia, com a casa inventada dela."""
import os
import sys
import tempfile
from pathlib import Path

from playwright.sync_api import sync_playwright

REPO = Path(__file__).resolve().parent.parent
PREVIEW = os.environ.get("MEMORIA_PREVIEW_URL") or (REPO / "preview" / "memoria-preview.html").as_uri()
SHOTS = Path(sys.argv[1] if len(sys.argv) > 1 else os.environ.get("MEMORIA_SHOTS", Path(tempfile.gettempdir()) / "memoria-shots"))
SHOTS.mkdir(parents=True, exist_ok=True)
TELA = ".page"
MEDE = """(lado) => { const c = lado.getBoundingClientRect(), b = lado.querySelector('.side-dobra'), t = b.getBoundingClientRect();
  const ve = (e) => !!e && e.getClientRects().length > 0 && e.getBoundingClientRect().width > 2;
  const links = [...lado.querySelectorAll('.side-link')].map((a) => { const m = a.getBoundingClientRect(), i = a.querySelector('svg').getBoundingClientRect(), s = a.querySelector('.side-badge'), q = s && s.getBoundingClientRect(), n = a.querySelector('span:not(.side-badge)');
    return { nome: n.textContent.trim(), ve: ve(n), dica: a.getAttribute('title') || '', reto: Math.abs(i.left + i.width / 2 - m.left - m.width / 2) <= 1, selo: !q || !q.width || (q.width >= 18 && q.right <= c.right) }; });
  return { larg: Math.round(c.width), nome: b.getAttribute('aria-label'), dica: b.title, tab: b.tabIndex, dentro: t.left >= c.left && t.right <= c.right, links,
    resto: [...lado.children].filter((e) => !e.matches('.side-alto, .side-nav') && ve(e)).length, rola: lado.scrollWidth > lado.clientWidth }; }"""
passou, falhou = 0, []


def check(cond, label):
    global passou
    print(("PASS " if cond else "FAIL ") + label, flush=True)
    if cond:
        passou += 1
    else:
        falhou.append(label)


def main():
    with sync_playwright() as p:
        b = p.chromium.launch()
        for tag in ("light", "dark"):
            ctx = b.new_context(viewport={"width": 1280, "height": 860}, color_scheme=tag)
            pg = ctx.new_page()
            pg.set_default_timeout(8000)
            erros = []
            pg.on("pageerror", lambda e: erros.append(str(e)))
            pg.goto(PREVIEW)
            lado = pg.locator("memoria-app .side")
            lado.locator(".side-link").first.wait_for(); pg.wait_for_timeout(500)
            a = lado.evaluate(MEDE)
            antes = pg.locator(TELA).first.evaluate("e => e.getBoundingClientRect().width")
            check((a["larg"], a["nome"], a["dica"], a["tab"], a["dentro"]) == (272, "Recolher o menu", "Recolher o menu", -1, True), f"{tag}: aberta, com o botão ao lado do nome, fora do Tab ({a['larg']}, {a['nome']}, {a['tab']})")
            check(all(x["ve"] and not x["dica"] for x in a["links"]) and a["resto"] > 0, f"{tag}: os nomes à vista e, embaixo, a lista ({a['resto']})")
            lado.locator(".side-dobra").click(); pg.wait_for_timeout(300)
            f = lado.evaluate(MEDE)
            check((f["larg"], f["nome"], f["tab"], f["dentro"], f["resto"], f["rola"]) == (72, "Abrir o menu", -1, True, 0, False), f"{tag}: recolhida, só os ícones ({f['larg']}, {f['nome']}, resto {f['resto']}, rola {f['rola']})")
            check([x["nome"] for x in f["links"]] == [x["nome"] for x in a["links"]] and len(f["links"]) >= 5, f"{tag}: as mesmas telas ({[x['nome'] for x in f['links']]})")
            check(all((x["ve"], x["dica"], x["reto"], x["selo"]) == (False, x["nome"], True, True) for x in f["links"]), f"{tag}: cada ícone no meio, com o nome na dica ({[x for x in f['links'] if not x['reto'] or not x['selo'] or x['ve'] or x['dica'] != x['nome']]})")
            depois = pg.locator(TELA).first.evaluate("e => e.getBoundingClientRect().width")
            check(depois - antes == 200, f"{tag}: a tela ganha a largura ({antes} → {depois})")
            pg.screenshot(path=f"{SHOTS}/lado-curto-{tag}.png")
            pg.reload(); lado.locator(".side-link").first.wait_for(); pg.wait_for_timeout(400)
            f = lado.evaluate(MEDE)
            check(f["larg"] == 72, f"{tag}: o aparelho lembra ({f['larg']})")
            lado.locator('.side-link[title="Mais"]').click(); pg.wait_for_timeout(300)
            check(lado.locator('[aria-current="page"]').get_attribute("title") == "Mais", f"{tag}: o ícone leva à tela")
            lado.locator(".side-dobra").click(); pg.wait_for_timeout(300)
            a = lado.evaluate(MEDE)
            check(a["larg"] == 272 and a["resto"] > 0, f"{tag}: aberta de novo ({a['larg']})")
            # 1.123.0 (o dono, com a lista de ideias: "Os 8 juntos / Pode fazer essa sessão inteira"): a tecla «/» leva ao Procurar
            # da tela; sem ele, ao das Folhas
            foco = "() => { const a = document.querySelector('memoria-app').shadowRoot.activeElement; return a ? [a.getAttribute('aria-label'), a.value] : null; }"
            pg.keyboard.press("/"); pg.wait_for_timeout(400)
            f = pg.evaluate(foco)
            check(f == ["Procurar nas folhas", ""], f"{tag}: a tecla / leva ao Procurar das Folhas ({f})")
            pg.keyboard.type("a/b")
            check(pg.evaluate(foco) == ["Procurar nas folhas", "a/b"], f"{tag}: escrevendo, a barra é uma letra")
            pg.keyboard.press("Control+a"); pg.keyboard.press("Delete")
            pg.evaluate("document.querySelector('memoria-app').shadowRoot.activeElement.blur()"); pg.wait_for_timeout(100)
            check(pg.is_visible(".search-box kbd"), f"{tag}: a dica no campo vazio")
            lado.locator(".side-link", has_text="Blocos").click(); pg.wait_for_timeout(400)
            pg.evaluate("document.querySelector('memoria-app').shadowRoot.activeElement?.blur()")  # a tela abre com o cursor no Procurar
            pg.keyboard.press("/")
            f = pg.evaluate(foco)
            check(f == ["Procurar bloco", ""] and not pg.is_visible("#busca-blocos ~ kbd"), f"{tag}: nos Blocos, ao Procurar deles ({f})")
            pg.evaluate("document.querySelector('memoria-app').shadowRoot.activeElement.blur()")
            pg.set_viewport_size({"width": 390, "height": 844}); pg.wait_for_timeout(200)
            check(not pg.is_visible("#busca-blocos ~ kbd"), f"{tag}: no celular, sem a dica")
            check(not lado.is_visible() and not erros, f"{tag}: no celular, sem a barra do lado ({erros})")
            ctx.close()
        b.close()


main()
print(f"{passou} checks passed" if not falhou else f"{len(falhou)} FALHAS: {falhou}")
raise SystemExit(1 if falhou else 0)
