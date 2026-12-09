// Pure helpers shared by the MemorIA screens.

// The palette of the family (1.17.0): the same 12 colors, in this order and with these names, in every app (the
// CronologIA's). The Cor do dia goes through the 11 without the Grafite.
export const PALETTE = [
  { id: "vermelho", label: "Vermelho", fill: "#FF5A4F", ink: "#C42A1F" },
  { id: "coral", label: "Coral", fill: "#FF8A65", ink: "#C2410C" },
  { id: "laranja", label: "Laranja", fill: "#FFA23E", ink: "#B45309" },
  { id: "ouro", label: "Ouro", fill: "#F2C14E", ink: "#8A6100" },
  { id: "verde", label: "Verde", fill: "#8BD45F", ink: "#3F7A17" },
  { id: "menta", label: "Menta", fill: "#4ED3A6", ink: "#0E7A57" },
  { id: "turquesa", label: "Turquesa", fill: "#3CCBDA", ink: "#0B7285" },
  { id: "azul", label: "Azul", fill: "#62B5FF", ink: "#0B67A8" },
  { id: "indigo", label: "Índigo", fill: "#8F9BFF", ink: "#3D4BC2" },
  { id: "lilas", label: "Lilás", fill: "#B99BFF", ink: "#6D3FD6" },
  { id: "rosa", label: "Rosa", fill: "#FF77A9", ink: "#BE185D" },
  { id: "grafite", label: "Grafite", fill: "#B5B9C2", ink: "#4E5560" },
];
export const colorById = (id) => PALETTE.find((c) => c.id === id);

export function hexToRgba(hex, alpha) {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/./g, (c) => c + c) : h, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

export function colorVars(color, dark, prefix = "c") {
  return `--${prefix}:${color.fill};--${prefix}i:${dark ? color.fill : color.ink};--${prefix}s:${hexToRgba(color.fill, dark ? 0.17 : 0.15)};`;
}


// ---------- text ----------

// fold (accents and case ignored) and firstLine (the title of a sheet) are shared with the server
export { fold, firstLine } from "../../memoria/rootfs/app/lib/writing.js";

// Same length as the input, so indexes map back to the original string.
export const foldKeepLength = (s) =>
  Array.from(s || "", (ch) => {
    const f = ch.normalize("NFD")[0] || ch;
    return f.toLowerCase().length === 1 ? f.toLowerCase() : ch;
  }).join("");

export const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

export const clip = (s, n = 38) => (s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s);

// ---------- dates ----------

const WEEKDAYS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

const pad = (n) => String(n).padStart(2, "0");
export const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const hm = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;

export function fromYmd(s) {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(date, n) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  d.setDate(d.getDate() + n);
  return d;
}

/** "hoje, 14:32" / "ontem" / "sex, 17 out" — how a page shows when it was written. */
export function writtenAt(ms, now = new Date()) {
  const d = new Date(ms);
  const days = Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate()) - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 86400000);
  if (days === 0) return `hoje, ${hm(d)}`;
  if (days === 1) return `ontem, ${hm(d)}`;
  const wd = WEEKDAYS[d.getDay()].slice(0, 3).toLowerCase();
  const base = `${wd}, ${d.getDate()} ${MONTHS[d.getMonth()]}`;
  return d.getFullYear() === now.getFullYear() ? base : `${base} ${d.getFullYear()}`;
}

export const newId = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(6)), (b) => b.toString(16).padStart(2, "0")).join("");

export function greeting(name, now = new Date()) {
  const h = now.getHours();
  const hello = h >= 5 && h < 12 ? "Bom dia" : h >= 12 && h < 18 ? "Boa tarde" : "Boa noite";
  const first = (name || "").trim().split(/\s+/)[0];
  return first ? `${hello}, ${first}` : hello;
}


// ---------- photos ----------

/** Shrink a photo before upload (keeps text readable, saves bandwidth). */
export async function prepareImage(file, max = 1800) {
  const toBase64 = (blob) =>
    new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(String(r.result).split(",")[1] || "");
      r.onerror = () => reject(r.error);
      r.readAsDataURL(blob);
    });
  try {
    const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
    const scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext("2d").drawImage(bmp, 0, 0, canvas.width, canvas.height);
    if (bmp.close) bmp.close();
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.86));
    return { mime: "image/jpeg", data: await toBase64(blob), url: URL.createObjectURL(blob) };
  } catch (e) {
    return { mime: file.type || "image/jpeg", data: await toBase64(file), url: URL.createObjectURL(file) };
  }
}

/** Devolve o controle ao navegador em tarefas longas (INP): scheduler.yield() com fallback em setTimeout(0). */
export function yieldToMain() {
  return globalThis.scheduler && typeof globalThis.scheduler.yield === "function"
    ? globalThis.scheduler.yield()
    : new Promise((r) => setTimeout(r, 0));
}

/** Transição suave de tela/tema com View Transitions (com direção opcional, respeitando prefers-reduced-motion). */
export function withViewTransition(fn, dir = "") {
  if (typeof document !== "undefined" && typeof document.startViewTransition === "function"
      && !(typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches)) {
    return dir ? document.startViewTransition({ update: fn, types: [dir] }) : document.startViewTransition(fn);
  }
  return fn();
}

/** Transição isolada num componente (Element.prototype.startViewTransition, sem travar o resto da página). */
export function withScopedTransition(scopeEl, fn) {
  if (scopeEl && typeof scopeEl.startViewTransition === "function"
      && !(typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches)) {
    const t = scopeEl.startViewTransition(fn);
    if (t && t.ready && typeof t.ready.catch === "function") t.ready.catch(() => {});
    return t;
  }
  return fn();
}

/** Compara origens de forma segura usando a API Origin (com fallback em URL que recusa origens opacas "null"). */
export function isSameOrigin(candidate, ref = typeof location !== "undefined" ? location.href : "") {
  try {
    if (typeof Origin !== "undefined" && typeof Origin.from === "function") {
      const a = candidate && typeof candidate === "object" && "origin" in candidate ? Origin.from(candidate.origin) : Origin.from(candidate);
      return a.isSameOrigin(Origin.from(ref));
    }
    const raw = typeof candidate === "string" ? candidate : (candidate && (candidate.origin || candidate.href)) || "";
    const u1 = new URL(raw);
    const u2 = new URL(ref);
    return u1.origin !== "null" && u1.origin === u2.origin;
  } catch {
    return false;
  }
}

/** Formata durações em pt-BR via Intl.DurationFormat (com fallback simples). */
export function formatDurationPt(parts = {}, style = "long") {
  if (!parts || !Object.values(parts).some((v) => Number(v) > 0)) return "";
  if (typeof Intl !== "undefined" && typeof Intl.DurationFormat === "function") {
    return new Intl.DurationFormat("pt-BR", { style }).format(parts);
  }
  const nomes = [["years", "ano", "anos"], ["months", "mês", "meses"], ["weeks", "semana", "semanas"], ["days", "dia", "dias"], ["hours", "hora", "horas"], ["minutes", "minuto", "minutos"]];
  return nomes.filter(([k]) => Number(parts[k]) > 0).map(([k, s, p]) => `${parts[k]} ${Number(parts[k]) === 1 ? s : p}`).join(", ");
}
