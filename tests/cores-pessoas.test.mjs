// MemorIA 1.113.0: a cor de cada cômodo, a do InventarIA (o dono: "no cadastro de comodos também temos que ter o recurso de
// informar uma cor, igual as categorias, e essa cor deve refletir nos botões dos comodos em todos os apps"), e de cada pessoa
// e pet, a da CronologIA ("também termos cores para as pessoas e pets e os botões se entenderem nessas cores em todos os
// apps"): o pontinho na cor e, marcado, o fundo tingido e a borda (o .pick.list das categorias); o ícone do grupo de Agrupar
// por na cor; o resto da tela na cor do app. O tests/cores_check.py confere na prévia.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { PessoasCronologia } from "../memoria/rootfs/app/lib/pessoas-cronologia.js";
import { CORES_PESSOAS, pessoasDaCronologia, pessoaPorNome, corDaPessoa } from "../memoria/rootfs/app/lib/cor-pessoas.js";
import { PALETTE } from "../frontend/src/util.js";
import { tmpDir } from "./_helpers.mjs";

const app = fs.readFileSync(new URL("../frontend/src/memoria-app.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");
const mock = fs.readFileSync(new URL("../frontend/preview/mock-api.js", import.meta.url), "utf8");

describe("1.113.0: lib/pessoas-cronologia.js, as pessoas da CronologIA com a cor", () => {
  const casa = (conteudo) => {
    const root = tmpDir("memoria-cr-");
    if (conteudo !== undefined) {
      fs.mkdirSync(path.join(root, "cronologia"));
      fs.writeFileSync(path.join(root, "cronologia", "integracao.json"), typeof conteudo === "string" ? conteudo : JSON.stringify(conteudo));
    }
    return root;
  };
  it("lê o pessoas do integracao.json de lá, limpo", () => {
    const p = new PessoasCronologia({ shareRoot: casa({ app: "cronologia", pessoas: [{ nome: "Ana", pet: false, cor: "rosa" }, { nome: "Rex", pet: true, cor: "ouro" }, { nome: "Zé", cor: "roxo" }] }) });
    assert.deepEqual(p.lista(), [{ nome: "Ana", pet: false, cor: "rosa" }, { nome: "Rex", pet: true, cor: "ouro" }]);
    assert.deepEqual(new PessoasCronologia({ shareRoot: casa({ app: "CronologIA", pessoas: [{ nome: "Ana", cor: "rosa" }] }) }).lista().length, 1, "o nome de antes");
  });
  it("sem a CronologIA, com outro app, com o arquivo quebrado ou antigo (sem pessoas): ninguém", () => {
    assert.deepEqual(new PessoasCronologia({ shareRoot: casa() }).lista(), []);
    assert.deepEqual(new PessoasCronologia({ shareRoot: casa({ app: "resolvia", pessoas: [{ nome: "Ana", cor: "rosa" }] }) }).lista(), []);
    assert.deepEqual(new PessoasCronologia({ shareRoot: casa("{quebrado") }).lista(), []);
    assert.deepEqual(new PessoasCronologia({ shareRoot: casa({ app: "cronologia" }) }).lista(), []);
  });
  it("guarda o que leu por 15 s", () => {
    const root = casa({ app: "cronologia", pessoas: [{ nome: "Ana", cor: "rosa" }] });
    let agora = 1000;
    const p = new PessoasCronologia({ shareRoot: root, now: () => agora });
    assert.equal(p.lista()[0].cor, "rosa");
    fs.writeFileSync(path.join(root, "cronologia", "integracao.json"), JSON.stringify({ app: "cronologia", pessoas: [{ nome: "Ana", cor: "azul" }] }));
    agora += 14999;
    assert.equal(p.lista()[0].cor, "rosa");
    agora += 1;
    assert.equal(p.lista()[0].cor, "azul");
  });
});

describe("1.113.0: lib/cor-pessoas.js (igual na CronologIA e no ResolvIA)", () => {
  it("a lista limpa e a cor pelo nome", () => {
    assert.deepEqual(CORES_PESSOAS, PALETTE.map((c) => c.id), "a paleta da tela");
    const j = { pessoas: [{ nome: " Ana ", pet: false, cor: "rosa" }, { nome: "Rex", pet: true, cor: "ouro" }, { nome: "ana", cor: "azul" }, { nome: "", cor: "rosa" }, null, { nome: 3, cor: "rosa" }, { nome: "Beto", pet: "sim", cor: "menta" }] };
    assert.deepEqual(pessoasDaCronologia(j), [{ nome: "Ana", pet: false, cor: "rosa" }, { nome: "Rex", pet: true, cor: "ouro" }, { nome: "Beto", pet: false, cor: "menta" }]);
    assert.deepEqual(pessoasDaCronologia(null), []);
    assert.equal(pessoasDaCronologia({ pessoas: Array.from({ length: 90 }, (_, i) => ({ nome: `P${i}`, cor: "rosa" })) }).length, 80, "até 80");
    assert.equal(pessoasDaCronologia({ pessoas: [{ nome: "x".repeat(60), cor: "rosa" }] })[0].nome.length, 40);
    const lista = pessoasDaCronologia(j);
    assert.equal(corDaPessoa(lista, "ANA"), "rosa");
    assert.equal(corDaPessoa(lista, "Zé"), "", "sem achar: neutro");
    assert.equal(corDaPessoa([{ nome: "Lia", cor: "nada" }], "Lia"), "", "uma cor fora da paleta: neutro");
  });
  it("o nome inteiro sem acento; senão o primeiro nome, de uma pessoa só", () => {
    const lista = [{ nome: "Ana Souza", cor: "azul" }, { nome: "Beto", cor: "verde" }, { nome: "Beto Lima", cor: "rosa" }, { name: "Rex", cor: "ouro" }];
    assert.equal(pessoaPorNome(lista, "Ána SOUZA").cor, "azul");
    assert.equal(pessoaPorNome(lista, "ana").cor, "azul");
    assert.equal(pessoaPorNome(lista, "Beto").cor, "verde");
    assert.equal(pessoaPorNome(lista, "Beto Silva"), null, "dois Betos: neutro");
    assert.equal(pessoaPorNome(lista, " rex ").cor, "ouro");
    assert.equal(pessoaPorNome(lista, ""), null);
    assert.equal(pessoaPorNome(null, "Ana"), null);
    assert.equal(pessoaPorNome([null, { nome: "Ana" }], "Ana").nome, "Ana");
  });
});

describe("1.113.0: na tela, os botões de cômodo e de pessoa na cor deles", () => {
  it("as pessoas com a cor chegam pelo bootstrap e pelo memoria/people", () => {
    assert.ok(app.includes("this._pessoas = Array.isArray(res.pessoas) ? res.pessoas : [];"));
    assert.ok(app.includes("if (Array.isArray(r.pessoas)) this._pessoas = r.pessoas;"));
    assert.match(mock, /pessoas: PESSOAS, ai:/, "a prévia imita");
    assert.match(mock, /\{ id: "cozinha", nome: "Cozinha", itens: 2, cor: "laranja" \}/);
  });
  it("o Cômodo do bloco: o pontinho no lugar da porta; marcado, o fundo tingido (pick list)", () => {
    assert.ok(app.includes('return html`<button class="pick ${cor ? "list" : ""} ${sel.includes(c.id) ? "on" : ""}" style=${cor} aria-pressed=${sel.includes(c.id) ? "true" : "false"} @click=${() => toggle(c.id)}>${cor ? html`<span class="dot"></span>` : icon("door-open")}'));
  });
  it("De quem (Blocos e Buscar), o De quem é do bloco e o do Alterar: a pessoa na cor dela; Todos neutro", () => {
    assert.ok(app.includes('[...this._whoNames().map((n) => [n, n, "user-round", this._pessoaCor(n)]), ["*", "Todos", "users", ""]]'));
    assert.ok(app.includes('style=${cor} role="radio"') && app.includes('${cor ? html`<span class="dot"></span>` : icon(ic)}<span>${nome}</span>'));
    assert.ok(app.includes('const cor = n ? this._pessoaCor(n) : "";'));
    assert.ok(app.includes('${cor ? html`<span class="dot"></span>` : icon(n ? "user-round" : "users")}'));
    assert.ok(app.includes('pick("owner", p, p, this._pessoaCor(p) ? null : "user-round", this._pessoaCor(p) || null)'));
  });
  it("Agrupar por › Cômodo e › De quem é: o ícone do grupo na cor (como as categorias)", () => {
    assert.ok(app.includes('ic: "door-open", cor: c.cor })'));
    assert.ok(app.includes('ic: "user-round", cor: corDaPessoa(this._pessoas || [], n) })'));
    assert.ok(app.includes('const cv = g.cor ? colorVars(colorById(g.cor) || colorById("grafite"), this._dark) : "";'), "o grupo sem cor, neutro");
  });
});
