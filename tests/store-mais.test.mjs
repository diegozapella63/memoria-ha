// Os dados da casa (memoria/rootfs/app/lib/store.js), os casos de canto: o que o Store recusa e diz por quê, um arquivo
// de backup estragado ou de outra versão, o arquivo que não abre ou não grava, e as Versões anteriores (as 3 últimas).
// Uma casa inventada (Ana e Beto).
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { Store, normalize, MAX_TEXT } from "../memoria/rootfs/app/lib/store.js";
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
/** O limite: a frase inteira, com o código dela (a tela mostra a frase sozinha). */
const cheio = (fn, msg) => assert.throws(fn, { code: "limite", message: msg });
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
  // 1.119.0: os ajustes de um bloco que outro aparelho apagou (antes, nascia um «Novo bloco»)
  const n = store.data.blocks.length;
  assert.throws(() => store.saveBlock({ id: "naoexiste01", color: "azul" }), (e) => e.code === "gone" && e.message === "Este bloco foi apagado em outro aparelho");
  assert.equal(store.data.blocks.length, n);
});

test("blocos demais: o 201º é recusado", () => {
  const { store } = house((d) => {
    for (let i = d.blocks.length; i < 200; i++) d.blocks.push({ id: `bloco${String(i).padStart(6, "0")}`, name: `Bloco ${i}` });
  });
  assert.equal(store.data.blocks.length, 200);
  // 1.120.0: diz o limite (os arquivados contam) e o que fazer; dizia só «blocos demais»
  cheio(() => store.saveBlock({ name: "Mais um da Ana" }), "Você já tem 200 blocos, o máximo. Apague um para criar outro.");
  store.saveBlock({ id: "bloco000150", archived: true });
  cheio(() => store.saveBlock({ name: "Mais um da Ana" }), "Você já tem 200 blocos, o máximo. Apague um arquivado para criar outro.");
  store.deleteBlock("bloco000150");
  assert.equal(store.saveBlock({ name: "Mais um da Ana" }).name, "Mais um da Ana");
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
  recusa(() => store.savePage(null), "folha inválida");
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

test("revisão: só os horários, o tempo ou o bloco não mudam a hora do texto; quem está escrevendo não leva conflito falso", () => {
  const { store } = house();
  const p = store.savePage({ block: "mercado0001", text: "Feira da Ana" });
  const base = p.updated;
  const t0 = Date.now;
  Date.now = () => base + 60000; // um minuto depois, outro aparelho (ou o CorrerIA) muda só os horários e o bloco
  try {
    assert.equal(store.savePage({ id: p.id, times: ["08:00"], dur: 30 }).updated, base);
    assert.equal(store.savePage({ id: p.id, block: "ideias00001" }).updated, base);
    // a tela que estava escrevendo, com a base de antes: salva, sem conflito (antes, o texto dela virava folha nova)
    const salva = store.savePage({ id: p.id, block: "ideias00001", text: "Feira da Ana e do Beto", base });
    assert.equal(salva.text, "Feira da Ana e do Beto");
    assert.deepEqual([salva.times, salva.dur, salva.updated], [["08:00"], 30, base + 60000], "os horários ficam; o texto mudou: a hora nova");
    // e o texto mudado em outro aparelho continua sendo conflito
    assert.throws(() => store.savePage({ id: p.id, text: "versão velha", base }), (e) => e.code === "conflict");
  } finally {
    Date.now = t0;
  }
});

test("1.119.0: duas pessoas na mesma folha: linhas diferentes se juntam; a mesma linha é conflito; apagada no meio, a tela fica sabendo", () => {
  const { store } = house();
  const p = store.savePage({ block: "mercado0001", text: "Feira\n☐ Pão\n☐ Leite" });
  const [base, antes] = [p.updated, p.text];
  const ana = store.savePage({ id: p.id, text: "Feira da Ana\n☐ Pão\n☐ Leite", base, antes }).updated;
  assert.ok(ana > base, "a versão é sempre maior que a de antes, também no mesmo instante");
  assert.equal(store.savePage({ id: p.id, text: "Feira\n☐ Pão\n☐ Leite integral", base, antes }).text, "Feira da Ana\n☐ Pão\n☐ Leite integral");
  const conflito = (e) => e.code === "conflict" && e.page.id === p.id;
  assert.throws(() => store.savePage({ id: p.id, text: "Feira do Beto\n☐ Pão\n☐ Leite", base, antes }), conflito);
  assert.throws(() => store.savePage({ id: p.id, text: "Feira\n☐ Pão\n☐ Leite\nx", base }), conflito, "uma tela aberta antes da atualização não diz de onde partiu");
  store.savePage({ id: p.id, text: `${antes}\n${"x".repeat(MAX_TEXT - 100)}`, base, antes });
  assert.throws(() => store.savePage({ id: p.id, text: `${"y".repeat(100)}\n${antes}`, base, antes }), conflito, "as duas juntas não cabem numa folha");
  store.deletePage(p.id);
  assert.throws(() => store.savePage({ id: p.id, block: "mercado0001", text: "x", base, antes }), (e) => e.code === "gone");
  // o Desfazer (sem o antes) cria de novo, com o mesmo id e tudo o que a tela tinha
  const volta = store.savePage({ id: p.id, block: "mercado0001", text: antes, created: p.created, times: ["07:00"], dur: 60 });
  assert.deepEqual([volta.id, volta.created, volta.times, volta.dur], [p.id, p.created, ["07:00"], 60]);
});

test("1.119.0: as partes de um texto repartido ficam em ordem, também com o relógio do aparelho adiantado", () => {
  const { store } = house();
  const t0 = Date.now;
  Date.now = () => 1800000000000;
  try {
    const partes = ["a", "b", "c"].map((text, i) => store.savePage({ block: "mercado0001", text, created: 1800000000500 + i }));
    assert.deepEqual(partes.map((p) => p.created), [1800000000000, 1800000000001, 1800000000002]);
  } finally {
    Date.now = t0;
  }
});

test("1.119.0: marcar uma caixa da folha: só a linha, sobre o texto daqui", () => {
  const { store } = house();
  const p = store.savePage({ block: "mercado0001", text: "☐ Pão\n☐ Leite" });
  store.savePage({ id: p.id, text: "Feira\n☐ Pão\n☑ Leite" }); // outra pessoa, no meio
  assert.equal(store.checkLine(p.id, 0, "Pão", true).text, "Feira\n☑ Pão\n☑ Leite");
  assert.equal(store.checkLine(p.id, 1, "Leite", false).text, "Feira\n☑ Pão\n☐ Leite");
  const antes = store.page(p.id).updated;
  assert.equal(store.checkLine(p.id, 1, "Pão", true).updated, antes, "já estava marcada");
  assert.throws(() => store.checkLine(p.id, 1, "Bolo", true), (e) => e.code === "changed" && e.page.id === p.id && e.message === "Esta linha mudou em outro aparelho. Marque de novo.");
  assert.throws(() => store.checkLine("naoexiste01", 0, "Pão"), (e) => e.code === "gone");
  recusa(() => store.checkLine(p.id, "0", "Pão"), "linha inválida");
  recusa(() => store.checkLine(p.id, 0, null), "linha inválida");
});

test("1.119.0: o Desfazer do Apagar bloco: ele volta com as folhas e as marcas do Agora", () => {
  const { store } = house();
  const cat = store.saveCategory({ name: "Festas" });
  const b = store.saveBlock({ name: "Festa da Ana", category: cat.id, periods: ["noite"] });
  const p = store.savePage({ block: b.id, text: "☐ Bolo", times: ["18:00"], dur: 60 });
  store.saveMarks(p.id, "2026-11-08T18:00", ["Bolo"]);
  const [bloco, folha] = JSON.parse(JSON.stringify([b, p]));
  store.deleteBlock(b.id);
  assert.deepEqual([store.block(b.id), store.page(p.id), (store.data.marks || {})[p.id]], [undefined, undefined, undefined]);
  const volta = store.restaurar(b.id);
  assert.deepEqual([volta.block, volta.pages, volta.marks], [bloco, [folha], { [p.id]: { at: "2026-11-08T18:00", lines: ["Bolo"] } }]);
  assert.deepEqual([store.block(b.id), store.page(p.id), store.data.marks[p.id].lines], [bloco, folha, ["Bolo"]]);
  recusa(() => store.restaurar(b.id), /^Não dá mais para trazer de volta/);
  // a categoria apagada no meio: volta sem ela; sem nenhuma marca, nada muda nas outras
  store.saveMarks(p.id, "2026-11-08T18:00", []);
  store.deleteBlock(b.id);
  store.deleteCategory(cat.id);
  assert.equal("category" in store.restaurar(b.id).block, false);
  // 1.128.0: todos os dos últimos 30 dias (guardados.test.mjs), também depois de um backup; com o Começar do zero, nenhum
  const seis = Array.from({ length: 6 }, (_, i) => store.saveBlock({ name: `Bloco ${i}` }).id);
  for (const id of seis) store.deleteBlock(id);
  assert.equal(store.restaurar(seis[0]).block.name, "Bloco 0");
  for (let i = store.data.blocks.length; i < 200; i++) store.saveBlock({ name: `Cheio ${i}` });
  cheio(() => store.restaurar(seis[1]), "Você já tem 200 blocos, o máximo. Apague um para criar outro.");
  store.replaceAll(casa());
  assert.equal(store.restaurar(seis[5]).block.name, "Bloco 5");
  store.erase();
  recusa(() => store.restaurar(seis[4]), /^Não dá mais/);
});

test("revisão: a folha grande demais é recusada com o porquê, e não cortada calada", () => {
  const { store } = house();
  const p = store.savePage({ block: "mercado0001", text: "x".repeat(MAX_TEXT) });
  assert.equal(p.text.length, MAX_TEXT, "o máximo cabe");
  recusa(() => store.savePage({ id: p.id, text: "y".repeat(MAX_TEXT + 1) }), `A folha ficaria grande demais (${MAX_TEXT + 1} letras; o máximo é ${MAX_TEXT}). Crie outra folha.`);
  assert.equal(store.page(p.id).text, "x".repeat(MAX_TEXT), "a de antes fica");
  recusa(() => store.savePage({ block: "mercado0001", text: "z".repeat(MAX_TEXT + 5) }), /grande demais/);
});

test("revisão: Marcar no Agora, uma linha sobre as marcas daqui (a da ferramenta, posta no meio, fica)", () => {
  const { store } = house();
  const at = "2026-11-08T09:00";
  store.saveMarks("pg000000002", at, ["Carvão"]); // a ferramenta marcar_no_agora
  // a tela, que ainda não ouviu a do Carvão, marca o Sal grosso: antes mandava só [Sal grosso] e o Carvão saía
  assert.deepEqual(store.markLine("pg000000002", at, "  Sal   grosso "), { at, lines: ["Carvão", "Sal grosso"] });
  assert.deepEqual(store.markLine("pg000000002", at, "Carvão", false), { at, lines: ["Sal grosso"] });
  assert.equal(store.markLine("pg000000002", at, "Sal grosso", false), null, "nenhuma marcada: sem marcas");
  // outro horário da folha começa limpo
  store.markLine("pg000000002", at, "Carvão");
  assert.deepEqual(store.markLine("pg000000002", "2026-11-09T09:00", "Pão"), { at: "2026-11-09T09:00", lines: ["Pão"] });
  recusa(() => store.markLine("pg000000002", at, 3), "linha inválida");
  recusa(() => store.markLine("naoexiste01", at, "Pão"), "a folha não existe mais");
  clearTimeout(store.timer);
});

test("folhas demais: a de número 20001 é recusada", () => {
  const { store } = house();
  const extra = Array.from({ length: 20000 - store.data.pages.length }, (_, i) => ({ id: `p${i}`, block: "mercado0001", text: "", times: [] }));
  store.data.pages.push(...extra);
  cheio(() => store.savePage({ block: "mercado0001", text: "Mais uma" }), "Você já tem 20 mil folhas, o máximo. Apague uma para criar outra.");
});

test("marcas do Agora: o horário e as linhas que não servem", () => {
  const { store } = house();
  recusa(() => store.saveMarks("naoexiste01", "2026-11-08T09:00", []), "a folha não existe mais");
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

/** Os arquivos da pasta: os nomes, sem o memoria.json.ilegivel-<data> (a data muda), que vira «ilegivel». */
const arquivos = (dir) => fs.readdirSync(dir).map((f) => (/^memoria\.json\.ilegivel-\d{8}-\d{6}$/.test(f) ? "ilegivel" : f)).sort();

test("revisão: o arquivo que não abre nunca vira a casa de exemplo; sem versão boa, a casa abre vazia e nada é gravado por cima", () => {
  const dir = tmpDir("memoria-store-");
  fs.writeFileSync(path.join(dir, "memoria.json"), '{"blocks": [{"id": "cortado'); // cortado no meio da gravação
  const log = fakeLog();
  const s = new Store(dir, log);
  assert.match(log.of("warn")[0], /^Não consegui ler .*memoria\.json: .*Nenhuma versão anterior abre: nada é gravado por cima até restaurar um backup, importar ou começar do zero\.$/);
  assert.deepEqual([s.data.blocks, s.data.pages], [[], []], "nada do exemplo (Diário, Rascunhos)");
  assert.deepEqual(s.data.app, {}, "nem as opções de uma casa nova (sensor, controle por pessoa, Tela cheia)");
  s.saveBlock({ name: "Ana" });
  s.flush();
  assert.deepEqual(arquivos(dir), ["memoria.json"]);
  assert.equal(fs.readFileSync(path.join(dir, "memoria.json"), "utf8"), '{"blocks": [{"id": "cortado', "o arquivo ruim, inteiro");
  // Restaurar um backup: a casa dele entra, e o arquivo ruim fica guardado ao lado
  s.replaceAll(casa(), "antes-de-restaurar");
  assert.deepEqual(arquivos(dir), ["ilegivel", "memoria.json"], "nem virou versão");
  const guardado = fs.readdirSync(dir).find((f) => f.startsWith("memoria.json.ilegivel-"));
  assert.equal(fs.readFileSync(path.join(dir, guardado), "utf8"), '{"blocks": [{"id": "cortado', "inteiro");
  // abre de novo: a casa do backup, sem aviso
  const log2 = fakeLog();
  assert.equal(new Store(dir, log2).data.blocks.length, 4);
  assert.deepEqual(log2.of("warn"), []);
});

test("revisão: o Começar do zero no arquivo que não abre: o app recomeça e volta a gravar", () => {
  const dir = tmpDir("memoria-store-");
  fs.writeFileSync(path.join(dir, "memoria.json"), "{ estragado");
  const s = new Store(dir, fakeLog());
  s.erase();
  assert.deepEqual(arquivos(dir), ["ilegivel", "memoria.json"]);
  s.saveBlock({ name: "Ana" });
  s.flush({ version: false });
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(dir, "memoria.json"), "utf8")).blocks.map((b) => b.name), ["Ana"]);
});

test("revisão: o arquivo que não abre: a casa volta pela versão anterior mais nova que abre", () => {
  const { dir, store } = house();
  store.flush({ version: false });
  const vdir = path.join(dir, "versoes");
  fs.mkdirSync(vdir);
  const velha = casa();
  velha.blocks = velha.blocks.slice(0, 1);
  velha.app = { hand: true, owners_off: true };
  fs.writeFileSync(path.join(vdir, "memoria-20261101-100000-auto.json"), JSON.stringify(velha));
  fs.writeFileSync(path.join(vdir, "memoria-20261102-100000-auto.json"), JSON.stringify(casa()));
  fs.writeFileSync(path.join(vdir, "memoria-20261103-100000-auto.json"), "{ também estragada");
  fs.writeFileSync(path.join(vdir, "memoria-20261104-100000-auto.json"), "{}");
  fs.writeFileSync(path.join(dir, "memoria.json"), "");
  const log = fakeLog();
  const s = new Store(dir, log);
  assert.match(log.of("warn")[0], /Abri a versão anterior memoria-20261102-100000-auto\.json\.$/);
  assert.deepEqual(s.data.blocks.map((b) => b.name), ["Mercado", "Reforma da cozinha", "Inglês", "Ideias soltas"]);
  assert.equal(s.data.pages.length, 6);
  assert.equal("sensor" in s.data.app, false, "a casa de antes, sem as opções de casa nova");
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(dir, "memoria.json"), "utf8")).blocks.length, 4, "já salva");
  assert.equal(fs.readdirSync(vdir).length, 4, "o arquivo ruim não virou versão (tiraria uma boa)");
  // nenhuma versão abre: a casa vazia
  const d2 = tmpDir("memoria-store-");
  fs.mkdirSync(path.join(d2, "versoes"));
  fs.writeFileSync(path.join(d2, "versoes", "memoria-20261101-100000-auto.json"), "{ estragada");
  fs.writeFileSync(path.join(d2, "memoria.json"), "{ estragado");
  const log2 = fakeLog();
  assert.deepEqual(new Store(d2, log2).data.blocks, []);
  assert.match(log2.of("warn")[0], /Nenhuma versão anterior abre: /);
});

