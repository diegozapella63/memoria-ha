// As folhas na tela (frontend/src/salvar.js): duas telas de mentira (Ana e Beto) e o caderno de verdade (lib/store.js) no meio,
// com a rede na mão (o pedido que chega e a resposta que se perde). O que se escreve nunca some: a mesma folha em dois
// aparelhos, a folha ou o bloco apagado no outro, a conexão que cai, o app que fecha, o texto maior que uma folha.
import { describe, it, beforeEach, afterEach, mock } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { tmpDir, fakeLog } from "./_helpers.mjs";
import { Store } from "../memoria/rootfs/app/lib/store.js";
import { checkOf } from "../memoria/rootfs/app/lib/writing.js";
import { byCreated } from "../frontend/src/util.js";
import { NAO_SALVO_KEY, SalvarMixin, TUDO_TROCADO } from "../frontend/src/salvar.js";

const appSrc = readFileSync(new URL("../frontend/src/memoria-app.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");
/** Um método da classe da tela, como está no arquivo (`  nome(args) {` até o `  }` dele). */
function metodo(cabeca, nomes = {}) {
  const i = appSrc.indexOf(`\n  ${cabeca} {\n`);
  assert.ok(i > 0, cabeca);
  const corpo = appSrc.slice(i + 1, appSrc.indexOf("\n  }\n", i) + 4);
  const o = new Function(...Object.keys(nomes), `return ({${corpo}});`)(...Object.values(nomes));
  return Object.values(o)[0];
}
const celular = (m) => ({ getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k) });
const clone = (x) => (x === undefined ? x : JSON.parse(JSON.stringify(x)));
const volta = () => new Promise((r) => setImmediate(r));

/** O que uma tela tem fora do salvar.js: os dados, o caderno aberto e o editor (um só, como no celular). */
class Base {
  constructor() {
    this.ditos = []; // os avisos: [texto, o botão]
    this.abriu = [];
    this._online = true;
    this._path = "";
    this._pad = null;
    this._sheet = null;
    this._form = null;
    this._editing = null;
    this.largo = false; // o caderno aberto em duas páginas
    const tela = this;
    this.ta = {
      value: "",
      selectionStart: 0,
      selectionEnd: 0,
      scrollTop: 0,
      dataset: {},
      foco: false,
      matches: (s) => s === "textarea.ink",
      focus() {
        this.foco = true;
      },
      setSelectionRange(a, b) {
        this.selectionStart = a;
        this.selectionEnd = b;
      },
    };
    this.renderRoot = {
      get activeElement() {
        return tela.ta.foco ? tela.ta : null;
      },
      querySelector: () => tela.ta,
    };
  }
  /** A tela se redesenha: o editor mostra a folha aberta (com outro texto, o cursor vai para o fim, como no navegador). */
  get updateComplete() {
    return Promise.resolve().then(() => {
      const p = this._pad && this._page(this._pad.page);
      const t = p ? p.text : "";
      if (this.ta.value !== t) Object.assign(this.ta, { value: t, selectionStart: t.length, selectionEnd: t.length });
    });
  }
  _page(id) {
    return this._data.pages.find((p) => p.id === id);
  }
  _pagesOf(b) {
    return this._data.pages.filter((p) => p.block === b).sort(byCreated);
  }
  _blocks() {
    return this._data.blocks.filter((b) => !b.archived);
  }
  _block(id) {
    return this._data.blocks.find((b) => b.id === id);
  }
  _mine(b) {
    return !b.owner || b.owner === "Ana";
  }
  _putPage(p) {
    const outras = this._data.pages.filter((x) => x.id !== p.id);
    this._data = { ...this._data, pages: [...outras, p] };
  }
  _removePage(id) {
    this._data = { ...this._data, pages: this._data.pages.filter((p) => p.id !== id) };
  }
  _putBlock(b) {
    this._data = { ...this._data, blocks: [...this._data.blocks.filter((x) => x.id !== b.id), b] };
  }
  _view() {
    const m = /^\/bloco\/(\w+)$/.exec(this._path);
    return m ? { name: "block", id: m[1] } : this._path === "/blocos" ? { name: "shelf" } : { name: "now" };
  }
  _spread() {
    return this.largo;
  }
  _absOf(ta, n) {
    return n;
  }
  _setPad(pad) {
    const de = this._pad;
    this._pad = pad;
    if (de) this._leave(de);
  }
  async _openPage(block, page) {
    this.abriu.push([block, page]);
    this._path = `/bloco/${block}`;
    this._pad = { block, page };
  }
  _go(path) {
    this._path = path;
    this._enterView();
  }
  _enterView() {
    const v = this._view();
    if (v.name === "shelf") this._pad = null;
    else if (v.name === "now") this._pad = this._blocks().length ? { block: this._blocks()[0].id, page: "new" } : null;
  }
  _closeSheet() {
    this._sheet = null;
    this._form = null;
  }
  _showToast(texto, acao = null) {
    this.ditos.push([texto, acao]);
  }
  _scrollToCaret() {}
  _haptic() {}
  _tick() {}
}

