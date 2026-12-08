// What holds now, for the other apps of the family (the CronologIA shows it in its Agora): this app always writes
// share/memoria/integracao.json ({app, nome, url, ip_url, chave, versao, agora, painel, gravado_em}: the start is the same
// in every app of the family, with gravado_em in ISO 8601 with the zone; 600, atomic; the
// key is its own, in /data/integracao.key, apart from the one of the CorrerIA) and answers GET /api/integracao/agora
// with Authorization: Bearer <chave>: the sheet of now and of the next two times, for a person, like the Agora here.
import os from "node:os";
import path from "node:path";
import { addressOf, keyIn, bearerIs, writePrivate } from "./correria.js";
import { PERIODS, buildSchedule, ahead, occurrence, minutesOf, fmtMin, opensFor } from "./schedule.js";
import { linksToText } from "./links.js";
import { firstLine, checkOf, CHECK_TODO, CHECK_DONE } from "./writing.js";
import { hasFormat, stripFormat } from "./format.js";

export const ROUTE = "/api/integracao/agora";
// 1.86.0: as anotações de um equipamento do InventarIA (os blocos ligados a ele)
export const NOTES_ROUTE = "/api/integracao/anotacoes";
export const MAX_NOTES = 30;
export const MAX_TEXT_OUT = 1500;
const byCreated = (a, b) => a.created - b.created || (a.id < b.id ? -1 : 1);
const KIND = { page: "trecho", period: "periodo", time: "horario" };
const PAPERS = new Set(["pautado", "quadriculado", "pontilhado", "liso"]);

/**
 * The clock of whoever is looking (1.15.1), so the other app shows what their Agora here shows: hora "HH:MM" and
 * dia "YYYY-MM-DD" of their phone (the server may be in another time zone, or the person traveling). Missing or
 * wrong: the clock of the server.
 */
export function clockOf(hora, dia, fallback = new Date()) {
  const h = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(String(hora || ""));
  const d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dia || ""));
  if (!h || !d) return fallback;
  const at = new Date(+d[1], +d[2] - 1, +d[3], +h[1], +h[2]);
  return at.getMonth() === +d[2] - 1 && at.getDate() === +d[3] ? at : fallback;
}

/** The address of this app in Home Assistant (/app/<slug> since 2026.2): hostname a1b2c3d4-memoria -> a1b2c3d4_memoria
 * (MEMORIA_HOST takes the place of the hostname in the tests); outside Home Assistant, null. Also Opções › Atalho no celular. */
export function panelOf(h = process.env.MEMORIA_HOST || os.hostname()) {
  return /^[a-z0-9]+-memoria$/.test(h) ? `/app/${h.replace("-", "_")}` : null;
}

/** The text with the lines ticked in the Agora for that time of the sheet (only the boxes change). */
function withMarks(text, lines) {
  if (!lines || !lines.length) return text;
  const set = new Set(lines);
  return text
    .split("\n")
    .map((l) => {
      const c = checkOf(l);
      if (!c || !set.has(l.slice(c.len).replace(/\s+/g, " ").trim())) return l;
      return `${c.indent}${c.done ? CHECK_TODO : CHECK_DONE} ${l.slice(c.len)}`;
    })
    .join("\n");
}

/**
 * 1.32.0: the text with the marks of the bold, the bigger and the colors, cut like texto (at most max letters to read),
 * but only at the end of a line: a mark never crosses a line, so none is cut in half. The first line alone too long: null
 * (the other app shows texto).
 */
export function cutMarked(marked, max = MAX_TEXT_OUT) {
  if (stripFormat(marked).length <= max) return marked;
  const out = [];
  let n = 0;
  for (const line of marked.split("\n")) {
    const len = stripFormat(line).length + (out.length ? 1 : 0);
    if (n + len > max - 1) break;
    out.push(line);
    n += len;
  }
  return out.length ? `${out.join("\n").trimEnd()}…` : null;
}

/**
 * The trechos of a person (their blocks and everyone's; "": every block): what holds at `now` (with fim, the time it
 * stops, when it has a Fica no Agora; past it, none holds) and the next start times, past midnight too, three in all
 * (1.33.0: next, the times after it, up to 12, for the Tela cheia of the CronologIA, which steps through them).
 * A sheet with a time is that sheet; a block with a period or a time, its last sheet (the one the Agora opens; none
 * yet: folha_id null and no text). The text of the one of now has the boxes ticked in the Agora for this time.
 * papel and letra (1.15.1): the paper of the block and the letters of the sheets (Letra de mão), to draw it the same way.
 * texto_formatado (1.32.0), only when the sheet has a part in bold, bigger or in a color: the text with those marks
 * (**negrito**, ++maior++, {cor:texto}), so the sheet there shows them as here; texto stays without them.
 */
