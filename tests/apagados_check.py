# MemorIA 1.128.0 (as ideias aprovadas): em Dados, os Apagados com o Trazer de volta, o Criar backup sozinho e o Importar que aceita
# .txt e .md (a pessoa confere antes); no ⋯ da folha, as Versões desta folha, com o Desfazer.
#
# Usa a prévia (sem servidor): cd frontend && npm run build, e então
#   python3 tests/apagados_check.py [pasta das fotos]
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


def arquivo(nome, texto, mime="text/plain"):
    return {"name": nome, "mimeType": mime, "buffer": texto if isinstance(texto, bytes) else texto.encode("utf-8")}


# nada passa da largura da janela, e nenhum botão encosta no texto do lado
CABE = """(el) => { const s = el.renderRoot.querySelector('.sheet'), r = s.getBoundingClientRect();
  return s.scrollWidth <= s.clientWidth + 1 && [...s.querySelectorAll('.data-item')].every((i) => { const d = i.firstElementChild, t = d.getBoundingClientRect(), b = i.querySelector('.btn'), q = b && b.getBoundingClientRect();
    return i.getBoundingClientRect().right <= r.right + 1 && t.width > 120 && [...d.children].every((x) => x.scrollWidth <= x.clientWidth + 1) && (!b || q.left >= t.right - 1 || q.top >= t.bottom - 1); }); }"""
# os cartões de Dados: dois por linha no computador, cada linha com a mesma altura, e nenhum sozinho em meia largura
CARTOES = """(el) => { const d = el.renderRoot.querySelector('#dados'), r = el.renderRoot.querySelector('.cfg-pares').getBoundingClientRect(), l = [...d.children].filter((x) => x.offsetHeight).map((x) => x.getBoundingClientRect());
  const linhas = Map.groupBy(l, (x) => Math.round(x.top));
  return [...linhas.values()].map((v) => [v.length, new Set(v.map((x) => Math.round(x.height))).size === 1, Math.abs(v[0].left - r.left) <= 1 && Math.abs(v.at(-1).right - r.right) <= 1]); }"""

