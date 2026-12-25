// 1.128.0 (as ideias do MemorIA): Importar arquivos de texto. Cada arquivo vira um bloco e cada título ##, uma folha; o
// arquivo que o app exporta volta com a categoria, de quem é, os horários e a data de cada folha. Uma casa inventada.
import { after, describe, it } from "node:test";
import assert from "node:assert/strict";
import { lerTexto, lerTextos, textoDe } from "../memoria/rootfs/app/lib/textos.js";
import { toMarkdown } from "../memoria/rootfs/app/lib/data.js";
import { Store } from "../memoria/rootfs/app/lib/store.js";
import { fakeLog, tmpDir } from "./_helpers.mjs";
import { ate, fechar, ligar } from "./_servidor.mjs";
import { casa } from "./fixtures/casa.mjs";

after(fechar);
const novo = () => new Store(tmpDir(), fakeLog());
const textos = (b) => b.folhas.map((f) => f.texto);

describe("ler um arquivo", () => {
  it("o nome vem do # ou do arquivo; cada ## é uma folha; as caixas do Markdown viram as do app", () => {
    const md = "\n# Receitas da Ana #\r\n\r\nAnotadas aos poucos.\r\n\r\n## Bolo de cenoura\r\n\r\n- [ ] Cenoura\n  * [x] Ovos\n### Cobertura\nChocolate\n\n## C#\n```\n## não é título\n```\n\n##  \n";
    const b = lerTexto("notas/receitas.md", md);
    assert.equal(b.nome, "Receitas da Ana");
    assert.deepEqual(textos(b), ["Anotadas aos poucos.", "Bolo de cenoura\n☐ Cenoura\n  ☑ Ovos\n### Cobertura\nChocolate", "C#\n```\n## não é título\n```"]);
    const t = lerTexto("C:\\notas\\Lista de compras.v2.txt", "Pão\nLeite\n");
    assert.deepEqual([t.nome, textos(t), t.categoria, t.arquivado], ["Lista de compras.v2", ["Pão\nLeite"], "", 0]);
    assert.equal(lerTexto(".txt", "Oi").nome, "Sem nome");
    assert.equal(lerTexto("Diário.md", "#  \nOi").nome, "Diário");
    for (const vazio of ["", "  \n\n", "# Só o nome\n", null]) assert.equal(lerTexto("x.md", vazio), null);
  });

  it("um texto maior que a folha segue em outra, cortado no fim de uma linha", () => {
    const b = lerTexto("diario.txt", `## Janeiro\n${"Uma linha do diário.\n".repeat(3000)}`);
    assert.equal(b.folhas.length, 2);
    assert.ok(b.folhas.every((f) => f.texto.length <= 50000));
  });

  it("as letras: UTF-8, UTF-16 e a antiga do Windows; um arquivo que não é texto é recusado", () => {
    assert.equal(textoDe(Buffer.from("\ufeffPão", "utf8")), "Pão");
    assert.equal(textoDe(Buffer.from("\ufeffPão", "utf16le")), "Pão");
    assert.equal(textoDe(Buffer.from("\ufeffPão", "utf16le").swap16()), "Pão");
    assert.equal(textoDe(Buffer.from([0x50, 0xe3, 0x6f])), "Pão");
    assert.equal(textoDe(Buffer.from([0x25, 0x50, 0x00, 0x01])), null);
  });

  it("um nome que a casa já tem ganha um número, também entre os arquivos e com 60 letras", () => {
    const longo = "x".repeat(60);
    const casaDe = { blocks: [{ name: "Mercado" }, { name: "mercado 2" }, { name: longo }] };
    const nomes = lerTextos([{ nome: "Mercado.txt", texto: "Pão" }, { nome: "mercado.md", texto: "Leite" }, { nome: "branco.txt", texto: "" }, null, { nome: `${longo}.txt`, texto: "Oi" }], casaDe).map((b) => b.nome);
    assert.deepEqual(nomes, ["Mercado 3", "mercado 4", `${"x".repeat(58)} 2`]);
  });
});

