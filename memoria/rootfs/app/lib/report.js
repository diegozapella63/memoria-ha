// Mais › Relatório: the notebooks (blocks) and their sheets, to see, print or download as PDF, like the reports of the
// other apps of the family (ResolvIA, GerencIA): the header of the apps (a card with the stripe in the color of the
// app, the icon, MemorIA · anotações, the title, the count and when), the choice of the category and of the block,
// Voltar and Baixar PDF, the numbers and the charts of Mais › Gráficos (1.104.0: the same ones, lib/graficos.js), a part
// per block with its sheets and, at the end, the
// mark of CorrerIA Code as in Mais › Sobre. The PDF is made here (the app Home Assistant on the phone doesn't print
// a page): the same parts, and the mark and the page at the foot of each page.
import { parseFormat, FORMAT_INK, FORMAT_INK_DARK } from "./format.js";
import { Pdf, wrap, textWidth, glyphChar } from "./pdf.js";
import { parseLinks, linksToText, domainOf, fotosDe, semFotos } from "./links.js";
import { memoriaGraficosStats, cartoesMemoria, numerosMemoria, nivelDia, cartoesDoRelatorio, TUDO_ESCONDIDO } from "./graficos.js";

// The colors of the app (frontend/src/util.js PALETTE)
export const PALETTE = {
  vermelho: "#FF5A4F", coral: "#FF8A65", laranja: "#FFA23E", ouro: "#F2C14E", verde: "#8BD45F", menta: "#4ED3A6",
  turquesa: "#3CCBDA", azul: "#62B5FF", indigo: "#8F9BFF", lilas: "#B99BFF", rosa: "#FF77A9", grafite: "#B5B9C2",
};
// a tinta de cada uma, para letra no papel claro (o ink da mesma PALETTE da tela)
const TINTA = {
  vermelho: "#C42A1F", coral: "#B23909", laranja: "#A34A07", ouro: "#8A6100", verde: "#3F7A17", menta: "#0E7A57",
  turquesa: "#0B7285", azul: "#0B67A8", indigo: "#3D4BC2", lilas: "#6D3FD6", rosa: "#BE185D", grafite: "#4E5560",
};
const PERIOD_LABEL = { manha: "manhã", tarde: "tarde", noite: "noite" };
const DEFAULT_COLOR = "#B99BFF";

