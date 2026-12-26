// Connection to the MemorIA app server (/ws) plus helpers to talk to the
// Home Assistant frontend around us (theme, user, haptics, navigation).

import { SEM_CONEXAO } from "./util.js";

const falha = (texto, code) => Object.assign(new Error(texto), { code });

/** Uma resposta por HTTP sem a frase do servidor: quem respondeu está no caminho. 1.121.0, como no ResolvIA: a sessão que acabou
 *  (401, 403 ou a página de entrar no lugar dos dados), o arquivo que não passa (413) ou o app parado. */
export function semFrase(res) {
  if (res.ok || [401, 403].includes(res.status)) return falha("A sessão do Home Assistant expirou. Recarregue a página.", "sessao");
  if (res.status === 413) return falha("O arquivo é grande demais. Escolha um menor.", "too_big");
  return falha("O MemorIA não respondeu. Espere um pouco e tente de novo.", "app_fora");
}

/**
 * 1.119.0: um pedido por HTTP (o que leva um arquivo ou a voz). O que deu errado: o que o servidor disse ou, sem ele, a frase da
 * família (sem a rede, a sessão que expirou no Home Assistant, o app fora do ar).
 */
async function pedir(caminho, opts) {
  let res;
  try {
    res = await fetch(new URL(caminho, location.href), { method: "POST", ...opts });
  } catch (e) {
    throw falha(SEM_CONEXAO, "disconnected");
  }
  const body = await res.json().catch(() => null);
  if (res.ok && body) return body;
  throw body && body.error ? falha(body.error, body.code) : semFrase(res);
}

/** Home Assistant away from the app for this long, the screen says so (a short drop is not noticed). */
const HA_FORA_MS = 3000;
/** 1.120.0: sem a conexão, um pedido espera a volta por este tempo; depois a tela ouve que não foi (esperava até 15 s). */
const FILA_MS = 5000;
/** Com alguém esperando, a conexão é tentada de novo em até 1 s (e não nos 15 s de quem ficou fora). */
const VOLTA_MS = 1000;

class AppConnection {
  constructor(url, onStatus, onHa, onDados) {
    this.url = url;
    this.onStatus = onStatus;
    this.onHa = onHa;
    this.onDados = onDados; // the data that did not open or is not being saved (dados-aviso.js)
    this.haUp = true; // the app has Home Assistant (the server says when it goes away and comes back)
    this.nextId = 1;
    this.pending = new Map();
    this.subs = new Set();
    this.byId = new Map();
    this.queue = [];
    this.open = false;
    this.everOpened = false;
    this.backoff = 1000;
    this.reconnectHandlers = [];
    this._connect();
  }

  _connect() {
    this._volta = null;
    const ws = new WebSocket(this.url);
    this.ws = ws;
    ws.onopen = () => {
      this.open = true;
      this.backoff = 1000;
      const again = this.everOpened;
      this.everOpened = true;
      for (const sub of this.subs) this._startSub(sub);
      for (const q of this.queue.splice(0)) {
        ws.send(q.text);
        clearTimeout((this.pending.get(q.id) || {}).t); // foi: agora espera a resposta
      }
      // the server says right away when Home Assistant is still away: a second without that, it is back
      if (!this.haUp) this._haT = setTimeout(() => this._ha(true), 1000);
      if (this.onDados) this.onDados(null); // the server says it again, if there still is something to say
      if (this.onStatus) this.onStatus(true);
      if (again) for (const f of this.reconnectHandlers) f();
    };
    ws.onmessage = (ev) => {
      let msg;
      try {
        msg = JSON.parse(ev.data);
      } catch (e) {
        return;
      }
      if (msg.type === "result") {
        const p = this.pending.get(msg.id);
        if (!p) return;
        this.pending.delete(msg.id);
        if (msg.success) p.resolve(msg.result);
        else {
          const err = new Error((msg.error && msg.error.message) || "Falhou");
          err.code = msg.error && msg.error.code;
          if (msg.error && msg.error.page) err.page = msg.error.page;
          p.reject(err);
        }
      } else if (msg.type === "event") {
        const sub = this.byId.get(msg.id);
        if (sub) sub.cb(msg.event);
      } else if (msg.type === "ha") this._ha(msg.up !== false);
      else if (msg.type === "dados" && this.onDados) this.onDados({ voltou: msg.voltou, nao_abriu: msg.nao_abriu, falha: msg.falha });
    };
    ws.onclose = () => {
      const was = this.open;
      this.open = false;
      clearTimeout(this._haT);
      this.byId.clear();
      // o que esperava na fila e a tela já ouviu como falha («Sem conexão») nunca vai depois, quando a conexão volta
      // (o Apagar bloco, o Restaurar ou o Começar do zero minutos depois; tentar de novo criava em dobro)
      this.queue = this.queue.filter((q) => !this.pending.has(q.id));
      for (const [, p] of this.pending) {
        clearTimeout(p.t);
        p.reject(falha(SEM_CONEXAO, "disconnected"));
      }
      this.pending.clear();
      if (was && this.onStatus) this.onStatus(false);
      this._espera(this.backoff);
      this.backoff = Math.min(this.backoff * 2, 15000);
    };
  }

