// 1.99.0 (o dono: "em telas maiores essas telas de adicionar de todos os apps poderiam ter largura pelo menos o dobro
// maior, até para ter mais espaço para os botões, isso vale para TODOS os APPS"): as janelas de adicionar e de editar
// com o dobro da largura no computador; as confirmações, os menus e a Conversa como estão.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const ler = (f) => readFileSync(new URL(`../frontend/src/${f}`, import.meta.url), "utf8").replace(/\s+/g, " ");

describe("1.99.0: as janelas largas", () => {
  it("as de adicionar e de editar com o .larga; as outras, não", () => {
    const app = ler("memoria-app.js");
    const lista = app.match(/export const JANELAS_LARGAS = new Set\((\[[^\]]*\])\);/);
    const largas = new Set(JSON.parse(lista[1]));
    for (const s of ["new", "block", "category", "bulk", "pagemenu"]) assert.ok(largas.has(s), s);  // 1.99.1: a da folha também
    for (const s of ["confirm", "backups", "versions", "link", "chat"]) assert.ok(!largas.has(s), s);
    assert.match(app, /<div class="sheet \$\{JANELAS_LARGAS\.has\(this\._sheet\) && !falar \? "larga" : ""\} \$\{falar \? "falar" : ""\}/);
  });
  it("no computador, até 1280 px com 24 px de folga; no celular, como antes", () => {
    const st = ler("styles.js");
    assert.match(st, /:host\(:not\(\[full\]\)\) \.sheet\.larga \{ max-width: min\(1280px, calc\(100vw - var\(--rv-side-w\) - 48px\)\); \}/);
    assert.match(st, /\.sheet \{ position: fixed;[^}]*max-width: 640px;/);
  });
  it("1.99.1: na janela larga, o Colar, o Como está e o Organizar numa linha, do mesmo tamanho", () => {
    const st = ler("styles.js");
    assert.match(st, /:host\(:not\(\[full\]\)\) \.sheet\.larga \.sheet-actions\.tri \{ grid-template-columns: repeat\(3, minmax\(0, 1fr\)\); \}/);
    assert.match(st, /\.sheet\.larga \.sheet-actions\.tri > \.btn\.primary \{ grid-column: auto; \}/);
  });
  // o dono: "a tela do falar pode ficar bem menor, para todos os apps"
  it("o Falar (e o Transcrevendo… depois dele) numa janela pequena, até 440 px, sem o .larga; nos outros passos, a de sempre", () => {
    const app = readFileSync(new URL("../frontend/src/memoria-app.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");
    const i = app.indexOf("  _passoFalar() {\n");
    const passoFalar = new Function(app.slice(app.indexOf("{", i) + 1, app.indexOf("\n  }\n", i)));
    const de = (sheet, form) => passoFalar.call({ _sheet: sheet, _form: form });
    assert.equal(de("new", { step: "voice" }), true);
    assert.equal(de("new", { step: "loading", prevStep: "voice" }), true, "transcrevendo: ainda pequena");
    for (const f of [{ step: "pick" }, { step: "text" }, { step: "review" }, { step: "loading", prevStep: "text" }, undefined]) assert.equal(de("new", f), false, JSON.stringify(f));
    assert.equal(de("chat", { step: "voice" }), false, "outra janela");
    assert.match(app, /const falar = this\._passoFalar\(\);\n    return html`/);
    assert.match(ler("styles.js"), /\.sheet\.falar \{ max-width: 440px; \}/);
  });
});
