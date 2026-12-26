// 1.130.0 (a ideia ME-N01): os ingredientes de uma folha, para a lista de compras do EconomIA. Sem IA: as linhas com caixa de marcar;
// sem nenhuma, as que vêm embaixo de «Ingredientes», as com um traço ou uma bolinha na frente ou as que começam pela quantidade.
// Usado no servidor (a ferramenta) e na tela (a janela).
import { linksToText, semFotos } from "./links.js";
import { stripFormat } from "./format.js";
import { checkOf } from "./writing.js";

export const MAX_ITENS = 60;
/** Comprado há até tantos dias, o item vem desmarcado. */
export const DIAS_COMPRADO = 7;

const limpa = (s) => linksToText(stripFormat(String(s || ""))).replace(/\s+/g, " ").trim();
export const dobra = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();

const FRACAO = "½¼¾⅓⅔⅛⅜⅝⅞";
const NUM = `(?:\\d+(?:[.,/]\\d+)?(?:\\s*[${FRACAO}])?|[${FRACAO}]|uma?s?|dois|duas|tr[eê]s|quatro|cinco|seis|meia|meio|alguns|algumas)`;
const QUANTO = `(?:(?:cerca de|aproximadamente|mais ou menos)\\s+)?${NUM}(?:\\s*(?:e|a|ou|-|–)\\s*(?:${NUM}))?(?:\\s*x(?=\\s))?`;
// colher (de sopa), xícara (chá)…: a medida, com o que vem nos parênteses
const MEDIDA =
  "(?:(?:colher(?:es|inhas?)?|colheradas?|x[íi]caras?|copos?)(?:\\s+(?:de\\s+)?(?:sopa|ch[áa]|caf[ée]|sobremesa|americanos?|requeij[ãa]o))?|pitadas?|punhados?|fios?|dentes?|ramos?|raminhos?|galhos?|folhas?|fatias?|peda[çc]os?|cubos?|" +
  "tabletes?|barras?|latas?|caixas?|caixinhas?|pacotes?|pacotinhos?|sach[êe]s?|envelopes?|potes?|vidros?|garrafas?|ma[çc]os?|cabe[çc]as?|bandejas?|sacos?|saquinhos?|unidades?|und?|" +
  "d[úu]zias?|quilos?|kg|kgs|gramas?|grs?|g|mg|ml|litros?|lts?|l)";
const COMECO = new RegExp(`^(?:${QUANTO}(?:\\s*${MEDIDA}(?![\\p{L}\\d])\\.?\\s*|(?![\\p{L}\\d])\\s*)|${MEDIDA}\\s+(?=d[eoa]s?\\s))(?:\\(([^)]*)\\)\\s*)?(?:(?:bem\\s+)?(?:cheias?|rasas?|grandes?|m[ée]di[ao]s?|pequen[ao]s?)\\s+)?(?:d[eoa]s?\\s+)?`, "iu");
const COM_QUANTIDADE = new RegExp(`^(?:\\d|[${FRACAO}]|${QUANTO}\\s+${MEDIDA}(?![\\p{L}\\d]))`, "iu");
const COM_MEDIDA = new RegExp(`^${QUANTO}\\s*${MEDIDA}(?![\\p{L}\\d])`, "iu");
const PASSO = /^\d+\s*[.)ºª°-]\s*\p{L}/u; // «1. Misture», «2) Leve ao forno»
// o jeito de usar, no fim: não é o que se compra
const JEITO =
  /(?:^|[\s,;(–-]+)(?:a gosto|[àa] vontade|q\.?\s?b\.?|opcional|(?:bem |rec[ée]m[- ]?|finamente )?(?:picad|cortad|fatiad|descascad|derretid|peneirad|batid|cozid|espremid|amassad|lavad|escorrid|higienizad|triturad|gelad|morn|fervent|quente|cru[as]?\b)[\p{L}]*|em (?:cubos|cubinhos|rodelas|tiras|peda[çc]os|fatias|temperatura ambiente|ponto de).*|para (?:untar|fritar|polvilhar|decorar|servir|pincelar|enfeitar|refogar|temperar|finalizar|a |o |as |os ).*)(?=$|[\s,;.)])[\s\S]*$/iu;
const AGUA = /^agua(?:$| )/;

