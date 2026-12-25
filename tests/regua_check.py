# A régua da família (tests/regua.py) no MemorIA: cada tela da prévia com nomes de 60 letras, em 320, 390 e 1280 px, nos dois temas.
import os, sys
from pathlib import Path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from regua import Regua
REPO = Path(Path(__file__).resolve().parent.parent)
URL = os.environ.get("MEMORIA_PREVIEW_URL") or (REPO / "preview" / "memoria-preview.html").as_uri()
vai = lambda p: f"() => {{ const el = document.querySelector('memoria-app'); if (el._sheet) el._closeSheet(true); el._go('{p}'); }}"
abre = lambda js: f"() => {{ const el = document.querySelector('memoria-app'); if (el._sheet) el._closeSheet(true); {js} }}"
# 1.128.1: com o Seu dia todo passado (de manhã, o teste não via a letra apagada)
TARDE = "() => { const el = document.querySelector('memoria-app'); el._now = new Date().setHours(23, 30, 0, 0); }"
TELAS = [("Agora", vai("")), ("Blocos", vai("/blocos")), ("Blocos às 23:30", lambda pg: (pg.evaluate(vai("/blocos")), pg.evaluate(TARDE))), ("Folhas", vai("/buscar")), ("um bloco", lambda pg: (pg.evaluate(vai("/blocos")), pg.wait_for_timeout(300), pg.evaluate("() => { const el = document.querySelector('memoria-app'); el._openPage(el._data.blocks[0].id); }"))),
         ("Categorias", vai("/categorias")), ("Mais", vai("/mais")), ("Gráficos", vai("/graficos")), ("Relatório", vai("/relatorio")), ("Integrações", vai("/config")), ("Opções", vai("/config/opcoes")),
         ("Aparência", vai("/config/aparencia")), ("Dados", vai("/config/dados")), ("Sobre", vai("/sobre")), ("Adicionar", abre("el._addHere(el._view());")), ("Conversa", abre("el._openChat();"))]
erros = Regua(URL, TELAS, pronto="memoria-app .page-title", fora=["Ana", "Beto", "Ana Souza", "Casa"], aceitos=[(r"^toque: .*uso-bar", "as 7 barras do Uso da IA dividem a largura do celular de 320 px")], erro=False).medir()
for e in erros: print("FAIL " + e)
print(f"{len(erros)} FAILED" if erros else "1 checks passed")
sys.exit(1 if erros else 0)
