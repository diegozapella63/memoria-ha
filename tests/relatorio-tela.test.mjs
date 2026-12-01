// O Relatório numa tela do app (frontend/src/relatorio.js, igual no ResolvIA): o <rel-corpo> põe a parte que o servidor
// fez num Shadow DOM só dela, o Baixar PDF baixa pela página de cima (o app do Home Assistant no Android), o nome do
// arquivo leva o dia, as escolhas e os emojis que faltam vêm no <main>, e o app desenha esses emojis num canvas.
// Uma página de mentira, mínima, posta antes do import (o arquivo procura o HTMLElement e o customElements ao carregar).
import { test, afterEach } from "node:test";
import assert from "node:assert/strict";

const definidos = new Map();
globalThis.HTMLElement = class {
  attachShadow(o) {
    this.shadowRoot = { mode: o.mode, innerHTML: "", trocas: 0 };
    let html = "";
    Object.defineProperty(this.shadowRoot, "innerHTML", {
      get: () => html,
      set: (v) => {
        html = v;
        this.shadowRoot.trocas++;
      },
    });
    return this.shadowRoot;
  }
};
globalThis.customElements = { get: (n) => definidos.get(n), define: (n, c) => definidos.set(n, c) };
const { RelCorpo, baixarNoTopo, nomeDoDia, dadosDaParte, desenharEmojis } = await import("../frontend/src/relatorio.js");

const guardados = { window: globalThis.window, document: globalThis.document, MouseEvent: globalThis.MouseEvent };
afterEach(() => Object.assign(globalThis, guardados));

test("o <rel-corpo> é registrado uma vez e põe o relatório no Shadow DOM dele, sem desenhar de novo o mesmo", () => {
  assert.equal(definidos.get("rel-corpo"), RelCorpo);
  const el = new RelCorpo();
  assert.equal(el.html, "", "vazio antes de receber");
  el.html = "<style>h1{}</style><main><h1>Relatório de blocos</h1></main>";
  assert.equal(el.shadowRoot.mode, "open");
  assert.equal(el.shadowRoot.innerHTML, "<style>h1{}</style><main><h1>Relatório de blocos</h1></main>");
  assert.equal(el.html, "<style>h1{}</style><main><h1>Relatório de blocos</h1></main>");
  el.html = "<style>h1{}</style><main><h1>Relatório de blocos</h1></main>";
  assert.equal(el.shadowRoot.trocas, 1, "o mesmo texto não desenha de novo");
  el.html = null;
  assert.equal(el.shadowRoot.innerHTML, "");
  assert.equal(el.html, "");
  el.html = undefined;
  assert.equal(el.shadowRoot.trocas, 2);
});

/** Uma página de cima de mentira: o link criado, o clique e se saiu da página depois. */
function paginaDeCima() {
  const doc = {
    criados: [],
    body: {
      filhos: [],
      appendChild(l) {
        this.filhos.push(l);
      },
      removeChild(l) {
        this.filhos = this.filhos.filter((x) => x !== l);
      },
    },
    createElement(tag) {
      const l = { tag, style: {}, cliques: [], dispatchEvent(ev) {
        this.cliques.push(ev.type);
        this.naPagina = doc.body.filhos.includes(this);
      } };
      doc.criados.push(l);
      return l;
    },
  };
  globalThis.MouseEvent = class {
    constructor(type) {
      this.type = type;
    }
  };
  globalThis.window = { top: { document: doc } };
  return doc;
}

test("Baixar PDF: o link vai para a página de cima, com o nome do arquivo, e o clique daqui não segue", () => {
  const doc = paginaDeCima();
  let parou = 0;
  const a = { href: "https://casa.local/api/hassio_ingress/x/relatorio.pdf", getAttribute: (k) => (k === "download" ? "memoria-2026-12-01.pdf" : null) };
  assert.equal(baixarNoTopo({ currentTarget: a, preventDefault: () => parou++ }), true);
  const [l] = doc.criados;
  assert.equal(l.tag, "a");
  assert.equal(l.href, a.href);
  assert.equal(l.download, "memoria-2026-12-01.pdf");
  assert.equal(l.target, "_blank");
  assert.equal(l.style.display, "none");
  assert.deepEqual(l.cliques, ["click"]);
  assert.equal(l.naPagina, true, "clicado já na página");
  assert.deepEqual(doc.body.filhos, [], "e tirado depois");
  assert.equal(parou, 1);
  // sem o download no link: o nome fica com o navegador
  const sem = { href: "/relatorio.pdf", getAttribute: () => null };
  assert.equal(baixarNoTopo({ currentTarget: sem, preventDefault() {} }), true);
  assert.equal(doc.criados[1].download, "");
});

