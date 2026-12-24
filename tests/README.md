# Testes do MemorIA

- `npm test` ou `tests/run.sh` (na raiz): o servidor (`memoria/rootfs/app/lib`: dados, categorias, de quem é e arquivados, o Agora e o sensor, relatório e PDF, exportação, as ferramentas do CorrerIA em `tests/ferramentas.test.mjs`; as caixas de marcar e o texto delas no PDF em `tests/caixas.test.mjs`; o Agora de agora em diante, o Fica no Agora, as marcas do Agora e os trechos para o CronologIA em `tests/agora.test.mjs`; duas pessoas na mesma folha em `tests/juntar.test.mjs`; o que se escreve, sem conexão ou com a folha apagada no meio, em `tests/salvar.test.mjs`; procurar por palavras em `tests/procurar.test.mjs`; o Filtros e as telas sem folha dos Gráficos e do Relatório em `tests/graficos-relatorio.test.mjs`; a folha comprida, contando o que a tela desenha, mede e copia, em `tests/folha-comprida.test.mjs`; os avisos em `tests/tela-1120.test.mjs`; quem administra o Home Assistant em `tests/administra.test.mjs`) e, em `tests/server.test.mjs`, o servidor de verdade com o Home Assistant simulado (também a rota `/api/integracao/ferramentas`, o arquivo `share/memoria/correria.json`, a rota `/api/integracao/agora` com o `share/memoria/integracao.json` e as pessoas da casa, Ana e Beto, com a pessoa de cada login) e em `tests/servidor-1120.test.mjs` (Ana administra e Beto não: importar, restaurar e apagar tudo; os dados que não abriram no Relatório; o Home Assistant que não responde, com o `FAKE_HA_FAIL` do `dev/fake-ha.mjs`), com `node:test`, sem instalar nada. Nunca dependem do relógio real.
- `tests/version.test.mjs`: a versão só no `memoria/config.yaml`; o build a escreve no `lib/version.js` e na prévia.
- `tests/usage.test.mjs`: o Uso da IA (`lib/usage.js`, o mesmo do ResolvIA).
- Conferências visuais na prévia (`preview/memoria-preview.html`, sem servidor), em Python + Playwright
  (`pip install playwright && playwright install chromium`). Gere a prévia antes (`cd frontend && npm run build`):

