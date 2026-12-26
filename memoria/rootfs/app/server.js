// MemorIA app server.
// - Serves the notebook UI through Home Assistant ingress.
// - Keeps notebooks ("blocos") and pages in /data/memoria.json and pushes every
//   change live to all open screens.
// - Reads pasted messages and photos with the AI configured in Home Assistant.
// - Falar (speech-to-text of Home Assistant) and the Conversa with the AI.
// - Publishes sensor.memoria_agora with what is "on" right now.
// - Exports, backups in share/memoria, imports and automatic versions.
// - Mais › Relatório: the blocks and their sheets as a page and as a PDF.
// - Integrações › CorrerIA: the tools (read and write the blocks) for the WhatsApp, the Claude and the Gemini.
// - De quem é: the people of the house (person.* of Home Assistant) and the person using each screen, whose Agora
//   shows only their blocks and everyone's.
import http from "node:http";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";
import { acceptUpgrade } from "./lib/ws.js";
import { HAClient, pedidoDaTela } from "./lib/ha.js";
import { Store, intocada, MAX_EQUIPS } from "./lib/store.js";
import { NAO_ABRIU } from "./lib/dados-aviso.js";
import { Historico } from "./lib/historico.js";
import { AI, comLembrancas } from "./lib/ai.js";
import * as memoriaIa from "./lib/memoria-ia.js";
import { csp } from "./lib/seguranca.js";
import { Voice, readRaw, MAX_VOICE_BYTES } from "./lib/voice.js";
import { Sensor, SensoresMais } from "./lib/sensor.js";
import { AiUsage, resultOf } from "./lib/usage.js";
import { VERSION } from "./lib/version.js";
import { ler as lerNovidades } from "./lib/novidades.js";
import { Backups, backupZip, toCSV, parseImport, receberArquivo, listVersions, readVersion, fileStamp } from "./lib/data.js";
import { avisoPara, deFora, escondido, historicoPara, ocultos, vistos } from "./lib/privado.js"; // 1.133.0: Só eu vejo
import { marcaDaFoto } from "./lib/links.js";
import { Fotos, MAX_FOTO } from "./lib/fotos.js"; // 1.132.0: as fotos dentro das folhas
import { anotacoes, reportHtml, reportPdf, pdfName, emojisOf } from "./lib/report.js";
import { Emojis } from "./lib/emojis.js";
import { Correria, ROTA as TOOLS_ROUTE, lembrarTela, telaGuardada } from "./lib/correria.js";
import { Integracao, ROUTE as NOW_ROUTE, NOTES_ROUTE, trechos, blocosDaCasa, anotacoesDoItem, clockOf, panelOf } from "./lib/integracao.js";
import { Inventario } from "./lib/inventario.js";
import { leAgora } from "./lib/de-novo.js";
import { PessoasCronologia } from "./lib/pessoas-cronologia.js";
import { listTools, callTool, conheceInv, lerArquivo, porNaLista, recursosDe, ToolError, UnknownTool } from "./lib/ferramentas.js";
import { Compras } from "./lib/compras.js";
import { comCardapio } from "./lib/cardapio.js";
import { Notebook } from "./lib/notebook.js";
import { sameName } from "./lib/schedule.js";
import { recusa } from "./lib/administra.js";
import { falhaDoPrograma } from "./lib/falha.js";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const WWW = path.join(HERE, "www");
const NOVIDADES = lerNovidades(); // o CHANGELOG.md não muda com o app aberto
const DEV = process.env.MEMORIA_DEV === "1";
const PORT = Number(process.env.PORT || 8099);
const HA_URL = process.env.HA_WS_URL || "ws://supervisor/core/websocket";
const HA_REST = process.env.HA_REST_URL || "http://supervisor/core/api";
const TOKEN = process.env.SUPERVISOR_TOKEN || process.env.HA_TOKEN || "";
const DATA_DIR = process.env.DATA_DIR || "/data";
const MEDIA_DIR = process.env.MEDIA_DIR || "/media";
const SHARE_DIR = process.env.SHARE_DIR || "/share/memoria";
const INGRESS_IPS = new Set(["172.30.32.2"]);
const MAX_UPLOAD = 30 * 1024 * 1024;
const MAX_IMPORT = (DEV && Number(process.env.MEMORIA_MAX_IMPORT)) || 500 * 1024 * 1024; // 1.132.0: um backup leva as fotos das folhas (o mesmo do ResolvIA)

const stamp = () => new Date().toISOString().replace("T", " ").slice(0, 19);
const log = {
  info: (m) => console.log(`${stamp()} INFO ${m}`),
  warn: (m) => console.warn(`${stamp()} WARNING ${m}`),
  error: (m) => console.error(`${stamp()} ERROR ${m}`),
};
if (!TOKEN) log.error("Sem SUPERVISOR_TOKEN. O homeassistant_api está ligado no app?");

