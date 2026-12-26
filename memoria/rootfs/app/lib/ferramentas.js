// The tools of the MemorIA for the CorrerIA (the WhatsApp, and the MCP server of the Claude and the Gemini): read the
// notebooks and write in them. The CorrerIA lists them (GET /api/integracao/ferramentas) and calls one (POST {nome,
// argumentos, pessoa, cliente}); the AI is theirs, not this app's. Writing goes through the same Store functions as
// the screen (savePage, deletePage, saveBlock, saveCategory) and the same rules (lib/writing.js, lib/links.js), and
// every screen hears the change like one made on another device.
//
// Archived blocks stay out of the summary and of the search unless asked (arquivados), can be read when named, and
// their sheets don't change until the block comes back (editar_bloco, arquivado: false). De quem é (de): the summary
// shows the block of the moment for the person who asks, like the Agora of the screen.
//
// Each tool: {nome, titulo, descricao, entrada (JSON Schema), grava, apaga}. callTool() returns {texto, events}.
import { PERIODS, PAPERS, normTime, buildSchedule, lembretesDoDia, currentAt, nextAfter, minutesOf, fmtMin, periodAt, periodTimes, ownerName, occurrence } from "./schedule.js";
import { parseLinks, linksToText, normalizeUrl } from "./links.js";
import { fold, firstLine, appendText, appendLink, freeColor, checkOf, achou, ondeAchou } from "./writing.js";
import { comOQueTem, itensDaFolha } from "./ingredientes.js";
import { comCardapio, itensDaSemana, MAX_TXT, nomeDaFolha, noDia, semana } from "./cardapio.js";
import { sheetText } from "./chat.js";
import { opensText } from "./report.js";
import { COLORS, MAX_TEXT } from "./store.js";
import { MIMES, correriaFiles } from "./anexos.js";
import { trechos } from "./integracao.js";
import { argumentoDesconhecido } from "./correria.js";
import { indicadoresMemoria, ultimoDiaEscrito, diaDe, diasEntre, SEM_ESCREVER_RUIM } from "./graficos.js";

const MAX_LIST = 200; // sheets in one answer
const SUMMARY_PER_BLOCK = 15; // the last sheets of each block in the summary
const READ_BUDGET = 40000; // characters of text in memoria_ler_bloco
const PERIOD_IDS = PERIODS.map((p) => p.id);

export const INSTRUCOES =
  "MemorIA: as anotações da casa em blocos (cadernos), cada um com folhas de texto; a primeira linha da folha é o título. " +
  "Um bloco pode ter categoria e abrir sozinho de manhã, à tarde, à noite ou em horários (HH:MM). Comece por memoria_resumo " +
  "(os blocos, as últimas folhas e os ids) ou memoria_buscar; uma folha se acha pelo id ou pelo bloco e o número. Links ficam " +
  "no texto como [Nome](https://…). Um bloco pode ser de uma pessoa da casa (de; sem dono, é de todos): só ela o vê no " +
  "Agora. Blocos arquivados ficam fora do resumo e da busca (peça com arquivados: true) e só voltam a receber folhas " +
  "depois de desarquivados (memoria_editar_bloco com arquivado: false). Datas no formato AAAA-MM-DD. Antes de gravar, " +
  "diga à pessoa o que vai ser feito.";

export class ToolError extends Error {}
export class UnknownTool extends Error {}

// ------------------------------------------------------------------ the list

const obj = (properties, required = []) => ({ type: "object", properties, required, additionalProperties: false });
const DATE = { type: "string", description: "AAAA-MM-DD (ou hoje, ontem, amanhã)." };
const BLOCK = { type: "string", description: "O id ou o nome do bloco (de memoria_resumo)." };
const SHEET = {
  folha: { type: "string", description: "O id da folha (de memoria_resumo, memoria_buscar ou memoria_ler_bloco)." },
  bloco: { type: "string", description: "Sem o id da folha: o id ou o nome do bloco, com o numero." },
  numero: { type: "integer", description: "Com o bloco: o número da folha no bloco (1 é a primeira, -1 a última)." },
};
const TIMES = { type: "array", items: { type: "string" }, description: "Horários HH:MM, como 07:00 e 22:30." };
const ARCHIVED = { type: "boolean", description: "true: inclui os blocos arquivados." };
const BLOCK_FIELDS = {
  categoria: { type: "string", description: "O id ou o nome da categoria." },
  de: { type: "string", description: "De quem é: o nome de uma pessoa da casa (só ela vê o bloco no Agora); vazio ou Todos: de todos." },
  cor: { type: "string", enum: COLORS },
  papel: { type: "string", enum: PAPERS },
  periodos: { type: "array", items: { type: "string", enum: PERIOD_IDS }, description: "Quando abre sozinho: manha, tarde e noite." },
  horarios: { ...TIMES, description: "Horários exatos em que abre sozinho (HH:MM)." },
  // 1.86.0 (o dono: "no memória igual os outros apps, eu poder integrar com o inventaria para integrar com cômodos ou
  // equipamentos"): só com Usar cômodos e Usar equipamentos ligados em Integrações › InventarIA
  comodos: { type: "array", items: { type: "string" }, maxItems: 40, description: "Os cômodos do InventarIA (nome ou id); lista vazia tira. Só com Cômodos do InventarIA ligado." },
  equipamentos: { type: "array", items: { type: "string" }, maxItems: 10, description: "Os equipamentos do InventarIA (nome ou id); lista vazia tira. Só com Equipamentos do InventarIA ligado." },
};
const INV_FILTER = {
  comodo: { type: "string", description: "Só os blocos desse cômodo do InventarIA (nome ou id)." },
  equipamento: { type: "string", description: "Só os blocos desse equipamento do InventarIA (nome ou id)." },
};

