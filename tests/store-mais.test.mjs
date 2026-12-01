// Os dados da casa (memoria/rootfs/app/lib/store.js), os casos de canto: o que o Store recusa e diz por quê, um arquivo
// de backup estragado ou de outra versão, o arquivo que não abre ou não grava, e as Versões anteriores (as 60 últimas).
// Uma casa inventada (Ana e Beto).
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { Store, normalize } from "../memoria/rootfs/app/lib/store.js";
import { casa } from "./fixtures/casa.mjs";
import { tmpDir, fakeLog } from "./_helpers.mjs";

function house(mexe) {
  const dir = tmpDir("memoria-store-");
  const data = casa();
  if (mexe) mexe(data);
  fs.writeFileSync(path.join(dir, "memoria.json"), JSON.stringify(data));
  const log = fakeLog();
  const store = new Store(dir, log);
  return { dir, store, log };
}
const recusa = (fn, msg) => assert.throws(fn, (e) => e.code === "invalid_format" && (msg instanceof RegExp ? msg.test(e.message) : e.message === msg));

test("blocos: o que o Store recusa (e a mensagem), o nome vazio, a ordem e o tempo do Fica no Agora", () => {
  const { store } = house();
  recusa(() => store.saveBlock(null), "bloco inválido");
  recusa(() => store.saveBlock({ name: 7 }), "nome precisa ser texto");
  recusa(() => store.saveBlock({ name: "Remédios", times: "07:00" }), "horários inválidos");
  recusa(() => store.saveBlock({ name: "Remédios", times: ["25:99"] }), "horário inválido: 25:99");
  const b = store.saveBlock({ name: "   ", times: ["19:00", "07:00", "07:00"], order: 7, dur: 60 });
  assert.equal(b.name, "Sem nome");
  assert.deepEqual(b.times, ["07:00", "19:00"]);
  assert.equal(b.order, 7);
  assert.equal(b.dur, 60);
  store.saveBlock({ id: b.id, order: 1.5 });
  assert.equal(store.block(b.id).order, 7, "uma ordem que não é inteira fica como estava");
  recusa(() => store.deleteBlock("naoexiste01"), "bloco não existe");
});

test("blocos demais: o 201º é recusado", () => {
  const { store } = house((d) => {
    for (let i = d.blocks.length; i < 200; i++) d.blocks.push({ id: `bloco${String(i).padStart(6, "0")}`, name: `Bloco ${i}` });
  });
  assert.equal(store.data.blocks.length, 200);
  recusa(() => store.saveBlock({ name: "Mais um da Ana" }), "blocos demais");
});

test("categorias: inválida, sem nome, a ordem", () => {
  const { store } = house();
  recusa(() => store.saveCategory(null), "categoria inválida");
  recusa(() => store.saveCategory({}), "Dê um nome à categoria.");
  recusa(() => store.saveCategory({ name: null }), "Dê um nome à categoria.");
  const c = store.saveCategory({ name: "Saúde", order: 5 });
  assert.equal(c.order, 5);
  assert.equal(c.color, "grafite");
  store.saveCategory({ id: c.id, color: "verde" });
  assert.equal(store.category(c.id).name, "Saúde", "mudar só a cor não mexe no nome");
  assert.equal(store.category(c.id).color, "verde");
});

test("folhas: inválida, de um bloco que não existe, o id e a hora que o aparelho manda, e a mudança mais velha recusada", () => {
  const { store } = house();
  recusa(() => store.savePage(null), "página inválida");
  recusa(() => store.savePage({ block: "naoexiste01", text: "x" }), "bloco não existe");
  recusa(() => store.savePage({ id: "pg000000001", block: "naoexiste01" }), "bloco não existe");
  const antes = Date.now() - 3600000;
  const p = store.savePage({ id: "doaparelho01", block: "mercado0001", text: "Feira da Ana", created: antes });
  assert.equal(p.id, "doaparelho01");
  assert.equal(p.created, antes);
  const q = store.savePage({ id: "x", block: "mercado0001", text: "Feira do Beto", created: Date.now() + 864e5 });
  assert.match(q.id, /^[0-9a-f]{12}$/, "um id que não serve: um novo");
  assert.ok(q.created <= Date.now(), "a hora do futuro não vale");
  assert.throws(() => store.savePage({ id: p.id, text: "versão velha", base: p.updated - 1 }), (e) => e.code === "conflict" && e.page.text === "Feira da Ana");
  // a mesma mudança (o mesmo texto) não é conflito
  assert.equal(store.savePage({ id: p.id, text: "Feira da Ana", base: p.updated - 1 }).text, "Feira da Ana");
  assert.equal(store.deletePage("naoexiste01"), false);
});

test("folhas demais: a de número 20001 é recusada", () => {
  const { store } = house();
  const extra = Array.from({ length: 20000 - store.data.pages.length }, (_, i) => ({ id: `p${i}`, block: "mercado0001", text: "", times: [] }));
  store.data.pages.push(...extra);
  recusa(() => store.savePage({ block: "mercado0001", text: "Mais uma" }), "páginas demais");
});