const pad = (n) => String(n).padStart(2, "0");
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const okColor = (c, fallback = DEFAULT_COLOR) => (/^#[0-9a-f]{6}$/i.test(c || "") ? c : fallback);
/**
 * 1.119.0 (como no ResolvIA): a cor do app como letra no papel claro, com 4,5:1 (a de encher, o lilás, tem 2,2): a tinta dela
 * na paleta; de uma cor de fora, a mesma mais escura.
 */
export const tintaDe = (cor) => {
  const c = okColor(cor).toUpperCase();
  const id = Object.keys(PALETTE).find((k) => PALETTE[k] === c);
  return id ? TINTA[id] : `#${[1, 3, 5].map((i) => Math.round(parseInt(c.slice(i, i + 2), 16) * 0.55).toString(16).padStart(2, "0")).join("")}`;
};
const day = (ms) => {
  const d = new Date(ms);
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
};
const whenGenerated = (ms) => {
  const d = new Date(ms);
  return `${day(ms)} às ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};
const byCreated = (a, b) => a.created - b.created || (a.id < b.id ? -1 : 1);

/** How a line of a sheet reads in the PDF: each link as its name and site ("Receita (site.com.br)"); the boxes as [ ] and
 * [x], and without the emojis (the Helvetica of the PDF has neither). */
export const readable = (text) =>
  linksToText(text, { domain: true })
    .replace(/^([ \t]*)(?:☐|\[ \])[ \t]?/gm, "$1[ ] ")
    .replace(/^([ \t]*)(?:☑|\[[xX]\])[ \t]?/gm, "$1[x] ")
    .replace(/(?![©®™])\p{Extended_Pictographic}|[\u{FE0F}\u{200D}\u{20E3}\u{1F3FB}-\u{1F3FF}]/gu, "")
    .replace(/(\S) {2,}/g, "$1 ");

// what the Helvetica of the PDF has not: the emojis out, and the spaces they leave
const noEmoji = (t) => t.replace(/(?![©®™])\p{Extended_Pictographic}|[\u{FE0F}\u{200D}\u{20E3}\u{1F3FB}-\u{1F3FF}]/gu, "");

// 1.41.0: the emojis in the PDF, as pictures. One emoji as it is written: a pictograph with its variation or skin tone,
// the ones joined to it (👨‍👩‍👧), a flag (two letters) or a key (1️⃣). The screen draws each one once and sends the picture
// (server.js keeps them in /data/emojis); an emoji without a picture is left out, as before.
export const EMOJI_RE =
  /(?:(?![©®™])\p{Extended_Pictographic}(?:\u{FE0F}|[\u{1F3FB}-\u{1F3FF}])?(?:\u{200D}(?![©®™])\p{Extended_Pictographic}(?:\u{FE0F}|[\u{1F3FB}-\u{1F3FF}])?)*|[\u{1F1E6}-\u{1F1FF}]{2}|[0-9#*]\u{FE0F}?\u{20E3})/gu;
/** The emojis of a text, each one once, in the order they appear. */
export const emojisIn = (text) => [...new Set(String(text || "").match(EMOJI_RE) || [])];
/** The emojis of a report: of the names of the blocks and of the sheets (up to 300). */
export function emojisOf(rep) {
  const out = new Set();
  for (const s of (rep && rep.sections) || []) {
    for (const e of emojisIn(s.name)) out.add(e);
    for (const p of s.pages || []) for (const e of emojisIn(`${p.title || ""}\n${p.text || ""}\n${(p.body || []).join("\n")}`)) out.add(e);
  }
  return [...out].slice(0, 300);
}
/** A text with each emoji as emo(emoji) says (a character with its picture, or nothing), then the leftovers out. */
const withEmoji = (t, emo) => noEmoji(String(t || "").replace(EMOJI_RE, (m) => emo(m) || ""));

/** 1.40.0: a piece of text of a sheet in the page, with its bold, bigger and colors (the marks of format.js). */
const fmtHtml = (text) =>
  parseFormat(text)
    .map((p) => {
      const cls = [p.bold && "fb", p.big && "fg", p.color && `fc-${p.color}`].filter(Boolean).join(" ");
      return cls ? `<span class="${cls}">${esc(p.text)}</span>` : esc(p.text);
    })
    .join("");

/** A line of a sheet in the page: the bold, the bigger and the colors as on the sheet; each link as its name and site,
 * a link that opens outside. */
export function lineHtml(text) {
  return parseLinks(text)
    .map((p) => (p.type === "text" ? fmtHtml(p.text) : p.type === "foto" ? `<img class="ft ft-${p.id.slice(-1)}" src="foto/${p.id}" alt="Foto" loading="lazy">` : `<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.name ? `${p.name} (${domainOf(p.url)})` : p.label)}</a>`))
    .join("");
}

/**
 * 1.40.0: a line of a sheet for the PDF, in runs [{text, bold, big, color}]: as readable() reads it (the links as name
 * and site, the boxes as [ ] and [x], no emojis), keeping the bold, the bigger and the color of each part.
 */
export function lineRuns(text, emo = null) {
  const runs = [];
  for (const p of parseLinks(semFotos(text))) {
    if (p.type !== "text") runs.push({ text: p.name ? `${p.name} (${domainOf(p.url)})` : p.label, bold: false, big: false, color: "" });
    else for (const f of parseFormat(p.text)) runs.push({ text: f.text, bold: f.bold, big: f.big, color: f.color });
  }
  if (runs.length) runs[0].text = runs[0].text.replace(/^([ \t]*)(?:☐|\[ \])[ \t]?/, "$1[ ] ").replace(/^([ \t]*)(?:☑|\[[xX]\])[ \t]?/, "$1[x] ");
  for (const r of runs) r.text = emo ? withEmoji(r.text, emo) : noEmoji(r.text);
  return runs.filter((r) => r.text);
}

/**
 * The runs of a line broken into the lines that fit the width: [[{text, bold, big, color, x, size}]], each piece with
 * where it starts. `base`: the size and the bold of the line (a title is all bold); a bigger part is 1.25 of the size.
 */
export function wrapRuns(runs, width, size, baseBold = false) {
  const BIG = 1.25;
  const words = [];
  for (const r of runs) {
    const st = { bold: baseBold || r.bold, big: r.big, color: r.color, size: r.big ? size * BIG : size };
    const parts = r.text.split(/(\s+)/);
    parts.forEach((t, i) => {
      if (!t) return;
      if (i % 2) return void (words.length && (words[words.length - 1].after = true)); // a space: after the last word
      // a word wider than the line is cut, like wrap()
      for (const piece of textWidth(t, st.size, st.bold) > width ? wrap(t, width, st.size, st.bold) : [t]) words.push({ ...st, text: piece, glued: words.length > 0 && !words[words.length - 1].after && piece === t });
    });
  }
  const lines = [];
  let line = [];
  let x = 0;
  const space = (w) => textWidth(" ", w.size, w.bold);
  for (const w of words) {
    const ww = textWidth(w.text, w.size, w.bold);
    const gap = line.length && !w.glued ? space(w) : 0;
    if (line.length && x + gap + ww > width) {
      lines.push(line);
      line = [];
      x = 0;
    }
    const last = line[line.length - 1];
    const lead = line.length && !w.glued ? " " : "";
    if (last && last.bold === w.bold && last.big === w.big && last.color === w.color) {
      last.text += lead + w.text; // the same look: one piece of text
      x = last.x + textWidth(last.text, last.size, last.bold);
    } else {
      const at = x + (lead ? space(w) : 0);
      line.push({ text: w.text, bold: w.bold, big: w.big, color: w.color, size: w.size, x: at });
      x = at + ww;
    }
  }
  if (line.length) lines.push(line);
  return lines;
}

/** The lines of a sheet (as written): the first one with text is its title; the rest keeps its line breaks. 1.132.0: as fotos
 * de antes do título vão embaixo dele; a folha que só tem fotos se chama «Foto». */
export function sheetParts(text) {
  const lines = String(text || "").replace(/\r\n?/g, "\n").split("\n");
  const i = lines.findIndex((l) => semFotos(l).trim());
  const antes = (i < 0 ? lines : lines.slice(0, i)).filter((l) => l.trim());
  if (i < 0) return antes.length ? { title: "Foto", body: antes } : { title: "", body: [] };
  const body = lines.slice(i + 1);
  while (body.length && !body[0].trim()) body.shift();
  while (body.length && !body[body.length - 1].trim()) body.pop();
  // a foto na linha do título também desce
  const noTitulo = fotosDe(lines[i]).map((id) => `[Foto ${id}]`).join(" ");
  return { title: semFotos(lines[i]).trim(), body: [...antes, ...(noTitulo ? [noTitulo] : []), ...body] };
}

/** "abre de manhã (05:00), à noite (18:00) e às 07:00". */
export function opensText(b, periods) {
  const parts = [
    ...(b.periods || []).map((id) => `${id === "manha" ? "de" : "à"} ${PERIOD_LABEL[id] || id}${periods && periods[id] ? ` (${periods[id]})` : ""}`),
    ...(b.times || []).map((t) => `às ${t}`),
  ];
  if (!parts.length) return "";
  return `abre ${parts.length > 1 ? `${parts.slice(0, -1).join(", ")} e ${parts[parts.length - 1]}` : parts[0]}`;
}

/**
 * What goes in the report. categoria: "" (all), a category id or "sem" (the blocks without one); bloco: a block id
 * (one of those), or "" for all. Only sheets with text. The archived blocks stay out of "all", but one of them can be
 * chosen (they come last among the choices). Returns {at, categories, blocks, cat, block, sections, total, pages}:
 * categories and blocks are the choices of the page (blocks: the ones of the category chosen).
 */
export function anotacoes(data, { categoria = "", bloco = "", now = Date.now(), hist = null, ordem = null } = {}) {
  // 1.55.1 (o dono: "mostra categorias mas a opção de categorias está desativada"; PADROES.md, Opção desligada some de tudo):
  // com Usar categorias desligado, nem a escolha, nem o gráfico, nem a categoria de cada bloco; com Controle por pessoa
  // desligado, nem de quem é
  const app = data.app || {};
  const catsOn = app.cats_off !== true;
  const whoOn = app.owners_off !== true;
  const cats = catsOn ? [...(data.categories || [])].sort((a, b) => a.order - b.order || a.name.localeCompare(b.name, "pt-BR")) : [];
  const catById = new Map(cats.map((c) => [c.id, c]));
  const all = [...(data.blocks || [])].sort((a, b) => Number(!!a.archived) - Number(!!b.archived) || a.order - b.order || a.created - b.created);
  const hasNone = all.some((b) => !catById.has(b.category));
  const cat = categoria === "sem" ? (cats.length && hasNone ? "sem" : "") : catById.has(categoria) ? categoria : "";
  const inCat = (b) => !cat || (cat === "sem" ? !catById.has(b.category) : b.category === cat);
  const blocks = all.filter(inCat);
  const block = blocks.some((b) => b.id === bloco) ? bloco : "";
  const pagesOf = (id) => (data.pages || []).filter((p) => p.block === id && String(p.text || "").trim()).sort(byCreated);
  const sections = (block ? blocks.filter((b) => b.id === block) : blocks.filter((b) => !b.archived)).map((b) => {
    const c = catById.get(b.category);
    const pages = pagesOf(b.id).map((p, k) => ({ n: k + 1, id: p.id, created: p.created, updated: p.updated, times: p.times || [], ...sheetParts(p.text) }));
    return {
      id: b.id,
      name: b.name,
      color: PALETTE[b.color] || DEFAULT_COLOR,
      category: c ? c.name : "",
      categoryColor: c ? PALETTE[c.color] || PALETTE.grafite : "",
      owner: (whoOn && b.owner) || "",
      archived: b.archived || 0,
      // an archived block doesn't open by itself
      opens: b.archived ? "" : opensText(b, data.periods),
      pages,
    };
  });
  const total = sections.reduce((n, s) => n + s.pages.length, 0);
  // 1.104.0 (o dono: «gráficos que realmente importam»): os números e os gráficos de Mais › Gráficos, dos blocos escolhidos
  // (sem escolha, como a tela os mostra: todos os ativos)
  const escolha = cat || block ? new Set(sections.map((s) => s.id)) : null;
  const st = memoriaGraficosStats(data, { now, ownersOn: whoOn, who: "*", includeArchived: !!escolha, hist, blocos: escolha });
  return {
    at: now,
    categories: cats.map((c) => ({ id: c.id, name: c.name, color: PALETTE[c.color] || PALETTE.grafite })),
    hasNone,
    blocks: blocks.map((b) => ({ id: b.id, name: b.name, ...(b.archived ? { archived: true } : {}) })),
    cat,
    catName: cat === "sem" ? "Sem categoria" : cat ? catById.get(cat).name : "",
    block,
    sections,
    total,
    numeros: sections.length ? numerosMemoria(st) : [],
    cartoes: sections.length ? cartoesMemoria(st, { ownersOn: whoOn }) : [],
    ordem: cartoesDoRelatorio(app, ordem),
  };
}

/**
 * 1.129.0: as partes do relatório, na Ordem dos cartões: os números, os gráficos que ficam seguidos (lado a lado) e as folhas
 * dos blocos. Sem bloco nenhum, ou com tudo escondido, só a frase que diz por quê.
 */
export function partes(rep) {
  if (!rep.sections.length) return [{ frase: emptyText(rep) }];
  const dos = new Map(rep.cartoes.map((c) => [c.id, c]));
  const out = [];
  for (const id of rep.ordem) {
    const antes = out.at(-1);
    if (id === "resumo") out.push({ numeros: rep.numeros });
    else if (id === "blocos") out.push({ blocos: rep.sections });
    else if (!dos.has(id)) continue; // o Quem escreve sem o Controle por pessoa
    else if (antes && antes.graficos) antes.graficos.push(dos.get(id));
    else out.push({ graficos: [dos.get(id)] });
  }
  return out.length ? out : [{ frase: TUDO_ESCONDIDO }];
}

/** Nothing to show: no block at all, or only archived ones (each can still be chosen at the top). */
const emptyText = (rep) => (rep.blocks.length ? "Só blocos arquivados: escolha um no alto." : "O relatório aparece quando houver folhas escritas.");

/** "Casa · de Ana · 2 folhas · abre de manhã (05:00)" (under the name of a block; "arquivado" when it is). */
export const sectionMeta = (s) => [s.category, s.owner ? `de ${s.owner}` : "", plural(s.pages.length, "folha", "folhas"), s.opens, s.archived ? "arquivado" : ""].filter(Boolean).join(" · ");

/** "Trabalho · 2 blocos · 5 folhas" (the count of the header, with what was chosen). */
export function countText(rep) {
  const n = plural(rep.total, "folha", "folhas");
  if (rep.block) return `${rep.sections[0].name} · ${n}`;
  return [rep.catName, plural(rep.sections.length, "bloco", "blocos"), n].filter(Boolean).join(" · ");
}

// ------------------------------------------------------------------ charts (1.104.0: the ones of Mais › Gráficos)

const share = (n, of) => (n && of ? Math.max(1, Math.round((n / of) * 100)) : 0);

/** The charts of the report: the same as Mais › Gráficos (lib/graficos.js cartoesMemoria), without the buttons. */
export const graficos = (rep) => rep.cartoes || [];

/** The icons of the page (Lucide, the same as the app): each number, each chart, each block, Voltar and Baixar PDF. */
const IC = {
  notebook: '<path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M16 2v20"/>',
  archive: '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
  "pen-line": '<path d="M13 21h8"/><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',
  "list-checks": '<path d="M13 5h8"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  "calendar-days": '<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M8 13h.01"/><path d="M12 13h.01"/><path d="M16 13h.01"/><path d="M8 17h.01"/><path d="M12 17h.01"/><path d="M16 17h.01"/>',
  "calendar-clock": '<path d="M16 14v2.2l1.6 1"/><path d="M16 2v3"/><path d="M21 7.338V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h2.338"/><path d="M3 9h5.859"/><path d="M8 2v3"/><circle cx="16" cy="16" r="6"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>',
  "chevron-left": '<path d="m15 18-6-6 6-6"/>',
  download: '<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',
};
const svg = (name) => `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[name] || IC.notebook}</svg>`;
/** A color mixed with white (k: how much of the color stays), as #rrggbb: the light fill of the icon squares in the PDF. */
export const mixWhite = (hex, k) => {
  const c = /^#[0-9a-f]{6}$/i.test(hex || "") ? hex : DEFAULT_COLOR;
  return `#${[1, 3, 5].map((i) => Math.round(255 - (255 - parseInt(c.slice(i, i + 2), 16)) * k).toString(16).padStart(2, "0")).join("")}`;
};
const corDe = (id) => PALETTE[id] || DEFAULT_COLOR;