class Tela extends SalvarMixin(Base) {
  constructor(casa, nome, aparelho = new Map()) {
    super();
    this.nome = nome;
    this.aparelho = aparelho; // o que fica guardado no celular dela
    this.chegando = []; // o que o servidor mandou para esta tela, na ordem (um WebSocket só)
    this.pedidos = new Set();
    this._data = casa.dados();
    for (const p of this._data.pages) this._confirma(p);
    this.api = casa.api(this);
    casa.telas.push(this);
  }
  abre(block, page) {
    this._path = `/bloco/${block}`;
    this._pad = { block, page };
    return this.updateComplete;
  }
  /** A pessoa toca na letra `pos` da folha aberta (sem dizer, no fim) e escreve. */
  async escreve(texto, pos = null) {
    await this.updateComplete;
    const { ta } = this;
    ta.foco = true;
    this._editing = this._pad.page;
    if (pos != null) ta.setSelectionRange(pos, pos);
    const [a, b] = [ta.selectionStart, ta.selectionEnd];
    ta.value = ta.value.slice(0, a) + texto + ta.value.slice(b);
    ta.setSelectionRange(a + texto.length, a + texto.length);
    this._onInkText(ta.value);
  }
  /** O texto do editor, com o cursor em |. */
  async cursor() {
    await this.updateComplete;
    await volta();
    return `${this.ta.value.slice(0, this.ta.selectionStart)}|${this.ta.value.slice(this.ta.selectionStart)}`;
  }
  get aviso() {
    return this.ditos.length ? this.ditos.at(-1)[0] : "";
  }
}
for (const nome of ["_guardaAqui", "_esqueceAqui", "_mandaGuardadas"]) {
  const como = Tela.prototype[nome];
  Tela.prototype[nome] = function (...args) {
    globalThis.localStorage = celular(this.aparelho);
    return como.apply(this, args);
  };
}
Tela.prototype._onEvent = metodo("_onEvent(ev)", { fold: (s) => s, checkOf });
Tela.prototype._applyReset = metodo("_applyReset(data)", { TUDO_TROCADO });

/** A casa: o caderno de verdade e a rede. Como no server.js, primeiro a resposta de quem pediu, depois o evento para todas. */
class Casa {
  constructor() {
    this.store = new Store(tmpDir(), fakeLog());
    this.store.replaceAll({ version: 1, periods: this.store.data.periods, app: {}, categories: [], blocks: [], pages: [] });
    this.telas = [];
    this.noAr = null; // uma lista: os pedidos ficam no ar até o teste os levar (leva) ou a conexão cair (cai)
  }
  dados() {
    return clone({ blocks: this.store.data.blocks, pages: this.store.data.pages, marks: this.store.data.marks || {}, categories: [] });
  }
  bloco(name, ...folhas) {
    const b = this.store.saveBlock({ name });
    return [b.id, ...folhas.map((text, i) => this.store.savePage({ block: b.id, text, created: 1000 + i }).id)];
  }
  textos(bloco) {
    return this.store.data.pages.filter((p) => p.block === bloco).sort(byCreated).map((p) => p.text);
  }
  evento(ev) {
    for (const t of this.telas) if (t._online) t._onEvent(clone(ev));
  }
  /** O que o servidor manda a uma tela chega uma coisa de cada vez, na ordem em que ele mandou. */
  async manda(tela, fn) {
    tela.chegando.push(fn);
    if (tela.chegando.length > 1) return;
    while (tela.chegando.length) {
      await volta();
      if (tela.chegando.length) tela.chegando[0]();
      await volta();
      tela.chegando.shift();
    }
  }
  pede(tela, fn, evento) {
    return new Promise((ok, nao) => {
      const p = {
        chega: () => {
          if (p.foi) return;
          p.foi = true;
          const fim = (f, x) => () => (tela.pedidos.delete(p), f(x));
          try {
            const r = fn();
            this.manda(tela, fim(ok, clone(r)));
            const ev = clone(evento(r));
            for (const t of this.telas) if (t._online) this.manda(t, () => t._onEvent(clone(ev)));
          } catch (err) {
            this.manda(tela, fim(nao, Object.assign(new Error(err.message), { code: err.code, page: clone(err.page) })));
          }
        },
        cai: () => nao(Object.assign(new Error("Sem conexão com o MemorIA"), { code: "disconnected" })),
      };
      tela.pedidos.add(p);
      if (this.noAr) this.noAr.push(p);
      else volta().then(p.chega);
    });
  }
  /** O que estava no ar chega ao servidor, na ordem. */
  async levaTudo() {
    const l = this.noAr;
    this.noAr = null;
    for (const p of l) p.chega();
    await assenta();
  }
  api(tela) {
    const { store } = this;
    return {
      savePage: (page) => this.pede(tela, () => store.savePage(clone(page)), (p) => ({ kind: "page", page: p })),
      checkLine: (id, n, text, done) => this.pede(tela, () => store.checkLine(id, n, text, done), (p) => ({ kind: "page", page: p })),
      deletePage: (id) => this.pede(tela, () => store.deletePage(id), () => ({ kind: "page_deleted", id })),
      saveBlock: (block) => this.pede(tela, () => store.saveBlock(clone(block)), (b) => ({ kind: "block", block: b })),
      markLine: (id, at, line, on) => this.pede(tela, () => store.markLine(id, at, line, on), (marks) => ({ kind: "marks", id, marks })),
    };
  }
  /** A conexão da tela cai: o que estava no ar é recusado, e a tela fica sabendo. */
  async cai(tela) {
    this.noAr = null;
    tela.chegando.length = 0;
    for (const p of tela.pedidos) p.cai();
    tela.pedidos.clear();
    tela._online = false;
    tela._semServidor();
    await volta();
  }
  /** E volta: os dados são lidos de novo, e o que faltava vai (o _boot(true) da tela). */
  async religa(tela) {
    tela._online = true;
    tela._recebe(this.dados());
    for (const [id, s] of tela._saving) if (s.dirty) tela._flushSave(id);
    await assenta();
  }
}

