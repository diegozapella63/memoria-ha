// Cômodos e equipamentos do InventarIA (o app de inventário da mesma família), quando ele está instalado no mesmo Home
// Assistant (1.86.0; o mesmo do lib/inventario.js do ResolvIA, com o x-app MemorIA). O InventarIA deixa em
// /share/inventario/integracao.json o endereço dele na rede interna dos apps e uma chave; aqui só lemos esse arquivo e
// chamamos /api/integracao/comodos e /api/integracao/itens. A área Bens de lá fica de fora (bens(), desligado aqui).
import fs from "node:fs";
import path from "node:path";
import { CORES_PESSOAS as CORES } from "./cor-pessoas.js"; // the palette of 12 (the same in every app)

import { deNovo } from "./de-novo.js";

const coded = (code, message) => Object.assign(new Error(message), { code });
/** 1.129.8: o que a tela e a IA leem: o que o InventarIA disse ou, sem resposta dele, a frase da família (era «fetch failed»). */
const SEM_RESPOSTA = "O InventarIA não respondeu. Espere um pouco e tente de novo.";
const fraseDe = (err) => err.frase || SEM_RESPOSTA;
const EVERY_MS = 10 * 60 * 1000;

const ID = /^[A-Za-z0-9_-]{1,64}$/;

/** Map: id -> id de quem ficou no lugar, dos itens que o InventarIA juntou; quem ainda existe lá fica como está. */
function juntadosDe(itens) {
  const lista = (Array.isArray(itens) ? itens : []).filter((x) => x && typeof x.id === "string" && ID.test(x.id));
  const vivos = new Set(lista.map((x) => x.id));
  return new Map(lista.flatMap((x) => (Array.isArray(x.juntados) ? x.juntados : []).filter((id) => typeof id === "string" && ID.test(id) && !vivos.has(id)).map((id) => [id, x.id])));
}

export class Inventario {
  /** enabled(): Mais › Configurações › Integrações › InventarIA › cômodos on; items(): equipamentos on (both off by default). */
  constructor({ shareDir, log, enabled = () => false, items = () => false, bens = () => false, soBens = () => false, onChange = () => {} }) {
    this.file = path.join(shareDir, "inventario", "integracao.json");
    this.log = log;
    this.enabled = enabled;
    this.items = items;
    // 2.79.0, Usar bens: off, the area Bens (and its items) stays out of everything here; state.bens says the InventarIA has it
    this.bens = bens;
    // 2.102.0 (o dono: "se eu não quero usar equipamentos ele não deixa eu habilitar usar bens?"): Usar bens sem os equipamentos,
    // só os itens da área Bens
    this.soBens = soBens;
    this.onChange = onChange;
    this.state = { encontrado: false, comodos: [], itens: [], erro: null, versao: null, at: null };
    // 1.129.7: id de quem saiu -> id de quem ficou: os itens juntados lá (o Juntar do InventarIA 1.226.1)
    this.juntados = new Map();
    this.busy = null;
    this.timer = null;
    this.lastLog = "";
    this.deNovo = deNovo(() => this.refresh().catch(() => {}));
  }

  /** The connection file, or null when the InventarIA is not installed (or is older than 1.14.0). */
  info() {
    try {
      const j = JSON.parse(fs.readFileSync(this.file, "utf8"));
      return j && j.url && j.chave ? j : null;
    } catch (err) {
      return null;
    }
  }

  async request(route) {
    const info = this.info();
    if (!info) throw coded("no_inventario", "InventarIA não encontrado neste Home Assistant (precisa da versão 1.14.0 ou mais nova).");
    let last;
    for (const base of [info.url, info.ip_url].filter(Boolean)) {
      try {
        const res = await fetch(`${base}${route}`, { headers: { authorization: `Bearer ${info.chave}`, "x-app": "MemorIA" }, signal: AbortSignal.timeout(15000) });
        const out = await res.json().catch(() => ({}));
        if (!res.ok) throw Object.assign(new Error(out.error || `O InventarIA respondeu ${res.status}`), { code: "inventario_error", http: true, status: res.status, frase: out.error });
        return out;
      } catch (err) {
        last = err;
        if (err.http) break; // it answered: no point trying the other address
      }
    }
    throw last;
  }