  /** A próxima tentativa de conexão, daqui a ms. */
  _espera(ms) {
    clearTimeout(this._volta);
    this._voltaMs = ms;
    this._volta = setTimeout(() => this._connect(), ms);
  }

  onReconnect(fn) {
    this.reconnectHandlers.push(fn);
  }

  /** {type: "ha", up}: back is told at once; away, only when it lasts. */
  _ha(up) {
    clearTimeout(this._haT);
    if (up === this.haUp) return;
    const dizer = () => {
      this.haUp = up;
      if (this.onHa) this.onHa(up);
    };
    if (up) dizer();
    else this._haT = setTimeout(dizer, HA_FORA_MS);
  }

  _send(obj) {
    const text = JSON.stringify(obj);
    if (this.open) this.ws.send(text);
    else {
      this.queue.push({ id: obj.id, type: obj.type, text });
      if (this._volta && this._voltaMs > VOLTA_MS) this._espera(VOLTA_MS);
    }
  }

  sendMessagePromise(msg) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      const p = { resolve, reject, t: null };
      this.pending.set(id, p);
      this._send({ ...msg, id });
      // (antes da primeira conexão, o bootstrap espera: a tela diz que está abrindo)
      if (!this.open && this.everOpened) p.t = setTimeout(() => this._desiste(id), FILA_MS);
    });
  }

  /** A tela ouve que não foi: o pedido sai também da fila (nunca vai depois). */
  _desiste(id, code = "disconnected") {
    const p = this.pending.get(id);
    clearTimeout(p.t);
    this.pending.delete(id);
    this.queue = this.queue.filter((q) => q.id !== id);
    p.reject(falha(SEM_CONEXAO, code));
  }

  /** 1.121.0: a pessoa fechou a janela sem salvar: o que ela tinha mandado e ainda espera a conexão não vai depois. */
  larga(tipos) {
    for (const q of this.queue) if (tipos.includes(q.type)) this._desiste(q.id, "largado");
  }

  subscribeMessage(cb, msg) {
    const sub = { cb, msg, id: null, first: null };
    this.subs.add(sub);
    const ready = new Promise((resolve, reject) => {
      sub.first = { resolve, reject };
    });
    if (this.open) this._startSub(sub);
    return ready.then(() => async () => {
      this.subs.delete(sub);
      if (sub.id != null) {
        this.byId.delete(sub.id);
        if (this.open) this.sendMessagePromise({ type: "unsubscribe_events", subscription: sub.id }).catch(() => {});
      }
    });
  }

  _startSub(sub) {
    const id = this.nextId++;
    sub.id = id;
    this.byId.set(id, sub);
    this.pending.set(id, {
      resolve: () => {
        if (sub.first) sub.first.resolve();
        sub.first = null;
      },
      reject: (err) => {
        if (err.code === "disconnected") return; // retried after reconnect
        this.byId.delete(id);
        this.subs.delete(sub);
        if (sub.first) sub.first.reject(err);
        sub.first = null;
      },
    });
    this.ws.send(JSON.stringify({ ...sub.msg, id }));
  }
}

/** The Home Assistant frontend around us (same origin under ingress), if reachable: the page around the app or, in a window of
 *  another app of the family (the CorrerIA), the top one. */
function parentHass() {
  for (const w of [window.parent, window.top]) {
    try {
      if (!w || w === window) continue;
      const el = w.document.querySelector("home-assistant");
      if (el && el.hass) return el.hass;
    } catch (e) {
      /* another origin */
    }
  }
  return null;
}

/** 1.120.0: quem usa administra o Home Assistant (importa, restaura e apaga tudo)? Sem saber quem é, sim: o servidor decide. */
function administra() {
  const p = parentHass();
  return !(p && p.user && p.user.is_admin === false);
}

const mql = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

/** Sistema: the light/dark mode of Home Assistant; outside it, the viewer's choice (the preview), else the system. */
function detectDark() {
  const p = parentHass();
  if (p && p.themes && typeof p.themes.darkMode === "boolean") return p.themes.darkMode;
  const host = document.documentElement.getAttribute("data-theme");
  if (host === "dark" || host === "light") return host === "dark";
  return !!(mql && mql.matches);
}

/** The window with the Home Assistant around us: the page around the app or, in a window of the CorrerIA, the top one (1.121.0);
 *  without any, the page around. */