test("marcas do Agora: o horário e as linhas que não servem", () => {
  const { store } = house();
  recusa(() => store.saveMarks("naoexiste01", "2026-11-08T09:00", []), "página não existe");
  recusa(() => store.saveMarks("pg000000002", "amanhã", ["Carvão"]), "horário inválido");
  recusa(() => store.saveMarks("pg000000002", null, ["Carvão"]), "horário inválido");
  recusa(() => store.saveMarks("pg000000002", "2026-11-08T09:00", "Carvão"), "linhas inválidas");
});

test("a IA de fotos: um nome de entidade que não é de IA não fica", () => {
  const { store } = house();
  store.saveSettings({ app: { ai_photos: "ai_task.leitura" } });
  assert.equal(store.data.app.ai_photos, "ai_task.leitura");
  store.saveSettings({ app: { ai_photos: "light.sala" } });
  assert.equal(store.data.app.ai_photos, undefined);
  store.saveSettings({ app: { ai_photos: null } });
  assert.equal(store.data.app.ai_photos, undefined);
});

test("importar: um arquivo que não é backup; um backup com lixo, ids repetidos, nomes que não são texto e blocos demais", () => {
  recusa(() => normalize(null), "Esse arquivo não parece um backup do MemorIA.");
  recusa(() => normalize({ blocks: [] }), /não parece um backup/);
  const raw = {
    blocks: [
      null,
      "texto",
      { id: "repetido01", name: 42, archived: true, dur: 30 },
      { id: "repetido01", name: "Contas do Beto", dur: 7 },
      ...Array.from({ length: 205 }, (_, i) => ({ id: `muitos${String(i).padStart(4, "0")}`, name: `Caderno ${i}` })),
    ],
    pages: [],
    app: { hand: true, sensor: false },
  };
  const n = normalize(raw, { ai_photos: "ai_task.leitura", ai_entity: "ai_task.conversa" });
  assert.equal(n.blocks.length, 200, "até 200");
  assert.equal(n.blocks[0].name, "Sem nome");
  assert.ok(n.blocks[0].archived > 0, "arquivado: true vira a hora de agora");
  assert.equal(n.blocks[0].dur, 30);
  assert.equal(n.blocks[1].name, "Contas do Beto");
  assert.notEqual(n.blocks[1].id, "repetido01", "o id repetido ganha outro");
  assert.equal(n.blocks[1].dur, undefined, "7 minutos não é um tempo do Fica no Agora");
  assert.deepEqual([n.app.hand, n.app.sensor, n.app.ai_photos, n.app.ai_entity], [true, false, "ai_task.leitura", "ai_task.conversa"]);
});

test("abrir: o arquivo estragado avisa e a casa começa como nova; um arquivo sem folhas abre sem folhas", () => {
  const dir = tmpDir("memoria-store-");
  fs.writeFileSync(path.join(dir, "memoria.json"), "{ estragado");
  const log = fakeLog();
  const s = new Store(dir, log);
  assert.match(log.of("warn")[0], /^Não consegui ler .*memoria\.json: /);
  assert.equal(s.data.blocks.length, 2, "os dois blocos de exemplo");
  clearTimeout(s.timer);

  const d2 = tmpDir("memoria-store-");
  fs.writeFileSync(path.join(d2, "memoria.json"), JSON.stringify({ blocks: [{ id: "solto00001", name: "Solto", color: "lilas" }] }));
  const s2 = new Store(d2, fakeLog());
  assert.deepEqual(s2.data.pages, []);
  assert.deepEqual(s2.data.categories, []);
});

test("a cor do app que não é mais da paleta e não tem uma perto sai do arquivo", () => {
  const { store } = house((d) => {
    d.app = { accent: "cor-que-nao-existe" };
  });
  assert.equal("accent" in store.data.app, false);
  clearTimeout(store.timer);
});

test("gravar: sem conseguir (a pasta no lugar do arquivo) avisa no log e não derruba o app", () => {
  const dir = tmpDir("memoria-store-");
  fs.mkdirSync(path.join(dir, "memoria.json"));
  const log = fakeLog();
  const s = new Store(dir, log);
  assert.match(log.of("warn")[0], /Não consegui ler/);
  s.flush({ version: false });
  assert.match(log.of("error").at(-1), /^Não consegui salvar .*memoria\.json: /);
});

test("versões anteriores: ficam as 60 mais novas; sem a pasta, avisa e segue", () => {
  const { dir, store, log } = house();
  store.flush({ version: false });
  const vdir = path.join(dir, "versoes");
  fs.mkdirSync(vdir);
  for (let i = 0; i < 62; i++) fs.writeFileSync(path.join(vdir, `memoria-20200101-${String(i).padStart(6, "0")}-auto.json`), "{}");
  const nome = store.version("teste", true);
  const todas = fs.readdirSync(vdir).sort();
  assert.equal(todas.length, 60);
  assert.ok(todas.includes(nome));
  assert.ok(!todas.includes("memoria-20200101-000000-auto.json"), "as mais velhas saíram");
  assert.equal(store.version("auto"), null, "menos de 10 minutos depois: nada");

  const outra = house();
  fs.writeFileSync(path.join(outra.dir, "versoes"), "um arquivo no lugar da pasta");
  outra.store.flush({ version: false });
  assert.equal(outra.store.version("teste", true), null);
  assert.match(outra.log.of("warn").at(-1), /^Não consegui guardar uma versão: /);
  assert.deepEqual(log.of("error"), []);
});
