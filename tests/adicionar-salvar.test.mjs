// tests: MemorIA 1.89.1 (o dono: "padrão em todos os app,s os botões verdes de gravar, devem mostrar Adicionar, se de
// fato estou adicionando, se não deve mostrar SALVAR"): o botão verde das janelas que criam (o bloco, a categoria e a
// folha do Colar mensagem e do Falar) diz Adicionar; o das que mudam o que já existe, Salvar. O código lido como texto.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("../frontend/src/memoria-app.js", import.meta.url), "utf8");

describe("1.89.1: Adicionar when creating, Salvar when changing", () => {
  it("the block and the category: Salvar with an id, Adicionar without", () => {
    assert.equal(app.split('${icon(f.id ? "check" : "plus")}${f.id ? "Salvar" : "Adicionar"}</button>').length - 1, 2);
  });
  it("the sheet from a message or from speech: Adicionar", () => {
    assert.match(app, /html`\$\{icon\("plus"\)\}Adicionar`\}<\/button>/);
    // 1.117.0: o bloco já está escolhido logo acima (No bloco): o botão diz só Adicionar
    assert.equal(app.split('this._createFromText(f.result)}>${icon("plus")}Adicionar</button>').length - 1, 2);
  });
  it("no green button that creates says Criar …, Cadastrar or Salvar …", () => {
    const botoes = [...app.matchAll(/<button class="btn primary[^"]*"[^>]*>([^<]*)<\/button>/g)].map((m) => m[1]);
    assert.ok(botoes.length > 5);
    for (const b of botoes) assert.doesNotMatch(b, /Criar (?!backup)|"Criar(?! backup)|Cadastrar|Salvar (bloco|folha|categoria)/, b);
  });
});
