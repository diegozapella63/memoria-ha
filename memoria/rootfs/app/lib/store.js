// MemorIA data in /data/memoria.json: notebooks ("blocos"), pages, the day's
// periods and app settings. A block can have an owner (De quem é: the name of a person of the house; none:
// everyone's) and be archived (archived: when, in ms; none: not archived). Everything is validated here.
// Like the other apps, a copy goes to /data/versoes every 10 minutes of use (the 3 most recent, the PADROES.md)
// and before importing, restoring or erasing.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { DadosAviso, TENTAR_DE_NOVO, tirar } from "./dados-aviso.js";
import { Guardados } from "./guardados.js";
import { lerTextos } from "./textos.js";
import { comOsDosOutros } from "./privado.js";
import { DEFAULT_PERIODS, PAPERS, PERIODS, durOk, normTime, ownerName } from "./schedule.js";
import { juntar } from "./juntar.js";
import { diaOk, menuIn, mudaMenu } from "./cardapio.js";
import { MAX_TEXT, dobrado, freeColor, setCheck } from "./writing.js";

// The palette of the family (1.17.0): the same 12 colors, in this order, in every app (the CronologIA's)
export const COLORS = ["vermelho", "coral", "laranja", "ouro", "verde", "menta", "turquesa", "azul", "indigo", "lilas", "rosa", "grafite"];
// a color of before goes to the nearest one of the palette (Framboesa of the MemorIA, the old names of the family)
const OLD_COLORS = { framboesa: "rosa", amarelo: "ouro", roxo: "lilas", magenta: "rosa", cinza: "grafite" };
/** A color of the palette: the one given, the nearest one to a color of before, or the fallback. */
export const paletteColor = (c, fallback) => (COLORS.includes(c) ? c : OLD_COLORS[c] || fallback);
const PERIOD_IDS = PERIODS.map((p) => p.id);
export { MAX_TEXT };
const MAX_PAGES = 20000;
const MAX_BLOCKS = 200;
const MAX_CATEGORIES = 50;
// Versões anteriores: as 3 automáticas e as 3 de antes mais recentes, cada uma à parte (o PADROES.md; a revisão completa de 9/12)
const MAX_VERSIONS = 3;
const VERSION_EVERY = 10 * 60 * 1000;
const ID_RE = /^[a-z0-9]{6,32}$/i;
const SO_RE = /^[\w-]{1,64}$/; // o id de um login do Home Assistant
// the AI of each use: an AI task of Home Assistant or (1.108.0) the Claude or the Gemini of the CorrerIA
const AI_RE = /^(ai_task\.[a-z0-9_]+|correria\.(claude|gemini))$/;
const pad = (n) => String(n).padStart(2, "0");
export const stamp = (d = new Date()) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;

const newId = () => crypto.randomBytes(6).toString("hex");
const fail = (message, code = "invalid_format", page = null) => {
  const err = new Error(message);
  err.code = code;
  if (page) err.page = page;
  throw err;
};
const str = (v, max, field) => {
  if (typeof v !== "string") fail(`${field} precisa ser texto`);
  return v.slice(0, max);
};
const times = (list) => {
  if (list == null) return [];
  if (!Array.isArray(list)) fail("horários inválidos");
  const out = [];
  for (const t of list) {
    const n = normTime(t);
    if (!n) fail(`horário inválido: ${t}`);
    if (!out.includes(n)) out.push(n);
  }
  return out.sort().slice(0, 24);
};

// 1.86.0 (o dono: "no memória igual os outros apps, eu poder integrar com o inventaria para integrar com cômodos ou
// equipamentos"): os ids dos cômodos e dos equipamentos do InventarIA de um bloco (os ids de lá, sem repetir)
const INV_ID = /^[A-Za-z0-9_-]{1,64}$/;
export const MAX_ROOMS = 40;
export const MAX_EQUIPS = 10;
export const invIds = (list, max) => (Array.isArray(list) ? [...new Set(list.filter((x) => typeof x === "string" && INV_ID.test(x)))].slice(0, max) : []);
const idsIn = (k, v, max) => {
  const ids = invIds(v, max);
  return ids.length ? { [k]: ids } : {};
};

const looseTimes = (list) => (Array.isArray(list) ? [...new Set(list.map(normTime).filter(Boolean))].sort().slice(0, 24) : []);
const when = (v, fallback) => (Number.isFinite(v) && v > 0 ? v : fallback);
// Fica no Agora (1.14.0): how long a block or a sheet with a time holds, in minutes; 0 (until the next start) isn't kept
const durIn = (v) => (durOk(v) ? { dur: v } : {});
// The marks of the Agora (1.14.0): ticked only for that time of the sheet ({at: "AAAA-MM-DDTHH:MM", lines}), apart
// from the text; another time of the sheet starts clean. Old ones (over 3 days) and those of sheets gone are dropped.
const OCC_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;
const MAX_MARKS = 200;
const occTime = (at) => new Date(`${at}:00`).getTime();
function cleanMarks(raw, pageIds, now = Date.now()) {
  const out = {};
  if (!raw || typeof raw !== "object") return out;
  for (const [id, m] of Object.entries(raw)) {
    if (!pageIds.has(id) || !m || !OCC_RE.test(m.at) || !Array.isArray(m.lines)) continue;
    if (!(now - occTime(m.at) < 3 * 864e5)) continue;
    const lines = [...new Set(m.lines.filter((l) => typeof l === "string").map((l) => l.replace(/\s+/g, " ").trim().slice(0, 200)).filter(Boolean))].slice(0, MAX_MARKS);
    if (lines.length) out[id] = { at: m.at, lines };
  }
  return out;
}

const catKey = (name) =>
  name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();

