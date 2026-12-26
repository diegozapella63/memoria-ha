// Pure helpers shared by the MemorIA screens.

// The palette of the family (1.17.0): the same 12 colors, in this order and with these names, in every app (the
// CronologIA's). The Cor do dia goes through the 11 without the Grafite.
export const PALETTE = [
  { id: "vermelho", label: "Vermelho", fill: "#FF5A4F", ink: "#C42A1F", claro: "#FF7268" }, // claro: a letra no tema escuro, que se lê também sobre o fundo clarinho da cor
  { id: "coral", label: "Coral", fill: "#FF8A65", ink: "#B23909" },
  { id: "laranja", label: "Laranja", fill: "#FFA23E", ink: "#A34A07" },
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
  return `--${prefix}:${color.fill};--${prefix}i:${dark ? color.claro || color.fill : color.ink};--${prefix}s:${hexToRgba(color.fill, dark ? 0.17 : 0.15)};`;
}

// ---------- as escolhas em colunas (o CSS)
/**
 * 1.119.0 (o dono: "botões devem ocupar a largura inteira da tela"; o mesmo do ResolvIA): as escolhas de `sel` em n colunas,
 * sem vão no fim. As que sobram na última linha dividem a linha toda, e a que sobra sozinha fica com ela, como o .sc-duas do
 * semcorte.js. As trilhas são o número que se divide certo por todas as sobras: 2 para duas colunas, 6 para três, 12 para
 * quatro e 60 para cinco e para seis.
 */
export function emColunas(sel, n) {
  const trilhas = { 1: 1, 2: 2, 3: 6, 4: 12, 5: 60, 6: 60 }[n];
  const regras = [`${sel} { grid-template-columns: repeat(${trilhas}, minmax(0, 1fr)); }`, `${sel} > .pick { grid-column: span ${trilhas / n}; }`];
  for (let k = n - 1; k > 0; k--) {
    const sobram = Array.from({ length: k }, (_, j) => `${sel} > .pick:nth-child(${n}n + ${j + 1}):nth-last-child(${k - j})`);
    regras.push(`${sobram.join(", ")} { grid-column: span ${trilhas / k}; }`);
  }
  return regras.join(" ");
}
/** A partir de que largura do campo (em px) cabe cada número de colunas: [largura, colunas]. */
const faixas = (sel, de) =>
  de.map(([px, n], i) => `@container escolhas (min-width: ${px}px)${de[i + 1] ? ` and (max-width: ${de[i + 1][0] - 0.02}px)` : ""} { ${emColunas(sel, n)} }`).join("\n");
/**
 * Nas janelas, 136 px por escolha (128 com duas), com 8 px entre elas; as pessoas, duas por linha; o Fica no Agora, que tem
 * sempre oito, em duas colunas ou em quatro. Nos Filtros, duas por linha no celular, três num cartão maior e daí 170 px por
 * escolha.
 */
export const ESCOLHAS_CSS = [
  faixas(".chip-row.grid:not(.periods-pick, .owner-pick, .dur-pick, .two)", [[0, 1], [264, 2], [424, 3], [568, 4], [712, 5], [856, 6]]),
  faixas(".chip-row.grid.owner-pick", [[0, 2]]),
  faixas(".chip-row.grid.dur-pick", [[0, 2], [568, 4]]),
  faixas(".chip-track", [[0, 2], [381, 3], [704, 4], [882, 5], [1060, 6]]),
].join("\n");

// ---------- text ----------

// fold (accents and case ignored), firstLine (the title of a sheet) and achou (the search by words) are shared with the server
export { fold, firstLine, achou, ondeAchou } from "../../memoria/rootfs/app/lib/writing.js";

// Same length as the input, so indexes map back to the original string (an emoji, two places, stays with two).
export const foldKeepLength = (s) =>
  Array.from(s || "", (ch) => {
    const f = ch.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    return f.length === ch.length ? f : ch;
  }).join("");