export const FERRAMENTAS = [
  {
    nome: "resumo",
    titulo: "Resumo das anotações",
    grava: false,
    descricao:
      "Visão geral: as categorias, os blocos (categoria, de quem é, quando abrem sozinhos e quantas folhas têm) com as " +
      "últimas folhas de cada um (número, título, quando foi editada e o id) e o bloco do momento para quem pergunta (os " +
      "dela e os de todos, como o Agora do app). Os arquivados só com arquivados: true. Comece por aqui: os ids servem nas outras ferramentas. " +
      "Com parados_ha_dias, só os blocos em que ninguém escreve há pelo menos esse tempo, com parado_ha_dias em cada um (1.47.0). " +
      "Com a ligação com o InventarIA, cada bloco diz os cômodos e os equipamentos dele, e comodo ou equipamento deixam só os desse.",
    entrada: obj({ arquivados: ARCHIVED, parados_ha_dias: { type: "integer", minimum: 1, maximum: 3650, description: "Só os blocos sem nada escrito ou mudado há pelo menos N dias." }, ...INV_FILTER }),
  },
  {
    nome: "buscar",
    titulo: "Buscar nas folhas",
    grava: false,
    descricao:
      "Procura um texto em todas as folhas, sem se importar com acentos (como o Folhas do app), e/ou as folhas escritas ou " +
      "editadas num período; dá para limitar a um bloco ou a uma categoria. Sem nada, as editadas por último. Os blocos " +
      "arquivados ficam de fora, a não ser com arquivados: true ou pedindo o bloco. Devolve cada " +
      "folha com o bloco, o número, o título, um trecho e o id, das mais recentes para as mais antigas (as que têm a frase " +
      "como foi escrita vêm antes).",
    entrada: obj({
      texto: { type: "string", description: "Uma ou mais palavras, em qualquer ordem: acha as folhas que têm todas." },
      bloco: BLOCK,
      categoria: { type: "string", description: "O id ou o nome da categoria." },
      de: DATE,
      ate: DATE,
      arquivados: ARCHIVED,
      limite: { type: "integer", minimum: 1, maximum: MAX_LIST, description: "Padrão: 30." },
    }),
  },
  {
    nome: "ler_bloco",
    titulo: "Ler um bloco",
    grava: false,
    descricao:
      "Um bloco inteiro (também um arquivado): a categoria, de quem é, quando abre sozinho e as folhas em ordem (número, id, título, quando foi escrita e " +
      "editada, horários e o texto completo, com os links como [Nome](https://…)). Num bloco muito grande, as primeiras folhas " +
      "vêm só com o título (leia com memoria_ler_folha).",
    entrada: obj({ bloco: BLOCK }, ["bloco"]),
  },
  {
    nome: "ler_folha",
    titulo: "Ler uma folha",
    grava: false,
    descricao:
      "Uma folha inteira: o texto completo (a primeira linha é o título; os links como [Nome](https://…); uma foto como " +
      "[Foto ab12cd3h], que fica no texto quando a folha muda, para a foto não sair dela), os links, o bloco, " +
      "o número, os horários e quando foi escrita e editada. Pelo id (folha) ou pelo bloco e o número.",
    entrada: obj({ ...SHEET }),
  },
  {
    nome: "nova_folha",
    titulo: "Nova folha",
    grava: true,
    descricao:
      "Cria uma folha num bloco, como virar a página e escrever. A primeira linha do texto é o título. horarios: a folha " +
      "abre sozinha nesses horários (um trecho com horário, como a pauta de uma reunião às 10:00).",
    entrada: obj({ bloco: BLOCK, texto: { type: "string", description: "O texto da folha; quebre as linhas com \\n." }, horarios: TIMES }, ["bloco", "texto"]),
  },
  {
    nome: "acrescentar",
    titulo: "Acrescentar numa folha",
    grava: true,
    descricao: "Acrescenta texto no fim de uma folha, numa linha nova. Pelo id (folha) ou pelo bloco e o número (-1 é a última).",
    entrada: obj({ ...SHEET, texto: { type: "string", description: "O que entra no fim da folha." } }, ["texto"]),
  },
  {
    nome: "editar_folha",
    titulo: "Editar folha",
    grava: true,
    descricao:
      "Muda uma folha (só o que vier): texto troca o texto inteiro (mande o texto completo, com os links); trocar e por trocam " +
      "um trecho exato por outro (por vazio apaga o trecho); horarios define os horários (lista vazia tira); mover_para leva a " +
      "folha para outro bloco.",
    entrada: obj({
      ...SHEET,
      texto: { type: "string", description: "O texto inteiro novo." },
      trocar: { type: "string", description: "Um trecho exato do texto de agora." },
      por: { type: "string", description: "O que entra no lugar do trecho (vazio apaga)." },
      horarios: TIMES,
      mover_para: { type: "string", description: "O id ou o nome do bloco para onde a folha vai." },
    }),
  },
  {
    nome: "adicionar_link",
    titulo: "Adicionar link",
    grava: true,
    descricao:
      "Põe um link no fim de uma folha, como o Adicionar link do app: na tela ele vira uma etiqueta com o nome (ou o site). " +
      "Só endereços http e https.",
    entrada: obj({ ...SHEET, url: { type: "string", description: "O endereço, como https://site.com.br/pagina." }, nome: { type: "string", description: "Opcional: como o link aparece." } }, ["url"]),
  },
  {
    nome: "apagar_folha",
    titulo: "Apagar folha",
    grava: true,
    apaga: true,
    descricao: "Arranca uma folha do bloco. Por 30 dias, a pessoa traz de volta em Mais › Configurações › Dados › Apagados. A resposta traz o texto que ela tinha.",
    entrada: obj({ ...SHEET }),
  },
  {
    nome: "novo_bloco",
    titulo: "Novo bloco",
    grava: true,
    descricao: "Cria um bloco (caderno). Sem cor, a primeira que nenhum bloco usa; sem papel, pautado; sem de, de todos. periodos e horarios: quando abre sozinho.",
    entrada: obj({ nome: { type: "string", description: "Curto, como Mercado ou Reunião de pais." }, ...BLOCK_FIELDS }, ["nome"]),
  },
  {
    nome: "editar_bloco",
    titulo: "Editar bloco",
    grava: true,
    descricao:
      "Muda um bloco (só o que vier): o nome, a categoria (vazio tira a categoria), de quem é (vazio ou Todos: de todos), a cor, " +
      "o papel, quando abre sozinho (periodos e horarios; lista vazia tira) e arquivado (true arquiva: sai do Agora, do resumo e " +
      "da busca, sem apagar nada; false traz de volta). Com a ligação com o InventarIA, comodos e equipamentos (a lista toda; vazia tira).",
    entrada: obj(
      {
        bloco: BLOCK,
        nome: { type: "string" },
        ...BLOCK_FIELDS,
        categoria: { type: "string", description: "O id ou o nome da categoria; vazio tira." },
        arquivado: { type: "boolean", description: "true arquiva o bloco; false desarquiva." },
        cardapio: { type: "boolean", description: "true liga o Cardápio da semana neste bloco de receitas; false desliga." },
      },
      ["bloco"],
    ),
  },
  {
    nome: "nova_categoria",
    titulo: "Nova categoria",
    grava: true,
    descricao: "Cria uma categoria para agrupar os blocos (como Trabalho, Casa ou Estudos). Sem cor, a primeira que nenhuma categoria usa. Ponha um bloco nela com memoria_editar_bloco.",
    entrada: obj({ nome: { type: "string" }, cor: { type: "string", enum: COLORS } }, ["nome"]),
  },
  // 1.48.0 (o dono, à lista do que a IA não fazia: "todas"): apagar um bloco e mudar ou apagar uma categoria, como na tela
  {
    nome: "apagar_bloco",
    titulo: "Apagar bloco",
    grava: true,
    apaga: true,
    descricao: "Apaga um bloco inteiro, com todas as folhas dele. Por 30 dias, a pessoa traz de volta em Mais › Configurações › Dados › Apagados. Para só guardar, arquive com memoria_editar_bloco (arquivado: true).",
    entrada: obj({ bloco: { type: "string", description: "O id ou o nome do bloco." } }, ["bloco"]),
  },
  {
    nome: "editar_categoria",
    titulo: "Mudar ou apagar categoria",
    grava: true,
    apaga: true,
    descricao: "Muda o nome, a cor ou se está ativa (ativa: false a tira da escolha dos blocos novos), ou apaga. Apagar uma categoria que algum bloco usa só a deixa inativa; sem nenhum bloco, ela sai de vez.",
    entrada: obj({ categoria: { type: "string", description: "O id ou o nome da categoria." }, nome: { type: "string", description: "O nome novo." }, cor: { type: "string", enum: COLORS }, ativa: { type: "boolean" }, apagar: { type: "boolean" } }, ["categoria"]),
  },
  {
    // 1.44.0 (o dono: "todos os apps que tenham as funções de PDF ou imagem ou foto funcionem no correria/rondas"): a
    // leitura por IA da tela (foto de uma página, um print, um PDF), pelo CorrerIA. `anexo` diz ao CorrerIA que esta
    // ferramenta recebe o arquivo (ele manda em `anexo`, fora dos argumentos). Nada é escrito: a IA de lá propõe a folha.
    nome: "ler_arquivo",
    titulo: "Ler foto ou PDF",
    grava: false,
    anexo: Object.keys(MIMES),
    descricao:
      "Lê com a IA do MemorIA a foto, a imagem ou o PDF que a pessoa acabou de mandar na conversa (uma página escrita à mão, um quadro, um print, um documento) e devolve o texto que há nele, pronto para uma folha. Não escreve nada: depois, guarde com memoria_nova_folha ou memoria_acrescentar no bloco que a pessoa disser. Só serve logo depois de a pessoa mandar o arquivo.",
    entrada: obj({ dica: { type: "string", description: "O que a pessoa disse sobre o arquivo, se disse (ajuda a IA a ler)." } }),
  },
  // 1.53.0 (a auditoria da tela contra as ferramentas; o dono: "Segue"): o que só a tela fazia
  {
    nome: "marcar_no_agora",
    titulo: "Marcar no Agora",
    grava: true,
    descricao:
      "Marca (ou desmarca) uma linha com caixa (☐) da folha que vale agora no Agora de quem pede, só para esta vez dela, como o toque na caixa do Agora: da próxima vez que a folha abrir, ela começa limpa. Para marcar de vez no texto, use memoria_editar_folha.",
    entrada: obj({
      linha: { type: "string", description: "O texto da linha (sem a caixa) ou o número dela entre as que têm caixa (1 é a primeira)." },
      marcada: { type: "boolean", description: "false desmarca; padrão true." },
    }, ["linha"]),
  },
  {
    nome: "alterar_blocos",
    titulo: "Alterar vários blocos",
    grava: true,
    descricao: "Muda de uma vez a categoria e/ou de quem é de vários blocos, como o Alterar do Selecionar de Blocos.",
    entrada: obj({ blocos: { type: "array", minItems: 1, maxItems: 100, items: { type: "string" }, description: "Os ids ou os nomes dos blocos." }, categoria: BLOCK_FIELDS.categoria, de: BLOCK_FIELDS.de }, ["blocos"]),
  },
  {
    nome: "opcoes",
    titulo: "Opções do app",
    grava: false,
    descricao: "As opções de agora do MemorIA (Mais › Configurações): os horários em que começam a manhã, a tarde e a noite, a letra de mão, o modo de ver (caderno ou rolar), usar categorias, controle por pessoa, os sensores e o backup sozinho. Mude com memoria_mudar_opcoes.",
    entrada: obj({}),
  },
  {
    nome: "mudar_opcoes",
    titulo: "Mudar opções",
    grava: true,
    descricao: "Muda opções de Mais › Configurações (só o que for mandado): quando começam manha, tarde e noite (HH:MM), letra_de_mao, modo_de_ver (caderno ou rolar), tela_cheia (o botão da Tela cheia no caderno), usar_categorias, controle_por_pessoa, sensor (Criar sensores: a folha de agora e, com a IA ligada, as chamadas de IA de hoje no Home Assistant), usar_comodos, usar_equipamentos e usar_bens (a ligação com o InventarIA; usar_bens: a área Bens, como a casa e o carro).",
    entrada: obj({
      manha: { type: "string", description: "HH:MM" },
      tarde: { type: "string", description: "HH:MM" },
      noite: { type: "string", description: "HH:MM" },
      letra_de_mao: { type: "boolean" },
      modo_de_ver: { type: "string", enum: ["caderno", "rolar"] },
      usar_categorias: { type: "boolean" },
      controle_por_pessoa: { type: "boolean" },
      tela_cheia: { type: "boolean" },
      sensor: { type: "boolean" },
      usar_comodos: { type: "boolean" },
      usar_equipamentos: { type: "boolean" },
      usar_bens: { type: "boolean" },
      backup_sozinho: { type: "boolean", description: "Um backup por semana na pasta share." },
    }),
  },
  {
    nome: "fazer_backup",
    titulo: "Fazer backup",
    grava: true,
    descricao: "Salva um backup do MemorIA (os blocos, as folhas e as categorias) na pasta share do Home Assistant (o Backup de Mais › Configurações › Dados). Restaurar, importar e começar do zero, só pela tela.",
    entrada: obj({}),
  },
  // 1.106.0 (o dono: «Podem fazer o Gemini no memória também»): só enquanto o CorrerIA está conectado ao Gemini Notebook
  {
    nome: "mandar_ao_notebook",
    titulo: "Mandar ao Gemini Notebook",
    grava: true,
    descricao:
      "Manda um bloco ao Gemini Notebook pelo CorrerIA (o mesmo «Mandar ao Gemini Notebook» do Ajustes do bloco): o nome e " +
      "cada folha em Markdown, só o texto. Use quando a pessoa pedir («manda o bloco Mercado para o notebook»). " +
      "Cada envio é uma fonte nova no notebook (o Google ainda não deixa trocar a de antes); o status aparece no Ajustes do bloco.",
    entrada: obj({ bloco: BLOCK }, ["bloco"]),
  },
  // 1.130.0 (a ideia ME-N01): só com o EconomIA aceitando os pedidos daqui (Receitas do MemorIA, nas Opções de lá)
  {
    nome: "por_na_lista",
    titulo: "Pôr ingredientes na lista de compras",
    grava: true,
    descricao:
      "Põe na lista de compras do EconomIA os ingredientes de uma folha (o mesmo «Pôr na lista de compras» do ⋯ da folha). Sem itens, vão os que " +
      "faltam: o que já está na lista ou foi comprado há até 7 dias não vai, e a resposta diz quais ficaram de fora. Com itens, só os que você disser. " +
      "A medida da receita não vai: na lista entra o nome do produto.",
    entrada: obj({
      ...SHEET, itens: { type: "array", items: { type: "string" }, description: "Os nomes do que comprar (Leite, Ovos). Sem itens, os que faltam da folha." },
      semana: { type: "boolean", description: "true, sem a folha: os ingredientes de todas as receitas do Cardápio da semana (o bloco, só se houver mais de um com cardápio)." },
    }),
  },
  // 1.131.0 (a ideia ME-N04): só com um bloco com a opção Cardápio da semana
  {
    nome: "cardapio",
    titulo: "O cardápio da semana",
    grava: false,
    descricao: "O que vai em cada um dos próximos 7 dias, em cada bloco com o Cardápio da semana: o dia, o nome e o id da folha com a receita. Use para «o que tem para jantar hoje?».",
    entrada: obj({ bloco: BLOCK }),
  },
  {
    nome: "mudar_cardapio",
    titulo: "Mudar o cardápio da semana",
    grava: true,
    descricao: "Escolhe o que vai num dia do Cardápio da semana: uma folha do bloco (a receita, pelo id ou pelo nome) ou um texto curto (Pizza, sobras). Com tirar: true, o dia fica sem nada.",
    entrada: obj(
      {
        dia: DATE, folha: { type: "string", description: "O id ou o nome da folha do bloco com a receita." }, texto: { type: "string", description: `No lugar da folha: o que vai no dia, até ${MAX_TXT} letras.` },
        tirar: { type: "boolean", description: "true: tira o que estava no dia." }, bloco: { type: "string", description: "O bloco do cardápio: só se houver mais de um." },
      },
      ["dia"],
    ),
  },
  {
    nome: "agora",
    titulo: "O que vale agora",
    grava: false,
    descricao: "Em poucas linhas, os blocos da casa que estão abertos agora (com até quando e o título da folha) e os próximos que abrem sozinhos. Para o texto da folha, use memoria_ler_folha.",
    entrada: obj({}),
  },
  // 1.71.0 (o dono, aos quadros novos do CorrerIA: "Todos"): o que abre sozinho hoje, na ordem do dia
  {
    nome: "lembretes_hoje",
    titulo: "O que abre hoje",
    grava: false,
    descricao: "Tudo o que abre sozinho hoje no Agora da casa toda (os horários dos blocos, os das folhas e as manhãs, tardes e noites dos blocos; os arquivados não), na ordem do dia: o bloco, a hora, o título da folha quando o horário é de uma folha e se a hora já passou. Use para \"o que tem para hoje no caderno?\".",
    entrada: obj({}),
  },
  // 1.104.0 (o dono: «gráficos que realmente importam»; «no CorrerIA a conversa precisa ter o contexto dos gráficos para me
  // gerar análises quando eu pedir uma análise»): os números dos Gráficos, para os gráficos da família no CorrerIA
  {
    nome: "indicadores",
    titulo: "Indicadores das anotações",
    grava: false,
    descricao:
      "Os sinais que importam no MemorIA, cada um bom, ruim ou neutro: blocos_parados_60d (blocos sem escrita há mais de 60 dias), " +
      "dias_sem_escrever (14 ou mais é diário parado), checklists_abertos_30d (itens abertos há 30 dias ou mais), abrem_sem_escrita " +
      "(blocos que abrem sozinhos e ninguém escreveu nas últimas 7 vezes), edicoes_semana (folhas escritas ou mudadas em 7 dias) e " +
      "lembretes_7_dias (quantas vezes algo abre sozinho no resto de hoje e nos 6 dias seguintes, com os próximos blocos no detalhe; " +
      "os de hoje, um a um, em memoria_lembretes_hoje); " +
      "mensal (até 12 meses: edicoes, folhas_novas e checks_feitos) e, com Controle por pessoa, pessoas (edicoes_semana e " +
      "edicoes_4_semanas de cada uma). É a fonte para análise, «como estamos», «o que piorou» e «o que melhorou» nas anotações. " +
      "Com graficos: true, também as séries de cada gráfico da tela Gráficos (pergunta, sinal, nota e serie), para escrever uma análise. " +
      "Só números, nomes de pessoas e, no lembretes_7_dias, os nomes dos próximos blocos (nada do texto das folhas): para os " +
      "outros nomes dos blocos, use memoria_resumo (parados_ha_dias).",
    entrada: obj({ graficos: { type: "boolean", description: "true: inclui as séries de cada gráfico da tela Gráficos." } }),
  },
];
const AGORA_PROXIMOS = 3; // 1.54.0: the next ones in the agora
const BY_NAME = new Map(FERRAMENTAS.map((f) => [f.nome, f]));