/** The categories of the blocks (Mais › Categorias): [{id, name, color, order, created, updated}], names unique. */
function normCategories(list, now) {
  const out = [];
  const ids = new Set();
  const names = new Set();
  for (const c of Array.isArray(list) ? list : []) {
    if (out.length >= MAX_CATEGORIES) break;
    if (!c || typeof c !== "object") continue;
    const name = typeof c.name === "string" ? c.name.replace(/\s+/g, " ").trim().slice(0, 40) : "";
    if (!name || names.has(catKey(name))) continue;
    const id = typeof c.id === "string" && ID_RE.test(c.id) && !ids.has(c.id) ? c.id : newId();
    ids.add(id);
    names.add(catKey(name));
    out.push({
      id,
      name,
      color: paletteColor(c.color, "grafite"),
      order: Number.isInteger(c.order) ? c.order : out.length,
      created: when(c.created, now),
      updated: when(c.updated, now),
      // 1.100.0: a categoria apagada que ainda estava em blocos fica inativa (fora da escolha dos blocos novos)
      ...(c.inactive === true ? { inactive: true } : {}),
    });
  }
  return out;
}

/** 1.110.0: uma lista de ids curtos (a ordem dos Gráficos e os escondidos), sem repetir; vazia ou inválida, nada. */
export function listaIds(v) {
  if (!Array.isArray(v)) return undefined;
  const ids = [...new Set(v.filter((x) => typeof x === "string" && /^[a-z][a-z0-9-]{0,29}$/.test(x)))].slice(0, 30);
  return ids.length ? ids : undefined;
}

/** Validates a whole data file (an import, a backup or an old version). */
export function normalize(raw, current = {}) {
  if (!raw || typeof raw !== "object" || !Array.isArray(raw.blocks) || !Array.isArray(raw.pages)) {
    const err = new Error("Esse arquivo não parece um backup do MemorIA.");
    err.code = "invalid_format";
    throw err;
  }
  const now = Date.now();
  const categories = normCategories(raw.categories, now);
  const catIds = new Set(categories.map((c) => c.id));
  const blockIds = new Set();
  const blocks = [];
  for (const b of raw.blocks) {
    if (blocks.length >= MAX_BLOCKS) break;
    if (!b || typeof b !== "object") continue;
    const id = typeof b.id === "string" && ID_RE.test(b.id) && !blockIds.has(b.id) ? b.id : newId();
    blockIds.add(id);
    blocks.push({
      id,
      name: (typeof b.name === "string" ? b.name.slice(0, 60).trim() : "") || "Sem nome",
      color: paletteColor(b.color, "lilas"),
      paper: PAPERS.includes(b.paper) ? b.paper : "pautado",
      periods: [...new Set((Array.isArray(b.periods) ? b.periods : []).filter((p) => PERIOD_IDS.includes(p)))],
      times: looseTimes(b.times),
      ...durIn(b.dur),
      ...(catIds.has(b.category) ? { category: b.category } : {}),
      ...(ownerName(b.owner) ? { owner: ownerName(b.owner) } : {}),
      ...idsIn("rooms", b.rooms, MAX_ROOMS),
      ...idsIn("equips", b.equips, MAX_EQUIPS),
      // Arquivar bloco: when (old files: not archived)
      ...(Number.isFinite(b.archived) && b.archived > 0 ? { archived: b.archived } : b.archived === true ? { archived: now } : {}),
      ...(typeof b.so === "string" && SO_RE.test(b.so) ? { so: b.so } : {}), // 1.133.0: Só eu vejo (lib/privado.js)
      ...(b.nb === true ? { nb: true } : {}), // 1.108.2: a opção Gemini Notebook ligada
      ...(b.nb_auto === true ? { nb_auto: true } : {}), // 1.106.0: Mandar de novo ao Gemini Notebook quando mudar
      // 1.131.0: o Cardápio da semana (a opção e o que vai em cada dia)
      ...(b.cardapio === true ? { cardapio: true } : {}),
      ...(menuIn(b.menu) ? { menu: menuIn(b.menu) } : {}),
      order: Number.isInteger(b.order) ? b.order : blocks.length,
      created: when(b.created, now),
      updated: when(b.updated, now),
    });
  }
  const pageIds = new Set();
  const pages = [];
  for (const p of raw.pages) {
    if (pages.length >= MAX_PAGES) break;
    if (!p || typeof p !== "object" || !blockIds.has(p.block)) continue;
    const id = typeof p.id === "string" && ID_RE.test(p.id) && !pageIds.has(p.id) ? p.id : newId();
    pageIds.add(id);
    const created = when(p.created, now);
    pages.push({
      id,
      block: p.block,
      text: typeof p.text === "string" ? p.text.slice(0, MAX_TEXT) : "",
      times: looseTimes(p.times),
      ...durIn(p.dur),
      created,
      updated: when(p.updated, created),
    });
  }
  const periods = { ...DEFAULT_PERIODS };
  for (const id of PERIOD_IDS) {
    const t = raw.periods && normTime(raw.periods[id]);
    if (t) periods[id] = t;
  }
  const a = raw.app && typeof raw.app === "object" ? raw.app : {};
  const app = {};
  if (paletteColor(a.accent, "")) app.accent = paletteColor(a.accent, "");
  if (a.accent_daily === false) app.accent_daily = false;
  if (typeof a.hand === "boolean") app.hand = a.hand;
  if (a.view === "rolar") app.view = "rolar"; // 1.43.0: Modo de ver (Caderno unless Rolar)
  if (typeof a.sensor === "boolean") app.sensor = a.sensor;
  // 1.105.0: o sensor_ia (uma chave que não mudava nada: Criar sensores vale para os dois) sai ao abrir o arquivo
  if (a.ai_off === true) app.ai_off = true;
  if (a.cats_off === true) app.cats_off = true;
  if (a.owners_off === true) app.owners_off = true;
  if (a.full_off === true) app.full_off = true; // 1.67.0
  if (a.rooms_on === true) app.rooms_on = true; // 1.86.0
  if (a.equips_on === true) app.equips_on = true;
  if (a.bens_on === true) app.bens_on = true; // 1.87.0
  if (listaIds(a.charts_order)) app.charts_order = listaIds(a.charts_order); // 1.110.0
  if (listaIds(a.charts_hidden)) app.charts_hidden = listaIds(a.charts_hidden);
  if (listaIds(a.relatorio_ordem)) app.relatorio_ordem = listaIds(a.relatorio_ordem); // 1.129.0: a do Relatório
  if (listaIds(a.relatorio_ocultos)) app.relatorio_ocultos = listaIds(a.relatorio_ocultos);
  // The AI and the speech-to-text belong to this Home Assistant, not to the file.
  if (current.ai_entity) app.ai_entity = current.ai_entity;
  if (current.ai_photos) app.ai_photos = current.ai_photos;
  if (current.voice_engine) app.voice_engine = current.voice_engine;
  // So does the connection with the CorrerIA (its key is in /data, not in the file).
  if (current.correria === true) app.correria = true;
  // 1.128.0: um backup de antes não muda o Criar backup sozinho (1.129.0: guarda só o desligado)
  if (current.backup_auto === false) app.backup_auto = false;
  return { version: 1, periods, app, categories, blocks, pages, marks: cleanMarks(raw.marks, pageIds, now) };
}