/** O tempo passa (o salvar espera 0,6 s) e a rede leva o que houver. */
async function assenta() {
  for (let i = 0; i < 6; i++) {
    mock.timers.tick(700);
    for (let k = 0; k < 6; k++) await volta();
  }
}

beforeEach(() => mock.timers.enable({ apis: ["setTimeout"] }));
afterEach(() => mock.timers.reset());
const guardado = (tela) => JSON.parse(tela.aparelho.get(NAO_SALVO_KEY) || "{}");

/** Ana e Beto com a mesma folha aberta. */
async function dupla(texto, ...mais) {
  const casa = new Casa();
  const [bloco, folha] = casa.bloco("Compras", texto, ...mais);
  const [ana, beto] = [new Tela(casa, "Ana"), new Tela(casa, "Beto")];
  await ana.abre(bloco, folha);
  await beto.abre(bloco, folha);
  return { casa, bloco, folha, ana, beto };
}

describe("a mesma folha em dois aparelhos (ME-F02)", () => {
  it("cada um marca caixas da lista ao mesmo tempo: todas ficam marcadas, em uma folha só", async () => {
    const { casa, bloco, folha, ana, beto } = await dupla("☐ Pão\n☐ Leite\n☐ Ovos\n☐ Café");
    ana._tickLine(folha, 0);
    beto._tickLine(folha, 1);
    ana._tickLine(folha, 2);
    beto._tickLine(folha, 3);
    assert.equal(ana._page(folha).text, "☑ Pão\n☐ Leite\n☑ Ovos\n☐ Café", "na tela, na hora");
    await assenta();
    assert.deepEqual(casa.textos(bloco), ["☑ Pão\n☑ Leite\n☑ Ovos\n☑ Café"]);
    for (const t of [ana, beto]) {
      assert.equal(t._page(folha).text, "☑ Pão\n☑ Leite\n☑ Ovos\n☑ Café", t.nome);
      assert.deepEqual([t.ditos, t._saving.size], [[], 0]);
    }
    assert.deepEqual([guardado(ana), guardado(beto)], [{}, {}]);
  });

  it("os dois escrevem em linhas diferentes: as duas ficam, e o cursor de cada um não sai do lugar", async () => {
    const { casa, bloco, folha, ana, beto } = await dupla("Compras\n☐ Pão\n☐ Leite");
    await ana.escreve(" francês", 13);
    await beto.escreve(" integral");
    await assenta();
    await ana.escreve(" fresco");
    await assenta();
    assert.deepEqual(casa.textos(bloco), ["Compras\n☐ Pão francês fresco\n☐ Leite integral"]);
    assert.equal(await ana.cursor(), "Compras\n☐ Pão francês fresco|\n☐ Leite integral");
    assert.equal(await beto.cursor(), "Compras\n☐ Pão francês fresco\n☐ Leite integral|");
    assert.deepEqual([ana.ditos, beto.ditos], [[], []]);
  });

  it("a resposta demora e a pessoa continua escrevendo: junta com o que veio nela", async () => {
    const { casa, bloco, ana, beto } = await dupla("a\nb");
    await beto.escreve("\ndo Beto");
    await assenta();
    casa.noAr = [];
    ana._data = { ...ana._data, pages: ana._data.pages.map((p) => ({ ...p, text: "a\nb" })) }; // o evento do Beto não chegou à Ana
    ana._base.forEach((v, id) => ana._base.set(id, 1000));
    ana._antes.forEach((v, id) => ana._antes.set(id, "a\nb"));
    await ana.updateComplete;
    await ana.escreve("na", 1);
    mock.timers.tick(700);
    await ana.escreve("!");
    await casa.levaTudo();
    await assenta();
    assert.deepEqual(casa.textos(bloco), ["ana!\nb\ndo Beto"]);
    assert.equal(await ana.cursor(), "ana!|\nb\ndo Beto");
  });

  it("no caderno aberto em duas páginas, quem põe o cursor é a medida das páginas", async () => {
    const { folha, ana, beto } = await dupla("a\nb");
    ana.largo = true;
    await ana.escreve("", 3);
    await beto.escreve("cima\n", 0);
    await assenta();
    assert.equal(ana._page(folha).text, "cima\na\nb");
    assert.equal(ana._caretAbs, 8);
  });

  it("a mesma linha: as duas versões ficam, e quem continua escrevendo não faz outra cópia", async () => {
    const { casa, bloco, folha, ana, beto } = await dupla("Jantar: ");
    await ana.escreve("pizza");
    await beto.escreve("lasanha");
    await assenta();
    assert.deepEqual(casa.textos(bloco), ["Jantar: pizza", "Jantar: lasanha"]);
    assert.equal(beto.aviso, "Esta folha mudou em outro aparelho. Sua versão virou uma folha nova.");
    assert.notEqual(beto._pad.page, folha, "o Beto continua na dele");
    assert.equal(await beto.cursor(), "Jantar: lasanha|");
    await beto.escreve(" de queijo");
    await assenta();
    await ana.escreve(" doce");
    await assenta();
    assert.deepEqual(casa.textos(bloco), ["Jantar: pizza doce", "Jantar: lasanha de queijo"]);
    assert.equal(beto.ditos.length, 1);
    // o botão do aviso mostra a outra
    const [, acao] = beto.ditos[0];
    assert.equal(acao.label, "Ver a outra");
    acao.run();
    assert.deepEqual(beto.abriu.at(-1), [bloco, folha]);
    assert.deepEqual(ana.ditos, []);
  });

  it("fora da folha, o aviso do conflito leva para a cópia", async () => {
    const { casa, bloco, folha, ana, beto } = await dupla("Jantar: ");
    await ana.escreve("pizza");
    await beto.escreve("lasanha");
    beto._path = "/blocos";
    await assenta();
    const [texto, acao] = beto.ditos[0];
    assert.equal(texto, "Esta folha mudou em outro aparelho. Sua versão virou uma folha nova.");
    assert.equal(acao.label, "Ver");
    acao.run();
    assert.equal(beto._page(beto.abriu.at(-1)[1]).text, "Jantar: lasanha");
    assert.equal(beto._page(folha).text, "Jantar: pizza");
    assert.equal(casa.textos(bloco).length, 2);
  });

  it("a linha da caixa mudou no outro aparelho: a tela mostra como ela está e diz para marcar de novo", async () => {
    const { casa, bloco, folha, ana, beto } = await dupla("☐ Pão\n☐ Leite");
    casa.noAr = [];
    beto._tickLine(folha, 0);
    casa.store.savePage({ id: folha, text: "☐ Bolo\n☐ Leite" });
    await casa.levaTudo();
    await assenta();
    assert.equal(beto._page(folha).text, "☐ Bolo\n☐ Leite");
    assert.equal(beto.aviso, "Esta linha mudou em outro aparelho. Marque de novo.");
    assert.deepEqual([casa.textos(bloco), ana.ditos], [["☐ Bolo\n☐ Leite"], []]);
  });

  it("escrever e logo marcar uma caixa: vai tudo junto, no mesmo salvar", async () => {
    const { casa, bloco, folha, ana } = await dupla("☐ Pão\n☐ Leite");
    await ana.escreve(" integral");
    ana._tickLine(folha, 0);
    await assenta();
    casa.noAr = [];
    await ana.escreve("!");
    mock.timers.tick(700); // o texto no ar
    ana._tickLine(folha, 1);
    assert.equal(casa.noAr.length, 1);
    await casa.levaTudo();
    await assenta();
    assert.deepEqual(casa.textos(bloco), ["☑ Pão\n☑ Leite integral!"]);
    ana._tickLine(folha, 9); // nem existe
    ana._tickLine("naoexiste1", 0);
    assert.equal(ana._saving.size, 0);
  });

  it("chega de lá só um horário novo, com o texto daqui por salvar: o horário entra, e o texto vai", async () => {
    const { casa, bloco, folha, ana } = await dupla("Remédios");
    await ana.escreve(" da Ana");
    casa.evento({ kind: "page", page: { ...casa.store.savePage({ id: folha, times: ["07:00"] }) } });
    assert.deepEqual(ana._page(folha).times, ["07:00"]);
    await assenta();
    assert.deepEqual([casa.textos(bloco), casa.store.page(folha).times], [["Remédios da Ana"], ["07:00"]]);
    assert.equal((await ana._savePageMeta(folha, { times: ["08:00"] })).times[0], "08:00");
    assert.equal(ana.ditos.length, 0);
  });
});

