// O trecho de agora para a CronologIA (memoria/rootfs/app/lib/integracao.js), os casos de canto: uma casa sem nada, o
// bloco sem cor nem papel conhecido, a letra normal, as caixas marcadas no Agora (também a que já estava feita), duas
// folhas escritas no mesmo instante, o share/memoria/integracao.json que não grava e a chave que a CronologIA manda.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { trechos, Integracao } from "../memoria/rootfs/app/lib/integracao.js";
import { CHECK_TODO, CHECK_DONE } from "../memoria/rootfs/app/lib/writing.js";
import { tmpDir, fakeLog, local } from "./_helpers.mjs";

const NOW = local(2026, 11, 8, 10, 30);

test("uma casa sem nada (ou sem as listas): nenhum trecho", () => {
  assert.deepEqual(trechos(null, { now: NOW }), []);
  assert.deepEqual(trechos({}, { now: NOW }), []);
});

test("o bloco sem cor e com um papel que não existe: lilás e pautado; a letra normal; duas folhas do mesmo instante, a do id maior", () => {
  const data = {
    app: { hand: false },
    blocks: [{ id: "b1", name: "Recados", paper: "papiro", periods: [], times: ["10:00"], order: 0 }],
    pages: [
      { id: "pb", block: "b1", text: "Recado do Beto", created: 5 },
      { id: "pa", block: "b1", text: "Recado da Ana", created: 5 },
    ],
  };
  const [t] = trechos(data, { now: NOW });
  assert.deepEqual([t.bloco, t.cor, t.papel, t.letra, t.folha_id, t.titulo, t.tipo, t.agora], ["Recados", "lilas", "pautado", "normal", "pb", "Recado do Beto", "horario", true]);
});

test("as caixas marcadas no Agora para esta vez: a por fazer vira feita e a feita volta; sem linhas, o texto como está", () => {
  const texto = `Remédios\n${CHECK_TODO} Vitamina da Ana\n${CHECK_DONE} Xarope do Beto\n${CHECK_TODO} Chá`;
  const data = {
    blocks: [{ id: "b1", name: "Remédios", color: "verde", periods: [], times: ["09:00"], order: 0 }],
    pages: [{ id: "p1", block: "b1", text: texto, created: 1 }],
    marks: { p1: { at: "2026-11-08T09:00", lines: ["Vitamina da Ana", "Xarope do Beto"] } },
  };
  const [t] = trechos(data, { now: NOW });
  assert.equal(t.texto, `Remédios\n${CHECK_DONE} Vitamina da Ana\n${CHECK_TODO} Xarope do Beto\n${CHECK_TODO} Chá`);
  data.marks.p1.lines = [];
  assert.equal(trechos(data, { now: NOW })[0].texto, texto);
  // as marcas de outra vez (ontem) não valem hoje
  data.marks.p1 = { at: "2026-11-07T09:00", lines: ["Vitamina da Ana"] };
  assert.equal(trechos(data, { now: NOW })[0].texto, texto);
});

test("o arquivo para a CronologIA: sem a pasta share, avisa e segue; a chave dele é a que vale no pedido", () => {
  const dataDir = tmpDir();
  const raiz = tmpDir();
  fs.writeFileSync(path.join(raiz, "share"), "um arquivo no lugar da pasta");
  const log = fakeLog();
  const i = new Integracao({ dataDir, shareDir: path.join(raiz, "share", "memoria"), port: 8099, version: "9.9.9", log });
  i.publish();
  assert.match(log.of("warn")[0], /^Integração: não consegui gravar .*integracao\.json: /);
  const chave = i.key();
  assert.match(chave, /^[\w-]{40,}$/, "32 bytes ao acaso, em base64url");
  assert.equal(i.key(), chave, "a mesma chave depois");
  assert.equal(i.authorized({ authorization: `Bearer ${chave}` }), true);
  assert.equal(i.authorized({ authorization: "Bearer outra" }), false);
  assert.equal(i.authorized({}), false);
});
