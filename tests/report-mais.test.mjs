// Mais › Relatório (memoria/rootfs/app/lib/report.js), os casos de canto: uma casa com muitas categorias e blocos (os
// gráficos mostram os 6 maiores e juntam o resto em «+N»), um bloco sem folhas, cores que não são da paleta, um período
// que não existe e a escolha Sem categoria. Na página e no PDF. Uma casa inventada (Ana e Beto).
import { test } from "node:test";
import assert from "node:assert/strict";
import { anotacoes, reportHtml, reportPdf, graficos, foldTop, emojisOf, opensText } from "../memoria/rootfs/app/lib/report.js";

const NOW = new Date(2026, 10, 8, 10, 30).getTime();
const DIA = 86400000;

/** 9 categorias com um bloco cada (o bloco k com k folhas), um bloco sem categoria e um sem folhas. */
function casaGrande() {
  const categories = [];
  const blocks = [];
  const pages = [];
  for (let k = 1; k <= 9; k++) {
    categories.push({ id: `categoria0${k}`, name: `Categoria ${k}`, color: k === 9 ? "cor-de-outro-app" : "azul", order: k });
    blocks.push({ id: `bloco00000${k}`, name: `Caderno ${k}`, color: k === 9 ? "cor-de-outro-app" : "verde", category: `categoria0${k}`, periods: [], times: [], order: k, created: NOW - 30 * DIA });
    for (let j = 1; j <= k; j++) pages.push({ id: `pg${k}x${String(j).padStart(8, "0")}`, block: `bloco00000${k}`, text: `Folha ${j} da Ana\nlinha`, times: [], created: NOW - j * DIA, updated: NOW - j * DIA });
  }
  blocks.push({ id: "semcat00001", name: "Solto do Beto", color: "lilas", periods: ["madrugada"], times: [], order: 20, created: NOW - DIA });
  pages.push({ id: "pgsolto0001", block: "semcat00001", text: "Recado", times: [], created: NOW - DIA, updated: NOW - DIA });
  blocks.push({ id: "vazio000001", name: "Vazio", color: "azul", periods: [], times: [], order: 21, created: NOW - DIA });
  return { periods: { manha: "05:00", tarde: "12:00", noite: "18:00" }, app: {}, categories, blocks, pages };
}

test("gráficos: com mais de 7 linhas, os 6 maiores e o resto junto em «+N»", () => {
  assert.deepEqual(foldTop([1, 2, 3].map((n) => ({ n }))), { shown: [{ n: 1 }, { n: 2 }, { n: 3 }], more: 0, moreN: 0 });
  const rep = anotacoes(casaGrande(), { now: NOW });
  const [porCat, porBloco] = graficos(rep);
  assert.equal(porCat.title, "Por categoria");
  assert.equal(porCat.rows.length, 10, "as 9 categorias e o Sem categoria");
  assert.deepEqual(porCat.rows.slice(0, 2).map((r) => [r.name, r.n]), [["Categoria 9", 9], ["Categoria 8", 8]]);
  assert.equal(porCat.rows.find((r) => r.name === "Sem categoria").color, "#aab3bd");
  assert.equal(porBloco.title, "Por bloco");
  assert.equal(porBloco.rows.length, 10, "o Vazio, sem folhas, fica de fora do gráfico");
  const f = foldTop(porBloco.rows);
  assert.equal(f.shown.length, 6);
  assert.equal(f.more, 4);
  assert.equal(f.moreN, 3 + 2 + 1 + 1, "o Caderno 3, 2, 1 e o Solto do Beto");
});

test("a página: os gráficos com «+4 blocos», o bloco sem folhas, a escolha Sem categoria, cores de fora da paleta", () => {
  const rep = anotacoes(casaGrande(), { now: NOW });
  const html = reportHtml(rep);
  assert.match(html, /\+4 categorias: <b>7<\/b>/);
  assert.match(html, /\+4 blocos: <b>7<\/b>/);
  assert.match(html, /Nenhuma folha escrita neste bloco\./);
  assert.match(html, /<option value="sem">Sem categoria<\/option>/);
  const nove = rep.sections.find((s) => s.name === "Caderno 9");
  assert.match(nove.color, /^#[0-9a-f]{6}$/i, "uma cor que não é da paleta: a do app");
  assert.match(rep.categories.find((c) => c.name === "Categoria 9").color, /^#[0-9a-f]{6}$/i);
  // o período que não existe aparece pelo nome que veio
  assert.equal(rep.sections.find((s) => s.name === "Solto do Beto").opens, "abre à madrugada");
  const sem = reportHtml(anotacoes(casaGrande(), { categoria: "sem", now: NOW }));
  assert.match(sem, /<option value="sem" selected>Sem categoria<\/option>/);
});

test("o PDF: os gráficos com «+N», o bloco sem folhas e muitas folhas em várias páginas", () => {
  const s = reportPdf(anotacoes(casaGrande(), { now: NOW })).toString("latin1");
  assert.ok(s.startsWith("%PDF-"));
  assert.match(s, /\(\+4 categorias: 7\)/);
  assert.match(s, /\(\+4 blocos: 7\)/);
  assert.match(s, /\(Nenhuma folha escrita neste bloco\.\)/);
  assert.ok((s.match(/\/Type \/Page\b/g) || []).length > 1, "mais de uma página");
});

test("quando abre: sem os horários da casa, o período sem a hora", () => {
  assert.equal(opensText({ periods: ["manha", "noite"], times: ["21:00"] }, undefined), "abre de manhã, à noite e às 21:00");
  assert.equal(opensText({}, undefined), "");
});

test("uma casa sem as listas (um arquivo antigo): o relatório vazio, sem quebrar", () => {
  const rep = anotacoes({}, { now: NOW });
  assert.deepEqual([rep.sections, rep.categories, rep.blocks, rep.total], [[], [], [], 0]);
  assert.match(reportHtml(rep), /Nenhum bloco ainda\./);
  assert.deepEqual(emojisOf({ sections: [{ name: "Ana", pages: [{}] }] }), []);
  assert.deepEqual(emojisOf({ sections: [{ name: "Ana 🍕", pages: [{ title: "☕", text: null, body: ["🎉"] }] }] }).sort(), ["☕", "🍕", "🎉"].sort());
});
