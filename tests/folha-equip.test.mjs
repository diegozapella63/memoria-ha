// MemorIA 1.98.0 (o dono, no InventarIA: "opção de nova folha aqui", nas Anotações no MemorIA da ficha de um item): a janela
// ?novo=folha&janela=1&equipamento=<id>&nome=<nome> abre a Nova folha no bloco ligado ao equipamento (o de folha mais
// recente, fora dos arquivados); sem nenhum, o Novo bloco com o nome do item e o equipamento, e o Adicionar dele segue
// para a Nova folha no bloco novo (o aviso salvo vem da folha). Blocos e itens inventados.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

const app = readFileSync(new URL("../frontend/src/memoria-app.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");

/** O _folhaDoEquip do memoria-app.js, para rodar com um this de mentira. */
function folhaDoEquip() {
  const i = app.indexOf('  _folhaDoEquip(eq, nome = "") {');
  assert.ok(i > 0, "_folhaDoEquip");
  const corpo = app.slice(app.indexOf("{", i) + 1, app.indexOf("\n  }\n", i));
  return new Function("eq", "nome = \"\"", corpo);
}

function falso(blocks, pages = []) {
  const feito = [];
  return {
    feito,
    _data: { blocks, pages },
    _janelaEst: { tipo: "folha", aberta: false, fim: false },
    _openNew: (start, alvo) => feito.push(["folha", start, alvo]),
    _openBlockSheet: (b, pre) => feito.push(["bloco", b, pre]),
  };
}

describe("1.98.0: a Nova folha de um equipamento", () => {
  const f = folhaDoEquip();
  it("vai para o bloco ligado ao item, o de folha mais recente, fora dos arquivados", () => {
    const t = falso(
      [
        { id: "b1", equips: ["geladeira"] },
        { id: "b2", equips: ["fogao", "geladeira"] },
        { id: "b3", equips: ["geladeira"], archived: 1 },
        { id: "b4", equips: ["fogao"] },
      ],
      [
        { id: "p1", block: "b1", updated: 100 },
        { id: "p2", block: "b2", created: 300 },
        { id: "p3", block: "b3", updated: 900 },
        { id: "p4", block: "b4", updated: 999 },
      ],
    );
    f.call(t, "geladeira", "Geladeira");
    assert.deepEqual(t.feito, [["folha", "pick", "b2"]]);
    assert.equal(t._janelaEst.depois, undefined, "nada depois");
  });
  it("sem bloco ligado: o Novo bloco com o nome do item e o equipamento, e depois a folha", () => {
    const t = falso([{ id: "b1", equips: ["fogao"] }, { id: "b2", equips: ["geladeira"], archived: 1 }, { id: "b3" }]);
    f.call(t, "geladeira", "Geladeira");
    assert.deepEqual(t.feito, [["bloco", null, { name: "Geladeira", equips: ["geladeira"] }]]);
    assert.equal(t._janelaEst.depois, "folha");
  });
  it("o modo janela usa ele só com o equipamento; o Novo bloco segue para a folha e o fechou espera a troca", () => {
    assert.match(app, /case "folha":\s*\/\/ 1\.98\.0[^\n]*\n\s*if \(this\.janela && this\.janela\.equipamento\) return \(\) => this\._folhaDoEquip\(this\.janela\.equipamento, this\.janela\.nome\);\s*return \(\) => this\._openNew\(\);/);
    assert.match(app, /seguir = !f\.id && !!this\.janela && !!j && j\.depois === "folha";\s*if \(seguir\) j\.trocando = true;\s*else this\._janelaSalvou\(saved\.name\);/);
    assert.match(app, /if \(seguir\) \{\s*j\.depois = null;\s*await this\._openNew\("pick", saved\.id\);\s*j\.trocando = false;/);
    assert.match(app, /!j\.fim && !j\.trocando && !this\._sheet/);
    assert.match(app, /async _openNew\(start = "pick", alvo = null\) \{\s*const target = \(alvo && this\._block\(alvo\) \? alvo : null\) \|\| this\._defaultTarget\(\);/);
    assert.match(app, /name: b \? b\.name : pre\.name \|\| "",/);
    assert.match(app, /equips: b \? \[\.\.\.\(b\.equips \|\| \[\]\)\] : \[\.\.\.\(pre\.equips \|\| \[\]\)\],/);
  });
});

describe("1.129.11: o item cadastrado agora no InventarIA", () => {
  const i = app.indexOf("  async _janelaAbrir() {");
  const corpo = app.slice(app.indexOf("{", i) + 1, app.indexOf("\n  }\n", i));
  const abrir = new Function("avisar", `return async function () {${corpo}\n}`)(() => {});
  const janela = async (equipamento, ligado = true) => {
    const t = { itens: [{ id: "geladeira" }], feito: [], janela: { tipo: "folha", equipamento }, _equipsOn: () => ligado, _invItems: () => t.itens };
    t._refreshRooms = async () => (t.feito.push("leu"), t.itens.push({ id: "cafeteira" }));
    t._abridorDe = () => () => t.feito.push(`abriu com ${t.itens.length}`);
    await abrir.call(t);
    return t.feito;
  };
  it("a janela lê o InventarIA de novo antes de abrir, só quando não conhece o item", async () => {
    assert.deepEqual(await janela("cafeteira"), ["leu", "abriu com 2"]);
    assert.deepEqual(await janela("geladeira"), ["abriu com 1"]);
    assert.deepEqual(await janela("cafeteira", false), ["abriu com 1"], "Usar equipamentos desligado");
    assert.deepEqual(await janela(null), ["abriu com 1"]);
  });
});
