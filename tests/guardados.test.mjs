// 1.128.0 (as ideias do MemorIA; o dono: "pode ir dai para as ideias do memoria"): os Apagados dos últimos 30 dias, as Versões
// desta folha e o Criar backup sozinho. Uma casa inventada (Ana e Beto).
import { after, describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { APAGADOS, FOLHAS, GUARDA, Guardados, MAX_ITENS, MAX_LETRAS } from "../memoria/rootfs/app/lib/guardados.js";
import { Store, intocada } from "../memoria/rootfs/app/lib/store.js";
import { Backups, MAX_BACKUPS } from "../memoria/rootfs/app/lib/data.js";
import { casa } from "./fixtures/casa.mjs";
import { fakeLog, tmpDir } from "./_helpers.mjs";
import { ate, fechar, ligar } from "./_servidor.mjs";

after(fechar);
const HORA = 3600000;
const DIA = 24 * HORA;
const T0 = new Date(2026, 11, 25, 9, 0).getTime();

/** A casa inventada num Store, com o relógio dos guardados na mão. */
function abre(dir = tmpDir(), dados = casa(Date.now())) {
  if (dados) fs.writeFileSync(path.join(dir, "memoria.json"), JSON.stringify(dados));
  const log = fakeLog();
  const store = new Store(dir, log);
  const hora = { anda: 0 };
  store.guardados.agora = () => Date.now() + hora.anda;
  return { dir, log, store, hora, lista: () => store.guardados.lista(store.data) };
}
const diz = (fn) => {
  try {
    fn();
  } catch (err) {
    return [err.code, err.message];
  }
  return null;
};

describe("Apagados", () => {
  it("a folha e o bloco voltam como estavam, com os horários e o que estava marcado, também depois de reabrir o app", () => {
    const { dir, store, lista } = abre();
    const bloco = store.saveBlock({ name: "Festa da Ana", color: "rosa", periods: ["noite"] });
    const folha = store.savePage({ block: bloco.id, text: "☐ Bolo [da padaria](https://exemplo.com.br)\n☐ Velas", times: ["18:00"], dur: 60 });
    const outra = store.savePage({ block: bloco.id, text: "Convidados" });
    store.saveMarks(folha.id, "2026-12-25T18:00", ["Velas"]);
    const antes = structuredClone([bloco, folha, outra]);
    store.deletePage(folha.id);
    store.deleteBlock(bloco.id);
    assert.deepEqual(lista().map(({ em, ...x }) => x), [
      { id: bloco.id, tipo: "bloco", nome: "Festa da Ana", bloco: "Festa da Ana", folhas: 1 },
      { id: folha.id, tipo: "folha", nome: "☐ Bolo da padaria", bloco: "Festa da Ana", folhas: 1 },
    ]);
    store.flush();
    const s2 = abre(dir, null).store;
    assert.deepEqual(diz(() => s2.restaurar(folha.id)), ["invalid_format", "O bloco “Festa da Ana” também foi apagado. Traga o bloco de volta antes."]);
    assert.deepEqual(s2.restaurar(bloco.id), { block: antes[0], pages: [antes[2]], marks: {} });
    const volta = s2.restaurar(folha.id);
    assert.deepEqual([volta.block.id, volta.pages, volta.marks], [bloco.id, [antes[1]], { [folha.id]: { at: "2026-12-25T18:00", lines: ["Velas"] } }]);
    assert.deepEqual(s2.data.marks[folha.id].lines, ["Velas"]);
    assert.deepEqual(s2.guardados.lista(s2.data), []);
    assert.match(diz(() => s2.restaurar(folha.id))[1], /^Não dá mais para trazer de volta\. /);
    s2.flush();
    assert.deepEqual(s2.guardados.itens, [], "o que voltou sai do arquivo");
  });

  it("a folha em branco não entra; a de um bloco que saiu de vez traz o bloco; 30 dias depois, nada", () => {
    const { store, hora, lista } = abre();
    const bloco = store.saveBlock({ name: "Viagem", color: "azul", category: store.saveCategory({ name: "Passeios" }).id });
    const branca = store.savePage({ block: bloco.id, text: " " });
    const horario = store.savePage({ block: bloco.id, text: "", times: ["07:00"] });
    const mala = store.savePage({ block: bloco.id, text: "Mala" });
    store.deletePage(branca.id);
    store.deletePage(horario.id);
    assert.deepEqual(lista().map((x) => x.nome), ["Folha em branco"], "sem texto, mas com o horário");
    store.deleteBlock(bloco.id);
    assert.equal(store.deletePage("naoexiste1"), false);
    hora.anda = 10 * DIA;
    store.guardados.itens = store.guardados.itens.filter((x) => x.tipo === "folha"); // o bloco saiu da lista (o limite dela)
    store.data.categories = [];
    const volta = store.restaurar(horario.id);
    assert.deepEqual([volta.block.name, volta.block.color, volta.block.id, "category" in volta.block, volta.pages[0].times], ["Viagem", "azul", bloco.id, false, ["07:00"]]);
    assert.equal(store.page(mala.id), undefined);
    store.deletePage(horario.id);
    hora.anda = 41 * DIA;
    assert.deepEqual(lista(), []);
    store.flush();
    store.flush();
    assert.equal(JSON.parse(fs.readFileSync(path.join(store.guardados.dir, APAGADOS), "utf8")).itens.length, 0);
  });

  it("os limites da casa: 200 blocos e 20 mil folhas", () => {
    const { store } = abre();
    const bloco = store.saveBlock({ name: "Festa" });
    const folha = store.savePage({ block: bloco.id, text: "Bolo" });
    store.deletePage(folha.id);
    const muitas = Array.from({ length: 20000 - store.data.pages.length }, (_, i) => ({ id: `cheia${i}`, block: bloco.id, text: "x", times: [], created: 1, updated: 1 }));
    store.data.pages.push(...muitas);
    assert.deepEqual(diz(() => store.restaurar(folha.id)), ["limite", "Você já tem 20 mil folhas, o máximo. Apague uma para criar outra."]);
    store.deleteBlock(bloco.id);
    while (store.data.blocks.length < 200) store.saveBlock({ name: "Cheio" });
    assert.deepEqual(diz(() => store.restaurar(bloco.id)), ["limite", "Você já tem 200 blocos, o máximo. Apague um para criar outro."]);
  });

  it("importar e restaurar não mexem na lista; o Começar do zero a esvazia", () => {
    const { store, lista } = abre();
    const id = store.data.pages[0].id;
    store.deletePage(id);
    store.replaceAll({ ...store.data, pages: [] }, "antes-de-importar");
    assert.equal(lista().length, 1);
    store.erase();
    assert.deepEqual([lista(), store.guardados.folhas.size, store.guardados.sujos.size], [[], 0, 0]);
  });

  it("a lista tem 300 itens e 5 milhões de letras, no máximo; o mais novo sempre entra", () => {
    const g = new Guardados(tmpDir(), fakeLog(), { agora: () => T0 });
    const bloco = { id: "b00001", name: "Mercado" };
    const apaga = (id, text) => g.apagou("folha", bloco, [{ id, text }]);
    for (let i = 0; i < MAX_ITENS + 5; i++) apaga(`p${i}`, "x");
    assert.deepEqual([g.itens.length, g.itens[0].folhas[0].id], [MAX_ITENS, `p${MAX_ITENS + 4}`]);
    apaga("grande1", "x".repeat(MAX_LETRAS - 10));
    assert.equal(g.itens.length, 11);
    apaga("grande2", "x".repeat(MAX_LETRAS + 1));
    assert.deepEqual(g.itens.map((x) => x.folhas[0].id), ["grande2"]);
    g.apagou("folha", undefined, [{ id: "p1", text: "x" }]);
    assert.equal(g.itens.length, 1);
  });

  it("um arquivo que não abre ou com itens estranhos recomeça só no que está ruim; não gravar vai para o log", () => {
    const dir = tmpDir();
    fs.writeFileSync(path.join(dir, APAGADOS), "{não é json");
    fs.writeFileSync(path.join(dir, FOLHAS), JSON.stringify({ folhas: { p1: [{ em: 5, text: "boa" }, { em: "x" }], p2: "nada", p3: [null] } }));
    const log = fakeLog();
    const g = new Guardados(dir, log);
    assert.match(JSON.stringify(log.lines), /Não consegui ler .*apagados\.json/);
    assert.deepEqual([g.itens, [...g.folhas]], [[], [["p1", [{ em: 5, text: "boa" }]]]]);
    fs.writeFileSync(path.join(dir, APAGADOS), JSON.stringify({ itens: [null, { em: 1 }, { em: 1, tipo: "folha", bloco: { id: "b" }, folhas: [] }] }));
    fs.writeFileSync(path.join(dir, FOLHAS), JSON.stringify({ folhas: 3 }));
    const g2 = new Guardados(dir, log);
    assert.deepEqual([g2.itens, g2.folhas.size], [[], 0]);
    g2.dir = path.join(dir, "nao", "existe");
    g2.zerar();
    assert.equal(g2.sujos.size, 0, "nada a apagar");
    g2.apagou("folha", { id: "b1", name: "Mercado" }, [{ id: "p1", text: "Pão" }]);
    g2.vaiMudar({ id: "p1", text: "Pão", updated: 1 }, true);
    g2.gravar();
    assert.match(JSON.stringify(log.lines.at(-1)), /Não consegui gravar/);
    assert.equal(g2.sujos.size, 2, "fica para a próxima");
  });
});

describe("Versões desta folha", () => {
  it("o texto de antes fica guardado quando a folha muda depois de uma hora parada; voltar guarda o de agora", () => {
    const { store, hora } = abre();
    const p = store.savePage({ block: store.data.blocks[0].id, text: "Bolo\nFarinha\nOvos\nFermento" });
    const muda = (text, espera) => {
      hora.anda += espera;
      store.savePage({ id: p.id, text }).updated = Date.now() + hora.anda;
    };
    muda("Bolo\nFarinha\nOvos\nFermento\nCanela", 10 * 60000);
    assert.deepEqual(store.versoesDaFolha(p.id), [], "ninguém parou de escrever");
    store.savePage({ id: p.id, times: ["08:00"] });
    muda("Bolo", 2 * HORA);
    muda("Bolo\nFarinha", 60000);
    const [v, ...mais] = store.versoesDaFolha(p.id);
    assert.deepEqual([v.text, mais], ["Bolo\nFarinha\nOvos\nFermento\nCanela", []]);
    const volta = store.voltarFolha(p.id, v.em);
    assert.deepEqual([volta.text, volta.times], ["Bolo\nFarinha\nOvos\nFermento\nCanela", ["08:00"]], "só o texto");
    assert.deepEqual(store.versoesDaFolha(p.id).map((x) => x.text), ["Bolo\nFarinha"], "o de agora ficou guardado, e a igual à folha não aparece");
    assert.equal(diz(() => store.voltarFolha(p.id, 123))[0], "not_found");
    assert.equal(diz(() => store.versoesDaFolha("naoexiste1"))[0], "gone");
  });

  it("ficam as 5 últimas, a repetida uma vez só; a folha em branco não vira versão", () => {
    let t = T0;
    const g = new Guardados(tmpDir(), fakeLog(), { agora: () => t });
    const page = { id: "p1", text: "0", updated: T0 };
    for (let i = 1; i <= 7; i++) {
      t += 2 * HORA;
      g.vaiMudar(page);
      Object.assign(page, { text: String(i), updated: t });
    }
    assert.deepEqual(g.versoes(page).map((v) => v.text), ["6", "5", "4", "3", "2"]);
    Object.assign(page, { text: "4", updated: t + 1 });
    g.vaiMudar(page, true);
    assert.deepEqual(g.versoes({ id: "p1", text: "agora" }).map((v) => v.text), ["4", "6", "5", "3", "2"]);
    g.vaiMudar({ id: "p2", text: " \n", updated: 1 }, true);
    assert.equal(g.folhas.has("p2"), false);
  });

  it("acima de 5 milhões de letras saem as mais velhas; as de uma folha que não existe mais saem em 30 dias", () => {
    const g = new Guardados(tmpDir(), fakeLog(), { agora: () => T0 });
    const meia = "x".repeat(MAX_LETRAS / 2);
    g.vaiMudar({ id: "p1", text: meia, updated: 1000 }, true);
    g.vaiMudar({ id: "p2", text: "pequena", updated: 500 }, true);
    g.vaiMudar({ id: "p1", text: `${meia}y`, updated: 2000 }, true);
    assert.deepEqual([...g.folhas].map(([id, l]) => [id, l.map((v) => v.em)]), [["p1", [2000]]]);
    g.vaiMudar({ id: "p3", text: "de ontem", updated: T0 - DIA }, true);
    g.limpa({ blocks: [], pages: [{ id: "p1" }] });
    assert.deepEqual([...g.folhas.keys()], ["p1", "p3"]);
    g.agora = () => T0 + GUARDA;
    g.limpa({ blocks: [], pages: [] });
    assert.equal(g.folhas.size, 0);
  });
});

describe("no servidor", () => {
  it("apagar, trazer de volta e voltar a folha aparecem na tela dos outros", async () => {
    const dados = casa(Date.now());
    const s = await ligar(dados);
    const [ana, beto] = [await s.tela("u-ana"), await s.tela("u-beto")];
    await beto("bootstrap"); // a tela abre: o servidor já sabe quem é quem
    const p = dados.pages[0];
    await ana("page/delete", { page_id: p.id });
    const [x] = await beto("apagados/list");
    assert.deepEqual([x.id, x.tipo, x.bloco], [p.id, "folha", dados.blocks.find((b) => b.id === p.block).name]);
    const volta = await beto("apagados/voltar", { item_id: p.id });
    assert.equal(volta.pages[0].text, p.text);
    const aviso = await ate(() => ana.avisos.find((e) => e.kind === "block_restored"));
    assert.deepEqual([aviso.block.id, aviso.pages.map((y) => y.id)], [p.block, [p.id]]);
    assert.deepEqual(await beto("apagados/list"), []);
    await assert.rejects(beto("apagados/voltar", { item_id: p.id }), /Não dá mais para trazer de volta/);
    // a folha escrita ontem muda hoje: a versão de ontem volta
    const velha = dados.pages.find((y) => y.text.trim() && Date.now() - y.updated > HORA);
    await ana("page/save", { page: { id: velha.id, text: "Sobrou só isto" } });
    const [v] = await ana("page/versoes", { page_id: velha.id });
    assert.equal(v.text, velha.text);
    const de = await beto("page/voltar", { page_id: velha.id, em: v.em });
    assert.equal(de.text, velha.text);
    await ate(() => ana.avisos.some((e) => e.kind === "page" && e.page.id === velha.id && e.page.text === velha.text && e.quem === "Beto"));
    await assert.rejects(ana("page/voltar", { page_id: velha.id, em: 1 }), { code: "not_found" });
  });

  it("1.129.0, Criar backup sozinho: ligado de início; desligado, nada; ao ligar, um backup; ao abrir, outro quando o último fez 7 dias", async () => {
    const s = await ligar({ ...casa(Date.now()), app: { backup_auto: false } }, { env: { MEMORIA_BACKUP_MS: "20" } });
    const ana = await s.tela("u-ana");
    const zips = () => (fs.existsSync(s.share) ? fs.readdirSync(s.share).filter((f) => f.endsWith(".zip")) : []);
    assert.equal((await ana("settings/save", { app: { backup_auto: false } })).app.backup_auto, false);
    await new Promise((r) => setTimeout(r, 60));
    assert.equal(zips().length, 0, "desligado: nem ao abrir, nem ao gravar");
    assert.equal((await ana("settings/save", { app: { backup_auto: null } })).app.backup_auto, undefined, "ligado: nada guardado");
    await ate(() => zips().length === 1);
    await ana("settings/save", { app: { backup_auto: null } });
    assert.equal(zips().length, 1, "o último é de agora");
    await ate(() => !("backup_auto" in JSON.parse(fs.readFileSync(path.join(s.dir, "memoria.json"), "utf8")).app));
    const velho = (Date.now() - 7 * DIA - 60000) / 1000;
    fs.utimesSync(path.join(s.share, zips()[0]), velho, velho);
    await s.para();
    await ligar(null, { dir: s.dir, env: { MEMORIA_BACKUP_MS: "20" } });
    await ate(() => zips().length === 2);
  });

  it("1.129.2, Criar backup sozinho: com menos de 2 GB livres, espera e a lista diz; o botão cria", async () => {
    const s = await ligar(casa(Date.now()), { env: { MEMORIA_BACKUP_MS: "20", MEMORIA_LIVRE: "1999999999" } });
    const ana = await s.tela("u-ana");
    const zips = () => (fs.existsSync(s.share) ? fs.readdirSync(s.share).filter((f) => f.endsWith(".zip")) : []);
    await ana("settings/save", { app: { backup_auto: null } });
    await new Promise((r) => setTimeout(r, 60));
    assert.equal(zips().length, 0, "nem ao abrir, nem ao ligar");
    assert.equal((await ana("backups/list")).sem_espaco, true);
    await ana("backups/create");
    assert.equal(zips().length, 1);
  });
});

describe("a pasta share", () => {
  it("falta um backup sem nenhum ou com o último de mais de 7 dias; sem a pasta, não falta nada a fazer", async () => {
    const dir = path.join(tmpDir(), "memoria");
    const b = new Backups({ dir });
    assert.equal(b.falta(), true);
    await b.create(casa(Date.now()), "1.0.0");
    assert.equal(b.falta(), false);
    assert.equal(b.falta(Date.now() + 8 * DIA), true);
    assert.equal(MAX_BACKUPS, 10);
    fs.writeFileSync(path.join(dir, "arquivo"), "");
    assert.equal(new Backups({ dir: path.join(dir, "arquivo") }).falta(), false);
  });

  it("1.129.2: menos de 2 GB livres é pouco espaço; sem resposta do sistema, vale que há", () => {
    const dir = path.join(tmpDir(), "memoria");
    const com = (livre) => new Backups({ dir, livre });
    assert.equal(com(() => 2e9 - 1).semEspaco(), true);
    assert.equal(com(() => 2e9 - 1).list().sem_espaco, true);
    assert.equal(com(() => 2e9).semEspaco(), false);
    assert.equal("sem_espaco" in com(() => 2e9).list(), false);
    assert.equal(com(() => { throw new Error("ENOSYS"); }).semEspaco(), false);
    assert.equal(new Backups({ dir: path.join(dir, "nao-existe") }).semEspaco(), false);
    new Backups({ dir }).list();
    assert.equal(typeof new Backups({ dir }).livre(dir), "number", "o espaço livre de verdade");
  });

  it("um backup de antes, restaurado, não muda o Criar backup sozinho", () => {
    const { store } = abre();
    const restaura = (app) => {
      store.replaceAll({ ...casa(Date.now()), app }, "antes-de-restaurar");
      return store.data.app.backup_auto;
    };
    assert.equal(restaura({ backup_auto: false }), undefined, "ligado aqui: fica ligado");
    store.saveSettings({ app: { backup_auto: false } });
    assert.equal(restaura({}), false, "desligado aqui: fica desligado");
    store.saveSettings({ app: { backup_auto: true } });
    assert.equal(store.data.app.backup_auto, undefined, "guarda só o desligado");
  });

  it("1.129.0: a casa vazia e a que só tem os blocos de exemplo, sem ninguém ter mexido, não viram backup", () => {
    const nova = abre(tmpDir(), null).store; // sem arquivo nenhum: o app começa com os dois blocos de exemplo
    assert.equal(nova.data.blocks.length, 2);
    assert.equal(intocada(nova.data), true);
    const [b] = nova.data.blocks;
    nova.savePage({ block: b.id, text: "Feira" });
    assert.equal(intocada(nova.data), false);
    assert.equal(intocada({ blocks: [], pages: [] }), true);
    assert.equal(intocada(casa(Date.now())), false);
  });
});
