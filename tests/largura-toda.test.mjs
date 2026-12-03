// 1.79.0 (o dono: "quero que a tela inteira se adeque a tela do notebook, igual o correria faz"; "os outros ficam presos e sobram os lados"): no
// computador, a tela na largura toda ao lado da barra lateral, como a Conversa do CorrerIA; nada de largura máxima.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../frontend/src/styles.js", import.meta.url), "utf8").replace(/\s+/g, " ");

describe("1.79.0: a tela na largura toda no computador", () => {
  it("sem a largura máxima de antes", () => {
    assert.match(css, /:host\(:not\(\[full\]\)\) \.page \{ max-width: none; padding: 30px 40px 56px;/);
    assert.match(css, /:host\(:not\(\[full\]\)\) \.page:has\(\.pad\.spread\) \{ max-width: none; \}/);
    assert.doesNotMatch(css, /max-width: (1040|1320)px/);
  });
});
