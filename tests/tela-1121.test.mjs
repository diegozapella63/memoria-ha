// 1.121.0, na tela e nos textos (frontend/src, a página de abertura e as contas), sem navegador. Uma casa inventada.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { memoriaGraficosStats, cartoesMemoria } from "../memoria/rootfs/app/lib/graficos.js";

const ler = (caminho) => readFileSync(new URL(`../${caminho}`, import.meta.url), "utf8").replace(/\r\n/g, "\n");
const app = ler("frontend/src/memoria-app.js");
/** Um método da classe do app, para rodar com um this de mentira. */
const metodo = (nome, usa = {}) => {
  const i = app.indexOf(`\n  ${nome}(`);
  assert.ok(i > 0, nome);
  return new Function(...Object.keys(usa), `return function ${app.slice(i + 3, app.indexOf("\n  }\n", i) + 4)}`)(...Object.values(usa));
};

describe("1.121.0: o cursor não tira a pessoa do campo em que ela já tocou", () => {
  const janela = {}, outra = {};
  const campo = (nome, na = janela) => ({ nome, matches: () => nome !== "botão", closest: () => na, focus() { this.focou = true; } });
  const abre = async (ativo, alvo = campo("Nome")) => {
    const t = { updateComplete: Promise.resolve(), renderRoot: { querySelector: () => alvo, activeElement: ativo === "ele" ? alvo : ativo }, _cursorNo: metodo("_cursorNo") };
    t._cursorNo(".sheet input");
    await t.updateComplete;
    await Promise.resolve();
    return !!(alvo && alvo.focou);
  };
  it("sem nada escolhido, num botão ou na tela de trás, o cursor vai; noutro campo da janela, fica onde está", async () => {
    assert.deepEqual([await abre(null), await abre(campo("botão")), await abre(campo("Procurar", outra)), await abre("ele")], [true, true, true, true]);
    assert.equal(await abre(campo("De quem é")), false);
    assert.equal(await abre(null, null), false, "a janela já fechou");
  });
  it("todo cursor posto depois do desenho passa por ele (o da folha fica com o caderno)", () => {
    for (const f of ["memoria-app.js", "chat-panel.js"]) {
      const soltos = [...ler(`frontend/src/${f}`).matchAll(/updateComplete\.then\(([\s\S]{0,260}?)\.focus\(/g)].map((m) => m[1]).filter((x) => !/textarea\.ink|\.sheet"\)|querySelector\(seletor\)/.test(x));
      assert.deepEqual(soltos, [], f);
    }
  });
});

describe("1.121.0: a resposta que demora e acha outra janela aberta", () => {
  it("o bloco e a categoria só chegam à lista: a janela de agora não fecha nem muda", async () => {
    const feito = [];
    const t = {
      _form: { name: "Feira de sábado", periods: [], times: [], newCat: null },
      _guarda: { sheet: "block" },
      _sheet: "block",
      _setForm(f) { this._form = { ...this._form, ...f }; },
      _block: () => null,
      _roomsOn: () => false,
      _equipsOn: () => false,
      _closeSheet: () => feito.push("fechou"),
      _onEvent: (e) => feito.push(e.kind),
      _putCategory: (c) => feito.push(c.name),
      _showToast: (x) => feito.push(x),
      _openPage: () => feito.push("abriu a folha"),
      _janelaSalvou: () => feito.push("salvou"),
    };
    const usa = { ownerName: (x) => x, fold: (x) => x, naoDeu: (o, e) => `${o}: ${e.message}` };
    for (const [nome, api, chegou] of [["_saveBlockSheet", "saveBlock", ["block"]], ["_saveCategorySheet", "saveCategory", ["Feira de sábado"]]]) {
      // o método é async: o cabeçalho dele entra no lugar do «function»
      const i = app.indexOf(`\n  async ${nome}(`);
      const fn = new Function(...Object.keys(usa), `return async function ${app.slice(i + 9, app.indexOf("\n  }\n", i) + 4)}`)(...Object.values(usa));
      for (const [fim, esperado] of [["ok", chegou], ["largado", []]]) {
        feito.length = 0;
        t._guarda = { sheet: "block" };
        t._form = { name: "Feira de sábado", periods: [], times: [], newCat: null, busy: false };
        let solta;
        t.api = { [api]: () => new Promise((ok, falhou) => (solta = { ok, falhou })) };
        const indo = fn.call(t);
        t._guarda = { sheet: "block" }; // fechou e abriu outra
        t._form = { name: "Feira de domingo", busy: true };
        if (fim === "ok") solta.ok({ id: "b1", name: "Feira de sábado" });
        else solta.falhou(Object.assign(new Error("Sem conexão"), { code: "largado" }));
        await indo;
        assert.deepEqual([feito, t._form], [esperado, { name: "Feira de domingo", busy: true }], `${nome} ${fim}`);
      }
    }
  });
});

describe("1.121.0: o app que não abriu diz uma coisa só", () => {
  it("sem conexão, reconectando; outro motivo, tentando de novo (antes, «…: Sem conexão com o Home Assistant. Tente de novo.. Tentando de novo…»)", async (t) => {
    t.mock.timers.enable({ apis: ["setTimeout"] });
    const i = app.indexOf("\n  async _boot(again)");
    const boot = new Function(`return async function ${app.slice(i + 9, app.indexOf("\n  }\n", i) + 4)}`)();
    const abre = async (e) => {
      const tela = { _ready: false, api: { bootstrap: async () => { throw e; } } };
      await boot.call(tela, false);
      return tela._bootError;
    };
    assert.deepEqual(await abre(Object.assign(new Error("Sem conexão com o Home Assistant. Tente de novo."), { code: "disconnected" })), ["wifi-off", "Sem conexão com o Home Assistant. Reconectando…"]);
    assert.deepEqual(await abre(new Error("Erro inesperado")), ["circle-alert", "Não consegui abrir o MemorIA. Tentando de novo…"]);
    assert.match(app, /class="boot-msg">\$\{this\._bootError \? html`\$\{icon\(this\._bootError\[0\]\)\}<span>\$\{this\._bootError\[1\]\}<\/span>`/);
  });
});

describe("1.121.0: os números com a vírgula, também no Node só com o inglês (a imagem do app)", () => {
  it("a média do Ritmo de escrita", (t) => {
    t.mock.method(Number.prototype, "toLocaleString", function () {
      return String(this); // como o Node da imagem: «3.8»
    });
    const agora = new Date(2026, 11, 20, 12).getTime();
    const ritmo = (porMes) => {
      const folhas = porMes.flatMap((n, i) => Array.from({ length: n }, (_, k) => ({ id: `p${i}x${k}`, block: "b1", text: "Feira", created: new Date(2026, 6 + i, 10).getTime(), updated: new Date(2026, 6 + i, 10).getTime() })));
      const st = memoriaGraficosStats({ blocks: [{ id: "b1", name: "Mercado", created: new Date(2025, 0, 1).getTime() }], pages: folhas }, { now: agora });
      return cartoesMemoria(st).find((x) => x.id === "ritmo").sub;
    };
    assert.deepEqual([ritmo([4, 4, 4, 3, 1, 0]), ritmo([4, 4, 4, 4, 5, 0]), ritmo([1301, 1301, 1301, 1300, 1, 0])], ["nov: menos da metade da média (3,8 por mês)", "nov: na média ou acima (4 por mês)", "nov: menos da metade da média (1.300,8 por mês)"]);
  });
  it("nada no servidor depende do idioma do Node", () => {
    const pasta = "memoria/rootfs/app";
    for (const f of ["server.js", ...readdirSync(new URL(`../${pasta}/lib/`, import.meta.url)).map((n) => `lib/${n}`)])
      assert.doesNotMatch(ler(`${pasta}/${f}`).replace(/^\s*(\/\/|\/?\*).*$/gm, ""), /\.toLocale|\bIntl\./, f);
  });
});

describe("1.121.0: letra que se lê", () => {
  const css = ler("frontend/src/styles.js");
  it("o cinza mais claro (--rv-faint) só em ícones e traços", () => {
    const usa = [...css.matchAll(/([^{}]+)\{[^{}]*?[^-]color:\s*var\(--rv-faint\)/g)].map((m) => m[1].replace(/\/\*[\s\S]*?\*\//g, "").trim());
    assert.deepEqual(usa, [".grip", ".imp-opt > .i", ".icon-btn.mini", ".tseta", ".day-row > .i"]);
  });
  it("a caixa marcada e o horário que passou ficam apagados sem sumir", () => {
    for (const s of [/\.chk-line\.done \.chk ~ \* \{[^}]*opacity: 0\.7;/, /\.day-row\.passou \.grow \{\s*opacity: 0\.7;/]) assert.match(css, s);
  });
  it("a página de abertura não encosta na borda e tem o cinza de cada tema", () => {
    const pagina = ler("memoria/rootfs/app/www/index.html");
    assert.match(pagina, /#boot \{[^}]*padding: 0 24px;[^}]*text-align: center;[^}]*color: #a097ab;/);
    assert.match(pagina, /prefers-color-scheme: light\) \{[\s\S]{0,200}#boot \{\s*color: #5f5869;/);
  });
});
