// tests: MemorIA 1.75.0, do PADROES.md: as escolhas em botões (o dono, na CronologIA: "colocar os botões no modelo padrão…
// esse jeito sem borda não fica bom"; à pergunta, "Em todo lugar") e o ícone do app que leva ao início (o dono: "quando eu
// clicar no ícone (vale para todos apps) ir para a janela inicial").
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const ler = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const css = ler("frontend/src/styles.js");
const app = ler("frontend/src/memoria-app.js");
function regra(sel) {
  const re = new RegExp(`^(\\s*)${sel.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\{([^}]*)\\}`, "m");
  const m = re.exec(css);
  assert.ok(m, `the rule ${sel}`);
  return m[2];
}

describe("1.75.0: the choices as buttons with a border", () => {
  it("the bar has no grey background nor padding: the buttons side by side, 8 px apart", () => {
    const seg = regra(".seg");
    assert.doesNotMatch(seg, /background|padding/);
    assert.match(seg, /gap: 8px/);
  });
  it("each button with the border of the .pick; the marked one filled in the colour of the app", () => {
    assert.match(regra(".pick"), /border: 1\.5px solid var\(--rv-line-strong\)/);
    assert.match(regra(".seg button"), /border: 1\.5px solid var\(--rv-line-strong\)/);
    const on = regra(".seg button.on");
    assert.match(on, /background: var\(--rv-accent\)/);
    assert.match(on, /color: var\(--rv-on-accent\)/);
    assert.doesNotMatch(css, /:host\(\[dark\]\) \.seg button\.on \{/);
  });
  it("the Tema: the icon of the marked one follows the text", () => {
    assert.match(ler("frontend/src/look.js"), /\.seg\.themes button\.on \.i \{ color: inherit; \}/);
  });
  it("the grids of choices stretch to the edge (auto-fit); the people two per line; the tabs fade into the page", () => {
    assert.match(regra(".chip-row.grid"), /repeat\(auto-fit,/);
    assert.match(regra(".time-list"), /flex-wrap: wrap;/); // 1.119.0: três por linha, e as que sobram dividem a última
    assert.match(regra(".chip-row.grid.owner-pick"), /repeat\(2, minmax\(0, 1fr\)\)/);
    assert.match(regra(".tabs-fim.esq"), /var\(--rv-bg\) 62%/);
  });
});

describe("1.75.0: the icon of the app goes to the Agora", () => {
  it("the top and the sidebar draw the icon and the name as the button", () => {
    // 1.86.2: o Relatório usa o _renderHead, o alto de toda tela: um só; 1.91.1: mais o do bloco (o .dh-brand)
    assert.equal((app.match(/<p class="eyebrow">\$\{this\._marca\("brand"\)\}/g) || []).length, 2);
    assert.match(app, /class="head-row dh-brand">\s*<p class="eyebrow">\$\{this\._marca\("brand"\)\}/);
    assert.match(app, /\$\{this\._marca\("side-brand", this\._ladoCurto\)\}/);
    assert.doesNotMatch(app, /<div class="side-brand">/);
  });
  it("the button: out of the Tab, named for the screen reader, and the tap is the tab of the Agora", () => {
    const m = /_marca\(cls, so = false\) \{\s*return html`([^`]*)`/.exec(app);
    assert.ok(m, "the _marca");
    assert.match(m[1], /^<button type="button" class="\$\{cls\} marca" tabindex="-1" aria-label="Ir para o Agora"/);
    assert.match(m[1], /@click=\$\{\(\) => this\._goTab\(""\)\}/);
    assert.match(css, /button\.marca \{\s*background: none;\s*border: 0;\s*cursor: pointer;/);
  });
});
