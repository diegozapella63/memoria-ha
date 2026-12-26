// Publishes sensor.memoria_agora in Home Assistant: the notebook (and page)
// that is "on" right now, so dashboards and automations can use it.
// 1.109.0 (_revisao/sensores.md; o dono: «pode seguir em todas sim»): the name «MemorIA: agora» (SE-VA3); two more
// (SensoresMais): sensor.memoria_proximo, when the next block or sheet with a time opens (SE-ME1), and
// sensor.memoria_dias_sem_escrever, the days since the last sheet (SE-ME2); every 5 minutes, check() sees whether Home
// Assistant forgot them (a restart) and sends them all again (SE-VA2).
import { buildSchedule, currentAt, nextAfter, minutesOf, fmtMin, periodAt, periodTimes, PERIODS } from "./schedule.js";
import { linksToText } from "./links.js";
import { ultimoDiaEscrito, diaDe, diasEntre } from "./graficos.js";

const ENTITY = "sensor.memoria_agora";
const PROXIMO = "sensor.memoria_proximo";
const DIAS = "sensor.memoria_dias_sem_escrever";

/** The sheet of an entry of the schedule: its own, or the block's changed last. */
function folhaDe(store, data, main, block) {
  let page = main && main.page ? store.page(main.page) : null;
  if (!page && block) page = data.pages.filter((p) => p.block === block.id).sort((a, b) => b.updated - a.updated)[0] || null;
  return page;
}

export class Sensor {
  /** outros: the SensoresMais, sent and removed with this one (1.109.0). */
  constructor({ store, log, restUrl, token, enabled, outros = null }) {
    this.store = store;
    this.log = log;
    this.restUrl = restUrl;
    this.token = token;
    this.enabled = enabled;
    this.outros = outros;
    this.last = "";
    this.lastAt = 0;
    this.failures = 0;
  }

  state(now = new Date()) {
    const data = this.store.data;
    const entries = buildSchedule(data);
    const min = minutesOf(now);
    const cur = currentAt(entries, min);
    const nxt = nextAfter(entries, min);
    const period = periodAt(min, periodTimes(data));
    const block = cur ? this.store.block(cur.main.block) : null;
    let page = cur && cur.main.page ? this.store.page(cur.main.page) : null;
    if (!page && block) {
      const pages = data.pages.filter((p) => p.block === block.id).sort((a, b) => b.updated - a.updated);
      page = pages[0] || null;
    }
    const nextBlock = nxt ? this.store.block(nxt.main.block) : null;
    const text = page ? page.text : "";
    return {
      state: block ? block.name.slice(0, 250) : "Nenhum",
      attributes: {
        friendly_name: "MemorIA: agora",
        icon: "mdi:notebook-heart-outline",
        periodo: (PERIODS.find((p) => p.id === period) || {}).label,
        desde: cur ? fmtMin(cur.min) : null,
        bloco_id: block ? block.id : null,
        pagina_id: page ? page.id : null,
        titulo: linksToText(text).split("\n")[0].slice(0, 120),
        texto: text.slice(0, 4000),
        proximo: nextBlock ? `${fmtMin(nxt.min)} ${nextBlock.name}` : null,
      },
    };
  }