function haWindow() {
  for (const w of [window.parent, window.top]) {
    try {
      if (w && w !== window && w.document.querySelector("home-assistant")) return w;
    } catch (e) {
      /* another origin */
    }
  }
  return window.parent;
}

export function appEnv() {
  const embedded = window.parent !== window;
  return {
    topbar: !embedded,
    haptic(type) {
      try {
        const p = haWindow();
        if (p !== window) p.dispatchEvent(new p.CustomEvent("haptic", { detail: type }));
      } catch (e) {
        /* not same origin */
      }
    },
    openInHA(path) {
      try {
        const p = haWindow();
        if (p !== window && p.document) {
          p.history.pushState(null, "", path);
          p.dispatchEvent(new p.CustomEvent("location-changed", { detail: { replace: false } }));
          return;
        }
      } catch (e) {
        /* fall through */
      }
      window.open(path, "_top");
    },
  };
}

export { parentHass, administra, detectDark };

/** Live API used by the notebook screens. */
export class Api {
  constructor() {
    const url = new URL("ws", location.href);
    url.protocol = location.protocol === "https:" ? "wss:" : "ws:";
    this.statusHandlers = [];
    this.haHandlers = [];
    this.dadosHandlers = [];
    this.conn = new AppConnection(url.href, (up) => this.statusHandlers.forEach((f) => f(up)), (up) => this.haHandlers.forEach((f) => f(up)), (d) => this.dadosHandlers.forEach((f) => f(d)));
  }

  onStatus(fn) {
    this.statusHandlers.push(fn);
  }

  /** The app without Home Assistant (false, after 3 s) and with it again (true). */
  onHa(fn) {
    this.haHandlers.push(fn);
  }

  /** What happened to the data file ({voltou, nao_abriu, falha}); null: nothing to say (dados-aviso.js). */
  onDados(fn) {
    this.dadosHandlers.push(fn);
  }

  /** The card «Os dados não abriram», read: it goes away for the whole house. */
  dadosEntendi() {
    return this.call("memoria/dados/entendi");
  }

  onReconnect(fn) {
    this.conn.onReconnect(fn);
  }

  call(type, payload = {}) {
    return this.conn.sendMessagePromise({ type, ...payload });
  }

  /** O Salvar do bloco ou da categoria, da janela que fechou sem ele ter ido. */
  largaSalvar() {
    this.conn.larga(["memoria/block/save", "memoria/category/save"]);
  }

  /** Memória da IA (uma só, de todos os apps): get, add {texto}, del {frase} -> {lista, max}. */
  memoriaIa(acao, payload = {}) {
    return this.call(`memoria/memoria_ia/${acao}`, payload);
  }

  bootstrap() {
    return this.call("memoria/bootstrap");
  }

  novidades() {
    return this.call("memoria/novidades");
  }

  subscribe(cb) {
    return this.conn.subscribeMessage(cb, { type: "memoria/subscribe" });
  }

  savePage(page) {
    return this.call("memoria/page/save", { page });
  }

  /** Marcar uma caixa da folha: só a linha `n`, que na tela diz `text` (sem a caixa) -> a folha como ficou no servidor. */
  checkLine(id, n, text, done) {
    return this.call("memoria/page/check", { page_id: id, n, text, done });
  }

  deletePage(id) {
    // "id" is taken by the message id, so the page goes as page_id.
    return this.call("memoria/page/delete", { page_id: id });
  }

  saveBlock(block) {
    return this.call("memoria/block/save", { block });
  }

  /**
   * Marcar no Agora: uma linha (marked: marcar ou desmarcar) para um horário da folha ("AAAA-MM-DDTHH:MM"), sobre as
   * marcas do servidor -> as marcas da folha. Antes ia o conjunto inteiro, e uma marca posta no meio se perdia.
   */
  markLine(id, at, line, marked) {
    return this.call("memoria/marks/save", { page_id: id, at, line, marked });
  }

  deleteBlock(id) {
    return this.call("memoria/block/delete", { block_id: id });
  }

  /** O Desfazer do Apagar bloco -> {block, pages, marks}. */
  restoreBlock(id) {
    return this.call("memoria/block/restore", { block_id: id });
  }

  /** 1.128.0, Dados › Apagados: [{id, tipo, nome, bloco, folhas, em}], e o Trazer de volta de um deles -> {block, pages, marks}. */
  apagados() {
    return this.call("memoria/apagados/list");
  }
  voltaApagado(id) {
    return this.call("memoria/apagados/voltar", { item_id: id });
  }

  /** 1.128.0, o ⋯ da folha › Versões desta folha: [{em, text}], e voltar a uma delas -> a folha. */
  versoesDaFolha(id) {
    return this.call("memoria/page/versoes", { page_id: id });
  }
  voltarFolha(id, em) {
    return this.call("memoria/page/voltar", { page_id: id, em });
  }