function sample(now) {
  const b1 = { id: newId(), name: "Diário", color: "lilas", paper: "pautado", periods: ["noite"], times: [], order: 0, created: now, updated: now };
  const b2 = { id: newId(), name: "Rascunhos", color: "azul", paper: "quadriculado", periods: ["manha", "tarde"], times: [], order: 1, created: now, updated: now };
  const p1 = {
    id: newId(),
    block: b1.id,
    text: "Bem-vindo ao MemorIA!\n\nEste bloco abre sozinho à noite. Toque na borda direita da folha para virar a página e começar outra.",
    times: [],
    created: now,
    updated: now,
  };
  return { blocks: [b1, b2], pages: [p1] };
}

/** 1.129.0: a casa vazia, ou só com os dois blocos do sample() como nasceram: tudo do mesmo instante, sem ninguém ter mexido. */
export const intocada = ({ blocks, pages }) => !blocks.length || [...blocks, ...pages].every((x) => x.updated === blocks[0].created && x.created === blocks[0].created);

export class Store {
  constructor(dir, log) {
    this.file = path.join(dir, "memoria.json");
    this.versionsDir = path.join(dir, "versoes");
    this.log = log;
    this.timer = null;
    this.lastVersion = 0;
    // 1.104.0: o histórico dos Gráficos (lib/historico.js) fica sabendo de cada folha escrita (onText(folha, antes, quem))
    // e de cada bloco usado no Agora (onMark(bloco)); autor é quem está escrevendo agora (comAutor)
    this.onText = null;
    this.onMark = null;
    this.autor = "";
    this.arquivo = new DadosAviso(this.file, log); // o arquivo que não abre, a gravação que falha e o recado na tela
    fs.mkdirSync(dir, { recursive: true });
    this.guardados = new Guardados(dir, log); // 1.128.0: os apagados dos últimos 30 dias e as versões de cada folha
    let raw = null;
    let first = false;
    let why = "";
    try {
      raw = JSON.parse(fs.readFileSync(this.file, "utf8"));
      if (!raw || typeof raw !== "object" || Array.isArray(raw)) why = "não é um arquivo do MemorIA";
    } catch (err) {
      if (err.code === "ENOENT") first = true;
      else why = err.message;
    }
    // Só a casa sem o arquivo é casa nova (o exemplo e o De início, o básico). Um arquivo que não abre (cortado, sem
    // permissão) fica guardado ao lado, e a casa abre com a versão anterior mais nova que abre; sem nenhuma, vazia e sem
    // gravar nada por cima.
    let voltou = false;
    if (why) {
      const v = this._lastGoodVersion();
      raw = v ? v.data : null;
      voltou = this.arquivo.estragou(why, v);
    }
    const now = Date.now();
    const seed = first ? sample(now) : null;
    this.data = {
      version: 1,
      periods: { ...DEFAULT_PERIODS, ...((raw && raw.periods) || {}) },
      app: (raw && raw.app && typeof raw.app === "object" && raw.app) || {},
      categories: (raw && Array.isArray(raw.categories) && raw.categories) || [],
      blocks: (raw && Array.isArray(raw.blocks) && raw.blocks) || (seed ? seed.blocks : []),
      pages: (raw && Array.isArray(raw.pages) && raw.pages) || (seed ? seed.pages : []),
    };
    this.data.marks = cleanMarks(raw && raw.marks, new Set(this.data.pages.map((p) => p.id)), now);
    // the palette of the family (1.17.0): a color of before (Framboesa) goes to the nearest one, once
    let moved = false;
    const fix = (o, key, fallback) => {
      if (!o || typeof o !== "object" || o[key] === undefined || COLORS.includes(o[key])) return;
      const c = paletteColor(o[key], fallback);
      if (c) o[key] = c;
      else delete o[key];
      moved = true;
    };
    for (const b of this.data.blocks) fix(b, "color", "lilas");
    for (const c of this.data.categories) fix(c, "color", "grafite");
    fix(this.data.app, "accent", undefined);
    // 1.105.0: o sensor_ia (uma chave que não mudava nada: o Criar sensores vale para os dois sensores) sai do arquivo, uma vez
    if ("sensor_ia" in this.data.app) {
      delete this.data.app.sensor_ia;
      moved = true;
    }
    // 1.57.0 (o PADROES.md: "De início, o básico"; os sensores começam desligados): numa instalação nova, o sensor do
    // trecho de agora e o Controle por pessoa (como o De quem é do ResolvIA) começam desligados; uma casa que já usava
    // (sem a chave gravada) fica como estava, com os dois ligados
    // 1.67.0: e a Tela cheia (o PADROES.md, «De início, o básico»; ela vai além do básico)
    if (first) Object.assign(this.data.app, { sensor: false, owners_off: true, full_off: true });
    if (!this.arquivo.naoAbriu) this.guardados.limpa(this.data);
    // a versão que abriu no lugar do arquivo que não abre vai já para o memoria.json (o ruim já guardado ao lado)
    if (voltou) this.flush({ version: false });
    else if (!why && (first || moved)) this.save();
  }