/** The numbers at the top (each one a card of its own, the bad one in red), as in Mais › Gráficos. */
const numerosHtml = (numeros) =>
  `<div class="resumo">${numeros.map((n) => `<div class="${n.ruim ? "late" : ""}" data-n="${n.id}"><span class="hic">${svg(n.ic)}</span><span class="rt">${esc(n.titulo)}</span><b>${esc(n.valor)}</b><small>${esc(n.nota)}</small></div>`).join("")}</div>`;

/** The Hábito de escrita: 16 weeks, a column each (Sunday on top), the darker the more sheets written that day. */
const calHtml = (c) =>
  `<div class="cal" role="img" aria-label="${esc(`${c.titulo}: ${c.sub}`)}">${c.semanas
    .flat()
    .map((x) => (x ? `<i class="n${nivelDia(x.n)}" title="${esc(`${x.dia.slice(8, 10)}/${x.dia.slice(5, 7)}: ${x.n}`)}"></i>` : "<i></i>"))
    .join("")}</div>`;

/** The Ritmo de escrita: a column for each month. */
function colsHtml(c) {
  const max = Math.max(1, ...c.colunas.map((x) => x.n));
  return `<div class="cols" role="img" aria-label="${esc(`${c.titulo}: ${c.colunas.map((x) => `${x.label} ${x.n}`).join(", ")}`)}">${c.colunas
    .map((x) => `<div><b>${x.n || ""}</b><span class="ct"><i style="height:${x.n ? Math.max(8, share(x.n, max)) : 0}%"></i></span><small>${x.label}</small></div>`)
    .join("")}</div>`;
}

function chartHtml(c) {
  let body;
  if (c.tipo === "calendario") body = calHtml(c);
  else if (c.tipo === "colunas") body = colsHtml(c);
  else if (!c.linhas.length) body = `<p class="vazio">${esc(c.vazio)}</p>`;
  else {
    const max = Math.max(1, ...c.linhas.map((x) => x.valor));
    body =
      c.linhas
        .map(
          (x) =>
            `<div class="gl${x.ruim ? " ruim" : ""}"><span class="nm"><b>${esc(x.nome)}</b>${x.detalhe ? `<small>${esc(x.detalhe)}</small>` : ""}</span><span class="v">${esc(x.texto)}</span><span class="bar"><i style="width:${share(x.valor, max)}%;background:${x.ruim ? "var(--late)" : x.cor ? corDe(x.cor) : "var(--a)"}"></i></span></div>`,
        )
        .join("") + (c.mais ? `<p class="gpe">e mais <b>${c.mais}</b></p>` : "");
  }
  const sub = c.sub ? `<p class="gsub${c.sinal === "ruim" ? " ruim" : ""}">${esc(c.sub)}</p>` : "";
  return `<section class="g" data-g="${c.id}"><h3><span class="hic">${svg(c.ic)}</span>${esc(c.titulo)}</h3>${sub}${body}</section>`;
}

// ------------------------------------------------------------------ the page

/** The lightning of CorrerIA Code (Lucide zap), in a box of 24. */
const ZAP = [[13, 2], [3, 14], [12, 14], [11, 22], [21, 10], [12, 10]];

/** The icon of the app (the notebook sheet with the rings, the lines and the clock), in the color of the app. */
const ICON = (cor) => `<svg class="ic" viewBox="0 0 32 32" aria-hidden="true">
<path d="M10 3h15a4 4 0 0 1 4 4v16.5L22.5 30H10a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z" fill="${cor}"/>
<path d="M22.5 30v-4.6a1.9 1.9 0 0 1 1.9-1.9H29z" fill="#000" fill-opacity=".28"/>
<path d="M12 10h11M12 14.5h8M12 19h4" stroke="#1a1210" stroke-width="2.2" stroke-linecap="round"/>
<circle cx="21" cy="20" r="4.2" fill="#1a1210"/><path d="M21 17.9v2.3l1.5 1" fill="none" stroke="${cor}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M3.2 8H9M3.2 13H9M3.2 18H9M3.2 23H9" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>`;