/**
 * 1.105.0 (o dono, revendo as configurações de todos os apps: «Sim, todos»): o que está ligado em Mais › Configurações,
 * com os ids do recursos do correria.json (o contrato da família): categorias (Opções › Usar categorias), comodos e
 * equipamentos (Integrações › InventarIA), bens (Bens do InventarIA, que só vale com os cômodos ou os equipamentos) e ia
 * (Integrações › Usar IA).
 */
export function recursosDe(app, { notebook = false, compras = false, cardapio = false } = {}) {
  const a = app && typeof app === "object" ? app : {};
  const comodos = a.rooms_on === true;
  const equipamentos = a.equips_on === true;
  // 1.106.0: notebook, o CorrerIA ligado aqui e conectado ao Gemini Notebook (o estado.json dele)
  return { categorias: a.cats_off !== true, comodos, equipamentos, bens: a.bens_on === true && (comodos || equipamentos), ia: a.ai_off !== true, notebook: notebook === true, compras: compras === true, cardapio: cardapio === true };
}
const TUDO = { categorias: true, comodos: true, equipamentos: true, bens: true, ia: true, notebook: true, compras: true, cardapio: true };
// o que cada chave desligada tira da lista: as ferramentas, os campos das outras e as frases que falam dela
// ("inventario": os cômodos e os equipamentos desligados)
const SO_COM = { nova_categoria: "categorias", editar_categoria: "categorias", ler_arquivo: "ia", mandar_ao_notebook: "notebook", por_na_lista: "compras", cardapio: "cardapio", mudar_cardapio: "cardapio" };
const CAMPO_DE = { categoria: "categorias", comodos: "comodos", comodo: "comodos", equipamentos: "equipamentos", equipamento: "equipamentos" };
/** [o recurso, a ferramenta ("": as instruções), o trecho, o que fica no lugar] */
export const FRASES = [
  ["categorias", "", "Um bloco pode ter categoria e abrir sozinho", "Um bloco pode abrir sozinho"],
  ["categorias", "resumo", "Visão geral: as categorias, os blocos (categoria, de quem é,", "Visão geral: os blocos (de quem é,"],
  ["categorias", "buscar", "limitar a um bloco ou a uma categoria", "limitar a um bloco"],
  ["categorias", "ler_bloco", "um arquivado): a categoria, de quem é,", "um arquivado): de quem é,"],
  ["categorias", "editar_bloco", "o nome, a categoria (vazio tira a categoria), de quem é", "o nome, de quem é"],
  ["categorias", "alterar_blocos", "a categoria e/ou de quem é", "de quem é"],
  ["inventario", "resumo", " Com a ligação com o InventarIA, cada bloco diz os cômodos e os equipamentos dele, e comodo ou equipamento deixam só os desse.", ""],
  ["inventario", "editar_bloco", " Com a ligação com o InventarIA, comodos e equipamentos (a lista toda; vazia tira).", ""],
];

/**
 * What GET /api/integracao/ferramentas answers: only what is on (on: recursosDe(app); the ResolvIA's toolList). A tool
 * called anyway still says what is off (callTool).
 */
export function listTools(on = TUDO) {
  const off = (id) => (id === "inventario" ? !on.comodos && !on.equipamentos : on[id] === false);
  const texto = (nome, s) => FRASES.reduce((t, [id, n, de, para]) => (n === nome && off(id) ? t.replace(de, para) : t), s);
  const ferramentas = FERRAMENTAS.filter((f) => !(SO_COM[f.nome] && off(SO_COM[f.nome]))).map((f) => {
    const properties = Object.fromEntries(Object.entries(f.entrada.properties).filter(([k]) => !(CAMPO_DE[k] && off(CAMPO_DE[k]))));
    const entrada = { ...f.entrada, properties, required: f.entrada.required.filter((k) => k in properties) };
    return { ...f, descricao: texto(f.nome, f.descricao), entrada, apaga: f.apaga === true };
  });
  return { instrucoes: texto("", INSTRUCOES), ferramentas };
}
const CATS_OFF = "Usar categorias está desligado no MemorIA (Mais › Configurações › Opções). Para ligar: memoria_mudar_opcoes com usar_categorias: true.";

// ------------------------------------------------------------------ helpers

const pad = (n) => String(n).padStart(2, "0");
const ymd = (ms) => {
  const d = new Date(ms);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};