  /** 1.86.0, Integrações › InventarIA: os cômodos e os equipamentos lidos (fresh: lê de novo agora). */
  rooms(fresh = false) {
    return this.call(fresh ? "memoria/rooms/refresh" : "memoria/rooms/get");
  }

  /** De quem é: the people of the house (names) and the person of this login. */
  people() {
    return this.call("memoria/people");
  }

  saveCategory(category) {
    return this.call("memoria/category/save", { category });
  }

  deleteCategory(id) {
    return this.call("memoria/category/delete", { category_id: id });
  }

  aiStatus() {
    return this.call("memoria/ai/status");
  }

  /** 1.104.0, Gráficos: the history of the server (lib/historico.js estado). */
  historico() {
    return this.call("memoria/historico");
  }

  /** 1.106.0, Gemini Notebook: {conectado, blocos: {id: {estado, texto}}} and «Mandar ao Gemini Notebook» of a block. */
  notebook() {
    return this.call("memoria/notebook");
  }
  notebookMandar(blockId) {
    return this.call("memoria/notebook/mandar", { block_id: blockId });
  }

  /** 1.131.0: o que vai num dia do Cardápio da semana (escolha: {page}, {txt} ou null, que tira); devolve o bloco. */
  cardapioDia(blockId, dia, escolha) {
    return this.call("memoria/cardapio/dia", { block_id: blockId, dia, escolha });
  }
  /** 1.130.0, a lista de compras do EconomIA: o que ele sabe de cada nome, o Pôr na lista e o Desfazer. */
  comprasSaber(nomes) {
    return this.call("memoria/compras/saber", { nomes });
  }
  comprasPor(nomes) {
    return this.call("memoria/compras/por", { nomes });
  }
  comprasTirar(nomes) {
    return this.call("memoria/compras/tirar", { nomes });
  }

  /** Uso da IA: today, 7 days, this month, the days and the last calls (counted by the server). */
  usage() {
    return this.call("memoria/usage");
  }

  /** Falar: whether the speech-to-text of Home Assistant works, and the engines to choose from. */
  voiceStatus(fresh = false) {
    return this.call("memoria/voice/status", fresh ? { fresh: true } : {});
  }

  /** Falar: raw PCM (16 kHz, 16-bit, mono) -> {text, engine}. */
  voiceText(pcm) {
    return pedir("api/voice", {
      headers: { "content-type": "application/octet-stream" },
      body: pcm.buffer.slice(pcm.byteOffset, pcm.byteOffset + pcm.byteLength),
    });
  }

  /** Conversa: one turn -> {reply, actions, provider}. With files (1.26.0, the clip), by POST: too big for the WebSocket. */
  chat(messages, context, files = []) {
    if (!files.length) return this.call("memoria/ai/chat", { messages, context });
    return pedir("api/chat", { headers: { "content-type": "application/json" }, body: JSON.stringify({ messages, context, files }) });
  }

  /** Mais › Relatório: a page of the server (with Baixar PDF). */
  reportUrl(query) {
    return new URL(`relatorio?${query}`, location.href).href;
  }

  saveSettings(settings) {
    return this.call("memoria/settings/save", settings);
  }

  // ---------- Dados: exports, backups, import, versions

  exportUrl(fmt) {
    return new URL(`api/export/${fmt}`, location.href).href;
  }

  importFile(file) {
    return pedir("api/import", { headers: { "content-type": "application/octet-stream", "x-file-name": encodeURIComponent(file.name || "") }, body: file });
  }

  /** 1.128.0: Importar arquivos de texto: [{nome, texto}] -> {blocks, pages}. */
  importTexts(textos) {
    return pedir("api/import", { headers: { "content-type": "application/json", "x-file-name": "textos.json" }, body: JSON.stringify({ textos }) });
  }

  versions() {
    return this.call("memoria/versions/list");
  }

  restoreVersion(name) {
    return this.call("memoria/versions/restore", { name });
  }

  backups() {
    return this.call("memoria/backups/list");
  }

  createBackup() {
    return this.call("memoria/backups/create");
  }

  restoreBackup(name) {
    return this.call("memoria/backups/restore", { name });
  }

  eraseAll() {
    return this.call("memoria/data/erase");
  }

  /** 1.132.0: a foto de uma folha (um Blob JPEG) -> {id}. */
  mandaFoto(blob) {
    return pedir("api/foto", { headers: { "content-type": "image/jpeg" }, body: blob });
  }

  fotoUrl(id) {
    return `foto/${id}`;
  }

  extract(payload) {
    return pedir("api/extract", { headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
  }
}
