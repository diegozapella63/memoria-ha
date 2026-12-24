// 1.120.0: a folha comprida (dezenas de milhares de letras) não trava a tela. O GitHub reprovou a 1.119.0 porque o caderno levava
// segundos para desenhar 70 mil letras e o aviso de baixo sumia antes de aparecer; no celular, uma lista de mil caixas levava mais
// de 5 s para abrir. Aqui nada depende do relógio: conta-se quantas linhas a tela desenha, mede e copia. Uma casa inventada.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { novaPagina } from "./_pagina.mjs";

novaPagina(); // o Lit procura o document quando carrega
const { html, nothing } = await import("../frontend/vendor/lit-all.min.js");
const { daquiA } = await import("../frontend/src/util.js");
const ler = (f) => readFileSync(new URL(`../frontend/src/${f}`, import.meta.url), "utf8").replace(/\r\n/g, "\n");
const app = ler("memoria-app.js");
const LINHAS_ESQ = Number(/const LINHAS_ESQ = (\d+);/.exec(app)?.[1]);

/** Um método da classe da tela, num objeto, para chamar com um `this` de mentira. */
function metodo(cabeca, extra = {}) {
  const i = app.indexOf(`\n  ${cabeca} {\n`);
  assert.ok(i > 0, cabeca);
  const corpo = app.slice(i + 1, app.indexOf("\n  }\n", i) + 4);
  const dentro = { html, nothing, LINHAS_ESQ, ...extra };
  return new Function(...Object.keys(dentro), `return ({${corpo}});`)(...Object.values(dentro));
}
/** Quantos pedaços de tela com a classe `ln` (uma linha medida) o modelo tem. */
const linhasMedidas = (v) => {
  if (Array.isArray(v)) return v.reduce((n, x) => n + linhasMedidas(x), 0);
  if (!v || !v.strings) return 0;
  return (v.strings.join("").includes('class="ln"') ? 1 : 0) + linhasMedidas([...v.values]);
};

const folha = (n) => ({ id: "comprida001", text: Array.from({ length: n }, (_, i) => `linha ${i} da conversa`).join("\n") });

describe("1.120.0: a folha comprida no caderno aberto em duas páginas", () => {
  it("só as primeiras linhas se medem: o que a página da esquerda pode mostrar, e não a folha inteira a cada letra", () => {
    const m = metodo("_renderMeasure(page, hand, viewing)");
    const tela = { _inkParts: (l) => l };
    assert.ok(LINHAS_ESQ >= 140 && LINHAS_ESQ <= 400, `o bastante para uma TV de 4 mil linhas de altura, com 32 px cada (${LINHAS_ESQ})`);
    assert.equal(linhasMedidas(m._renderMeasure.call(tela, folha(3000), true, false)), LINHAS_ESQ);
    assert.equal(linhasMedidas(m._renderMeasure.call(tela, folha(3000), true, true)), LINHAS_ESQ, "lendo, também");
    assert.equal(linhasMedidas(m._renderMeasure.call(tela, folha(12), true, false)), 12);
    assert.equal(linhasMedidas(m._renderMeasure.call(tela, null, true, false)), 1, "a folha nova");
  });

  it("o primeiro palpite não põe a folha inteira na página da esquerda, e nada se perde", () => {
    const m = metodo("_splitOf(page, viewing)");
    const p = folha(3000);
    const s = m._splitOf.call({ _split: null }, p, false);
    assert.equal(s.left.split("\n").length, LINHAS_ESQ);
    assert.equal(`${s.left}\n${s.right}`, p.text);
    // já medida: a divisão dela, também ao trocar de ler para escrever
    const medida = m._splitOf.call({ _split: { key: "comprida001|v", L: 18 } }, p, false);
    assert.deepEqual([medida.L, medida.left.split("\n").length, `${medida.left}\n${medida.right}` === p.text], [18, 18, true]);
    // a folha curta fica inteira na esquerda até ser medida
    assert.deepEqual(m._splitOf.call({ _split: null }, folha(12), false).right, null);
  });
});

describe("1.120.0: a altura da folha na tela do bloco", () => {
  /** A tela de mentira: a folha aberta em duas páginas vai de 32 em 32 px (--page-h no styles.js); o resto do bloco tem 214 px. */
  const cena = (alto) => {
    const gravou = [];
    const style = { v: "", getPropertyValue: () => style.v, setProperty: (_k, v) => ((style.v = v), gravou.push(v)), removeProperty: () => ((style.v = ""), gravou.push("")) };
    const folhaAlta = () => 48 + Math.floor(((parseFloat(style.v) || 980) - 48) / 32) * 32;
    const leaf = { get offsetHeight() { return folhaAlta(); } }; // prettier-ignore
    const sec = { get offsetHeight() { return folhaAlta() + 214; } }; // prettier-ignore
    const pad = { style, closest: () => sec, querySelector: () => leaf };
    const main = { clientHeight: alto, querySelector: () => pad };
    const m = metodo("_fitPad()", { getComputedStyle: () => ({ paddingTop: "24px", paddingBottom: "24px" }) });
    const tela = { renderRoot: { querySelector: () => main }, _view: () => ({ name: "block" }), _fullOn: () => false, _roll: () => false, ...m };
    return { gravou, tela, sobra: () => alto - 48 - sec.offsetHeight };
  };

  it("em nenhuma altura a tela rola, e a folha usa o que cabe", () => {
    for (let alto = 560; alto <= 1300; alto++) {
      const { tela, sobra } = cena(alto);
      tela._fitPad();
      assert.ok(sobra() >= 0 && sobra() <= 33, `${alto} px: sobram ${sobra()}`);
    }
  });

  it("escrever numa folha não mexe na altura dela: gravar outra vez fazia o navegador refazer a folha inteira, a cada letra", () => {
    const { gravou, tela } = cena(844);
    tela._fitPad();
    for (let i = 0; i < 20; i++) tela._fitPad();
    assert.equal(gravou.length, 1);
    tela._fullOn = () => true; // na Tela cheia, a altura é a do CSS
    tela._fitPad();
    tela._fitPad();
    assert.deepEqual(gravou.slice(1), [""]);
  });
});

