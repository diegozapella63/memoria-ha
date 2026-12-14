// 1.87.0 (o dono: "no memoria faltou o recurso de dizer se é comodo, bens, enfim, igual nos outros apps"): o Onde do
// Ajustes do bloco (Nenhum, Casa ou Bens; frontend/src/onde.js) e, no memoria-app.js, o campo e as dobras dele.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { ondeDe, ondeVai } from "../frontend/src/onde.js";
import { Store } from "../memoria/rootfs/app/lib/store.js";
import { callTool } from "../memoria/rootfs/app/lib/ferramentas.js";

const ROOMS = [
  { id: "sala", nome: "Sala" },
  { id: "cozinha", nome: "Cozinha" },
  { id: "bens", nome: "Bens", tipo: "bens" },
];
const ITEMS = [
  { id: "tv", roomId: "sala" },
  { id: "geladeira", roomId: "cozinha" },
  { id: "carro", roomId: "bens" },
];

describe("onde: ondeDe", () => {
  it("sem a área Bens, é sempre Casa, com tudo à vista", () => {
    const o = ondeDe({ rooms: ROOMS.slice(0, 2), items: ITEMS.slice(0, 2) });
    assert.equal(o.bensId, null);
    assert.equal(o.now, "casa");
    assert.equal(o.bens, false);
    assert.equal(o.rooms.length, 2);
    assert.equal(o.items.length, 2);
  });
  it("um bloco novo começa em Nenhum, sem cômodos nem itens", () => {
    const o = ondeDe({ rooms: ROOMS, items: ITEMS });
    assert.equal(o.bensId, "bens");
    assert.equal(o.now, "nenhum");
    assert.deepEqual(o.rooms, []);
    assert.deepEqual(o.items, []);
  });
  it("com um cômodo ou um equipamento da casa, Casa: os cômodos sem a área Bens e os itens da casa", () => {
    for (const arg of [{ sel: ["sala"] }, { eqs: ["geladeira"] }]) {
      const o = ondeDe({ rooms: ROOMS, items: ITEMS, ...arg });
      assert.equal(o.now, "casa");
      assert.deepEqual(o.rooms.map((c) => c.id), ["sala", "cozinha"]);
      assert.deepEqual(o.items.map((i) => i.id), ["tv", "geladeira"]);
    }
  });
  it("com a área Bens ou um bem, Bens: só os bens", () => {
    for (const arg of [{ sel: ["bens"] }, { eqs: ["carro"] }]) {
      const o = ondeDe({ rooms: ROOMS, items: ITEMS, ...arg });
      assert.equal(o.now, "bens");
      assert.equal(o.bens, true);
      assert.deepEqual(o.rooms, []);
      assert.deepEqual(o.items.map((i) => i.id), ["carro"]);
    }
  });
  it("o where do formulário manda", () => {
    assert.equal(ondeDe({ rooms: ROOMS, items: ITEMS, sel: ["sala"], where: "bens" }).now, "bens");
    assert.equal(ondeDe({ rooms: ROOMS, items: ITEMS, eqs: ["carro"], where: "casa" }).now, "casa");
  });
  it("sem nada", () => assert.equal(ondeDe().now, "casa"));
});

describe("onde: ondeVai", () => {
  const eqs = ["tv", "carro"];
  it("Bens fica com o cômodo da área Bens e só os bens", () => {
    assert.deepEqual(ondeVai("bens", { bensId: "bens", items: ITEMS, eqs }), { where: "bens", equips: ["carro"], eqQ: "", eqAdding: false, rooms: ["bens"] });
  });
  it("Casa fica sem cômodo e com os equipamentos da casa", () => {
    assert.deepEqual(ondeVai("casa", { bensId: "bens", items: ITEMS, eqs }), { where: "casa", equips: ["tv"], eqQ: "", eqAdding: false, rooms: [] });
  });
  it("Nenhum tira tudo", () => {
    assert.deepEqual(ondeVai("nenhum", { bensId: "bens", items: ITEMS, eqs }), { where: "nenhum", equips: [], eqQ: "", eqAdding: false, rooms: [] });
  });
  it("sem nada", () => assert.deepEqual(ondeVai("casa"), { where: "casa", equips: [], eqQ: "", eqAdding: false, rooms: [] }));
});