const ymdhm = (ms) => {
  const d = new Date(ms);
  return `${ymd(ms)} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};
const json = (v) => JSON.stringify(v);
const byCreated = (a, b) => a.created - b.created || (a.id < b.id ? -1 : 1);
const oneLine = (v, max) => String(v == null ? "" : v).replace(/\s+/g, " ").trim().slice(0, max);
const key = (s) => fold(oneLine(s, 200));
const clip = (s, n) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);
const has = (a, k) => a[k] !== undefined && a[k] !== null;

/** The title of a sheet as the screen shows it (links as their names). */
const titleOf = (page) => firstLine(linksToText(page.text)) || "(folha em branco)";

function blocksOf(store) {
  return [...store.data.blocks].sort((a, b) => a.order - b.order || a.created - b.created);
}

function pagesOf(store, blockId) {
  return store.data.pages.filter((p) => p.block === blockId).sort(byCreated);
}

function catsOf(store) {
  return [...(store.data.categories || [])].sort((a, b) => a.order - b.order || a.name.localeCompare(b.name, "pt-BR"));
}

// 1.105.0: com Usar categorias desligado, nenhuma categoria sai nas respostas (como na tela)
const catsOn = (store) => (store.data.app || {}).cats_off !== true;
const catName = (store, id) => (catsOn(store) && (catsOf(store).find((c) => c.id === id) || {}).name) || "";
const listNames = (items) => items.map((x) => `${x.name} (${x.id})`).join(", ");

/**
 * One of the items by the id or the name (accents and case ignored); a unique start or part of the name also works.
 * words: {none: "Bloco não encontrado", many: "Mais de um bloco"}; all: the list to choose from, for the AI.
 */
function findByName(items, value, words, all) {
  const v = oneLine(value, 200);
  const byId = items.find((x) => x.id === v);
  if (byId) return byId;
  const k = key(v);
  let found = items.filter((x) => key(x.name) === k);
  if (!found.length && k) found = items.filter((x) => key(x.name).startsWith(k));
  if (!found.length && k) found = items.filter((x) => key(x.name).includes(k));
  if (found.length === 1) return found[0];
  if (found.length > 1) throw new ToolError(`${words.many} com esse nome: ${listNames(found)}. Use o id.`);
  throw new ToolError(`${words.none}: ${v}. ${all}`);
}

/** A block by the id or the name: the ones not archived first; an archived one when none of those is it. */
function findBlock(store, value) {
  const blocks = blocksOf(store).filter((b) => !b.archived);
  const archived = blocksOf(store).filter((b) => b.archived);
  if (!oneLine(value, 200)) throw new ToolError(`Falta o bloco. Os blocos: ${listNames(blocks) || "nenhum"}.`);
  const all = `${blocks.length ? `Os blocos: ${listNames(blocks)}.` : "Ainda não há blocos: crie com memoria_novo_bloco."}${archived.length ? ` Arquivados: ${listNames(archived)}.` : ""}`;
  const words = { none: "Bloco não encontrado", many: "Mais de um bloco" };
  try {
    return findByName(blocks, value, words, all);
  } catch (err) {
    if (!archived.length || !err.message.startsWith(words.none)) throw err;
  }
  return findByName(archived, value, words, all);
}

/** The sheets of an archived block don't change (the screen doesn't offer it either) until it comes back. */
function writable(block) {
  if (block && block.archived) throw new ToolError(`O bloco ${block.name} está arquivado. Para mexer nas folhas dele, desarquive antes com memoria_editar_bloco (arquivado: false).`);
  return block;
}

const archivedDay = (b) => (b.archived ? ymd(b.archived) : undefined);

/**
 * De quem é (de): "" or Todos = everyone's; else a person of the house (people: [{id, name}], from Home Assistant), by
 * the name (accents and case ignored, a unique start also works) or the id (person.ana). Without the people (Home
 * Assistant out of reach), the name as written.
 */
function ownerOf(v, people) {
  const name = ownerName(oneLine(v, 200));
  if (!name) return "";
  if (!people || !people.length) return name.slice(0, 80);
  const byId = people.find((p) => p.id === oneLine(v, 200));
  if (byId) return byId.name;
  const all = `As pessoas da casa: ${people.map((p) => p.name).join(", ")}. Vazio ou Todos: de todos.`;
  return findByName(people, name, { none: "Pessoa não encontrada", many: "Mais de uma pessoa" }, all).name;
}

function findCategory(store, value) {
  const cats = catsOf(store);
  const all = cats.length ? `As categorias: ${listNames(cats)}. Crie outra com memoria_nova_categoria.` : "Ainda não há categorias: crie com memoria_nova_categoria.";
  return findByName(cats, value, { none: "Categoria não encontrada", many: "Mais de uma categoria" }, all);
}

/**
 * 1.86.0: o InventarIA (inv: {rooms, equips, comodos: [{id, nome}], itens: [{id, nome, comodo}]}, do server.js; null fora
 * dele). Os nomes dos cômodos e dos equipamentos de um bloco, só com a opção ligada.
 */
const invNames = (list, ids) => (ids || []).map((id) => (list.find((x) => x.id === id) || {}).nome).filter(Boolean);
/** 1.129.8: os equipamentos de um bloco; o que foi juntado a outro no InventarIA (inv.juntados) responde pelo que ficou. */
const equipsDe = (inv, b) => [...new Set((b.equips || []).map((id) => (inv && inv.juntados && inv.juntados.get(id)) || id))];
function invOut(inv, b) {
  const out = {};
  if (inv && inv.rooms && invNames(inv.comodos, b.rooms).length) out.comodos = invNames(inv.comodos, b.rooms).join(", ");
  const equips = inv && inv.equips ? invNames(inv.itens, equipsDe(inv, b)) : [];
  if (equips.length) out.equipamentos = equips.join(", ");
  return out;
}
const INV_OFF = { rooms: "Cômodos do InventarIA está desligado em Mais › Configurações › Integrações › InventarIA.", equips: "Equipamentos do InventarIA está desligado em Mais › Configurações › Integrações › InventarIA." };
/** One room or item of the InventarIA by the name or the id (kind: rooms or equips). */
function findInv(inv, kind, value) {
  if (!inv || !inv[kind]) throw new ToolError(INV_OFF[kind]);
  const list = (kind === "rooms" ? inv.comodos : inv.itens).map((x) => ({ id: x.id, name: x.nome }));
  const words = kind === "rooms" ? { none: "Cômodo não encontrado", many: "Mais de um cômodo" } : { none: "Equipamento não encontrado", many: "Mais de um equipamento" };
  const all = kind === "rooms" ? `Os cômodos: ${list.map((x) => x.name).join(", ") || "nenhum"}.` : "Veja os nomes no InventarIA (inventario_buscar_itens).";
  try {
    return findByName(list, value, words, all).id;
  } catch (err) {
    // 1.129.8: com o InventarIA fechado, o que falta aqui pode existir lá: diz que ele não respondeu, e não que o item não existe
    throw inv.erro && err.message.startsWith(words.none) ? new ToolError(inv.erro) : err;
  }
}
/** 1.129.11: os cômodos e os equipamentos pedidos estão na última leitura? (o cadastrado agora no InventarIA pode não estar) */
export function conheceInv(inv, args) {
  const a = args && typeof args === "object" ? args : {};
  const pedidos = { rooms: [a.comodo, a.comodos].flat(), equips: [a.equipamento, a.equipamentos].flat() };
  try {
    for (const kind of ["rooms", "equips"]) if (inv && inv[kind]) for (const v of pedidos[kind]) if (oneLine(v, 200)) findInv(inv, kind, v);
    return true;
  } catch {
    return false;
  }
}
/** A list of rooms or items (names or ids), checked; [] takes them out. */
function invList(inv, kind, v, max) {
  if (!Array.isArray(v)) throw new ToolError(`${kind === "rooms" ? "comodos" : "equipamentos"}: uma lista de nomes.`);
  if (!inv || !inv[kind]) throw new ToolError(INV_OFF[kind]);
  return [...new Set(v.filter((x) => oneLine(x, 200)).map((x) => findInv(inv, kind, x)))].slice(0, max);
}

const toInt = (v) => (typeof v === "number" ? v : typeof v === "string" && /^\s*-?\d+\s*$/.test(v) ? Number(v) : NaN);

/** The sheet of {folha} (its id) or {bloco, numero}: {page, block, n, total}. */
function findSheet(store, a) {
  const ask = "Diga a folha: o id (folha) ou o bloco e o número (numero).";
  let page = null;
  if (has(a, "folha") && oneLine(a.folha, 40)) {
    page = store.page(oneLine(a.folha, 40));
    if (!page) throw new ToolError(`Folha não encontrada: ${oneLine(a.folha, 40)}. Veja os ids em memoria_resumo ou memoria_buscar.`);
  } else if (has(a, "bloco") && oneLine(a.bloco, 200)) {
    const block = findBlock(store, a.bloco);
    const list = pagesOf(store, block.id);
    if (!has(a, "numero")) throw new ToolError(ask);
    if (!list.length) throw new ToolError(`O bloco ${block.name} não tem folhas: crie uma com memoria_nova_folha.`);
    const n = toInt(a.numero);
    const i = n === -1 ? list.length - 1 : n - 1;
    if (!Number.isInteger(n) || i < 0 || i >= list.length) throw new ToolError(`O bloco ${block.name} tem ${list.length === 1 ? "1 folha" : `${list.length} folhas`}: numero de 1 a ${list.length} (-1 é a última).`);
    page = list[i];
  } else throw new ToolError(ask);
  return { page, ...where(store, page) };
}

/** Where a sheet is: its block, its number and how many sheets the block has. */
function where(store, page) {
  const block = store.block(page.block);
  const list = pagesOf(store, page.block);
  return { block, n: list.indexOf(page) + 1, total: list.length };
}

/** "folha 2 de Mercado (“Churrasco do Beto”)". */
function sheetRef(store, page) {
  const { block, n } = where(store, page);
  const t = firstLine(linksToText(page.text));
  return `folha ${n} de ${block.name}${t ? ` (“${clip(t, 60)}”)` : ""}`;
}

/** The text of a sheet that came from the AI ("\n" is a line break), not empty and not too big. */
function sheetBody(v, field = "texto") {
  if (typeof v !== "string" && typeof v !== "number") throw new ToolError(`Falta o ${field}.`);
  const t = sheetText(String(v), MAX_TEXT + 1);
  if (!t) throw new ToolError(`Falta o ${field}.`);
  return t;
}

function checkSize(text) {
  if (text.length > MAX_TEXT) throw new ToolError(`A folha ficaria grande demais (${text.length} letras; o máximo é ${MAX_TEXT}). Crie outra folha.`);
  return text;
}

function times(v) {
  if (v == null) return [];
  const list = Array.isArray(v) ? v : typeof v === "string" ? v.split(/[\s,;]+/).filter(Boolean) : null;
  if (!list) throw new ToolError("horarios: uma lista de horários HH:MM.");
  const out = [];
  for (const t of list) {
    const n = normTime(String(t).trim());
    if (!n) throw new ToolError(`Horário inválido: ${t}. Use HH:MM, como 07:00.`);
    if (!out.includes(n)) out.push(n);
  }
  if (out.length > 24) throw new ToolError("Horários demais (até 24).");
  return out.sort();
}

function periods(v) {
  if (v == null) return [];
  const list = Array.isArray(v) ? v : typeof v === "string" ? v.split(/[\s,;]+/).filter(Boolean) : null;
  if (!list) throw new ToolError("periodos: uma lista com manha, tarde e noite.");
  const out = [];
  for (const p of list) {
    const k = key(p);
    if (!PERIOD_IDS.includes(k)) throw new ToolError(`Período inválido: ${p}. Use manha, tarde ou noite.`);
    if (!out.includes(k)) out.push(k);
  }
  return out;
}

function color(v) {
  const k = key(v);
  if (!COLORS.includes(k)) throw new ToolError(`Cor inválida: ${v}. As cores: ${COLORS.join(", ")}.`);
  return k;
}

function paper(v) {
  const k = key(v);
  if (!PAPERS.includes(k)) throw new ToolError(`Papel inválido: ${v}. Use ${PAPERS.join(", ")}.`);
  return k;
}

/** A day: AAAA-MM-DD, DD/MM/AAAA, hoje, ontem or amanhã -> local midnight. */
function day(v, now, field) {
  const s = key(v);
  const base = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (s === "hoje") return base;
  if (s === "ontem") return new Date(base.getFullYear(), base.getMonth(), base.getDate() - 1);
  if (s === "amanha") return new Date(base.getFullYear(), base.getMonth(), base.getDate() + 1);
  let m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  let y, mo, d;
  if (m) [y, mo, d] = [+m[1], +m[2], +m[3]];
  else if ((m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(s))) [y, mo, d] = [+m[3], +m[2], +m[1]];
  const date = m ? new Date(y, mo - 1, d) : null;
  if (!date || date.getMonth() !== mo - 1 || date.getDate() !== d) throw new ToolError(`${field === "de" || field === "dia" ? field : "ate"}: data inválida (${v}). Use AAAA-MM-DD.`);
  return date;
}

/** How a block opens by itself, in words ("abre de manhã (05:00) e às 19:30"), or "". */
const opens = (store, b) => opensText(b, periodTimes(store.data));

/** A short piece of the text around what was searched (links as their names), in one line. */
function snippet(page, query) {
  const text = linksToText(page.text);
  const title = firstLine(text);
  const rest = text.slice(text.indexOf(title) + title.length).replace(/\s+/g, " ").trim();
  if (!rest) return "";
  const at = ondeAchou(rest, query, title);
  if (at <= 80) return clip(rest, 200);
  return clip(`…${rest.slice(at - 60)}`, 200);
}

// ------------------------------------------------------------------ reading

function resumo(store, a, now, pessoa, ctx = {}) {
  const data = store.data;
  const inv = ctx.inv || null;
  const room = has(a, "comodo") && oneLine(a.comodo, 200) ? findInv(inv, "rooms", a.comodo) : null;
  const equip = has(a, "equipamento") && oneLine(a.equipamento, 200) ? findInv(inv, "equips", a.equipamento) : null;
  // um bloco de um equipamento é também do cômodo dele (como no Agrupar por Cômodo da tela)
  const roomsOf = (b) => new Set([...(b.rooms || []), ...equipsDe(inv, b).map((id) => ((inv && inv.itens.find((i) => i.id === id)) || {}).comodo).filter(Boolean)]);
  const withArchived = a.arquivados === true;
  // the block of the moment of the person who asks (theirs and everyone's), like the Agora of the screen
  const entries = buildSchedule(data, { person: pessoa });
  const min = minutesOf(now);
  const cur = currentAt(entries, min);
  const nxt = nextAfter(entries, min);
  const period = PERIODS.find((p) => p.id === periodAt(min, periodTimes(data)));
  const curBlock = cur ? store.block(cur.main.block) : null;
  const nextBlock = nxt ? store.block(nxt.main.block) : null;
  const agora = { periodo: period ? period.label.toLowerCase() : "", ...(pessoa ? { pessoa } : {}) };
  if (curBlock) Object.assign(agora, { bloco: curBlock.name, bloco_id: curBlock.id, desde: fmtMin(cur.min), ...(cur.main.page ? { folha_id: cur.main.page } : {}) });
  if (nextBlock) agora.proximo = `${fmtMin(nxt.min)} ${nextBlock.name}`;
  let budget = MAX_LIST;
  let shown = 0;
  // 1.47.0 (o dono: "pode criar" as ferramentas que faltavam para as rondas do CorrerIA): só os blocos parados há N dias ou
  // mais; o último movimento de um bloco é a folha mudada por último (sem folhas, quando o bloco foi criado ou mudado)
  let idle = null;
  if (has(a, "parados_ha_dias") && a.parados_ha_dias !== null && a.parados_ha_dias !== "") {
    idle = a.parados_ha_dias;
    if (!Number.isInteger(idle) || idle < 1 || idle > 3650) throw new ToolError("parados_ha_dias vai de 1 a 3650 (dias).");
  }
  const idleDays = (b) => {
    const last = Math.max(0, ...pagesOf(store, b.id).map((p) => Number(p.updated) || Number(p.created) || 0)) || Number(b.updated) || Number(b.created) || 0;
    return last ? Math.max(0, Math.floor((now.getTime() - last) / 86400000)) : null;
  };
  const listed = blocksOf(store).filter(
    (b) => (withArchived || !b.archived) && (idle == null || (idleDays(b) != null && idleDays(b) >= idle)) && (!room || roomsOf(b).has(room)) && (!equip || equipsDe(inv, b).includes(equip)),
  );
  // the archived ones after the others
  listed.sort((x, y) => Number(!!x.archived) - Number(!!y.archived));
  const blocos = listed.map((b) => {
    const list = pagesOf(store, b.id);
    const k = Math.min(SUMMARY_PER_BLOCK, Math.max(0, budget));
    const last = k ? list.slice(-k) : [];
    budget -= last.length;
    shown += last.length;
    const out = { id: b.id, nome: b.name };
    if (catName(store, b.category)) out.categoria = catName(store, b.category);
    if (b.owner) out.de = b.owner;
    Object.assign(out, invOut(inv, b));
    if (b.archived) out.arquivado = archivedDay(b);
    else if (opens(store, b)) out.abre = opens(store, b);
    out.folhas = list.length;
    if (idle != null) out.parado_ha_dias = idleDays(b);
    out.ultimas = last.map((p) => ({ n: list.indexOf(p) + 1, id: p.id, titulo: clip(titleOf(p), 120), editada: ymd(p.updated), ...(p.times && p.times.length ? { horarios: p.times.join(", ") } : {}) }));
    return out;
  });
  const categorias = catsOn(store) ? { categorias: catsOf(store).map((c) => ({ id: c.id, nome: c.name, blocos: listed.filter((b) => b.category === c.id).length, ...(c.inactive ? { inativa: true } : {}) })) } : {};
  const ids = new Set(listed.map((b) => b.id));
  const hidden = data.blocks.filter((b) => b.archived && !ids.has(b.id)).length;
  return json({ hoje: ymdhm(now.getTime()), agora, ...categorias, blocos, ...(hidden ? { blocos_arquivados: hidden } : {}), total_folhas: data.pages.filter((p) => ids.has(p.block)).length, mostrando_folhas: shown });
}

function buscar(store, a, now) {
  const q = oneLine(a.texto, 200);
  const block = has(a, "bloco") && oneLine(a.bloco, 200) ? findBlock(store, a.bloco) : null;
  const cat = has(a, "categoria") && oneLine(a.categoria, 200) ? findCategory(store, a.categoria) : null;
  const from = has(a, "de") && oneLine(a.de, 40) ? day(a.de, now, "de").getTime() : -Infinity;
  const toDay = has(a, "ate") && oneLine(a.ate, 40) ? day(a.ate, now, "ate") : null;
  const to = toDay ? new Date(toDay.getFullYear(), toDay.getMonth(), toDay.getDate() + 1).getTime() - 1 : Infinity;
  if (to < from) throw new ToolError("O fim do período (ate) vem antes do começo (de).");
  const limit = has(a, "limite") ? toInt(a.limite) : 30;
  if (!Number.isInteger(limit) || limit < 1 || limit > MAX_LIST) throw new ToolError(`limite: de 1 a ${MAX_LIST}.`);
  const nota = new Map(); // o que cada folha tem do texto pedido: a frase (2) ou todas as palavras (1)
  // the archived blocks only when asked, or when the block asked is one
  const withArchived = a.arquivados === true || !!(block && block.archived);
  const inTime = (p) => (p.created >= from && p.created <= to) || (p.updated >= from && p.updated <= to);
  const found = store.data.pages
    .filter((p) => {
      const b = store.block(p.block);
      if (!b || (b.archived && !withArchived) || (block && b.id !== block.id) || (cat && b.category !== cat.id)) return false;
      if (q) nota.set(p.id, achou(p.text, q));
      if (q ? !nota.get(p.id) : !String(p.text || "").trim()) return false;
      return inTime(p);
    })
    .sort((x, y) => (nota.get(y.id) || 0) - (nota.get(x.id) || 0) || y.updated - x.updated);
  const folhas = found.slice(0, limit).map((p) => {
    const { block: b, n } = where(store, p);
    const out = { id: p.id, bloco: b.name, bloco_id: b.id, ...(b.archived ? { arquivado: true } : {}), n, titulo: clip(titleOf(p), 120) };
    const s = snippet(p, q);
    if (s) out.trecho = s;
    out.editada = ymdhm(p.updated);
    if (p.times && p.times.length) out.horarios = p.times.join(", ");
    return out;
  });
  return json({ encontradas: found.length, mostrando: folhas.length, folhas });
}

function lerBloco(store, a, now, pessoa, ctx = {}) {
  const b = findBlock(store, a.bloco);
  const all = pagesOf(store, b.id);
  const list = all.slice(-MAX_LIST);
  // whole texts from the last sheet back, while they fit; the first ones only with the title
  let budget = READ_BUDGET;
  const full = new Set();
  for (let i = list.length - 1; i >= 0; i--) {
    const len = list[i].text.length;
    if (len > budget && full.size) break;
    budget -= len;
    full.add(list[i].id);
  }
  const folhas = list.map((p) => {
    const out = { n: all.indexOf(p) + 1, id: p.id, titulo: clip(titleOf(p), 120), escrita: ymdhm(p.created), editada: ymdhm(p.updated) };
    if (p.times && p.times.length) out.horarios = p.times.join(", ");
    if (full.has(p.id)) out.texto = p.text.length > READ_BUDGET ? `${p.text.slice(0, READ_BUDGET)}… (continua: leia com memoria_ler_folha)` : p.text;
    return out;
  });
  const out = { id: b.id, nome: b.name };
  if (catName(store, b.category)) out.categoria = catName(store, b.category);
  if (b.owner) out.de = b.owner;
  Object.assign(out, invOut(ctx.inv, b));
  if (b.archived) out.arquivado = archivedDay(b);
  else if (opens(store, b)) out.abre = opens(store, b);
  Object.assign(out, { folhas_no_bloco: all.length, mostrando: folhas.length, com_texto: full.size, folhas });
  return json(out);
}

function lerFolha(store, a) {
  const { page, block, n, total } = findSheet(store, a);
  const links = parseLinks(page.text)
    .filter((p) => p.type === "link")
    .map((p) => ({ nome: p.name || p.label, url: p.url }));
  return json({
    id: page.id,
    bloco: block.name,
    bloco_id: block.id,
    ...(block.archived ? { bloco_arquivado: true } : {}),
    n,
    de: total,
    titulo: titleOf(page),
    escrita: ymdhm(page.created),
    editada: ymdhm(page.updated),
    horarios: page.times || [],
    links,
    texto: page.text,
  });
}

// ------------------------------------------------------------------ writing

function novaFolha(store, a) {
  const b = writable(findBlock(store, a.bloco));
  const text = checkSize(sheetBody(a.texto));
  const page = store.savePage({ block: b.id, text, times: times(a.horarios) });
  const extra = page.times.length ? ` Abre sozinha às ${page.times.join(", ")}.` : "";
  return { texto: `Folha criada: ${sheetRef(store, page)}.${extra} id: ${page.id}`, events: [{ kind: "page", page }] };
}

function acrescentar(store, a) {
  const add = sheetBody(a.texto);
  const { page, block } = findSheet(store, a);
  writable(block);
  const saved = store.savePage({ id: page.id, text: checkSize(appendText(page.text, add)) });
  return { texto: `Acrescentado na ${sheetRef(store, saved)}. id: ${saved.id}`, events: [{ kind: "page", page: saved }] };
}

function editarFolha(store, a) {
  const { page, block } = findSheet(store, a);
  writable(block);
  const change = {};
  const said = [];
  if (has(a, "texto") && has(a, "trocar")) throw new ToolError("Mande texto (o texto inteiro) ou trocar e por, não os dois.");
  if (has(a, "texto")) {
    const text = sheetText(String(a.texto), MAX_TEXT + 1);
    if (!text) throw new ToolError("O texto ficou vazio. Para tirar a folha, use memoria_apagar_folha.");
    change.text = checkSize(text);
    said.push("o texto");
  } else if (has(a, "trocar")) {
    const from = String(a.trocar);
    if (!from) throw new ToolError("trocar: o trecho exato que sai.");
    const to = has(a, "por") ? String(a.por).replace(/\\n/g, "\n") : "";
    const at = page.text.indexOf(from);
    if (at < 0) throw new ToolError(`Trecho não encontrado na folha: “${clip(oneLine(from, 120), 80)}”. Leia a folha com memoria_ler_folha e copie o trecho exato.`);
    let start = at;
    let end = at + from.length;
    // a whole line taken out goes with its line break
    const wholeLine = (start === 0 || page.text[start - 1] === "\n") && (end === page.text.length || page.text[end] === "\n");
    if (!to && wholeLine) {
      if (end < page.text.length) end++;
      else if (start > 0) start--;
    }
    const text = page.text.slice(0, start) + to + page.text.slice(end);
    if (!text.trim()) throw new ToolError("O texto ficaria vazio. Para tirar a folha, use memoria_apagar_folha.");
    change.text = checkSize(text);
    said.push(to ? "um trecho" : "um trecho apagado");
  } else if (has(a, "por")) throw new ToolError("por vem com trocar (o trecho que sai).");
  if (has(a, "horarios")) {
    change.times = times(a.horarios);
    said.push(change.times.length ? `horários ${change.times.join(", ")}` : "sem horários");
  }
  let target = null;
  if (has(a, "mover_para") && oneLine(a.mover_para, 200)) {
    target = findBlock(store, a.mover_para);
    if (target.id !== page.block) change.block = writable(target).id;
  }
  if (!Object.keys(change).length) {
    if (target) throw new ToolError(`A folha já está no bloco ${target.name}.`);
    throw new ToolError("Diga o que muda: texto, trocar e por, horarios ou mover_para.");
  }
  const before = store.block(page.block).name;
  const saved = store.savePage({ id: page.id, ...change });
  if (change.block) said.push(`movida de ${before}`);
  return { texto: `Alterada (${said.join("; ")}): ${sheetRef(store, saved)}. id: ${saved.id}`, events: [{ kind: "page", page: saved }] };
}

function adicionarLink(store, a) {
  const url = normalizeUrl(a.url);
  if (!url) throw new ToolError(`Esse link não abre: ${oneLine(a.url, 120)}. Use um endereço como https://site.com.br`);
  const { page, block } = findSheet(store, a);
  writable(block);
  const name = oneLine(a.nome, 120);
  const saved = store.savePage({ id: page.id, text: checkSize(appendLink(page.text, url, name)) });
  return { texto: `Link adicionado na ${sheetRef(store, saved)}: ${name ? `${name} (${url})` : url}. id: ${saved.id}`, events: [{ kind: "page", page: saved }] };
}

