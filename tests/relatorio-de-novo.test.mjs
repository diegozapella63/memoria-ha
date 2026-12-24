// MemorIA 1.118.0 (a revisão da primeira versão): o relatório que não carrega diz o porquê, com o Tentar de novo embaixo, e abre
// sozinho quando a conexão volta. Antes, sem conexão, cada desenho da tela pedia o relatório outra vez, sem parar.
import { describe, it, afterEach } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { novaPagina } from "./_pagina.mjs";

novaPagina(); // o lit procura o navegador quando carrega
const { naoVeio } = await import("../frontend/src/busca.js");
const { temFolha } = await import("../frontend/src/util.js");
const { semFrase } = await import("../frontend/src/api.js");

const src = readFileSync(new URL("../frontend/src/memoria-app.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");
/** Um método da classe do app, para rodar com um this de mentira. */
const metodo = (nome, usa = {}) => {
  const i = src.indexOf(`\n  ${nome}(`);
  assert.ok(i > 0, nome);
  return new Function(...Object.keys(usa), `return function ${src.slice(i + 3, src.indexOf("\n  }\n", i) + 4)}`)(...Object.values(usa));
};
const vez = () => new Promise((r) => setImmediate(r));
const fetchDeAntes = globalThis.fetch;
afterEach(() => (globalThis.fetch = fetchDeAntes));

/** A tela do relatório, com o que o servidor responde a cada pedido. */
function tela(respostas) {
  const t = {
    pedidos: 0,
    desenhos: 0,
    nome: "relatorio",
    ruim: false, // os dados não abriram
    _dadosNaoAbriu: () => t.ruim,
    _data: { pages: [{ id: "p1", text: "Bolo de fubá" }] },
    _view: () => ({ name: t.nome }),
    _repQuery: () => "parte=1",
    requestUpdate: () => t.desenhos++,
    api: { reportUrl: (k) => `relatorio?${k}` },
    _repEmojis() {},
    _repLoad: metodo("_repLoad", { naoVeio, temFolha, semFrase, dadosDaParte: () => ({ escolhas: null, faltam: [] }) }),
    _repDeNovo: metodo("_repDeNovo"),
    _voltou: metodo("_voltou"),
  };
  globalThis.fetch = async () => {
    const r = respostas[Math.min(t.pedidos++, respostas.length - 1)];
    if (r instanceof Error) throw r;
    return { ok: r.ok !== false, status: r.ok === false ? r.status || 502 : 200, text: async () => r.texto };
  };
  return t;
}
const SEM_REDE = new TypeError("Failed to fetch");

describe("o relatório que não carrega", () => {
  it("sem conexão: a frase, um pedido só, e o Tentar de novo pede outra vez", async () => {
    const t = tela([SEM_REDE, { texto: "<main>pronto</main>" }]);
    t._repLoad();
    await vez();
    assert.equal(t._repErro, "Sem conexão com o Home Assistant.");
    for (let i = 0; i < 5; i++) t._repLoad(); // cada desenho da tela passa por aqui
    await vez();
    assert.equal(t.pedidos, 1);
    t._repDeNovo();
    assert.equal(t._repErro, "");
    t._repLoad();
    await vez();
    assert.equal(t.pedidos, 2);
    assert.equal(t._repHtml, "<main>pronto</main>");
    assert.equal(t._repErro, "");
  });

  it("o app parado diz que ele não respondeu", async () => {
    const t = tela([{ ok: false, texto: "" }]);
    t._repLoad();
    await vez();
    assert.equal(t._repErro, "O MemorIA não respondeu.");
  });

  it("1.121.0: a sessão do Home Assistant que acabou diz isso, e não que o app parou", async () => {
    for (const status of [401, 403]) {
      const t = tela([{ ok: false, status, texto: "" }]);
      t._repLoad();
      await vez();
      assert.equal(t._repErro, "A sessão do Home Assistant expirou. Recarregue a página.");
    }
  });

  it("a conexão voltou: só o que tinha falhado abre de novo", async () => {
    const t = tela([SEM_REDE, { texto: "ok" }]);
    t._repLoad();
    await vez();
    t._voltou();
    t._repLoad();
    await vez();
    assert.equal(t.pedidos, 2);
    assert.equal(t._repHtml, "ok");
    const antes = t.desenhos;
    t._voltou();
    t._repLoad();
    assert.equal(t.pedidos, 2, "com o relatório na tela, nada é pedido");
    assert.equal(t.desenhos, antes);
  });

  it("1.119.0: na casa sem folha nenhuma, nada é pedido; com a primeira, o relatório vem", async () => {
    const t = tela([{ texto: "<main>com a folha</main>" }]);
    t._data = { pages: [{ id: "p1", text: " " }] };
    t._repLoad();
    await vez();
    assert.deepEqual([t.pedidos, t._repHtml], [0, undefined]);
    t._data = { pages: [{ id: "p1", text: "Bolo de fubá" }] };
    t._repLoad();
    t._repLoad();
    await vez();
    assert.deepEqual([t.pedidos, t._repHtml], [1, "<main>com a folha</main>"]);
  });

  it("1.120.0: com os dados que não abriram, nada é pedido; restaurados, o relatório vem", async () => {
    const t = tela([{ texto: "<main>de volta</main>" }]);
    t.ruim = true;
    t._repLoad();
    await vez();
    assert.equal(t.pedidos, 0);
    t.ruim = false;
    t._repLoad();
    await vez();
    assert.deepEqual([t.pedidos, t._repHtml], [1, "<main>de volta</main>"]);
  });

  it("sair da tela esquece o erro; a tela mostra o cartão no lugar do relatório", async () => {
    const t = tela([SEM_REDE]);
    t._repLoad();
    await vez();
    t.nome = "agora";
    t._repLoad();
    assert.equal(t._repErro, "");
    assert.match(src, /\$\{this\._repErro\s+\? deNovo\(this\._repErro, \(\) => this\._repDeNovo\(\)\)\s+: html`<rel-corpo /);
  });

  it("os Gráficos: o histórico que não veio é pedido de novo quando a conexão volta", async () => {
    let falha = true;
    const t = tela([]);
    t.nome = "graficos";
    t._histLoad = metodo("_histLoad");
    t.api = { historico: async () => { t.pedidos++; if (falha) throw new Error("caiu"); return { dias: 1 }; } };
    t._histLoad();
    await vez();
    t._histLoad();
    assert.equal(t.pedidos, 1, "com a tela aberta, um pedido só");
    falha = false;
    t._voltou();
    t._histLoad();
    await vez();
    assert.equal(t.pedidos, 2);
    assert.deepEqual(t._hist, { dias: 1 });
    t._voltou();
    t._histLoad();
    assert.equal(t.pedidos, 2, "já veio: nada é pedido");
  });

  it("a volta da conexão: a do Home Assistant e a do aparelho", () => {
    assert.match(src, /_onHa\(up\) \{[\s\S]{0,120}?this\._voltou\(\);/);
    assert.match(src, /if \(again\) \{[\s\S]{0,140}?this\._voltou\(\);/);
  });
});
