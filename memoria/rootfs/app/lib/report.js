// Mais › Relatório: the notebooks (blocks) and their sheets, to see, print or download as PDF, like the reports of the
// other apps of the family (ResolvIA, GerencIA): the header of the apps (a card with the stripe in the color of the
// app, the icon, MemorIA · anotações, the title, the count and when), the choice of the category and of the block,
// Voltar and Baixar PDF, the charts (by category, by block), a part per block with its sheets and, at the end, the
// mark of CorrerIA Code as in Mais › Sobre. The PDF is made here (the app Home Assistant on the phone doesn't print
// a page): the same parts, and the mark and the page at the foot of each page.
import { parseFormat, FORMAT_INK, FORMAT_INK_DARK } from "./format.js";
import { Pdf, wrap, textWidth, glyphChar } from "./pdf.js";
import { parseLinks, linksToText, domainOf } from "./links.js";

// The colors of the app (frontend/src/util.js PALETTE)
export const PALETTE = {
  vermelho: "#FF5A4F", coral: "#FF8A65", laranja: "#FFA23E", ouro: "#F2C14E", verde: "#8BD45F", menta: "#4ED3A6",
  turquesa: "#3CCBDA", azul: "#62B5FF", indigo: "#8F9BFF", lilas: "#B99BFF", rosa: "#FF77A9", grafite: "#B5B9C2",
};
const PERIOD_LABEL = { manha: "manhã", tarde: "tarde", noite: "noite" };
const DEFAULT_COLOR = "#B99BFF";

const pad = (n) => String(n).padStart(2, "0");
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const okColor = (c, fallback = DEFAULT_COLOR) => (/^#[0-9a-f]{6}$/i.test(c || "") ? c : fallback);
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
    .map((p) => (p.type === "text" ? fmtHtml(p.text) : `<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.name ? `${p.name} (${domainOf(p.url)})` : p.label)}</a>`))
    .join("");
}

/**
 * 1.40.0: a line of a sheet for the PDF, in runs [{text, bold, big, color}]: as readable() reads it (the links as name
 * and site, the boxes as [ ] and [x], no emojis), keeping the bold, the bigger and the color of each part.
 */
