// 1.131.0 (a ideia ME-N04, "O jantar da semana", aprovada pelo dono em 26/12): o Cardápio da semana de um bloco de receitas. O bloco com
// a opção ligada (`cardapio: true`) guarda no `menu` o que vai em cada dia: {"2026-12-28": {page: "id da folha"} ou {txt: "Pizza"}}.
// Serve ao servidor e à tela.
import { dobra, itensDaFolha } from "./ingredientes.js";
import { linksToText } from "./links.js";
import { firstLine } from "./writing.js";

/** Quantos dias a janela mostra, de hoje em diante. */
export const CARDAPIO_DIAS = 7;
/** Os dias que já foram há mais tempo que isto saem do bloco na próxima escolha. */
const GUARDA_DIAS = 14;
export const MAX_TXT = 60;
const MAX_NA_LISTA = 100;
const SEMANA = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];

const p2 = (n) => String(n).padStart(2, "0");
export const ymdDe = (d) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
const mais = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12);

/** O dia existe? ("2026-02-30", não.) */
export function diaOk(dia) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dia || ""));
  return !!m && ymdDe(new Date(+m[1], +m[2] - 1, +m[3], 12)) === dia;
}

/** Os dias da janela, de hoje em diante: [{dia, nome: "Hoje", "Amanhã" ou "Segunda, 28/12"}]. */
export function semana(hoje) {
  return Array.from({ length: CARDAPIO_DIAS }, (_, i) => {
    const d = mais(hoje, i);
    return { dia: ymdDe(d), nome: i === 0 ? "Hoje" : i === 1 ? "Amanhã" : `${SEMANA[d.getDay()]}, ${p2(d.getDate())}/${p2(d.getMonth() + 1)}` };
  });
}

const escolha = (v) => {
  if (!v || typeof v !== "object") return null;
  if (typeof v.page === "string" && /^[a-z0-9]{6,32}$/i.test(v.page)) return { page: v.page };
  const txt = typeof v.txt === "string" ? v.txt.replace(/\s+/g, " ").trim().slice(0, MAX_TXT) : "";
  return txt ? { txt } : null;
};

/** O menu de um arquivo (importado, de um backup): só os dias e as escolhas que valem; vazio, undefined. */
export function menuIn(v) {
  const out = {};
  for (const [dia, x] of Object.entries(v && typeof v === "object" && !Array.isArray(v) ? v : {}).slice(0, 100)) {
    const e = diaOk(dia) && escolha(x);
    if (e) out[dia] = e;
  }
  return Object.keys(out).length ? out : undefined;
}

/** O menu com a escolha de um dia (null: tira), sem os dias que já foram há tempo. */
export function mudaMenu(menu, dia, x, hoje) {
  const corte = ymdDe(mais(hoje, -GUARDA_DIAS));
  const out = Object.fromEntries(Object.entries(menu || {}).filter(([d]) => d >= corte && d !== dia));
  const e = escolha(x);
  if (e) out[dia] = e;
  return Object.keys(out).length ? out : undefined;
}

/** O nome da folha: a primeira linha, sem a caixa nem os links. */
export const nomeDaFolha = (page) => firstLine(linksToText((page && page.text) || "")).replace(/^(?:[☐☑]|\[[ xX]?\])\s*/, "").trim();

/** O que vai num dia: {nome, page?}; null sem escolha (ou com a folha apagada). */
export function noDia(data, bloco, dia) {
  const x = bloco && bloco.menu && bloco.menu[dia];
  if (!x) return null;
  if (x.txt) return { nome: x.txt };
  const page = data.pages.find((p) => p.id === x.page);
  const nome = page && nomeDaFolha(page);
  return nome ? { nome, page: page.id } : null;
}

/** Os blocos com o Cardápio da semana ligado (os arquivados não). */
export const comCardapio = (data) => data.blocks.filter((b) => b.cardapio === true && !b.archived);

/** O de hoje em cada bloco com cardápio: [{bloco, rotulo ("Hoje" ou, com mais de um bloco, o nome dele), nome, page?}]. */
export function deHoje(data, blocos, dia) {
  const tem = blocos.map((bloco) => ({ bloco, ...noDia(data, bloco, dia) })).filter((x) => x.nome);
  return tem.map((x) => ({ ...x, rotulo: tem.length > 1 ? x.bloco.name : "Hoje" }));
}

/**
 * O que comprar para os dias escolhidos, um de cada nome, somando as receitas: [{linha: "3 ovos (Lasanha) · 2 ovos (Bolo)", nome, on}].
 * A receita que se repete na semana conta uma vez.
 */
export function itensDaSemana(data, bloco, hoje) {
  const ids = [...new Set(semana(hoje).map(({ dia }) => (noDia(data, bloco, dia) || {}).page).filter(Boolean))];
  const out = new Map();
  for (const page of ids.map((id) => data.pages.find((p) => p.id === id))) {
    const receita = nomeDaFolha(page);
    for (const i of itensDaFolha(page.text)) {
      const k = dobra(i.nome);
      if (k === dobra(receita)) continue;
      const linha = ids.length > 1 ? `${i.linha} (${receita})` : i.linha;
      const tem = out.get(k);
      out.set(k, tem ? { ...tem, linha: `${tem.linha} · ${linha}`, on: tem.on || i.on } : { ...i, linha });
    }
  }
  return [...out.values()].slice(0, MAX_NA_LISTA);
}
