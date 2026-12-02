// A Conversa (memoria/rootfs/app/lib/chat.js), os casos de canto: o que a IA lê de cada bloco (de quem é, arquivado,
// aberto na tela, sem folhas) e da conversa, e o que vira uma ação (nunca num bloco sem nome nem com um texto vazio).
import { test } from "node:test";
import assert from "node:assert/strict";
import { chatInstructions, parseChatActions, sheetText } from "../memoria/rootfs/app/lib/chat.js";

const contexto = () => ({
  eu: "Ana",
  tela: "Blocos",
  blocos: [
    { id: "mercado001", nome: "Mercado", categoria: "Casa", dono: "Ana", abre: "abre de manhã (05:00)", aberto: true, total: 1, folhas: [{ n: 1, titulo: "Lista", texto: "Lista\n- pão", escrita: "2026-11-08" }] },
    { id: "antigo0001", nome: "Antigo", arquivado: true, total: 0, folhas: [] },
  ],
  blocos_total: 2,
});

test("o que a IA lê: de quem é cada bloco, o arquivado, o aberto na tela, o sem folhas e a conversa dos dois lados", () => {
  const t = chatInstructions({ messages: [{ role: "user", text: "o que tem no mercado?" }, { role: "ia", text: "Pão." }, { role: "user", text: "e mais?" }], context: contexto() }, new Date(2026, 10, 8, 10, 30));
  assert.match(t, /• Bloco "Mercado" \(categoria Casa\) \(de Ana\), abre de manhã \(05:00\) — aberto na tela: 1 folha/);
  assert.match(t, /• Bloco "Antigo" \(arquivado\): nenhuma folha/);
  assert.match(t, /Um bloco arquivado não recebe folhas novas/);
  assert.match(t, /Quem está usando o app agora: Ana\./);
  assert.match(t, /Pessoa: o que tem no mercado\?\nVocê: Pão\.\nPessoa: e mais\?$/);
});

test("ações: sem o nome do bloco, num arquivado, com o texto vazio ou repetidas, ficam de fora", () => {
  const ctx = contexto();
  const out = parseChatActions(
    ["criar |  | Recado", "criar | Antigo | Recado", "criar | Mercado |   ", "criar | Mercado | Café", "criar | mercado | café", "acrescentar | Mercado | 1 | - leite", "acrescentar | Mercado | 1 | - leite", "apagar | Mercado | 1", null],
    ctx,
  );
  assert.deepEqual(out, [
    { tipo: "criar", bloco: "mercado001", nome: "Mercado", texto: "Café" },
    { tipo: "acrescentar", bloco: "mercado001", nome: "Mercado", folha: 1, titulo: "Lista", texto: "- leite" },
  ]);
  assert.deepEqual(parseChatActions(42, ctx), []);
});

test("o texto de uma folha que a IA escreveu: \\n vira quebra de linha; nada vira vazio", () => {
  assert.equal(sheetText("Feira\\n- pão  \r\n- leite"), "Feira\n- pão\n- leite");
  assert.equal(sheetText(null), "");
  assert.equal(sheetText("x".repeat(30), 10), "x".repeat(10));
});
