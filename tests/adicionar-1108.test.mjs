// 1.108.4 (o dono: «na verdade em todos os apps o botão de adicionar lá do topo não pode ficar sendo renomeado, deve sempre
// se chamar Adicionar»): o botão do alto e o + da barra mostram só Adicionar; o nome (aria-label) começa por ele, como o
// botaoAdicionar do CorrerIA, e o title diz o que ele cria naquela tela.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../frontend/src/memoria-app.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");

/** Um método do app, para rodar com um this de mentira. */
function metodo(assinatura) {
  const i = src.indexOf(`  ${assinatura} {`);
  assert.ok(i > 0, assinatura);
  const corpo = src.slice(src.indexOf("{", i) + 1, src.indexOf("\n  }\n", i));
  const args = assinatura.slice(assinatura.indexOf("(") + 1, assinatura.lastIndexOf(")"));
  return new Function(...args.split(",").map((a) => a.trim()).filter(Boolean), corpo);
}

describe("1.108.4: o Adicionar do alto se chama sempre Adicionar", () => {
  const addLabel = metodo("_addLabel(view)");
  const addRotulo = metodo("_addRotulo(view)");
  const t = { _addLabel: (v) => addLabel.call(t, v) };

  it("o nome começa por Adicionar; com uma coisa só, ela vem depois, em minúsculas", () => {
    assert.equal(addRotulo.call(t, { name: "shelf" }), "Adicionar: novo bloco");
    assert.equal(addRotulo.call(t, { name: "categorias" }), "Adicionar: nova categoria");
    assert.equal(addRotulo.call(t, { name: "now" }), "Adicionar");
    assert.equal(addRotulo.call(t, { name: "block", id: "ideias" }), "Adicionar");
    assert.equal(addLabel.call(t, { name: "shelf" }), "Novo bloco");
  });

  it("na tela, o botão do alto diz só Adicionar; o + da barra, só o ícone; os dois com o nome e o title", () => {
    const i = src.indexOf("  _renderAddTop() {");
    const top = src.slice(i, src.indexOf("\n  }\n", i));
    assert.match(top, /<button class="btn nova add-top" aria-label=\$\{this\._addRotulo\(v\)\} title=\$\{this\._addLabel\(v\)\} @click=\$\{\(\) => this\._addHere\(v\)\}>\$\{icon\("plus"\)\}Adicionar<\/button>/);
    assert.match(src, /<button class="tab fab" @click=\$\{\(\) => this\._addHere\(view\)\} aria-label=\$\{this\._addRotulo\(view\)\} title=\$\{this\._addLabel\(view\)\}>\n\s*<span class="pill">\$\{icon\("plus"\)\}<\/span>/);
  });
});
