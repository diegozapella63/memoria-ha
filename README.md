# MemorIA para Home Assistant

![MemorIA](memoria/logo.png)

Um App do Home Assistant com **blocos de anotações em forma de caderno**. Cada bloco pode **abrir sozinho** conforme o período do dia (de manhã um, à tarde outro, à noite outro) ou em **horários exatos** (07h esse, 10h essa folha, 22h esse). Para escrever outra folha, é só **tocar na borda e virar a página**.

<p align="center">
  <img src="docs/agora.png" width="24%" alt="Tela Agora com o bloco da noite">
  <img src="docs/trecho.png" width="24%" alt="Folha com horário próprio às 10h">
  <img src="docs/virar.png" width="24%" alt="Virando a página para uma folha nova">
  <img src="docs/blocos.png" width="24%" alt="Estante com os blocos">
</p>

[![Adicionar o repositório ao Home Assistant](https://my.home-assistant.io/badges/supervisor_add_addon_repository.svg)](https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2Fdiegozapella63%2Fmemoria-ha)

## Instalação

Precisa do Home Assistant 2025.8 ou mais novo.

1. Toque no botão acima. Se preferir, no Home Assistant abra **Configurações → Aplicativos → Loja de aplicativos**, toque no menu **⋮ → Repositórios** e cole:
   ```
   https://github.com/diegozapella63/memoria-ha
   ```
2. Procure **MemorIA** na loja, toque em **Instalar** e depois em **Iniciar**.
3. Ative **Mostrar na barra lateral**.

O Home Assistant baixa o app já montado.

## O que tem

- **Caderno de verdade**: espiral, folhas pautadas, quadriculadas, pontilhadas ou lisas, letra de mão e cor de capa por bloco.
- **Modo de ver**: Caderno (uma folha de cada vez) ou Rolar (as folhas uma embaixo da outra, como um PDF).
- **Virar a página com um toque**: borda direita vai para a próxima folha (ou uma nova, pronta para escrever); borda esquerda volta. Arrastar também vira.
- **Abre sozinho**: cada bloco pode ter períodos (manhã, tarde, noite, com horários de início ajustáveis) e horários exatos.
- **Folhas com horário**: uma folha específica pode aparecer às 10h, por exemplo a pauta de uma reunião.
- **Tela Agora** com o horário de agora e os dois próximos: toque num deles para espiar o que vem depois. Cada horário fica no Agora até o próximo ou pelo tempo escolhido (**Fica no Agora**), e as caixas marcadas ali valem só para aquela vez.
- **Estante de blocos** com o **Seu dia**: os horários de hoje, com o de agora marcado. Os blocos ficam em capas ou em lista, e o **Agrupar** junta por categoria, de quem é ou horário.
- **No computador**: a barra lateral dos outros apps, com as telas e os seus blocos a um toque. O **Procurar** dela acha um bloco pelo nome ou pelo que está escrito. Numa tela larga, o caderno aberto mostra a folha nas duas páginas.
- **Tela cheia** (se você ligar, em **Opções › Modo de ver**): só o caderno, na largura toda, para ler num monitor ou tablet.
- **Categorias** para agrupar os blocos (Trabalho, Casa, Estudos…), com filtro na estante.
- **De quem é** (com o **Controle por pessoa** ligado): um bloco de uma pessoa da casa só abre sozinho no Agora dela; os de Todos, para todo mundo.
- **Só eu vejo**: o diário fica só no seu login. As outras pessoas e os outros apps não veem o bloco.
- **Arquivar bloco**: sai da estante, do Agora e da busca sem apagar nada e fica em **Arquivados**, no fim de Blocos.
- **Gráficos** que dizem o que vai bem ou mal: blocos parados (com Abrir e Arquivar), o hábito de escrita num calendário, as listas por marcar esquecidas, o ritmo do mês e quem escreve.
- **Relatório**, com os mesmos números e gráficos, os blocos e as folhas, na ordem que a casa escolher, e **Baixar PDF** (funciona no app do Home Assistant no celular).
- **No ⋯ da folha**: horário próprio, mover para outro bloco, adicionar link, copiar o texto ou apagar a folha, com Desfazer.
- **Caixas de marcar**: no alto da folha, transforme linhas em itens com caixa para marcar como feito com um toque; escrevendo, **Pronto** sai da escrita num toque.
- **Foto dentro da folha**: o desenho da criança, o quadro de luz ou a receita da avó. Um toque abre em tela cheia, e a foto vai no PDF e no backup.
- **Negrito, letra maior, cores e emojis** na barra de escrever; o Relatório em PDF leva os emojis.
- **Links que abrem com um toque**: endereços na folha viram etiquetas curtas (o nome, ou o site), sem aquele texto comprido.
- **Continuar**: no Adicionar, a última folha que você escreveu hoje fica a um toque. No ⋯ da folha, **Limpar marcados** tira os itens já marcados.
- **Pôr na lista de compras**: os ingredientes de uma receita vão para a lista do EconomIA num toque. O que você já tem na lista ou comprou há pouco vem desmarcado.
- **Cardápio da semana**: num bloco de receitas, o que vai em cada dia. O Agora e a Tela cheia mostram o de hoje, e os ingredientes da semana vão juntos para a lista de compras.
- **Nova folha de mensagem ou foto**: cole uma mensagem do WhatsApp, escolha fotos ou digitalize uma anotação em papel; a IA configurada no Home Assistant (Claude, OpenAI, Gemini ou Ollama), ou o Claude e o Gemini pelo CorrerIA, transcreve e você revisa. Escolha qual em **Mais → Configurações → Integrações**.
- **Falar e Conversar com a IA**, no alto das telas: diga uma anotação (a fala para texto do Home Assistant transcreve e a IA organiza) ou converse sobre os blocos; o que a IA propõe escrever só acontece depois do seu toque. A **Memória da IA** é uma só, da casa, compartilhada por todos os apps da família.
- **Folhas**: todas as folhas da casa, da mais nova para a mais antiga. O **Procurar** acha uma ou mais palavras, em qualquer ordem e sem se importar com acentos.
- **Selecionar**, em Blocos (em Lista): mude a categoria e de quem é de vários blocos de uma vez.
- **Sensores** (se você ligar): `sensor.memoria_agora`, com o bloco e a folha do momento, para painéis e automações, e os pedidos à IA do dia.
- **No CronologIA**: a folha que vale agora aparece no Agora do CronologIA, no mesmo papel e com a mesma letra. Na Tela cheia de lá, as setas passam para os próximos horários. Ligue lá, em Integrações.
- **CorrerIA**: com o app CorrerIA, o WhatsApp e qualquer IA com MCP leem e mudam os blocos (buscar, ler, criar e editar folhas, links, blocos e categorias). Eles também guardam num bloco o texto de uma foto ou de um PDF. A **Ronda das anotações** de lá revê os blocos parados, sem horário e sem categoria. Os blocos abertos agora aparecem nos **Gráficos** do CorrerIA, e a Conversa de lá lê os números dos Gráficos daqui para fazer uma análise quando você pede. Com o CorrerIA conectado ao Gemini Notebook, o **Ajustes do bloco** manda as folhas do bloco ao notebook (só o texto), com o status do envio e, se quiser, de novo quando o texto mudar. Ligue em **Mais → Configurações → Integrações**.
- **Salvo no Home Assistant**: sincroniza na hora entre aparelhos e entra no backup.
- **Dados**: exportar (ZIP com um arquivo de texto por bloco, CSV e JSON), backup na pasta `share/memoria`, também sozinho toda semana, os apagados dos últimos 30 dias, importar (também arquivos .txt e .md), versões anteriores automáticas e começar do zero (importar, restaurar e começar do zero, só para quem administra o Home Assistant).
- **Mais** em menu, como nos outros apps: **Categorias**, **Gráficos**, **Relatório**, **Configurações** em abas (Integrações, Dados, Aparência e Opções) e **Sobre**. Embaixo, **Agora**, **Folhas**, **Adicionar**, **Blocos** e **Mais**; arrastar o dedo para os lados troca de aba.
- **Uso da IA**, em Integrações: as chamadas do app para a IA, por dia, com os tokens estimados.
- **Aparência**: tema Sistema (segue o claro ou escuro do Home Assistant, na hora), Claro ou Escuro, **Cor do dia** (a mesma em todos os apps da família) ou uma das 12 cores da família, e letra de mão, que dá para desligar.

Mais detalhes em [memoria/DOCS.md](memoria/DOCS.md).

## Estrutura

```
repository.yaml          repositório de apps
memoria/                 o app (config, Dockerfile, servidor Node.js)
frontend/                código-fonte da interface (Lit)
preview/                 prévia da interface com blocos de exemplo
docs/                    telas de exemplo do README (tools/prints_readme.py refaz pela prévia)
dev/fake-ha.mjs          Home Assistant falso para desenvolver sem o HA
```

## Desenvolvimento

```bash
cd frontend && npm install && npm run build      # gera memoria/rootfs/app/www/memoria.js
node dev/fake-ha.mjs                             # HA falso em :8123 (token "dev")
MEMORIA_DEV=1 HA_WS_URL=ws://127.0.0.1:8123/api/websocket HA_REST_URL=http://127.0.0.1:8123/api \
  HA_TOKEN=dev DATA_DIR=./.data MEDIA_DIR=./.data/media SHARE_DIR=./.data/share node memoria/rootfs/app/server.js
                                                 # abre em http://127.0.0.1:8099
```

Testes: `tests/run.sh` (o servidor, com `node:test`; `--cobertura` mede a cobertura) e `tests/e2e/run.sh` (as conferências visuais na prévia, com Playwright), descritos em [tests/README.md](tests/README.md). O GitHub roda todos a cada push. A versão fica só no `memoria/config.yaml`: o build a leva para o servidor e para a prévia.

Arquivos iguais aos dos outros apps da família (ao mudar um, mude nos outros): `frontend/src/selectsheet.js`, `about.js`, `look.js`, `swipe.js`, `voice.js` e `chat.js` (os do ResolvIA e do CronologIA) e `memoria/rootfs/app/lib/ws.js`, `ha.js` e `voice.js` (os de `lib/` do ResolvIA). O `lib/pdf.js` é o do ResolvIA, com o nome do app como opção.

O HA falso simula duas IAs (`ai_task.google_ai_task`, que lê fotos, e `ai_task.ollama_ai_task`, só texto) e recebe o `sensor.memoria_agora`; use `FAKE_MEDIA_DIR` igual a `MEDIA_DIR` para testar a leitura de fotos, ou `FAKE_HA_NO_AI=1` para testar sem IA. A prévia (`preview/memoria-preview.html`) abre direto no navegador, sem servidor.

## Como os apps conversam

- **CorrerIA → MemorIA** (o contrato é o mesmo para todos os apps da família; ver o AGENTS.md do `correria-ha`): com **Mais › Configurações › Integrações › CorrerIA** ligado (desligado por padrão, sem depender do Usar IA), o app grava `share/memoria/correria.json` (`app: "memoria"`, `nome`, `assunto`, `url`, `ip_url`, `chave`, `versao`, `ferramentas`, `gravado_em`; permissão 600, gravado de uma vez; chave própria em `/data/correria.key`; `MEMORIA_URL_INTERNA` troca o `url`) e responde, com `Authorization: Bearer <chave>`, em `GET /api/integracao/ferramentas` → `{instrucoes, ferramentas: [{nome, titulo, descricao, entrada (JSON Schema), grava, apaga}]}` e `POST` `{nome, argumentos, pessoa, cliente}` → `{texto}` (400 `{erro}` dizendo o que vale; 404 ferramenta desconhecida; 401 desligado ou chave errada). As ferramentas (`memoria/rootfs/app/lib/ferramentas.js`): `resumo`, `buscar`, `ler_bloco`, `ler_folha`, `nova_folha`, `acrescentar`, `editar_folha`, `adicionar_link`, `apagar_folha`, `novo_bloco`, `editar_bloco` (também `de` e `arquivado`) e `nova_categoria`; os blocos arquivados ficam fora do `resumo` e do `buscar` sem `arquivados: true`, e as folhas deles não mudam; o `agora` do `resumo` é o da `pessoa` (os blocos dela e os de todos); gravam pelas mesmas funções da tela (`lib/store.js` e as regras de `lib/writing.js`, usadas também pela interface) e avisam todas as telas pelo WebSocket. Desligado, o arquivo some. O último uso (`cliente` e quando) fica em `/data/correria-uso.json` e aparece no cartão.

## Créditos

[Lit](https://lit.dev) (BSD-3-Clause), ícones [Lucide](https://lucide.dev) (ISC), fontes [Barlow](https://fonts.google.com/specimen/Barlow), [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed) e [Caveat](https://fonts.google.com/specimen/Caveat) (SIL Open Font License).