/** O nome do que se compra: «2 xícaras (chá) de leite morno» → «Leite». Sem sobrar nada, a linha como está. */
export function nomeDaCompra(linha) {
  const inteira = limpa(linha).replace(/^[-–—•*·▪◦]\s+/, "").replace(/[.;:,]+$/, "");
  let s = inteira.replace(COMECO, "");
  s = s.replace(/\s*\([^)]*\)/g, " ").replace(JEITO, "");
  s = s.split(/\s*[,;]\s+/)[0].replace(/\s+(?:de|do|da|e|com|para)$/i, "").replace(/\s+/g, " ").replace(/^[\s,;.:–-]+|[\s,;.:–-]+$/g, "");
  if (dobra(s).length < 2) s = inteira;
  s = s.slice(0, 120).trim();
  return s && s[0].toUpperCase() + s.slice(1);
}

/** As linhas da folha que são os itens: [{linha, feita}]. */
function linhasDe(texto) {
  const linhas = semFotos(texto).split("\n");
  const caixas = linhas.map((l) => [l, checkOf(l)]).filter(([, c]) => c).map(([l, c]) => ({ linha: limpa(l.slice(c.len)), feita: c.done }));
  if (caixas.length) return caixas;
  const limpas = linhas.map(limpa);
  const de = limpas.findIndex((l) => /^ingredientes\b/.test(dobra(l)) && l.length < 60);
  if (de >= 0) {
    const out = [];
    for (const l of limpas.slice(de + 1)) {
      if (!l) {
        if (out.length) break;
        continue;
      }
      if (/^(?:modo|preparo|como (?:fazer|preparar)|instruc|passo|rendimento|rende|tempo)\b/.test(dobra(l)) || PASSO.test(l)) break;
      if (!/:$/.test(l)) out.push(l); // «Para a massa:» é um título
    }
    return out.map((linha) => ({ linha, feita: false }));
  }
  const tracos = limpas.filter((l) => /^[-–—•*·▪◦]\s+\S/.test(l));
  if (tracos.length) return tracos.map((linha) => ({ linha, feita: false }));
  const contadas = limpas.filter((l) => l.length <= 80 && COM_QUANTIDADE.test(l) && !PASSO.test(l));
  return contadas.length > 1 && contadas.some((l) => COM_MEDIDA.test(l)) ? contadas.map((linha) => ({ linha, feita: false })) : [];
}

/**
 * Os itens da folha, um de cada nome: [{linha (como está na folha), nome (o que se compra), on}]. A linha já marcada e a água vêm
 * desmarcadas.
 */
export function itensDaFolha(texto) {
  const vistos = new Set();
  const out = [];
  for (const { linha, feita } of linhasDe(texto)) {
    const nome = nomeDaCompra(linha);
    const k = dobra(nome);
    if (k.length < 2 || vistos.has(k)) continue;
    vistos.add(k);
    out.push({ linha: linha.replace(/^[-–—•*·▪◦]\s+/, ""), nome, on: !feita && !AGUA.test(k) });
    if (out.length >= MAX_ITENS) break;
  }
  return out;
}

const HOJE = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
/** Há quantos dias foi o dia `ymd` (0: hoje); null sem um dia, ou num dia que não chegou. */
export function haDias(ymd, hoje = new Date()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(ymd || ""))) return null;
  const n = Math.round((Date.parse(`${HOJE(hoje)}T12:00:00Z`) - Date.parse(`${ymd}T12:00:00Z`)) / 86400000);
  return n >= 0 ? n : null;
}

/**
 * Os itens com o que o EconomIA sabe de cada um ([{nome, item, na_lista, ultima}]): `diz` é o que a tela escreve embaixo do nome, e o
 * que já está na lista ou foi comprado há poucos dias vem desmarcado.
 */
export function comOQueTem(itens, sabe, hoje = new Date()) {
  const de = new Map((Array.isArray(sabe) ? sabe : []).filter((x) => x && typeof x.nome === "string").map((x) => [dobra(x.nome), x]));
  return itens.map((i) => {
    const x = de.get(dobra(i.nome));
    if (!x) return i;
    const outro = x.item && dobra(x.item) !== dobra(i.nome) ? `: ${x.item}` : "";
    if (x.na_lista === true) return { ...i, on: false, diz: `já está na lista${outro}` };
    const n = haDias(x.ultima, hoje);
    if (n === null || n > DIAS_COMPRADO) return i;
    return { ...i, on: false, diz: `comprado ${n === 0 ? "hoje" : n === 1 ? "ontem" : `há ${n} dias`}${outro}` };
  });
}
