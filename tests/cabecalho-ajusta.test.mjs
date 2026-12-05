// 1.78.0 (o dono: "deixar o cabeçalho dos outros apps igual do correria, onde ele se adequa ao tamanho da tela, do zoom"):
// no computador, o alto é uma grade como o do CorrerIA: o MemorIA e o título à esquerda, os botões à direita, que quebram a
// linha e, sem lugar para os nomes (a janela estreita, o zoom), ficam só com o ícone (o Adicionar fica com o nome). A coluna
// dos botões guarda o lugar deles só com o ícone, e um título comprido quebra em vez de ficar embaixo deles.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../frontend/src/styles.js", import.meta.url), "utf8").replace(/\s+/g, " ");
const app = readFileSync(new URL("../frontend/src/memoria-app.js", import.meta.url), "utf8");

describe("o alto que se ajusta à largura e ao zoom", () => {
  it("os botões do alto juntos numa caixa, nas duas telas com o alto (1.86.2: o Relatório usa o alto de toda tela)", () => {
    assert.equal(app.split('<div class="top-acts">').length - 1, 2);
    assert.match(css, /\.head-row > \.top-acts \{ display: contents; \}/, "no celular, como se a caixa não existisse");
  });
  it("a grade: o título do tamanho dele e os botões com o mínimo só com o ícone", () => {
    assert.match(css, /:host\(:not\(\[full\]\)\) \.brand-head \{ display: grid; grid-template-columns: minmax\(0, max-content\) minmax\(284px, 1fr\);/);
    assert.match(css, /:host\(:not\(\[full\]\)\) \.brand-head > \.head-row \{ display: contents; \}/);
  });
  it("os botões à direita, quebrando a linha, com a largura deles medida", () => {
    assert.match(css, /\.head-row > \.top-acts \{ display: flex; flex: 1 1 0; flex-wrap: wrap; justify-content: flex-end;[^}]*min-width: 0; container-type: inline-size; \}/);
    assert.match(css, /:host\(:not\(\[full\]\)\) \.brand-head > \.head-row > \.top-acts \{ grid-column: 2; grid-row: 1 \/ span 4;/);
  });
  it("sem lugar, o Conversar e o Falar só com o ícone", () => {
    assert.match(css, /@container \(max-width: 372px\) \{ \.head-row > \.top-acts \.mic-top \.top-lbl \{ display: none; \} \.head-row > \.top-acts \.mic-top \{ width: 44px; padding: 0;/);
  });
});