export function lineRuns(text, emo = null) {
  const runs = [];
  for (const p of parseLinks(text)) {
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

/** The lines of a sheet (as written): the first one with text is its title; the rest keeps its line breaks. */
export function sheetParts(text) {
  const lines = String(text || "").replace(/\r\n?/g, "\n").split("\n");
  const i = lines.findIndex((l) => l.trim());
  if (i < 0) return { title: "", body: [] };
  const body = lines.slice(i + 1);
  while (body.length && !body[0].trim()) body.shift();
  while (body.length && !body[body.length - 1].trim()) body.pop();
  return { title: lines[i].trim(), body };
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
export function anotacoes(data, { categoria = "", bloco = "", now = Date.now() } = {}) {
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
  };
}

/** Nothing to show: no block at all, or only archived ones (each can still be chosen at the top). */
const emptyText = (rep) => (rep.blocks.length ? "Só blocos arquivados: escolha um no alto." : "Nenhum bloco ainda.");

/** "Casa · de Ana · 2 folhas · abre de manhã (05:00)" (under the name of a block; "arquivado" when it is). */
export const sectionMeta = (s) => [s.category, s.owner ? `de ${s.owner}` : "", plural(s.pages.length, "folha", "folhas"), s.opens, s.archived ? "arquivado" : ""].filter(Boolean).join(" · ");

/** "Trabalho · 2 blocos · 5 folhas" (the count of the header, with what was chosen). */
export function countText(rep) {
  const n = plural(rep.total, "folha", "folhas");
  if (rep.block) return `${rep.sections[0].name} · ${n}`;
  return [rep.catName, plural(rep.sections.length, "bloco", "blocos"), n].filter(Boolean).join(" · ");
}

// ------------------------------------------------------------------ charts (the same look as the ResolvIA's)

/** Rows shown before "+N"; it only folds when that hides two or more. */
const TOP = 6;
const rank = (rows) =>
  rows
    .map((r, k) => [r, k])
    .filter(([r]) => r.n > 0)
    .sort((a, b) => b[0].n - a[0].n || a[1] - b[1])
    .map(([r]) => r);
export const foldTop = (rows) => (rows.length <= TOP + 1 ? { shown: rows, more: 0, moreN: 0 } : { shown: rows.slice(0, TOP), more: rows.length - TOP, moreN: rows.slice(TOP).reduce((n, r) => n + r.n, 0) });
const share = (n, of) => (n && of ? Math.max(1, Math.round((n / of) * 100)) : 0);

/** The charts of what is in the report: sheets by category (two or more groups) and by block (two or more blocks). */
export function graficos(rep) {
  if (!rep.total) return [];
  const chart = (title, rows, unit) => ({ title, rows, unit, max: Math.max(0, ...rows.map((x) => x.n)), total: rows.reduce((n, x) => n + x.n, 0) });
  const out = [];
  if (rep.categories.length && !rep.block) {
    const groups = new Map();
    for (const s of rep.sections) {
      const k = s.category || "";
      const g = groups.get(k) || { name: s.category || "Sem categoria", n: 0, color: s.categoryColor || "#aab3bd" };
      g.n += s.pages.length;
      groups.set(k, g);
    }
    const rows = rank([...groups.values()]);
    if (rows.length > 1) out.push(chart("Por categoria", rows, ["categoria", "categorias"]));
  }
  const byBlock = rank(rep.sections.map((s) => ({ name: s.name, n: s.pages.length, color: s.color })));
  if (byBlock.length > 1) out.push(chart("Por bloco", byBlock, ["bloco", "blocos"]));
  return out;
}

/** The icons of the page (Lucide, the same as the app): each chart, each block, Voltar and Baixar PDF (1.23.0). */
const IC = {
  tag: '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',
  notebook: '<path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M16 2v20"/>',
  library: '<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',
  "chevron-left": '<path d="m15 18-6-6 6-6"/>',
  download: '<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',
};
const svg = (name) => `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[name] || IC.notebook}</svg>`;
const CHART_IC = { "Por categoria": "tag", "Por bloco": "library" };
/** A color mixed with white (k: how much of the color stays), as #rrggbb: the light fill of the icon squares in the PDF. */
export const mixWhite = (hex, k) => {
  const c = /^#[0-9a-f]{6}$/i.test(hex || "") ? hex : DEFAULT_COLOR;
  return `#${[1, 3, 5].map((i) => Math.round(255 - (255 - parseInt(c.slice(i, i + 2), 16)) * k).toString(16).padStart(2, "0")).join("")}`;
};

function chartHtml(c) {
  const f = foldTop(c.rows);
  const split = [...f.shown, ...(f.more ? [{ name: `+${plural(f.more, c.unit[0], c.unit[1])}`, n: f.moreN, color: "var(--g2)" }] : [])];
  const bar = split.length > 1 ? `<div class="split" role="img" aria-label="${esc(c.title)}: ${esc(split.map((x) => `${x.name} ${x.n}`).join(", "))}">${split.map((x) => `<i style="flex:${x.n} 1 0;background:${x.color}"></i>`).join("")}</div>` : "";
  const rows = f.shown
    .map((x) => `<div class="gl"><span class="nm"><b>${esc(x.name)}</b></span><span class="v">${x.n}</span><span class="bar"><i style="width:${share(x.n, c.max)}%;background:${x.color}"></i></span></div>`)
    .join("");
  const more = f.more ? `<p class="gpe">+${plural(f.more, c.unit[0], c.unit[1])}: <b>${f.moreN}</b></p>` : "";
  return `<section class="g"><h3><span class="hic">${svg(CHART_IC[c.title])}</span>${esc(c.title)}</h3>${bar}${rows}${more}</section>`;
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

/** The look of the report (the header, the charts, the blocks and the mark), the same on the page and on the screen of
 * the app (1.73.0: the report is a screen of the app, the part of the page inside it); the colors of the text between. */
const CSS_A = `.cab{display:flex;gap:14px;align-items:center;background:var(--card);border:1px solid var(--linha);border-left:6px solid var(--a);border-radius:16px;padding:16px 18px;margin-bottom:18px}
.cab .ic{width:52px;height:52px;flex:none;color:var(--fg)}
.cab .app{font:600 13.5px/1.2 Barlow,sans-serif;color:var(--mut)}
.cab .app .wm{font:700 19px/1 "Barlow Condensed",Barlow,sans-serif;color:var(--fg);letter-spacing:.01em}
.cab .app .wm b{color:var(--a)}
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
.folha .fb{font-weight:700}.folha .fg{font-size:1.25em;line-height:1.2}`;
const CSS_B = `.folha a{color:inherit;text-decoration-color:var(--a);text-decoration-thickness:2px;text-underline-offset:2px}
.vazio{color:var(--mut);margin:10px 0}
.graficos{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:18px;margin-top:18px;align-items:start}
.graficos section{margin:0;padding:12px 16px}
.g h3{display:flex;align-items:center;gap:10px;font:700 20px/1.2 "Barlow Condensed",Barlow,sans-serif;margin:2px 0 10px}
.hic{display:inline-grid;place-items:center;flex:none;width:30px;height:30px;border-radius:9px;background:color-mix(in srgb,var(--b,var(--a)) 22%,transparent);color:var(--fg)}
.hic .i{width:17px;height:17px}
h2 > span:first-child{display:inline-flex;align-items:center;gap:10px}
.split{display:flex;gap:2px;height:10px;margin:0 0 8px}
.split i{display:block;min-width:4px}
.split i:first-child{border-radius:5px 0 0 5px}
.split i:last-child{border-radius:0 5px 5px 0}
.gl{display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:12px;row-gap:6px;align-items:center;padding:7px 0}
.nm{display:flex;align-items:baseline;gap:8px;min-width:0;overflow:hidden}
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
.marca .nome i{font-style:normal;color:var(--a)}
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
  const charts = graficos(rep);
  const claro = "--bg:var(--ha-bg-light,#fafafa);--card:var(--ha-card-light,#fff);--fg:#141a22;--mut:#5b6573;--linha:#e3e7ec;--linha2:#eef1f4;--borda:#d6dbe2;--g2:#aab3bd";
  const escuro = "--bg:var(--ha-bg-dark,#111111);--card:var(--ha-card-dark,#1c1c1c);--fg:#e8edf3;--mut:#9aa6b4;--linha:#2a3340;--linha2:#1f2732;--borda:#334051;--g2:#66727f";
  const conteudo = `<header class="cab">${ICON(accent)}<div><div class="app"><span class="wm">Memor<b>IA</b></span> · anotações</div><h1>Relatório de anotações</h1><p>${esc(countText(rep))} · ${whenGenerated(rep.at)}</p></div></header>
${charts.length ? `<div class="graficos">${charts.map(chartHtml).join("")}</div>` : ""}
${rep.sections.length ? rep.sections.map(section).join("") : `<p class="vazio">${emptyText(rep)}</p>`}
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
    return `<style>:host{display:block;--a:${accent};${tema === "escuro" ? escuro : claro};color:var(--fg);font:15px/1.45 Barlow,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
*{box-sizing:border-box}
main{display:block}
${CSS_A}
${Object.keys(ink).map((c) => `.fc-${c}{color:${ink[c]}}`).join("")}
${CSS_B}</style><main class="relatorio" data-escolhas="${esc(JSON.stringify(escolhas))}" data-faltam="${esc(JSON.stringify((faltam || []).slice(0, 150)))}">${conteudo}</main>`;
  }
  return `<!doctype html><html lang="pt-BR"${attr}><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>Relatório de anotações · MemorIA</title>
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

/** The report as a PDF (A4, always light). cor: the color of the app. */
export function reportPdf(rep, { cor = DEFAULT_COLOR, emojis = null } = {}) {
  const A = okColor(cor);
  const C = { fg: "#141a22", mut: "#5b6573", line: "#e3e7ec", line2: "#eef1f4", card: "#f6f7f9" };
  const pdf = new Pdf({ title: "Relatório de anotações · MemorIA", producer: "MemorIA" });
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
  pdf.text(tx + w1, y + 24, "IA", { size: 15, bold: true, color: A });
  pdf.text(tx + w1 + textWidth("IA", 15, true) + 6, y + 24, "· anotações", { size: 10, color: C.mut });
  pdf.text(tx, y + 52, "Relatório de anotações", { size: 22, bold: true, color: C.fg });
  pdf.text(tx, y + 72, `${countText(rep)} · ${whenGenerated(rep.at)}`, { size: 10, color: C.mut });
  y += h + 14;

  const newPage = () => {
    pdf.addPage();
    y = M;
    pdf.text(M, y + 10, "Relatório de anotações · MemorIA", { size: 9, color: C.mut });
    y += 26;
  };

  // the charts, two by two, each in a card
  const ROW = 24;
  const chartH = (c) => {
    const f = foldTop(c.rows);
    return 34 + (f.shown.length + (f.more ? 1 : 0) > 1 ? 16 : 0) + f.shown.length * ROW + (f.more ? 15 : 0) + 4;
  };
  const drawChart = (c, x, top, w, hh) => {
    const f = foldTop(c.rows);
    pdf.rect(x, top, w, hh, { stroke: C.line, r: 8 });
    const ix = x + 12;
    const iw = w - 24;
    // the owner: "nos relatórios pdf não tem os icones, igual da tela mesmo": the icon of the chart, as on the screen
    pdf.iconBox(ix, top + 7, 17, IC[CHART_IC[c.title] || "notebook"], { color: A, fill: mixWhite(A, 0.16) });
    pdf.text(ix + 24, top + 20, c.title, { size: 12.5, bold: true, color: C.fg });
    let cy = top + 30;
    const split = [...f.shown, ...(f.more ? [{ n: f.moreN, color: "#aab3bd" }] : [])];
    if (split.length > 1) {
      const sum = split.reduce((n, p) => n + p.n, 0);
      const gap = 1.5;
      const room = iw - gap * (split.length - 1);
      let sx = ix;
      for (const p of split) {
        const pw = Math.max(3, (p.n / sum) * room);
        pdf.rect(sx, cy, pw, 7, { fill: p.color, r: 1.5 });
        sx += pw + gap;
      }
      cy += 16;
    }
    for (const p of f.shown) {
      pdf.text(ix, cy + 10, wrap(p.name, iw - 40, 10)[0] || "", { size: 10, color: C.fg });
      pdf.text(ix + iw, cy + 10, String(p.n), { size: 11, bold: true, color: C.fg, align: "right" });
      pdf.rect(ix, cy + 15, iw, 4, { fill: C.line2, r: 2 });
      pdf.rect(ix, cy + 15, Math.max(2, (iw * share(p.n, c.max)) / 100), 4, { fill: p.color, r: 2 });
      cy += ROW;
    }
    if (f.more) pdf.text(ix, cy + 9, `+${plural(f.more, c.unit[0], c.unit[1])}: ${f.moreN}`, { size: 9, color: C.mut });
  };
  const charts = graficos(rep);
  for (let k = 0; k < charts.length; k += 2) {
    const pair = charts.slice(k, k + 2);
    const hh = Math.max(...pair.map(chartH));
    if (y + hh > BOTTOM) newPage();
    const cw = (W - 12) / 2;
    pair.forEach((c, i) => drawChart(c, M + i * (cw + 12), y, cw, hh));
    y += hh + 12;
  }
  if (charts.length) y += 6;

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

  for (const s of rep.sections) {
    if (y + 70 > BOTTOM) newPage();
    sectionHead(s);
    if (!s.pages.length) {
      pdf.text(M, y + 10, "Nenhuma folha escrita neste bloco.", { size: 10, color: C.mut });
      y += 26;
      continue;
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
        if (!lines.length) y += 8; // a blank line of the sheet
        for (const ln of lines) {
          if (y + lineH(ln, 14) > BOTTOM) {
            newPage();
            sectionHead(s, true);
          }
          draw(ln, 11, 14);
          y += lineH(ln, 14);
        }
      }
      y += 8;
      if (i < s.pages.length - 1) {
        pdf.line(M, y, M + W, y, { color: C.line2 });
        y += 8;
      }
    });
    y += 14;
  }
  if (!rep.sections.length) pdf.text(M, y + 10, emptyText(rep), { size: 11, color: C.mut });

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
    pdf.text(x0 + textWidth("Correr", 10.5, true), fy, "IA", { size: 10.5, bold: true, color: A });
    pdf.text(x0 + textWidth("CorrerIA", 10.5, true), fy, " Code", { size: 10.5, bold: true, color: C.fg });
    pdf.text(x0, fy + 9, what, { size: 6, bold: true, color: C.mut, spacing: 0.9 });
    if (total > 1) pdf.text(M + W, fy + 4, `página ${i + 1} de ${total}`, { size: 8, color: C.mut, align: "right" });
  });
  return pdf.build();
}
