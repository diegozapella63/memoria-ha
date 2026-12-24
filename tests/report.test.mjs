// Mais › Relatório (memoria/rootfs/app/lib/report.js): what goes in, the page and the PDF. An invented house.
import { test } from "node:test";
import assert from "node:assert/strict";
import { anotacoes, countText, sheetParts, pdfName, reportHtml, reportPdf, graficos, lineHtml, lineRuns, wrapRuns, emojisIn, emojisOf, emojiScript } from "../memoria/rootfs/app/lib/report.js";
import { Pdf, glyphChar, isGlyph, textWidth, winAnsi } from "../memoria/rootfs/app/lib/pdf.js";
import { Emojis, oneEmoji, fileOf, SIZE } from "../memoria/rootfs/app/lib/emojis.js";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { casa } from "./fixtures/casa.mjs";
import { tmpDir } from "./_helpers.mjs";

const NOW = new Date(2026, 10, 8, 10, 30).getTime();

test("all the blocks, in order, only the sheets with text", () => {
  const rep = anotacoes(casa(), { now: NOW });
  assert.deepEqual(rep.sections.map((s) => s.name), ["Mercado", "Reforma da cozinha", "Inglês", "Ideias soltas"]);
  assert.deepEqual(rep.sections.map((s) => s.pages.length), [2, 1, 1, 1]);
  assert.equal(rep.total, 5);
  assert.equal(countText(rep), "4 blocos · 5 folhas");
  const m = rep.sections[0];
  assert.equal(m.category, "Casa");
  assert.equal(m.opens, "abre de manhã (05:00)");
  assert.equal(rep.sections[2].opens, "abre às 19:30");
  assert.equal(m.pages[0].title, "Lista da semana");
  assert.deepEqual(m.pages[0].body, ["- Arroz e feijão", "- Café", "- Frutas para a Ana", "- Pão integral"]);
  assert.deepEqual(m.pages[1].times, ["09:00"]);
});

test("by category, without one, by block; a choice that doesn't exist is all", () => {
  const data = casa();
  let rep = anotacoes(data, { categoria: "catcasa0001", now: NOW });
  assert.deepEqual(rep.sections.map((s) => s.name), ["Mercado", "Reforma da cozinha"]);
  assert.deepEqual(rep.blocks.map((b) => b.name), ["Mercado", "Reforma da cozinha"], "the blocks to choose are the category's");
  assert.equal(countText(rep), "Casa · 2 blocos · 3 folhas");
  rep = anotacoes(data, { categoria: "sem", now: NOW });
  assert.deepEqual(rep.sections.map((s) => s.name), ["Ideias soltas"]);
  assert.equal(rep.catName, "Sem categoria");
  rep = anotacoes(data, { categoria: "catcasa0001", bloco: "reforma0001", now: NOW });
  assert.deepEqual(rep.sections.map((s) => s.name), ["Reforma da cozinha"]);
  assert.equal(countText(rep), "Reforma da cozinha · 1 folha");
  // a block outside the category chosen: the whole category
  rep = anotacoes(data, { categoria: "catcasa0001", bloco: "ingles00001", now: NOW });
  assert.equal(rep.block, "");
  assert.equal(rep.sections.length, 2);
  rep = anotacoes(data, { categoria: "naoexiste1", bloco: "naoexiste2", now: NOW });
  assert.equal(rep.cat, "");
  assert.equal(rep.sections.length, 4);
  // without categories, "sem" is all
  rep = anotacoes({ ...data, categories: [] }, { categoria: "sem", now: NOW });
  assert.equal(rep.cat, "");
  assert.equal(rep.sections[0].category, "");
});

test("sheetParts: the first line with text is the title; blank lines around the body go", () => {
  assert.deepEqual(sheetParts("\n\n  Título  \n\n\nlinha 1\n\nlinha 2\n\n"), { title: "Título", body: ["linha 1", "", "linha 2"] });
  assert.deepEqual(sheetParts("   \n "), { title: "", body: [] });
  assert.deepEqual(sheetParts("a\r\nb"), { title: "a", body: ["b"] });
});

