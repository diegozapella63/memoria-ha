// 1.98.1 (o dono, com os prints do Relatório do ResolvIA e do CorrerIA: "veja o relatório do correria os campos se
// expandem na largura, já o resolvia, memoria, inventaria não, faz igual do correria que ficou top"): as escolhas e o
// Baixar PDF num cartão, na largura toda dele.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const ler = (f) => readFileSync(new URL(`../frontend/src/${f}`, import.meta.url), "utf8").replace(/\s+/g, " ");

describe("1.98.1: o Relatório na largura toda", () => {
  it("as escolhas num cartão", () => {
    // 1.119.0: o cartão do Filtros de Blocos (.alto-lista), com o mesmo respiro. 1.121.1 (o dono: "e o baixar pdf deve estar
    // fora do retrair"; "igual o gerencia"): só o Filtros no cartão, e o Baixar PDF embaixo dele
    assert.match(ler("memoria-app.js"), /<div class="rep-tools"> \$\{esc \? html`<div class="panel alto-lista">\$\{filtros\}<\/div>` : nothing\}/);
    assert.match(ler("styles.js"), /\.rep-tools > \.panel\.alto-lista \{ margin: 0; \}/);
  });
  it("sem o limite da largura", () => {
    const css = ler("styles.js");
    assert.match(css, /\.rep-tools \{ display: grid; grid-template-columns: minmax\(0, 1fr\); gap: 18px; \}/);
    // 1.127.0 (o dono: "deveria aparecer todas na tela, conforme padrão"): os grupos de botões, um em cada linha
    assert.match(css, /\.rep-tools \.filtros \{ display: grid; grid-template-columns: minmax\(0, 1fr\); gap: 18px; \}/, "um grupo por linha, na largura toda");
    assert.match(css, /@media \(min-width: 1000px\) \{ \.rep-tools > \.btn \{ justify-self: end; width: 280px; \} \}/, "o Baixar PDF com 280 px, à direita");
    assert.doesNotMatch(css, /\.rep-tools \{[^}]*max-width/);
  });
});
