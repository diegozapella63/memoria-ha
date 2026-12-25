// MemorIA 1.119.0 (a revisão da primeira versão), igual nos três apps em Lit: sem resposta do Home Assistant, os cartões do Falar
// e da IA dizem isso, sem os passos de quem não tem nenhuma; e os cartões do Sobre dobram (1.121.1).
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { text } from "./_lit.mjs";

const { html, nothing } = await import("../frontend/vendor/lit-all.min.js");
const src = readFileSync(new URL("../frontend/src/memoria-app.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");
const usa = { html, nothing, icon: () => nothing, aiLabel: (id) => id, foldKeyOf: (card) => card.nome };

/** Métodos da classe do app, num objeto, para rodar com um `this` de mentira. */
const doApp = (...nomes) =>
  Object.assign(
    {},
    ...nomes.map((nome) => {
      const i = src.search(new RegExp(`\\n  (async )?${nome}\\(`));
      assert.ok(i > 0, nome);
      return new Function(...Object.keys(usa), `return ({${src.slice(i + 1, src.indexOf("\n  }\n", i) + 4)}});`)(...Object.values(usa));
    }),
  );
const FORA = "O Home Assistant não respondeu. Espere um pouco e tente de novo.";
const PASSOS = /Como configurar/;
const tela = (o = {}) => ({
  ...doApp("_renderVoicePanel", "_renderAiPanel", "_loadVoice", "_refreshAi", "_applyFolds"),
  _app: () => "",
  _aiOn: () => true,
  _secHead: (ic, nome) => nome,
  _switch: () => nothing,
  requestUpdate() {},
  ...o,
});

describe("Integrações: sem resposta do Home Assistant, os cartões dizem isso, sem os passos de instalar", () => {
  it("o Falar com o Gemini do CorrerIA escolhido: para onde o áudio vai; sem ele lá, só que não foi encontrado", () => {
    const lista = [{ id: "stt.w", name: "Whisper" }, { id: "correria.gemini", name: "Gemini (pelo CorrerIA)" }];
    const v = tela({ _app: () => "correria.gemini", _voice: { ready: true, name: lista[1].name, missing: false, options: lista, auto: { name: "Whisper" } } });
    assert.match(text(v._renderVoicePanel()), /Transcreve com Gemini \(pelo CorrerIA\)\. .*O áudio vai para o Google\. No nível grátis, o Google usa o áudio para melhorar os produtos dele\./);
    v._voice = { ready: true, name: "Whisper", missing: true, options: lista.slice(0, 1), auto: { name: "Whisper" } };
    const r = text(v._renderVoicePanel());
    assert.match(r, /Gemini \(pelo CorrerIA\) \(não encontrado\)/);
    assert.doesNotMatch(r, /vai para o Google/);
  });
  it("o Falar: sem a resposta, o porquê e o Verificar de novo; sem nenhum motor, os passos", async () => {
    const t = tela({ _voice: { ready: false, fora: true, reason: FORA, options: [] } });
    assert.match(text(t._renderVoicePanel()), /Sem fala para texto O Home Assistant não respondeu\. Espere um pouco e tente de novo\. Verificar de novo$/);
    t._voice = { ready: false, reason: "Crie um assistente de voz.", options: [] };
    assert.match(text(t._renderVoicePanel()), PASSOS);
    const caiu = "Sem conexão com o Home Assistant. Tente de novo.";
    t.api = { voiceStatus: async () => Promise.reject(new Error(caiu)) };
    await t._loadVoice(true);
    assert.deepEqual(t._voice, { ready: false, fora: true, reason: caiu });
    assert.doesNotMatch(text(t._renderVoicePanel()), PASSOS);
  });

  it("a IA: «Não configurada» e os passos só sem nenhuma IA na casa", async () => {
    const cartao = (ai) => text(tela({ _ai: { entities: [], ...ai } })._renderAiPanel());
    const nenhuma = cartao({ ready: false, sem_ia: true, reason: "Sem IA configurada." });
    assert.match(nenhuma, /Não configurada Nenhuma IA no Home Assistant\. Siga os passos abaixo\./);
    assert.match(nenhuma, PASSOS);
    const fora = cartao({ ready: false, reason: FORA });
    assert.match(fora, /A IA não está pronta O Home Assistant não respondeu\. Espere um pouco e tente de novo\./);
    assert.doesNotMatch(fora, PASSOS);
    assert.doesNotMatch(cartao({ ready: false, reason: "O Claude pelo CorrerIA não está disponível." }), PASSOS, "a escolhida saiu: o porquê basta");
    const texto = cartao({ ready: true, images: false, using: { name: "Casa" }, reason: "Nenhuma IA do Home Assistant lê fotos." });
    assert.match(texto, /Só lê mensagens/);
    assert.match(texto, PASSOS, "sem quem leia fotos, os passos dizem qual modelo escolher");
    assert.doesNotMatch(cartao({ ready: true, images: true, using: { name: "Casa" } }), PASSOS);
    // o Verificar de novo sem a conexão: o que já se sabia das IAs fica
    const t = tela({ _ai: { ready: true, images: true, entities: [{ id: "ai_task.a", name: "Casa" }], using: { name: "Casa" } }, api: { aiStatus: async () => Promise.reject(new Error(FORA)) } });
    await t._refreshAi();
    assert.equal(t._ai.reason, FORA);
    assert.equal(t._ai.entities.length, 1);
    assert.doesNotMatch(text(t._renderAiPanel()), PASSOS);
  });
});

describe("os cartões do Sobre", () => {
  it("dobram como os outros, e o fechado guardado vale", () => {
    const cartao = (nome, sobre) => {
      const c = { nome, classes: new Set(), hasAttribute: () => false, closest: (s) => (s === ".about" && sobre ? {} : null) };
      c.classList = { add: (x) => c.classes.add(x), contains: (x) => c.classes.has(x), toggle: (x, on) => (on ? c.classes.add(x) : c.classes.delete(x)) };
      return { attrs: {}, parentElement: c, setAttribute(k, v) { this.attrs[k] = v; } };
    };
    const [apps, dados] = [cartao("Os apps", true), cartao("Dados", false)];
    const t = tela({ renderRoot: { querySelectorAll: () => [apps, dados] }, _closedCards: () => new Set(["Os apps", "Dados"]) });
    t._applyFolds();
    assert.deepEqual([[...apps.parentElement.classes], apps.attrs["aria-expanded"]], [["dobra", "fechada"], "false"]);
    assert.deepEqual([...dados.parentElement.classes], ["dobra", "fechada"]);
    assert.equal(dados.attrs["aria-expanded"], "false");
  });
});