const store = new Store(DATA_DIR, log);
/** 1.133.0: o armazém para tudo o que não é a tela de alguém: sem os blocos Só eu vejo. */
const fora = deFora(store);
// 1.104.0: o histórico dos Gráficos (as folhas escritas por dia e pessoa, os blocos usados no Agora e desde quando cada
// item das caixas de marcar está aberto), em /data/historico_edicoes.json e /data/historico_checks.json
const historico = new Historico(DATA_DIR, log);
if (!store.arquivo.naoAbriu) historico.semear(store.data); // a casa que não abriu não tira do histórico as folhas dela
store.onText = (page, antes, quem) => historico.escreveu(page, antes, quem);
store.onMark = (bloco) => historico.marcou(bloco);
const emojis = new Emojis(DATA_DIR, log); // 1.41.0: the pictures of the emojis, for the Relatório in PDF
const ha = new HAClient(HA_URL, TOKEN, log);
const ai = new AI({ ha, log, mediaDir: MEDIA_DIR, selected: () => store.data.app.ai_entity || "", selectedPhotos: () => store.data.app.ai_photos || "" });
const voice = new Voice({ ha, rest: HA_REST, token: TOKEN, log, pick: () => store.data.app.voice_engine || "" });
// Mais › Configurações › Integrações › Usar IA: off, nothing goes to the AI
const aiOff = () => store.data.app.ai_off === true;
// Opções › Usar categorias (1.105.0: desligado, nem a Conversa nem o CorrerIA veem as categorias)
const catsOff = () => store.data.app.cats_off === true;
const offError = () => Object.assign(new Error("A IA está desligada em Mais › Configurações › Integrações."), { code: "ai_off" });
// Criar sensores (1.23.0, like the ResolvIA): one switch for all of them (MemorIA agora and Chamadas de IA hoje)
const sensorsOn = () => store.data.app.sensor !== false;
// 1.109.0 (sensores.md): o próximo e os dias sem escrever vão e saem com ele (SensoresMais)
const sensor = new Sensor({ store: fora, log, restUrl: HA_REST, token: TOKEN, enabled: () => store.data.app.sensor !== false, outros: new SensoresMais({ store: fora, log, restUrl: HA_REST, token: TOKEN, enabled: () => store.data.app.sensor !== false, hist: () => historicoPara(historico.estado(), store.data) }) });
// Uso da IA (1.17.0, like the other apps): the calls to ai_task counted here; sensor.memoria_ia_hoje only when turned on
const usage = new AiUsage({ dir: DATA_DIR, sensor: "sensor.memoria_ia_hoje", label: "MemorIA", rest: HA_REST, token: TOKEN, log, enabled: () => sensorsOn() && !aiOff() });
/** One call to the AI, for Uso da IA: kind (mensagem, fotos, conversa), characters in and out, images, since when. */
function countAi(kind, { entity = "", input = 0, output = 0, images = 0, started, err = null, uso = null }) {
  usage.record({ kind, entity: entity || store.data.app.ai_entity || "", input, output, images, seconds: (Date.now() - started) / 1000, result: resultOf(err), uso });
}
const backups = new Backups({ dir: SHARE_DIR, ...(DEV && process.env.MEMORIA_LIVRE ? { livre: () => Number(process.env.MEMORIA_LIVRE) } : {}) });
backups.limpar();
const fotos = new Fotos(path.join(DATA_DIR, "fotos"), log);
// Mais › Configurações › Integrações › CorrerIA (off unless turned on; it doesn't need Usar IA: the AI is the CorrerIA's,
// the Claude's or the Gemini's)
// 1.74.0 («Adicionar pelo CorrerIA»; o dono: "não queria escrever as telas do zero no correria para inserir, ele deveria
// abrir a tela do próprio app"): o correria.json leva também a tela (o endereço da tela no navegador, do X-Ingress-Path,
// guardado em /data/tela.txt) e os novos (o que o + daqui cria, só o que está ligado), e o CorrerIA abre a janela de
// cadastro daqui por cima dele (<tela>/?novo=<tipo>&janela=1)
const TELA_FILE = path.join(DATA_DIR, "tela.txt");
let tela = telaGuardada(TELA_FILE);
const correria = new Correria({
  about: { app: "memoria", nome: "MemorIA", assunto: "anotações em blocos (cadernos): folhas, categorias e links" },
  dir: SHARE_DIR, dataDir: DATA_DIR, port: PORT, version: VERSION, log, enabled: () => correriaOn(),
  url: process.env.MEMORIA_URL_INTERNA || "",
  // 1.105.0: e o recursos (o que está ligado aqui, com os ids da família: categorias, comodos, equipamentos, bens e ia)
  extra: () => ({ ...(tela ? { tela } : {}), novos: novosDaqui(), recursos: recursosAqui() }),
});
const correriaOn = () => store.data.app.correria === true;
// 1.108.0 (o dono: «tem que ter como configurar os dois [Claude e Gemini] e em todos os apps… lá nas caixas de seleção das
// IAs»): the Claude and the Gemini of the CorrerIA in the AI selects, with this option on (lib/correria.js)
ai.correria = correria;
// 1.125.0: the Gemini of the CorrerIA in the Falar too, for who chooses it (lib/voice.js)
voice.gemini = correria.paraFalar(usage);
// 1.106.0 (o dono: «Podem fazer o Gemini no memória também»): «Mandar ao Gemini Notebook», pela pasta de entrada do share
// (lib/notebook.js); só com o CorrerIA ligado aqui e conectado ao Gemini Notebook lá (o estado.json dele)
const notebook = new Notebook({ shareRoot: path.dirname(SHARE_DIR), appDir: SHARE_DIR, dataDir: DATA_DIR, log });
const nbOn = () => correriaOn() && notebook.conectado();
// 1.130.0 (a ideia ME-N01): os ingredientes de uma folha na lista de compras do EconomIA, quando ele aceita (lib/compras.js)
const compras = new Compras({ shareDir: path.dirname(SHARE_DIR) });
const comprasOn = () => compras.info() !== null;
const recursosAqui = () => recursosDe(store.data.app, { notebook: nbOn(), compras: comprasOn(), cardapio: comCardapio(fora.data).length > 0 });
const notebookTela = () => notebook.paraTela(fora.data, nbOn());
/** Manda o bloco (a tela, a ferramenta e o «Mandar de novo quando mudar»); a tela de todos ouve o status. */
function mandarAoNotebook(block) {
  if (!nbOn()) throw Object.assign(new Error("O Gemini Notebook não está conectado no CorrerIA."), { code: "invalid_format" });
  if (block.so) throw Object.assign(new Error("Um bloco com Só eu vejo não vai para o Gemini Notebook."), { code: "invalid_format" });
  const r = notebook.mandar(fora.data, block, { cats: store.data.app.cats_off !== true });
  log.info(`Gemini Notebook: o bloco ${block.id} foi para a fila do CorrerIA${r.partes > 1 ? ` (${r.partes} partes)` : ""}`);
  return { ...r, evento: { kind: "notebook", notebook: notebookTela() } };
}
/** O que o + daqui cria, na ordem dele (a folha, o bloco e, em Mais › Categorias, a categoria); sem as categorias, sem ela. */
function novosDaqui() {
  return [
    { tipo: "folha", nome: "Folha", ic: "notebook-text" },
    { tipo: "bloco", nome: "Bloco", ic: "notebook" },
    ...(store.data.app.cats_off === true ? [] : [{ tipo: "categoria", nome: "Categoria", ic: "tag" }]),
  ];
}
/** Um pedido da tela (pelo ingress): o endereço dela, guardado; mudou, o correria.json de novo. */
function notarTela(req) {
  const t = lembrarTela(req.headers, TELA_FILE);
  tela = t.tela;
  if (t.mudou && correriaOn()) correria.publish();
  if (t.mudou && equipsOn()) integracao.publish(); // 1.98.0: o InventarIA abre a Nova folha daqui pela tela
}
// as lembranças da casa (do CorrerIA) vão para a IA daqui, só com a opção CorrerIA ligada
// 1 memória só, da casa, de todos os apps da família: na pasta share do Home Assistant, fora da pasta de cada app
const MEMORIA_ARQ = process.env.MEMORIA_IA_ARQ || path.join(path.dirname(SHARE_DIR), "familia", "memoria_ia.json");
comLembrancas(() => memoriaIa.memoriaTexto(MEMORIA_ARQ));
// the other apps of the family (the CronologIA): what holds now, always on, with the key of share/memoria/integracao.json
// 1.86.0: o arquivo leva também as anotacoes (a rota das anotações de um equipamento), só com Usar equipamentos ligado
// 1.98.0 (o dono, no InventarIA: "opção de nova folha aqui"): e a tela (o endereço da tela no navegador), para a ficha do item
// abrir a janela Nova folha daqui (<tela>/?novo=folha&janela=1&equipamento=<id>&nome=<nome>)
const integracao = new Integracao({ dataDir: DATA_DIR, shareDir: SHARE_DIR, port: PORT, version: VERSION, log, extra: () => (equipsOn() ? { anotacoes: NOTES_ROUTE, ...(tela ? { tela } : {}) } : {}) });
// 1.86.0 (o dono: "no memória igual os outros apps, eu poder integrar com o inventaria para integrar com cômodos ou
// equipamentos e daí na parte de agrupar poder agrupar por equipamentos, bem no padrão resolvia"): Integrações ›
// InventarIA › Usar cômodos e Usar equipamentos (desligados de início), lidos do InventarIA como no ResolvIA
const roomsOn = () => store.data.app.rooms_on === true;
const equipsOn = () => store.data.app.equips_on === true;
const bensOn = () => store.data.app.bens_on === true; // 1.87.0: a área Bens do InventarIA
const inventario = new Inventario({ shareDir: path.dirname(SHARE_DIR), log, enabled: roomsOn, items: equipsOn, bens: bensOn, onChange: () => leuInventario() });
// 1.129.8: the item joined to another one in the InventarIA answers for the one that stayed. The block keeps the id of before
// and only what goes out is changed: brought back there, the item has its blocks again
let juntados = new Map();
const deAgora = (id) => juntados.get(id) || id;
const paraTela = (b) => (b && Array.isArray(b.equips) && b.equips.some((id) => juntados.has(id)) ? { ...b, equips: [...new Set(b.equips.map(deAgora))] } : b);
const dadosDaTela = (d) => (juntados.size && d && Array.isArray(d.blocks) ? { ...d, blocks: d.blocks.map(paraTela) } : d);
/** The items of a block as the screen sends them, with the ids it had here. 1.129.9: past the limit, the joined ones go by the id of
 * who stayed (the cut took out the item just added). */
function equipsDaTela(vistos, tinha) {
  const ids = vistos.map((id) => { const dele = (tinha || []).filter((x) => deAgora(x) === id); return dele.length ? dele : [id]; });
  for (let i = ids.length - 1; i >= 0 && new Set(ids.flat()).size > MAX_EQUIPS; i--) if (ids[i].length > 1) ids[i] = [vistos[i]];
  return [...new Set(ids.flat())];
}
function leuInventario() {
  const antes = juntados;
  juntados = inventario.juntados;
  broadcast({ kind: "rooms", rooms: inventario.state });
  for (const block of store.data.blocks) if ((block.equips || []).some((id) => (antes.get(id) || id) !== deAgora(id))) broadcast({ kind: "block", block });
}
/** O InventarIA para as ferramentas do CorrerIA: o que está ligado, os cômodos e os equipamentos lidos. */
const invCtx = () => ({ rooms: roomsOn(), equips: equipsOn(), comodos: inventario.state.comodos || [], itens: inventario.state.itens || [], juntados, erro: inventario.state.erro });
const watchers = new Set(); // {session, id}

// 1.113.0: the people and pets of the CronologIA with their colors (the buttons of a person here)
const pessoasCronologia = new PessoasCronologia({ shareRoot: path.dirname(SHARE_DIR) });

// De quem é: the people of the house (person.* in Home Assistant), [{id, name, user_id}] by name, kept for a minute
let peopleCache = { at: 0, list: null };
async function people(fresh = false) {
  if (!fresh && peopleCache.list && Date.now() - peopleCache.at < 60000) return peopleCache.list;
  // without Home Assistant right now: the last ones known (none: it fails, and the screen offers a name to write)
  if (!ha.ready && peopleCache.list) return peopleCache.list;
  const states = (await ha.sendNow({ type: "get_states" }, 15000)) || [];
  const list = states
    .filter((st) => /^person\.[a-z0-9_]+$/.test(st.entity_id || ""))
    .map((st) => ({ id: st.entity_id, name: String((st.attributes && st.attributes.friendly_name) || st.entity_id.slice(7)).slice(0, 80), user_id: (st.attributes && st.attributes.user_id) || null }))
    .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  peopleCache = { at: Date.now(), list };
  return list;
}
const peopleSafe = (fresh) => people(fresh).catch(() => null);