describe("onde: o Ajustes do bloco", () => {
  const src = fs.readFileSync(new URL("../frontend/src/memoria-app.js", import.meta.url), "utf8");
  it("o campo Onde, com Nenhum, Casa e Bens, só com a área Bens", () => {
    assert.match(src, /import \{ ondeDe, ondeVai \} from "\.\/onde\.js"/);
    assert.match(src, /const whereField = o\.bensId/);
    assert.match(src, /data-chave="Onde"/);
    assert.ok(src.includes('opt("nenhum", "x", "Nenhum")}${opt("casa", "house", "Casa")}${opt("bens", "car", "Bens")}'));
  });
  it("o Cômodo e o Equipamento com o data-chave; em Bens, Bem e Vários bens", () => {
    assert.match(src, /data-chave="Cômodo"/);
    assert.match(src, /data-chave="Equipamento" data-varios=\$\{o\.bens \? "Vários bens" : "Vários equipamentos"\}/);
    assert.match(src, /o\.bens \? \(eqs\.length > 1 \? "Bens" : "Bem"\)/);
  });
  it("o fieldKeyOf lê o data-chave e o _applyFieldFolds dobra o equipamento e o Onde", () => {
    assert.match(src, /field\.dataset && field\.dataset\.chave\) return field\.dataset\.chave/);
    assert.match(src, /:scope > \.eq-pick, :scope > \.eq-sel, :scope > \.seg\.where"\)\) continue;/);
  });
  it("os ícones map-pin e car", () => {
    const ic = fs.readFileSync(new URL("../frontend/src/icons.js", import.meta.url), "utf8");
    assert.match(ic, /"map-pin":/);
    assert.match(ic, /"car":/);
  });
});

describe("onde: Usar bens", () => {
  const log = { info() {}, warn() {}, error() {} };
  it("desligado de início; a chave liga e desliga, e fica gravada", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "memoria-bens-"));
    const store = new Store(dir, log);
    assert.equal(store.data.app.bens_on, undefined);
    assert.equal(store.saveSettings({ app: { bens_on: true } }).app.bens_on, true);
    store.flush();
    assert.equal(new Store(dir, log).data.app.bens_on, true);
    assert.equal(store.saveSettings({ app: { bens_on: null } }).app.bens_on, undefined);
  });
  it("as ferramentas opcoes e mudar_opcoes com usar_bens", () => {
    const store = new Store(fs.mkdtempSync(path.join(os.tmpdir(), "memoria-bens-")), log);
    const ctx = { store, now: new Date("2026-12-05T12:00:00-03:00") };
    assert.equal(JSON.parse(callTool("opcoes", {}, ctx).texto).usar_bens, false);
    assert.match(callTool("mudar_opcoes", { usar_bens: true }, ctx).texto, /bens do InventarIA ligados/);
    assert.equal(JSON.parse(callTool("opcoes", {}, ctx).texto).usar_bens, true);
    assert.throws(() => callTool("mudar_opcoes", { usar_bens: "sim" }, ctx), /usar_bens: true ou false/);
  });
  it("o servidor pede a área Bens ao InventarIA só com a chave; a tela mostra a chave", () => {
    const srv = fs.readFileSync(new URL("../memoria/rootfs/app/server.js", import.meta.url), "utf8");
    assert.match(srv, /const bensOn = \(\) => store\.data\.app\.bens_on === true/);
    assert.match(srv, /items: equipsOn, bens: bensOn,/);
    const src = fs.readFileSync(new URL("../frontend/src/memoria-app.js", import.meta.url), "utf8");
    // 1.105.0: os nomes da família («<Dado> do <App>»); sem a área Bens lá, o motivo no lugar da chave
    assert.match(src, /sw\("Bens do InventarIA", "car"/);
    assert.match(src, /O InventarIA não está compartilhando os bens: ligue em InventarIA › Configurações › Opções › Usar bens\./);
  });
});