  async publish(force = false) {
    if (!this.enabled() || !this.token) return;
    if (this.outros) await this.outros.publish(force);
    const body = this.state();
    const key = JSON.stringify(body);
    // Re-send every 10 minutes even when nothing changed: states set through the
    // API disappear when Home Assistant restarts.
    if (!force && key === this.last && Date.now() - this.lastAt < 10 * 60 * 1000) return;
    try {
      const res = await fetch(`${this.restUrl}/states/${ENTITY}`, {
        method: "POST",
        headers: { authorization: `Bearer ${this.token}`, "content-type": "application/json" },
        body: key,
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      if (this.failures) this.log.info(`${ENTITY} publicado de novo`);
      this.failures = 0;
      this.last = key;
      this.lastAt = Date.now();
    } catch (err) {
      if (!this.failures++) this.log.warn(`Não consegui publicar ${ENTITY}: ${err.message}`);
    }
  }

  /** Criar sensores desligado: o sensor.memoria_agora sai do Home Assistant (ligado de novo, o próximo publish o traz). */
  async remove() {
    this.last = "";
    this.lastAt = 0;
    if (this.outros) await this.outros.remove();
    if (!this.token) return;
    try {
      await fetch(`${this.restUrl}/states/${ENTITY}`, { method: "DELETE", headers: { authorization: `Bearer ${this.token}` }, signal: AbortSignal.timeout(10000) });
    } catch (err) {
      /* sem conexão: ele sai no próximo reinício do Home Assistant */
    }
  }

  /**
   * 1.109.0 (SE-VA2, como o CorrerIA 1.138.0): o Home Assistant que reiniciou esquece os sensores. A cada 5 minutos, o
   * server.js pergunta pelo sensor.memoria_agora; sumido (404), todos vão de novo na hora. true: mandou de novo.
   */
  async check() {
    if (!this.enabled() || !this.token || !this.last) return false;
    try {
      const res = await fetch(`${this.restUrl}/states/${ENTITY}`, { headers: { authorization: `Bearer ${this.token}` }, signal: AbortSignal.timeout(10000) });
      if (res.status !== 404) return false;
    } catch (err) {
      return false; // fora do ar: a volta seguinte vê
    }
    await this.publish(true);
    return true;
  }

  start() {
    clearInterval(this.timer);
    // The first publish waits for Home Assistant's time zone (see server.js);
    // this timer keeps it fresh and covers a slow websocket.
    this.timer = setInterval(() => this.publish(), 30000);
  }

  changed() {
    clearTimeout(this.debounce);
    this.debounce = setTimeout(() => this.publish(), 2000);
  }
}

/**
 * 1.109.0: sensor.memoria_proximo (SE-ME1) e sensor.memoria_dias_sem_escrever (SE-ME2), com a mesma chave Criar sensores.
 * Cada um vai quando muda e de novo a cada 10 minutos, como o sensor.memoria_agora. hist: o histórico das edições
 * (historico.estado()), para o último dia escrito.
 */
export class SensoresMais {
  constructor({ store, log, restUrl, token, enabled, hist = () => null }) {
    Object.assign(this, { store, log, restUrl, token, enabled, hist });
    this.last = {};
    this.lastAt = {};
    this.failures = 0;
  }

  states(now = new Date()) {
    const data = this.store.data;
    const entries = buildSchedule(data);
    const min = minutesOf(now);
    // o próximo que abre; um horário só, que está aberto agora, abre de novo amanhã na mesma hora
    let nxt = nextAfter(entries, min);
    if (!nxt && entries.length) nxt = { min: entries[0].min, main: entries[0], tomorrow: true };
    const block = nxt ? this.store.block(nxt.main.block) : null;
    const page = folhaDe(this.store, data, nxt && nxt.main, block);
    let quando = null;
    if (nxt) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + (nxt.tomorrow || nxt.min <= min ? 1 : 0), Math.floor(nxt.min / 60), nxt.min % 60);
      quando = d.toISOString();
    }
    const ultima = ultimoDiaEscrito(data, this.hist());
    const dias = ultima ? Math.max(0, diasEntre(ultima, diaDe(now.getTime()))) : null;
    return {
      [PROXIMO]: {
        state: quando || "unknown",
        attributes: {
          friendly_name: "MemorIA: próximo",
          icon: "mdi:notebook-clock-outline",
          device_class: "timestamp",
          bloco: block ? block.name.slice(0, 250) : null,
          titulo: page ? linksToText(page.text).split("\n")[0].slice(0, 120) : null,
          periodo: nxt ? (PERIODS.find((p) => p.id === periodAt(nxt.min, periodTimes(data))) || {}).label || null : null,
        },
      },
      [DIAS]: {
        state: dias == null ? "unknown" : dias,
        attributes: { friendly_name: "MemorIA: dias sem escrever", icon: "mdi:pencil-off-outline", unit_of_measurement: "d", device_class: "duration", state_class: "measurement", ultima: ultima || null },
      },
    };
  }

  async publish(force = false) {
    if (!this.enabled() || !this.token) return;
    for (const [id, body] of Object.entries(this.states())) {
      const key = JSON.stringify(body);
      if (!force && key === this.last[id] && Date.now() - (this.lastAt[id] || 0) < 10 * 60 * 1000) continue;
      try {
        const res = await fetch(`${this.restUrl}/states/${id}`, {
          method: "POST",
          headers: { authorization: `Bearer ${this.token}`, "content-type": "application/json" },
          body: key,
          signal: AbortSignal.timeout(15000),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        this.failures = 0;
        this.last[id] = key;
        this.lastAt[id] = Date.now();
      } catch (err) {
        if (!this.failures++) this.log.warn(`Não consegui publicar ${id}: ${err.message}`);
      }
    }
  }

  async remove() {
    this.last = {};
    this.lastAt = {};
    if (!this.token) return;
    for (const id of [PROXIMO, DIAS]) {
      try {
        await fetch(`${this.restUrl}/states/${id}`, { method: "DELETE", headers: { authorization: `Bearer ${this.token}` }, signal: AbortSignal.timeout(10000) });
      } catch (err) {
        /* sem conexão: ele sai no próximo reinício do Home Assistant */
      }
    }
  }
}