describe("a folha ou o bloco apagado em outro aparelho (ME-F05)", () => {
  it("com algo escrito aqui: vira uma folha nova do mesmo bloco, e a pessoa continua nela", async () => {
    const { casa, bloco, folha, ana, beto } = await dupla("Lista", "outra folha");
    await ana.escreve(" da Ana");
    beto._deletePage(folha);
    await volta();
    await volta();
    await volta();
    assert.equal(ana.aviso, "Esta folha foi apagada em outro aparelho. O que você escreveu virou uma folha nova.");
    assert.equal(await ana.cursor(), "Lista da Ana|");
    await ana.escreve("!");
    await assenta();
    assert.deepEqual(casa.textos(bloco), ["outra folha", "Lista da Ana!"]);
    assert.equal(ana.ditos.length, 1);
  });

  it("o salvar que já ia saindo encontra a folha apagada: o texto também vira uma folha nova", async () => {
    const { casa, bloco, folha, ana } = await dupla("Lista", "outra");
    casa.noAr = [];
    await ana.escreve(" da Ana");
    mock.timers.tick(700);
    casa.store.deletePage(folha); // e o evento dela não chegou aqui
    await casa.levaTudo();
    await assenta();
    assert.deepEqual(casa.textos(bloco), ["outra", "Lista da Ana"]);
    assert.match(ana.aviso, /^Esta folha foi apagada em outro aparelho\. O que você escreveu/);
  });

  it("sem nada por salvar, só o aviso; só uma caixa marcada também; a folha em branco sai calada", async () => {
    const { casa, bloco, folha, ana, beto } = await dupla("☐ Pão", "outra");
    beto._deletePage(folha);
    await assenta();
    assert.deepEqual(ana.ditos.map((d) => d[0]), ["Esta folha foi apagada em outro aparelho."]);
    assert.equal(ana._page(ana._pad.page).text, "outra");
    const [, b2] = casa.bloco("Casa", "☐ Luz");
    const eva = new Tela(casa, "Eva");
    await eva.abre(casa.store.page(b2).block, b2);
    casa.noAr = [];
    eva._tickLine(b2, 0);
    casa.store.deletePage(b2);
    eva._onEvent({ kind: "page_deleted", id: b2 });
    await casa.levaTudo();
    await assenta();
    assert.deepEqual(eva.ditos.map((d) => d[0]), ["Esta folha foi apagada em outro aparelho."]);
    const branca = casa.store.savePage({ block: bloco, text: "" });
    casa.evento({ kind: "page", page: branca });
    await eva.abre(bloco, branca.id);
    casa.store.deletePage(branca.id);
    casa.evento({ kind: "page_deleted", id: branca.id });
    assert.equal(eva.ditos.length, 1);
  });

  it("o bloco inteiro: o que foi escrito vai para o primeiro bloco da pessoa; quem só olhava volta para Blocos", async () => {
    const { casa, bloco, ana, beto } = await dupla("Lista");
    casa.store.saveBlock({ name: "Do Beto", owner: "Beto" });
    const casaB = casa.store.saveBlock({ name: "Casa" });
    for (const b of casa.store.data.blocks) casa.evento({ kind: "block", block: b });
    await ana.escreve(" da Ana");
    ana._sheet = "block";
    ana._form = { id: bloco };
    casa.store.deleteBlock(bloco);
    casa.evento({ kind: "block_deleted", id: bloco });
    assert.equal(ana._sheet, null, "os ajustes do bloco que saiu fecham");
    await assenta();
    assert.deepEqual(casa.textos(casaB.id), ["Lista da Ana"]);
    assert.equal(ana.aviso, "Este bloco foi apagado em outro aparelho. O que você escreveu virou uma folha nova.");
    assert.deepEqual([ana._pad.block, ana._path], [casaB.id, `/bloco/${casaB.id}`]);
    assert.deepEqual([beto.aviso, beto._path], ["Este bloco foi apagado em outro aparelho.", "/blocos"]);
  });

  it("era o único bloco: nasce outro com o nome dele; sem dar para criar, o texto fica guardado no aparelho", async () => {
    const { casa, bloco, ana } = await dupla("Lista");
    await ana.escreve(" da Ana");
    casa.store.deleteBlock(bloco);
    casa.evento({ kind: "block_deleted", id: bloco });
    await assenta();
    const novo = casa.store.data.blocks[0];
    assert.equal(novo.name, "Compras");
    assert.deepEqual(casa.textos(novo.id), ["Lista da Ana"]);
    const b = await dupla("Outra");
    await b.ana.escreve(" folha");
    b.casa.store.deleteBlock(b.bloco);
    b.casa.noAr = [];
    b.ana._onEvent({ kind: "block_deleted", id: b.bloco });
    await b.casa.cai(b.ana);
    assert.deepEqual(Object.values(guardado(b.ana)).map((g) => g.text), ["Outra folha"]);
  });

  it("um backup restaurado no meio: o texto não salvo vira uma folha nova", async () => {
    const { casa, bloco, ana, beto } = await dupla("Lista");
    const copia = casa.dados();
    await ana.escreve(" da Ana");
    casa.store.replaceAll({ ...clone(casa.store.data), ...copia });
    casa.evento({ kind: "reset", data: casa.dados() });
    await assenta();
    assert.deepEqual(casa.textos(bloco), ["Lista", "Lista da Ana"]);
    assert.equal(ana.aviso, "Os dados do MemorIA foram trocados em outro aparelho. O que você escreveu virou uma folha nova.");
    assert.deepEqual(beto.ditos, []);
  });

  it("apagar daqui um bloco não faz cópia nenhuma; o Desfazer traz as folhas e as marcas", async () => {
    const { casa, bloco, folha, ana, beto } = await dupla("☐ Pão", "outra");
    await ana.escreve(" francês");
    await ana._flushSave(folha);
    casa.store.markLine(folha, "2026-12-24T09:00", "Pão francês", true);
    casa.store.deleteBlock(bloco);
    ana._tiraBloco(bloco, true);
    casa.evento({ kind: "block_deleted", id: bloco });
    await assenta();
    assert.deepEqual([ana.ditos, casa.store.data.pages.length, ana._path], [[], 0, "/blocos"]);
    const volta = casa.store.restaurar(bloco);
    casa.evento({ kind: "block_restored", ...volta });
    for (const t of [ana, beto]) {
      assert.deepEqual(t._pagesOf(bloco).map((p) => p.text), ["☐ Pão francês", "outra"], t.nome);
      assert.deepEqual(t._data.marks[folha].lines, ["Pão francês"]);
    }
    await ana.abre(bloco, folha);
    await ana.escreve("!");
    await assenta();
    assert.deepEqual(casa.textos(bloco), ["☐ Pão francês!", "outra"]);
    assert.throws(() => casa.store.restaurar(bloco), /Não dá mais para trazer de volta/);
  });
});