with sync_playwright() as p:
    b = p.chromium.launch()
    for w, h, tema in ((390, 844, "light"), (320, 640, "dark"), (1280, 860, "light")):
        fone = w < 700
        tag = f"{w} px"
        ctx = b.new_context(viewport={"width": w, "height": h}, color_scheme=tema, has_touch=fone, is_mobile=fone, device_scale_factor=2 if fone else 1)
        ctx.set_default_timeout(8000)
        pg = ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(PREVIEW)
        a = pg.locator("memoria-app")
        a.locator(".page-title").first.wait_for()
        pg.wait_for_timeout(400)
        sheet, toast = a.locator(".sheet"), a.locator(".toast")
        vai = lambda path: (a.evaluate("(el, p) => el._go(p)", path), pg.wait_for_timeout(350))
        foto = lambda nome: pg.screenshot(path=str(SHOTS / f"{nome}-{w}.png"))

        # ---- Dados: o Criar backup sozinho e os Apagados
        vai("/config/dados")
        chave = a.locator("#dados .switch input[aria-label='Criar backup sozinho']")
        chave.wait_for(state="attached")
        # 1.129.0: ligado de início; guarda só o desligado
        check(chave.is_checked(), f"{tag}: o Criar backup sozinho começa ligado")
        a.locator("#dados .switch-row .switch").click()
        pg.wait_for_timeout(200)
        check(a.evaluate("(el) => el._data.app.backup_auto === false") and not chave.is_checked(), f"{tag}: desligado, fica gravado")
        a.locator("#dados .switch-row .switch").click()
        pg.wait_for_timeout(200)
        check(a.evaluate("(el) => !('backup_auto' in el._data.app)") and chave.is_checked(), f"{tag}: ligado de novo, nada guardado")
        foto("dados")
        # 1.129.2: pouco espaço livre, o backup sozinho espera e a tela diz; desligado, nada a dizer
        pouco = a.locator("#dados .data-note", has_text="O backup sozinho está parado: há menos de 2 GB livres no Home Assistant. Libere espaço.")
        check(pouco.count() == 0, f"{tag}: com espaço, nenhum aviso")
        a.evaluate("(el) => { el._backups = { ...el._backups, sem_espaco: true }; el.requestUpdate(); }")
        pouco.wait_for()
        check(a.locator("#dados .btn.primary", has_text="Criar backup").is_enabled(), f"{tag}: com pouco espaço, o botão continua valendo")
        foto("dados-sem-espaco")
        a.locator("#dados .switch-row .switch").click()
        pouco.wait_for(state="detached")
        a.locator("#dados .switch-row .switch").click()
        pouco.wait_for()
        a.evaluate("(el) => { const { sem_espaco, ...b } = el._backups; el._backups = b; el.requestUpdate(); }")
        pouco.wait_for(state="detached")
        linhas = a.evaluate(CARTOES)
        check([x[0] for x in linhas] == ([1] * 7 if fone else [2, 2, 2, 1]) and all(x[1] and x[2] for x in linhas), f"{tag}: os cartões de Dados alinhados ({linhas})")
        a.evaluate("(el) => { el._administra = () => false; el.requestUpdate(); }")
        pg.wait_for_timeout(200)
        linhas = a.evaluate(CARTOES)
        check([x[0] for x in linhas] == ([1] * 4 if fone else [2, 2]) and all(x[1] and x[2] for x in linhas), f"{tag}: e também para quem não administra o Home Assistant ({linhas})")
        a.evaluate("(el) => { delete el._administra; el.requestUpdate(); }")
        pg.wait_for_timeout(200)
        card = a.locator("#apagados")
        card.locator(".btn").click()
        sheet.locator(".sheet-note", has_text="Nada apagado nos últimos 30 dias.").wait_for()
        check(True, f"{tag}: sem nada apagado, a janela diz")
        a.evaluate("(el) => el._closeSheet()")
        pg.wait_for_timeout(300)
        # 1.129.4: a lista que não veio: o porquê, e o Tentar de novo na mesma janela
        for quem, abre, lista in (("backups", "_openBackups", ".data-item, .sheet-note"), ("versions", "_openVersions", ".data-item, .sheet-note"), ("apagados", "_openApagados", ".sheet-note")):
            a.evaluate("(el, k) => { el.api[k] = async () => { throw new Error('Falhou'); }; }", quem)
            a.evaluate("(el, k) => el[k]()", abre)
            veio = sheet.locator(".nao-veio")
            veio.wait_for()
            pg.wait_for_timeout(350)  # a janela acaba de crescer
            m = veio.evaluate("""(n) => { const b = n.querySelector('.btn'), r = b.getBoundingClientRect(), s = n.closest('.sheet').getBoundingClientRect(), d = n.getBoundingClientRect();
              return { frase: n.querySelector('p').textContent, alto: r.height, larg: Math.round(d.width - r.width), pc: Math.round(r.width), dentro: r.left >= s.left && r.right <= s.right, vao: Math.round(r.top - n.querySelector('p').getBoundingClientRect().bottom) }; }""")
            check(m["frase"] == "O MemorIA não respondeu." and m["dentro"] and m["alto"] == 50 and m["vao"] == 12 and (m["larg"] == 0 if fone else m["pc"] == 280), f"{tag}: {quem}: sem resposta, a janela diz o porquê ({m})")
            foto(f"nao-veio-{quem}")
            a.evaluate("(el, k) => { delete el.api[k]; }", quem)
            veio.locator(".btn").click()
            sheet.locator(lista).first.wait_for()
            check(veio.count() == 0 and a.evaluate("(el) => el._sheet") == quem, f"{tag}: {quem}: o Tentar de novo traz a lista na mesma janela")
            a.evaluate("(el) => el._closeSheet()")
            pg.wait_for_timeout(300)

        ids = a.evaluate("""async (el) => { const bs = el._blocks(), f = el._pagesOf(bs[0].id).find((x) => x.text.trim());
          const o = await el.api.saveBlock({ name: 'Festa de aniversário da Maria Aparecida', color: 'rosa' }); await el.api.savePage({ block: o.id, text: 'Convidados' }); await el.api.savePage({ block: o.id, text: 'Bolo' });
          await el.api.deletePage(f.id); await el.api.deleteBlock(o.id); return { folha: f.id, texto: f.text, bloco: o.id, nome: bs[0].name }; }""")
        pg.wait_for_timeout(200)
        card.locator(".btn").click()
        itens = sheet.locator(".data-item")
        itens.first.wait_for()
        linhas = [x.replace("\n", " | ") for x in itens.locator("> div").all_inner_texts()]
        check(len(linhas) == 2 and linhas[0].startswith("Festa de aniversário da Maria Aparecida") and "Bloco com 2 folhas · " in linhas[0], f"{tag}: o bloco apagado, com as folhas e quando ({linhas})")
        check(f"| {ids['nome']} · " in linhas[1], f"{tag}: a folha diz de que bloco é ({linhas[1]})")
        check(a.evaluate(CABE), f"{tag}: a lista cabe na janela")
        foto("apagados")
        itens.nth(1).get_by_role("button", name="Trazer de volta").click()
        toast.filter(has_text=f"Folha de volta ao bloco {ids['nome']}").wait_for()
        check(a.evaluate("(el, i) => el._page(i.folha)?.text === i.texto", ids), f"{tag}: a folha voltou igual")
        pg.wait_for_function("() => document.querySelector('memoria-app').renderRoot.querySelectorAll('.sheet .data-item').length === 1")
        itens.first.get_by_role("button", name="Trazer de volta").click()
        toast.filter(has_text="Bloco de volta aos blocos").wait_for()
        toast.get_by_role("button", name="Ver").click()
        pg.wait_for_timeout(500)
        check(a.evaluate("(el, i) => el._path === '/bloco/' + i.bloco && el._pagesOf(i.bloco).length === 2 && !el._sheet", ids), f"{tag}: o Ver do aviso abre o bloco, com as 2 folhas")

        # ---- Versões desta folha
        a.evaluate("(el, i) => el._openPage(el._page(i.folha).block, i.folha)", ids)
        pg.wait_for_timeout(500)
        a.evaluate("(el) => el._openPageMenu()")
        opc = sheet.locator(".page-opts")
        opc.wait_for()
        ver = opc.locator(".menu-row", has_text="Versões desta folha")
        if not ver.is_visible():
            opc.locator(".flabel").click()
        ver.click()
        versoes = sheet.locator(".versao")
        versoes.first.wait_for()
        check(versoes.count() == 2 and "Fermento" in versoes.first.locator(".versao-txt").inner_text(), f"{tag}: as versões mostram o texto de cada uma")
        check(a.evaluate(CABE), f"{tag}: as versões cabem na janela")
        foto("versoes")
        versoes.first.get_by_role("button", name="Voltar a").click()
        toast.filter(has_text="Folha como estava em ").wait_for()
        check(a.evaluate("(el, i) => el._page(i.folha).text === i.texto + '\\n☐ Fermento\\n☐ Canela em pó' && !el._sheet", ids), f"{tag}: a folha voltou ao texto daquele dia")
        toast.get_by_role("button", name="Desfazer").click()
        pg.wait_for_timeout(300)
        check(a.evaluate("(el, i) => el._page(i.folha).text === i.texto", ids), f"{tag}: o Desfazer volta ao texto de agora")

        # ---- Importar arquivos de texto
        vai("/config/dados")
        entra = a.locator("#mm-import")
        entra.set_input_files([arquivo("Receitas.md", "# Receitas da Ana\n\n## Bolo de cenoura\n- [ ] Cenoura\n- [x] Ovos\n\n## Pudim\nLeite\n"), arquivo("Lista de compras.txt", "P\u00e3o\nLeite".encode("cp1252"))])
        itens.first.wait_for()
        linhas = [x.replace("\n", " | ") for x in itens.locator("> div").all_inner_texts()]
        check(linhas == ["Receitas da Ana | 2 folhas · Bolo de cenoura, Pudim", "Lista de compras | 1 folha · Pão"], f"{tag}: a janela mostra o que vai entrar ({linhas})")
        check(a.evaluate(CABE), f"{tag}: a janela do Importar cabe")
        foto("textos")
        antes = a.evaluate("(el) => el._blocks().length")
        sheet.get_by_role("button", name="Trazer 2 blocos").click()
        toast.filter(has_text="2 blocos novos, com 3 folhas").wait_for()
        check(a.evaluate("(el, n) => el._blocks().length === n + 2 && el._data.pages.some((p) => p.text === 'Bolo de cenoura\\n☐ Cenoura\\n☑ Ovos')", antes), f"{tag}: os blocos entram ao lado dos outros")
        toast.get_by_role("button", name="Ver").click()
        pg.wait_for_timeout(300)
        check(a.evaluate("(el) => el._path") == "/blocos", f"{tag}: o Ver do aviso abre os Blocos")
        for nomes, aviso in (([arquivo("foto.txt", b"\x89PNG\x00\x01")], "“foto.txt” não é um arquivo de texto."), ([arquivo("branco.txt", " \n")], "Nenhum texto nesses arquivos."),
                             ([arquivo("a.txt", "a"), arquivo("b.json", "{}", "application/json")], "Escolha um backup sozinho ou só arquivos de texto.")):
            entra.set_input_files(nomes)
            toast.filter(has_text=aviso).wait_for()
            check(not a.evaluate("(el) => el._sheet"), f"{tag}: {aviso}")
        entra.set_input_files([arquivo("casa.json", "{}", "application/json")])
        sheet.locator(".sheet-head", has_text="Importar arquivo?").wait_for()
        check(True, f"{tag}: um .json pergunta antes de trocar tudo, como sempre")
        check(not errs, f"{tag}: nenhum erro na tela {errs}")
        ctx.close()
    b.close()

print(f"{n_ok} ok, {len(failed)} com falha" + (": " + "; ".join(failed) if failed else ""))
sys.exit(1 if failed else 0)
