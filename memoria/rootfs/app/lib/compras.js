// 1.130.0 (a ideia ME-N01): a lista de compras do EconomIA (o app de compras da mesma família, 1.154.0 ou mais novo). Ele deixa em
// /share/economia/integracao.json o endereço, uma chave e de quais apps aceita pedidos (compras_de): só com o MemorIA ali (a chave
// Receitas do MemorIA, nas Opções de lá) o Pôr na lista de compras aparece. Só os nomes dos produtos vão; a folha fica aqui.
import fs from "node:fs";
import path from "node:path";

const coded = (code, message) => Object.assign(new Error(message), { code });
export const NAO_ACEITA = "O EconomIA não está aceitando os itens do MemorIA. Lá, ligue Mais › Configurações › Opções › Lista de compras › Receitas do MemorIA.";
const CALADO = "O EconomIA não respondeu. Espere um pouco e tente de novo.";
const nomesDe = (v) => [...new Set((Array.isArray(v) ? v : []).map((x) => String(x || "").replace(/\s+/g, " ").trim().slice(0, 120)).filter((x) => x.length > 1))].slice(0, 100);
const textos = (v) => (Array.isArray(v) ? v : []).filter((x) => typeof x === "string");

export class Compras {
  constructor({ shareDir, prazo = 8000 }) {
    this.file = path.join(shareDir, "economia", "integracao.json");
    this.prazo = prazo;
  }

  /** O endereço e a chave de lá; null sem o EconomIA ou quando ele não aceita pedidos daqui. */
  info() {
    try {
      const j = JSON.parse(fs.readFileSync(this.file, "utf8"));
      return j && j.chave && (j.url || j.ip_url) && String(j.compras || "").startsWith("/api/") && Array.isArray(j.compras_de) && j.compras_de.includes("MemorIA") ? j : null;
    } catch (err) {
      return null;
    }
  }

  async pedir(corpo) {
    const info = this.info();
    if (!info) throw coded("economia_off", NAO_ACEITA);
    for (const base of [info.url, info.ip_url].filter(Boolean)) {
      let res;
      try {
        res = await fetch(`${String(base).replace(/\/+$/, "")}${info.compras}`, {
          method: "POST",
          headers: { authorization: `Bearer ${info.chave}`, "x-app": "MemorIA", "content-type": "application/json" },
          body: JSON.stringify(corpo),
          signal: AbortSignal.timeout(this.prazo),
        });
      } catch (err) {
        continue; // o outro endereço
      }
      const out = await res.json().catch(() => null);
      if (res.ok && out && typeof out === "object") return out;
      if (res.status === 401 || res.status === 403) throw coded("economia_off", NAO_ACEITA);
      throw coded("economia_error", res.status === 400 && out && out.erro ? String(out.erro).slice(0, 300) : "O EconomIA não aceitou o pedido. Atualize o EconomIA.");
    }
    throw coded("economia_error", CALADO);
  }

  /** De cada nome: {itens: [{nome, item (o que é ele lá), na_lista, ultima (a última compra)}]}. */
  async saber(nomes) {
    const pedidos = nomesDe(nomes);
    if (!pedidos.length) return { itens: [] };
    const out = await this.pedir({ acao: "saber_varios", nomes: pedidos });
    return { itens: (Array.isArray(out.itens) ? out.itens : []).filter((x) => x && typeof x.nome === "string").map((x) => ({ nome: x.nome, item: typeof x.item === "string" ? x.item.slice(0, 120) : "", na_lista: x.na_lista === true, ultima: typeof x.ultima === "string" ? x.ultima : "" })) };
  }

  /** O Pôr na lista: {postos (os que entraram), novos (os que o Desfazer tira), lista (o nome da lista pronta, se há mais de uma)}. */
  async por(nomes) {
    const out = await this.pedir({ acao: "lista_varios", nomes: nomesDe(nomes) });
    return { postos: textos(out.postos), novos: textos(out.novos), lista: typeof out.lista === "string" ? out.lista.slice(0, 80) : "" };
  }

  async tirar(nomes) {
    return { tirados: textos((await this.pedir({ acao: "tirar_varios", nomes: nomesDe(nomes) })).tirados) };
  }
}
