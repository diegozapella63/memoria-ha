// 1.98.1 (o dono, com os prints do Relatório do ResolvIA e do CorrerIA: "veja o relatório do correria os campos se
// expandem na largura, já o resolvia, memoria, inventaria não, faz igual do correria que ficou top"): as escolhas e o
// Baixar PDF num cartão, na largura toda dele.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const ler = (f) => readFileSync(new URL(`../frontend/src/${f}`, import.meta.url), "utf8").replace(/\s+/g, " ");

describe("1.98.1: o Relatório na largura toda", () => {
  it("as escolhas num cartão", () => {
    assert.match(ler("memoria-app.js"), /<div class="panel rep-tools" style=\$\{`--n:\$\{n\}`\}>/);
    assert.match(ler("styles.js"), /\.panel\.rep-tools \{ padding: 14px; margin: 0; \}/);
  });
  it("sem o limite da largura", () => {
    const css = ler("styles.js");
    assert.match(css, /\.rep-tools \{ display: grid; grid-template-columns: repeat\(var\(--n, 2\), minmax\(0, 1fr\)\); gap: 10px; margin: 0; \}/);
    assert.doesNotMatch(css, /\.rep-tools \{[^}]*max-width/);
  });
});