test("1.104.0: the numbers and the charts of Mais › Gráficos, of the blocks chosen", () => {
  const rep = anotacoes(casa(), { now: NOW });
  // 1.108.2 (o dono: "pode tirar essa info dos relatórios e gráficos"): sem o Abrem sozinhos, sem escrita
  assert.deepEqual(graficos(rep).map((c) => c.id), ["parados", "habito", "checklists", "ritmo", "pessoas"]);
  assert.deepEqual(rep.numeros.map((n) => n.id), ["parados", "sem_escrever", "itens"]);
  // one block: the same charts, of it
  const um = anotacoes(casa(), { bloco: "mercado0001", now: NOW });
  assert.equal(graficos(um).length, 5);
  assert.equal(um.cartoes.find((c) => c.id === "ritmo").colunas.reduce((n, m) => n + m.n, 0), 2, "the 2 sheets of Mercado");
  // no block at all: none
  assert.deepEqual(graficos(anotacoes({ ...casa(), blocks: [], pages: [] }, { now: NOW })), []);
  assert.deepEqual(anotacoes({ ...casa(), blocks: [], pages: [] }, { now: NOW }).numeros, []);
  // Controle por pessoa off: no Quem escreve
  assert.ok(!graficos(anotacoes({ ...casa(), app: { owners_off: true } }, { now: NOW })).some((c) => c.id === "pessoas"));
});

test("the name of the PDF", () => {
  assert.equal(pdfName(anotacoes(casa(), { now: NOW })), "anotacoes-2026-11-08.pdf");
  assert.equal(pdfName(anotacoes(casa(), { bloco: "reforma0001", now: NOW })), "anotacoes-reforma-da-cozinha-2026-11-08.pdf");
  assert.equal(pdfName(anotacoes(casa(), { categoria: "catestudo01", now: NOW })), "anotacoes-estudos-2026-11-08.pdf");
  assert.equal(pdfName(anotacoes(casa(), { categoria: "sem", now: NOW })), "anotacoes-sem-categoria-2026-11-08.pdf");
});