/** Baixar PDF from the frame of the app in Home Assistant (the same as the ResolvIA's): a link on the top page. */
export const BAIXAR =
  "try{var d=window.top.document,a=d.createElement('a');a.href=this.href;a.download=this.getAttribute('download')||'';a.target='_blank';a.style.display='none';" +
  "d.body.appendChild(a);a.dispatchEvent(new MouseEvent('click'));d.body.removeChild(a);var b=this.querySelector('span')||this;b.textContent='Baixando…';" +
  "setTimeout(function(){b.textContent='Baixar PDF'},4000);return false}catch(e){return true}";

/**
 * 1.41.0: the emojis of the PDF. The page draws each emoji the server has no picture of (48 × 48, with transparency) and
 * sends them (relatorio/emojis); Baixar PDF waits for that (at most 4 seconds). Nothing of the notes goes: only how
 * this device draws each emoji.
 */
export const emojiScript = (faltam) =>
  `(function(){var f=${JSON.stringify(faltam.slice(0, 150)).replace(/</g, "\\u003c")},a=document.querySelector('a.pdf'),S=48;` +
  "function fim(){if(a)a.style.pointerEvents=''}try{if(a)a.style.pointerEvents='none';setTimeout(fim,4000);" +
  "var c=document.createElement('canvas');c.width=c.height=S;var x=c.getContext('2d',{willReadFrequently:true}),g={},n=0;" +
  "f.forEach(function(e){x.clearRect(0,0,S,S);x.font='38px \"Noto Color Emoji\",\"Apple Color Emoji\",\"Segoe UI Emoji\",\"Twemoji Mozilla\",sans-serif';" +
  "x.textAlign='center';x.textBaseline='middle';x.fillStyle='#141a22';x.fillText(e,S/2,S/2+2);var d=x.getImageData(0,0,S,S).data,t=false,s='',i;" +
  "for(i=3;i<d.length;i+=4)if(d[i]>8){t=true;break}if(!t)return;for(i=0;i<d.length;i++)s+=String.fromCharCode(d[i]);g[e]=btoa(s);n++});" +
  "if(!n)return fim();fetch('relatorio/emojis',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({glifos:g})}).then(fim,fim)" +
  "}catch(e){fim()}})();";

/** The mark of CorrerIA Code (as in Mais › Sobre). */
const MARCA = `<footer class="marca"><span class="raio" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M${ZAP.map((p) => p.join(" ")).join("L")}Z"/></svg></span>` +
  `<span><b class="nome">Correr<i>IA</i> Code</b><small>desenvolvimento de softwares</small></span></footer>`;

// The choice of the page is kept for the next time (the app opens the report with it): memoria.relatorio
const CHOOSE =
  "var u=new window.URL(window.location.href),k=this.name,v=this.value;if(v)u.searchParams.set(k,v);else u.searchParams.delete(k);" +
  "if(k==='categoria')u.searchParams.delete('bloco');" +
  "try{localStorage.setItem('memoria.relatorio',JSON.stringify({categoria:u.searchParams.get('categoria')||'',bloco:u.searchParams.get('bloco')||''}))}catch(e){}" +
  "location.replace(u.href)";