  /** Reads the rooms again; tells the screens when something changed. */
  refresh() {
    if (this.busy) return this.busy;
    this.busy = (async () => {
      const before = JSON.stringify(this.state);
      let semResposta = false;
      if (!this.enabled() && !this.items()) {
        this.state = { encontrado: !!this.info(), comodos: [], itens: [], erro: null, versao: null, at: null };
      } else if (!this.info()) {
        this.state = { encontrado: false, comodos: [], itens: [], erro: null, versao: null, at: null };
      } else {
        try {
          // the rooms always come (the equipment is grouped by them)
          const out = await this.request("/api/integracao/comodos");
          const comodos = (Array.isArray(out.comodos) ? out.comodos : [])
            .filter((c) => c && typeof c.id === "string" && /^[A-Za-z0-9_-]{1,64}$/.test(c.id))
            .slice(0, 80)
            // tipo "bens": the area Bens of the InventarIA (house, car: outside the house), always the last one; cor (1.113.0):
            // the color of the room there (an id of the palette of 12), for its buttons here
            .map((c) => ({ id: c.id, nome: String(c.nome || c.id).slice(0, 60), itens: Number(c.itens) || 0, ...(c.tipo === "bens" ? { tipo: "bens" } : {}), ...(CORES.includes(c.cor) ? { cor: c.cor } : {}) }));
          let itens = [];
          let erro = null;
          if (this.items()) {
            try {
              const got = await this.request("/api/integracao/itens");
              this.juntados = juntadosDe(got.itens);
              itens = (Array.isArray(got.itens) ? got.itens : [])
                .filter((i) => i && typeof i.id === "string" && /^[A-Za-z0-9_-]{1,64}$/.test(i.id) && i.nome)
                .slice(0, 2000)
                .map((i) => ({ id: i.id, nome: String(i.nome).slice(0, 120), comodo: typeof i.comodo === "string" ? i.comodo : "", zona: String(i.zona || "").slice(0, 60) }));
            } catch (err) {
              // an InventarIA 1.14.0 has the rooms but not the items
              erro = err.status === 404 ? "Para os equipamentos, atualize o InventarIA (1.15.0 ou mais nova)." : fraseDe(err);
              itens = this.state.itens || [];
              semResposta = !err.http;
            }
          }
          const area = comodos.find((c) => c.tipo === "bens");
          const semBens = area && !this.bens();
          if (this.soBens()) itens = area ? itens.filter((i) => i.comodo === area.id) : [];
          this.state = {
            encontrado: true,
            comodos: semBens ? comodos.filter((c) => c !== area) : comodos,
            itens: semBens ? itens.filter((i) => i.comodo !== area.id) : itens,
            erro,
            versao: out.versao || null,
            at: new Date().toISOString(),
            ...(area ? { bens: true } : {}),
          };
          this.lastLog = "";
        } catch (err) {
          // keep the rooms read before: a restart of the InventarIA should not empty the blocks
          this.state = { ...this.state, encontrado: true, erro: fraseDe(err) };
          semResposta = !err.http;
          if (this.lastLog !== err.message) this.log.warn(`InventarIA: ${err.message}`);
          this.lastLog = err.message;
        }
      }
      // 1.116.1: os apps ligam juntos (uma queda de luz): sem resposta, pergunta de novo logo, e não só na próxima leitura
      this.deNovo(semResposta);
      if (JSON.stringify(this.state) !== before) this.onChange();
      return this.state;
    })().finally(() => {
      this.busy = null;
    });
    return this.busy;
  }

  start() {
    this.refresh().catch(() => {});
    clearInterval(this.timer);
    this.timer = setInterval(() => this.refresh().catch(() => {}), EVERY_MS);
  }

  /** "Geladeira (Cozinha)": an item with its room, for the AI and the pickers. */
  itemLabel(i) {
    const room = this.nameOf(i.comodo);
    return room ? `${i.nome} (${room})` : i.nome;
  }

  /** The name of a room id (or null). */
  nameOf(id) {
    const c = this.state.comodos.find((x) => x.id === id);
    return c ? c.nome : null;
  }
}