function apagarFolha(store, a) {
  const { page, block } = findSheet(store, a);
  writable(block);
  const ref = sheetRef(store, page);
  const text = page.text.trim();
  store.deletePage(page.id);
  const was = text ? ` O texto era:\n${text.length > 4000 ? `${text.slice(0, 4000)}…` : text}` : " Estava em branco.";
  return { texto: `Folha apagada: ${ref}.${was}`, events: [{ kind: "page_deleted", id: page.id }] };
}

/** The fields of a block that came (novo_bloco, editar_bloco), checked. */
function blockFields(store, a, existing, people, inv = null) {
  const out = {};
  if (has(a, "nome")) {
    const name = oneLine(a.nome, 60);
    if (!name) throw new ToolError("O nome ficou vazio.");
    out.name = name;
  }
  if (has(a, "categoria")) out.category = oneLine(a.categoria, 200) ? findCategory(store, a.categoria).id : "";
  if (has(a, "de")) out.owner = ownerOf(a.de, people);
  if (has(a, "cor")) out.color = color(a.cor);
  if (has(a, "papel")) out.paper = paper(a.papel);
  if (has(a, "periodos")) out.periods = periods(a.periodos);
  if (has(a, "horarios")) out.times = times(a.horarios);
  if (has(a, "comodos")) out.rooms = invList(inv, "rooms", a.comodos, 40);
  if (has(a, "equipamentos")) out.equips = invList(inv, "equips", a.equipamentos, 10);
  if (!existing && !out.color) out.color = freeColor(store.data.blocks, COLORS, "lilas");
  return out;
}