test("revisão: só a casa sem o arquivo é casa nova; um arquivo que não é o do MemorIA ou sem os blocos não derruba", () => {
  for (const ruim of ["null", "42", '"texto"', "[1, 2]"]) {
    const dir = tmpDir("memoria-store-");
    fs.writeFileSync(path.join(dir, "memoria.json"), ruim);
    const log = fakeLog();
    const s = new Store(dir, log);
    assert.match(log.of("warn")[0], /: não é um arquivo do MemorIA\./, ruim);
    assert.deepEqual(s.data.blocks, [], ruim);
    assert.deepEqual(arquivos(dir), ["memoria.json"], ruim);
  }
  // um objeto sem os blocos (antes: TypeError em seed.blocks, e o app caía ao abrir)
  const d2 = tmpDir("memoria-store-");
  fs.writeFileSync(path.join(d2, "memoria.json"), JSON.stringify({ app: { hand: true } }));
  const s2 = new Store(d2, fakeLog());
  assert.deepEqual([s2.data.blocks, s2.data.pages, s2.data.app], [[], [], { hand: true }]);
  // um arquivo sem folhas abre sem folhas
  const d3 = tmpDir("memoria-store-");
  fs.writeFileSync(path.join(d3, "memoria.json"), JSON.stringify({ blocks: [{ id: "solto00001", name: "Solto", color: "lilas" }] }));
  const s3 = new Store(d3, fakeLog());
  assert.deepEqual(s3.data.pages, []);
  assert.deepEqual(s3.data.categories, []);
  // sem o arquivo: a casa nova, com o exemplo
  assert.deepEqual(new Store(tmpDir("memoria-store-"), fakeLog()).data.blocks.map((b) => b.name), ["Diário", "Rascunhos"]);
});

