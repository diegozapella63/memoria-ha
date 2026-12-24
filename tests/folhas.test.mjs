// A tela Folhas (frontend/src/folhas.js, 1.121.0; o dono aprovou: a tela mostra as folhas, e não os blocos), sem navegador. Uma
// casa inventada.
import { render, text, click, controls } from "./_lit.mjs"; // antes do lit: o _lit.mjs põe o HTMLElement de mentira
import { describe, it, beforeEach, mock } from "node:test";
import assert from "node:assert/strict";
import { html } from "../frontend/vendor/lit-all.min.js";

const guardado = new Map();
globalThis.localStorage = { getItem: (k) => (guardado.has(k) ? guardado.get(k) : null), setItem: (k, v) => guardado.set(k, String(v)), removeItem: (k) => guardado.delete(k) };
const guarda = (o) => Object.entries(o).forEach(([k, v]) => guardado.set(k, JSON.stringify(v)));
beforeEach(() => guardado.clear());
window.addEventListener ??= () => {};
window.removeEventListener ??= () => {};

const { FolhasMixin, LEVA, folhasDe, linhasAVista, nomeDe, procura, trechoDe } = await import("../frontend/src/folhas.js");

const AGORA = new Date(2026, 11, 24, 12, 0).getTime();
const HORA = 3600e3;
const folha = (id, block, textoDela, horas) => ({ id, block, text: textoDela, times: [], created: AGORA - horas * HORA, updated: AGORA - horas * HORA });
const BLOCOS = [
  { id: "treino", name: "Treino", color: "azul", category: "", owner: "Beto" },
  { id: "mercado", name: "Mercado", color: "verde", category: "casa" },
  { id: "diario", name: "Diário", color: "lilas", category: "pessoal", owner: "Ana" },
  { id: "viagem", name: "Viagem", color: "ouro", category: "pessoal", archived: AGORA - 900 * HORA },
];
const FOLHAS = [
  folha("f1", "mercado", "Lista da semana\n☐ Leite\n☐ Pão de forma", 5),
  folha("f2", "diario", "Domingo\nAlmoço com a família", 60),
  folha("f3", "treino", "Peito e tríceps", 1),
  folha("f4", "viagem", "Roteiro de Gramado", 0),
  folha("f5", "diario", "", 30),
];