  /** A versão anterior mais nova (/data/versoes) que abre, com os blocos e as folhas: {name, data}, ou null. */
  _lastGoodVersion() {
    let names;
    try {
      names = fs.readdirSync(this.versionsDir).filter((f) => /^memoria-.*\.json$/.test(f)).sort().reverse();
    } catch (e) {
      return null;
    }
    for (const name of names) {
      try {
        const data = JSON.parse(fs.readFileSync(path.join(this.versionsDir, name), "utf8"));
        if (data && typeof data === "object" && Array.isArray(data.blocks) && Array.isArray(data.pages)) return { name, data };
      } catch (e) {
        /* esta também não abre: a de antes */
      }
    }
    return null;
  }

  save() {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.flush(), 500);
  }

  flush({ version = true } = {}) {
    clearTimeout(this.timer);
    this.timer = null;
    if (version && !this.arquivo.falha) this.version("auto");
    // não gravou (o disco cheio): a tela diz, e o app tenta de novo; as versões boas ficam como estão até lá
    this.guardados.gravar();
    if (this.arquivo.gravar(JSON.stringify(this.data))) return this.guardados.limpa(this.data);
    if (this.arquivo.naoAbriu) return;
    this.timer = setTimeout(() => this.flush(), TENTAR_DE_NOVO);
    if (this.timer.unref) this.timer.unref();
  }

  /** Copies the file as it is now to /data/versoes (at most every 10 min unless forced). */
  version(reason = "auto", force = false) {
    if (!force && Date.now() - this.lastVersion < VERSION_EVERY) return null;
    // o arquivo que não abre não vira versão (ele já está guardado ao lado e tiraria uma boa das 3)
    if (this.arquivo.ruim || !fs.existsSync(this.file)) return null;
    const name = `memoria-${stamp()}-${reason}.json`;
    try {
      fs.mkdirSync(this.versionsDir, { recursive: true });
      fs.copyFileSync(this.file, path.join(this.versionsDir, name));
      this.lastVersion = Date.now();
      const all = fs.readdirSync(this.versionsDir).filter((f) => /^memoria-.*\.json$/.test(f)).sort();
      // as automáticas e as de antes de importar, restaurar ou apagar contam à parte: uma automática nunca tira a de antes
      for (const auto of [true, false]) {
        const grupo = all.filter((f) => f.endsWith("-auto.json") === auto);
        for (const old of grupo.slice(0, Math.max(0, grupo.length - MAX_VERSIONS))) fs.rmSync(path.join(this.versionsDir, old), { force: true });
      }
      return name;
    } catch (err) {
      this.log.warn(`Não consegui guardar uma versão: ${err.message}`);
      tirar(path.join(this.versionsDir, name)); // cortada no meio, tiraria uma boa das 3
      return null;
    }
  }

  /** Swaps everything for `raw` (import, restore), keeping a copy of what was there. */
  /** `uid` (1.133.0): o login de quem trocou; os Só eu vejo das outras pessoas que o arquivo não tem ficam. */
  replaceAll(raw, reason, uid = null) {
    const novo = normalize(raw, this.data.app);
    const next = uid === null ? novo : comOsDosOutros(novo, this.data, uid);
    if (this.timer) this.flush({ version: false });
    this.version(reason, true);
    this.arquivo.trocados();
    this.data = next;
    this.flush({ version: false });
    return this.data;
  }

  erase() {
    const data = this.replaceAll({ ...this.data, blocks: [], pages: [] }, "antes-de-apagar");
    this.guardados.zerar();
    this.guardados.gravar();
    return data;
  }

  block(id) {
    return this.data.blocks.find((b) => b.id === id);
  }

  page(id) {
    return this.data.pages.find((p) => p.id === id);
  }

  /** Cabe mais um bloco? 1.120.0: a recusa diz o limite, que conta os arquivados, e o que fazer (dizia só «blocos demais»). */
  _cabeBloco() {
    if (this.data.blocks.length < MAX_BLOCKS) return;
    fail(`Você já tem ${MAX_BLOCKS} blocos, o máximo. Apague um ${this.data.blocks.some((b) => b.archived) ? "arquivado " : ""}para criar outro.`, "limite");
  }

  saveBlock(input) {
    if (!input || typeof input !== "object") fail("bloco inválido");
    const now = Date.now();
    const existing = input.id ? this.block(input.id) : null;
    // 1.119.0: apagado em outro aparelho com os ajustes dele abertos aqui (antes, nascia um «Novo bloco» no lugar)
    if (input.id && !existing) fail("Este bloco foi apagado em outro aparelho", "gone");
    if (!existing) this._cabeBloco();
    const b = existing ? { ...existing } : { id: newId(), created: now, order: this.data.blocks.length };
    if ("name" in input || !existing) b.name = str(input.name || "Novo bloco", 60, "nome").trim() || "Sem nome";
    if ("color" in input || !existing) b.color = paletteColor(input.color, "lilas");
    if ("paper" in input || !existing) b.paper = PAPERS.includes(input.paper) ? input.paper : "pautado";
    if ("periods" in input || !existing) {
      const ps = Array.isArray(input.periods) ? input.periods.filter((p) => PERIOD_IDS.includes(p)) : [];
      b.periods = [...new Set(ps)];
    }
    if ("times" in input || !existing) b.times = times(input.times);
    if ("dur" in input) {
      if (input.dur && !durOk(input.dur)) fail("tempo inválido");
      if (input.dur) b.dur = input.dur;
      else delete b.dur;
    }
    if ("category" in input) {
      // "" or null = sem categoria
      if (input.category && !this.category(input.category)) fail("categoria não existe");
      if (input.category) b.category = input.category;
      else delete b.category;
    }
    // De quem é: "" (or "Todos") = everyone's
    if ("owner" in input) {
      const owner = ownerName(input.owner);
      if (owner) b.owner = owner;
      else delete b.owner;
    }
    // 1.133.0, Só eu vejo: o id do login de quem ligou (o server.js põe, nunca a tela); "" desliga
    if ("so" in input) {
      if (input.so && !SO_RE.test(input.so)) fail("login inválido");
      if (input.so) b.so = input.so;
      else delete b.so;
    }
    // 1.86.0: os cômodos e os equipamentos do InventarIA ([] tira)
    for (const [k, max] of [["rooms", MAX_ROOMS], ["equips", MAX_EQUIPS]]) {
      if (!(k in input)) continue;
      if (input[k] != null && !Array.isArray(input[k])) fail(k === "rooms" ? "cômodos inválidos" : "equipamentos inválidos");
      const ids = invIds(input[k], max);
      if (ids.length) b[k] = ids;
      else delete b[k];
    }
    // Arquivar bloco: true archives (keeping when it was), false brings it back
    if ("archived" in input) {
      if (input.archived) b.archived = (existing && existing.archived) || now;
      else delete b.archived;
    }
    // 1.106.0: «Mandar de novo quando mudar» (o Gemini Notebook, pelo CorrerIA): desligado de início
    if ("nb_auto" in input) {
      if (input.nb_auto === true) b.nb_auto = true;
      else delete b.nb_auto;
    }
    // 1.108.2 (o dono: "mandar ao gemini deixa como uma opção de ligar ou desligar, que é o padrão das opções"): a opção
    // Gemini Notebook; desligada, nada mais vai (sai também o Mandar de novo quando mudar)
    if ("nb" in input) {
      if (input.nb === true) b.nb = true;
      else {
        delete b.nb;
        delete b.nb_auto;
      }
    }
    // 1.131.0: a opção Cardápio da semana; desligada, o que foi escolhido fica para quando ligar de novo
    if ("cardapio" in input) {
      if (input.cardapio === true) b.cardapio = true;
      else delete b.cardapio;
    }
    if (b.so) (delete b.nb, delete b.nb_auto); // o Gemini Notebook é da casa: um bloco Só eu vejo não vai para ele
    if ("order" in input && Number.isInteger(input.order)) b.order = input.order;
    b.updated = now;
    if (existing) {
      for (const k of ["category", "owner", "archived", "dur", "rooms", "equips", "nb_auto", "nb", "cardapio", "so"]) if (!(k in b)) delete existing[k];
      Object.assign(existing, b);
    } else this.data.blocks.push(b);
    this.save();
    return existing || b;
  }

  category(id) {
    return this.data.categories.find((c) => c.id === id);
  }

  /** Mais › Categorias: a new one ({name, color}) or a change ({id, name?, color?}). */
  saveCategory(input) {
    if (!input || typeof input !== "object") fail("categoria inválida");
    const now = Date.now();
    const existing = input.id ? this.category(input.id) : null;
    if (input.id && !existing) fail("categoria não existe");
    // (a que um bloco usa só fica inativa ao apagar, e continua contando)
    if (!existing && this.data.categories.length >= MAX_CATEGORIES) fail(`Você já tem ${MAX_CATEGORIES} categorias, o máximo. Apague uma que nenhum bloco usa para criar outra.`, "limite");
    const c = existing ? { ...existing } : { id: newId(), created: now, order: this.data.categories.length, color: "grafite" };
    if ("name" in input || !existing) {
      const name = str(input.name == null ? "" : input.name, 200, "nome").replace(/\s+/g, " ").trim().slice(0, 40);
      if (!name) fail("Dê um nome à categoria.");
      if (this.data.categories.some((x) => x.id !== c.id && catKey(x.name) === catKey(name))) fail(`Já existe a categoria ${name}.`);
      c.name = name;
    }
    if ("color" in input) c.color = paletteColor(input.color, c.color);
    if ("order" in input && Number.isInteger(input.order)) c.order = input.order;
    // 1.100.0: inativa (Categorias › Inativas) ou ativa de novo
    if ("inactive" in input) {
      if (input.inactive === true) c.inactive = true;
      else delete c.inactive;
    }
    c.updated = now;
    if (existing) {
      Object.assign(existing, c);
      if (!c.inactive) delete existing.inactive;
    } else this.data.categories.push(c);
    this.save();
    return existing || c;
  }

  /**
   * 1.100.0 (o dono: "ao excluir a categoria, se ela já estiver sendo usada em blocos, ele deve ser inativado"): o Apagar
   * da categoria. Em algum bloco (também arquivado), ela fica inativa: {inativa: true, category, blocks: N}; em nenhum,
   * sai de vez: {inativa: false, blocks: []}.
   */
  removeCategory(id) {
    const c = this.category(id);
    if (!c) fail("categoria não existe");
    const em = this.data.blocks.filter((b) => b.category === id).length;
    if (!em) return { inativa: false, blocks: this.deleteCategory(id) };
    return { inativa: true, category: this.saveCategory({ id, inactive: true }), blocks: em };
  }

  /** Deletes a category; its blocks stay, without a category. Returns those blocks. */
  deleteCategory(id) {
    const before = this.data.categories.length;
    this.data.categories = this.data.categories.filter((c) => c.id !== id);
    if (this.data.categories.length === before) fail("categoria não existe");
    const now = Date.now();
    const changed = [];
    for (const b of this.data.blocks) {
      if (b.category !== id) continue;
      delete b.category;
      b.updated = now;
      changed.push(b);
    }
    this.save();
    return changed;
  }

  deleteBlock(id) {
    const block = this.block(id);
    if (!block) fail("bloco não existe");
    const pages = this.data.pages.filter((p) => p.block === id);
    const removed = pages.map((p) => p.id);
    const marks = Object.fromEntries(Object.entries(this.data.marks || {}).filter(([pid]) => removed.includes(pid)));
    this.data.blocks = this.data.blocks.filter((b) => b.id !== id);
    this.data.pages = this.data.pages.filter((p) => p.block !== id);
    if (this.data.marks) for (const pid of removed) delete this.data.marks[pid];
    this.guardados.apagou("bloco", block, pages, marks); // 1.128.0: em Dados › Apagados, por 30 dias
    this.save();
    return removed;
  }

  /**
   * Uma folha ou um bloco de Dados › Apagados (também o Desfazer do Apagar bloco): volta como estava, com os horários e o que
   * estava marcado no Agora: {block, pages, marks}. A folha de um bloco que não existe mais traz o bloco junto, só com ela.
   */
  restaurar(id) {
    const x = this.guardados.acha(id, this.data);
    if (!x) fail("Não dá mais para trazer de volta. As cópias ficam em Mais › Configurações › Dados › Versões anteriores.");
    let block = this.block(x.bloco.id);
    if (!block) {
      if (x.tipo === "folha" && this.guardados.acha(x.bloco.id, this.data)) fail(`O bloco “${x.bloco.name}” também foi apagado. Traga o bloco de volta antes.`);
      this._cabeBloco();
    }
    const tem = new Set(this.data.pages.map((p) => p.id));
    const pages = x.folhas.filter((p) => !tem.has(p.id)).map((p) => ({ ...p, block: x.bloco.id }));
    this._cabemFolhas(pages.length);
    if (!block) {
      block = { ...x.bloco };
      if (block.category && !this.category(block.category)) delete block.category;
      this.data.blocks.push(block);
    }
    this.data.pages.push(...pages);
    const marks = Object.fromEntries(Object.entries(x.marcas || {}).filter(([pid]) => pages.some((p) => p.id === pid)));
    if (Object.keys(marks).length) this.data.marks = { ...(this.data.marks || {}), ...marks };
    this.save();
    return { block, pages, marks };
  }

  /** Cabem mais `n` folhas? */
  _cabemFolhas(n) {
    if (this.data.pages.length + n > MAX_PAGES) fail(`Você já tem ${MAX_PAGES / 1000} mil folhas, o máximo. Apague uma para criar outra.`, "limite");
  }

  /**
   * Importar arquivos de texto ([{nome, texto}]; textos.js): um bloco para cada um, com as folhas dele, ao lado do que já
   * existe: [{block, pages, marks}]. A categoria escrita no arquivo vale quando a casa tem uma com o mesmo nome.
   */
  trazerTextos(textos) {
    const lidos = lerTextos(Array.isArray(textos) ? textos : [], this.data);
    if (!lidos.length) fail("Nenhum texto nesses arquivos.");
    const cabem = MAX_BLOCKS - this.data.blocks.length;
    if (lidos.length > cabem) fail(cabem > 0 ? `São ${lidos.length} blocos, e cabem mais ${cabem}. Escolha menos arquivos.` : `Você já tem ${MAX_BLOCKS} blocos, o máximo. Apague um para criar outro.`, "limite");
    this._cabemFolhas(lidos.reduce((n, b) => n + b.folhas.length, 0));
    if (this.timer) this.flush({ version: false });
    this.version("antes-de-importar", true);
    const now = Date.now();
    const out = lidos.map((b) => {
      const cat = b.categoria && this.data.categories.find((c) => dobrado(c.name) === dobrado(b.categoria));
      const block = {
        id: newId(),
        name: b.nome,
        color: freeColor(this.data.blocks, COLORS, "lilas"),
        paper: "pautado",
        periods: [...new Set(b.periodos)],
        times: times(b.horarios),
        ...(cat ? { category: cat.id } : {}),
        ...(ownerName(b.dono) ? { owner: ownerName(b.dono) } : {}),
        ...(b.arquivado ? { archived: b.arquivado } : {}),
        order: this.data.blocks.length,
        created: now,
        updated: now,
      };
      let ultima = 0; // na ordem do arquivo, também as escritas no mesmo minuto
      const pages = b.folhas.map((f, i) => {
        ultima = Math.max(f.criada && f.criada <= now ? f.criada : now - b.folhas.length + i, ultima + 1);
        return { id: newId(), block: block.id, text: f.texto, times: times(f.horarios), created: ultima, updated: ultima };
      });
      this.data.blocks.push(block);
      this.data.pages.push(...pages);
      return { block, pages, marks: {} };
    });
    this.save();
    return out;
  }

  /** Roda fn com autor = pessoa (quem escreve, para o histórico) e volta ao de antes. */
  comAutor(pessoa, fn) {
    const antes = this.autor;
    this.autor = pessoa || "";
    try {
      return fn();
    } finally {
      this.autor = antes;
    }
  }

  /** Avisa o histórico sem nunca derrubar quem salvou. */
  _avisar(fn, ...args) {
    if (!fn) return;
    try {
      fn(...args);
    } catch (err) {
      this.log.warn(`Histórico: ${err.message}`);
    }
  }

  savePage(input) {
    if (!input || typeof input !== "object") fail("folha inválida");
    const now = Date.now();
    const existing = input.id ? this.page(input.id) : null;
    // `antes` é o texto que a tela tinha do servidor: a folha existia e foi apagada em outro aparelho (ela não volta sozinha)
    if (!existing && typeof input.antes === "string") fail("A folha foi apagada em outro aparelho", "gone");
    if (!existing) this._cabemFolhas(1);
    const blockId = "block" in input ? input.block : existing && existing.block;
    if (!this.block(blockId)) fail("bloco não existe");
    // Keep the client's id for new pages, so the device that created it can follow it.
    const id = existing ? existing.id : typeof input.id === "string" && /^[a-z0-9]{6,32}$/i.test(input.id) ? input.id : newId();
    // A new page may bring its creation time (written offline, or restored with Undo).
    let created = Number.isFinite(input.created) && input.created > 0 && input.created <= now ? input.created : now;
    // duas folhas novas no mesmo instante (um texto repartido, com o relógio do aparelho adiantado): na ordem em que chegaram
    if (!existing && created === now) while (this.data.pages.some((x) => x.block === blockId && x.created === created)) created++;
    const p = existing ? { ...existing } : { id, created, text: "", times: [] };
    p.block = blockId;
    if ("text" in input) {
      // grande demais: recusada, como nas ferramentas (antes, cortada calada em 50000)
      if (typeof input.text === "string" && input.text.length > MAX_TEXT) fail(`A folha ficaria grande demais (${input.text.length} letras; o máximo é ${MAX_TEXT}). Crie outra folha.`);
      p.text = str(input.text, MAX_TEXT, "texto");
    }
    if ("times" in input) p.times = times(input.times);
    if ("dur" in input) {
      if (input.dur && !durOk(input.dur)) fail("tempo inválido");
      if (input.dur) p.dur = input.dur;
      else delete p.dur;
    }
    // Last write wins, but never let an older edit overwrite a newer one.
    // 1.119.0: outra pessoa mudou a folha no meio: linhas diferentes se juntam (juntar.js); a mesma linha é um conflito, e a
    // tela guarda as duas versões
    if (existing && Number.isFinite(input.base) && input.base < existing.updated && "text" in input && input.text !== existing.text) {
      const junto = typeof input.antes === "string" ? juntar(input.antes, p.text, existing.text) : null;
      if (junto == null || junto.length > MAX_TEXT) fail("Esta página mudou em outro aparelho", "conflict", existing);
      p.text = junto;
    }
    // updated é a hora do texto (a «Editada em» e a base dos conflitos): só os horários, o tempo ou o bloco não mudam,
    // e quem está escrevendo a folha em outro aparelho não leva um conflito falso (o texto dele virava folha nova)
    const escreveu = !existing || p.text !== existing.text;
    if (escreveu) p.updated = existing ? Math.max(now, existing.updated + 1) : now; // sempre maior que a de antes: é por ela que se sabe quem mudou primeiro
    const antes = existing ? { text: existing.text, updated: existing.updated } : null;
    if (existing && escreveu) this.guardados.vaiMudar(existing); // 1.128.0: o ⋯ da folha › Versões desta folha
    if (existing) {
      if (!("dur" in p)) delete existing.dur;
      Object.assign(existing, p);
    } else this.data.pages.push(p);
    this.save();
    if (escreveu) this._avisar(this.onText, existing || p, antes, this.autor);
    return existing || p;
  }

  /**
   * Marcar uma caixa da folha (a tela, fora da escrita): só a linha, sobre o texto que está aqui, como o markLine do Agora; duas
   * pessoas marcando a mesma lista não se atropelam. `n` é a linha na tela de quem tocou e `texto`, o que ela dizia lá.
   */
  checkLine(pageId, n, texto, done = true) {
    const p = this.page(pageId);
    if (!p) fail("A folha foi apagada em outro aparelho", "gone");
    if (!Number.isInteger(n) || typeof texto !== "string") fail("linha inválida");
    const text = setCheck(p.text, n, texto, done);
    if (text == null) fail("Esta linha mudou em outro aparelho. Marque de novo.", "changed", p);
    return this.savePage({ id: pageId, text });
  }

  /**
   * Marcar no Agora: the ticked lines (their text, without the box) of a sheet for one time of it ("AAAA-MM-DDTHH:MM").
   * Another time replaces it; no lines: none. The text of the sheet doesn't change.
   */
  saveMarks(pageId, at, lines) {
    if (!this.page(pageId)) fail("a folha não existe mais");
    if (!OCC_RE.test(String(at || ""))) fail("horário inválido");
    if (!Array.isArray(lines)) fail("linhas inválidas");
    const clean = [...new Set(lines.filter((l) => typeof l === "string").map((l) => l.replace(/\s+/g, " ").trim().slice(0, 200)).filter(Boolean))].slice(0, MAX_MARKS);
    const all = cleanMarks(this.data.marks, new Set(this.data.pages.map((p) => p.id)));
    delete all[pageId];
    if (clean.length) all[pageId] = { at, lines: clean };
    this.data.marks = all;
    this.save();
    if (clean.length) this._avisar(this.onMark, this.page(pageId).block);
    return all[pageId] || null;
  }

  /**
   * Marcar no Agora, uma linha só (a tela): marca ou desmarca `line` sobre as marcas que estão aqui, e não sobre as que a
   * tela tinha. Mandar o conjunto inteiro perdia a marca que a ferramenta marcar_no_agora (ou outra tela) pôs no meio.
   */
  markLine(pageId, at, line, on = true) {
    if (typeof line !== "string") fail("linha inválida");
    const m = (this.data.marks || {})[pageId];
    const set = new Set(m && m.at === at ? m.lines : []);
    const key = line.replace(/\s+/g, " ").trim().slice(0, 200);
    if (on) set.add(key);
    else set.delete(key);
    return this.saveMarks(pageId, at, [...set]);
  }

  /** 1.131.0: o que vai num dia do cardápio do bloco (x: {page}, {txt} ou null, que tira). */
  saveCardapio(blockId, dia, x, hoje = new Date()) {
    const b = this.block(blockId);
    if (!b) fail("Este bloco foi apagado em outro aparelho", "gone");
    if (!diaOk(dia)) fail("dia inválido");
    if (x && x.page && !this.page(x.page)) fail("Esta folha foi apagada em outro aparelho", "gone");
    const menu = mudaMenu(b.menu, dia, x, hoje);
    if (menu) b.menu = menu;
    else delete b.menu;
    b.updated = Date.now();
    this.save();
    return b;
  }

  deletePage(id) {
    const page = this.page(id);
    if (!page) return false;
    const marca = (this.data.marks || {})[id];
    this.guardados.apagou("folha", this.block(page.block), [page], marca ? { [id]: marca } : {}); // 1.128.0: em Dados › Apagados
    this.data.pages = this.data.pages.filter((p) => p !== page);
    if (this.data.marks) delete this.data.marks[id];
    this.save();
    return true;
  }

  /** As versões de uma folha: os textos de antes, do mais novo para o mais velho: [{em, text}]. */
  versoesDaFolha(id) {
    const page = this.page(id);
    if (!page) fail("A folha foi apagada em outro aparelho", "gone");
    return this.guardados.versoes(page);
  }

  /** A folha volta ao texto de uma versão (`em`), e só o texto. O de agora fica guardado antes, para dar para voltar a ele. */
  voltarFolha(id, em) {
    const versao = this.versoesDaFolha(id).find((v) => v.em === em);
    if (!versao) fail("Essa versão não existe mais.", "not_found");
    this.guardados.vaiMudar(this.page(id), true);
    return this.savePage({ id, text: versao.text });
  }

  saveSettings({ periods, app }) {
    if (periods && typeof periods === "object") {
      const next = { ...this.data.periods };
      for (const id of PERIOD_IDS) {
        if (id in periods) {
          const t = normTime(periods[id]);
          if (!t) fail(`horário inválido para ${id}`);
          next[id] = t;
        }
      }
      this.data.periods = next;
    }
    if (app && typeof app === "object") {
      const next = { ...this.data.app };
      if ("accent" in app) next.accent = paletteColor(app.accent, undefined);
      // Cor do dia: on unless turned off
      if ("accent_daily" in app) next.accent_daily = app.accent_daily === false ? false : undefined;
      if ("hand" in app) next.hand = Boolean(app.hand);
      if ("view" in app) next.view = app.view === "rolar" ? "rolar" : undefined;
      // Criar sensores: a folha de agora e, com o Usar IA, as chamadas de IA hoje (sensor.memoria_ia_hoje)
      if ("sensor" in app) next.sensor = Boolean(app.sensor);
      // "" = the AI Home Assistant prefers.
      // 1.108.0: an AI task of Home Assistant or the Claude or the Gemini of the CorrerIA
      if ("ai_entity" in app) next.ai_entity = AI_RE.test(app.ai_entity || "") ? app.ai_entity : undefined;
      // 1.34.0: the AI for photos and PDFs; "" = the same as ai_entity
      if ("ai_photos" in app) next.ai_photos = AI_RE.test(app.ai_photos || "") ? app.ai_photos : undefined;
      // Usar IA (on unless turned off): off, no reading by AI, no Falar, no Conversa
      if ("ai_off" in app) next.ai_off = app.ai_off === true ? true : undefined;
      // Opções › Usar categorias and Controle por pessoa (1.11.0; on unless turned off)
      if ("cats_off" in app) next.cats_off = app.cats_off === true ? true : undefined;
      if ("owners_off" in app) next.owners_off = app.owners_off === true ? true : undefined;
      // 1.67.0 (o dono: "o recurso de tela cheia do memoria deve ser ativável na tela de configurações"): Opções › Tela cheia
      if ("full_off" in app) next.full_off = app.full_off === true ? true : undefined;
      // 1.86.0, Integrações › InventarIA: Usar cômodos e Usar equipamentos (desligados de início)
      if ("rooms_on" in app) next.rooms_on = app.rooms_on === true ? true : undefined;
      if ("equips_on" in app) next.equips_on = app.equips_on === true ? true : undefined;
      // 1.87.0: Usar bens (a área Bens do InventarIA, e o Onde no Ajustes do bloco)
      if ("bens_on" in app) next.bens_on = app.bens_on === true ? true : undefined;
      // Falar: the speech-to-text ("" = the one of the voice assistant)
      if ("voice_engine" in app) next.voice_engine = /^(stt\.[a-z0-9_]+|correria\.gemini)$/.test(app.voice_engine || "") ? app.voice_engine : undefined;
      // Integrações › CorrerIA (off unless turned on): the WhatsApp, the Claude and the Gemini read and change the blocks
      if ("correria" in app) next.correria = app.correria === true ? true : undefined;
      // 1.128.0: Dados › Criar backup sozinho (1.129.0: ligado de início)
      if ("backup_auto" in app) next.backup_auto = app.backup_auto === false ? false : undefined;
      // 1.110.0: a ordem dos cartões dos Gráficos e os escondidos (1.110.2: Gráficos › Ordem dos cartões) (os ids de frontend/src/graficos.js)
      if ("charts_order" in app) next.charts_order = listaIds(app.charts_order);
      if ("charts_hidden" in app) next.charts_hidden = listaIds(app.charts_hidden);
      // 1.129.0: a do Relatório, à parte
      if ("relatorio_ordem" in app) next.relatorio_ordem = listaIds(app.relatorio_ordem);
      if ("relatorio_ocultos" in app) next.relatorio_ocultos = listaIds(app.relatorio_ocultos);
      this.data.app = Object.fromEntries(Object.entries(next).filter(([, v]) => v !== undefined));
    }
    this.save();
    return { periods: this.data.periods, app: this.data.app };
  }
}