/** The name of the PDF: anotacoes-2026-11-08.pdf (anotacoes-diario-2026-11-08.pdf for a block or a category). */
export function pdfName(rep) {
  const d = new Date(rep.at);
  const date = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const what = rep.block ? rep.sections[0].name : rep.catName;
  const slug = String(what || "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  return `anotacoes-${slug ? `${slug}-` : ""}${date}.pdf`;
}

const query = (rep, extra = {}) => {
  const q = new URLSearchParams();
  if (rep.cat) q.set("categoria", rep.cat);
  if (rep.block) q.set("bloco", rep.block);
  for (const [k, v] of Object.entries(extra)) if (v) q.set(k, v);
  return q.toString();
};

/**
 * 1.116.1: dentro do app, o Relatório tem a letra do app, pelo nome com que ele a carrega (o frontend/src/fonts.js: com o
 * nome da página, os títulos e os números saíam na letra larga do sistema), e o texto e os cinzas dele.
 */
const letraDoApp = (css) => css.replaceAll('"Barlow Condensed",Barlow', '"MM Barlow Condensed","MM Barlow"').replaceAll(" Barlow,sans-serif", ' "MM Barlow",sans-serif');
const DO_APP = "--bg:var(--rv-bg);--card:var(--rv-surface);--fg:var(--rv-text);--mut:var(--rv-muted);--linha:var(--rv-line);--borda:var(--rv-line-strong);--late:var(--rv-late);--at:var(--rv-accent-ink)";
/** 1.119.0: o fundo das barras e dos dias sem escrita: o texto bem claro, como nos Gráficos do app (era um azulado). */
const FUNDO = "--linha2:color-mix(in srgb,var(--fg) 8%,transparent)";

/** The look of the report (the header, the charts, the blocks and the mark), the same on the page and on the screen of
 * the app (1.73.0: the report is a screen of the app, the part of the page inside it); the colors of the text between. */
const CSS_A = `.cab{display:flex;gap:14px;align-items:center;background:var(--card);border:1px solid var(--linha);border-left:6px solid var(--a);border-radius:16px;padding:16px 18px;margin-bottom:18px}
.cab .ic{width:52px;height:52px;flex:none;color:var(--fg)}
.cab .app{font:600 13.5px/1.2 Barlow,sans-serif;color:var(--mut)}
.cab .app .wm{font:700 19px/1 "Barlow Condensed",Barlow,sans-serif;color:var(--fg);letter-spacing:.01em}
.cab .app .wm b{color:var(--at)}
.cab h1{font:700 30px/1.05 "Barlow Condensed",Barlow,sans-serif;margin:4px 0 4px;letter-spacing:-.01em}
.cab p{margin:0;color:var(--mut);font-size:13.5px}
section{background:var(--card);border:1px solid var(--linha);border-radius:16px;padding:6px 16px 10px;margin-top:18px}
h2{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:4px 12px;border-bottom:2px solid var(--b,var(--a));padding:8px 0 6px;margin:0 0 4px}
h2 span{font:700 20px/1.2 "Barlow Condensed",Barlow,sans-serif}
h2 small{color:var(--mut);font-size:13px;font-weight:400}
.folha{padding:10px 0 12px;border-bottom:1px solid var(--linha2)}
.folha:last-child{border-bottom:0}
.fm{margin:0;color:var(--mut);font-size:12.5px}
.folha h3{margin:2px 0 0;font-size:16px;font-weight:600;line-height:1.3;overflow-wrap:anywhere}
.tx{margin-top:4px;white-space:pre-wrap;overflow-wrap:anywhere;font-size:14.5px}
.ft{display:inline-block;height:224px;max-width:100%;margin:4px 8px 4px 0;object-fit:cover;border-radius:10px;vertical-align:bottom}.ft-h{width:300px}.ft-v{width:168px}.ft-q{width:224px}
.folha .fb{font-weight:700}.folha .fg{font-size:1.25em;line-height:1.2}`;
const CSS_B = `.folha a{color:inherit;text-decoration-color:var(--a);text-decoration-thickness:2px;text-underline-offset:2px}
.vazio{color:var(--mut);margin:10px 0}
.graficos{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:18px;margin-top:18px;align-items:stretch}
.graficos section{margin:0;padding:12px 16px}
.g h3{display:flex;align-items:center;gap:10px;font:700 20px/1.2 "Barlow Condensed",Barlow,sans-serif;margin:2px 0 10px}
.hic{display:inline-grid;place-items:center;flex:none;width:30px;height:30px;border-radius:9px;background:color-mix(in srgb,var(--b,var(--a)) 22%,transparent);color:var(--fg)}
.hic .i{width:17px;height:17px}
h2 > span:first-child{display:inline-flex;align-items:center;gap:10px}
.resumo{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;margin-top:18px}
.resumo div:last-child:nth-child(odd){grid-column:1/-1}
@media (min-width:560px){.resumo{grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}.resumo div:last-child:nth-child(odd){grid-column:auto}}
.resumo div{container:kpi/inline-size;display:grid;grid-template-columns:30px minmax(0,1fr);gap:6px 10px;align-items:center;background:var(--card);border:1px solid var(--linha);border-radius:12px;padding:10px 12px}
.resumo b{grid-column:1/-1;display:block;font:700 26px/1.1 "Barlow Condensed",Barlow,sans-serif}
.resumo small{grid-column:1/-1;margin-top:-4px;color:var(--mut);font-size:12px}
.resumo .late b{color:var(--late)}
.resumo .late .hic,.g .ruim .hic{--b:var(--late)}
.resumo .rt{min-width:0;font-size:14px;font-weight:600;line-height:1.2;color:var(--fg)}
@container kpi (max-width:115.98px){.resumo .rt{grid-column:1/-1;grid-row:2}.resumo b{grid-row:3}.resumo small{grid-row:4}}
.gsub{margin:-4px 0 8px;color:var(--mut);font-size:13px}
.gsub.ruim{color:var(--late);font-weight:600}
.gl.ruim .v{color:var(--late)}
.nm small{color:var(--mut);font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cal{display:grid;grid-template-rows:repeat(7,auto);grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:3px;max-width:420px;margin:4px 0 6px}
.cal i{display:block;aspect-ratio:1;border-radius:3px}
.cal .n0{background:var(--linha2)}
.cal .n1{background:color-mix(in srgb,var(--a) 30%,var(--linha2))}
.cal .n2{background:color-mix(in srgb,var(--a) 55%,var(--linha2))}
.cal .n3{background:color-mix(in srgb,var(--a) 80%,var(--linha2))}
.cal .n4{background:var(--a)}
.cols{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px;height:132px;margin-top:6px}
.cols div{display:grid;grid-template-rows:auto 1fr auto;justify-items:center;gap:6px;height:100%}
.cols b{font-size:13px;font-variant-numeric:tabular-nums}
.cols .ct{display:flex;align-items:flex-end;width:100%;max-width:34px;border-radius:8px;background:var(--linha2);overflow:hidden}
.cols .ct i{display:block;width:100%;border-radius:8px;background:var(--a)}
.cols small{color:var(--mut);font-size:12px}
.gl{display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:12px;row-gap:6px;align-items:center;padding:7px 0}
.nm{display:flex;flex-direction:column;gap:1px;min-width:0;overflow:hidden}
.nm b{font-size:15px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.v{font:700 19px/1 "Barlow Condensed",Barlow,sans-serif;text-align:right;font-variant-numeric:tabular-nums}
.bar{grid-column:1/-1;height:7px;border-radius:4px;background:var(--linha2);overflow:hidden}
.bar i{display:block;height:100%;border-radius:4px}
.gpe{margin:6px 0 2px;font-size:13px;color:var(--mut)}
.gpe b{color:var(--fg);font-weight:600}
.marca{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:28px;padding-top:20px;border-top:1px solid var(--linha)}
.raio{display:grid;place-items:center;width:34px;height:34px;flex:none;border-radius:11px;background:var(--a);transform:rotate(-8deg);box-shadow:0 8px 18px -10px var(--a)}
.raio svg{width:19px;height:19px;fill:#1a1210}
.marca .nome{display:block;font:700 20px/1 "Barlow Condensed",Barlow,sans-serif;color:var(--fg)}
.marca .nome i{font-style:normal;color:var(--at)}
.marca small{display:block;margin-top:4px;color:var(--mut);font-size:10.5px;font-weight:600;letter-spacing:.14em;text-transform:uppercase}`;

/**
 * The page (HTML). tema: "claro" | "escuro" (the one of the app; none: the one of the device); cor: the color of the
 * app (#rrggbb). On paper it is always light.
 */
export function reportHtml(rep, { tema = null, cor = DEFAULT_COLOR, faltam = [], parte = false } = {}) {
  const accent = okColor(cor);
  const attr = tema === "claro" ? ' data-theme="light"' : tema === "escuro" ? ' data-theme="dark"' : "";
  const pdfHref = `relatorio.pdf?${query(rep, { cor: accent })}`;
  const catSel = rep.categories.length
    ? `<select name="categoria" aria-label="Categoria" onchange="${CHOOSE}"><option value=""${rep.cat ? "" : " selected"}>Todas as categorias</option>` +
      rep.categories.map((c) => `<option value="${esc(c.id)}"${rep.cat === c.id ? " selected" : ""}>${esc(c.name)}</option>`).join("") +
      (rep.hasNone ? `<option value="sem"${rep.cat === "sem" ? " selected" : ""}>Sem categoria</option>` : "") +
      `</select>`
    : "";
  // the archived blocks at the end, under Arquivados (N), like at the end of Blocos (1.16.0)
  const opt = (b) => `<option value="${esc(b.id)}"${rep.block === b.id ? " selected" : ""}>${esc(b.name)}</option>`;
  const archived = rep.blocks.filter((b) => b.archived);
  const blockSel =
    `<select name="bloco" aria-label="Bloco" onchange="${CHOOSE}"><option value=""${rep.block ? "" : " selected"}>${rep.cat ? "Todos os blocos dela" : "Todos os blocos"}</option>` +
    rep.blocks.filter((b) => !b.archived).map(opt).join("") +
    (archived.length ? `<optgroup label="Arquivados (${archived.length})">${archived.map(opt).join("")}</optgroup>` : "") +
    `</select>`;
  const page = (p) => {
    const meta = [`Folha ${p.n}`, day(p.created), ...(p.times.length ? [`às ${p.times.join(", ")}`] : [])].join(" · ");
    return `<article class="folha"><p class="fm">${esc(meta)}</p><h3>${lineHtml(p.title)}</h3>${p.body.length ? `<div class="tx">${p.body.map(lineHtml).join("\n")}</div>` : ""}</article>`;
  };
  const section = (s) => {
    const sub = sectionMeta(s);
    return `<section class="bloco" style="--b:${s.color}"><h2><span><span class="hic">${svg("notebook")}</span>${esc(s.name)}</span><small>${esc(sub)}</small></h2>${s.pages.length ? s.pages.map(page).join("") : `<p class="vazio">Nenhuma folha escrita neste bloco.</p>`}</section>`;
  };
  const claro = `--bg:var(--ha-bg-light,#fafafa);--card:var(--ha-card-light,#fff);--fg:#141a22;--mut:#5b6573;--linha:#e3e7ec;${FUNDO};--borda:#d6dbe2;--g2:#aab3bd;--late:#d92d20;--at:${tintaDe(accent)}`;
  const escuro = `--bg:var(--ha-bg-dark,#111111);--card:var(--ha-card-dark,#1c1c1c);--fg:#e8edf3;--mut:#9aa6b4;--linha:#2a3340;${FUNDO};--borda:#334051;--g2:#66727f;--late:#ff6b5e;--at:var(--a)`;
  // 1.119.0: dentro do app, o título fica só no alto da tela (saía escrito duas vezes); na página e no PDF, no cabeçalho
  const conteudo = `<header class="cab">${ICON(accent)}<div><div class="app"><span class="wm">Memor<b>IA</b></span> · anotações</div>${parte ? "" : "<h1>Relatório</h1>"}<p>${esc(countText(rep))} · ${whenGenerated(rep.at)}</p></div></header>
${partes(rep)
  .map((p) => (p.numeros ? numerosHtml(p.numeros) : p.graficos ? `<div class="graficos">${p.graficos.map(chartHtml).join("")}</div>` : p.blocos ? p.blocos.map(section).join("") : `<p class="vazio">${p.frase}</p>`))
  .join("\n")}
${MARCA}`;
  // 1.73.0 (o dono: "pq o relatório do inventaria trás e deixa o menu lateral e quando eu faço isso no do memoria e no do
  // resolvia ele faz totalmente diferente?"; "Igual ao InventarIA"): the part that goes inside the screen of the app (in a
  // shadow root: its look stays its own), in the theme of the app; the app draws the top of the screen, the choices (from
  // data-escolhas) and Baixar PDF, and draws the emojis the PDF has not (data-faltam), as the page did
  if (parte) {
    const ink = tema === "escuro" ? { ...FORMAT_INK, ...FORMAT_INK_DARK } : FORMAT_INK;
    const escolhas = {
      categorias: rep.categories.map((c) => ({ id: c.id, nome: c.name })),
      sem: !!rep.hasNone,
      categoria: rep.cat || "",
      blocos: rep.blocks.map((b) => ({ id: b.id, nome: b.name, arquivado: !!b.archived })),
      bloco: rep.block || "",
      pdf: pdfName(rep),
    };
    return `<style>:host{display:block;--a:${accent};${tema === "escuro" ? escuro : claro};${DO_APP};color:var(--fg);font:15px/1.45 "MM Barlow",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
*{box-sizing:border-box}
main{display:block}
${letraDoApp(CSS_A)}
${Object.keys(ink).map((c) => `.fc-${c}{color:${ink[c]}}`).join("")}
${letraDoApp(CSS_B)}</style><main class="relatorio" data-escolhas="${esc(JSON.stringify(escolhas))}" data-faltam="${esc(JSON.stringify((faltam || []).slice(0, 150)))}">${conteudo}</main>`;
  }
  return `<!doctype html><html lang="pt-BR"${attr}><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>Relatório · MemorIA</title>
<style>
@font-face{font-family:Barlow;font-weight:400;src:url(fonts/barlow-400.woff2) format("woff2")}
@font-face{font-family:Barlow;font-weight:600;src:url(fonts/barlow-600.woff2) format("woff2")}
@font-face{font-family:"Barlow Condensed";font-weight:700;src:url(fonts/barlow-condensed-700.woff2) format("woff2")}
:root{--a:${accent};${claro};color-scheme:light}
:root[data-theme="dark"]{${escuro};color-scheme:dark}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){${escuro};color-scheme:dark}}
*{box-sizing:border-box}
/* 1.70.2 (o PADROES.md, «Rolagem fina»): no computador, a rolagem fina, sem as setas, na cor do texto bem clara; no celular, a do aparelho */
@media (hover:hover) and (pointer:fine){*::-webkit-scrollbar{width:10px;height:10px}*::-webkit-scrollbar-track,*::-webkit-scrollbar-corner{background:transparent}*::-webkit-scrollbar-thumb{background:color-mix(in srgb,currentColor 22%,transparent);border:3px solid transparent;border-radius:99px;background-clip:padding-box}*::-webkit-scrollbar-button{display:none}@supports not selector(::-webkit-scrollbar){*{scrollbar-width:thin;scrollbar-color:color-mix(in srgb,currentColor 25%,transparent) transparent}}}
body{font:15px/1.45 Barlow,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--fg);background:var(--bg);margin:0;padding:20px 16px 48px}
main{max-width:860px;margin:0 auto}
.barra{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:18px}
.barra a,.barra select{font:inherit;font-size:14px;font-weight:600;min-height:44px;min-width:0;padding:8px 10px;border-radius:12px;border:1px solid var(--borda);background:var(--card);color:var(--fg);text-decoration:none;cursor:pointer;text-align:center}
.barra a{display:flex;align-items:center;justify-content:center;gap:8px;line-height:1.2}
.barra .i{width:18px;height:18px;flex:none}
.barra select{grid-column:1/-1;text-align:left;font-size:15px;padding:10px 40px 10px 14px;text-overflow:ellipsis;appearance:none;-webkit-appearance:none;background-image:linear-gradient(45deg,transparent 50%,var(--mut) 50%),linear-gradient(135deg,var(--mut) 50%,transparent 50%);background-position:calc(100% - 20px) 52%,calc(100% - 14px) 52%;background-size:6px 6px;background-repeat:no-repeat}
.barra .pdf{background:var(--a);border-color:transparent;color:#1a1210}
${CSS_A}
${Object.keys(FORMAT_INK).map((c) => `.fc-${c}{color:${FORMAT_INK[c]}}`).join("")}
${Object.keys(FORMAT_INK_DARK).map((c) => `:root[data-theme="dark"] .fc-${c}{color:${FORMAT_INK_DARK[c]}}`).join("")}
@media (prefers-color-scheme:dark){${Object.keys(FORMAT_INK_DARK).map((c) => `:root:not([data-theme="light"]) .fc-${c}{color:${FORMAT_INK_DARK[c]}}`).join("")}}
@media print{${Object.keys(FORMAT_INK).map((c) => `:root .fc-${c},:root[data-theme] .fc-${c},:root:not([data-theme="light"]) .fc-${c}{color:${FORMAT_INK[c]}}`).join("")}}
${CSS_B}
@media print{:root,:root[data-theme],:root:not([data-theme="light"]){${claro};--bg:#fff;color-scheme:light} .barra{display:none} body{padding:0} .folha,.marca{break-inside:avoid-page} .cab,section{border-color:#d6dbe2} .raio{box-shadow:none}}
</style><script src="selectsheet.js"></script><script src="hatema.js"></script></head><body><main>
<div class="barra">
${catSel}${blockSel}
<a href="./" onclick="if(history.length>1){history.back();return false}">${svg("chevron-left")}<span>Voltar</span></a><a class="pdf" href="${esc(pdfHref)}" download="${esc(pdfName(rep))}" onclick="${BAIXAR}">${svg("download")}<span>Baixar PDF</span></a>
</div>
${conteudo}
</main>${faltam && faltam.length ? `<script>${emojiScript(faltam)}</script>` : ""}</body></html>`;
}

// ------------------------------------------------------------------ the PDF

/** A square of side s with round corners (r), turned by deg around its center (cx, cy): points for Pdf.path. */
function tiltedSquare(cx, cy, s, r, deg) {
  const a = (deg * Math.PI) / 180;
  const h = s / 2 - r;
  const pts = [];
  for (const [ox, oy, start] of [[h, h, 0], [-h, h, 90], [-h, -h, 180], [h, -h, 270]]) {
    for (let k = 0; k <= 6; k++) {
      const t = ((start + k * 15) * Math.PI) / 180;
      pts.push([ox + r * Math.cos(t), oy + r * Math.sin(t)]);
    }
  }
  return pts.map(([x, y]) => [cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)]);
}

