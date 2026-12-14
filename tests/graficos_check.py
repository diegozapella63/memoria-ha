# MemorIA 1.104.0 (o dono: «gráficos que realmente importam, que tragam coisas boas ou ruins»): Mais › Gráficos. Os 4
# números do alto (o ruim em vermelho), os gráficos na ordem (Blocos parados primeiro, Hábito de escrita com o calendário,
# Abrem sozinhos sem escrita, Checklists abertos há muito tempo, Ritmo de escrita, Quem escreve), Abrir e Arquivar num bloco
# parado (com Desfazer), Mudar o horário e Tirar o horário num bloco que abre sozinho (com Desfazer), um item velho que
# abre a folha, o diário parado em vermelho e o Quem escreve juntando dados. 390 e 320 px, claro e escuro, e 1280 px.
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
BLOCO = "(el, id) => { const b = el._data.blocks.find((x) => x.id === id); return b ? { archived: !!b.archived, periods: b.periods || [], times: b.times || [] } : null; }"
TOAST = "(el) => { const t = el.renderRoot.querySelector('.toast'); return t ? t.textContent.replace(/\\s+/g, ' ').trim() : ''; }"
OVER = "(el) => { const p = el.renderRoot.querySelector('.graf-page'); return [document.documentElement.scrollWidth - innerWidth, p.scrollWidth - p.clientWidth]; }"
CUT = "(el) => [...el.renderRoot.querySelectorAll('.graf-acoes .btn')].filter((b) => b.scrollWidth > b.clientWidth + 1).map((b) => b.textContent.trim())"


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
        check(ids == ["mg-resumo", "mg-parados", "mg-habito", "mg-abrem", "mg-checklists", "mg-ritmo", "mg-pessoas"], f"{tag}: os gráficos na ordem ({ids})")
        nums = a.evaluate(Q, "#mg-resumo .graf-kpi")
        check(len(nums) == 4 and "Parados" in nums[0] and "Sem escrever" in nums[1], f"{tag}: os 4 números ({nums})")
        check(a.locator("#mg-resumo .graf-kpi.ruim[data-n=parados]").count() == 1, f"{tag}: Parados em vermelho (um bloco há 120 dias)")
        check(a.locator("#mg-resumo .graf-kpi .graf-kpi-ic svg").count() == 4, f"{tag}: o ícone em cada número")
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

        # ---- Abrem sozinhos, sem escrita; Checklists; Quem escreve
        check(a.evaluate(Q, "#mg-abrem .graf-bar-name")[:1] == ["Alongamento"], f"{tag}: o bloco que abre de manhã e ninguém escreve ({a.evaluate(Q, '#mg-abrem .graf-bar-name')})")
        check(a.evaluate(Q, "#mg-abrem .graf-acoes .btn")[:2] == ["Mudar o horário", "Tirar o horário"], f"{tag}: Mudar o horário e Tirar o horário")
        itens = a.evaluate(Q, "#mg-checklists .graf-bar-name")
        check(itens[:1] == ["Comprar fubá"], f"{tag}: o item aberto mais velho primeiro ({itens})")
        check(a.evaluate(Q, "#mg-checklists .graf-bar-det")[:1] == ["Receitas antigas"], f"{tag}: o bloco do item embaixo")
        quem = a.evaluate(Q, "#mg-pessoas .graf-bar-name")
        check(quem == ["Ana", "Beto"], f"{tag}: quem escreve, do registro ({quem})")
        check(a.locator("#mg-ritmo .graf-col").count() == 6, f"{tag}: o ritmo dos 6 meses")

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

        a.locator("#mg-abrem .graf-bar-row").first.get_by_role("button", name="Mudar o horário").click()
        pg.wait_for_timeout(500)
        check(a.evaluate("(el) => el._sheet") == "block", f"Mudar o horário: os Ajustes do bloco ({a.evaluate('(el) => el._sheet')})")
        pg.screenshot(path=str(SHOTS / "graficos-mudar-horario.png"))
        pg.keyboard.press("Escape")
        pg.wait_for_timeout(500)
        if a.evaluate("(el) => el._sheet"):
            a.evaluate("(el) => el._closeSheet()")
            pg.wait_for_timeout(400)
        a.locator("#mg-abrem .graf-bar-row").first.get_by_role("button", name="Tirar o horário").click()
        pg.wait_for_timeout(600)
        check(a.evaluate(BLOCO, "alonga00001") == {"archived": False, "periods": [], "times": []}, f"Tirar o horário: não abre mais sozinho ({a.evaluate(BLOCO, 'alonga00001')})")
        check(a.evaluate(TOAST).startswith("O bloco não abre mais sozinho"), f"Tirar o horário: o aviso ({a.evaluate(TOAST)})")
        check("Alongamento" not in a.evaluate(Q, "#mg-abrem .graf-bar-name"), "Tirar o horário: sai do gráfico")
        a.locator(".toast").get_by_role("button", name="Desfazer").click()
        pg.wait_for_timeout(600)
        check(a.evaluate(BLOCO, "alonga00001")["periods"] == ["manha"], "Desfazer: a manhã de volta")

        a.locator("#mg-checklists .graf-bar-row").first.click()
        pg.wait_for_timeout(700)
        v = a.evaluate("(el) => el._view()")
        check(v.get("name") == "block" and v.get("id") == "receitas001", f"o item velho abre a folha dele ({v})")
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
        check(not errs, f"as ações sem erros {errs}")
        ctx.close()
    b.close()

print(f"\n{n_ok} ok, {len(failed)} falharam")
if failed:
    for f in failed:
        print("  -", f)
    sys.exit(1)
