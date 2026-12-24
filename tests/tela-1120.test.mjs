// 1.120.0, na tela (frontend/src), sem navegador: os avisos de baixo. Uma casa inventada. (O cartão dos dados que não abriram,
// para quem administra e para quem não: dados-aviso.test.mjs.)
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { novaPagina } from "./_pagina.mjs";

novaPagina(); // o Lit procura o document quando carrega
const { naoDeu, tempoDoAviso } = await import("../frontend/src/util.js");

describe("1.120.0: o que não deu certo, no aviso de baixo", () => {
  it("o limite da casa é a frase do servidor sozinha; o resto diz o que era e o porquê", () => {
    const limite = Object.assign(new Error("Você já tem 200 blocos, o máximo. Apague um arquivado para criar outro."), { code: "limite" });
    assert.equal(naoDeu("Não consegui salvar o bloco", limite), limite.message);
    assert.equal(naoDeu("Não consegui salvar o bloco", new Error("nome precisa ser texto")), "Não consegui salvar o bloco: nome precisa ser texto");
  });

  it("a frase comprida fica o tempo de ler", () => {
    assert.deepEqual([tempoDoAviso("Bloco salvo"), tempoDoAviso("Bloco apagado", true)], [2600, 5000]);
    assert.equal(tempoDoAviso("Não consegui conferir quem administra o Home Assistant. Espere um pouco e tente de novo."), 88 * 55);
    assert.equal(tempoDoAviso("x".repeat(300)), 8000);
  });

  it("criar o bloco, a folha e o Desfazer passam por ele", () => {
    const src = ["memoria-app.js", "salvar.js"].map((f) => readFileSync(new URL(`../frontend/src/${f}`, import.meta.url), "utf8")).join("");
    for (const oQue of ["Não consegui salvar o bloco", "Não consegui salvar a folha", "Não consegui desfazer"]) assert.ok(src.includes(`naoDeu("${oQue}"`), oQue);
  });
});