| Arquivo | O que confere |
|---|---|
| `tests/rolar_check.py` | Opções › Modo de ver: Caderno ou Rolar (as folhas uma embaixo da outra, a tela rola, o toque abre a folha ali, a Nova folha, o Agora) |
| `tests/mais_check.py` | Mais em menu, Configurações em abas, Voltar, ‹ Mais e arrastar; tema Sistema e Cor do dia |
| `tests/agora_check.py` | Agora: folha com horário de quem é dono, Nada com horário (sem bloco qualquer) e de quem são os blocos com horário; os botões das escolhas do mesmo tamanho; o nome do bloco com a largura toda, sem quebrar palavra |
| `tests/buscar_check.py` | Folhas: as folhas da mais nova para a mais antiga, o Procurar em qualquer ordem (também pelo nome do bloco), De quem é, Categoria, Incluir arquivados, as muitas folhas que entram ao rolar e o Voltar no mesmo lugar; em Blocos, em Lista: Selecionar (e segurar o dedo), Todos e Nenhum, Alterar a categoria e de quem é de dois blocos com Manter de início, Desfazer, o Voltar sai; Nova com Novo bloco |
| `tests/tempo_check.py` | Fica no Agora (1 h no ⋯ da folha: até quando no alto, depois Nada agora com os próximos para espiar, e não a janta até a manhã) e as caixas marcadas no Agora só para aquela vez (a folha não muda, em Blocos aparece como está, no dia seguinte começa limpa) |
| `tests/ordem_check.py` | A fileira do alto do Agora: o horário de agora primeiro e os dois próximos (depois da meia-noite também), com o relógio da página acertado pelo teste; espiar não muda a ordem; o dia inteiro em Blocos › Seu dia |
| `tests/arquivar_check.py` | Arquivar bloco: fora da estante, do Agora, da Nova e do Buscar (Incluir arquivados, e então depois dos outros), Arquivados no fim de Blocos, Desfazer e Desarquivar |
| `tests/dono_check.py` | De quem é: Todos ou uma pessoa da casa (ou o nome escrito, sem as pessoas), o Agora e o Seu dia de quem usa, "de Beto" na estante; o filtro De quem em Blocos e no Buscar |
| `tests/opcoes_check.py` | Mais › Configurações › Opções › Blocos: Usar categorias e Controle por pessoa (ligados de início), o que some com cada um desligado e volta ao ligar |
| `tests/vista_check.py` | Blocos em blocos ou em lista: a escolha rápida no alto, a lista, o filtro de categoria nela e a escolha guardada |
| `tests/categorias_check.py` | Mais › Categorias, a categoria no bloco (com Nova ali mesmo) e o filtro em Blocos |
| `tests/correria_check.py` | Mais › Configurações › Integrações › CorrerIA: desligado por padrão, sem depender do Usar IA, e quem usou por último |
| `tests/conversa_check.py` | Falar (com um microfone simulado) e Conversar com a IA, a chave Usar IA e o microfone sem https |
| `tests/caixas_check.py` | Caixa de marcar e Pronto no alto da folha (sem os Emojis, 1.21.0): a linha vira item e deixa de ser, Enter faz o próximo item e acaba a lista; escrevendo, o Pronto no lugar do número e um toque sai da escrita; fora da escrita, um toque marca como feito (riscado) e desmarca, salvo; 390 e 320 px, claro e escuro |
| `tests/campos_check.py` | os campos de texto que aumentam e guardam o tamanho no aparelho (`textareas.js`, igual em todos os apps; a folha do caderno e a Conversa ficam de fora) e o Verificar de novo na largura do cartão no celular (250 px no computador) |
| `tests/links_check.py` | links nas folhas: etiquetas, abrir fora, tocar no texto para escrever, Adicionar link e Buscar |
| `tests/relatorio_check.py` | Mais › Relatório pelo servidor (sobe o `dev/fake-ha.mjs` e o servidor com a casa inventada de `tests/fixtures/casa.mjs`): cabeçalho, os números e os gráficos dos Gráficos, o Filtros com a Categoria e o Bloco, escolhas guardadas, Baixar PDF, Voltar e a casa sem folhas |
| `tests/notebook_check.py` | Mandar ao Gemini Notebook (1.106.0) nas Opções do Ajustes do bloco, com um estado do CorrerIA inventado pela página: escondido sem o CorrerIA ou sem conexão (e no Novo bloco), o botão, os status (na fila, enviado, erro em vermelho, já estava igual), a chave «Mandar de novo quando mudar» desligada de início e salva no bloco, e some ao desconectar; 390 px claro e escuro e 1280 px |
| `tests/graficos_check.py` | Mais › Gráficos (1.104.0), com blocos velhos inventados postos pela página: o Filtros igual ao de Folhas, os 3 números (o ruim em vermelho; nenhuma palavra partida, nenhum vão), as telas sem folha, a ordem dos gráficos, Abrir e Arquivar num bloco parado, Mudar e Tirar o horário (com Desfazer), o calendário do hábito, o item velho que abre a folha, o diário parado e o Quem escreve juntando dados; 390 e 320 px, claro e escuro, e 1280 px |
| `tests/about_check.py` | Mais › Sobre (o mesmo dos outros apps) e a versão igual em todos os lugares |
| `tests/secoes_check.py` | o padrão da família (1.23.0): ícone em cada título de tela, janela, opção, campo e botão; sem linha entre as opções; a IA e o CorrerIA num quadro embaixo da chave; a seta nas abas que não cabem; cada seção contrai e expande, guardado no aparelho; 390 e 320 px, claro e escuro |
| `tests/selects_check.py` | as caixas de seleção no visual do app (`frontend/src/selectsheet.js`) |
| `tests/horarios_check.py` | os horários no visual do app, sem o relógio do celular nem AM/PM: Períodos do dia numa caixa igual às outras (de meia em meia hora), Horário exato e Escolher horário (a hora e depois os minutos), o X e o Voltar; nenhum campo nativo de hora ou data nem `<datalist>` nas telas; 390 e 320 px, claro e escuro |
| `tests/agrupar_check.py` | Blocos › Agrupar (Categoria, De quem é, Horário, Nenhum; Capas ou Lista), os grupos que fecham, o Filtros e o Procurar de Blocos, as duas colunas no computador |
| `tests/alturas_check.py` | uma altura só, 50 px: botões, campos, caixas de seleção e escolhas em botões, nas Configurações e no Adicionar, no celular e no computador |
| `tests/atalho_check.py` | Mais › Configurações › Opções › Atalho no celular: o caminho do painel com Copiar e os passos do app do Home Assistant |
| `tests/bloco_check.py` | a tela do bloco não rola (a folha ocupa o que sobra), também no computador, em várias alturas de janela; os campos do Novo bloco e do Ajustes do bloco que fecham pelo título, com o escolhido ao lado |
| `tests/cheia_check.py` | a Tela cheia: o botão só no Agora (1.74.2), a folha só para ler, a barra de baixo escondida com o Sair, o Esc, as setas que passam as folhas e o Agora da casa |
| `tests/duas_telas_check.py` | nada do que se escreve se perde (1.119.0): duas telas no servidor de verdade (sobe o `dev/fake-ha.mjs` e o servidor), as caixas e o texto ao mesmo tempo, a folha e o bloco apagados no outro aparelho, o Desfazer, a conexão que cai com o app aberto e fechado, e um texto maior que uma folha |
| `tests/filtros_check.py` | a busca e os filtros de Blocos e de Folhas (1.119.0): a casa sem nenhum bloco, os títulos do Filtros, a categoria inativa, os filtros que não deixam nada, o Seu dia com a busca e os filtros, as palavras separadas e nenhuma tela com o nome de uma categoria com o Usar categorias desligado |
| `tests/folhas_check.py` | o caderno aberto numa tela larga: a folha nas duas páginas, escrever nas duas, as setas e o Backspace atravessando a espiral |
| `tests/formato_check.py` | a barra de escrever: Caixa de marcar, Negrito, Cor, Emoji e Pronto; o negrito e a cor numa parte do texto; a folha que volta ao tamanho depois do teclado |
| `tests/janela_check.py` | o Adicionar pelo CorrerIA (1.74.0): o `?novo=<tipo>&janela=1` num quadro da mesma origem, só a janela de cadastro, os avisos pronto, salvo e fechou, e a ordem fechar |
| `tests/lapis_check.py` | o lápis (Editar bloco) em cada caderno e em cada linha da Lista e do Buscar: abre o Ajustes do bloco sem abrir o bloco |
| `tests/lateral_check.py` | a barra lateral do computador (1000 px ou mais): o Adicionar, as telas, os blocos com o Procurar e a versão; sem ela na Tela cheia e abaixo de 1000 px |
| `tests/medidas_check.py` | as medidas da 1.119.0: as capas do mesmo tamanho com o nome inteiro, nenhuma linha de escolhas com vão (o botão que sobra ocupa a linha), os alvos do dedo, os 18 px entre os cartões do Agora, o papel do Rolar e os códigos do negrito e da cor só com o cursor neles |
| `tests/nova_check.py` | a Nova folha não perde o texto (1.119.0): a pergunta ao fechar com algo colado ou corrigido, a mensagem grande demais para a IA, a maior que uma folha, e os vãos do Revisar folha |
| `tests/tema_ha_check.py` | o fundo e os cartões do tema do Home Assistant (`hatema.js`, igual em todos os apps), no claro e no escuro, também mudando com o app aberto; o Começar do zero só para quem administra |

