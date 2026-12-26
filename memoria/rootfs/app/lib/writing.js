// The small rules of writing in the notebooks, shared by the screen (frontend) and the tools of the CorrerIA
// (lib/ferramentas.js), so a sheet changed from the WhatsApp, the Claude or the Gemini comes out as if written here.
import { fotosDe, linkMarkdown, marcaDaFoto, semFotos } from "./links.js";

/** O máximo de letras de uma folha: o servidor recusa mais, e a tela reparte (dividirTexto). */
export const MAX_TEXT = 50000;

/** Without accents and in lower case: Buscar finds "café" with "cafe". */
export const fold = (s) =>
  (s || "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

/** O texto como a busca o vê: sem acento nem maiúscula, com os espaços e as linhas juntos. */
export const dobrado = (s) => fold(s).replace(/\s+/g, " ").trim();

/**
 * O texto tem o que se procura? 2: a frase como foi escrita; 1: todas as palavras, em qualquer lugar e ordem («ração rex»
 * acha «Ração do Rex»); 0: falta alguma (ou não há o que procurar).
 */
export const achou = (text, q) => achouEm(dobrado(text), dobrado(q));

/** O mesmo, com os dois já dobrados (a tela Folhas procura em todas as folhas da casa a cada letra). */
export function achouEm(texto, frase) {
  if (!frase || !frase.split(" ").every((p) => texto.includes(p))) return 0;
  return texto.includes(frase) ? 2 : 1;
}

/** Onde o resto da folha tem o que se procura, para mostrar o trecho: a frase ou, sem ela, a palavra mais comprida das que o
 *  título não tem; -1: nenhuma. */
export function ondeAchou(resto, q, titulo = "") {
  const frase = fold(q).replace(/\s+/g, " ").trim();
  const hay = fold(resto);
  const noTitulo = fold(titulo);
  const palavras = frase.split(" ").sort((a, b) => noTitulo.includes(a) - noTitulo.includes(b) || b.length - a.length);
  for (const t of [frase, ...palavras]) if (t && hay.includes(t)) return hay.indexOf(t);
  return -1;
}

/** The first line with text: the title of a sheet. */
export const firstLine = (text) => ((text || "").split("\n").find((l) => l.trim()) || "").trim();

/** Adds to the end of a sheet, on a new line (the card of the Conversa, Adicionar link). */
export function appendText(text, add) {
  const base = String(text || "").replace(/\s+$/, "");
  return base ? `${base}\n${add}` : String(add);
}

/** Adicionar link: the link (an address already checked by normalizeUrl) at the end of the sheet, with its name. */
export const appendLink = (text, url, name = "") => appendText(text, linkMarkdown(url, name));

/**
 * Caixas de marcar: a line that starts with ☐ is to do and with ☑ is done (also [ ] and [x], as other apps and the
 * IAs write lists). The box sits after the indent; the text of the item comes after a space.
 */
export const CHECK_RE = /^([ \t]*)(☐|☑|\[ \]|\[[xX]\])[ \t]?/;
export const CHECK_TODO = "☐";
export const CHECK_DONE = "☑";

/** The box of a line: {indent, done, len (of the indent, the box and the space)}, or null. */
export function checkOf(line) {
  const m = CHECK_RE.exec(String(line || ""));
  return m ? { indent: m[1], done: m[2] === CHECK_DONE || /x/i.test(m[2]), len: m[0].length } : null;
}

/** Whether the sheet has a box. */
export const hasChecks = (text) => String(text || "").split("\n").some((l) => CHECK_RE.test(l));

/** Marks (or unmarks) the box of the line n of the sheet; a line without a box stays as it is. */
export function toggleCheck(text, n) {
  const lines = String(text || "").split("\n");
  const c = lines[n] != null ? checkOf(lines[n]) : null;
  if (!c) return String(text || "");
  lines[n] = `${c.indent}${c.done ? CHECK_TODO : CHECK_DONE} ${lines[n].slice(c.len)}`;
  return lines.join("\n");
}

/**
 * Marca (ou desmarca) a caixa da linha `n`, se ela ainda diz `texto` (o texto dela, sem a caixa); com linhas novas em cima, a
 * caixa mais perto que diz isso. Nenhuma diz mais: null.
 */
export function setCheck(text, n, texto, done) {
  const lines = String(text || "").split("\n");
  let at = -1;
  lines.forEach((l, i) => {
    const c = checkOf(l);
    if (c && l.slice(c.len) === texto && (at < 0 || Math.abs(i - n) < Math.abs(at - n))) at = i;
  });
  if (at < 0) return null;
  return checkOf(lines[at]).done === !!done ? lines.join("\n") : toggleCheck(text, at);
}

/** 1.127.0: a folha sem as linhas já marcadas (o Limpar marcados): {text, n (quantas saíram)}. */
export function semMarcados(text) {
  const linhas = String(text || "").split("\n");
  const ficam = linhas.filter((l) => !(checkOf(l) || {}).done);
  return { text: ficam.join("\n"), n: linhas.length - ficam.length };
}

/** O texto com todas as caixas por marcar: o que foi escrito, sem o que foi marcado. */
export const uncheckAll = (text) =>
  String(text || "")
    .split("\n")
    .map((l) => {
      const c = checkOf(l);
      return c ? `${c.indent}${CHECK_TODO} ${l.slice(c.len)}` : l;
    })
    .join("\n");

/**
 * Um texto em pedaços que cabem numa folha, cada um cortado no fim de uma linha (numa linha maior que a folha, entre duas
 * palavras): [{de, texto}], em que `de` é a letra em que o pedaço começa. Só a quebra de linha (ou o espaço) do corte não vai.
 */
export function dividirTexto(texto, max = MAX_TEXT) {
  const out = [];
  let de = 0;
  while (texto.length - de > max) {
    const janela = texto.slice(de, de + max + 1);
    let corte = janela.lastIndexOf("\n");
    if (corte <= 0) corte = janela.lastIndexOf(" ");
    let pula = 1;
    if (corte <= 0) {
      pula = 0;
      corte = /[\uD800-\uDBFF]/.test(janela[max - 1]) ? max - 1 : max; // um emoji (duas letras no computador) não se parte
    }
    out.push({ de, texto: texto.slice(de, de + corte) });
    de += corte + pula;
  }
  if (!out.length || texto.slice(de).trim()) out.push({ de, texto: texto.slice(de) });
  return out;
}

/** The first color of the palette nobody uses yet (a new block, a new category), or the fallback. */
export function freeColor(items, ids, fallback) {
  const used = new Set((items || []).map((x) => x.color));
  return ids.find((id) => !used.has(id)) || fallback;
}

/** 1.132.0: as fotos (os ids) na linha do cursor (pos), se ela está em branco; na linha que já é de fotos, ao lado; nas outras, embaixo dela. */
export function poeFotos(text, pos, ids) {
  const s = String(text || "");
  const at = Math.max(0, Math.min(pos, s.length));
  const ini = at ? s.lastIndexOf("\n", at - 1) + 1 : 0;
  const quebra = s.indexOf("\n", at);
  const fim = quebra < 0 ? s.length : quebra;
  const linha = s.slice(ini, fim);
  const marcas = ids.map(marcaDaFoto).join(" ");
  if (!linha.trim()) return s.slice(0, ini) + marcas + s.slice(fim);
  return `${s.slice(0, fim)}${fotosDe(linha).length && !semFotos(linha) ? " " : "\n"}${marcas}${s.slice(fim)}`;
}

/** O texto sem uma foto; a linha que só tinha ela sai. */
export function tiraFoto(text, id) {
  const m = marcaDaFoto(id);
  return String(text || "")
    .split("\n")
    .flatMap((l) => {
      if (!l.includes(m)) return [l];
      const r = l.split(` ${m}`).join("").split(`${m} `).join("").split(m).join("");
      return r.trim() ? [r] : [];
    })
    .join("\n");
}
