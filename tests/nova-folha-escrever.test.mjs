// MemorIA 1.95.1 (o dono: "no memoria o botão ESCREVER do nova folha deve ficar dentro da parte retraivel 'no bloco'"):
// na janela Nova folha, o botão Escrever (.new-strip) entra no campo dobrável «No bloco», para retrair junto com a escolha
// do bloco sem entrar no valor mostrado ao lado do título fechado.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { fieldValOf } from "../frontend/src/campovalor.js";
import { novaPagina } from "./_pagina.mjs";

const app = readFileSync(new URL("../frontend/src/memoria-app.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");
const css = readFileSync(new URL("../frontend/src/styles.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");

describe("Nova folha: Escrever dentro do campo retraível «No bloco» (1.95.1)", () => {
  it("o targets(writeBtn) põe o .new-strip dentro do .field de «No bloco» só no passo da Nova folha", () => {
    const i = app.indexOf("_renderNewSheet() {");
    assert.ok(i > 0, "_renderNewSheet");
    const fim = app.indexOf("\n  _render", i + 20);
    const fn = app.slice(i, fim > i ? fim : undefined);
    assert.match(fn, /const targets = \(extra = nothing\) =>\s*blocks\.length > 1\s*\? html`<div class="field">\s*<span class="flabel">\$\{icon\("notebook", "lbl-ic"\)\}No bloco<\/span>\s*<div class="chip-row grid block-pick">[\s\S]*?<\/div>\s*\$\{extra\}\s*<\/div>`\s*: extra;/);
    assert.match(fn, /\$\{this\._sheetHead\("Nova folha"\)\}\s*\$\{continuar\}\s*\$\{targets\(writeBtn\)\}\s*<div class="imp-options">/);
    assert.equal((fn.match(/\$\{targets\(\)\}/g) || []).length, 3, "Colar mensagem, Escrever (janela) e Revisar folha sem o botão dentro");
  });

  it("no CSS, o .new-strip dentro do .field não soma margem e some junto quando o campo fecha", () => {
    assert.match(css, /\.field > \.new-strip \{\s*margin-bottom: 0;\s*\}/);
    assert.match(css, /\.sheet \.field\.dobravel\.shut > :not\(\.flabel\) \{\s*display: none !important;\s*\}/);
  });

  it("fechado, o «No bloco» mostra só o nome do bloco escolhido (nunca «Escrever»)", () => {
    const p = novaPagina();
    const sheet = p.html(
      '<div class="sheet"><div class="field dobravel" id="nb">' +
        '<span class="flabel">No bloco</span>' +
        '<div class="chip-row grid block-pick"><button class="pick list on"><span class="dot"></span><span>Diário</span></button><button class="pick list"><span class="dot"></span><span>Trabalho</span></button></div>' +
        '<div class="new-strip"><button class="main"><span>Escrever</span></button></div>' +
        "</div></div>",
    );
    assert.equal(fieldValOf(sheet.querySelector("#nb")), "Diário");
  });
});
