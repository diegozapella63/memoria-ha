// 1.106.0 (o dono: «Podem fazer o Gemini no memória também»): «Mandar ao Gemini Notebook». O MemorIA não guarda nenhuma
// chave do Google: ele põe o bloco em Markdown na pasta de entrada dele no share (o contrato da pasta, no CONTRATO.md do
// CorrerIA) e o CorrerIA, conectado ao Gemini Notebook, manda cada arquivo, apaga o que mandou e diz como foi no
// share/correria/notebook/estado.json ({conectado, ultimo: {"memoria/<slug>": {estado, em, motivo}}}).
// - share/memoria/notebook/entrada/<bloco-id>-<aaaammdd>.md: o nome do bloco, a categoria (com Usar categorias) e cada folha
//   como um título ## com o texto em Markdown (as caixas como - [ ] e - [x]; o negrito e o maior em **; as cores, só o
//   texto). Só o texto, sem ids. Mais de 1 MB: em partes, «(parte 2)» e assim por diante.
// - o <slug>.json ao lado: {titulo: "<Bloco> — 13/12/2026", app: "memoria", pedido_em}.
// - /data/notebook.json: o último envio de cada bloco (os slugs, o sha256 do texto e quando), para o status e o «Mandar de
//   novo quando mudar» (o nb_auto do bloco): uma vez por semana no máximo, só se o texto mudou.
// Um erro ao ler o estado só deixa o Gemini Notebook desconectado aqui; nunca derruba um pedido.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { checkOf } from "./writing.js";
import { parseFormat, stripFormat } from "./format.js";
import { semFotos } from "./links.js";
import { localIso } from "./correria.js";

export const NB_MAX = 1000 * 1000; // bytes de uma fonte de texto (o limite do Google é 1 MB)
export const NB_SEMANA = 7 * 86400000;
const ARQ = "notebook.json";

const pad = (n) => String(n).padStart(2, "0");
const ymd = (ms) => {
  const d = new Date(ms);
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
};
/** 13/12/2026 */
export const dataBR = (ms) => {
  const d = new Date(ms);
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
};
export const sha256 = (s) => crypto.createHash("sha256").update(String(s)).digest("hex");

/** Uma linha da folha em Markdown: o negrito e o maior em **, as cores só o texto; a caixa como - [ ] ou - [x]. */
function linhaMd(line) {
  const box = checkOf(line);
  const md = (s) =>
    parseFormat(s)
      .map((p) => (p.bold || p.big ? `**${p.text}**` : p.text))
      .join("")
      .replace(/\*\*\*\*/g, "");
  if (!box) return md(line);
  return `${box.indent}- [${box.done ? "x" : " "}] ${md(line.slice(box.len))}`.trimEnd();
}

/**
 * O bloco em Markdown: «# Nome», a categoria (só com Usar categorias) e cada folha com texto como «## Título» e o resto.
 * Uma folha que começa com uma caixa fica «## Folha N», com a caixa no texto. Sem ids nem campos internos.
 */
export function markdownDoBloco(data, block, { cats = true } = {}) {
  const pages = ((data && data.pages) || []).filter((p) => p.block === block.id).sort((a, b) => a.created - b.created || (a.id < b.id ? -1 : 1));
  const cat = cats && block.category ? ((data.categories || []).find((c) => c.id === block.category) || {}).name : "";
  const out = [`# ${stripFormat(block.name)}`];
  if (cat) out.push("", `Categoria: ${cat}`);
  let n = 0;
  for (const p of pages) {
    n++;
    const lines = semFotos(String(p.text || "").replace(/\r/g, "")).split("\n"); // 1.132.0: só o texto
    const first = lines.findIndex((l) => l.trim());
    if (first < 0) continue;
    const head = checkOf(lines[first]) ? `Folha ${n}` : stripFormat(lines[first].trim());
    const body = (checkOf(lines[first]) ? lines.slice(first) : lines.slice(first + 1)).map(linhaMd);
    while (body.length && !body[0].trim()) body.shift();
    while (body.length && !body.at(-1).trim()) body.pop();
    out.push("", `## ${head}`);
    if (body.length) out.push("", ...body);
  }
  return `${out.join("\n")}\n`;
}

/**
 * O Markdown em partes de até max bytes, pelas linhas (a primeira já começa com «# Nome»; a parte 2 em diante, com
 * «# Nome (parte N)»). Uma linha maior que uma parte (não acontece com o MAX_TEXT de hoje) é cortada.
 */