/** "Mercado · categoria Casa · de Ana · laranja · pautado · abre de manhã (05:00)" (or "arquivado em …"). */
function describeBlock(store, b, inv = null) {
  const lig = invOut(inv, b);
  return [
    b.name,
    catName(store, b.category) ? `categoria ${catName(store, b.category)}` : catsOn(store) ? "sem categoria" : "",
    b.owner ? `de ${b.owner}` : "",
    lig.comodos ? `cômodo ${lig.comodos}` : "",
    lig.equipamentos ? `equipamento ${lig.equipamentos}` : "",
    b.color,
    b.paper,
    b.archived ? `arquivado em ${archivedDay(b)}` : opens(store, b) || "não abre sozinho",
  ]
    .filter(Boolean)
    .join(" · ");
}

function novoBloco(store, a, now, people, ctx = {}) {
  if (!oneLine(a.nome, 60)) throw new ToolError("Falta o nome do bloco.");
  const fields = blockFields(store, a, null, people, ctx.inv);
  const same = store.data.blocks.filter((b) => key(b.name) === key(fields.name));
  const block = store.saveBlock({ paper: "pautado", periods: [], times: [], ...fields });
  const warn = same.length ? `\nAtenção: já havia um bloco com esse nome (${listNames(same)}).` : "";
  return { texto: `Bloco criado: ${describeBlock(store, block, ctx.inv)}. id: ${block.id}${warn}`, events: [{ kind: "block", block }] };
}

function editarBloco(store, a, now, people, ctx = {}) {
  const b = findBlock(store, a.bloco);
  const fields = blockFields(store, a, b, people, ctx.inv);
  if (has(a, "arquivado")) {
    if (typeof a.arquivado !== "boolean") throw new ToolError("arquivado: true (arquivar) ou false (desarquivar).");
    if (a.arquivado !== !!b.archived) fields.archived = a.arquivado;
    else if (!Object.keys(fields).length) throw new ToolError(`O bloco ${b.name} ${a.arquivado ? "já está arquivado" : "não está arquivado"}.`);
  }
  if (has(a, "cardapio") && typeof a.cardapio !== "boolean") throw new ToolError("cardapio: true (ligar) ou false (desligar).");
  if (has(a, "cardapio")) fields.cardapio = a.cardapio;
  if (!Object.keys(fields).length) throw new ToolError("Diga o que muda: nome, categoria, de, cor, papel, periodos, horarios, comodos, equipamentos, arquivado ou cardapio.");
  const before = describeBlock(store, b, ctx.inv);
  const block = store.saveBlock({ id: b.id, ...fields });
  const what = fields.archived === true ? "Bloco arquivado (as folhas continuam lá)" : fields.archived === false ? "Bloco desarquivado" : "Bloco alterado";
  return { texto: `${what}: ${describeBlock(store, block, ctx.inv)}. Antes: ${before}. id: ${block.id}`, events: [{ kind: "block", block }] };
}

function novaCategoria(store, a) {
  const name = oneLine(a.nome, 40);
  if (!name) throw new ToolError("Falta o nome da categoria.");
  const same = catsOf(store).find((c) => key(c.name) === key(name));
  // 1.100.0: com o nome de uma inativa, ela volta a ser ativa (como a Nova escrita no Ajustes do bloco)
  if (same && same.inactive) {
    const category = store.saveCategory({ id: same.id, inactive: false });
    return { texto: `A categoria ${category.name} estava inativa: voltou a ser ativa. id: ${category.id}`, events: [{ kind: "category", category }] };
  }
  if (same) throw new ToolError(`Já existe a categoria ${same.name} (${same.id}).`);
  const category = store.saveCategory({ name, color: has(a, "cor") ? color(a.cor) : freeColor(store.data.categories, COLORS, "grafite") });
  return { texto: `Categoria criada: ${category.name} · ${category.color}. id: ${category.id}`, events: [{ kind: "category", category }] };
}

function apagarBloco(store, a) {
  const b = findBlock(store, a.bloco);
  const before = describeBlock(store, b);
  const pages = store.deleteBlock(b.id);
  return { texto: `Bloco apagado, com ${pages.length === 1 ? "1 folha" : `${pages.length} folhas`}: ${before}.`, events: [{ kind: "block_deleted", id: b.id, pages }] };
}

function editarCategoria(store, a) {
  const c = findCategory(store, a.categoria);
  if (a.apagar === true) {
    // 1.100.0: em algum bloco, ela fica inativa (fora da escolha dos blocos novos), como o Apagar da tela
    const r = store.removeCategory(c.id);
    if (r.inativa) {
      return {
        texto: `A categoria ${c.name} está em ${r.blocks === 1 ? "1 bloco" : `${r.blocks} blocos`}: ficou inativa (fora da escolha dos blocos novos). Os blocos continuam com ela.`,
        events: [{ kind: "category", category: r.category }],
      };
    }
    return { texto: `Categoria apagada: ${c.name}.`, events: [{ kind: "category_deleted", id: c.id, blocks: r.blocks }] };
  }
  const input = { id: c.id };
  if (has(a, "nome")) {
    const name = oneLine(a.nome, 40);
    if (!name) throw new ToolError("O nome ficou vazio.");
    const same = catsOf(store).find((x) => x.id !== c.id && key(x.name) === key(name));
    if (same) throw new ToolError(`Já existe a categoria ${same.name}.`);
    input.name = name;
  }
  if (has(a, "cor")) input.color = color(a.cor);
  // 1.100.0: ativa false deixa inativa (fora da escolha dos blocos novos); true, ativa de novo
  if (has(a, "ativa")) {
    if (typeof a.ativa !== "boolean") throw new ToolError("ativa: true ou false.");
    input.inactive = !a.ativa;
  }
  if (Object.keys(input).length === 1) throw new ToolError("Diga o que muda: nome, cor ou ativa (ou apagar: true).");
  const before = `${c.name} · ${c.color}${c.inactive ? " · inativa" : ""}`;
  const category = store.saveCategory(input);
  return { texto: `Categoria mudada: ${category.name} · ${category.color}${category.inactive ? " · inativa" : ""}. Antes: ${before}.`, events: [{ kind: "category", category }] };
}

// ------------------------------------------------------------------ call

// ------------------------------------------------------------------ 1.53.0: o que só a tela fazia

