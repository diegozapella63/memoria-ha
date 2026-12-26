# Instruções para quem for mexer neste repositório (pessoas ou IAs)

> Leia também o `PADROES.md`: os padrões da família, iguais em todos os apps. Este arquivo diz o que é só deste app e como cada padrão é feito aqui. O que mudou em cada versão (o pedido do dono e os nomes das funções) está no `HISTORICO.md`: procure nele (grep) antes de mexer numa parte; a versão nova entra no fim dele.

MemorIA é um app (add-on) do Home Assistant com blocos de anotações em forma de caderno: blocos que abrem sozinhos num período do dia ou num horário exato, folhas com horário próprio (trechos), categorias, de quem é cada bloco, arquivar, Relatório em PDF, leitura por IA, Falar e Conversar. Faz parte de uma família de apps do mesmo dono, que conversam entre si pelo Home Assistant:

| App | Repositório | O que é |
|---|---|---|
| MemorIA | `diegozapella63/memoria-ha` (este) | blocos de anotações |
| CronologIA | `diegozapella63/cronologia-ha` | calendário, rotinas, remédios, placar (mostra o trecho de agora daqui) |
| ResolvIA | `diegozapella63/resolvia-ha` | listas de tarefas, pontos, repetição |
| InventarIA | `diegozapella63/inventario-ha` | inventário da casa |
| GerencIA | `diegozapella63/gerencia-ha` | finanças |
| CorrerIA | `diegozapella63/correria-ha` | o WhatsApp, o Claude e o Gemini: usa as ferramentas daqui |

O Home Assistant instala direto do GitHub (`repository.yaml` + `memoria/config.yaml`), a partir da branch `main`. Por isso o JavaScript gerado da interface fica no repositório: o que está em `main` é o que os usuários recebem.

## Estrutura

```
memoria/config.yaml            versão e opções do app
memoria/CHANGELOG.md           o que mudou em cada versão (o HA mostra ao atualizar)
memoria/DOCS.md                manual do usuário (aba Documentação no HA)
memoria/rootfs/app/server.js   servidor (Node 22, sem dependências: só módulos do Node)
memoria/rootfs/app/lib/        regras: store.js (dados), schedule.js (períodos, horários e o Agora), writing.js, report.js e
                               pdf.js (Relatório), ferramentas.js e correria.js (CorrerIA), integracao.js (CronologIA)...
memoria/rootfs/app/www/        interface já gerada (não editar à mão)
frontend/src/                  código da interface (Lit): memoria-app.js, salvar.js (escrever e salvar as folhas), folhas.js (a tela Folhas), styles.js e os
                               arquivos iguais aos dos outros apps
preview/memoria-preview.html   prévia gerada pelo build, abre sem servidor
dev/fake-ha.mjs                Home Assistant simulado para desenvolver e testar
tests/                         testes (ver tests/README.md)
tools/prints_readme.py         refaz as capturas do README (docs/*.png) pela prévia
```

Como rodar no computador: README.md, em **Desenvolvimento**.

## Checklist de toda mudança

1. `git pull --rebase` antes de começar: outras sessões (pessoas ou IAs) também publicam aqui.
2. Implementar. Servidor: só módulos nativos do Node. Interface: Lit, em `frontend/src`. A prévia usa a mesma tela com o servidor imitado em `frontend/preview/mock-api.js`: se a mudança depende do servidor, imite lá.
3. Gerar a interface: `cd frontend && npm install && npm run build`. Faça commit também de `memoria/rootfs/app/www/memoria.js` e `preview/memoria-preview.html`.
4. Testar: `tests/run.sh` (servidor; `--cobertura` mede a cobertura, que fica acima de 95% das linhas) e as conferências visuais ligadas à mudança (`tests/e2e/run.sh nome ...`, ou todas). Toda mudança ou bug corrigido vem com o teste dele (ver tests/README.md).
5. Subir a versão num lugar só, `memoria/config.yaml` (`version:`), e rodar o build: ele escreve `memoria/rootfs/app/lib/version.js` (o servidor) e a prévia (o `tests/version.test.mjs` confere). Correção = patch (1.17.1 → 1.17.2); novidade = minor (1.17.x → 1.18.0).
6. `memoria/CHANGELOG.md`: nova seção no topo, em português, do ponto de vista de quem usa (o que mudou na tela, não no código).
7. `memoria/DOCS.md` quando muda o comportamento ou aparece algo novo; `README.md` quando muda a lista do que o app tem.
8. Commit em `main` com mensagem em português ("MemorIA 1.17.0: ..."), `git pull --rebase` e push no ramo `pronto` (`git push origin HEAD:pronto`): o `main` anda sozinho quando a imagem do app está guardada (`PADROES.md`, **Toda mudança**). O GitHub roda todos os testes a cada push (aba Actions).