/** 1.33.0: how many times after the one of now (?proximos=, the Tela cheia of the CronologIA: up to 12; 2 by default). */
export function nextOf(v) {
  const n = Number.parseInt(v, 10);
  return Number.isFinite(n) ? Math.min(12, Math.max(0, n)) : 2;
}

export function trechos(data, { person = "", now = new Date(), next = 2 } = {}) {
  const min = minutesOf(now);
  const blocks = new Map(((data && data.blocks) || []).map((b) => [b.id, b]));
  const pages = (data && data.pages) || [];
  return ahead(buildSchedule(data, { person }), min, 1 + nextOf(next)).flatMap((g) => {
    const e = g.main;
    const b = blocks.get(e.block);
    if (!b) return [];
    const page = e.page ? pages.find((p) => p.id === e.page) : pages.filter((p) => p.block === b.id).sort(byCreated).pop();
    const m = page && g.now && data.marks && data.marks[page.id];
    const marked = m && m.at === occurrence(g.min, now, true) ? withMarks(page.text || "", m.lines) : page ? page.text || "" : "";
    const text = page ? linksToText(marked).trim() : "";
    const out = {
      inicio: fmtMin(g.min),
      agora: g.now,
      ontem: g.yesterday,
      amanha: g.tomorrow,
      bloco: b.name,
      bloco_id: b.id,
      cor: b.color || "lilas",
      folha_id: page ? page.id : null,
      titulo: firstLine(text).slice(0, 200),
      texto: text.length > MAX_TEXT_OUT ? `${text.slice(0, MAX_TEXT_OUT - 1).trimEnd()}…` : text,
      tipo: KIND[e.kind] || "horario",
      papel: PAPERS.has(b.paper) ? b.paper : "pautado",
      letra: data.app && data.app.hand === false ? "normal" : "mao",
    };
    if (page && hasFormat(marked)) {
      const fmt = cutMarked(linksToText(marked, { marks: true }).trim());
      if (fmt && hasFormat(fmt)) out.texto_formatado = fmt;
    }
    if (g.now && g.end != null) out.fim = fmtMin(g.end);
    if (e.kind === "period") out.periodo = (PERIODS.find((p) => p.id === e.period) || {}).label || "";
    out.outros = g.entries.length - 1;
    return [out];
  });
}

/**
 * 1.96.0 (o dono: "se eu clicar ali no titulo das anotações da tela cheia deveria abrir para eu selecionar outros blocos"):
 * todos os blocos não arquivados da pessoa/casa (até 60), cada um com sua última folha, para o seletor da Tela cheia do
 * CronologIA (GET /api/integracao/agora?blocos=1).
 */
export const MAX_BLOCOS_OUT = 60;
export function blocosDaCasa(data, { person = "" } = {}) {
  const who = data && data.app && data.app.owners_off === true ? "" : person;
  const pages = (data && data.pages) || [];
  const list = ((data && data.blocks) || [])
    .filter((b) => opensFor(b, who))
    .slice()
    .sort((a, b) => (a.order ?? 1e9) - (b.order ?? 1e9) || String(a.name || "").localeCompare(String(b.name || ""), "pt-BR"))
    .slice(0, MAX_BLOCOS_OUT);
  return list.map((b) => {
    const page = pages.filter((p) => p.block === b.id).sort(byCreated).pop() || null;
    const raw = page ? page.text || "" : "";
    const text = page ? linksToText(raw).trim() : "";
    const out = {
      bloco: b.name,
      bloco_id: b.id,
      cor: b.color || "lilas",
      folha_id: page ? page.id : null,
      titulo: firstLine(text).slice(0, 200),
      texto: text.length > MAX_TEXT_OUT ? `${text.slice(0, MAX_TEXT_OUT - 1).trimEnd()}…` : text,
      papel: PAPERS.has(b.paper) ? b.paper : "pautado",
      letra: data && data.app && data.app.hand === false ? "normal" : "mao",
    };
    if (page && hasFormat(raw)) {
      const fmt = cutMarked(linksToText(raw, { marks: true }).trim());
      if (fmt && hasFormat(fmt)) out.texto_formatado = fmt;
    }
    return out;
  });
}