/** Quem escreve, para o histórico: a pessoa da casa deste login (a última lista lida) ou, sem ela, o nome do login. */
function quemEscreve(user) {
  const me = user.id && peopleCache.list ? peopleCache.list.find((p) => p.user_id === user.id) : null;
  return me ? me.name : user.name || "";
}

/**
 * The people for the screen: the names, and the person of this login ("": a login that is not a person of the house);
 * pessoas (1.113.0): the people and pets of the CronologIA with their colors ([{nome, pet, cor}]; without it, []).
 */
async function peopleFor(user, fresh = false) {
  const list = (await peopleSafe(fresh)) || [];
  const me = user.id ? list.find((p) => p.user_id === user.id) : null;
  return { people: list.map((p) => p.name), person: me ? me.name : "", pessoas: pessoasCronologia.lista() };
}

/** Avisa as telas. `antes` (1.133.0): como o bloco ou a folha era, para quem deixou ou passou a ver (lib/privado.js). */
function broadcast(event, antes) {
  const e = dadosDaTela(event);
  const vai = juntados.size ? { ...e, ...(e.block ? { block: paraTela(e.block) } : {}), ...(e.data ? { data: dadosDaTela(e.data) } : {}) } : e;
  for (const w of watchers) {
    const dele = avisoPara(vai, store.data, w.session.user.id, antes);
    if (dele) w.session.event(w.id, dele);
  }
  sensor.changed();
}

ha.on("ready", async () => {
  try {
    const config = await ha.send({ type: "get_config" });
    if (config && config.time_zone && process.env.TZ !== config.time_zone) {
      process.env.TZ = config.time_zone;
      log.info(`Fuso horário: ${config.time_zone}`);
    }
  } catch (err) {
    log.warn(`get_config falhou: ${err.message}`);
  }
  sensor.publish(true);
});

// ------------------------------------------------------------------ browser side

/** The user of Home Assistant of a request: the header the ingress puts (MEMORIA_DEV_USER_ID: test hook, dev mode only). */
const usuarioDe = (headers) => headers["x-remote-user-id"] || (DEV && process.env.MEMORIA_DEV_USER_ID) || "";
/**
 * 1.120.0 (o dono, da revisão da primeira versão: "sim para todos"): what only who administers Home Assistant does
 * (lib/administra.js), with the Importar of handleImport. A child or a guest with a user there opened the app and erased it all.
 */
const SO_QUEM_ADMINISTRA = { "memoria/versions/restore": "restaurar", "memoria/backups/restore": "restaurar", "memoria/data/erase": "zerar" };
/**
 * null when they may; else what to answer: {code, status, message}. 1.121.0: with Home Assistant away it says so at once. It
 * waited up to 8 s for it, and two taps on Restaurar did it twice when it came back, over what had been written meanwhile.
 */
const soQuemAdministra = (userId, acao) => recusa({ send: (msg) => ha.sendNow(msg) }, userId, acao, DEV);

/** 1.129.6: o que a tela lê do que falhou. A mensagem do programa, em inglês, fica no registro. */
function dizer(err) {
  const frase = falhaDoPrograma(err);
  if (frase) log.warn(`Falhou: ${(err && err.stack) || err}`);
  return frase || err.message || String(err);
}

class Session {
  constructor(ws, headers) {
    this.ws = ws;
    this.subs = new Set();
    this.user = {
      id: usuarioDe(headers),
      name: headers["x-remote-user-display-name"] || headers["x-remote-user-name"] || "",
    };
    ws.on("message", (text) => this.onMessage(text));
    ws.on("close", () => {
      for (const w of [...watchers]) if (w.session === this) watchers.delete(w);
    });
    ha.avisar(ws); // without Home Assistant, the screen says so
    store.arquivo.avisar(ws); // the data that did not open or is not being saved (a full disk), too
  }

  send(obj) {
    this.ws.send(JSON.stringify(obj));
  }
  result(id, result = null) {
    this.send({ id, type: "result", success: true, result });
  }
  /** Grava uma folha e avisa as telas; `quem` (1.127.0) só quando o texto mudou: a última folha que a pessoa escreveu. */
  salvaFolha(id, pageId, fn) {
    const quem = quemEscreve(this.user);
    const { updated, block: bloco } = store.page(pageId) || {};
    const page = store.comAutor(quem, fn);
    this.result(id, page);
    broadcast({ kind: "page", page, ...(page.updated === updated ? {} : { quem }) }, { bloco });
  }
  /** 1.133.0, Só eu vejo: a tela manda ligado ou desligado, e o servidor põe o login dela; o bloco é sempre de quem ligou. */
  soMeu(bloco, atual) {
    if (!bloco || typeof bloco !== "object") return bloco;
    const { so, ...b } = bloco;
    if (so === true && !this.user.id) throw Object.assign(new Error("Para usar o Só eu vejo, abra o MemorIA pelo Home Assistant, com o seu login."), { code: "invalid_format" });
    if (so !== undefined) b.so = so === true ? this.user.id : "";
    const meu = b.so !== undefined ? b.so : atual && atual.so;
    if (!meu || !peopleCache.list) return b;
    const eu = peopleCache.list.find((p) => p.user_id === this.user.id);
    return { ...b, owner: eu ? eu.name : "" };
  }
  error(id, code, message, extra) {
    this.send({ id, type: "result", success: false, error: { code, message, ...(extra || {}) } });
  }
  event(id, event) {
    this.send({ id, type: "event", event });
  }

  async onMessage(text) {
    let msg;
    try {
      msg = JSON.parse(text);
    } catch (e) {
      return;
    }
    const { id, type } = msg || {};
    if (!Number.isInteger(id)) return;
    try {
      await pedidoDaTela(() => this.handle(id, type, msg));
    } catch (err) {
      this.error(id, err.code || "failed", dizer(err), err.page ? { page: err.page } : null);
    }
  }