test("the page: the header of the apps, the choices, Voltar and Baixar PDF, the blocks and the mark of CorrerIA Code", () => {
  const rep = anotacoes(casa(), { categoria: "catcasa0001", now: NOW });
  const h = reportHtml(rep, { tema: "escuro", cor: "#62B5FF" });
  assert.match(h, /<html lang="pt-BR" data-theme="dark">/);
  assert.match(h, /--a:#62B5FF/);
  assert.match(h, /<span class="wm">Memor<b>IA<\/b><\/span> · anotações/);
  assert.match(h, /<h1>Relatório<\/h1><p>Casa · 2 blocos · 3 folhas · 08\/11\/2026 às 10:30<\/p>/);
  // 1.110.6 (o dono: "deveria ter a borda sempre do mesmo tamanho, no resolvia está lindo"): os cartões de uma linha com a altura do maior
  assert.match(h, /\.graficos\{[^}]*align-items:stretch\}/);
  assert.match(h, /<select name="categoria"[^>]*>.*<option value="catcasa0001" selected>Casa<\/option>.*<option value="sem">Sem categoria<\/option><\/select>/s);
  assert.match(h, /<select name="bloco"[^>]*><option value="" selected>Todos os blocos dela<\/option><option value="mercado0001">Mercado<\/option><option value="reforma0001">Reforma da cozinha<\/option><\/select>/);
  assert.match(h, /href="relatorio\.pdf\?categoria=catcasa0001&amp;cor=%2362B5FF" download="anotacoes-casa-2026-11-08\.pdf"/);
  assert.match(h, /<span>Voltar<\/span><\/a>/);
  assert.match(h, /localStorage\.setItem\('memoria\.relatorio'/);
  assert.match(h, /<script src="selectsheet\.js"><\/script>/);
  assert.match(h, /Correr<i>IA<\/i> Code<\/b><small>desenvolvimento de softwares<\/small>/);
  assert.equal((h.match(/class="folha"/g) || []).length, 3);
  assert.doesNotMatch(h, /Inglês/);
  // light, no theme (the device's), a bad color
  assert.match(reportHtml(rep, { tema: "claro" }), /data-theme="light"/);
  assert.match(reportHtml(rep, {}), /<html lang="pt-BR"><head>/);
  assert.match(reportHtml(rep, { cor: "red;}" }), /--a:#B99BFF/);
  // without categories, no box for them
  assert.doesNotMatch(reportHtml(anotacoes({ ...casa(), categories: [] }, { now: NOW })), /name="categoria"/);
});

test("1.116.1: inside the app, the letters and the colors of the app, in the light and in the dark; a page of its own keeps its own", () => {
  const rep = anotacoes(casa(), { now: NOW });
  for (const tema of [null, "claro", "escuro"]) {
    const css = reportHtml(rep, { parte: true, tema }).match(/<style>([\s\S]*?)<\/style>/)[1];
    assert.match(css, /--card:var\(--rv-surface\);--fg:var\(--rv-text\)/, String(tema));
    assert.doesNotMatch(css.replaceAll('"MM Barlow Condensed"', "").replaceAll('"MM Barlow"', ""), /Barlow/, "the page that shows it has only these letters");
    assert.ok(css.indexOf("--card:var(--rv-surface)") > css.lastIndexOf("--card:#"), "the colors of the app come last");
  }
  assert.doesNotMatch(reportHtml(rep, {}), /MM Barlow|--rv-/, "the page of the server has no app around it");
});

test("the page escapes what was written", () => {
  const data = casa();
  data.blocks[0].name = "<b>Mercado</b>";
  data.pages[0].text = 'Lista "<script>alert(1)</script>"\n& mais';
  const h = reportHtml(anotacoes(data, { now: NOW }));
  assert.doesNotMatch(h, /<script>alert/);
  assert.match(h, /&lt;b&gt;Mercado&lt;\/b&gt;/);
  assert.match(h, /&amp; mais/);
});

test("the PDF: a file with the header, the sheets and the page at the foot", () => {
  const data = casa();
  // a long sheet: more than one page
  data.pages.push({ id: "pglonga0001", block: "ingles00001", text: `Vocabulário\n\n${Array.from({ length: 120 }, (_, i) => `Palavra ${i + 1}: uma frase de exemplo bem comprida para quebrar a linha no PDF.`).join("\n")}`, times: [], created: NOW - 3600000, updated: NOW - 3600000 });
  const pdf = reportPdf(anotacoes(data, { now: NOW }), { cor: "#4ED3A6" });
  const s = pdf.toString("latin1");
  assert.ok(s.startsWith("%PDF-1.4"));
  assert.ok(s.trimEnd().endsWith("%%EOF"));
  assert.match(s, /\/Producer \(MemorIA\)/);
  assert.match(s, /\(Relat\\363rio\)/);
  assert.match(s, /\(Memor\)/);
  assert.match(s, /\(Lista da semana\)/);
  assert.match(s, /\(Palavra 120: /);
  const pages = Number(/\/Count (\d+)/.exec(s)[1]);
  assert.ok(pages >= 3, `pages ${pages}`);
  assert.match(s, new RegExp(`\\(p\\\\341gina ${pages} de ${pages}\\)`));
  assert.match(s, /\(DESENVOLVIMENTO DE SOFTWARES\)/);
  assert.match(s, /\(Ingl\\352s \\\(continua\\347\\343o\\\)\)/);
  // empty
  const empty = reportPdf(anotacoes({ ...data, blocks: [], pages: [] }, { now: NOW })).toString("latin1");
  assert.match(empty, /\(O relat\\363rio aparece quando houver folhas escritas\.\)/); // 1.119.0: era «Nenhum bloco.»
  assert.doesNotMatch(empty, /p\\341gina 1 de/);
});

test("links in the report: the name and the site, never the long address in the text", () => {
  const data = casa();
  data.pages[0].text = "Lista da semana\n\nOfertas: https://www.google.com/search?q=ofertas+mercado&sca_esv=a1b2c3&ei=XyZ\n[Receita](https://www.receitas.com.br/bolo-de-cenoura)";
  const rep = anotacoes(data, { bloco: "mercado0001", now: NOW });
  const h = reportHtml(rep);
  assert.match(h, /<a href="https:\/\/www\.google\.com\/search\?q=ofertas\+mercado&amp;sca_esv=a1b2c3&amp;ei=XyZ" target="_blank" rel="noopener noreferrer">google\.com · ofertas mercado<\/a>/);
  assert.match(h, /<a href="https:\/\/www\.receitas\.com\.br\/bolo-de-cenoura" target="_blank" rel="noopener noreferrer">Receita \(receitas\.com\.br\)<\/a>/);
  assert.doesNotMatch(h.replace(/href="[^"]*"/g, ""), /sca_esv/);
  const pdf = reportPdf(rep).toString("latin1");
  assert.match(pdf, /\(Receita \\\(receitas\.com\.br\\\)\)/);
  assert.match(pdf, /\(Ofertas: google\.com \\267 ofertas mercado\)/);
  assert.doesNotMatch(pdf, /sca_esv/);
  // javascript: stays text, escaped
  data.pages[0].text = "Lista\n\n[x](javascript:alert(1))";
  assert.doesNotMatch(reportHtml(anotacoes(data, { now: NOW })), /href="javascript/);
});

test("Arquivar bloco and De quem é (1.9.0): the archived out of all but a choice (last); whose under the name", () => {
  const data = casa();
  data.blocks[3].archived = NOW - 86400000; // Ideias soltas
  data.blocks[0].owner = "Ana"; // Mercado
  let rep = anotacoes(data, { now: NOW });
  assert.deepEqual(rep.sections.map((s) => s.name), ["Mercado", "Reforma da cozinha", "Inglês"]);
  assert.equal(countText(rep), "3 blocos · 4 folhas");
  assert.deepEqual(rep.blocks.map((b) => [b.name, !!b.archived]), [["Mercado", false], ["Reforma da cozinha", false], ["Inglês", false], ["Ideias soltas", true]]);
  const h = reportHtml(rep);
  // 1.16.0: the archived ones at the end, under Arquivados (N), like at the end of Blocos
  assert.match(h, /<option value="ingles00001">Inglês<\/option><optgroup label="Arquivados \(1\)"><option value="ideias00001">Ideias soltas<\/option><\/optgroup><\/select>/);
  assert.doesNotMatch(reportHtml(anotacoes({ ...data, blocks: data.blocks.map((b) => ({ ...b, archived: undefined })) }, { now: NOW })), /optgroup/);
  // the boxes closed like the ones of the app: no arrow of the phone, the arrow of the app
  assert.match(h, /\.barra select\{[^}]*appearance:none;-webkit-appearance:none;[^}]*background-image:linear-gradient/);
  assert.match(h, /<h2><span><span class="hic"><svg class="i"[^>]*>.*?<\/svg><\/span>Mercado<\/span><small>Casa · de Ana · 2 folhas · abre de manhã \(05:00\)<\/small><\/h2>/);
  // 1.23.0: every section and button with its icon (the charts, each block, Voltar and Baixar PDF)
  assert.match(h, /return false\}"><svg class="i"[^>]*><path d="m15 18-6-6 6-6"\/><\/svg><span>Voltar<\/span><\/a>/);
  assert.match(h, /<svg class="i"[^>]*>.*?<\/svg><span>Baixar PDF<\/span><\/a>/);
  // chosen: it comes, marked
  rep = anotacoes(data, { bloco: "ideias00001", now: NOW });
  assert.deepEqual(rep.sections.map((s) => s.name), ["Ideias soltas"]);
  assert.match(reportHtml(rep), /<small>1 folha · arquivado<\/small>/);
  assert.match(reportPdf(rep).toString("latin1"), /\(1 folha \\267 arquivado\)/);
  // the archived ones count for Sem categoria (it can be chosen)
  rep = anotacoes(data, { categoria: "sem", now: NOW });
  assert.equal(rep.cat, "sem");
  assert.deepEqual(rep.sections, []);
  assert.match(reportHtml(rep), /<p class="vazio">Só blocos arquivados: escolha um no alto\.<\/p>/);
});

test("1.55.1: Usar categorias off: no choice, no chart and no category on the blocks; Controle por pessoa off: no whose", () => {
  const data = casa();
  data.blocks[0].owner = "Ana"; // Mercado
  data.app = { ...(data.app || {}), cats_off: true, owners_off: true };
  const rep = anotacoes(data, { categoria: data.blocks[0].category, now: NOW });
  assert.deepEqual([rep.categories, rep.cat, rep.catName], [[], "", ""], "the category chosen before is not a filter now");
  assert.ok(rep.sections.length > 1 && rep.sections.every((s) => s.category === "" && s.owner === ""));
  assert.equal(graficos(rep).some((g) => /categoria/i.test(g.title || g.titulo || "")), false, "no chart by category");
  const h = reportHtml(rep);
  assert.doesNotMatch(h, /Todas as categorias|name="categoria"|de Ana/);
  assert.match(h, /<small>2 folhas · abre de manhã \(05:00\)<\/small>/, "under the name: the sheets and when it opens");
});

// 1.40.0: the bold, the bigger and the colors of a sheet show in the Relatório too (the page and the PDF)
const FORMATADA = "++Feira++ de **sábado**\n{azul:Levar sacolas} e **{vermelho:não esquecer}** o pão\n\n☐ **Leite** 🥛 em [Mercado](https://mercado.example.com/ofertas)";

test("the page: bold, bigger and colors as on the sheet, in the title too; the marks never show", () => {
  const data = casa();
  data.pages[0].text = FORMATADA;
  const h = reportHtml(anotacoes(data, { now: NOW }));
  assert.match(h, /<h3><span class="fg">Feira<\/span> de <span class="fb">sábado<\/span><\/h3>/);
  assert.match(h, /<div class="tx"><span class="fc-azul">Levar sacolas<\/span> e <span class="fb fc-vermelho">não esquecer<\/span> o pão\n\n☐ <span class="fb">Leite<\/span> 🥛 em <a href="https:\/\/mercado\.example\.com\/ofertas"/);
  assert.doesNotMatch(h.slice(h.indexOf("<article"), h.indexOf("</article>")), /\*\*|\+\+|\{azul:/);
  // the ink of each color on the light paper, on the dark one, and the light one again when printing
  assert.match(h, /\.folha \.fb\{font-weight:700\}\.folha \.fg\{font-size:1\.25em/);
  assert.match(h, /\.fc-azul\{color:#0b67a8\}/);
  assert.match(h, /:root\[data-theme="dark"\] \.fc-azul\{color:#62b5ff\}/);
  assert.match(h, /@media \(prefers-color-scheme:dark\)\{[^}]*:root:not\(\[data-theme="light"\]\) \.fc-vermelho\{color:#ff7a70\}/);
  assert.match(h, /@media print\{[^@]*\.fc-azul\{color:#0b67a8\}/);
  assert.equal(lineHtml("{verde:<i>} ++a++"), '<span class="fc-verde">&lt;i&gt;</span> <span class="fg">a</span>', "what was written is escaped inside a part too");
});

test("the PDF: each part with its bold, size and color; the links, the boxes and the emojis as before", () => {
  const data = casa();
  data.pages[0].text = FORMATADA;
  const s = reportPdf(anotacoes(data, { now: NOW })).toString("latin1");
  assert.match(s, /BT \/F2 14\.375 Tf 0\.078 0\.102 0\.133 rg 40 [\d.]+ Td \(Feira\) Tj ET/, "the bigger part of the title: 1.25 of its size");
  assert.match(s, /BT \/F2 11\.5 Tf 0\.078 0\.102 0\.133 rg [\d.]+ [\d.]+ Td \(de s\\341bado\) Tj ET/, "the rest of the title, bold as always");
  assert.match(s, /BT \/F1 10\.5 Tf 0\.043 0\.404 0\.659 rg 40 [\d.]+ Td \(Levar sacolas\) Tj ET/, "blue, not bold");
  assert.match(s, /BT \/F2 10\.5 Tf 0\.769 0\.165 0\.122 rg [\d.]+ [\d.]+ Td \(n\\343o esquecer\) Tj ET/, "bold and red");
  assert.match(s, /BT \/F1 10\.5 Tf 0\.078 0\.102 0\.133 rg [\d.]+ [\d.]+ Td \(o p\\343o\) Tj ET/);
  assert.match(s, /Td \(\[ \]\) Tj ET\nBT \/F2 10\.5 Tf [\d. ]+ rg [\d.]+ [\d.]+ Td \(Leite\) Tj ET\nBT \/F1 10\.5 Tf [\d. ]+ rg [\d.]+ [\d.]+ Td \(em Mercado \\\(mercado\.example\.com\\\)\) Tj ET/);
  assert.doesNotMatch(s, /\(\*\*|\+\+\)|azul:/, "no marks");
  // the pieces of a line, one after the other on the same baseline
  const y = (re) => Number(re.exec(s)[1]);
  assert.equal(y(/ ([\d.]+) Td \(Levar sacolas\)/), y(/ ([\d.]+) Td \(o p\\343o\)/));
});

test("the runs of a line and how they break: the look of each word is kept, and a look is one piece of text", () => {
  assert.deepEqual(lineRuns("☑ **Pão** 🍞 {azul:quente}"), [{ text: "[x] ", bold: false, big: false, color: "" }, { text: "Pão", bold: true, big: false, color: "" }, { text: "  ", bold: false, big: false, color: "" }, { text: "quente", bold: false, big: false, color: "azul" }]);
  assert.deepEqual(lineRuns(""), []);
  const lines = wrapRuns(lineRuns("um dois **três quatro** cinco {verde:seis sete oito} nove"), 80, 10.5);
  assert.ok(lines.length > 1);
  assert.equal(lines.map((l) => l.map((r) => r.text).join(" ")).join(" "), "um dois três quatro cinco seis sete oito nove", "nothing lost");
  for (const l of lines) {
    assert.equal(l[0].x, 0, "each line starts at the margin");
    for (let i = 1; i < l.length; i++) assert.ok(l[i].x > l[i - 1].x && (l[i].bold !== l[i - 1].bold || l[i].color !== l[i - 1].color), "a new piece only when the look changes");
  }
  assert.ok(lines.flat().some((r) => r.bold && /três|quatro/.test(r.text)) && lines.flat().some((r) => r.color === "verde"));
  // a part of a word in bold stays glued to the rest; a word wider than the line is cut; a title is all bold
  assert.deepEqual(wrapRuns(lineRuns("Su**per**"), 200, 10.5).map((l) => l.map((r) => [r.text, r.bold, r.x > 0])), [[["Su", false, false], ["per", true, true]]]);
  assert.ok(wrapRuns(lineRuns("Inconstitucionalissimamente"), 40, 10.5).length > 1);
  assert.deepEqual(wrapRuns(lineRuns("++Lista++ da feira"), 300, 11.5, true).map((l) => l.map((r) => [r.text, r.bold, r.size])), [[["Lista", true, 14.375], ["da feira", true, 11.5]]]);
  assert.deepEqual(wrapRuns([], 100, 10.5), []);
});

// ------------------------------------------------------------ 1.41.0: the emojis in the PDF, as pictures
const RGBA = (v = 180) => Buffer.alloc(SIZE * SIZE * 4, v);

test("the emojis of a text: one for each, with its variation, the joined ones, the flags and the keys", () => {
  assert.deepEqual(emojisIn("Café ☕ e 👉 isso 👨‍👩‍👧 🇧🇷 1️⃣ ok ☕ ©"), ["☕", "👉", "👨‍👩‍👧", "🇧🇷", "1️⃣"]);
  assert.deepEqual(emojisIn("sem nenhum, só ç e ã"), []);
  const data = casa();
  data.blocks[0].name = `${data.blocks[0].name} 📓`;
  data.pages[0].text = "Feira ☕\n👉 levar sacolas\n👉 e o pão";
  const rep = anotacoes(data, { now: NOW });
  assert.deepEqual(emojisOf(rep).sort(), ["☕", "👉", "📓"].sort(), "of the names of the blocks and of the sheets, each one once");
  assert.deepEqual(emojisOf(null), []);
});

test("the PDF writer: a character with a picture is drawn as the picture, one em wide; without one it is left out", () => {
  const g = glyphChar(0);
  assert.ok(isGlyph(g) && !isGlyph("a"));
  assert.equal(textWidth(g, 10), 10, "one em");
  assert.ok(Math.abs(textWidth(`a${g}`, 10) - textWidth("a", 10) - 10) < 1e-9);
  assert.equal(winAnsi(`a${g}b`).toString("latin1"), "ab");
  const pdf = new Pdf({ title: "t", producer: "x" });
  pdf.setGlyph(g, { w: SIZE, h: SIZE, rgba: RGBA() });
  pdf.setGlyph(glyphChar(1), { w: SIZE, h: SIZE, rgba: Buffer.alloc(10) }); // the wrong size: ignored
  pdf.setGlyph("a", { w: SIZE, h: SIZE, rgba: RGBA() }); // not a character of pictures: ignored
  assert.equal(pdf.glyphs.size, 1);
  pdf.text(40, 60, `Café ${g} fim ${glyphChar(1)}!`, { size: 10 });
  pdf.text(300, 80, `${g}${g}`, { size: 10, align: "right" });
  const s = pdf.build().toString("latin1");
  assert.match(s, /\(Caf\\351 \) Tj ET\nq 9\.2 0 0 9\.2 [\d.]+ [\d.]+ cm \/Im1 Do Q\nBT \/F1 10 Tf [\d. ]+ rg [\d.]+ [\d.]+ Td \( fim \) Tj ET\nBT[^\n]+\(!\) Tj ET/, "the text, the picture, the text; the one without a picture leaves its room and nothing else");
  assert.equal((s.match(/\/Im1 Do/g) || []).length, 3);
  assert.match(s, /\/Subtype \/Image \/Width 48 \/Height 48 \/ColorSpace \/DeviceGray \/BitsPerComponent 8 \/Filter \/FlateDecode/, "the transparency");
  assert.match(s, /\/ColorSpace \/DeviceRGB \/BitsPerComponent 8 \/SMask \d+ 0 R \/Filter \/FlateDecode/);
  assert.match(s, /\/Resources << \/Font << \/F1 \d+ 0 R \/F2 \d+ 0 R \/F3 \d+ 0 R >> \/XObject << \/Im1 \d+ 0 R >> >>/);
  // right-aligned: the two pictures end at x
  const xs = [...s.matchAll(/q 9\.2 0 0 9\.2 ([\d.]+) /g)].map((m) => Number(m[1])).slice(-2);
  assert.ok(Math.abs(xs[1] + 9.2 + 0.4 - 300) < 0.01 && Math.abs(xs[1] - xs[0] - 10) < 0.01, `${xs}`);
  assert.doesNotMatch(new Pdf().text(10, 10, "sem figura").build().toString("latin1"), /XObject/, "without pictures, the file as before");
});

test("the report in PDF with the emojis the screen sent: each one in its place; one without a picture is left out", () => {
  const data = casa();
  data.pages[0].text = "Feira ☕ de sábado\n👉 levar **sacolas** 🛒\n👉 e o pão";
  const rep = anotacoes(data, { now: NOW });
  const antes = reportPdf(rep).toString("latin1");
  assert.doesNotMatch(antes, /XObject|Do Q/, "without the pictures, no emoji (as before)");
  const s = reportPdf(rep, { emojis: new Map([["☕", { w: SIZE, h: SIZE, rgba: RGBA() }], ["👉", { w: SIZE, h: SIZE, rgba: RGBA(90) }]]) }).toString("latin1");
  assert.match(s, /\/XObject << \/Im1 \d+ 0 R \/Im2 \d+ 0 R >>/, "one picture for each emoji used");
  assert.equal((s.match(/\/Im1 Do/g) || []).length, 1, "the coffee, once");
  assert.equal((s.match(/\/Im2 Do/g) || []).length, 2, "the hand, twice, with the same picture");
  assert.match(s, /\(Feira \) Tj ET\nq [\d.]+ 0 0 [\d.]+ [\d.]+ [\d.]+ cm \/Im1 Do Q\nBT[^\n]+\( de s\\341bado\) Tj ET/, "in the middle of the title");
  assert.match(s, /\(sacolas\) Tj ET/, "the bold word next to it is kept");
  assert.match(s, /\(sacolas\) Tj ET\nq [\d.]+ 0 0 [\d.]+ [\d.]+ [\d.]+ cm \/Im2 Do Q/, "the one without a picture (the cart) is left out: after the word comes the next line");
  // the page: the script that draws the ones the server has not, and nothing when it has them all
  const page = reportHtml(rep, { faltam: ["☕", "<"] });
  assert.match(page, /<script>\(function\(\)\{var f=\["☕","\\u003c"\]/, "the list, safe inside the page");
  assert.match(page, /fetch\('relatorio\/emojis',\{method:'POST'/);
  assert.match(page, /a\.style\.pointerEvents='none';setTimeout\(fim,4000\)/, "Baixar PDF waits for the pictures, 4 seconds at most");
  assert.doesNotMatch(reportHtml(rep), /relatorio\/emojis/, "all there: no script");
  assert.equal(emojiScript(Array.from({ length: 400 }, () => "☕")).match(/☕/g).length, 150, "150 at a time");
});

test("the pictures of the emojis kept in /data/emojis: only an emoji, only the right size, never over one kept", () => {
  const dir = tmpDir("memoria-emo-");
  const E = new Emojis(dir);
  assert.deepEqual([oneEmoji("☕"), oneEmoji("👨‍👩‍👧"), oneEmoji("☕☕"), oneEmoji("a"), oneEmoji("../x"), oneEmoji(""), oneEmoji(7)], [true, true, false, false, false, false, false]);
  assert.equal(fileOf("☕"), "2615.rgba");
  assert.deepEqual(E.missing(["☕", "👉", "x"]), ["☕", "👉"]);
  assert.equal(E.save(null), 0);
  assert.equal(E.save([1]), 0);
  const ok = RGBA().toString("base64");
  const n = E.save({ "☕": ok, "👉": RGBA(0).toString("base64"), "🛒": "curto", "../../x": ok, "☕☕": ok, "📌": 5 });
  assert.equal(n, 1, "only the coffee: the hand is all transparent, the cart is the wrong size, the others are not one emoji");
  assert.deepEqual(fs.readdirSync(path.join(dir, "emojis")), ["2615.rgba"]);
  assert.equal(E.save({ "☕": RGBA(10).toString("base64") }), 0, "never over one already kept");
  const got = E.load(["☕", "👉", "nada"]);
  assert.deepEqual([...got.keys()], ["☕"]);
  assert.deepEqual([got.get("☕").w, got.get("☕").h, got.get("☕").rgba[0]], [SIZE, SIZE, 180]);
  assert.deepEqual(E.missing(["☕", "👉"]), ["👉"]);
  fs.writeFileSync(path.join(dir, "emojis", fileOf("📌")), "torto");
  assert.equal(E.load(["📌"]).size, 0, "a file of the wrong size is not a picture");
  fs.rmSync(dir, { recursive: true, force: true });
});
