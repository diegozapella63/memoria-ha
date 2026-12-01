// MemorIA 1.72.0, os padrões da família (o PADROES.md) e o Seu dia:
// - «Toda busca igual» (o dono: "falta de padrão dos buscar, coloca nos padrões que o buscar deve ser aquele com fundo
//   mais cinza"; "o padrão pode ser sempre procurar, não precisa ser procurar XXXXX"): a «Buscar nos blocos» era branca.
// - «Campo obrigatório» (o dono: "campos obrigatórios deve ter talvez uma borda diferente"; "o foco deve ir para o campo
//   obrigatório quando rodado em desktop, no celular nunca ir para o campo automático"): o nome de uma categoria.
// - O Tab não para no Abrir tudo e no Fechar tudo, no X da janela nem na lixeira de uma linha.
// - O título do Seu dia (o dono: "seu dia deixa na mesma fonte e tamanho do de cima").
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import vm from "node:vm";
import { campoRecusado } from "../frontend/src/teclado.js";

const ler = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const SRC = readdirSync(new URL("../frontend/src/", import.meta.url)).filter((f) => f.endsWith(".js"));
const TAG = (inicio) => new RegExp(`${inicio}(?:=>|[^>])*>`, "g");
const app = ler("frontend/src/memoria-app.js");
const css = ler("frontend/src/styles.js");
const regra = (fonte, sel) => {
  const i = fonte.indexOf(`${sel} {`);
  assert.ok(i >= 0, `sem a regra ${sel}`);
  return fonte.slice(i, fonte.indexOf("}", i));
};

