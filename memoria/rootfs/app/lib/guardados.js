// 1.128.0: o que volta sozinho, sem trocar a casa inteira por uma versão de antes.
// - apagados.json: as folhas e os blocos apagados (Mais › Configurações › Dados › Apagados), com os horários e o que estava
//   marcado no Agora. Ficam 30 dias.
// - folhas_antes.json: os últimos 5 textos de cada folha (o ⋯ dela › Opções › Versões desta folha).
// Os dois em /data, com permissão 600, gravados de uma vez (tmp + rename) junto com o memoria.json (store.js flush). Não vão
// no Exportar nem no Backup na pasta share. Um erro ao ler ou gravar só vai para o log: nunca segura nem derruba um pedido.
import fs from "node:fs";
import path from "node:path";
import { linksToText } from "./links.js";
import { firstLine } from "./writing.js";

export const APAGADOS = "apagados.json";
export const FOLHAS = "folhas_antes.json";
export const GUARDA = 30 * 86400000; // os apagados
export const PARADA = 3600000; // uma folha parada há uma hora: o texto dela vira uma versão quando ela muda
export const MAX_ITENS = 300;
export const MAX_VERSOES = 5;
export const MAX_LETRAS = 5e6; // em cada arquivo: o que passa disso sai, do mais velho para o mais novo

const numero = (n) => Number.isFinite(n) && n > 0;
const folhaOk = (p) => !!p && typeof p.id === "string" && typeof p.text === "string";
const itemOk = (x) =>
  !!x && numero(x.em) && !!x.bloco && typeof x.bloco.id === "string" && Array.isArray(x.folhas) && x.folhas.every(folhaOk) && (x.tipo === "bloco" || (x.tipo === "folha" && x.folhas.length === 1));
const idDe = (x) => (x.tipo === "bloco" ? x.bloco.id : x.folhas[0].id);
const letras = (folhas) => folhas.reduce((n, p) => n + p.text.length, 0);

function ler(arq, log) {
  try {
    return JSON.parse(fs.readFileSync(arq, "utf8")) || {};
  } catch (err) {
    if (err.code !== "ENOENT") log.warn(`Não consegui ler ${arq}: ${err.message}. A lista recomeça.`);
    return {};
  }
}

export class Guardados {
  /** dir: a pasta /data; agora: o relógio (os testes trocam). */
  constructor(dir, log, { agora = () => Date.now() } = {}) {
    this.dir = dir;
    this.log = log;
    this.agora = agora;
    this.sujos = new Set();
    const { itens } = ler(path.join(dir, APAGADOS), log);
    const { folhas } = ler(path.join(dir, FOLHAS), log);
    this.itens = (Array.isArray(itens) ? itens : []).filter(itemOk);
    this.folhas = new Map(); // o id da folha -> [{em, text}], da mais nova para a mais velha
    for (const [id, l] of Object.entries(folhas && typeof folhas === "object" ? folhas : {})) {
      const boas = (Array.isArray(l) ? l : []).filter((v) => v && numero(v.em) && typeof v.text === "string");
      if (boas.length) this.folhas.set(id, boas.slice(0, MAX_VERSOES));
    }
  }

  // ------------------------------------------------------------ Apagados

  /** Uma folha ou um bloco (com as folhas dele) que saiu da casa. Uma folha em branco e sem horário não entra. */
  apagou(tipo, bloco, folhas, marcas = {}) {
    if (!bloco || (tipo === "folha" && !folhas[0].text.trim() && !(folhas[0].times || []).length)) return;
    const item = { tipo, em: this.agora(), bloco: { ...bloco }, folhas, marcas };
    let soma = 0;
    this.itens = [item, ...this.itens.filter((x) => idDe(x) !== idDe(item))]
      .slice(0, MAX_ITENS)
      .filter((x) => x === item || (soma += letras(x.folhas)) + letras(folhas) <= MAX_LETRAS);
    this.sujos.add(APAGADOS);
  }