describe("o arquivo que o app exporta volta igual", () => {
  it("os textos, as datas na ordem, os horários, a categoria, de quem é e o arquivado", () => {
    const s = novo();
    const cat = s.saveCategory({ name: "Casa" });
    const b = s.saveBlock({ name: "Reforma C#", category: cat.id, owner: "Ana", periods: ["noite", "manha"], times: ["07:30"] });
    const quando = new Date(2026, 9, 3, 8, 15).getTime();
    const originais = ["Orçamentos\n\n☐ Piso\n☑ Tinta\n---", "## Um título no texto\nCategoria: nada disso", "Última\n\n---\nfim"];
    for (const [i, text] of originais.entries()) s.savePage({ block: b.id, text, created: quando + i, times: i ? [] : ["09:00", "21:30"] });
    const branca = s.savePage({ block: b.id, text: "", times: ["10:00"], created: quando + 3 });
    const md = toMarkdown(s.data, b, s.data.periods);
    const [volta] = s.trazerTextos([{ nome: "Reforma C#.md", texto: md }]);
    assert.deepEqual([volta.block.name, volta.block.category, volta.block.owner, volta.block.periods.toSorted(), volta.block.times], ["Reforma C# 2", cat.id, "Ana", ["manha", "noite"], ["07:30"]]);
    assert.deepEqual(volta.pages.map((p) => p.text), [...originais, ""]);
    assert.deepEqual(volta.pages.map((p) => p.times), [["09:00", "21:30"], [], [], branca.times]);
    assert.deepEqual(volta.pages.map((p) => p.created - quando), [0, 1, 2, 3], "no mesmo minuto, na ordem do arquivo");
    assert.deepEqual(s.data.pages.filter((p) => p.block === volta.block.id).length, 4);
    const arquivado = s.saveBlock({ id: b.id, archived: true });
    const [dois] = s.trazerTextos([{ nome: "x.md", texto: toMarkdown(s.data, arquivado, s.data.periods).replace("Categoria: Casa", "Categoria: Outra") }]);
    assert.equal(new Date(dois.block.archived).toDateString(), new Date().toDateString());
    assert.deepEqual(["category" in dois.block, dois.block.times], [false, []]);
  });
});

describe("na casa", () => {
  it("os blocos novos ficam ao lado dos outros, com uma cópia guardada antes; os limites dizem o que fazer", () => {
    const s = novo();
    const n = s.data.blocks.length;
    const [a, b] = s.trazerTextos([{ nome: "Ideias.txt", texto: "## Uma\n## Outra" }, { nome: "Contas.txt", texto: "Luz" }]);
    assert.deepEqual([s.data.blocks.length, a.block.order, b.block.order], [n + 2, n, n + 1]);
    assert.notEqual(a.block.color, b.block.color);
    assert.ok(a.pages[0].created < a.pages[1].created && a.pages[1].created <= Date.now());
    const erro = (lista) => {
      try {
        s.trazerTextos(lista);
      } catch (err) {
        return err.message;
      }
      return "";
    };
    assert.equal(erro([{ nome: "x.txt", texto: "" }]), "Nenhum texto nesses arquivos.");
    assert.equal(erro("nada"), "Nenhum texto nesses arquivos.");
    while (s.data.blocks.length < 199) s.saveBlock({ name: "Cheio" });
    const dois = [{ nome: "a.txt", texto: "a" }, { nome: "b.txt", texto: "b" }];
    assert.equal(erro(dois), "São 2 blocos, e cabem mais 1. Escolha menos arquivos.");
    s.saveBlock({ name: "Cheio" });
    assert.equal(erro(dois), "Você já tem 200 blocos, o máximo. Apague um para criar outro.");
  });

  it("pelo Importar do servidor: só quem administra o Home Assistant, e as telas recebem os blocos", async () => {
    const s = await ligar(casa(Date.now()));
    const beto = await s.tela("u-beto");
    const manda = (corpo, quem) => fetch(`${s.url}/api/import`, { method: "POST", headers: { "x-file-name": "textos.json", "x-remote-user-id": quem }, body: JSON.stringify(corpo) });
    const r = await manda({ textos: [{ nome: "Ideias.md", texto: "# Ideias da Ana\n## Uma\n☐ Fazer\n## Duas" }] }, "u-ana");
    assert.deepEqual([r.status, await r.json()], [200, { blocks: 1, pages: 2 }]);
    const aviso = await ate(() => beto.avisos.find((e) => e.kind === "block_restored"));
    assert.deepEqual([aviso.block.name, aviso.pages.map((p) => p.text)], ["Ideias da Ana", ["Uma\n☐ Fazer", "Duas"]]);
    const ruim = await manda({ textos: [] }, "u-ana");
    assert.deepEqual([ruim.status, (await ruim.json()).error], [400, "Nenhum texto nesses arquivos."]);
  });
});