export function partesDe(md, nome, max = NB_MAX) {
  if (Buffer.byteLength(md) <= max) return [md];
  const partes = [];
  let cur = [];
  let size = 0;
  const fecha = () => {
    partes.push(`${cur.join("\n").replace(/\n+$/, "")}\n`);
    cur = [`# ${stripFormat(nome)} (parte ${partes.length + 1})`, ""];
    size = Buffer.byteLength(cur.join("\n")) + 1;
  };
  const poe = (line) => {
    const len = Buffer.byteLength(line) + 1;
    if (size + len > max) fecha();
    cur.push(line);
    size += len;
  };
  const cabe = Math.max(16, max - 200); // a linha mais comprida numa parte (o resto é do título da parte)
  for (let line of md.split("\n")) {
    while (Buffer.byteLength(line) + 1 > cabe) {
      const cut = line.slice(0, Math.floor(cabe / 4)); // 4 bytes no máximo por letra
      poe(cut);
      line = line.slice(cut.length);
    }
    poe(line);
  }
  partes.push(`${cur.join("\n").replace(/\n+$/, "")}\n`);
  return partes;
}

/** O em do CorrerIA em ms: um número (ms ou segundos), uma data com hora (ISO) ou só o dia; o resto, null. */
export function quando(v) {
  if (typeof v === "number" && Number.isFinite(v) && v > 0) return v < 1e11 ? v * 1000 : v;
  if (typeof v !== "string") return null;
  const dia = /^(\d{4})-(\d\d)-(\d\d)$/.exec(v.trim());
  if (dia) return new Date(+dia[1], +dia[2] - 1, +dia[3]).getTime();
  const t = Date.parse(v);
  return Number.isFinite(t) ? t : null;
}

const STATUS_TEXTO = {
  fila: () => "Na fila do CorrerIA",
  enviado: (s) => `Enviado ao Gemini Notebook em ${s.em ? dataBR(s.em).slice(0, 5) : "—"}`,
  repetido: () => "Já estava igual lá",
  erro: (s) => `Não foi enviado: ${s.motivo || "o CorrerIA não disse o motivo"}`,
};

export class Notebook {
  /**
   * shareRoot: a pasta share do Home Assistant (a do CorrerIA fica em correria/notebook); appDir: a do app
   * (share/memoria); dataDir: /data. agora(): o relógio (os testes trocam).
   */
  constructor({ shareRoot, appDir, dataDir, log, agora = () => Date.now() }) {
    this.estadoArq = path.join(shareRoot, "correria", "notebook", "estado.json");
    this.entrada = path.join(appDir, "notebook", "entrada");
    this.arq = path.join(dataDir, ARQ);
    this.log = log;
    this.agora = agora;
    this._estado = { mtime: -1, valor: {} };
    this.reg = { versao: 1, blocos: {} };
    try {
      const raw = JSON.parse(fs.readFileSync(this.arq, "utf8"));
      if (raw && typeof raw.blocos === "object" && raw.blocos) this.reg.blocos = raw.blocos;
    } catch (err) {
      if (err.code !== "ENOENT") this.log.warn(`Gemini Notebook: não consegui ler ${ARQ}: ${err.message}`);
    }
  }

  /** O estado.json do CorrerIA, lido de novo só quando muda; sem ele (ou estragado), {}. */
  estado() {
    let st;
    try {
      st = fs.statSync(this.estadoArq);
    } catch (e) {
      this._estado = { mtime: -1, valor: {} };
      return this._estado.valor;
    }
    if (st.mtimeMs !== this._estado.mtime) {
      let valor = {};
      try {
        const raw = JSON.parse(fs.readFileSync(this.estadoArq, "utf8"));
        if (raw && typeof raw === "object" && !Array.isArray(raw)) valor = raw;
      } catch (e) {
        /* meio escrito: da próxima vez */
      }
      this._estado = { mtime: st.mtimeMs, valor };
    }
    return this._estado.valor;
  }

  conectado() {
    return this.estado().conectado === true;
  }

