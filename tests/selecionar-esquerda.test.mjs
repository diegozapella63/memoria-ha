// MemorIA 1.76.0 (o dono: "temos as opções de alterar em lote (selecionar), hora uma tela mostra o botão de selecionar na
// esquerda, hora na direita… padronizar tudo na esquerda, em todos os apps"; o PADROES.md, «O alto das listas»): na linha
// da contagem do Buscar, o Selecionar vem primeiro, na ponta esquerda; o Abrir tudo colado nele; a contagem à direita.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const ler = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

test("the count line of Buscar: Selecionar, then Abrir tudo, then the count", () => {
  const src = ler("frontend/src/memoria-app.js");
  const i = src.indexOf(': html`<div class="sel-head">');
  assert.ok(i > 0);
  const h = src.slice(i, src.indexOf("</div>`", i));
  const sel = h.indexOf("data-sel-start");
  const dob = h.indexOf('class="dobrar-tudo"');
  const n = h.indexOf('class="sel-n"');
  assert.ok(sel > 0 && dob > sel && n > dob, h);
});

test("the CSS: the count at the right, Abrir tudo glued to the right of Selecionar", () => {
  const css = ler("frontend/src/styles.js");
  assert.match(css, /\.sel-head:not\(\.on\) \.sel-n \{\s+text-align: right;/);
  assert.match(css, /\.sel-head > \.dobrar-tudo \{\s+flex: none;\s+margin-left: 4px;/);
  assert.doesNotMatch(css, /\.sel-head > \.dobrar-tudo \{\s+flex: none;\s+margin-right/);
});