/**
 * O que marcar no texto, [[de, até], …] em ordem: a frase procurada, onde ela está inteira; sem ela, cada palavra (uma de até
 * duas letras, só sozinha: «de» não marca «cidade»).
 */
export function marcas(text, q) {
  const hay = foldKeepLength(text);
  const frase = foldKeepLength(q).replace(/\s+/g, " ").trim();
  const acha = (t) => {
    const out = [];
    for (let at = t ? hay.indexOf(t) : -1; at !== -1; at = hay.indexOf(t, at + t.length)) out.push([at, at + t.length]);
    return out;
  };
  const inteira = acha(frase);
  if (inteira.length) return inteira;
  const letra = (c) => /[\p{L}\p{N}]/u.test(c || "");
  const out = [];
  for (const [de, ate] of frase.split(" ").flatMap(acha).sort((a, b) => a[0] - b[0])) {
    if (ate - de < 3 && (letra(hay[de - 1]) || letra(hay[ate]))) continue;
    const antes = out[out.length - 1];
    if (antes && de < antes[1]) antes[1] = Math.max(antes[1], ate);
    else out.push([de, ate]);
  }
  return out;
}

/** Alguma folha escrita na casa: sem nenhuma, os Gráficos e o Relatório não têm o que mostrar. */
export const temFolha = (data) => ((data && data.pages) || []).some((p) => String(p.text || "").trim());

/** 1.120.0: o aviso do que não deu certo: o que era e o porquê. O limite da casa já vem do servidor numa frase inteira. */
export const naoDeu = (oQue, err) => (err.code === "limite" ? err.message : `${oQue}: ${err.message}`);
/** 1.120.0: quanto tempo o aviso de baixo fica (como no ResolvIA): a frase comprida, o tempo de ler; com um botão, 5 s ou mais. */
export const tempoDoAviso = (texto, botao = false) => Math.min(8000, Math.max(botao ? 5000 : 2600, String(texto).length * 55));
/** 1.120.0: chama `fn` daqui a `ms`, contando só o tempo em que a tela responde (em passos de 200 ms): com ela presa a desenhar uma
 *  folha comprida, o aviso de baixo sumia antes de aparecer. Devolve como cancelar. */
export function daquiA(ms, fn) {
  let t = 0;
  const passo = () => {
    if (ms <= 0) return fn();
    t = setTimeout(passo, Math.min(200, ms));
    ms -= 200;
  };
  passo();
  return () => clearTimeout(t);
}

/** Sem a rede ou com o Home Assistant fora, a mesma frase em toda a família. */
export const SEM_CONEXAO = "Sem conexão com o Home Assistant. Tente de novo.";

/** «1 folha», «3 folhas», «1.234 folhas». */
export const plural = (n, one, many) => `${String(n).replace(/\B(?=(\d{3})+$)/g, ".")} ${n === 1 ? one : many}`;

export const clip = (s, n = 38) => (s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s);

/** As escolhas guardadas neste aparelho. */
export const local = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v == null ? fallback : JSON.parse(v);
    } catch (e) {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      /* private mode etc. */
    }
  },
};

/** O Enter de verdade, e não o que fecha a composição do teclado (acentos, japonês, o teclado do celular): o PADROES.md. */
export const enterKey = (e) => e.key === "Enter" && !e.isComposing && e.keyCode !== 229;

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

/** As folhas de um bloco em ordem: a de antes primeiro (duas do mesmo instante, pelo id: a mesma ordem em toda tela). */
export const byCreated = (a, b) => a.created - b.created || (a.id < b.id ? -1 : 1);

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
    return { mime: "image/jpeg", data: await toBase64(blob), url: URL.createObjectURL(blob), blob };
  } catch (e) {
    return { mime: file.type || "image/jpeg", data: await toBase64(file), url: URL.createObjectURL(file), blob: file };
  }
}