test("revisão: sem conseguir guardar o arquivo que não abre, nada é salvo por cima dele (e tenta de novo a cada vez)", () => {
  const dir = tmpDir("memoria-store-");
  fs.writeFileSync(path.join(dir, "memoria.json"), "{ estragado");
  fs.mkdirSync(path.join(dir, "versoes"));
  fs.writeFileSync(path.join(dir, "versoes", "memoria-20261101-100000-auto.json"), JSON.stringify({ ...casa(), blocks: [], pages: [] }));
  const copia = fs.copyFileSync;
  const move = fs.renameSync;
  fs.copyFileSync = () => {
    throw Object.assign(new Error("sem permissão"), { code: "EACCES" });
  };
  fs.renameSync = (a, b) => {
    if (String(a).endsWith("memoria.json")) throw Object.assign(new Error("ocupado"), { code: "EBUSY" });
    return move(a, b);
  };
  let s;
  const log = fakeLog();
  try {
    s = new Store(dir, log);
    assert.match(log.of("warn")[0], /Não deu para guardar uma cópia dele: nada é salvo por cima\./);
    assert.match(log.of("error")[0], /^Não consegui salvar .*memoria\.json: o arquivo que não abre ainda não foi guardado\. Tento de novo a cada 30 segundos\.$/);
    s.saveBlock({ name: "Ana" });
    s.flush();
    assert.equal(fs.readFileSync(path.join(dir, "memoria.json"), "utf8"), "{ estragado", "o ruim continua lá, inteiro");
    assert.equal(s.version("teste", true), null, "nem vira versão");
  } finally {
    fs.copyFileSync = copia;
    fs.renameSync = move;
  }
  // deu para guardar: agora salva
  s.flush();
  assert.equal(s.timer, null);
  assert.deepEqual(arquivos(dir), ["ilegivel", "memoria.json", "versoes", "voltou.json"]);
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(dir, "memoria.json"), "utf8")).blocks.map((b) => b.name), ["Ana"]);
});