describe("a conexão cai (ME-F07, ME-F09 e ME-C01)", () => {
  it("a folha chegou e só a resposta se perdeu: na volta, uma folha só, com o que foi escrito depois", async () => {
    const { casa, bloco, ana } = await dupla("Lista");
    casa.noAr = [];
    await ana.escreve(" da Ana");
    mock.timers.tick(700);
    casa.noAr[0].chega();
    await casa.cai(ana);
    await ana.escreve(" e do Beto"); // na mesma linha, sem conexão
    await assenta();
    assert.deepEqual(Object.values(guardado(ana)).map((g) => [g.text, g.antes, g.foi]), [["Lista da Ana e do Beto", "Lista", "Lista da Ana"]]);
    await casa.religa(ana);
    assert.deepEqual(casa.textos(bloco), ["Lista da Ana e do Beto"]);
    assert.deepEqual([ana.ditos, guardado(ana), ana._saving.size], [[], {}, 0]);
  });

  it("nada vai enquanto os dados não forem lidos de novo", async () => {
    const { casa, bloco, folha, ana } = await dupla("Lista");
    await casa.cai(ana);
    ana._online = true; // a conexão voltou, e a leitura ainda não
    await ana.escreve("!");
    await assenta();
    assert.deepEqual(casa.textos(bloco), ["Lista"]);
    ana._tickLine(folha, 0);
    await casa.religa(ana);
    assert.deepEqual(casa.textos(bloco), ["Lista!"]);
  });

  it("sem conexão, e o app fecha: na próxima vez que abre, o texto vai e se junta com o que mudou no outro aparelho", async () => {
    const { casa, bloco, folha, ana, beto } = await dupla("Lista\n☐ Pão");
    await casa.cai(ana);
    await ana.escreve(" francês");
    ana._pad = { block: bloco, page: "new" };
    ana.ta.value = "";
    await ana.escreve("escrita no ônibus");
    casa.telas = [beto];
    await beto.escreve("Compras da ", 0);
    await assenta();
    assert.equal(Object.keys(guardado(ana)).length, 2);
    const deNovo = new Tela(casa, "Ana", ana.aparelho);
    deNovo._recebe(casa.dados());
    deNovo._mandaGuardadas();
    assert.equal(deNovo._page(folha).text, "Lista\n☐ Pão francês", "já na tela");
    deNovo._mandaGuardadas(); // de novo, com elas saindo: nada em dobro
    await assenta();
    assert.deepEqual(casa.textos(bloco), ["Compras da Lista\n☐ Pão francês", "escrita no ônibus"]);
    assert.deepEqual([guardado(deNovo), deNovo.ditos], [{}, []]);
  });

  it("ao abrir de novo: a folha foi apagada no meio, o bloco também, ou o que ficou guardado já não serve", async () => {
    const { casa, bloco, folha, ana } = await dupla("Lista", "fica");
    const [outro, b2] = casa.bloco("Casa", "Luz");
    const g = (text, mais = {}) => ({ block: bloco, text, times: [], dur: 0, created: 5, base: 1000, antes: "Lista", ...mais });
    casa.store.deletePage(folha);
    const aparelho = new Map([[NAO_SALVO_KEY, JSON.stringify({ [folha]: g("Lista da Ana"), folhadobloco: g("Luz e gás", { block: "blocoquesaiu" }), [b2]: g("Luz", { block: outro }), quebrada1: null, branca00001: g("  ") })]]);
    const eva = new Tela(casa, "Eva", aparelho);
    eva._recebe(casa.dados());
    eva._mandaGuardadas();
    await assenta();
    assert.deepEqual(casa.textos(bloco).sort(), ["Lista da Ana", "Luz e gás", "fica"]);
    assert.deepEqual(eva.ditos.map((d) => d[0]), [
      "Esta folha foi apagada em outro aparelho. O que você escreveu virou uma folha nova.",
      "Este bloco foi apagado em outro aparelho. O que você escreveu virou uma folha nova.",
    ]);
    assert.deepEqual([guardado(eva), casa.textos(outro)], [{}, ["Luz"]]);
    aparelho.set(NAO_SALVO_KEY, "não é JSON");
    eva._mandaGuardadas();
    aparelho.set(NAO_SALVO_KEY, "7");
    eva._mandaGuardadas();
    assert.equal(ana.ditos.length, 0);
  });

  it("a folha nova chegou lá com o começo, e o resto ficou no aparelho: vai para a mesma folha", async () => {
    const casa = new Casa();
    const [bloco] = casa.bloco("Compras");
    casa.store.savePage({ id: "folhanova001", block: bloco, text: "Lista\nmais do Beto", created: 5 });
    const aparelho = new Map([[NAO_SALVO_KEY, JSON.stringify({ folhanova001: { block: bloco, text: "Lista\nda Ana", times: [], dur: 0, created: 5, foi: "Lista" } })]]);
    const ana = new Tela(casa, "Ana", aparelho);
    ana._recebe(casa.dados());
    ana._mandaGuardadas();
    await assenta();
    assert.deepEqual(casa.textos(bloco), ["Lista\nmais do Beto\nda Ana"]);
  });

  it("na volta, a folha aberta não existe mais (com e sem texto por salvar), nem o bloco da folha nova", async () => {
    const { casa, bloco, folha, ana, beto } = await dupla("Lista", "fica");
    await casa.cai(ana);
    await casa.cai(beto);
    await ana.escreve(" da Ana");
    const [b3] = casa.bloco("Some");
    beto._putBlock(clone(casa.store.block(b3)));
    casa.store.deletePage(folha);
    await casa.religa(ana);
    assert.deepEqual(casa.textos(bloco), ["fica", "Lista da Ana"]);
    assert.equal(ana._page(ana._pad.page).text, "Lista da Ana");
    beto._putPage({ id: "novadobeto01", block: b3, text: "do Beto", times: [], created: 9, updated: 9 });
    beto._queueSave("novadobeto01");
    casa.store.deleteBlock(b3);
    await casa.religa(beto);
    assert.deepEqual(beto.ditos.map((d) => d[0]), ["Este bloco foi apagado em outro aparelho. O que você escreveu virou uma folha nova.", "Esta folha foi apagada em outro aparelho."]);
    assert.equal(beto._page(beto._pad.page).block, bloco);
    assert.ok(casa.textos(bloco).includes("do Beto"));
  });

  it("apagar sem conexão: a folha fica, e a tela diz; o pedido que não chega também a traz de volta", async () => {
    const { casa, bloco, folha, ana } = await dupla("Lista", "outra");
    casa.noAr = [];
    assert.equal(ana._deletePage(folha), true);
    assert.equal(ana._page(folha), undefined);
    await casa.cai(ana);
    assert.equal(ana._page(folha).text, "Lista");
    assert.equal(ana.aviso, "Sem conexão: a folha não foi apagada");
    assert.equal(ana._deletePage(folha), false);
    assert.equal(ana.ditos.length, 2);
    assert.ok(ana._page(folha));
    await casa.religa(ana);
    assert.deepEqual(casa.textos(bloco), ["Lista", "outra"]);
    await ana.abre(bloco, folha);
    await ana.escreve("!"); // e continua dela
    await assenta();
    assert.deepEqual(casa.textos(bloco), ["Lista!", "outra"]);
  });

  it("apagar com o texto ainda no ar: espera ele chegar e apaga; se o apagar falha, ela volta com o texto", async () => {
    const { casa, bloco, folha, ana } = await dupla("Lista", "outra");
    casa.noAr = [];
    await ana.escreve("!");
    mock.timers.tick(700);
    ana._deletePage(folha);
    await casa.levaTudo();
    await assenta();
    assert.deepEqual(casa.textos(bloco), ["outra"]);
    // uma folha nova que não chegou: nada a apagar lá
    await ana.abre(bloco, "new");
    ana.ta.value = "";
    casa.noAr = [];
    await ana.escreve("nem chegou");
    mock.timers.tick(700);
    ana._deletePage(ana._pad.page);
    await casa.cai(ana);
    await casa.religa(ana);
    assert.deepEqual([casa.textos(bloco), ana.ditos], [["outra"], []]);
    // o servidor recusa o apagar: a folha volta, com o que estava escrito
    const outra = casa.store.data.pages[0].id;
    await ana.abre(bloco, outra);
    await ana.escreve(" folha");
    const { deletePage } = ana.api;
    ana.api.deletePage = async () => {
      throw new Error("disco cheio");
    };
    ana._deletePage(outra);
    await assenta();
    ana.api.deletePage = deletePage;
    assert.equal(ana.aviso, "Não consegui apagar a folha: disco cheio");
    assert.deepEqual(casa.textos(bloco), ["outra folha"]);
  });

  it("a folha em branco, ao sair dela, sai calada (sem conexão, fica, sem aviso)", async () => {
    const { casa, bloco, folha, ana } = await dupla("Lista", "outra");
    await ana.abre(bloco, casa.store.data.pages[1].id);
    ana._onInkText("");
    await casa.cai(ana);
    ana._setPad({ block: bloco, page: folha });
    assert.equal(ana._pagesOf(bloco).length, 2);
    await casa.religa(ana);
    ana._setPad({ block: bloco, page: casa.store.data.pages[1].id });
    ana._setPad({ block: bloco, page: "new" });
    ana._setPad({ block: bloco, page: folha });
    await assenta();
    assert.deepEqual([casa.textos(bloco), ana.ditos], [["Lista"], []]);
    ana._leave({ block: bloco, page: "jasaiu00001" });
    await ana.escreve("!");
    ana._leave(ana._pad); // com texto por salvar: vai já
    await volta();
    await volta();
    await volta();
    assert.deepEqual(casa.textos(bloco), ["Lista!"]);
  });

  it("o servidor recusa o texto por outro motivo: ele continua guardado aqui, e a tela diz", async () => {
    const { casa, bloco, folha, ana } = await dupla("Lista");
    const { savePage } = ana.api;
    ana.api.savePage = async () => {
      throw Object.assign(new Error("disco cheio"), { code: "unknown" });
    };
    await ana.escreve("!");
    await assenta();
    assert.equal(ana.aviso, "Não consegui salvar a folha: disco cheio");
    assert.equal(guardado(ana)[folha].text, "Lista!");
    assert.equal(await ana._savePageMeta(folha, { times: ["07:00"], dur: 60 }), null);
    assert.deepEqual([ana._page(folha).times, ana._page(folha).dur, ana.aviso], [[], undefined, "Não consegui salvar: disco cheio"]);
    ana.api.savePage = savePage;
    await ana.escreve("!");
    await assenta();
    assert.deepEqual([casa.textos(bloco), guardado(ana)], [["Lista!!"], {}]);
  });

  it("os horários e o bloco de uma folha que nem chegou ao servidor vão com ela", async () => {
    const { casa, bloco, ana } = await dupla("Lista");
    const outro = casa.store.saveBlock({ name: "Casa" }).id;
    ana._putBlock(clone(casa.store.block(outro)));
    await casa.cai(ana);
    await ana.abre(bloco, "new");
    await ana.escreve("no ônibus");
    const id = ana._pad.page;
    assert.equal((await ana._savePageMeta(id, { times: ["18:00"], dur: 30 })).id, id);
    await ana._savePageMeta(id, { block: outro });
    await casa.religa(ana);
    const p = casa.store.page(id);
    assert.deepEqual([p.text, p.times, p.dur, p.block], ["no ônibus", ["18:00"], 30, outro]);
    assert.equal(await ana._savePageMeta("naoexiste01", {}), null);
    // com conexão, a folha nova ainda por salvar vai antes dos horários
    await ana.abre(bloco, "new");
    ana.ta.value = "";
    await ana.escreve("agora");
    const saved = await ana._savePageMeta(ana._pad.page, { times: ["19:00"] });
    assert.deepEqual([saved.text, saved.times], ["agora", ["19:00"]]);
  });
});