/**
 * 1.86.0 (o dono: "com opção de ativar no inventaria eu poder ver anotações associadas ao equipamento direto por aqui"):
 * os blocos ligados a um item do InventarIA (o equips do bloco), para a ficha do item lá: [{bloco_id, bloco, cor, folhas,
 * folha_id?, titulo?, trecho?, atualizada, arquivado?}], o mudado por último primeiro, os arquivados no fim, até 30. A folha
 * é a mudada por último; o trecho, o começo dela depois do título, sem as marcas e com os links pelos nomes.
 */
export const MAX_FOLHA = 4000;

/** As linhas da folha depois do título: sem os espaços sobrando, no máximo uma linha vazia seguida, até MAX_FOLHA. */
function texto(linhas) {
  const t = linhas
    .map((l) => l.replace(/[ \t]+/g, " ").trimEnd())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return t.length > MAX_FOLHA ? `${t.slice(0, MAX_FOLHA - 1).trimEnd()}…` : t;
}

export function anotacoesDoItem(data, item) {
  const pages = data.pages || [];
  const out = (data.blocks || [])
    .filter((b) => Array.isArray(b.equips) && b.equips.includes(item))
    .map((b) => {
      const mine = pages.filter((p) => p.block === b.id);
      const last = mine.reduce((a, p) => (!a || p.updated > a.updated ? p : a), null);
      const text = last ? stripFormat(linksToText(last.text || "")).trim() : "";
      const lines = text.split("\n");
      const i = lines.findIndex((l) => l.trim());
      const titulo = i >= 0 ? lines[i].trim().slice(0, 120) : "";
      const resto = i >= 0 ? lines.slice(i + 1).join(" ").replace(/\s+/g, " ").trim() : "";
      const corpo = i >= 0 ? texto(lines.slice(i + 1)) : "";
      const when = Math.max(Number(b.updated) || 0, last ? Number(last.updated) || 0 : 0);
      return {
        bloco_id: b.id,
        bloco: String(b.name || "").slice(0, 60),
        cor: b.color || "lilas",
        folhas: mine.length,
        ...(last ? { folha_id: last.id } : {}),
        ...(titulo ? { titulo } : {}),
        ...(resto ? { trecho: resto.length > 140 ? `${resto.slice(0, 139).trimEnd()}…` : resto } : {}),
        // 1.88.0 (o dono, no InventarIA: "mostrar no padrão de caderno aqui bonitinho para poder efetuar a leitura"): o
        // texto da folha depois do título, com as linhas, até MAX_FOLHA letras
        ...(corpo ? { texto: corpo } : {}),
        // 1.89.0 (o dono, no InventarIA: "respeitar a config. da folha, se a folha é lisa, com essas linhas, etc... isso é
        // tudo configurado no bloco"): o papel do bloco e a Letra de mão, como nos trechos do Agora (1.15.1)
        papel: PAPERS.has(b.paper) ? b.paper : "pautado",
        letra: data.app && data.app.hand === false ? "normal" : "mao",
        atualizada: new Date(when || Date.now()).toISOString(),
        ...(b.archived ? { arquivado: true } : {}),
      };
    });
  return out.sort((a, b) => Number(!!a.arquivado) - Number(!!b.arquivado) || (a.atualizada < b.atualizada ? 1 : -1)).slice(0, MAX_NOTES);
}

export class Integracao {
  constructor({ dataDir, shareDir, port, version, log, internalUrl = process.env.MEMORIA_URL_INTERNA || "", extra = () => ({}) }) {
    this.keyFile = path.join(dataDir, "integracao.key");
    this.shareFile = path.join(shareDir, "integracao.json");
    this.port = port;
    this.version = version;
    this.log = log;
    this.internalUrl = internalUrl;
    this.extra = extra;
    this._key = "";
  }

  key() {
    if (!this._key) this._key = keyIn(this.keyFile);
    return this._key;
  }

  /** Writes share/memoria/integracao.json (at the start: the address can change when the app is reinstalled). */
  publish() {
    try {
      const body = { app: "memoria", nome: "MemorIA", ...addressOf(this.port, this.internalUrl), chave: this.key(), versao: this.version, agora: ROUTE, ...this.extra(), painel: panelOf(), gravado_em: new Date().toISOString() };
      writePrivate(this.shareFile, JSON.stringify(body, null, 1));
    } catch (err) {
      this.log.warn(`Integração: não consegui gravar ${this.shareFile}: ${err.message}`);
    }
  }

  authorized(headers) {
    return bearerIs(headers, this.key());
  }
}
