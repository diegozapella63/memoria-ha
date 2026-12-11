// 1.74.0 («Adicionar pelo CorrerIA»): o frontend/src/janela.js, numa janela de mentira. O modo janela pelo endereço, o
// histórico só na memória (o navegador não ganha entrada nenhuma; o app recebe o popstate como sempre), os avisos só para
// a página em volta com a origem desta e as ordens só dela e da mesma origem.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { janelaDaUrl, historicoNaMemoria, avisar, ouvirOrdens } from "../frontend/src/janela.js";

/** Uma janela de mentira: o history do navegador (que conta as entradas de verdade), os ouvintes e a janela de cima. */
function janelaFalsa({ dentro = true, origem = "http://casa.local:8123" } = {}) {
  const ouvintes = {};
  const doNavegador = [];
  const win = {
    location: { origin: origem },
    history: {
      state: null,
      pushState: (st) => doNavegador.push(["push", st]),
      replaceState: (st) => doNavegador.push(["replace", st]),
      go: (n) => doNavegador.push(["go", n]),
      back: () => doNavegador.push(["back"]),
      forward: () => doNavegador.push(["forward"]),
    },
    Event: class {
      constructor(type) {
        this.type = type;
      }
    },
    addEventListener: (t, f) => (ouvintes[t] = [...(ouvintes[t] || []), f]),
    removeEventListener: (t, f) => (ouvintes[t] = (ouvintes[t] || []).filter((x) => x !== f)),
    dispatchEvent: (e) => (ouvintes[e.type] || []).forEach((f) => f(e)),
  };
  const enviados = [];
  win.parent = dentro ? { postMessage: (msg, alvo) => enviados.push([msg, alvo]) } : win;
  const manda = (data, { source = win.parent, origin = origem } = {}) => (ouvintes.message || []).forEach((f) => f({ data, source, origin }));
  return { win, ouvintes, doNavegador, enviados, manda };
}
const tique = () => new Promise((r) => setTimeout(r, 5));

describe("janela.js: o modo janela pelo endereço", () => {
  it("?novo=<tipo>&janela=1: o tipo; sem o janela=1, nada", () => {
    assert.deepEqual(janelaDaUrl("?novo=folha&janela=1"), { tipo: "folha" });
    assert.deepEqual(janelaDaUrl("?janela=1&novo=categoria"), { tipo: "categoria" });
    assert.deepEqual(janelaDaUrl("?janela=1"), { tipo: "" }, "sem o tipo: o app avisa o erro");
    assert.equal(janelaDaUrl("?novo=folha"), null);
    assert.equal(janelaDaUrl("?novo=folha&janela=0"), null);
    assert.equal(janelaDaUrl(""), null);
    assert.equal(janelaDaUrl(), null);
    assert.equal(janelaDaUrl(`?janela=1&novo=${"x".repeat(80)}`).tipo.length, 40, "cortado");
  });

  it("1.98.0: a Nova folha de um equipamento do InventarIA leva o id e o nome do item", () => {
    assert.deepEqual(janelaDaUrl("?novo=folha&janela=1&equipamento=it-12&nome=Geladeira%20%20Frost%20"), { tipo: "folha", equipamento: "it-12", nome: "Geladeira Frost" });
    assert.deepEqual(janelaDaUrl("?novo=folha&janela=1&equipamento=it_1.b"), { tipo: "folha", equipamento: "it_1.b" }, "sem o nome");
    assert.deepEqual(janelaDaUrl("?novo=folha&janela=1&equipamento=a%20b&nome=X"), { tipo: "folha" }, "um id que não é um id fica de fora, com o nome");
    assert.deepEqual(janelaDaUrl(`?novo=folha&janela=1&equipamento=${"x".repeat(81)}`), { tipo: "folha" }, "comprido demais");
    assert.equal(janelaDaUrl(`?novo=folha&janela=1&equipamento=e1&nome=${"n".repeat(120)}`).nome.length, 80, "o nome cortado");
  });
});