describe("o Desfazer da folha apagada (ME-F01)", () => {
  it("ela volta inteira: o texto, os horários, o Fica no Agora, o lugar no bloco e o que estava marcado", async () => {
    const { casa, folha, ana, beto } = await dupla("☐ Pão\n☐ Leite", "outra");
    casa.evento({ kind: "page", page: casa.store.savePage({ id: folha, times: ["07:00", "19:00"], dur: 60 }) });
    casa.evento({ kind: "marks", id: folha, marks: casa.store.markLine(folha, "2026-12-24T07:00", "Pão", true) });
    const antes = clone(casa.store.page(folha));
    const copia = { ...ana._page(folha) };
    ana._deletePage(folha);
    await assenta();
    assert.equal(casa.store.page(folha), undefined);
    assert.equal(casa.store.data.marks[folha], undefined);
    await Promise.all([ana._desfazApagar(copia), assenta()]);
    await assenta();
    const depois = casa.store.page(folha);
    for (const k of ["id", "block", "text", "times", "dur", "created"]) assert.deepEqual(depois[k], antes[k], k);
    assert.deepEqual(casa.store.data.marks[folha], { at: "2026-12-24T07:00", lines: ["Pão"] });
    assert.deepEqual([ana._pad.page, beto._page(folha).dur, ana.ditos.length], [folha, 60, 0]);
  });

  it("com o texto ainda no ar, o Desfazer cancela o apagar", async () => {
    const { casa, bloco, folha, ana } = await dupla("Lista");
    casa.noAr = [];
    await ana.escreve("!");
    mock.timers.tick(700);
    const copia = { ...ana._page(folha) };
    ana._deletePage(folha);
    ana._desfazApagar(copia);
    await casa.levaTudo();
    await assenta();
    assert.deepEqual([casa.textos(bloco), ana._page(folha).text], [["Lista!"], "Lista!"]);
  });

  it("e o apagar que falha depois do Desfazer não mexe nela", async () => {
    const { casa, folha, ana } = await dupla("Lista", "outra");
    casa.noAr = [];
    const copia = { ...ana._page(folha) };
    ana._deletePage(folha);
    ana._desfazApagar(copia);
    await casa.cai(ana);
    await casa.religa(ana);
    assert.equal(ana._page(folha).text, "Lista");
    assert.equal(ana.ditos.length, 0);
  });
});