  /**
   * Põe o bloco na pasta de entrada (os arquivos de antes deste bloco que o CorrerIA ainda não levou saem: o novo vale).
   * -> {slugs, partes, sha}.
   */
  mandar(data, block, { cats = true } = {}) {
    const agora = this.agora();
    const md = markdownDoBloco(data, block, { cats });
    const partes = partesDe(md, block.name);
    const base = `${block.id}-${ymd(agora)}`;
    const slugs = partes.map((_, i) => (i ? `${base}-parte-${i + 1}` : base));
    const antes = this.reg.blocos[block.id];
    // o que o CorrerIA já dizia destes arquivos (um pedido de novo no mesmo dia tem o mesmo nome): só o que mudar depois vale
    const ultimo = this._ultimo();
    const visto = Object.fromEntries(slugs.filter((s) => ultimo[`memoria/${s}`]).map((s) => [s, JSON.stringify(ultimo[`memoria/${s}`])]));
    fs.mkdirSync(this.entrada, { recursive: true });
    for (const s of (antes && antes.slugs) || []) {
      if (slugs.includes(s)) continue;
      for (const ext of [".md", ".json"]) fs.rmSync(path.join(this.entrada, `${s}${ext}`), { force: true });
    }
    const titulo = `${stripFormat(block.name)} — ${dataBR(agora)}`;
    partes.forEach((texto, i) => {
      // o .json antes do .md: quando o .md aparece, o título já está lá; cada um de uma vez (tmp + rename)
      this._grava(`${slugs[i]}.json`, JSON.stringify({ titulo: i ? `${titulo} (parte ${i + 1})` : titulo, app: "memoria", pedido_em: localIso(new Date(agora)) }));
      this._grava(`${slugs[i]}.md`, texto);
    });
    this.reg.blocos[block.id] = { slugs, sha: sha256(md), em: agora, ...(Object.keys(visto).length ? { visto } : {}) };
    this._salva();
    return { slugs, partes: partes.length, sha: sha256(md) };
  }

  _grava(nome, texto) {
    const alvo = path.join(this.entrada, nome);
    fs.writeFileSync(`${alvo}.tmp`, texto);
    fs.renameSync(`${alvo}.tmp`, alvo);
  }

  _salva() {
    try {
      fs.writeFileSync(`${this.arq}.tmp`, JSON.stringify(this.reg), { mode: 0o600 });
      fs.renameSync(`${this.arq}.tmp`, this.arq);
    } catch (err) {
      this.log.warn(`Gemini Notebook: não consegui gravar ${ARQ}: ${err.message}`);
    }
  }

  _ultimo() {
    const u = this.estado().ultimo;
    return u && typeof u === "object" && !Array.isArray(u) ? u : {};
  }

  /**
   * Como foi o último envio do bloco: {estado: fila|enviado|repetido|erro, em, motivo, texto}; null: nunca mandado. O
   * status que o CorrerIA já tinha destes arquivos quando o pedido foi feito (o mesmo nome, no mesmo dia) não vale: na fila.
   */
  status(blockId) {
    const rec = this.reg.blocos[blockId];
    if (!rec) return null;
    const ultimo = this._ultimo();
    const visto = (rec.visto && typeof rec.visto === "object" && rec.visto) || {};
    const st = rec.slugs.map((s) => {
      const u = ultimo[`memoria/${s}`];
      if (!u || typeof u !== "object" || !["enviado", "erro", "repetido"].includes(u.estado) || JSON.stringify(u) === visto[s]) return { estado: "fila" };
      return { estado: u.estado, em: quando(u.em) || rec.em, motivo: typeof u.motivo === "string" ? u.motivo.slice(0, 200) : "" };
    });
    const ruim = st.find((s) => s.estado === "erro");
    const s = ruim || st.find((x) => x.estado === "fila") || (st.every((x) => x.estado === "repetido") ? st[0] : { estado: "enviado", em: Math.max(...st.map((x) => x.em || 0)) });
    return { ...s, texto: STATUS_TEXTO[s.estado](s) };
  }

  /** O que a tela mostra: {conectado, blocos: {id: {estado, texto}}} (só os blocos que existem). */
  paraTela(data, conectado = this.conectado()) {
    const ids = new Set(((data && data.blocks) || []).map((b) => b.id));
    const blocos = {};
    for (const id of Object.keys(this.reg.blocos)) {
      if (!ids.has(id)) continue;
      const s = this.status(id);
      blocos[id] = { estado: s.estado, texto: s.texto };
    }
    return { conectado, blocos };
  }

  /**
   * «Mandar de novo quando mudar» (o nb_auto do bloco): um bloco já mandado, uma semana ou mais depois do último envio,
   * se o texto mudou. -> os blocos mandados de novo.
   */
  revisar(data, { cats = true } = {}) {
    if (!this.conectado()) return [];
    const agora = this.agora();
    const foram = [];
    for (const b of (data && data.blocks) || []) {
      const rec = this.reg.blocos[b.id];
      if (b.nb_auto !== true || !rec || agora - rec.em < NB_SEMANA) continue;
      if (sha256(markdownDoBloco(data, b, { cats })) === rec.sha) continue;
      this.mandar(data, b, { cats });
      foram.push(b.id);
    }
    return foram;
  }
}