test("a cor do app que não é mais da paleta e não tem uma perto sai do arquivo", () => {
  const { store } = house((d) => {
    d.app = { accent: "cor-que-nao-existe" };
  });
  assert.equal("accent" in store.data.app, false);
  clearTimeout(store.timer);
});

test("gravar: sem conseguir (uma pasta no lugar do arquivo temporário) avisa no log e não derruba o app", () => {
  const { dir, store, log } = house();
  fs.mkdirSync(path.join(dir, "memoria.json.tmp"));
  store.flush({ version: false });
  assert.match(log.of("error").at(-1), /^Não consegui salvar .*memoria\.json: /);
  clearTimeout(store.timer);
});

test("revisão: uma pasta no lugar do memoria.json (não abre, nem dá para copiar) é movida para o lado", () => {
  const dir = tmpDir("memoria-store-");
  fs.mkdirSync(path.join(dir, "memoria.json"));
  fs.writeFileSync(path.join(dir, "memoria.json", "dentro.txt"), "da Ana");
  fs.mkdirSync(path.join(dir, "versoes"));
  fs.writeFileSync(path.join(dir, "versoes", "memoria-20261101-100000-auto.json"), JSON.stringify(casa()));
  const log = fakeLog();
  const s = new Store(dir, log);
  assert.match(log.of("warn")[0], /^Não consegui ler .*memoria\.json: .*Ele ficou guardado em memoria\.json\.ilegivel-/);
  assert.equal(s.data.blocks.length, 4);
  assert.deepEqual(arquivos(dir), ["ilegivel", "memoria.json", "versoes", "voltou.json"]);
  const guardada = fs.readdirSync(dir).find((f) => f.startsWith("memoria.json.ilegivel-"));
  assert.equal(fs.readFileSync(path.join(dir, guardada, "dentro.txt"), "utf8"), "da Ana");
  assert.ok(fs.statSync(path.join(dir, "memoria.json")).isFile());
});