describe("um texto maior que uma folha (ME-F06)", () => {
  const comprido = Array.from({ length: 12000 }, (_, i) => `linha ${i}`).join("\n"); // umas 130 mil letras
  it("colado, segue em folhas novas logo depois, sem perder uma linha; o cursor vai junto", async () => {
    const { casa, bloco, folha, ana } = await dupla("Começo\n", "a folha seguinte");
    await ana.escreve(comprido);
    assert.equal(ana.aviso, "O texto não cabe numa folha só: ficou em 3 folhas seguidas.");
    assert.match(await ana.cursor(), /linha 11999\|$/);
    await assenta();
    const textos = casa.textos(bloco);
    assert.equal(textos.length, 4);
    assert.equal(textos[0].split("\n")[0], "Começo");
    assert.deepEqual(textos.slice(1, 3).map((t) => t.length <= 50000 && /^linha \d+\n/.test(t)), [true, true]);
    assert.notEqual(ana._pad.page, folha);
    // as partes ficam entre a folha e a seguinte (que é de um instante depois), e nada some
    const todas = textos.join("\n").split("\n");
    for (let i = 0; i < 12000; i += 97) assert.ok(todas.includes(`linha ${i}`), String(i));
    assert.equal(todas.length, 12002);
    assert.deepEqual([guardado(ana), ana._saving.size, ana.ditos.length], [{}, 0, 1]);
  });

  it("com o cursor no começo, a pessoa fica na primeira parte; sem ninguém escrevendo, a folha aberta não muda", async () => {
    const { casa, bloco, folha, ana } = await dupla(comprido.slice(0, 49990));
    await ana.escreve("mais de dez letras\n", 0);
    assert.equal(ana._pad.page, folha);
    assert.match(await ana.cursor(), /^mais de dez letras\n\|linha 0\n/);
    ana.ta.foco = false;
    ana._putPage({ ...ana._page(folha), text: comprido });
    ana._queueSave(folha, 0);
    await assenta();
    assert.equal(ana._pad.page, folha);
    assert.equal(casa.textos(bloco).length, 4);
  });

  it("sem conexão, as partes também ficam guardadas no aparelho", async () => {
    const { casa, bloco, ana } = await dupla("");
    await casa.cai(ana);
    await ana.escreve(comprido);
    assert.equal(Object.keys(guardado(ana)).length, 3);
    await casa.religa(ana);
    assert.equal(casa.textos(bloco).join("\n"), comprido);
  });
});