test("Baixar PDF: sem o link, sem endereço ou noutra origem (a página de cima não deixa), o link baixa como sempre", () => {
  paginaDeCima();
  assert.equal(baixarNoTopo(null), false);
  assert.equal(baixarNoTopo({}), false);
  assert.equal(baixarNoTopo({ currentTarget: { href: "" } }), false);
  let parou = 0;
  globalThis.window = {
    get top() {
      throw new Error("SecurityError: outra origem");
    },
  };
  assert.equal(baixarNoTopo({ currentTarget: { href: "/r.pdf", getAttribute: () => null }, preventDefault: () => parou++ }), false);
  assert.equal(parou, 0);
});

test("o nome do arquivo leva o dia: pendencias-2026-03-04.pdf", () => {
  assert.equal(nomeDoDia("memoria", new Date(2026, 2, 4, 23, 59)), "memoria-2026-03-04.pdf");
  assert.equal(nomeDoDia("memoria", new Date(2026, 11, 25)), "memoria-2026-12-25.pdf");
  const hoje = new Date();
  assert.equal(nomeDoDia("x"), `x-${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, "0")}-${String(hoje.getDate()).padStart(2, "0")}.pdf`);
});

test("as escolhas e os emojis que faltam vêm no <main>, com as entidades do HTML desfeitas", () => {
  const esc = (o) => JSON.stringify(o).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const escolhas = { categoria: "Casa & Jardim", bloco: "<Mercado> d'Ana", blocos: [{ id: "b1", nome: "Mercado" }] };
  const parte = `<style>main{}</style><main class="rel" data-escolhas="${esc(escolhas)}" data-faltam="${esc(["🍕", "🎉"])}"><h1>Relatório</h1></main>`;
  assert.deepEqual(dadosDaParte(parte), { escolhas, faltam: ["🍕", "🎉"] });
  // sem <main>, sem os dados ou com um JSON quebrado: o vazio de cada um
  assert.deepEqual(dadosDaParte("<p>erro</p>"), { escolhas: null, faltam: [] });
  assert.deepEqual(dadosDaParte(null), { escolhas: null, faltam: [] });
  assert.deepEqual(dadosDaParte("<main>sem dados</main>"), { escolhas: null, faltam: [] });
  assert.deepEqual(dadosDaParte('<main data-escolhas="{quebrado" data-faltam="[1,">'), { escolhas: null, faltam: [] });
});

/** Um canvas de mentira: cada emoji pinta (ou não) um pixel, e o que foi pedido ao contexto fica guardado. */
function canvasDeMentira(pinta) {
  const pedidos = [];
  globalThis.document = {
    createElement(tag) {
      assert.equal(tag, "canvas");
      const c = {
        getContext(tipo, op) {
          pedidos.push(["contexto", tipo, op.willReadFrequently, c.width, c.height]);
          let atual = "";
          return {
            clearRect: (...a) => pedidos.push(["limpa", ...a]),
            fillText: (t, x, y) => {
              atual = t;
              pedidos.push(["escreve", t, x, y]);
            },
            getImageData: (x, y, w, h) => {
              const data = new Uint8ClampedArray(w * h * 4);
              const a = pinta[atual];
              if (a != null) data.set([20, 26, 34, a], 4 * 100);
              return { data };
            },
          };
        },
      };
      return c;
    },
  };
  return pedidos;
}

test("os emojis do PDF: o app desenha 48 × 48 os que faltam e manda os bytes; o que não aparece no aparelho fica de fora", () => {
  const pedidos = canvasDeMentira({ "🍕": 255, "🎉": 5 });
  const g = desenharEmojis(["🍕", "🎉", "🙂"]);
  assert.deepEqual(Object.keys(g), ["🍕"], "o 🎉 quase transparente (5) e o 🙂 sem pixel nenhum não vão");
  const bytes = Buffer.from(g["🍕"], "base64");
  assert.equal(bytes.length, 48 * 48 * 4);
  assert.deepEqual([...bytes.subarray(400, 404)], [20, 26, 34, 255]);
  assert.deepEqual(pedidos[0], ["contexto", "2d", true, 48, 48]);
  assert.deepEqual(pedidos.filter((p) => p[0] === "escreve").map((p) => p.slice(1)), [["🍕", 24, 26], ["🎉", 24, 26], ["🙂", 24, 26]]);
  assert.equal(pedidos.filter((p) => p[0] === "limpa").length, 3);
  // nada a desenhar
  assert.deepEqual(desenharEmojis(null), {});
  assert.deepEqual(desenharEmojis([]), {});
});

test("os emojis do PDF: sem canvas (um aparelho que não deixa), nada vai, e o PDF sai como antes", () => {
  globalThis.document = {
    createElement: () => ({ getContext: () => null }),
  };
  assert.deepEqual(desenharEmojis(["🍕"]), {});
  globalThis.document = undefined;
  assert.deepEqual(desenharEmojis(["🍕"]), {});
});