  /** Os que a casa (data) não tem e que ainda não fizeram 30 dias, do mais novo para o mais velho. */
  fora(data) {
    const blocos = new Set(data.blocks.map((b) => b.id));
    const folhas = new Set(data.pages.map((p) => p.id));
    const limite = this.agora() - GUARDA;
    return this.itens.filter((x) => x.em > limite && !(x.tipo === "bloco" ? blocos : folhas).has(idDe(x)));
  }

  /** O apagado com esse id (o da folha ou o do bloco). */
  acha(id, data) {
    return this.fora(data).find((x) => idDe(x) === id);
  }

  /** Para a janela Apagados, sem os textos: [{id, tipo, nome, bloco, folhas, em}]. */
  lista(data) {
    return this.fora(data).map((x) => ({
      id: idDe(x),
      tipo: x.tipo,
      nome: x.tipo === "bloco" ? x.bloco.name : firstLine(linksToText(x.folhas[0].text)).slice(0, 120) || "Folha em branco",
      bloco: x.bloco.name,
      folhas: x.folhas.length,
      em: x.em,
    }));
  }

  // ------------------------------------------------------------ Versões desta folha

  /** O texto da folha vai mudar: o de agora vira uma versão, se ela ficou parada uma hora (`sempre`: também sem isso). */
  vaiMudar(page, sempre = false) {
    if (!page.text.trim() || (!sempre && this.agora() - page.updated < PARADA)) return;
    const antes = this.folhas.get(page.id) || [];
    this.folhas.set(page.id, [{ em: page.updated, text: page.text }, ...antes.filter((v) => v.em !== page.updated && v.text !== page.text)].slice(0, MAX_VERSOES));
    this._cabe();
    this.sujos.add(FOLHAS);
  }

  /** As versões da folha, da mais nova para a mais velha, sem a igual ao texto de agora: [{em, text}]. */
  versoes(page) {
    return (this.folhas.get(page.id) || []).filter((v) => v.text !== page.text);
  }

  _cabe() {
    const todas = [...this.folhas].flatMap(([id, l]) => l.map((v) => ({ id, v })));
    let soma = letras(todas.map((x) => x.v));
    if (soma <= MAX_LETRAS) return;
    for (const { id, v } of todas.sort((a, b) => a.v.em - b.v.em)) {
      if (soma <= MAX_LETRAS) return;
      soma -= v.text.length;
      const ficam = this.folhas.get(id).filter((x) => x !== v);
      if (ficam.length) this.folhas.set(id, ficam);
      else this.folhas.delete(id);
    }
  }

  // ------------------------------------------------------------ o arquivo

  /** Sai o que voltou para a casa, o que fez 30 dias e as versões, também de 30 dias, das folhas que não existem mais. */
  limpa(data) {
    const ficam = this.fora(data);
    if (ficam.length !== this.itens.length) {
      this.itens = ficam;
      this.sujos.add(APAGADOS);
    }
    const ids = new Set([...data.pages, ...this.itens.flatMap((x) => x.folhas)].map((p) => p.id));
    const limite = this.agora() - GUARDA;
    for (const [id, l] of this.folhas) {
      if (ids.has(id) || l[0].em > limite) continue;
      this.folhas.delete(id);
      this.sujos.add(FOLHAS);
    }
  }

  /** Começar do zero. */
  zerar() {
    if (this.itens.length) this.sujos.add(APAGADOS);
    if (this.folhas.size) this.sujos.add(FOLHAS);
    this.itens = [];
    this.folhas.clear();
  }

  gravar() {
    for (const arq of [...this.sujos]) {
      const alvo = path.join(this.dir, arq);
      const tmp = `${alvo}.tmp`;
      try {
        fs.writeFileSync(tmp, JSON.stringify(arq === APAGADOS ? { versao: 1, itens: this.itens } : { versao: 1, folhas: Object.fromEntries(this.folhas) }), { mode: 0o600 });
        fs.renameSync(tmp, alvo);
        this.sujos.delete(arq);
      } catch (err) {
        this.log.warn(`Não consegui gravar ${alvo}: ${err.message}`);
      }
    }
  }
}