describe("o que a página não deixa", () => {
  it("sem o localStorage (navegação anônima), escrever e salvar continuam", async () => {
    const { casa, bloco, ana } = await dupla("Lista");
    const bloqueado = () => {
      throw new Error("bloqueado");
    };
    ana.aparelho = { get: bloqueado, set: bloqueado, delete: bloqueado };
    await ana.escreve("!");
    ana._mandaGuardadas();
    await assenta();
    assert.deepEqual(casa.textos(bloco), ["Lista!"]);
  });

  it("sem caderno aberto, ou só com espaços numa folha nova, nada nasce; a folha que saiu dos dados não é salva", async () => {
    const { casa, bloco, folha, ana } = await dupla("Lista");
    ana._pad = null;
    ana._onInkText("nada");
    ana._pad = { block: bloco, page: "new" };
    ana._editing = "new";
    ana._onInkText("   ");
    assert.equal(ana._data.pages.length, 1);
    ana._onInkText("nova");
    assert.equal(ana._editing, ana._pad.page);
    ana._removePage(ana._pad.page);
    ana._queueSave(folha);
    await assenta();
    await ana._flushSave("semnada0001");
    ana._tiraBloco("naoexiste01");
    assert.deepEqual(casa.textos(bloco), ["Lista"]);
    ana.renderRoot = null;
    assert.equal(ana._inkFocado(), null);
  });
});