function marcarNoAgora(store, a, now, people, ctx) {
  const pessoa = (ctx && ctx.pessoa) || "";
  const cur = currentAt(buildSchedule(store.data, { person: pessoa }), minutesOf(now));
  // a folha que o Agora mostra: a do horário próprio, senão a última do bloco (o _padEntryPad da tela)
  const doBloco = cur ? pagesOf(store, cur.main.block) : [];
  const page = !cur ? null : (cur.main.page && store.page(cur.main.page)) || doBloco[doBloco.length - 1] || null;
  if (!page) throw new ToolError(`Nenhuma folha vale agora no Agora${pessoa ? ` de ${pessoa}` : ""}: dá para marcar só a folha de agora. Para marcar de vez no texto, use memoria_editar_folha.`);
  const caixas = String(page.text || "").split("\n").map((l) => ({ l, c: checkOf(l) })).filter((x) => x.c).map((x) => x.l.slice(x.c.len).replace(/\s+/g, " ").trim()).filter(Boolean);
  const titulo = titleOf(page);
  if (!caixas.length) throw new ToolError(`A folha de agora (${titulo}) não tem linhas com caixa.`);
  const v = oneLine(a.linha, 200);
  const n = toInt(v);
  let linha = Number.isInteger(n) && String(n) === v ? caixas[n - 1] : caixas.find((x) => key(x) === key(v)) || null;
  if (!linha && !Number.isInteger(n)) {
    const parecidas = caixas.filter((x) => key(v) && key(x).includes(key(v)));
    if (parecidas.length === 1) linha = parecidas[0];
  }
  if (!linha) throw new ToolError(`Linha não encontrada na folha de agora (${titulo}). As com caixa: ${caixas.map((x, i) => `${i + 1}. ${x}`).join("; ")}.`);
  const at = occurrence(cur.min, now, true);
  const m = (store.data.marks || {})[page.id];
  const set = new Set(m && m.at === at ? m.lines : []);
  const marcar = a.marcada !== false;
  if (marcar === set.has(linha)) return { texto: `${linha} já estava ${marcar ? "marcada" : "desmarcada"} na folha de agora (${titulo}).`, events: [] };
  if (marcar) set.add(linha);
  else set.delete(linha);
  const marks = store.saveMarks(page.id, at, [...set]);
  return { texto: `${marcar ? "Marcada" : "Desmarcada"} no Agora: ${linha} (${titulo}, desta vez). ${set.size} de ${caixas.length} marcadas.`, events: [{ kind: "marks", id: page.id, marks }] };
}

function alterarBlocos(store, a, now, people) {
  const ids = Array.isArray(a.blocos) ? a.blocos : [];
  if (!ids.length) throw new ToolError("blocos: a lista dos blocos (os ids ou os nomes).");
  const fields = {};
  if (has(a, "categoria")) fields.category = oneLine(a.categoria, 200) ? findCategory(store, a.categoria).id : "";
  if (has(a, "de")) fields.owner = ownerOf(a.de, people);
  if (!Object.keys(fields).length) throw new ToolError("Diga o que muda: categoria e/ou de.");
  const blocos = [...new Map(ids.map((v) => findBlock(store, v)).map((b) => [b.id, b])).values()];
  const events = [];
  for (const b of blocos) {
    const ch = {};
    if ("category" in fields && (b.category || "") !== fields.category) ch.category = fields.category;
    if ("owner" in fields && key(b.owner || "") !== key(fields.owner)) ch.owner = fields.owner;
    if (Object.keys(ch).length) events.push({ kind: "block", block: store.saveBlock({ id: b.id, ...ch }) });
  }
  if (!events.length) return { texto: "Nada mudou: os blocos já estavam assim.", events };
  const como = [("category" in fields ? (fields.category ? `categoria ${catName(store, fields.category)}` : "sem categoria") : ""), ("owner" in fields ? (fields.owner ? `de ${fields.owner}` : "de todos") : "")].filter(Boolean).join(", ");
  return { texto: `${events.length === 1 ? "1 bloco alterado" : `${events.length} blocos alterados`} (${como}): ${events.map((e) => e.block.name).join(", ")}.`, events };
}

function opcoes(store) {
  const app = store.data.app || {};
  const pt = periodTimes(store.data);
  return JSON.stringify({
    periodos: Object.fromEntries(PERIOD_IDS.map((id) => [id, pt[id]])),
    letra_de_mao: !!app.hand,
    modo_de_ver: app.view === "rolar" ? "rolar" : "caderno",
    usar_categorias: app.cats_off !== true,
    controle_por_pessoa: app.owners_off !== true,
    tela_cheia: app.full_off !== true,
    sensor: app.sensor !== false,
    usar_ia: app.ai_off !== true,
    usar_comodos: app.rooms_on === true,
    usar_equipamentos: app.equips_on === true,
    usar_bens: app.bens_on === true,
    backup_sozinho: app.backup_auto !== false,
  });
}

function mudarOpcoes(store, a, now, people, ctx) {
  const periods = {};
  const app = {};
  const mud = [];
  for (const id of PERIOD_IDS) {
    if (!has(a, id)) continue;
    const t = normTime(String(a[id]));
    if (!t) throw new ToolError(`${id}: HH:MM, como 06:00.`);
    periods[id] = t;
    mud.push(`${PERIODS.find((p) => p.id === id).label.toLowerCase()} começa às ${t}`);
  }
  const chave = (k, campo, sim, nao, val) => {
    if (!has(a, k)) return;
    if (typeof a[k] !== "boolean") throw new ToolError(`${k}: true ou false.`);
    app[campo] = val(a[k]);
    mud.push(a[k] ? sim : nao);
  };
  chave("letra_de_mao", "hand", "letra de mão", "letra normal", (v) => v);
  chave("usar_categorias", "cats_off", "categorias ligadas", "categorias desligadas", (v) => !v);
  chave("controle_por_pessoa", "owners_off", "controle por pessoa ligado", "controle por pessoa desligado", (v) => !v);
  chave("tela_cheia", "full_off", "Tela cheia ligada", "Tela cheia desligada", (v) => !v); // 1.67.0
  // uma chave só para os dois sensores (a folha de agora e as chamadas de IA), como na tela (o sensor_ia, que não mudava
  // nada, saiu na 1.105.0)
  chave("sensor", "sensor", "sensores ligados", "sensores desligados", (v) => v);
  chave("usar_comodos", "rooms_on", "cômodos do InventarIA ligados", "cômodos do InventarIA desligados", (v) => v || null); // 1.86.0
  chave("usar_equipamentos", "equips_on", "equipamentos do InventarIA ligados", "equipamentos do InventarIA desligados", (v) => v || null);
  chave("usar_bens", "bens_on", "bens do InventarIA ligados", "bens do InventarIA desligados", (v) => v || null); // 1.87.0
  chave("backup_sozinho", "backup_auto", "backup sozinho ligado", "backup sozinho desligado", (v) => (v ? null : false)); // 1.128.0
  if (has(a, "modo_de_ver")) {
    if (!["caderno", "rolar"].includes(a.modo_de_ver)) throw new ToolError("modo_de_ver: caderno ou rolar.");
    app.view = a.modo_de_ver === "rolar" ? "rolar" : "";
    mud.push(`modo de ver: ${a.modo_de_ver}`);
  }
  if (!mud.length) throw new ToolError("Nada a mudar: mande ao menos uma opção. As de agora estão em memoria_opcoes.");
  const settings = ctx && ctx.aplicar ? ctx.aplicar({ periods, app }) : store.saveSettings({ periods, app });
  return { texto: `Opções mudadas: ${mud.join("; ")}.`, events: [{ kind: "settings", ...settings }] };
}

/** 1.131.0: o bloco do Cardápio da semana: o dito ou, sem dizer, o único com a opção ligada. */
function blocoDoCardapio(store, a) {
  const tem = comCardapio(store.data);
  if (!tem.length) throw new ToolError("Nenhum bloco com o Cardápio da semana. Para ligar: memoria_editar_bloco com cardapio: true.");
  if (!has(a, "bloco")) {
    if (tem.length === 1) return tem[0];
    throw new ToolError(`Diga o bloco do cardápio: ${listNames(tem)}.`);
  }
  const b = findBlock(store, a.bloco);
  if (!tem.includes(b)) throw new ToolError(`O bloco ${b.name} está sem o Cardápio da semana. Para ligar: memoria_editar_bloco com cardapio: true.`);
  return b;
}

function cardapio(store, a, now) {
  const blocos = has(a, "bloco") || !comCardapio(store.data).length ? [blocoDoCardapio(store, a)] : comCardapio(store.data);
  return json({
    blocos: blocos.map((b) => ({
      id: b.id, bloco: b.name,
      dias: semana(now).map(({ dia, nome }) => {
        const x = noDia(store.data, b, dia);
        return { dia, nome, escolha: x ? x.nome : "", ...(x && x.page ? { folha: x.page } : {}) };
      }),
    })),
  });
}

function mudarCardapio(store, a, now) {
  const b = blocoDoCardapio(store, a);
  const quando = ymd(day(a.dia, now, "dia").getTime());
  let escolha = null;
  if (a.tirar !== true) {
    const v = oneLine(a.folha, 200);
    if (v) {
      const folhas = pagesOf(store, b.id).map((p) => ({ id: p.id, name: nomeDaFolha(p) }));
      const tem = folhas.filter((p) => p.name);
      escolha = { page: findByName(tem, v, { none: "Folha não encontrada", many: "Mais de uma folha" }, `As folhas do bloco ${b.name}: ${listNames(tem) || "nenhuma escrita"}.`).id };
    } else if (oneLine(a.texto, MAX_TXT)) escolha = { txt: oneLine(a.texto, MAX_TXT) };
    else throw new ToolError("Diga a folha ou o texto do dia, ou tirar: true.");
  }
  const block = store.saveCardapio(b.id, quando, escolha, now);
  const x = noDia(store.data, block, quando);
  return { texto: `${dayLabel(quando)}: ${x ? x.nome : "nada escolhido"}.`, events: [{ kind: "block", block }] };
}
const dayLabel = (d) => d.split("-").reverse().join("/");

const SEM_ECONOMIA = "O EconomIA não está aceitando os itens do MemorIA. Lá, ligue Mais › Configurações › Opções › Lista de compras › Receitas do MemorIA.";
/** 1.130.0: os ingredientes de uma folha na lista do EconomIA (compras: o lib/compras.js; null: ele não aceita). */
export async function porNaLista(store, args, compras) {
  const a = args && typeof args === "object" && !Array.isArray(args) ? args : {};
  const sobra = argumentoDesconhecido(a, Object.keys(BY_NAME.get("por_na_lista").entrada.properties));
  if (sobra) throw new ToolError(sobra);
  if (!compras) throw new ToolError(SEM_ECONOMIA);
  const daSemana = a.semana === true;
  const { page } = daSemana ? {} : findSheet(store, a);
  const ditos = (Array.isArray(a.itens) ? a.itens : has(a, "itens") ? [a.itens] : []).map((x) => oneLine(x, 120)).filter(Boolean);
  let itens = daSemana ? itensDaSemana(store.data, blocoDoCardapio(store, a), new Date()) : itensDaFolha(page.text);
  if (!itens.length && !ditos.length) throw new ToolError(daSemana ? "O Cardápio da semana não tem receita com ingredientes nos próximos dias." : "Não achei ingredientes nesta folha. Diga os nomes em itens, ou escreva cada um numa linha com caixa (☐).");
  try {
    if (!ditos.length) itens = comOQueTem(itens, (await compras.saber(itens.map((i) => i.nome))).itens);
    const vao = ditos.length ? ditos : itens.filter((i) => i.on).map((i) => i.nome);
    const fora = ditos.length ? [] : itens.filter((i) => i.diz).map((i) => `${i.nome} (${i.diz})`);
    const resto = fora.length ? ` Ficaram de fora: ${fora.join("; ")}.` : "";
    if (!vao.length) return `Nada a pôr na lista de compras.${resto}`;
    const { postos, lista } = await compras.por(vao);
    if (!postos.length) return `Já estavam na lista de compras: ${vao.join(", ")}.${resto}`;
    return `Na lista de compras${lista ? ` ${lista}` : ""} do EconomIA: ${postos.join(", ")}.${resto}`;
  } catch (err) {
    if (err instanceof ToolError || !String(err.code || "").startsWith("economia")) throw err;
    throw new ToolError(err.message);
  }
}

