// 1.129.7, no servidor de verdade: dois itens juntados no InventarIA (o Juntar de lá). O bloco ligado ao que saiu fica com o
// que ficou, e as telas abertas sabem na hora. Antes, o bloco perdia o equipamento, e a ficha de lá, as anotações. O InventarIA
// é de mentira; a casa, inventada.
import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { casa } from "./fixtures/casa.mjs";
import { httpServer, tmpDir } from "./_helpers.mjs";
import { ligar, fechar } from "./_servidor.mjs";
import { Store } from "../memoria/rootfs/app/lib/store.js";

const responde = (res, corpo) => (res.writeHead(200, { "content-type": "application/json" }), res.end(JSON.stringify(corpo)));
let itens = [{ id: "tv", nome: "TV da sala", comodo: "sala" }, { id: "tv-2", nome: "Televisão", comodo: "sala" }];
let inv;
let app;

before(async () => {
  inv = await httpServer((req, res) => responde(res, req.url.endsWith("/comodos") ? { versao: "1.226.1", comodos: [{ id: "sala", nome: "Sala", itens: 2 }] } : { itens }));
  const dir = tmpDir("memoria-juntados-");
  fs.mkdirSync(path.join(dir, "share", "inventario"), { recursive: true });
  fs.writeFileSync(path.join(dir, "share", "inventario", "integracao.json"), JSON.stringify({ url: inv.url, chave: "chave-de-teste" }));
  const dados = casa();
  dados.app = { ...dados.app, equips_on: true, rooms_on: true };
  dados.blocks[0].equips = ["tv-2", "fogao"];
  dados.blocks[1].equips = ["tv", "tv-2"];
  delete dados.blocks[2].equips;
  app = await ligar(dados, { dir });
});
after(async () => {
  await fechar();
  if (inv) await inv.close();
});

describe("os itens juntados no InventarIA", () => {
  it("o bloco passa para quem ficou, sem repetir, e a tela aberta sabe", async () => {
    const pede = await app.tela("u-ana");
    const equips = async () => (await pede("bootstrap")).data.blocks.slice(0, 2).map((b) => b.equips);
    assert.deepEqual(await equips(), [["tv-2", "fogao"], ["tv", "tv-2"]], "os dois existem lá: nada muda");
    const antes = (await pede("bootstrap")).data.blocks[0].updated;
    itens = [{ ...itens[0], juntados: ["tv-2"] }];
    await pede("rooms/refresh");
    assert.deepEqual(await equips(), [["tv", "fogao"], ["tv"]]);
    assert.equal((await pede("bootstrap")).data.blocks[0].updated, antes, "não conta como uma mudança do bloco");
    const avisos = pede.avisos.filter((a) => a.kind === "block").map((a) => a.block.equips);
    assert.deepEqual(avisos, [["tv", "fogao"], ["tv"]]);
    await pede("rooms/refresh");
    assert.equal(pede.avisos.filter((a) => a.kind === "block").length, 2, "uma vez só");
  });

  it("sem ninguém para trocar, nada é gravado", () => {
    const s = new Store(tmpDir("memoria-troca-"), { info() {}, warn() {}, error() {} });
    s.data.blocks = [{ id: "a", name: "A", equips: ["x"] }, { id: "b", name: "B" }];
    s.save = () => assert.fail("nada mudou");
    assert.deepEqual([s.trocaEquips({ y: "z" }), s.trocaEquips({})], [[], []]);
  });
});