test("versões anteriores: ficam as 3 automáticas e as 3 de antes (o PADROES.md); sem a pasta, avisa e segue", () => {
  const { dir, store, log } = house();
  store.flush({ version: false });
  const vdir = path.join(dir, "versoes");
  fs.mkdirSync(vdir);
  for (let i = 0; i < 62; i++) fs.writeFileSync(path.join(vdir, `memoria-20200101-${String(i).padStart(6, "0")}-auto.json`), "{}");
  for (const [i, m] of ["antes-de-apagar", "antes-de-importar", "antes-de-restaurar", "antes-de-importar"].entries()) {
    fs.writeFileSync(path.join(vdir, `memoria-2020010${i + 2}-120000-${m}.json`), "{}");
  }
  const nome = store.version("teste", true);
  const todas = fs.readdirSync(vdir).sort();
  const autos = todas.filter((f) => f.endsWith("-auto.json"));
  assert.deepEqual(autos, ["memoria-20200101-000059-auto.json", "memoria-20200101-000060-auto.json", "memoria-20200101-000061-auto.json"],
    "das automáticas, as 3 mais novas");
  assert.deepEqual(todas.filter((f) => !f.endsWith("-auto.json")),
    ["memoria-20200104-120000-antes-de-restaurar.json", "memoria-20200105-120000-antes-de-importar.json", nome],
    "das de antes, as 3 mais novas; a nova entra");
  store.lastVersion = 0;
  const auto = store.version("auto");
  const depois = fs.readdirSync(vdir).sort();
  assert.ok(depois.includes(auto));
  assert.equal(depois.filter((f) => !f.endsWith("-auto.json")).length, 3, "uma automática nunca tira a de antes");
  assert.equal(depois.filter((f) => f.endsWith("-auto.json")).length, 3);
  assert.equal(store.version("auto"), null, "menos de 10 minutos depois: nada");

  const outra = house();
  fs.writeFileSync(path.join(outra.dir, "versoes"), "um arquivo no lugar da pasta");
  outra.store.flush({ version: false });
  assert.equal(outra.store.version("teste", true), null);
  assert.match(outra.log.of("warn").at(-1), /^Não consegui guardar uma versão: /);
  assert.deepEqual(log.of("error"), []);
});
