// 1.129.8, no servidor de verdade: dois itens juntados no InventarIA (o Juntar de lá). O bloco ligado ao que saiu aparece no
// que ficou, e as telas abertas sabem na hora; trazido de volta lá, o item tem o bloco dele de novo (a 1.129.7 trocava o id
// no arquivo, e o bloco não voltava). O InventarIA é de mentira; a casa, inventada.
import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { casa } from "./fixtures/casa.mjs";
import { httpServer, tmpDir } from "./_helpers.mjs";
import { ligar, fechar } from "./_servidor.mjs";

const responde = (res, corpo) => (res.writeHead(200, { "content-type": "application/json" }), res.end(JSON.stringify(corpo)));
const TV = { id: "tv", nome: "TV da sala", comodo: "sala" };
const VELHA = { id: "tv-2", nome: "Televisão", comodo: "sala" };
let itens = [TV, VELHA];
let inv;
let app;
let pede;

const vistos = async () => (await pede("bootstrap")).data.blocks.slice(0, 2).map((b) => b.equips);
/** O equips do bloco n no arquivo, gravado um pouco depois da resposta. */
const noArquivo = async (n, certo, porque) => {
  const le = () => JSON.parse(fs.readFileSync(path.join(app.dir, "memoria.json"), "utf8")).blocks[n].equips || [];
  for (let i = 0; i < 60 && String(le()) !== String(certo); i++) await new Promise((r) => setTimeout(r, 50));
  assert.deepEqual(le(), certo, porque);
};
/** Os blocos que os avisos trouxeram desde a última vez; a ida e volta garante que o do último pedido já chegou. */
const avisos = async () => {
  await pede("rooms/get");
  return pede.avisos.splice(0).filter((a) => a.kind === "block").map((a) => a.block.equips);
};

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
  pede = await app.tela("u-ana");
});
after(async () => {
  await fechar();
  if (inv) await inv.close();
});

describe("os itens juntados no InventarIA", () => {
  it("o bloco aparece em quem ficou, sem repetir, e a tela aberta sabe uma vez", async () => {
    assert.deepEqual(await vistos(), [["tv-2", "fogao"], ["tv", "tv-2"]], "os dois existem lá: nada muda");
    const antes = (await pede("bootstrap")).data.blocks[0].updated;
    pede.avisos.length = 0;
    itens = [{ ...TV, juntados: ["tv-2"] }];
    await pede("rooms/refresh");
    assert.deepEqual(await vistos(), [["tv", "fogao"], ["tv"]]);
    assert.equal((await pede("bootstrap")).data.blocks[0].updated, antes, "não conta como uma mudança do bloco");
    assert.deepEqual(await avisos(), [["tv", "fogao"], ["tv"]]);
    await pede("rooms/refresh");
    assert.deepEqual(await avisos(), []);
    await noArquivo(0, ["tv-2", "fogao"], "o arquivo segue com os de antes");
    await noArquivo(1, ["tv", "tv-2"]);
  });

  it("salvar o bloco na tela não perde o id de antes; o que a pessoa tira sai", async () => {
    const bloco = (await pede("bootstrap")).data.blocks[0];
    const salvo = await pede("block/save", { block: { ...bloco, equips: ["tv", "geladeira"] } });
    assert.deepEqual(salvo.equips, ["tv", "geladeira"], "a tela recebe como mandou");
    assert.deepEqual(await avisos(), [["tv", "geladeira"]]);
    await noArquivo(0, ["tv-2", "geladeira"]);
    const outro = (await pede("bootstrap")).data.blocks[1];
    await pede("block/save", { block: { ...outro, equips: [] } });
    await noArquivo(1, [], "tirado na tela, os dois saem");
    await pede("block/save", { block: { ...outro, equips: ["tv"] } });
    await noArquivo(1, ["tv"]);
    assert.ok((await pede("block/save", { block: { name: "Receitas da Ana", equips: ["tv"] } })).id, "um bloco novo");
  });

  it("trazido de volta lá, o item tem o bloco dele de novo", async () => {
    await avisos();
    itens = [TV, VELHA];
    await pede("rooms/refresh");
    assert.deepEqual(await vistos(), [["tv-2", "geladeira"], ["tv"]]);
    assert.deepEqual(await avisos(), [["tv-2", "geladeira"]]);
  });
});