  async handle(id, type, msg) {
    // before anything else, also before the copy that restoring and erasing keep
    const nao = Object.hasOwn(SO_QUEM_ADMINISTRA, type) && (await soQuemAdministra(this.user.id, SO_QUEM_ADMINISTRA[type]));
    if (nao) return this.error(id, nao.code, nao.message);
    // 1.133.0: o bloco Só eu vejo de outra pessoa não existe para este login, nem com o id dele na mão
    const uid = this.user.id;
    const alvos = [msg.page_id, msg.block_id, msg.item_id, (msg.page || {}).id, (msg.page || {}).block, (msg.block || {}).id];
    if (alvos.some((x) => escondido(store, x, uid))) return this.error(id, "invalid_format", "Esse bloco não existe mais.");
    switch (type) {
      case "ping":
        return this.send({ id, type: "pong" });

      // 1.129.0: o Sobre › Novidades da versão, o que o CHANGELOG.md diz
      case "memoria/novidades":
        return this.result(id, { versoes: NOVIDADES });

      case "memoria/bootstrap": {
        // 1.116.1: a última leitura do InventarIA falhou: pergunta de novo agora (o que chegar vai para as telas abertas)
        if (inventario.state.erro) inventario.refresh().catch(() => {});
        const [aiStatus, who] = await Promise.all([ai.status().catch((err) => ({ ready: false, images: false, entities: [], reason: err.message })), peopleFor(this.user)]);
        // atalho: Opções › Atalho no celular, the path of the panel (null outside Home Assistant)
        return this.result(id, { version: VERSION, atalho: panelOf(), user: { name: this.user.name, person: who.person, login: !!uid }, people: who.people, pessoas: who.pessoas, ai: aiStatus, data: dadosDaTela(vistos(store.data, uid)), escritas: historico.deHoje(quemEscreve(this.user)).slice(0, 10), correria: { ultimo: correria.last }, rooms: inventario.state, notebook: notebookTela(), compras: comprasOn() });
      }

      // 1.86.0, Integrações › InventarIA: os cômodos e os equipamentos lidos (refresh: lê de novo agora)
      case "memoria/rooms/get":
        return this.result(id, inventario.state);
      case "memoria/rooms/refresh":
        return this.result(id, await inventario.refresh());

      // De quem é (the block's sheet): the people of the house, fresh, and the person of this login
      case "memoria/people":
        return this.result(id, await peopleFor(this.user, true));

      case "memoria/ai/status": {
        return this.result(id, await ai.status());
      }

      case "memoria/voice/status":
        return this.result(id, await voice.status({ fresh: !!msg.fresh }));

      // Mais › Configurações › Integrações › Memória da IA: uma memória só, da casa, de todos os apps (lib/memoria-ia.js)
      case "memoria/memoria_ia/get":
      case "memoria/memoria_ia/add":
      case "memoria/memoria_ia/del":
        return this.result(id, memoriaIa.comando(type.split("/")[2], msg, "MemorIA", (this.user && this.user.name) || "", MEMORIA_ARQ));

      // Mais › Configurações › Integrações › Uso da IA
      case "memoria/usage":
        return this.result(id, usage.summary());

      // Conversa (the chat beside the microphone): one turn -> {reply, actions, provider}
      case "memoria/ai/chat": {
        if (aiOff()) throw offError();
        const started = Date.now();
        const input = JSON.stringify([msg.messages, msg.context]).length;
        let out;
        try {
          out = await ai.chat({ messages: msg.messages, context: msg.context }, new Date(), [], { categorias: !catsOff() });
        } catch (err) {
          if (err.code !== "invalid_format" && err.code !== "no_ai") countAi("conversa", { input, started, err });
          throw err;
        }
        countAi("conversa", { entity: out.entity, input, output: (out.reply || "").length + JSON.stringify(out.actions || []).length, started, uso: out.uso });
        log.info(`Conversa via ${out.provider}: ${out.actions.length} ações em ${((Date.now() - started) / 1000).toFixed(1)}s`);
        return this.result(id, out);
      }

      case "memoria/subscribe": {
        const w = { session: this, id };
        watchers.add(w);
        return this.result(id);
      }

      case "unsubscribe_events": {
        for (const w of [...watchers]) if (w.session === this && w.id === msg.subscription) watchers.delete(w);
        return this.result(id);
      }

      case "memoria/page/save": {
        return this.salvaFolha(id, (msg.page || {}).id, () => store.savePage(msg.page));
      }

      // 1.119.0: marcar uma caixa da folha, fora da escrita: só a linha
      case "memoria/page/check": {
        const pageId = String(msg.page_id || "");
        return this.salvaFolha(id, pageId, () => store.checkLine(pageId, msg.n, msg.text, msg.done !== false));
      }

      case "memoria/page/delete": {
        const pageId = String(msg.page_id || "");
        if (store.deletePage(pageId)) broadcast({ kind: "page_deleted", id: pageId });
        return this.result(id);
      }

      // 1.128.0: o ⋯ da folha › Versões desta folha
      case "memoria/page/versoes":
        return this.result(id, store.versoesDaFolha(String(msg.page_id || "")));
      case "memoria/page/voltar": {
        const pageId = String(msg.page_id || "");
        return this.salvaFolha(id, pageId, () => store.voltarFolha(pageId, msg.em));
      }

      // Marcar no Agora: the ticked lines of a sheet for one time of it (the text doesn't change)
      // 1.104.0, Gráficos: o histórico (lib/historico.js), para as contas da tela (lib/graficos.js)
      case "memoria/historico":
        return this.result(id, historicoPara(historico.estado(), store.data, uid));

      // 1.106.0: o Gemini Notebook (o status de cada bloco) e o «Mandar ao Gemini Notebook» do Ajustes do bloco
      case "memoria/notebook":
        return this.result(id, notebookTela());
      case "memoria/notebook/mandar": {
        const block = store.block(String(msg.block_id || ""));
        if (!block) throw Object.assign(new Error("bloco não existe"), { code: "invalid_format" });
        const r = mandarAoNotebook(block);
        this.result(id, r.evento.notebook);
        return broadcast(r.evento);
      }

      // 1.130.0: o ⋯ da folha › Pôr na lista de compras: o que o EconomIA sabe de cada nome, o Pôr e o Desfazer dele
      case "memoria/compras/saber":
        return this.result(id, await compras.saber(msg.nomes));
      case "memoria/compras/por":
        return this.result(id, await compras.por(msg.nomes));
      case "memoria/compras/tirar":
        return this.result(id, await compras.tirar(msg.nomes));

      case "memoria/marks/save": {
        const pageId = String(msg.page_id || "");
        // a tela manda a linha que mudou (line, marked); o conjunto inteiro (lines) fica para uma tela de antes
        const marks = "line" in msg ? store.markLine(pageId, msg.at, msg.line, msg.marked !== false) : store.saveMarks(pageId, msg.at, msg.lines);
        this.result(id, marks);
        return broadcast({ kind: "marks", id: pageId, marks });
      }

      case "memoria/block/save": {
        const atual = msg.block && store.data.blocks.find((b) => b.id === msg.block.id);
        if (atual && Array.isArray(msg.block.equips)) msg.block.equips = equipsDaTela(msg.block.equips, atual.equips);
        const so = atual && atual.so;
        const block = store.saveBlock(this.soMeu(msg.block, atual));
        this.result(id, paraTela(block));
        return broadcast({ kind: "block", block }, { so });
      }

      // 1.131.0: o Cardápio da semana: o que vai num dia (page, txt ou nada, que tira)
      case "memoria/cardapio/dia": {
        const block = store.saveCardapio(String(msg.block_id || ""), String(msg.dia || ""), msg.escolha);
        this.result(id, paraTela(block));
        return broadcast({ kind: "block", block });
      }

      case "memoria/block/delete": {
        const blockId = String(msg.block_id || "");
        const pages = store.deleteBlock(blockId);
        this.result(id, { pages });
        return broadcast({ kind: "block_deleted", id: blockId, pages });
      }

      // 1.119.0: o Desfazer do Apagar bloco (o bloco, as folhas e as marcas do Agora)
      case "memoria/block/restore": {
        const volta = store.restaurar(String(msg.block_id || ""));
        this.result(id, volta);
        return broadcast({ kind: "block_restored", ...volta });
      }

      case "memoria/category/save": {
        const category = store.saveCategory(msg.category);
        this.result(id, category);
        return broadcast({ kind: "category", category });
      }

      case "memoria/category/delete": {
        const catId = String(msg.category_id || "");
        // 1.100.0: em algum bloco, ela fica inativa (o evento category, com o inactive); em nenhum, sai de vez
        const r = store.removeCategory(catId);
        if (r.inativa) {
          this.result(id, { inativa: true, category: r.category, blocks: [] });
          return broadcast({ kind: "category", category: r.category });
        }
        this.result(id, { blocks: r.blocks });
        return broadcast({ kind: "category_deleted", id: catId, blocks: r.blocks });
      }

      // the card «Os dados não abriram» of Agora, read: it goes away for the whole house
      // 1.128.0: Dados › Apagados: as folhas e os blocos apagados nos últimos 30 dias, e o Trazer de volta de cada um
      case "memoria/apagados/list":
        return this.result(id, store.guardados.lista(store.data).filter((x) => !escondido(store, x.id, uid)));
      case "memoria/apagados/voltar": {
        const volta = store.restaurar(String(msg.item_id || ""));
        this.result(id, volta);
        return broadcast({ kind: "block_restored", ...volta });
      }

      case "memoria/dados/entendi":
        store.arquivo.entendi();
        return this.result(id);

      case "memoria/versions/list":
        return this.result(id, listVersions(store.versionsDir));

      case "memoria/versions/restore": {
        const raw = readVersion(store.versionsDir, String(msg.name || ""));
        replaced(store.replaceAll(raw, "antes-de-restaurar", uid), `versão ${msg.name}`);
        return this.result(id, counts(uid));
      }

      case "memoria/backups/list":
        return this.result(id, backups.list());

      case "memoria/backups/create":
        return this.result(id, await makeBackup());

      case "memoria/backups/restore": {
        const raw = backups.read(String(msg.name || ""));
        fotos.trazer(raw.fotos_do_zip);
        replaced(store.replaceAll(raw, "antes-de-restaurar", uid), `backup ${msg.name}`);
        return this.result(id, counts(uid));
      }

      case "memoria/data/erase": {
        replaced(store.erase(), "começar do zero");
        return this.result(id, counts(uid));
      }

      case "memoria/settings/save": {
        const settings = applySettings({ periods: msg.periods, app: msg.app });
        this.result(id, settings);
        return broadcast({ kind: "settings", ...settings });
      }

      default:
        return this.error(id, "unknown_command", `Comando desconhecido: ${type}`);
    }
  }
}

/** Mais › Configurações (and memoria_mudar_opcoes, 1.53.0): saved, with what each one sets going. */
function applySettings({ periods, app }) {
  if (app && "voice_engine" in app) voice.forget();
  const wasOn = correriaOn();
  const novosAntes = JSON.stringify([novosDaqui(), recursosAqui()]);
  const invAntes = `${roomsOn()}|${equipsOn()}|${bensOn()}`;
  // 1.53.1 (o dono: "se o usar IA tá desativado não faz sentido esse sensor de IA"): o sensor de IA só com o Usar IA ligado
  const iaWas = usage.enabled();
  const agoraWas = sensorsOn();
  const settings = store.saveSettings({ periods, app });
  if (app && "backup_auto" in app) backupSozinho();
  if (usage.enabled() !== iaWas) (iaWas ? usage.remove() : usage.publish()).catch(() => {});
  // Criar sensores: desligado, o sensor.memoria_agora sai do Home Assistant; ligado, vai já
  if (sensorsOn() !== agoraWas) (agoraWas ? sensor.remove() : sensor.publish(true)).catch(() => {});
  if (correriaOn() !== wasOn) {
    correria.publish();
    log.info(`CorrerIA ${correriaOn() ? "ligado" : "desligado"}`);
  } else if (correriaOn() && JSON.stringify([novosDaqui(), recursosAqui()]) !== novosAntes) correria.publish(); // 1.74.0: as categorias ligadas ou não; 1.105.0: o recursos
  if (`${roomsOn()}|${equipsOn()}|${bensOn()}` !== invAntes) {
    // 1.86.0: lê o InventarIA de novo e, com os equipamentos ligados ou não, o integracao.json leva ou não as anotacoes
    inventario.refresh().catch(() => {});
    integracao.publish();
  }
  return settings;
}