test("1.72.0: dentro de toda busca, só «Procurar»; o nome diz o quê", () => {
  const busca = ler("frontend/src/busca.js");
  assert.match(busca, /type="search" autocomplete="off" enterkeyhint="search" placeholder="Procurar" aria-label=\$\{ph\}/, "a busca rápida (busca.js)");
  let n = 0;
  for (const f of SRC) {
    const s = ler(`frontend/src/${f}`);
    for (const m of s.matchAll(TAG('<input\\b(?=(?:=>|[^>])*type="search")'))) {
      n++;
      assert.match(m[0], /placeholder="Procurar"/, `${f}: ${m[0].slice(0, 140)}`);
      assert.match(m[0], /aria-label=("Procurar[^"]+"|\$\{)/, `${f}: o nome diz o quê`);
    }
    assert.doesNotMatch(s, /placeholder=[^\s>]*(Buscar|Filtrar)/, f);
  }
  assert.ok(n >= 3, `os campos de busca (${n})`);
  assert.match(app, /placeholder="Procurar" \.value=\$\{this\._query\}(?:=>|[^>])*aria-label="Procurar nos blocos"/, "a do Buscar");
});

test("1.72.0: a busca do Buscar e a da barra lateral com o fundo cinza do Procurar das Configurações", () => {
  assert.match(regra(ler("frontend/src/busca.js"), ".busca-rapida input"), /background: var\(--rv-surface-2\)/);
  for (const sel of [".search-box", ".side-busca"]) {
    const r = regra(css, sel);
    assert.match(r, /background: var\(--rv-surface-2\)/, sel);
    assert.match(r, /border: 1px solid var\(--rv-line-strong\)/, sel);
    assert.match(r, /border-radius: 12px/, sel);
  }
  assert.match(regra(css, ".search-box"), /min-height: 50px/);
});

test("1.72.0: o nome de uma categoria é obrigatório: a borda na cor do app; recusado, a vermelha, até escrever", () => {
  assert.match(app, /data-obrigatorio="name" aria-required="true" aria-invalid=\$\{this\._falta === "name" \? "true" : "false"\}/);
  assert.match(app, /if \(!name\) return this\._recusar\("name"\);/, "o Salvar recusa e mostra");
  assert.match(app, /<button class="btn primary" \?disabled=\$\{f\.busy\} @click=\$\{\(\) => this\._saveCategorySheet\(\)\}>/, "o Salvar não fica inativo: a recusa mostra o campo");
  assert.match(app, /if \(this\._falta && this\._falta in changes\) this\._falta = "";/, "escrever tira o vermelho");
  assert.match(app, /this\._form = form;\s+this\._falta = "";/, "uma janela nova começa sem o vermelho");
  assert.match(regra(css, '.field input[aria-required="true"]'), /border-color: color-mix\(in srgb, var\(--rv-accent\) 55%, var\(--rv-line-strong\)\)/);
  assert.match(css, /\.field input\[aria-invalid="true"\]:focus \{\s*border-color: var\(--rv-late\);/);
  // o vermelho vale também com o foco: a mesma força do [aria-required]:focus, e depois dele
  assert.ok(css.indexOf('.field textarea[aria-invalid="true"]:focus') > css.indexOf('.field input[aria-required="true"]:focus'));
});

test("1.72.0: campoRecusado: o foco só no computador; no celular, só a rolagem, e só fora da tela", () => {
  const campo = (top, bottom) => {
    const feito = [];
    return { feito, focus: (o) => feito.push(["foco", o]), scrollIntoView: (o) => feito.push(["rolou", o]), getBoundingClientRect: () => ({ top, bottom }) };
  };
  const win = (fino) => ({ innerHeight: 800, matchMedia: (q) => ({ matches: q === "(hover: hover) and (pointer: fine)" && fino }) });
  const pc = campo(100, 150);
  assert.equal(campoRecusado(pc, win(true)), "foco");
  assert.deepEqual(pc.feito, [["foco", { preventScroll: true }], ["rolou", { block: "center" }]]);
  const cel = campo(100, 150);
  assert.equal(campoRecusado(cel, win(false)), "");
  assert.deepEqual(cel.feito, []);
  const fora = campo(-60, -10);
  assert.equal(campoRecusado(fora, win(false)), "rolou");
  assert.deepEqual(fora.feito, [["rolou", { block: "center" }]]);
});

test("1.72.0: o Abrir tudo e o Fechar tudo ficam fora do Tab (dobrartudo.js, igual em todos os apps)", () => {
  const ctx = { window: { requestAnimationFrame: (f) => f() } };
  vm.runInNewContext(ler("frontend/src/dobrartudo.js"), ctx);
  const attrs = {};
  const b = { hidden: true, title: "", innerHTML: "", getAttribute: (k) => (k in attrs ? attrs[k] : null), setAttribute: (k, v) => (attrs[k] = String(v)), hasAttribute: (k) => k in attrs };
  const h = { getAttribute: () => "true", hasAttribute: () => true, getClientRects: () => [1] };
  ctx.window.dobrarTudo.rotular({ querySelectorAll: (sel) => (sel === ".dobrar-tudo" ? [b] : [h, h]) });
  assert.deepEqual([attrs.tabindex, b.hidden], ["-1", false]);
});

test("1.72.0: o X da janela e a lixeira de uma linha ficam fora do Tab", () => {
  assert.match(app, /_sheetHead\(title, back, ic = ""\) \{[\s\S]{0,400}<button class="icon-btn" tabindex="-1" @click=\$\{\(\) => this\._sheetBack\(\)\} aria-label="Fechar">/);
  assert.match(ler("frontend/src/chat.js"), /class="icon-btn" tabindex="-1" aria-label="Fechar"/, "a Conversa");
  assert.match(ler("frontend/src/selectsheet.js"), /class="ss-x" tabindex="-1" aria-label="Fechar"/, "as caixas de seleção");
  assert.match(ler("frontend/src/memoria-ia.js"), /<button class="mem-del" tabindex="-1" aria-label="Apagar"/, "uma frase da Memória da IA");
});

test("1.72.0: o título do Seu dia com a fonte e o tamanho dos grupos de Blocos (Manhã, Tarde, Noite)", () => {
  const grupo = regra(css, ".shelf-grp > .grp-h b");
  assert.match(grupo, /font-family: var\(--rv-display\)/);
  assert.match(grupo, /font-size: 20px/);
  assert.match(grupo, /font-weight: 600/);
  const dia = regra(css, ".panel.seu-dia > .mais-head h2");
  assert.match(dia, /font-size: 20px/);
  assert.match(dia, /font-weight: 600/);
  assert.match(css, /^\s*\.mais-head h2 \{[^}]*font-family: var\(--rv-display\)/m, "a mesma fonte condensada");
  assert.match(app, /<div class="panel seu-dia">\s*\$\{this\._secHead\("calendar-clock", "Seu dia"\)\}/);
});