## Arquivos iguais em todos os apps

A lista fica em `tools/iguais.py` e as regras, em **Arquivos iguais** e **Os apps conversam** do `PADROES.md`.

## Arquivos iguais aos dos outros apps

Ao mudar um, mude nos outros: `frontend/src/selectsheet.js` (as caixas de seleção, igual em todos os apps), `frontend/src/hatema.js` (o fundo e os cartões do tema do Home Assistant, igual em todos os apps), `about.js`, `look.js`, `swipe.js`, `voice.js` e `chat.js` (os do ResolvIA e da CronologIA), `usage-panel.js` e `memoria/rootfs/app/lib/usage.js` (os do ResolvIA) e `memoria/rootfs/app/lib/ws.js`, `ha.js` e `voice.js` (os de `lib/` do ResolvIA). O `lib/pdf.js` é o do ResolvIA (o nome do app vai em `producer`), o `lib/correria.js` é o do ResolvIA e da CronologIA e o `lib/cor-pessoas.js` (1.113.0: o `pessoas` do integracao.json da CronologIA e a pessoa pelo nome) é o da CronologIA e do ResolvIA.

## Como os apps conversam

- **MemorIA → CronologIA**: `share/memoria/integracao.json` e a rota `/api/integracao/agora` (o trecho de agora e os dois próximos de uma pessoa, pelo relógio do celular de quem olha; 1.33.0: `?proximos=N`, até 12, cada horário uma vez só, para a Tela cheia da CronologIA passar de um em um), em `lib/integracao.js`. `texto` vai sem as marcas; desde a 1.32.0, uma folha com negrito, maior ou cor leva também `texto_formatado` (com `**negrito**`, `++maior++` e `{cor:texto}`, cortado no fim de uma linha para não partir uma marca).
- **CronologIA → MemorIA** (1.113.0): o `pessoas [{nome, pet, cor}]` do `share/cronologia/integracao.json` (CronologIA 1.213.0+), cada pessoa e pet de lá com a sua cor, lido pelo `lib/pessoas-cronologia.js` (guardado por 15 s, limpo pelo `lib/cor-pessoas.js`) e levado à tela no `pessoas` do `memoria/bootstrap` e do `memoria/people`; a tela acha a pessoa pelo nome inteiro sem acento, senão pelo primeiro nome de uma pessoa só, e pinta os botões de pessoa (sem achar, o botão neutro). **InventarIA → MemorIA**: cada cômodo do `/api/integracao/comodos` com `cor` (um id da paleta de 12; fora dela, sem cor), guardado pelo `lib/inventario.js`.
- **CorrerIA → MemorIA**: o contrato de todos os apps da família (ver o CONTRATO.md do CorrerIA); os detalhes daqui estão no README.md, em **Como os apps conversam**. 1.104.0: a ferramenta `indicadores` (`graficos: true` traz as séries dos Gráficos; os ids no DOCS.md) e o «Diário parado» com `tom: "atrasado"` no `agora`. 1.108.0: a central do CorrerIA (o `share/correria/central.json`): o Claude e o Gemini de lá nas caixas da IA e o pedido por `POST <url><gerar.rota>`, tudo no `lib/correria.js` (`centrais`, `gerar`, `gerarDados`, o caminho único de toda chamada à IA).

## Como o dono gosta (interface)