/** 1.106.0: o bloco para a pasta de entrada do share (ctx.notebook, do server.js; null: o Gemini Notebook não está conectado). */
function mandarAoNotebook(store, a, now, people, ctx) {
  if (!ctx || !ctx.notebook) throw new ToolError("O Gemini Notebook não está conectado no CorrerIA: conecte em CorrerIA › Integrações › Gemini Notebook.");
  const b = findBlock(store, a.bloco);
  const r = ctx.notebook(b);
  return { texto: `O bloco ${b.name} foi para a fila do CorrerIA${r.partes > 1 ? ` (em ${r.partes} partes)` : ""}, que manda ao Gemini Notebook. Cada envio é uma fonte nova lá.`, events: [r.evento] };
}

/** 1.132.0: a única ferramenta que devolve uma promessa: com as fotos, o arquivo é gravado aos pedaços. */
function fazerBackup(store, a, now, people, ctx) {
  if (!ctx || !ctx.backup) throw new ToolError("O backup não está disponível agora.");
  return Promise.resolve(ctx.backup()).then((out) => ({ texto: `Backup salvo em ${out.folder}/${out.name}.`, events: [] }));
}

/**
 * 1.54.0 (the owner, on the CorrerIA: "colocar algumas coisas do tipo agora com os dados da tela cheia, para que o correria
 * vire uma centralzinha de infos"): what is open now and what opens next, in short lines for the Agora of the CorrerIA:
 * {linhas: [{texto, detalhe?, tom?: hoje}], total}. The blocks of the house (no person: as the Tela cheia of the CronologIA).
 */
function agora(store, a, now, pessoa, ctx = {}) {
  const linhas = trechos(store.data, { person: "", now, next: AGORA_PROXIMOS }).map((t) => {
    const tit = oneLine(t.titulo, 60);
    const quando = t.agora ? `agora${t.fim ? `, até ${t.fim}` : ""}` : `${t.amanha ? "amanhã " : ""}às ${t.inicio}`;
    return { texto: oneLine(t.bloco, 90) || "(sem nome)", detalhe: tit ? `${quando} · ${tit}` : quando, ...(t.agora ? { tom: "hoje" } : {}), tipo: "bloco" }; // 1.54.1: o ícone no CorrerIA
  });
  // 1.104.0: o diário parado (nada escrito na casa há 14 dias ou mais), em vermelho no Hoje nos apps do CorrerIA
  const ultimo = ultimoDiaEscrito(store.data, ctx.hist ? ctx.hist() : null);
  const parado = ultimo ? diasEntre(ultimo, diaDe(now.getTime())) : 0;
  if (parado >= SEM_ESCREVER_RUIM) linhas.unshift({ texto: "Diário parado", detalhe: `nada escrito há ${parado} dias`, tom: "atrasado", tipo: "bloco" });
  return json({ linhas, total: linhas.length });
}

/** 1.104.0: os indicadores (lib/graficos.js indicadoresMemoria): os mesmos números dos Gráficos. */
function indicadores(store, a, now, pessoa, ctx = {}) {
  if (has(a, "graficos") && typeof a.graficos !== "boolean") throw new ToolError("graficos é true ou false.");
  return json(indicadoresMemoria(store.data, ctx.hist ? ctx.hist() : null, { now: now.getTime(), graficos: a.graficos === true }));
}

/**
 * 1.71.0 (the owner, to the new quadros of the CorrerIA: "Todos"): what opens by itself today in the whole house (the
 * buildSchedule of the Agora with no person: the times of the blocks, the times of the sheets and the periods; archived
 * blocks out), in the order of the day: {hoje: [{bloco, hora, titulo?, passou}]}. titulo only when the time is a sheet's
 * (its title); passou: the time already went today. At a minute when a sheet of the block has its time, the sheet is what
 * opens (the Agora puts the sheet before the block), so the block's own entry at that minute stays out.
 */
function lembretesHoje(store, a, now) {
  const data = store.data;
  const blocks = new Map((data.blocks || []).map((b) => [b.id, b]));
  const pages = new Map((data.pages || []).map((p) => [p.id, p]));
  const min = minutesOf(now);
  const hoje = [];
  // 1.107.0: a regra da folha antes do bloco fica no lembretesDoDia (lib/schedule.js), a mesma do lembretes_7_dias
  for (const e of lembretesDoDia(data)) {
    const b = blocks.get(e.block);
    const page = e.page ? pages.get(e.page) : null;
    const titulo = page ? oneLine(firstLine(linksToText(page.text || "")), 120) : "";
    hoje.push({ bloco: oneLine(b.name, 90) || "(sem nome)", hora: fmtMin(e.min), ...(titulo ? { titulo } : {}), passou: e.min < min });
  }
  return json({ hoje });
}

const READ = { resumo, buscar, ler_bloco: lerBloco, ler_folha: lerFolha, opcoes, agora, lembretes_hoje: lembretesHoje, indicadores, cardapio };
const WRITE = { nova_folha: novaFolha, acrescentar, editar_folha: editarFolha, adicionar_link: adicionarLink, apagar_folha: apagarFolha, novo_bloco: novoBloco, editar_bloco: editarBloco, nova_categoria: novaCategoria, apagar_bloco: apagarBloco, editar_categoria: editarCategoria, marcar_no_agora: marcarNoAgora, alterar_blocos: alterarBlocos, mudar_opcoes: mudarOpcoes, mudar_cardapio: mudarCardapio, fazer_backup: fazerBackup, mandar_ao_notebook: mandarAoNotebook };

/**
 * Runs a tool on the store. Returns {texto, events}: texto for the AI, events for the screens (as the WebSocket of the
 * app sends them). ToolError: a bad argument (400); UnknownTool (404). pessoa: the name of the person of the house who
 * asks ("": anyone); people: the people of the house [{id, name}] (null: unknown), for De quem é.
 */
/**
 * 1.44.0: memoria_ler_arquivo: what the AI of this app reads in the file the person sent (`ler` is the reading of the
 * screen, which respects Usar IA). The text comes back; nothing is written.
 */
export async function lerArquivo(args, anexo, ler, anexos = null) {
  const a = args && typeof args === "object" && !Array.isArray(args) ? args : {};
  const sobra = argumentoDesconhecido(a, Object.keys(BY_NAME.get("ler_arquivo").entrada.properties));
  if (sobra) throw new ToolError(sobra);
  // 1.92.0: all the photos and PDFs of the message (anexos), read together
  const { files, total } = correriaFiles(anexo, anexos);
  if (!total) throw new ToolError("Falta o arquivo: peça para a pessoa mandar a foto ou o PDF na conversa e tente de novo.");
  if (!files.length) throw new ToolError("O MemorIA lê foto (JPG, PNG ou WebP) ou PDF. Diga isso à pessoa.");
  if (!ler) throw new ToolError("A leitura por IA não está disponível no MemorIA.");
  let out;
  try {
    out = await ler({ text: typeof a.dica === "string" ? a.dica.slice(0, 500) : "", images: files });
  } catch (err) {
    throw new ToolError(`O MemorIA não conseguiu ler o arquivo: ${err.message} Diga isso à pessoa, sem inventar o que há nele.`);
  }
  const inteiro = String((out && out.text) || "").trim();
  const text = inteiro.slice(0, MAX_TEXT);
  if (!text) return "A IA do MemorIA leu o arquivo e não achou texto nele. Diga isso à pessoa e pergunte o que ela quer fazer.";
  return `O texto ${files.length > 1 ? `dos ${files.length} arquivos` : "do arquivo"} (lido pela IA do MemorIA${out.provider ? `, ${out.provider}` : ""}):\n${text}\n${inteiro.length > MAX_TEXT ? "O arquivo tem mais texto: veio só o que cabe numa folha. Diga isso à pessoa.\n" : ""}Nada foi escrito. Mostre à pessoa e guarde com memoria_nova_folha ou memoria_acrescentar no bloco que ela disser.`;
}

export function callTool(name, args, { store, now = new Date(), pessoa = "", people = null, aplicar = null, backup = null, inv = null, hist = null, notebook = null }) {
  const n = String(name || "");
  if (!BY_NAME.has(n)) throw new UnknownTool(`Ferramenta desconhecida: ${oneLine(name, 60) || "(sem nome)"}.`);
  const a = args && typeof args === "object" && !Array.isArray(args) ? args : {};
  const campos = (l) => Object.keys((l.find((f) => f.nome === n) || BY_NAME.get(n)).entrada.properties);
  const sobra = argumentoDesconhecido(a, campos(FERRAMENTAS), campos(listTools(recursosDe(store.data.app, { notebook: true, compras: true })).ferramentas));
  if (sobra) throw new ToolError(sobra);
  if (n === "ler_arquivo") throw new ToolError("Falta o arquivo: peça para a pessoa mandar a foto ou o PDF na conversa e tente de novo."); // it runs by lerArquivo, with the file
  if (n === "por_na_lista") throw new ToolError(SEM_ECONOMIA); // ela pergunta ao EconomIA: o porNaLista
  // 1.105.0: fora da lista com Usar categorias desligado; chamada assim mesmo, diz o que está desligado
  if (!catsOn(store) && (SO_COM[n] === "categorias" || (has(a, "categoria") && oneLine(a.categoria, 200)))) throw new ToolError(CATS_OFF);
  try {
    if (READ[n]) return { texto: READ[n](store, a, now, pessoa, { inv, hist }), events: [] };
    return WRITE[n](store, a, now, people, { pessoa, aplicar, backup, inv, notebook });
  } catch (err) {
    // the Store says what is wrong in lower case ("bloco não existe", "categoria não existe") or, at a limit, in a whole sentence
    if (["invalid_format", "limite"].includes(err.code)) throw new ToolError(`${err.message[0].toUpperCase()}${err.message.slice(1)}.`.replace(/\.\.$/, "."));
    throw err;
  }
}
