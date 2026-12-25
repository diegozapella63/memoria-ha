# MemorIA 1.129.0 (o dono: "Levar aos 7", o Salvar sempre à vista): o pé de cada janela da prévia (tests/pe.py), em 390, 320 e 1280 px.
#   python3 tests/pe_check.py [pasta das capturas]
import os, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from pe import Pe

REPO = Path(__file__).resolve().parent.parent
PREVIEW = os.environ.get("MEMORIA_PREVIEW_URL") or (REPO / "preview" / "memoria-preview.html").as_uri()
if len(sys.argv) > 1:
    os.environ["PE_FOTOS"] = sys.argv[1]
    Path(sys.argv[1]).mkdir(parents=True, exist_ok=True)
abre = lambda js: f"async () => {{ const el = document.querySelector('memoria-app'), d = el._data; if (el._sheet) await el._closeSheet(); {js}; await el.updateComplete; }}"
JANELAS = [("Novo bloco", abre("el._openBlockSheet(null)")), ("Ajustes do bloco", abre("el._openBlockSheet(d.blocks.find((b) => b.times && b.times.length) || d.blocks[0])")),
           ("Nova categoria", abre("el._openCategorySheet(null)")), ("Editar categoria", abre("el._openCategorySheet(d.categories[0])")),
           ("Adicionar link", abre("el._openLinkSheet(d.pages[0].id)")), ("Ajustes da folha", abre("const p = d.pages[0]; el._openSheet('pagemenu', { page: p.id, times: ['09:00'], dur: 0, block: p.block })")),
           ("Alterar blocos", abre("el._sel = new Set(d.blocks.slice(0, 3).map((b) => b.id)); el._openBulk(d.blocks)")),
           ("Importar textos", abre("await el._confereTextos([1, 2, 3].map((n) => new File([`Folha ${n}\\n\\nTexto da folha ${n}`], `Bloco ${n}.md`)))")),
           ("Escrever", abre("el._openNew('pick'); el._setForm({ step: 'escrever', result: 'Lista de compras' })")),
           ("Colar mensagem", abre("el._openNew('text')")),
           ("Revisar", abre("el._openNew('pick'); el._setForm({ step: 'review', result: 'Lista de compras' })")),
           ("Ordem dos cartões dos Gráficos", abre("el._openSheet('graficos')")), ("Ordem dos cartões do Relatório", abre("el._openSheet('relatorio')"))]
regua = Pe(PREVIEW, JANELAS, pe=":scope > .sheet-actions", pronto="memoria-app .page-title")
erros = regua.medir()
rolam = sorted({n for (n, w), r in regua.vistos.items() if r.get("alto", 0) > 60})
for e in erros:
    print("FAIL " + e)
if len(rolam) < 3:
    erros.append("poucas")
    print(f"FAIL poucas janelas compridas para medir ({rolam})")
print(f"{len(erros)} FAILED" if erros else f"{len(JANELAS) * 3} checks passed ({len(rolam)} janelas rolam: {', '.join(rolam)})")
sys.exit(1 if erros else 0)