- Tudo em português do Brasil, sem palavras em inglês na tela.
- **Menos é mais**: textos curtos, sem explicar o óbvio, sem avisos repetidos.
- Botões lado a lado com o mesmo tamanho e alinhados; nada torto nem cortado.
- **Mais** é um menu, não uma tela de ajustes: **Categorias**, **Gráficos**, **Relatório**, **Configurações** (no computador, com a barra lateral à vista, Gráficos e Relatório ficam só nela; abas Integrações, Dados, Aparência, Opções) e, por último, **Sobre** (o mesmo dos outros apps). O Voltar do celular, o **‹ Mais** e arrastar para a direita voltam ao menu.
- O que depende da IA respeita o interruptor **Usar IA**; o que depende de uma integração só aparece com ela ligada.
- Em http (sem https) não há câmera nem microfone: explicar e oferecer escolher a foto.
- Celular primeiro (390 px; nada passa da largura em 320 px); com 1000 px ou mais (fora da Tela cheia), a barra lateral da família no lugar da barra de baixo (`_renderSide`: o `appicon.js`, as telas, a busca `.side-busca`, os blocos do De quem é de Blocos e a versão; o Adicionar fica no alto, à direita, `.add-top`, desde a 1.63.0; as janelas no meio; o `tests/lateral_check.py` confere); tema claro e escuro.
- Relatórios (a página e o PDF, iguais em todos os apps): o cabeçalho dos apps, os números, os gráficos e, no fim, a marca da CorrerIA Code como no **Sobre**. O app do Home Assistant no Android não imprime: o PDF é feito pelo servidor e baixado (**Baixar PDF**).
- **Inativos no fim, recolhidos**: o que está inativo, cancelado, encerrado, arquivado ou ignorado de propósito (por uma opção, como Nunca considerar) fica numa seção no fim da lista, recolhida por padrão, com o nome e a contagem (ex.: **Arquivados**, 3 blocos); abre num toque. Vale para todos os apps da família. Aqui: os blocos arquivados, em **Arquivados** no fim de **Blocos** (`_renderArchived`); nas **Folhas** (antes Buscar), com **Incluir arquivados**, depois dos outros; no Relatório, no fim da escolha do bloco (`<optgroup>` Arquivados (N)).
- **Caixas de seleção no visual do app**: nenhuma janela nativa do celular. Toda caixa de seleção abre pelo selectsheet.js; sugestões de texto (no lugar do `<datalist>`) e horários (sem AM/PM) também no visual do app; a caixa fechada igual aos outros campos (altura, cantos, seta), no claro e no escuro. Aqui: o `selectsheet.js` vem primeiro no `main.js` e no `preview.js` (e em `www/selectsheet.js` na página do Relatório), com `select:not([multiple]) { pointer-events: none }` no `styles.js` (Shadow DOM); a caixa fechada é a classe `.select`; horários por `_timeSelect` (de meia em meia hora) e `_timePicker` (a hora e depois os minutos), nunca `<input type="time">`.
- Dados de exemplo e de testes sempre inventados (Ana, Beto): nunca blocos, folhas ou nomes reais do dono.

**Padrão da família**: as regras de todos os apps estão no `PADROES.md` (igual nos 8 repositórios; leia antes de mexer). Como cada uma é feita aqui:
- Contrair e expandir: `_applyFolds` (a cada render, em todo `.panel > .mais-head`) e `_toggleFold`; a chave é o id do cartão, o `data-card` ou o título, em `memoria-fechadas` no localStorage. Os ícones: `PAGE_IC` (o título das telas), `sheetIc` (o das janelas), `confirmIc` (as confirmações) e o `lbl-ic` antes do título de cada opção e campo; o `tests/secoes_check.py` confere.

Aqui não há aviso no celular (o componente Quem recebe/Testar no meu celular não se aplica). `panel_admin: false` no `config.yaml` fica como está: todas as pessoas da casa usam os blocos, não só os administradores; só quem administra o Home Assistant importa, restaura e apaga tudo (1.120.0: `soQuemAdministra` no `server.js`, `lib/administra.js`; na tela, `_administra`). A barra em `_renderNav`; o menu em `_moreRows`; as abas em `_configTabs`; Integrações em `_renderConfig` (os outros apps: nenhum ainda; o CronologIA lê o `share/memoria/integracao.json` sozinho); o Uso da IA é o `usage.js`/`usage-panel.js` do ResolvIA (iguais lá: ao mudar, mude nos dois); a paleta em `frontend/src/util.js` (`PALETTE`), `lib/store.js` (`COLORS`, `paletteColor`: uma cor de antes vira a mais próxima ao abrir) e `lib/report.js`; a Cor do dia em `look.js` (`colorOfDay`).