describe("janela.js: o histórico só na memória", () => {
  it("o pushState e o replaceState mudam o state daqui, e o navegador não ganha nada", () => {
    const { win, doNavegador } = janelaFalsa();
    const h = historicoNaMemoria(win);
    assert.equal(win.history.state, null);
    win.history.pushState({ rvSheet: true }, "");
    assert.deepEqual(win.history.state, { rvSheet: true });
    win.history.pushState({ ...win.history.state, rvStep: true }, "");
    assert.deepEqual(win.history.state, { rvSheet: true, rvStep: true });
    win.history.replaceState({ rvSheet: true, rvCam: false }, "");
    assert.deepEqual(win.history.state, { rvSheet: true, rvCam: false });
    assert.equal(h.tamanho(), 3);
    assert.deepEqual(doNavegador, [], "nenhuma entrada no navegador");
  });

  it("o state é uma cópia: mudar o objeto depois não muda a entrada", () => {
    const { win } = janelaFalsa();
    historicoNaMemoria(win);
    const st = { rvSheet: true };
    win.history.pushState(st, "");
    st.rvSheet = false;
    assert.deepEqual(win.history.state, { rvSheet: true });
  });

  it("o back, o go e o forward andam na pilha e avisam com o popstate depois (como o navegador)", async () => {
    const { win, doNavegador } = janelaFalsa();
    const h = historicoNaMemoria(win);
    const vistos = [];
    win.addEventListener("popstate", () => vistos.push(win.history.state));
    win.history.pushState({ a: 1 }, "");
    win.history.pushState({ a: 2 }, "");
    win.history.back();
    assert.deepEqual(vistos, [], "ainda não: o popstate vem depois");
    await tique();
    assert.deepEqual(vistos, [{ a: 1 }]);
    win.history.forward();
    await tique();
    assert.deepEqual(vistos.at(-1), { a: 2 });
    win.history.go(-2);
    await tique();
    assert.equal(win.history.state, null);
    assert.equal(h.onde(), 0);
    const antes = vistos.length;
    win.history.back();
    win.history.go(0);
    win.history.go();
    await tique();
    assert.equal(vistos.length, antes, "no começo da pilha (e o go(0)): nada acontece");
    win.history.go(5);
    await tique();
    assert.deepEqual(win.history.state, { a: 2 }, "o forward além do fim para no fim");
    // um pushState depois de voltar corta o que vinha à frente
    win.history.back();
    await tique();
    win.history.pushState({ b: 1 }, "");
    assert.equal(h.tamanho(), 3);
    win.history.forward();
    await tique();
    assert.deepEqual(win.history.state, { b: 1 });
    assert.deepEqual(doNavegador, []);
  });

  it("sem o PopStateEvent (um navegador antigo), o Event comum", async () => {
    const { win } = janelaFalsa();
    historicoNaMemoria(win);
    let tipo = "";
    win.addEventListener("popstate", (e) => (tipo = e.type));
    win.history.pushState({ x: 1 }, "");
    win.history.back();
    await tique();
    assert.equal(tipo, "popstate");
  });
});

describe("janela.js: os avisos e as ordens", () => {
  it("o aviso vai para a página em volta, só para a mesma origem; fora de um quadro, não vai", () => {
    const f = janelaFalsa();
    assert.equal(avisar({ novo: "pronto", tipo: "folha" }, f.win), true);
    assert.deepEqual(f.enviados, [[{ novo: "pronto", tipo: "folha" }, "http://casa.local:8123"]]);
    const fora = janelaFalsa({ dentro: false });
    assert.equal(avisar({ novo: "pronto", tipo: "folha" }, fora.win), false);
    const quebrada = janelaFalsa();
    quebrada.win.parent.postMessage = () => {
      throw new Error("outra origem");
    };
    assert.equal(avisar({ novo: "salvo", tipo: "bloco" }, quebrada.win), false);
  });

  it("a ordem fechar só da página em volta e da mesma origem; qualquer outra coisa, nada", () => {
    const f = janelaFalsa();
    let n = 0;
    const desligar = ouvirOrdens(() => n++, f.win);
    f.manda({ novo: "fechar" });
    assert.equal(n, 1);
    f.manda({ novo: "fechar" }, { origin: "http://outro.site" });
    f.manda({ novo: "fechar" }, { source: {} });
    f.manda({ novo: "abrir" });
    f.manda("fechar");
    f.manda(null);
    assert.equal(n, 1, "de outra origem, de outra janela ou outra ordem: nada");
    desligar();
    f.manda({ novo: "fechar" });
    assert.equal(n, 1, "desligado");
    const fora = janelaFalsa({ dentro: false });
    let m = 0;
    ouvirOrdens(() => m++, fora.win);
    fora.manda({ novo: "fechar" }, { source: fora.win });
    assert.equal(m, 0, "fora de um quadro, ninguém manda");
  });
});