describe("1.120.0: achar o cursor", () => {
  const campo = (over = {}) => ({ value: folha(3000).text, scrollTop: 0, clientHeight: 500, clientWidth: 300, scrollHeight: 96044, ...over });
  const cena = () => {
    const copias = [];
    const document = {
      createElement: (tag) => {
        const el = { tag, style: {}, offsetTop: 40000, appendChild() {}, remove() {} };
        if (tag === "div") copias.push(el);
        return el;
      },
    };
    const tela = { renderRoot: { appendChild() {} }, ...metodo("_scrollToCaret(ta, at)"), ...metodo("_caretY(ta, at)", { document, getComputedStyle: () => ({ paddingBottom: "40px", lineHeight: "32px" }) }) };
    return { copias, rola: (ta, at) => (tela._scrollToCaret(ta, at), ta.scrollTop) };
  };

  it("no fim da folha, sem copiar o texto dela (a cópia custava tanto quanto a folha, a cada Enter)", () => {
    const { copias, rola } = cena();
    const ta = campo();
    assert.ok(rola(ta, ta.value.length) >= 96044 - 40 - 32 - 500 / 3 - 1, "o fim à vista");
    assert.equal(copias.length, 0);
    const curta = campo({ value: "Leite", scrollHeight: 500 });
    assert.equal(rola(curta, 5), 0, "numa folha curta, nada rola");
  });

  it("no meio, a cópia de sempre diz a altura", () => {
    const { copias, rola } = cena();
    const ta = campo();
    assert.equal(Math.round(rola(ta, 20000)), Math.round(40000 - 500 / 3));
    assert.equal(copias.length, 1);
    assert.equal(copias[0].textContent.length, 20000);
  });
});

describe("1.120.0: o editor escondido atrás da folha", () => {
  it("não quebra linha: com 1 px de largura, cada letra ia para uma linha", () => {
    const css = ler("styles.js");
    const i = css.indexOf("textarea.ink.behind {");
    const regra = css.slice(i, css.indexOf("\n  }", i));
    assert.match(regra, /width: 1px;/);
    assert.match(regra, /white-space: pre;/);
    assert.match(regra, /overflow-wrap: normal;/);
  });
});

describe("1.120.0: o aviso de baixo", () => {
  it("o tempo só corre com a tela respondendo: travada a desenhar, ele não some antes de aparecer", (t) => {
    t.mock.timers.enable({ apis: ["setTimeout"] });
    let fim = 0;
    daquiA(2600, () => fim++);
    for (let i = 0; i < 12; i++) t.mock.timers.tick(200);
    assert.equal(fim, 0, "2,4 s: à vista");
    t.mock.timers.tick(200);
    assert.equal(fim, 1, "2,6 s: some");
    // a tela presa: o relógio anda 8 s de uma vez, e só um passo (200 ms) conta
    const espera = [];
    const guarda = globalThis.setTimeout;
    globalThis.setTimeout = (fn, ms) => (espera.push({ fn, ms }), espera.length);
    try {
      daquiA(3700, () => fim++);
      let passos = 0;
      while (espera.length) {
        const { fn, ms } = espera.shift();
        assert.ok(ms <= 200, `um passo de ${ms} ms`);
        passos += ms;
        fn();
      }
      assert.deepEqual([passos, fim], [3700, 2]);
    } finally {
      globalThis.setTimeout = guarda;
    }
  });

  it("dá para tirar antes da hora, e o aviso novo recomeça a conta", (t) => {
    t.mock.timers.enable({ apis: ["setTimeout"] });
    let fim = 0;
    const tira = daquiA(1000, () => fim++);
    t.mock.timers.tick(600);
    tira();
    t.mock.timers.tick(5000);
    assert.equal(fim, 0);
    const m = metodo("_showToast(text, action = null)", { daquiA, tempoDoAviso: () => 1000 });
    const tela = {};
    m._showToast.call(tela, "Folha criada");
    for (let i = 0; i < 4; i++) t.mock.timers.tick(200);
    m._showToast.call(tela, "Folha apagada");
    for (let i = 0; i < 4; i++) t.mock.timers.tick(200);
    assert.equal(tela._toast.text, "Folha apagada", "a conta do primeiro não tira o segundo");
    t.mock.timers.tick(200);
    assert.equal(tela._toast, null);
  });
});