async function makeBackup() {
  store.arquivo.conferir(); // never an empty house in the place of the one that did not open
  const out = await backups.create(store.data, VERSION, fotos.doZip(store.data));
  log.info(`Backup criado em ${out.folder}/${out.name}`);
  return out;
}

/** 1.128.0, Dados › Criar backup sozinho (1.129.0: ligado de início; guarda só o desligado): o mesmo ZIP, quando não há nenhum dos
 *  últimos 7 dias. A casa vazia e a que só tem os dois blocos de exemplo, sem ninguém ter mexido, não viram backup. 1.129.2: nunca
 *  enche o disco do Home Assistant: com pouco espaço livre, espera. */
async function backupSozinho() {
  if (store.data.app.backup_auto === false || store.arquivo.naoAbriu || intocada(store.data)) return;
  try {
    if (!backups.falta()) return;
    if (backups.semEspaco()) log.warn("Backup sozinho: há menos de 2 GB livres na pasta share");
    else await makeBackup();
  } catch (err) {
    log.warn(`Backup sozinho: ${err.message}`);
  }
}

const counts = (uid) => {
  const d = vistos(store.data, uid);
  return { blocks: d.blocks.length, pages: d.pages.length };
};

/** Everything changed at once (import, restore, erase): every screen reloads. */
function replaced(data, what) {
  if (what === "começar do zero") historico.zerar();
  else historico.semear(data);
  log.info(`Dados trocados (${what}): ${data.blocks.length} blocos, ${data.pages.length} folhas`);
  broadcast({ kind: "reset", data });
}

// ------------------------------------------------------------------ HTTP

const FILES = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/index.html": ["index.html", "text/html; charset=utf-8"],
  "/memoria.js": ["memoria.js", "text/javascript; charset=utf-8"],
  "/selectsheet.js": ["selectsheet.js", "text/javascript; charset=utf-8"],
  "/hatema.js": ["hatema.js", "text/javascript; charset=utf-8"],
};

function allowed(req) {
  if (DEV) return true;
  const ip = (req.socket.remoteAddress || "").replace(/^::ffff:/, "");
  return INGRESS_IPS.has(ip);
}