## Regras deste app

O que o dono pediu e ainda vale só aqui (entre parênteses, a versão de origem; o detalhe no `HISTORICO.md`):

- A **Tela cheia** só liga no **Agora** (o botão fica só lá, com o nome ao lado do ícone); ligada, vale também dentro do bloco, mas sem o lápis de editar bloco e sem o ⋯ da folha, e o botão **Sair** fica fixo no alto à direita (1.74.2, 1.70.0, 1.73.3)
- A Tela cheia é uma opção em **Configurações › Opções** (cartão Modo de ver, `app.full_off`; `tela_cheia` no `opcoes`/`mudar_opcoes`); numa instalação nova, `app.sensor = false`, `app.owners_off = true` e a Tela cheia desligada; casa antiga sem a chave fica como estava (1.67.0, 1.57.0)
- Apagar uma **categoria** em uso por algum bloco (arquivado também) não apaga: ela fica inativa (`inactive`, `store.removeCategory`), e **Mais › Categorias** tem os cartões **Ativas** e **Inativas** (este começa fechado); em uso nenhum, apaga de verdade. A categoria do bloco se escolhe só entre as ativas, e criar uma com o nome de uma inativa a ativa de novo (1.100.0)
- **Ajustes do bloco** abre só pelo lápis de **Blocos** (capa e lista, fora da Tela cheia) e, num arquivado, pelo cartão dele; na tela do bloco não há botão de ajustes nem linha "Abre sozinho"; **Arquivar** é uma chave dentro de **Opções** da janela, com explicação (1.73.3, 1.74.2, 1.80.0)
- **Folhas** (antes Buscar; o caminho `/buscar` continua) mostra as folhas, e não os blocos, da mais nova para a mais antiga (`folhas.js`): a lista inteira, sem Ver mais; as primeiras 200 desenhadas e o resto entrando sozinho perto do fim, sem a tela pular; a contagem, o Procurar e o End valem para todas. O **Selecionar** só existe em **Blocos**, em **Lista**; o círculo de marcar é o primeiro item da linha (esquerda, antes do ícone); o **Abrir tudo** fica ao lado do **Procurar** (1.121.0, 1.98.0, 1.77.0, 1.81.0, 1.73.2)
- O nome de cada linha, em toda lista (o bloco, a folha, a categoria, a pessoa, também na barra lateral), sai inteiro: sem «…» e sem limite de linhas (1.121.0)
- **Blocos**: o botão **Novo bloco** só aparece com a casa sem nenhum bloco (o resto é o + principal); **Nova categoria** em **Categorias** idem, só com a lista vazia; o dono do bloco novo é a pessoa escolhida no Filtros de Blocos (1.61.1, 1.62.1, 1.66.0)
- **Blocos** e **Folhas** agrupam por Nenhum, Categoria, De quem é, Horário (só Blocos), e (com o InventarIA ligado) Cômodo e Equipamento; "Nenhum" é um grupo só chamado **Blocos** ou **Folhas** (para ter o Abrir tudo), e é o de início em Folhas; **Ver como** é Capas ou Lista; a lista, no computador, fica em duas colunas dentro de cada grupo, sem linhas entre os grupos; em Capas, a partir de 1100 px, os grupos com até três capas ficam lado a lado (1.51.0, 1.62.0, 1.86.0, 1.103.0, 1.70.1, 1.119.0)
- **O que se escreve numa folha nunca se perde** (1.119.0): tudo passa pelo `frontend/src/salvar.js` (`SalvarMixin`); o texto vai com o de onde a pessoa partiu (`antes`), e o servidor junta (`lib/juntar.js`); marcar uma caixa manda só a linha (`memoria/page/check`); sem conexão, fica no aparelho (`memoria.nao-salvo`); a folha ou o bloco apagado em outro aparelho não leva o que foi escrito aqui (vira uma folha nova); o que não cabe numa folha segue em outra (`dividirTexto`)
- **Uma folha comprida não trava a tela** (1.120.0): o editor escondido atrás dela não quebra linha (`.ink.behind`), o caderno em duas páginas mede só as primeiras `LINHAS_ESQ` linhas, o `_fitPad` só grava a altura quando ela muda, e o aviso de baixo conta só o tempo em que a tela responde (`daquiA`); o `tests/folha-comprida.test.mjs` conta isso, sem relógio
- O **pé das janelas** (`.sheet > .sheet-actions`: Adicionar, Salvar, a lixeira) fica preso embaixo: é sempre o último da janela, e nada vem depois dele (1.127.0)
- **Apagar** uma folha ou um bloco passa sempre pelo `store.deletePage` e pelo `store.deleteBlock`, que põem a cópia em **Dados › Apagados** (30 dias, `/data/apagados.json`); as versões de cada folha ficam em `/data/folhas_antes.json` (`lib/guardados.js`), fora do `memoria.json`, dos backups do app e das Versões anteriores (1.128.0)
- As **capas** têm todas o mesmo tamanho: a letra do nome diminui (`_fitCapas`: 25, 22, 20; para uma palavra que nem assim cabe, até 14), em até três linhas, e só quebra entre palavras (1.119.0)
- As fileiras de escolhas saem do `ESCOLHAS_CSS` (`util.js`), pela largura do campo: até a borda, sem vão no fim; o botão que sobra ocupa a linha toda (1.119.0)
- O **Relatório** é uma tela própria (`/relatorio`, como no InventarIA, com a barra lateral à vista), não uma janela; a Categoria e o Bloco ficam no **Filtros** (o de Blocos), com o **Baixar PDF** sempre à vista, e o título só no alto da tela (1.119.0); sem **Usar categorias** não mostra a escolha nem a categoria dos blocos, e sem **Controle por pessoa** não mostra o dono nem o **Quem escreve** (1.73.0, 1.55.1, 1.104.0)
- **Gráficos** só com o que diz bom ou ruim (o ruim em `--rv-late`), na ordem Blocos parados, Hábito de escrita, Listas por marcar há muito tempo, Ritmo de escrita e Quem escreve (1.108.2: o Abrem sozinhos, sem escrita só no `indicadores`), com o **Filtros** de Folhas (`_whoField`, `_renderArquivados`; 1.119.0); tudo sai do `lib/graficos.js` (`memoriaGraficosStats`, `cartoesMemoria`, `numerosMemoria`), o mesmo para a tela, o Relatório (página e PDF) e a ferramenta `indicadores`; contagem parada (maiores, palavras, por categoria, por período) não volta; o **Quem escreve** é ruim com a escrita caindo para menos da metade ou uma pessoa só escrevendo numa casa com mais gente (`quemSinal`) (1.104.0, 1.107.0)
- Chave desligada some também do CorrerIA e da Conversa: `listTools(recursosDe(app))` tira as ferramentas, os campos e as frases (`FRASES`), o `callTool` recusa, e o `recursos` do `correria.json` diz o que está ligado (`categorias`, `comodos`, `equipamentos`, `bens`, `ia`, `notebook`); chave nova que liga uma parte do app entra nos três (1.105.0)
- Lista de compras (1.130.0): o MemorIA só pede ao EconomIA pela rota e pela chave do `share/economia/integracao.json`, com o MemorIA no `compras_de`; só os nomes dos produtos vão, nunca o texto da folha. A leitura da folha (`lib/ingredientes.js`) é sem IA e serve à tela e à ferramenta: uma medida nova entra no `MEDIDA`, com um caso no `tests/compras.test.mjs`.
- Cardápio da semana (1.131.0): o que vai em cada dia fica no bloco (`menu`), gravado um dia por vez pela rota `memoria/cardapio/dia`; o `block/save` só muda a chave `cardapio`. As contas são do `lib/cardapio.js`, nunca refeitas na tela.
- Fotos na folha (1.132.0): o texto guarda só a marca `[Foto <id>]`; quem mostra ou manda o texto de uma folha para fora passa pelo `semFotos` ou pelo `linksToText`. O arquivo fica em `/data/fotos` e só sai pelo `Fotos.limpa`.
- Só eu vejo (1.133.0): o bloco com `so` só existe para aquele login. O que a tela pede usa `vistos(store.data, uid)`; o que sai para outro app, sensor ou IA de fora usa o `fora` (`deFora`), nunca o `store`. Só o backup e as versões leem tudo.
- Gemini Notebook (1.106.0): o MemorIA só escreve na pasta dele (`share/memoria/notebook/entrada/`, o contrato da pasta no CONTRATO.md do CorrerIA) e só lê o `share/correria/notebook/estado.json`; nenhuma chave do Google aqui. `lib/notebook.js` (o Markdown, as partes de 1 MB, o status e o «Mandar de novo quando mudar» semanal com sha256); a linha só aparece com o CorrerIA ligado e `conectado: true`; só texto, nunca anexos
- Procurar (Folhas, Blocos, a barra lateral e o `memoria_buscar`) acha todas as palavras em qualquer ordem, a frase exata primeiro (`achou` e `ondeAchou` do `lib/writing.js`, `temTudo` do `busca.js`) (1.119.0)
- **Seu dia** (em **Blocos**, um grupo como os outros, com o ícone e quantos horários) segue a busca e os filtros (1.119.0): o horário que já passou fica apagado, com o nome riscado e o ✓ verde, mesmo sem horário ativo; as capas mostram o número de folhas, não os horários (1.81.0, 1.82.0, 1.95.2)
- No **Agora**, a linha do tempo mostra 4 cartões com uma seta entre um e o seguinte (nunca depois do último); o `ahead` do `lib/integracao.js` continua com 3 (1.73.4)
- Espiando outro horário no **Agora**, o Voltar do celular volta para o horário de agora (uma entrada só no histórico), não sai do app (1.46.5)
- **Modo de ver** da casa (Caderno ou **Rolar**, em Opções): o Rolar nunca vale na Tela cheia; em Rolar toda folha tem o ⋯ e um toque numa folha parada a abre ali mesmo (1.43.0, 1.46.5)
- A tela do bloco: acima do nome só a categoria e de quem é (sem contagem de folhas nem papel); o ícone do bloco fica entre o Voltar e o nome; o nome do bloco não é obrigatório (vazio vira "Novo bloco"), o da categoria é (1.42.0, 1.81.0, 1.72.0)
- **Adicionar** (bloco, categoria, folha pelo Colar mensagem/Falar) só diz **Adicionar** ao criar e **Salvar** ao editar; o **Adicionar e abrir outro** existe na Nova folha (Escrever e Revisar), no Novo bloco, na Nova categoria e no Adicionar link, e na janela de outro app avisa o adicionado sem fechar (1.89.1, 1.102.0, 1.103.0, 1.103.3)
- Na janela **Nova folha**, o botão **Escrever** fica dentro do campo dobrável **No bloco**; a janela da folha não mostra "escrita/editada em" e tem Opções (Adicionar link, Copiar texto) e o Apagar menor à esquerda do Salvar (1.95.1, 1.82.0, 1.67.0)
- A **Hora** das janelas aceita digitar um horário; a duração de um bloco aberto é qualquer valor de 5 em 5 minutos, de 5 a 1440 (`durOk`), e **Outro tempo** abre horas e minutos (1.50.0)
- O **Onde** do bloco (Nenhum, Casa, Bens) só existe com **Bens do InventarIA** ligado; o Cômodo e o Equipamento só com a integração do InventarIA ligada; a ordem dos blocos não tem ferramenta porque não muda na tela (1.87.0, 1.86.0, 1.53.0)
- Ferramentas do CorrerIA: `agora` e `lembretes_hoje` leem a casa toda (sem pessoa; o `agora` não registra uso nem avisa, é lida a cada minuto); `ler_arquivo` respeita o **Usar IA**; ficam só na tela, de propósito: Usar IA e a IA de cada uso, a opção CorrerIA, cor e aparência, restaurar, importar e Começar do zero (1.54.0, 1.71.0, 1.44.0, 1.53.0)
- **Criar sensores** é uma chave só (sem `sensor_ia`); o sensor de IA e o uso da IA só valem com **Usar IA** ligado (1.97.13, 1.53.1)
- O Agora e os trechos que a CronologIA lê não trazem horário já vencido; `?blocos=1` devolve os blocos não arquivados (até 60), cada um com a última folha; as Anotações do InventarIA levam `texto`, `papel` e `letra` da folha (1.97.13, 1.96.0, 1.88.0, 1.89.0)

## Conversa com o dono

Respostas curtas, em português. Ao terminar uma mudança: o que mudou, a versão e se está publicado. Ele usa o app do Home Assistant no Android: pense no Voltar do celular, no teclado e na câmera.