/** O app de mentira: o que a tela pede a ele, com as folhas e os blocos dados. */
class Casa extends FolhasMixin(class {
  connectedCallback() {}
  disconnectedCallback() {}
}) {
  constructor(dados = {}) {
    super();
    this._data = { blocks: BLOCOS, pages: FOLHAS, ...dados };
    this._query = "";
    this._now = AGORA;
    this._dark = false;
    this.desenhos = 0;
    this.aberta = null;
    this.updateComplete = Promise.resolve();
    this.renderRoot = null;
  }
  requestUpdate() { this.desenhos++; }
  _allBlocks() { return this._data.blocks; }
  _block(id) { return this._data.blocks.find((b) => b.id === id); }
  _pagesOf(id) { return this._data.pages.filter((p) => p.block === id); }
  _shelfWho(k) { return JSON.parse(guardado.get(k) || '"*"'); }
  _vistos(quem, arq) { return this._allBlocks().filter((b) => (arq || !b.archived) && (quem === "*" || !b.owner || b.owner === quem)); }
  _cat(id) { return this._cats().find((c) => c.id === id) || null; }
  _cats() { return [{ id: "casa", name: "Casa", color: "verde" }, { id: "pessoal", name: "Pessoal", color: "lilas" }]; }
  _catsOn() { return true; }
  _catsFiltro() { return this._cats(); }
  _catEscolhida(k) { return JSON.parse(guardado.get(k) || '""'); }
  _whoOn() { return true; }
  _invAgrupar() { return []; }
  _shelfGroups(blocos, como) {
    const nomes = como === "cat" ? [...this._cats().map((c) => [c.id, c.name, c.color]), ["", "Sem categoria"]] : [["Ana", "Ana"], ["Beto", "Beto"], ["", "De todos"]];
    return nomes.map(([k, nome, cor]) => ({ k, nome, ic: "tag", cor, blocks: blocos.filter((b) => ((como === "cat" ? b.category : b.owner) || "") === k) })).filter((g) => g.blocks.length);
  }
  _cv(b) { return `--c:${b.color}`; }
  _haptic() {}
  _renderHead(t) { return html`<h1>${t}</h1>`; }
  _vazia(ic, titulo, frase, primeiro) { return html`<h2>${titulo}</h2>${frase}${primeiro ? html`<button @click=${() => {}}>Novo bloco</button>` : ""}`; }
  _buscaNada(a, b, limpa) { return html`<p>Nada com esse nome. Tente outra palavra.</p><button aria-label="Limpar embaixo" @click=${limpa}>Limpar</button>`; }
  _semBlocos(frase, rotulo, ic, chaves) { return html`<p>${frase}</p><button @click=${() => guarda(chaves)}>${rotulo}</button>`; }
  _filtrosVal(quem) { return quem === "*" ? "" : quem; }
  _renderFiltros(id, k, vale, corpo) { return html`<p>Filtros · ${vale}</p>${corpo}`; }
  _renderWhoChips() { return ""; }
  _renderCatChips() { return ""; }
  _renderArquivados(on, muda) { return html`<button aria-label="A chave dos arquivados" @click=${muda}>Incluir arquivados</button>`; }
  _dobraGrupo(k, id) { guarda({ [k]: [id] }); }
  _openPage(bloco, pagina) { this.aberta = [bloco, pagina]; }
  /** As linhas desenhadas: [id da folha, o que se lê nela]. */
  linhas() { return controls(this._renderSearch()).filter((c) => /class="row block-row folha"/.test(c.attrs)).map((c) => [/data-folha="([^"]*)"/.exec(c.attrs)[1], c.text]); }
  ids() { return this.linhas().map(([id]) => id); }
}
const muitas = (n) => Array.from({ length: n }, (_, i) => folha(`m${i}`, ["mercado", "diario"][i % 2], `Folha ${i}`, i));

describe("o nome de uma folha", () => {
  const p = (t) => ({ text: t });
  it("é a primeira linha escrita, como se lê: o link pelo nome, sem os códigos do negrito", () => {
    assert.equal(nomeDe(p("\n  \n**Feira** de  sábado\nTomate")), "Feira de sábado");
    assert.equal(nomeDe(p("[Receita da vó](https://www.exemplo.com.br/1)\nCenoura")), "Receita da vó");
    assert.equal(nomeDe(p("☐ Leite\n☐ Pão")), "☐ Leite");
    assert.equal(nomeDe(p("")), "");
    assert.equal(nomeDe({}), "");
  });
  it("sai inteiro, sem «…»; de um parágrafo comprido, a primeira frase, e o resto vai embaixo", () => {
    const comprido = "O pedreiro vem na segunda de manhã ver o vazamento da pia e trocar o registro do banheiro de cima";
    assert.equal(nomeDe(p(comprido)), comprido);
    assert.equal(trechoDe(p(`${comprido}\nPagar em dinheiro`), ""), "", "sem busca, o resto da folha não aparece");
    const ditado = p("Consulta com o Dr. João na terça às nove da manhã. Levar os exames, a carteirinha e a lista dos remédios que a Ana toma hoje, e perguntar se a dose da noite muda.\nRua das Flores, 10");
    assert.equal(nomeDe(ditado), "Consulta com o Dr. João na terça às nove da manhã.");
    assert.match(trechoDe(ditado, ""), /^Levar os exames.*se a dose da noite muda\.$/);
    const sem = p(Array.from({ length: 60 }, (_, i) => `palavra${i}`).join(" "));
    assert.ok(nomeDe(sem).length <= 150 && /^palavra0 .*palavra\d+$/.test(nomeDe(sem)), "sem ponto, termina no fim de uma palavra");
    assert.equal(`${nomeDe(sem)} ${trechoDe(sem, "")}`.slice(0, 200), sem.text.slice(0, 200), "nada se perde entre os dois");
    assert.equal(nomeDe(p("x".repeat(400))).length, 150);
  });
});

describe("o trecho com o que se procura", () => {
  const p = { text: `Mercado da semana\n${Array.from({ length: 30 }, (_, i) => `item número ${i}`).join("\n")}\nComprar ração do Rex no sábado\nFim` };
  it("começa numa palavra inteira perto dela, com as linhas separadas por « · »", () => {
    const t = trechoDe(p, "racao rex");
    assert.match(t, /^…\S+ .*item número 29 · Comprar ração do Rex no sábado · Fim$/);
    assert.ok(t.indexOf("ração") < 60, t);
  });
  it("o que só está no nome da folha ou do bloco: o que vem depois do nome", () => {
    assert.match(trechoDe(p, "semana"), /^item número 0 · item número 1 · /);
    assert.match(trechoDe(p, "outra coisa"), /^item número 0 · /);
    assert.equal(trechoDe({ text: "Só o nome" }, "nome"), "");
  });
});

describe("a ordem e a busca", () => {
  it("da que mudou por último para a mais antiga, e as dos arquivados no fim", () => {
    const c = new Casa();
    assert.deepEqual(folhasDe(BLOCOS, (b) => c._pagesOf(b.id)).map((f) => f.p.id), ["f3", "f1", "f5", "f2", "f4"]);
  });
  it("todas as palavras, em qualquer ordem, sem acento; antes a frase, depois as palavras e, por último, com o nome do bloco", () => {
    const b = { id: "x", name: "Mercado" }, arq = { id: "y", name: "Casa", archived: 1 };
    const todas = [
      { b, p: { id: "nome", text: "Leite" } },
      { b, p: { id: "palavras", text: "Leite do mercado" } },
      { b, p: { id: "frase", text: "O mercado LEITE" } },
      { b, p: { id: "nada", text: "Pão" } },
      { b: arq, p: { id: "arquivada", text: "mercado leite" } },
    ];
    const achadas = (q) => procura(todas, q).map((f) => f.p.id);
    assert.deepEqual(achadas("mercado leite"), ["frase", "palavras", "nome", "arquivada"]);
    assert.deepEqual(achadas(" LEITE   mercado"), ["palavras", "frase", "nome", "arquivada"]);
    assert.deepEqual(achadas("pao"), ["nada"]);
    assert.deepEqual(achadas("mercado"), ["palavras", "frase", "arquivada", "nome", "nada"].filter((x) => x !== "arquivada").concat("arquivada"), "o nome do bloco traz as folhas dele");
    assert.deepEqual(achadas("queijo"), []);
    assert.equal(procura(todas, "  "), todas);
  });
});

describe("a tela", () => {
  it("uma linha por folha: a primeira linha, o bloco e o dia; as dos arquivados, só com o Incluir arquivados", () => {
    const c = new Casa();
    assert.deepEqual(c.linhas(), [
      ["f3", "Peito e tríceps Treino · hoje, 11:00"],
      ["f1", "Lista da semana Mercado · hoje, 07:00"],
      ["f5", "Folha em branco Diário · ontem, 06:00"],
      ["f2", "Domingo Diário · ter, 22 dez"],
    ]);
    assert.match(text(c._renderSearch()), /4 folhas Folhas 4 folhas/, "a contagem e o cartão com o nome do que ele tem");
    click(c._renderSearch(), /A chave dos arquivados/);
    assert.deepEqual(c.linhas().at(-1), ["f4", "Roteiro de Gramado Viagem · hoje, 12:00 · arquivado"]);
  });
  it("cada folha uma vez só, com uma, vinte, vinte e uma ou duzentas", () => {
    for (const n of [1, 19, 20, 21, 40, 199, 200]) {
      const ids = new Casa({ pages: muitas(n) }).ids();
      assert.deepEqual(ids, muitas(n).map((p) => p.id), `${n} folhas`);
    }
  });
  it("procurando: quantas achou, o trecho e a marca; nada achado, a frase e o Limpar", () => {
    const c = new Casa();
    c._query = "pao";
    assert.match(text(c._renderSearch()), /1 folha encontrada/);
    assert.deepEqual(c.linhas(), [["f1", "Lista da semana ☐ Leite · ☐ Pão de forma Mercado · hoje, 07:00"]]);
    assert.match(render(c._renderSearch()).html, /☐ <mark>Pão<\/mark> de forma/);
    c._query = "queijo";
    assert.match(text(c._renderSearch()), /Nada com esse nome\. Tente outra palavra\./);
    click(c._renderSearch(), /Limpar embaixo/);
    assert.equal(c._query, "");
  });
  it("sem folha: por falta de bloco, por falta de folha, todas arquivadas e pelos filtros", () => {
    const le = (dados) => text(new Casa(dados)._renderSearch());
    assert.match(le({ blocks: [], pages: [] }), /Nenhuma folha Cada folha fica dentro de um bloco\. Crie o primeiro\. Novo bloco/);
    assert.match(le({ pages: [] }), /Nenhuma folha Toque em Adicionar para escrever a primeira\.$/);
    const arq = new Casa({ pages: [FOLHAS[3]] });
    assert.match(text(arq._renderSearch()), /Todas as folhas estão em blocos arquivados\./);
    controls(arq._renderSearch()).findLast((x) => x.text === "Incluir arquivados").on.click();
    assert.deepEqual(arq.ids(), ["f4"]);
    guarda({ "memoria.buscar.pessoa": "Beto", "memoria.buscar.categoria": "pessoal", "memoria.buscar.arquivados": false });
    const c = new Casa();
    assert.match(text(c._renderSearch()), /Nenhuma folha com esses filtros\./);
    click(c._renderSearch(), "Limpar filtros");
    assert.equal(c.ids().length, 4);
  });
  it("o Filtros vale para as folhas: as do bloco da categoria e as de quem foi escolhido (com as de todos)", () => {
    const c = new Casa();
    guarda({ "memoria.buscar.categoria": "pessoal" });
    assert.deepEqual(c.ids(), ["f5", "f2"]);
    guarda({ "memoria.buscar.categoria": "sem" });
    assert.deepEqual(c.ids(), ["f3"]);
    guarda({ "memoria.buscar.categoria": "", "memoria.buscar.pessoa": "Ana" });
    assert.deepEqual(c.ids(), ["f1", "f5", "f2"]);
    assert.match(text(c._renderSearch()), /Filtros · Ana/);
  });
  it("o Agrupar por começa no Nenhum, com as mais novas da casa em cima, e guarda a escolha", () => {
    const c = new Casa();
    assert.match(render(c._renderSearch()).html, /class="on" role="radio" aria-checked="true"[^>]*><svg\/?[\s\S]*?<span>Nenhum<\/span>/);
    click(c._renderSearch(), "Categoria");
    const titulos = () => [...render(c._renderSearch()).html.matchAll(/<b>([^<]*)<\/b><span class="grp-n">([^<]*)</g)].map((m) => `${m[1]}: ${m[2]}`);
    assert.deepEqual(titulos(), ["Casa: 1 folha", "Pessoal: 2 folhas", "Sem categoria: 1 folha"]);
    assert.deepEqual(c.ids(), ["f1", "f5", "f2", "f3"], "em cada grupo, da mais nova para a mais antiga");
    click(c._renderSearch(), "Pessoal 2 folhas"); // o título fecha o grupo
    assert.deepEqual(c.ids(), ["f1", "f3"]);
    assert.match(text(c._renderSearch()), /4 folhas/, "a contagem de cima é a de todas, também com um grupo fechado");
  });
  it("tocar abre a folha no bloco dela; só o que se procurou segue marcado nela", () => {
    const c = new Casa();
    const toca = (q) => {
      c._query = q;
      const linha = controls(c._renderSearch()).find((x) => /data-folha="f1"/.test(x.attrs));
      linha.on.click({ currentTarget: { getBoundingClientRect: () => ({ top: 300 }) } });
      return [c.aberta, c._achada];
    };
    assert.deepEqual(toca(""), [["mercado", "f1"], ""]);
    assert.deepEqual(toca("leite"), [["mercado", "f1"], "f1"]);
  });
  it("o Voltar da folha: a linha dela no mesmo lugar da tela", async () => {
    const c = new Casa();
    const rolou = [];
    const main = { scrollBy: (o) => rolou.push(o.top) };
    let linha = { getBoundingClientRect: () => ({ top: 900 }) };
    c.renderRoot = { querySelector: (s) => (s === "main" ? main : s === '.folha[data-folha="f1"]' ? linha : null) };
    await c._folhasNoLugar();
    assert.deepEqual(rolou, [], "sem ter aberto nenhuma");
    c._abreFolha(BLOCOS[1], FOLHAS[0], "", { getBoundingClientRect: () => ({ top: 260 }) });
    const quadros = [];
    globalThis.requestAnimationFrame = (f) => quadros.push(f);
    await c._folhasNoLugar();
    await c._folhasNoLugar();
    assert.deepEqual(rolou, [640], "uma vez só");
    linha = { getBoundingClientRect: () => ({ top: 266 }) }; // as de cima, já desenhadas, têm outra altura
    while (quadros.length) quadros.shift()();
    assert.deepEqual(rolou, [640, 640], "e de novo com a altura de verdade");
    c._abreFolha(BLOCOS[1], FOLHAS[0], "", { getBoundingClientRect: () => ({ top: 260 }) });
    linha = null; // foi apagada
    await c._folhasNoLugar();
    assert.deepEqual([rolou.length, quadros.length], [2, 0]);
  });
});

describe("com milhares de folhas", () => {
  /** A marca das que faltam, na tela desenhada: [ate, de] de cada lista. */
  const faltam = (c) => [...render(c._renderSearch()).html.matchAll(/<div class="faltam" data-ate="(\d+)" data-de="(\d+)">/g)].map((m) => [+m[1], +m[2]]);
  const todas = (n) => muitas(n).map((p) => p.id);
  /** A marca de uma lista como a tela a dá: onde está (top), a lista dela e o que vem depois. */
  const marca = ([ate, de], top, grupo = ":-", depois = null) => ({ dataset: { ate: String(ate), de: String(de) }, closest: () => ({ dataset: { grupo }, nextElementSibling: null }), nextElementSibling: depois, getBoundingClientRect: () => ({ top }) });
  const comTela = (c) => {
    c.renderRoot = { querySelector: () => ({ getBoundingClientRect: () => ({ top: 0 }), scrollBy() {} }), querySelectorAll: () => [] };
    return c;
  };
  globalThis.CSS ??= { supports: () => true };

  it("as linhas à vista: as primeiras da tela, as alcançadas e as do fim; um grupo aberto nunca fica só com o título", () => {
    const g = (id, n, fechado = false) => ({ id, fechado, folhas: { length: n } });
    assert.deepEqual(linhasAVista([g("a", 1234)]), [[LEVA, 1234]]);
    assert.deepEqual(linhasAVista([g("a", 150), g("b", 300), g("c", 500), g("d", 9), g("e", 40, true)]), [[150, 150], [50, 300], [20, 500], [9, 9], [0, 0]]);
    assert.deepEqual(linhasAVista([g("a", 1000)], { a: [400, 1000] }), [[400, 1000]]);
    assert.deepEqual(linhasAVista([g("a", 1000)], { a: [200, 800] }), [[200, 800]]);
    assert.deepEqual(linhasAVista([g("a", 1000)], { a: [800, 800] }), [[1000, 1000]], "as duas pontas se encontraram: inteira");
    assert.deepEqual(linhasAVista([g("a", 90)], { a: [400, 1000] }), [[90, 90]], "a lista encolheu");
  });
  it("desenha 200, conta todas, e o resto entra de 200 em 200 quando chega perto, sem repetir nem pular nenhuma", () => {
    const c = comTela(new Casa({ pages: muitas(1234) }));
    assert.match(text(c._renderSearch()), /1\.234 folhas Folhas 1\.234 folhas/);
    assert.deepEqual([c.ids(), faltam(c)], [todas(1234).slice(0, 200), [[200, 1234]]]);
    for (const n of [400, 600, 800, 1000, 1200]) {
      c._folhasPerto([marca(faltam(c)[0], 1500)]);
      assert.deepEqual([c.ids(), faltam(c)], [todas(1234).slice(0, n), [[n, 1234]]]);
    }
    c._folhasPerto([marca(faltam(c)[0], 1500)]);
    assert.deepEqual([c.ids(), faltam(c)], [todas(1234), []], "acabou: não há mais o que vigiar");
    assert.ok(c.desenhos >= 6);
  });
  it("outra busca, outro filtro ou outro agrupamento recomeça do alto; escrever numa folha, não", () => {
    const c = comTela(new Casa({ pages: muitas(900) }));
    c._folhasPerto([marca((c.ids(), faltam(c)[0]), 1500)]);
    assert.equal(c.ids().length, 400);
    c._data = { ...c._data, pages: c._data.pages.map((p) => (p.id === "m3" ? { ...p, text: "Folha mudada" } : p)) };
    assert.equal(c.ids().length, 400);
    c._query = "folha";
    assert.equal(c.ids().length, 200);
  });
  it("o End vai à última de todas, e quem sobe encontra as de antes", async () => {
    const c = comTela(new Casa({ pages: muitas(1234) }));
    c.ids();
    const focadas = [];
    const comoATela = () => {
      const f = faltam(c)[0];
      const lista = { querySelector: () => f && marca(f, 5000, ":-", f[1] < 1234 ? { firstElementChild: null } : null) };
      const linhas = c.ids().map((id) => ({ id, focus: () => focadas.push(id) }));
      c.renderRoot = { activeElement: { matches: (s) => s === ".folha" }, querySelector: () => ({ getBoundingClientRect: () => ({ top: 0 }) }), querySelectorAll: (s) => (s === ".folha" ? linhas : [lista]) };
    };
    comoATela();
    Object.defineProperty(c, "updateComplete", { get: () => (comoATela(), Promise.resolve()) });
    const tecla = (key) => ({ key, parado: 0, preventDefault() { this.parado++; }, stopImmediatePropagation() { this.parado++; } });
    const seta = tecla("ArrowDown");
    await c._folhasFim(seta);
    assert.deepEqual([seta.parado, focadas], [0, []], "as outras teclas são do teclas.js");
    const fim = tecla("End");
    await c._folhasFim(fim);
    assert.deepEqual([fim.parado, focadas], [2, ["m1233"]]);
    assert.deepEqual(faltam(c), [[200, 1200]]);
    assert.deepEqual(c.ids(), [...todas(1234).slice(0, 200), ...todas(1234).slice(1200)]);
    await c._folhasFim(tecla("End"));
    assert.deepEqual(faltam(c), [[200, 1200]], "outro End não traz mais");
    c._folhasPerto([marca([200, 1200], -900, ":-", { firstElementChild: { getBoundingClientRect: () => ({ top: 40 }) } })]);
    assert.deepEqual(faltam(c), [[200, 1000]], "de baixo para cima, entram as de antes das que já se veem");
    for (let i = 0; i < 4; i++) c._folhasPerto([marca(faltam(c)[0], -900)]);
    assert.deepEqual([c.ids(), faltam(c)], [todas(1234), []]);
  });
  it("com a lista inteira na tela, o End é o do teclas.js", async () => {
    const c = new Casa();
    c.renderRoot = { activeElement: { matches: () => true }, querySelectorAll: () => [{ querySelector: () => null }] };
    const e = { key: "End", preventDefault() { assert.fail(); }, stopImmediatePropagation() { assert.fail(); } };
    await c._folhasFim(e);
    c.renderRoot = { activeElement: { matches: () => false } }; // o foco noutro lugar
    await c._folhasFim(e);
    c.renderRoot = null;
    await c._folhasFim(e);
  });
  it("sem o overflow-anchor (o Safari), o que entra em cima não empurra a tela", async () => {
    const real = CSS.supports;
    CSS.supports = () => false;
    try {
      const c = new Casa({ pages: muitas(1234) });
      c.ids();
      const rolou = [];
      let topo = 40;
      c.renderRoot = { querySelector: () => ({ getBoundingClientRect: () => ({ top: 0 }), scrollBy: (o) => rolou.push(o.top) }) };
      c._folhasPerto([marca([200, 1200], -900, ":-", { firstElementChild: { getBoundingClientRect: () => ({ top: topo }) } })]);
      topo = 13040;
      await c.updateComplete;
      await null;
      assert.deepEqual(rolou, [13000]);
      c._folhasPerto([marca([200, 1000], 1500)]);
      await null;
      assert.deepEqual(rolou, [13000], "o que entra embaixo não mexe em nada");
    } finally {
      CSS.supports = real;
    }
  });
  it("só vigia enquanto falta alguma, dentro do que rola e com folga", () => {
    const c = new Casa({ pages: muitas(1234) });
    c.ids();
    const vigias = [];
    globalThis.IntersectionObserver = class {
      constructor(chama, op) { Object.assign(this, { chama, op, vistos: [] }); vigias.push(this); }
      observe(el) { this.vistos.push(el); }
      disconnect() { this.parou = true; }
    };
    const f = marca([200, 1234], 1500);
    let na = [f];
    const main = { getBoundingClientRect: () => ({ top: 0 }) };
    c.renderRoot = { querySelector: () => main, querySelectorAll: () => na };
    c._folhasVigia();
    assert.deepEqual([vigias[0].vistos, vigias[0].op], [[f], { root: main, rootMargin: "1600px 0px" }]);
    vigias[0].chama([{ isIntersecting: false, target: f }]);
    assert.equal(c.ids().length, 200);
    vigias[0].chama([{ isIntersecting: true, target: f }]);
    assert.equal(c.ids().length, 400);
    na = [];
    c._folhasVigia();
    assert.deepEqual([vigias.length, vigias[0].parou, c._folhasOlho], [1, true, null]);
  });
  it("a mesma lista enquanto nada muda, e o texto é lido antes da primeira letra do Procurar, aos poucos", () => {
    mock.timers.enable({ apis: ["setTimeout"] });
    try {
      let lidas = 0;
      const pages = muitas(700).map((p) => ({ ...p, get text() { lidas++; return "Leite"; } }));
      const c = new Casa({ pages });
      const vistos = c._vistos("*");
      const uma = c._folhasDaTela(vistos, "");
      assert.equal(c._folhasDaTela(c._vistos("*"), ""), uma);
      assert.equal(lidas, 0, "abrir a tela não lê o texto de todas");
      mock.timers.tick(20);
      assert.equal(lidas, 300);
      mock.timers.tick(20);
      mock.timers.tick(20);
      mock.timers.tick(20);
      assert.equal(lidas, 700);
      assert.equal(c._folhasDaTela(vistos, "leite").length, 700);
      assert.equal(c._folhasDaTela(vistos, "lei").length, 700);
      assert.equal(lidas, 700, "a busca usa o que já foi lido");
      c._data = { ...c._data };
      assert.notEqual(c._folhasDaTela(vistos, ""), uma, "os dados mudaram: outra lista");
      c.disconnectedCallback();
      mock.timers.tick(100);
    } finally {
      mock.timers.reset();
    }
  });
  it("a tecla é ouvida enquanto a tela existe", () => {
    const ouve = [];
    const antes = [window.addEventListener, window.removeEventListener];
    window.addEventListener = (...a) => ouve.push(["liga", ...a]);
    window.removeEventListener = (...a) => ouve.push(["desliga", ...a]);
    try {
      const c = new Casa();
      c.connectedCallback();
      c.disconnectedCallback();
      assert.deepEqual(ouve.map((x) => [x[0], x[1], x[3]]), [["liga", "keydown", true], ["desliga", "keydown", true]]);
      assert.equal(ouve[0][2], ouve[1][2]);
    } finally {
      [window.addEventListener, window.removeEventListener] = antes;
    }
  });
});