const SEC_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "same-origin",
  "Permissions-Policy": "geolocation=(), payment=(), usb=(), camera=(self), microphone=(self)",
  "Cross-Origin-Resource-Policy": "same-origin",
};
const HTML_CSP = csp("", { connect: "ws: wss:" });  // o WebSocket do app: o Safari não aceita o 'self' para ws/wss
const acceptsGzip = (req) => /\bgzip\b/i.test(String((req && req.headers && req.headers["accept-encoding"]) || ""));
const parseUrl = (u) => { try { return new URL(u || "/", "http://x"); } catch { return null; } };
const etagMatch = (req, etag) => String((req && req.headers && req.headers["if-none-match"]) || "").split(",").some((t) => t.trim().replace(/^W\//, "") === etag.replace(/^W\//, ""));
const gzipCache = new Map();
// o gzip fora do laço do Node: comprimir um arquivo grande da tela no Raspberry Pi parava todos os pedidos
const gzipAsync = (buf, opts = {}) => new Promise((ok, falhou) => zlib.gzip(buf, opts, (err, gz) => (err ? falhou(err) : ok(gz))));
// com a pilha: só a mensagem não diz de onde veio
process.on("unhandledRejection", (err) => log.warn(`Rejeição não tratada: ${err && err.stack ? err.stack : err}`));

function sendJson(res, status, obj) {
  // uma resposta só: com o gzip assíncrono, um 500 de um erro depois não passa na frente da resposta que já saiu
  if (res.headersSent || res.respondendo) return;
  res.respondendo = true;
  let body = Buffer.from(JSON.stringify(obj));
  const headers = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", Vary: "Accept-Encoding", ...SEC_HEADERS };
  const enviar = (corpo, extra) => {
    if (res.writableEnded || res.destroyed) return;
    res.writeHead(status, { ...headers, ...extra, "Content-Length": corpo.length });
    res.end(corpo);
  };
  if (body.length < 1024 || !acceptsGzip(res.req)) return enviar(body);
  gzipAsync(body, { level: 1 }).then((gz) => enviar(gz, { "Content-Encoding": "gzip" }), () => enviar(body));
}

/**
 * POST /api/chat {messages, context, files: [{data (base64), mime, nome}]} -> {reply, actions, provider}: the Conversa with
 * the clip (1.26.0: Tirar foto, Escolher fotos, Escolher arquivo). Without files, the screen uses memoria/ai/chat.
 */
function handleChat(req, res) {
  const chunks = [];
  let size = 0;
  let aborted = false;
  req.on("error", () => {});
  req.on("data", (c) => {
    size += c.length;
    if (aborted) { if (size > 4 * MAX_UPLOAD) req.destroy(); return; }
    if (size > MAX_UPLOAD) {
      aborted = true;
      sendJson(res, 413, { error: "Arquivo grande demais" });
      return;
    }
    chunks.push(c);
  });
  req.on("end", async () => {
    if (aborted) return;
    let body;
    try {
      body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
      if (!body || typeof body !== "object") throw new Error("inválido");
    } catch (e) {
      return sendJson(res, 400, { error: "JSON inválido" });
    }
    const started = Date.now();
    const images = Array.isArray(body.files) ? body.files.length : 0;
    const input = JSON.stringify([body.messages, body.context]).length;
    try {
      if (aiOff()) throw offError();
      let out;
      try {
        out = await ai.chat({ messages: body.messages, context: body.context }, new Date(), body.files, { categorias: !catsOff() });
      } catch (err) {
        if (!["invalid_format", "no_ai", "no_vision", "gone", "unavailable", "no_media", "ai_off"].includes(err.code)) countAi("conversa", { input, images, started, err });
        throw err;
      }
      countAi("conversa", { entity: out.entity, input, output: (out.reply || "").length + JSON.stringify(out.actions || []).length, images, started, uso: out.uso });
      sendJson(res, 200, out);
    } catch (err) {
      log.warn(`Conversa com arquivo falhou: ${err.message}`);
      const code = err.code || "failed";
      sendJson(res, code === "invalid_format" ? 400 : ["no_ai", "no_vision", "gone", "unavailable", "no_media", "ai_off"].includes(code) ? 409 : 502, { error: dizer(err), code });
    }
  });
}

/** POST /api/extract {text?, images?: [{data(base64), mime}]} -> {text, provider} */
function handleExtract(req, res) {
  const chunks = [];
  let size = 0;
  let aborted = false;
  req.on("error", () => {});
  req.on("data", (c) => {
    size += c.length;
    if (aborted) { if (size > 4 * MAX_UPLOAD) req.destroy(); return; }
    if (size > MAX_UPLOAD) {
      aborted = true;
      sendJson(res, 413, { error: "Arquivo grande demais" });
      return;
    }
    chunks.push(c);
  });
  req.on("end", async () => {
    if (aborted) return;
    let body;
    try {
      body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
      if (!body || typeof body !== "object") throw new Error("inválido");
    } catch (e) {
      return sendJson(res, 400, { error: "JSON inválido" });
    }
    const started = Date.now();
    try {
      if (aiOff()) throw offError();
      const images = Array.isArray(body.images) ? Math.min(6, body.images.length) : 0;
      const kind = images ? "fotos" : "mensagem";
      const input = typeof body.text === "string" ? body.text.length : 0;
      let out;
      try {
        out = await ai.extract({ text: body.text, images: body.images });
      } catch (err) {
        if (!["invalid_format", "grande", "no_ai", "no_vision", "gone", "unavailable", "no_media", "ai_off"].includes(err.code)) countAi(kind, { input, images, started, err });
        throw err;
      }
      if (out.provider) countAi(kind, { entity: out.entity, input, output: out.text.length, images, started, uso: out.uso });
      log.info(`Leitura por IA via ${out.provider}: ${out.text.length} caracteres em ${((Date.now() - started) / 1000).toFixed(1)}s`);
      sendJson(res, 200, out);
    } catch (err) {
      log.warn(`Leitura por IA falhou: ${err.message}`);
      const setup = ["no_ai", "no_vision", "gone", "unavailable", "no_media", "ai_off"].includes(err.code);
      // um arquivo que não é foto nem PDF (o cleanFiles): 400, como na Conversa
      sendJson(res, err.code === "invalid_format" ? 400 : err.code === "grande" ? 413 : setup ? 409 : 502, { error: dizer(err), code: err.code || "failed" });
    }
  });
}

/** POST /api/voice (raw PCM, 16 kHz, 16-bit, mono) -> {text, engine}: Falar, through the speech-to-text of Home Assistant */
async function handleVoice(req, res) {
  try {
    if (aiOff()) throw offError();
    const pcm = await readRaw(req, MAX_VOICE_BYTES);
    const started = Date.now();
    const out = await voice.text(pcm);
    log.info(`Falar via ${out.engine}: ${out.text.length} caracteres em ${((Date.now() - started) / 1000).toFixed(1)}s`);
    sendJson(res, 200, out);
  } catch (err) {
    log.warn(`Falar: ${err.message}`);
    const status = err.code === "too_big" ? 413 : ["invalid_format", "not_understood", "no_stt", "ai_off"].includes(err.code) ? 409 : 502;
    sendJson(res, status, { error: dizer(err), code: err.code || "failed" });
  }
}

/**
 * GET|POST /api/integracao/ferramentas: the CorrerIA (the WhatsApp, the Claude and the Gemini), with the key of
 * share/memoria/correria.json. GET lists the tools; POST {nome, argumentos, pessoa, cliente} runs one -> {texto}
 * (400 {erro}: a bad argument, saying what works; 404: no such tool). Every screen hears what changed.
 */
async function handleTools(req, res) {
  if (!correria.authorized(req.headers)) return sendJson(res, 401, { erro: "Chave inválida ou CorrerIA desligado no MemorIA." });
  // 1.105.0: só as ferramentas do que está ligado (as categorias, os cômodos, os equipamentos e a IA)
  if (req.method === "GET") return sendJson(res, 200, listTools(recursosAqui()));
  if (req.method !== "POST") return sendJson(res, 405, { erro: "Use GET ou POST." });
  let body;
  try {
    body = JSON.parse((await readRaw(req, 22 * 1024 * 1024)).toString("utf8") || "{}"); // 1.44.0: with the file of ler_arquivo (up to 15 MB, in base64)
  } catch (err) {
    return sendJson(res, err.code === "too_big" ? 413 : 400, { erro: err.code === "too_big" ? "Pedido grande demais." : "JSON inválido." });
  }
  if (!body || typeof body !== "object") return sendJson(res, 400, { erro: "JSON inválido." });
  const cliente = String(body.cliente || "").replace(/\s+/g, " ").trim().slice(0, 40) || "CorrerIA";
  const pessoa = body.pessoa && typeof body.pessoa === "object" ? String(body.pessoa.nome || body.pessoa.id || "").slice(0, 60) : "";
  // De quem é: the person who asks, as a person of the house (by the id, person.ana, or the name)
  const house = await peopleSafe();
  let who = "";
  if (body.pessoa && typeof body.pessoa === "object") {
    const p = house && (house.find((x) => x.id === body.pessoa.id) || house.find((x) => sameName(x.name, body.pessoa.nome)));
    who = p ? p.name : house && house.length ? "" : String(body.pessoa.nome || "").replace(/\s+/g, " ").trim().slice(0, 80);
  }
  try {
    // 1.44.0: the reading of a photo or a PDF by the AI of this app (the one of the screen; Usar IA off: it says so)
    const ler = async (x) => {
      if (aiOff()) throw new Error("a IA está desligada no MemorIA (Mais › Configurações › Integrações › Usar IA).");
      return ai.extract(x);
    };
    if (!conheceInv(invCtx(), body.argumentos)) await leAgora(inventario); // 1.129.11: antes de dizer que não existe
    const out =
      body.nome === "ler_arquivo"
        ? { texto: await lerArquivo(body.argumentos, body.anexo, ler, Array.isArray(body.anexos) ? body.anexos : null), events: [] }
        : body.nome === "por_na_lista"
        ? { texto: await porNaLista(fora, body.argumentos, comprasOn() ? compras : null), events: [] }
        : await store.comAutor(who || pessoa, () => callTool(body.nome, body.argumentos, { store: fora, pessoa: who, people: house && house.map((p) => ({ id: p.id, name: p.name })), aplicar: applySettings, backup: makeBackup, inv: invCtx(), hist: () => historicoPara(historico.estado(), store.data), notebook: nbOn() ? mandarAoNotebook : null }));
    for (const ev of out.events) broadcast(ev);
    sendJson(res, 200, { texto: out.texto });
    if (body.nome === "agora") return; // 1.54.0: the Agora of the CorrerIA asks every minute: not a use
    log.info(`CorrerIA: ${cliente}${pessoa ? ` (${pessoa})` : ""} usou ${body.nome}`);
  } catch (err) {
    if (err instanceof UnknownTool) sendJson(res, 404, { erro: err.message });
    else if (err instanceof ToolError) sendJson(res, 400, { erro: err.message });
    else {
      log.warn(`CorrerIA: ${body.nome} falhou: ${err.stack || err.message}`);
      sendJson(res, 500, { erro: falhaDoPrograma(err) || `Não deu certo: ${err.message}` });
    }
  }
  broadcast({ kind: "correria", ultimo: correria.used(cliente, body.nome) });
}

/**
 * GET /api/integracao/agora?usuario=<user id of Home Assistant>&pessoa=<person.x or name>&hora=HH:MM&dia=YYYY-MM-DD: the
 * CronologIA, with the key of share/memoria/integracao.json -> {versao, pessoa, trechos} (lib/integracao.js): the sheet of
 * now and of the next two times for that person, like their Agora here (theirs and everyone's; nobody of the house: every
 * block), at the clock of their phone (hora and dia, 1.15.1; without them, the server's).
 */
async function handleNow(req, res) {
  if (!integracao.authorized(req.headers)) return sendJson(res, 401, { erro: "Chave inválida." });
  if (req.method !== "GET") return sendJson(res, 405, { erro: "Use GET." });
  const q = new URL(req.url, "http://x").searchParams;
  const usuario = String(q.get("usuario") || "").slice(0, 80);
  const pessoa = String(q.get("pessoa") || "").replace(/\s+/g, " ").trim().slice(0, 80);
  let who = "";
  if (store.data.app.owners_off !== true && (usuario || pessoa)) {
    const house = await peopleSafe();
    const p = house && ((usuario && house.find((x) => x.user_id === usuario)) || (pessoa && house.find((x) => x.id === pessoa || sameName(x.name, pessoa))));
    // not a person of the house: every block, like the Agora of a shared tablet (no Home Assistant now: the name as it came)
    who = p ? p.name : house && house.length ? "" : /^person\./.test(pessoa) ? "" : pessoa;
  }
  const out = { versao: VERSION, pessoa: who, trechos: trechos(fora.data, { person: who, now: clockOf(q.get("hora"), q.get("dia")), next: q.has("proximos") ? q.get("proximos") : 2 }) };
  if (q.get("blocos") === "1") out.blocos = blocosDaCasa(fora.data, { person: who });
  sendJson(res, 200, out);
}

/**
 * 1.86.0 (o dono, no InventarIA: "com opção de ativar no inventaria eu poder ver anotações associadas ao equipamento direto
 * por aqui"): GET /api/integracao/anotacoes?item=<id do item no InventarIA>, com a chave do share/memoria/integracao.json ->
 * {versao, ligado, anotacoes}: os blocos ligados ao equipamento (lib/integracao.js). Com Usar equipamentos desligado,
 * ligado: false e nenhuma.
 */
function handleNotes(req, res) {
  if (!integracao.authorized(req.headers)) return sendJson(res, 401, { erro: "Chave inválida." });
  if (req.method !== "GET") return sendJson(res, 405, { erro: "Use GET." });
  const item = String(new URL(req.url, "http://x").searchParams.get("item") || "");
  if (!/^[A-Za-z0-9_-]{1,64}$/.test(item)) return sendJson(res, 400, { erro: "item: o id do item no InventarIA." });
  sendJson(res, 200, { versao: VERSION, ligado: equipsOn(), anotacoes: equipsOn() ? anotacoesDoItem(dadosDaTela(fora.data), item) : [] });
}

function download(res, body, type, name) {
  res.writeHead(200, {
    "Content-Type": type,
    "Content-Length": body.length,
    "Content-Disposition": `attachment; filename="${name}"`,
    "Cache-Control": "no-store",
    ...SEC_HEADERS,
  });
  res.end(body);
}

function handleExport(fmt, res, uid) {
  const name = `memoria-${fileStamp()}`;
  if (store.arquivo.naoAbriu) return sendJson(res, 502, { error: NAO_ABRIU });
  const data = vistos(store.data, uid);
  if (fmt === "json") return download(res, Buffer.from(JSON.stringify(data, null, 1)), "application/json; charset=utf-8", `${name}.json`);
  if (fmt === "csv") return download(res, toCSV(data), "text/csv; charset=utf-8", `${name}.csv`);
  if (fmt === "zip") return baixarZip(res, backupZip(data, VERSION, fotos.doZip(data)), `${name}.zip`);
  res.writeHead(404).end("Not found");
}

/** 1.132.0: o .zip sai à medida que é feito, uma foto por vez: nada se junta na memória, nem com um celular lento lendo. */
async function baixarZip(res, zip, name) {
  res.writeHead(200, { "Content-Type": "application/zip", "Content-Length": zip.size, "Content-Disposition": `attachment; filename="${name}"`, "Cache-Control": "no-store", ...SEC_HEADERS });
  try {
    await zip.write(
      (b) =>
        new Promise((ok, nao) => {
          const saiu = () => nao(new Error("a tela fechou no meio do arquivo"));
          if (res.destroyed) return saiu();
          res.once("close", saiu);
          res.write(b, () => (res.off("close", saiu), ok()));
        }),
    );
    res.end();
  } catch (err) {
    log.warn(`Exportar: ${err.message}`);
    res.destroy(); // meio arquivo: o navegador diz que não baixou
  }
}

/** POST /api/foto (os bytes de um JPEG, já reduzido pela tela) -> {id}. */
async function handleFotoNova(req, res) {
  try {
    const id = fotos.guardar(await readRaw(req, MAX_FOTO));
    sendJson(res, 200, { id });
  } catch (err) {
    const grande = err.code === "too_big";
    if (!grande) log.warn(`Foto: ${err.message}`);
    sendJson(res, grande ? 413 : 400, { error: grande ? "A foto é grande demais." : dizer(err), code: err.code || "failed" });
  }
}

/** GET /foto/<id>: uma foto nunca muda (outra tem outro id): fica no aparelho. */
function handleFoto(id, req, res) {
  const nao = ocultos(store.data, usuarioDe(req.headers));
  const usam = nao.size ? store.data.pages.filter((p) => p.text.includes(marcaDaFoto(id))) : [];
  const d = usam.length && usam.every((p) => nao.has(p.block)) ? null : fotos.ler(id); // só numa folha que este login não vê
  if (!d) return res.writeHead(404, { "Cache-Control": "no-store" }).end("Not found");
  res.writeHead(200, { "Content-Type": "image/jpeg", "Content-Length": d.length, "Cache-Control": "private, max-age=31536000, immutable", ...SEC_HEADERS });
  res.end(req.method === "HEAD" ? undefined : d);
}

/** 1.128.0, Importar arquivos de texto (store.trazerTextos): os blocos novos aparecem em todas as telas, ao lado dos outros. */
function trazerTextos(textos) {
  const blocos = store.trazerTextos(textos);
  historico.semear(store.data);
  for (const b of blocos) broadcast({ kind: "block_restored", ...b });
  const n = { blocks: blocos.length, pages: blocos.reduce((soma, b) => soma + b.pages.length, 0) };
  log.info(`Textos importados: ${n.blocks} blocos, ${n.pages} folhas`);
  return n;
}

/** POST /api/import (body = the .zip or .json file, header x-file-name). */
async function handleImport(req, res) {
  req.on("error", () => {});
  // 1.120.0: only who administers Home Assistant; asked before reading the file, which is then thrown away as it comes
  const uid = usuarioDe(req.headers);
  const nao = await pedidoDaTela(() => soQuemAdministra(uid, "importar"));
  if (nao) {
    req.resume();
    return sendJson(res, nao.status, { error: nao.message, code: nao.code });
  }
  let name = "";
  try {
    name = decodeURIComponent(req.headers["x-file-name"] || "");
  } catch (e) {
    /* keep empty */
  }
  // 1.132.0: para o disco aos pedaços, e não inteiro na memória: com as fotos, um backup tem centenas de MB
  const tmp = path.join(DATA_DIR, `importar-${crypto.randomBytes(6).toString("hex")}.tmp`);
  let status = 200;
  let out;
  try {
    if ((await receberArquivo(req, tmp, MAX_IMPORT)) > MAX_IMPORT) {
      status = 413;
      out = { error: `O arquivo passa de ${Math.round(MAX_IMPORT / 1048576)} MB, o máximo para importar. Copie o .zip para a pasta share/memoria do Home Assistant e use Ver backups.` };
    } else {
      const raw = parseImport(tmp, name);
      if (raw && Array.isArray(raw.textos)) out = trazerTextos(raw.textos); // 1.128.0: os .txt e os .md
      else {
        fotos.trazer(raw && raw.fotos_do_zip);
        replaced(store.replaceAll(raw, "antes-de-importar", uid), `importado de ${name || "arquivo"}`);
        out = counts(uid);
      }
    }
  } catch (err) {
    log.warn(`Importação falhou: ${err.message}`);
    status = 400;
    out = { error: dizer(err), code: err.code || "failed" };
  }
  fs.rmSync(tmp, { force: true }); // antes da resposta: «pronto» quer dizer que nada dele ficou
  sendJson(res, status, out);
}

/**
 * Mais › Relatório: the blocks (?categoria=, ?bloco=) and their sheets, as a page (?tema=claro|escuro, ?cor=#rrggbb,
 * the ones of the app) or as a PDF to download (the app Home Assistant on the phone doesn't print a page).
 */
/** 1.41.0: the page of the Relatório sends the pictures of the emojis the PDF has not yet: {glifos: {emoji: base64}}. */
function handleEmojis(req, res) {
  const chunks = [];
  let size = 0;
  let aborted = false;
  req.on("error", () => {});
  req.on("data", (c) => {
    size += c.length;
    if (aborted) { if (size > 12_000_000) req.destroy(); return; }
    if (size > 3_000_000) {
      aborted = true;
      sendJson(res, 413, { error: "Grande demais" });
      return;
    }
    chunks.push(c);
  });
  req.on("end", () => {
    if (aborted) return;
    try {
      const body = JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
      sendJson(res, 200, { guardados: emojis.save(body && body.glifos) });
    } catch (err) {
      sendJson(res, 400, { error: "Não entendi o que veio." });
    }
  });
}

function handleReport(url, res, pdf, uid) {
  // 1.120.0: like the Exportar, never the report of an empty house in the place of the one that did not open
  if (store.arquivo.naoAbriu) return res.writeHead(502, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", ...SEC_HEADERS }).end(NAO_ABRIU);
  const rep = anotacoes(vistos(store.data, uid), { categoria: url.searchParams.get("categoria") || "", bloco: url.searchParams.get("bloco") || "", hist: historicoPara(historico.estado(), store.data, uid), ordem: url.searchParams.has("ordem") ? url.searchParams.get("ordem").split(",") : null });
  const cor = url.searchParams.get("cor");
  const need = emojisOf(rep);
  if (pdf) {
    const file = reportPdf(rep, { cor, emojis: emojis.load(need), foto: (id) => fotos.paraPdf(id) });
    res.writeHead(200, { "Content-Type": "application/pdf", "Content-Disposition": `attachment; filename="${pdfName(rep)}"`, "Cache-Control": "no-store", "Content-Length": file.length, "X-Content-Type-Options": "nosniff" });
    return res.end(file);
  }
  const tema = url.searchParams.get("tema");
  const body = Buffer.from(reportHtml(rep, { tema: tema === "claro" || tema === "escuro" ? tema : null, cor, faltam: emojis.missing(need), parte: url.searchParams.get("parte") === "1" }), "utf8");
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "Content-Length": body.length, ...SEC_HEADERS, "Content-Security-Policy": csp(body) });
  res.end(body);
}

const server = http.createServer((req, res) => {
  // the other apps of Home Assistant (the CorrerIA) come through the internal network, with the key
  if (req.url.split("?")[0] === NOW_ROUTE) {
    handleNow(req, res).catch((err) => {
      log.warn(`Integração: ${err.message}`);
      if (!res.headersSent) sendJson(res, 500, { erro: "Não deu certo." });
    });
    return;
  }
  if (req.url.split("?")[0] === NOTES_ROUTE) {
    try {
      handleNotes(req, res);
    } catch (err) {
      log.warn(`Integração: ${err.message}`);
      if (!res.headersSent) sendJson(res, 500, { erro: "Não deu certo." });
    }
    return;
  }
  if (req.url.split("?")[0] === TOOLS_ROUTE) {
    handleTools(req, res).catch((err) => {
      log.warn(`CorrerIA: ${err.message}`);
      if (!res.headersSent) sendJson(res, 500, { erro: "Não deu certo." });
    });
    return;
  }
  if (!allowed(req)) {
    res.writeHead(403).end("Forbidden");
    return;
  }
  notarTela(req);
  const url = parseUrl(req.url);
  if (!url) { res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" }).end("Endereço inválido."); return; }
  // um erro numa rota vira 500, sem derrubar o app (também o que a função joga antes da promessa)
  const seguro = (fn) => {
    const falhou = (err) => { log.warn(`HTTP: ${err && err.stack ? err.stack : err}`); if (!res.headersSent) sendJson(res, 500, { erro: "Erro interno." }); };
    try { return Promise.resolve(fn()).catch(falhou); } catch (err) { return falhou(err); }
  };
  if (url.pathname === "/api/extract" && req.method === "POST") return seguro(() => handleExtract(req, res));
  if (url.pathname === "/api/chat" && req.method === "POST") return seguro(() => handleChat(req, res));
  if (url.pathname === "/api/import" && req.method === "POST") return seguro(() => handleImport(req, res));
  if (url.pathname === "/api/voice" && req.method === "POST") return seguro(() => handleVoice(req, res));
  if (url.pathname === "/api/foto" && req.method === "POST") return seguro(() => handleFotoNova(req, res));
  const foto = url.pathname.match(/^\/foto\/([a-z0-9]{8})$/);
  if (foto && (req.method === "GET" || req.method === "HEAD")) return seguro(() => handleFoto(foto[1], req, res));
  const exp = url.pathname.match(/^\/api\/export\/(json|csv|zip)$/);
  if (exp && req.method === "GET") return seguro(() => handleExport(exp[1], res, usuarioDe(req.headers)));
  if (url.pathname === "/relatorio/emojis" && req.method === "POST") return seguro(() => handleEmojis(req, res));
  if ((url.pathname === "/relatorio" || url.pathname === "/relatorio.pdf") && req.method === "GET") {
    try {
      return handleReport(url, res, url.pathname.endsWith(".pdf"), usuarioDe(req.headers));
    } catch (err) {
      log.warn(`Relatório: ${err.message}`);
      if (!res.headersSent) res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" }).end("Não deu para montar o relatório.");
      return;
    }
  }
  const font = url.pathname.match(/^\/fonts\/([a-z0-9-]+\.woff2)$/);
  const file = font ? [`fonts/${font[1]}`, "font/woff2", true] : FILES[url.pathname];
  if (!file || (req.method !== "GET" && req.method !== "HEAD")) {
    res.writeHead(404).end("Not found");
    return;
  }
  const full = path.join(WWW, file[0]);
  fs.stat(full, (err, st) => {
    if (err) {
      res.writeHead(404).end("Not found");
      return;
    }
    const etag = `W/"${st.size.toString(16)}-${Math.trunc(st.mtimeMs).toString(16)}"`;
    const headers = {
      "Content-Type": file[1],
      "Cache-Control": file[2] ? "public, max-age=604800" : "no-cache",
      ETag: etag,
      Vary: "Accept-Encoding",
      ...SEC_HEADERS,
      ...(file[1].startsWith("text/html") ? { "Content-Security-Policy": HTML_CSP } : {}),
    };
    if (etagMatch(req, etag)) {
      res.writeHead(304, headers).end();
      return;
    }
    const zip = st.size >= 1024 && acceptsGzip(req) && /^(text\/|application\/javascript|image\/svg\+xml)/.test(file[1]);
    if (zip) {
      const key = `${st.size}-${st.mtimeMs}`;
      let hit = gzipCache.get(full);
      if (!hit || hit.key !== key) {
        // um pedido comprime; os que chegam junto esperam o mesmo resultado
        hit = { key, gz: fs.promises.readFile(full).then((buf) => gzipAsync(buf)) };
        hit.gz.catch(() => { if (gzipCache.get(full) === hit) gzipCache.delete(full); });
        gzipCache.set(full, hit);
      }
      hit.gz.then((gz) => {
        if (res.writableEnded || res.destroyed) return;
        res.writeHead(200, { ...headers, "Content-Encoding": "gzip", "Content-Length": gz.length });
        res.end(req.method === "HEAD" ? undefined : gz);
      }, () => { if (!res.headersSent) res.writeHead(404); res.end("Not found"); });
      return;
    }
    res.writeHead(200, { ...headers, "Content-Length": st.size });
    if (req.method === "HEAD") return res.end();
    fs.createReadStream(full).on("error", () => { if (!res.headersSent) res.writeHead(404); res.end(); }).pipe(res);
  });
});

server.on("upgrade", (req, socket, head) => {
  const url = parseUrl(req.url);
  if (!url || !allowed(req) || url.pathname !== "/ws") {
    socket.end("HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n");
    return;
  }
  notarTela(req);
  const ws = acceptUpgrade(req, socket, head);
  if (ws) new Session(ws, req.headers);
});

server.listen(PORT, () => log.info(`MemorIA ${VERSION} ouvindo na porta ${PORT}${DEV ? " (modo dev)" : ""}`));
// the file of the CorrerIA with this version and address (or none, when off)
correria.publish();
// the file of the other apps (the CronologIA), always
integracao.publish();
ha.start();
sensor.start();
inventario.start(); // 1.86.0: os cômodos e os equipamentos do InventarIA, com as opções ligadas
// 1.106.0: o Gemini Notebook: o estado.json do CorrerIA olhado a cada 15 s (mudou, as telas ouvem e o correria.json diz se
// está conectado) e, a cada hora, o «Mandar de novo quando mudar» (uma vez por semana no máximo, só se o texto mudou)
let nbVisto = JSON.stringify(notebookTela());
let recursosVisto = JSON.stringify(recursosAqui());
let comprasVisto = comprasOn();
const nbOlhar = () => {
  try {
    const agora = JSON.stringify(notebookTela());
    if (agora !== nbVisto) broadcast({ kind: "notebook", notebook: JSON.parse(agora) });
    nbVisto = agora;
    const temCompras = comprasOn();
    if (temCompras !== comprasVisto) broadcast({ kind: "compras", on: temCompras });
    // e o CorrerIA sabe o que está ligado aqui (o Gemini Notebook, o EconomIA e, 1.131.0, um bloco com o Cardápio da semana)
    const recursos = JSON.stringify(recursosAqui());
    if (recursos !== recursosVisto && correriaOn()) correria.publish();
    recursosVisto = recursos;
    comprasVisto = temCompras;
  } catch (err) {
    log.warn(`Gemini Notebook: ${err.message}`);
  }
};
const nbRevisar = () => {
  try {
    if (nbOn() && notebook.revisar(fora.data, { cats: store.data.app.cats_off !== true }).length) nbOlhar();
  } catch (err) {
    log.warn(`Gemini Notebook: ${err.message}`);
  }
};
setInterval(nbOlhar, Number(process.env.MEMORIA_NB_OLHAR_MS) || 15000).unref();
setInterval(nbRevisar, 3600000).unref();
// 1.109.0 (sensores.md, SE-VA2): o Home Assistant que reiniciou esquece os sensores; a cada 5 minutos, o sensor.memoria_agora
// sumido manda todos de novo, também o do Uso da IA
setInterval(() => sensor.check().then((voltou) => voltou && usage.enabled() && usage.publish()).catch(() => {}), (DEV && Number(process.env.MEMORIA_SENSORES_MS)) || 5 * 60 * 1000).unref();
// 1.128.0: ao abrir e a cada hora, os apagados que fizeram 30 dias; o Criar backup sozinho, 1 minuto depois de abrir e a cada hora
const limpaApagados = () => {
  if (store.arquivo.naoAbriu) return;
  store.guardados.limpa(store.data);
  store.guardados.gravar();
  // 1.132.0: e as fotos que nenhuma folha, nenhum apagado e nenhuma versão usa
  fotos.limpa(() => [
    ...store.data.pages.map((p) => p.text),
    ...store.guardados.itens.flatMap((x) => x.folhas.map((p) => p.text)),
    ...[...store.guardados.folhas.values()].flat().map((v) => v.text),
    ...(fs.existsSync(store.versionsDir) ? fs.readdirSync(store.versionsDir).map((n) => fs.readFileSync(path.join(store.versionsDir, n), "utf8")) : []),
  ]);
};
for (const n of fs.existsSync(DATA_DIR) ? fs.readdirSync(DATA_DIR) : []) if (/^importar-[a-f0-9]{12}\.tmp$/.test(n)) fs.rmSync(path.join(DATA_DIR, n), { force: true }); // cortado no meio
limpaApagados();
setInterval(limpaApagados, 3600000).unref();
setTimeout(backupSozinho, (DEV && Number(process.env.MEMORIA_BACKUP_MS)) || 60000).unref();
setInterval(backupSozinho, 3600000).unref();
setTimeout(nbRevisar, 60000).unref();

const shutdown = () => {
  log.info("Encerrando…");
  store.flush();
  historico.gravar();
  ha.stop();
  server.close();
  setTimeout(() => process.exit(0), 300);
};
process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