/** A circle as points (for Pdf.path). */
const circle = (cx, cy, r, k = 20) => Array.from({ length: k }, (_, i) => [cx + r * Math.cos((i * 2 * Math.PI) / k), cy + r * Math.sin((i * 2 * Math.PI) / k)]);

/** The report as a PDF (A4, always light). cor: the color of the app; foto(id) -> {w, h, cores, data} (lib/fotos.js) or null. */
export function reportPdf(rep, { cor = DEFAULT_COLOR, emojis = null, foto = () => null } = {}) {
  const A = okColor(cor);
  const AT = tintaDe(A);
  const C = { fg: "#141a22", mut: "#5b6573", line: "#e3e7ec", line2: mixWhite("#141a22", 0.08), card: "#f6f7f9", late: "#d92d20" };
  const pdf = new Pdf({ title: "Relatório · MemorIA", producer: "MemorIA" });
  // 1.41.0: emojis: Map(emoji -> {w, h, rgba}), the pictures the screen sent; each one used gets a character of its own
  const chars = new Map();
  const emo = (e) => {
    if (!emojis || !emojis.has(e)) return "";
    if (!chars.has(e)) {
      const ch = glyphChar(chars.size);
      pdf.setGlyph(ch, emojis.get(e));
      chars.set(e, pdf.glyphs.has(ch) ? ch : "");
    }
    return chars.get(e);
  };
  const M = 40;
  const W = pdf.W - 2 * M;
  const BOTTOM = pdf.H - 64; // the foot: a line and the mark of CorrerIA Code
  let y = M;

  // the icon of the app: the notebook sheet, the rings, the lines and the clock
  const icon = (x, top, s) => {
    const u = s / 32;
    const P = (px, py) => [x + px * u, top + py * u];
    pdf.rect(...P(6, 3), 23 * u, 27 * u, { fill: A, r: 4 * u });
    // the folded corner: the corner cut off (the color of the card behind), then the flap
    pdf.path([P(22.5, 30.3), P(29.3, 23.5), P(29.3, 30.3)], { fill: C.card, close: true });
    pdf.path([P(22.5, 30), P(22.5, 25.4), P(24.4, 23.5), P(29, 23.5)], { fill: "#c9c9c9", close: true });
    for (const [x1, y1, x2] of [[12, 10, 23], [12, 14.5, 20], [12, 19, 16]]) pdf.line(...P(x1, y1), ...P(x2, y1), { color: "#1a1210", width: 2.2 * u, cap: 1 });
    pdf.path(circle(...P(21, 20), 4.2 * u), { fill: "#1a1210", close: true });
    pdf.path([P(21, 17.9), P(21, 20.2), P(22.5, 21.2)], { stroke: A, width: 1.3 * u, round: true });
    for (const ry of [8, 13, 18, 23]) pdf.line(...P(3.2, ry), ...P(9, ry), { color: C.fg, width: 2.1 * u, cap: 1 });
  };

  // the header
  const h = 88;
  pdf.rect(M, y, W, h, { fill: C.card, stroke: C.line, r: 10 });
  pdf.rect(M, y, 5, h, { fill: A });
  icon(M + 18, y + 18, 52);
  const tx = M + 84;
  pdf.text(tx, y + 24, "Memor", { size: 15, bold: true, color: C.fg });
  const w1 = textWidth("Memor", 15, true);
  pdf.text(tx + w1, y + 24, "IA", { size: 15, bold: true, color: AT });
  pdf.text(tx + w1 + textWidth("IA", 15, true) + 6, y + 24, "· anotações", { size: 10, color: C.mut });
  pdf.text(tx, y + 52, "Relatório", { size: 22, bold: true, color: C.fg });
  pdf.text(tx, y + 72, `${countText(rep)} · ${whenGenerated(rep.at)}`, { size: 10, color: C.mut });
  y += h + 14;

  const newPage = () => {
    pdf.addPage();
    y = M;
    pdf.text(M, y + 10, "Relatório · MemorIA", { size: 9, color: C.mut });
    y += 26;
  };

  // the numbers (1.104.0: the ones of Mais › Gráficos), each one with the icon in a square, the bad one in red
  const drawNumeros = (numeros) => {
    if (y + 70 > BOTTOM) newPage();
    const gap = 10;
    const tw = (W - gap * (numeros.length - 1)) / numeros.length;
    numeros.forEach((n, i) => {
      const x = M + i * (tw + gap);
      const cor = n.ruim ? C.late : A;
      pdf.rect(x, y, tw, 70, { stroke: C.line, r: 8 });
      pdf.iconBox(x + 10, y + 9, 17, IC[n.ic], { color: cor, fill: mixWhite(cor, 0.16) });
      pdf.text(x + 33, y + 21, n.titulo, { size: 9, color: C.mut });
      pdf.text(x + 12, y + 48, n.valor, { size: 18, bold: true, color: n.ruim ? C.late : C.fg });
      pdf.text(x + 12, y + 62, wrap(n.nota, tw - 20, 8)[0] || "", { size: 8, color: C.mut });
    });
    y += 84;
  };

  // the charts, two by two, each in a card (the same as Mais › Gráficos)
  const ROW = 26;
  const CEL = 9.5;
  const cw = (W - 12) / 2;
  // the line under the title and the empty text: whole, in up to 2 lines (nothing cut)
  const subDe = (c) => (c.sub ? wrap(c.sub, cw - 24, 8.5, c.sinal === "ruim").slice(0, 2) : []);
  const vazioDe = (c) => wrap(c.vazio, cw - 24, 9.5).slice(0, 2);
  const chartH = (c) => {
    const top = 34 + (c.sub ? 3 + 11 * subDe(c).length : 0);
    if (c.tipo === "calendario") return top + 7 * (CEL + 2) + 8;
    if (c.tipo === "colunas") return top + 92;
    return top + (c.linhas.length ? c.linhas.length * ROW + (c.mais ? 14 : 0) : 6 + 12 * vazioDe(c).length) + 4;
  };
  const drawChart = (c, x, top, w, hh) => {
    pdf.rect(x, top, w, hh, { stroke: C.line, r: 8 });
    const ix = x + 12;
    const iw = w - 24;
    // the owner: "nos relatórios pdf não tem os icones, igual da tela mesmo": the icon of the chart, as on the screen
    pdf.iconBox(ix, top + 7, 17, IC[c.ic], { color: A, fill: mixWhite(A, 0.16) });
    pdf.text(ix + 24, top + 20, c.titulo, { size: 12.5, bold: true, color: C.fg });
    let cy = top + 30;
    if (c.sub) {
      for (const s of subDe(c)) {
        pdf.text(ix, cy + 8, s, { size: 8.5, bold: c.sinal === "ruim", color: c.sinal === "ruim" ? C.late : C.mut });
        cy += 11;
      }
      cy += 3;
    }
    if (c.tipo === "calendario") {
      const tons = [C.line2, mixWhite(A, 0.3), mixWhite(A, 0.55), mixWhite(A, 0.8), A];
      c.semanas.forEach((col, wk) => col.forEach((d, k) => d && pdf.rect(ix + wk * (CEL + 2), cy + 4 + k * (CEL + 2), CEL, CEL, { fill: tons[nivelDia(d.n)], r: 2 })));
      return;
    }
    if (c.tipo === "colunas") {
      const max = Math.max(1, ...c.colunas.map((m) => m.n));
      const cw = iw / c.colunas.length;
      c.colunas.forEach((m, k) => {
        const cx = ix + k * cw + cw / 2;
        const bh = m.n ? Math.max(4, (56 * m.n) / max) : 0;
        pdf.rect(cx - 9, cy + 18, 18, 56, { fill: C.line2, r: 4 });
        if (bh) pdf.rect(cx - 9, cy + 18 + 56 - bh, 18, bh, { fill: A, r: 4 });
        if (m.n) pdf.text(cx, cy + 12, String(m.n), { size: 9, bold: true, color: C.fg, align: "center" });
        pdf.text(cx, cy + 86, m.label, { size: 8, color: C.mut, align: "center" });
      });
      return;
    }
    if (!c.linhas.length) {
      vazioDe(c).forEach((s, k) => pdf.text(ix, cy + 10 + 12 * k, s, { size: 9.5, color: C.mut }));
      return;
    }
    const max = Math.max(1, ...c.linhas.map((l) => l.valor));
    for (const l of c.linhas) {
      const vw = textWidth(l.texto, 11, true) + 8;
      const nome = wrap(l.nome, iw - vw, 10)[0] || "";
      pdf.text(ix, cy + 10, nome, { size: 10, color: C.fg });
      if (l.detalhe) pdf.text(ix + textWidth(nome, 10) + 6, cy + 10, wrap(l.detalhe, Math.max(20, iw - vw - textWidth(nome, 10) - 6), 8)[0] || "", { size: 8, color: C.mut });
      pdf.text(ix + iw, cy + 10, l.texto, { size: 11, bold: true, color: l.ruim ? C.late : C.fg, align: "right" });
      pdf.rect(ix, cy + 15, iw, 4, { fill: C.line2, r: 2 });
      pdf.rect(ix, cy + 15, Math.max(2, (iw * share(l.valor, max)) / 100), 4, { fill: l.ruim ? C.late : l.cor ? corDe(l.cor) : A, r: 2 });
      cy += ROW;
    }
    if (c.mais) pdf.text(ix, cy + 9, `e mais ${c.mais}`, { size: 9, color: C.mut });
  };
  const drawCharts = (charts) => {
    for (let k = 0; k < charts.length; k += 2) {
      const pair = charts.slice(k, k + 2);
      const hh = Math.max(...pair.map(chartH));
      if (y + hh > BOTTOM) newPage();
      pair.forEach((c, i) => drawChart(c, M + i * (cw + 12), y, cw, hh));
      y += hh + 12;
    }
    y += 6;
  };

  const sectionHead = (s, cont = false) => {
    const meta = sectionMeta(s);
    const title = `${withEmoji(s.name, emo)}${cont ? " (continuação)" : ""}`;
    const cor = okColor(s.color, A); // the notebook of the block in its color, as on the screen
    pdf.iconBox(M, y + 1, 19, IC.notebook, { color: cor, fill: mixWhite(cor, 0.16) });
    pdf.text(M + 26, y + 14, title, { size: 14, bold: true, color: C.fg });
    const room = W - 26 - textWidth(title, 14, true) - 16;
    const metaLine = wrap(meta, Math.max(80, room), 9)[0] || "";
    pdf.text(M + W, y + 14, metaLine, { size: 9, color: C.mut, align: "right" });
    pdf.line(M, y + 21, M + W, y + 21, { color: s.color, width: 1.5 });
    y += 30;
  };

  const drawBloco = (s) => {
    if (y + 70 > BOTTOM) newPage();
    sectionHead(s);
    if (!s.pages.length) {
      pdf.text(M, y + 10, "Nenhuma folha escrita neste bloco.", { size: 10, color: C.mut });
      y += 26;
      return;
    }
    s.pages.forEach((p, i) => {
      const meta = [`Folha ${p.n}`, day(p.created), ...(p.times.length ? [`às ${p.times.join(", ")}`] : [])].join(" · ");
      // 1.40.0: o negrito, o maior e as cores de cada parte, como na folha
      const title = wrapRuns(lineRuns(p.title, emo), W, 11.5, true);
      const lineH = (ln, h) => (ln.some((r) => r.big) ? h + 3 : h);
      const draw = (ln, base, h) => {
        for (const r of ln) pdf.text(M + r.x, y + base + (lineH(ln, h) - h), r.text, { size: r.size, bold: r.bold, color: FORMAT_INK[r.color] || C.fg });
      };
      if (y + 16 + title.reduce((n, ln) => n + lineH(ln, 15), 0) + 14 > BOTTOM) {
        newPage();
        sectionHead(s, true);
      }
      pdf.text(M, y + 10, meta, { size: 8.5, color: C.mut });
      y += 14;
      for (const ln of title) {
        draw(ln, 11, 15);
        y += lineH(ln, 15);
      }
      for (const raw of p.body) {
        const lines = raw.trim() ? wrapRuns(lineRuns(raw, emo), W, 10.5) : [];
        const fts = fotosDe(raw).map((id) => [id, foto(id)]).filter(([, f]) => f);
        if (!lines.length && !fts.length) y += 8; // a blank line of the sheet
        for (const ln of lines) {
          if (y + lineH(ln, 14) > BOTTOM) {
            newPage();
            sectionHead(s, true);
          }
          draw(ln, 11, 14);
          y += lineH(ln, 14);
        }
        // 1.132.0: as fotos da linha, até 3 lado a lado, inteiras e da mesma altura
        for (let k = 0; k < fts.length; k += 3) {
          const fila = fts.slice(k, k + 3);
          const alta = Math.min(230, (W - 8 * (fila.length - 1)) / fila.reduce((n, [, f]) => n + f.w / f.h, 0));
          if (y + alta + 12 > BOTTOM) {
            newPage();
            sectionHead(s, true);
          }
          let x = M;
          for (const [id, f] of fila) {
            const larg = (alta * f.w) / f.h;
            pdf.jpeg(x, y + 6, larg, alta, id, f);
            x += larg + 8;
          }
          y += alta + 12;
        }
      }
      y += 8;
      if (i < s.pages.length - 1) {
        pdf.line(M, y, M + W, y, { color: C.line2 });
        y += 8;
      }
    });
    y += 14;
  };

  // 1.129.0: na Ordem dos cartões, como na tela
  for (const p of partes(rep)) {
    if (p.numeros) drawNumeros(p.numeros);
    else if (p.graficos) drawCharts(p.graficos);
    else if (p.blocos) p.blocos.forEach(drawBloco);
    else pdf.text(M, y + 10, p.frase, { size: 11, color: C.mut });
  }

  // the foot of each page: the mark of CorrerIA Code (as in Mais › Sobre) and, with more than one, the page
  const total = pdf.pages.length;
  const what = "DESENVOLVIMENTO DE SOFTWARES";
  const nameW = textWidth("Correr", 10.5, true) + textWidth("IA", 10.5, true) + textWidth(" Code", 10.5, true);
  const blockW = 16 + 8 + Math.max(nameW, textWidth(what, 6, true, 0.9));
  pdf.pages.forEach((ops, i) => {
    pdf.ops = ops;
    const fy = pdf.H - 34;
    pdf.line(M, fy - 16, M + W, fy - 16, { color: C.line });
    const bx = pdf.W / 2 - blockW / 2;
    pdf.path(tiltedSquare(bx + 8, fy + 1, 16, 4, -8), { fill: A, close: true });
    pdf.path(ZAP.map(([zx, zy]) => [(zx - 12) * 0.46, (zy - 12) * 0.46]).map(([zx, zy]) => {
      const a = (-8 * Math.PI) / 180;
      return [bx + 8 + zx * Math.cos(a) - zy * Math.sin(a), fy + 1 + zx * Math.sin(a) + zy * Math.cos(a)];
    }), { fill: "#1a1210", close: true });
    const x0 = bx + 24;
    pdf.text(x0, fy, "Correr", { size: 10.5, bold: true, color: C.fg });
    pdf.text(x0 + textWidth("Correr", 10.5, true), fy, "IA", { size: 10.5, bold: true, color: AT });
    pdf.text(x0 + textWidth("CorrerIA", 10.5, true), fy, " Code", { size: 10.5, bold: true, color: C.fg });
    pdf.text(x0, fy + 9, what, { size: 6, bold: true, color: C.mut, spacing: 0.9 });
    if (total > 1) pdf.text(M + W, fy + 4, `página ${i + 1} de ${total}`, { size: 8, color: C.mut, align: "right" });
  });
  return pdf.build();
}