Cada uma aceita a pasta das capturas: `python3 tests/mais_check.py /tmp/capturas`. Todas: `tests/e2e/run.sh` (ou só algumas:
`tests/e2e/run.sh arquivar mais`; as capturas em `$MEMORIA_SHOTS`) ou `tests/visual.sh [pasta]`, que servem a prévia por http
numa porta livre (`MEMORIA_PREVIEW_URL`): aberta como arquivo (file://), o Chromium mais novo nem sempre guarda a escolha
da tela (localStorage) depois de recarregar.

Um clique ou uma leitura que não acha o que procura desiste em 8 s (o `set_default_timeout(8000)` de cada página ou contexto; o padrão do Playwright é 30 s). No GitHub, as conferências rodam em 3 máquinas ao mesmo tempo: `E2E_PARTE=k E2E_PARTES=n tests/e2e/run.sh` roda uma a cada n, a partir da k-ésima.

## Cobertura

`npm run test:coverage` (o GitHub roda a cada push) ou `tests/run.sh --cobertura`: a cobertura de linhas, caminhos (ramos) e
funções do servidor (`memoria/rootfs/app`) e dos arquivos da tela que os testes carregam (`frontend/src`), pela do próprio
Node (`--experimental-test-coverage`, sem instalar nada), com o mínimo de 95% em cada uma (o PADROES.md, «Toda mudança»):
abaixo disso, o GitHub reprova. No Linux, o servidor de verdade do `server.test.mjs` entra junto (ele sai pelo SIGTERM e grava
a cobertura dele); no Windows, o kill mata sem gravar e o `server.js` fica fora da conta. Em 2/12/2026, no Linux: 99,1% das
linhas, 96,0% dos caminhos e 98,5% das funções (sem o servidor, 99,8 · 97,5 · 98,9). `ha.test.mjs`, `ws.test.mjs` e
`voice.test.mjs` são os do ResolvIA (os arquivos são iguais; ao mudar lá, copie). O `memoria-app.js` e o `styles.js` não
entram (nenhum teste de Node os carrega): as conferências visuais acima passam por todas as telas.

Toda mudança ou correção vem com o teste dela. Dados de exemplo sempre inventados (Ana, Beto).
