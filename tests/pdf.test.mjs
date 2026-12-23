// O PDF do Relatório (memoria/rootfs/app/lib/pdf.js, igual no ResolvIA): as letras em WinAnsi, a largura e a quebra das
// linhas, as cores, o texto alinhado, as figuras no meio do texto e os desenhos, pelo que vai no arquivo.
import { test } from "node:test";
import assert from "node:assert/strict";
import { Pdf, winAnsi, textWidth, wrap, rgb, glyphChar, isGlyph } from "../memoria/rootfs/app/lib/pdf.js";

test("WinAnsi: os acentos do português, as aspas curvas e o travessão; o que não tem sai; nada vira vazio", () => {
  assert.deepEqual([...winAnsi("Ação")], [0x41, 0xe7, 0xe3, 0x6f]);
  assert.deepEqual([...winAnsi("“Ana” – €5…")], [0x93, 0x41, 0x6e, 0x61, 0x94, 0x20, 0x96, 0x20, 0x80, 0x35, 0x85]);
  assert.deepEqual([...winAnsi("a\tb☃")], [0x61, 0x20, 0x62], "o tab vira um espaço e o boneco de neve sai: não existem em WinAnsi");
  assert.equal(winAnsi(null).length, 0);
  assert.equal(winAnsi(undefined).length, 0);
  assert.deepEqual([...winAnsi(`x${glyphChar(0)}y`)], [0x78, 0x79], "a figura fica de fora do texto");
});

test("a largura: as letras pelas medidas da Helvetica, o negrito mais largo, uma figura é um em", () => {
  assert.equal(textWidth("", 10), 0);
  assert.equal(textWidth(null, 10), 0);
  assert.equal(textWidth("A", 10), 6.67);
  assert.ok(textWidth("Ana", 12, true) > textWidth("Ana", 12));
  assert.equal(textWidth(glyphChar(3), 10), 10);
  assert.equal(textWidth("ab", 10, false, 2), textWidth("ab", 10) + 2, "o espaço entre as letras");
  assert.equal(textWidth("\u0001", 10), textWidth(" ", 10), "um caractere de controle mede como o espaço que entra no lugar dele");
  assert.ok(isGlyph(glyphChar(6399)));
  assert.ok(!isGlyph("a"));
});

test("quebrar linhas: pelas palavras, a palavra comprida cortada, o texto vazio vira uma linha vazia", () => {
  assert.deepEqual(wrap("Lista da Ana para a feira", 60, 10), ["Lista da Ana", "para a feira"]);
  const longa = wrap("Supercalifragilisticexpialidocious", 50, 10);
  assert.ok(longa.length > 1);
  assert.equal(longa.join(""), "Supercalifragilisticexpialidocious");
  for (const l of longa) assert.ok(textWidth(l, 10) <= 50 || l.length === 1);
  assert.deepEqual(wrap("", 100, 10), [""]);
  assert.deepEqual(wrap(null, 100, 10), [""]);
  assert.deepEqual(wrap("   ", 100, 10), [""]);
  assert.deepEqual(wrap("WWW", 1, 10), ["W", "W", "W"], "nem uma letra cabe: uma por linha");
});

test("as cores: #rrggbb e sem o #; o que não é cor é preto", () => {
  assert.equal(rgb("#ff8a65"), "1 0.541 0.396");
  assert.equal(rgb("1E8E3E"), "0.118 0.557 0.243");
  assert.equal(rgb("vermelho"), "0 0 0");
  assert.equal(rgb(null), "0 0 0");
});

const conteudo = (pdf) => pdf.pages.map((p) => p.join("\n")).join("\n");

test("texto à direita, no meio, com espaço entre as letras, e os parênteses e a barra escapados", () => {
  const pdf = new Pdf({ title: "Teste", producer: "MemorIA" });
  pdf.text(100, 50, "(Ana\\Beto)", { align: "right", size: 10 });
  pdf.text(100, 70, "Meio", { align: "center", size: 10, bold: true, color: "#1e8e3e" });
  pdf.text(10, 90, "Largo", { spacing: 1.5 });
  const s = conteudo(pdf);
  const w = textWidth("(Ana\\Beto)", 10);
  assert.ok(s.includes(`BT /F1 10 Tf 0.078 0.102 0.133 rg ${+(100 - w).toFixed(2)} ${+(841.89 - 50).toFixed(2)} Td (\\(Ana\\\\Beto\\)) Tj ET`));
  assert.ok(s.includes(`BT /F2 10 Tf 0.118 0.557 0.243 rg ${+(100 - textWidth("Meio", 10, true) / 2).toFixed(2)} `));
  assert.match(s, /q BT \/F1 11 Tf 1\.5 Tc .* \(Largo\) Tj ET Q/);
});

test("figuras no texto: só com o tamanho certo; a que não tem figura fica de fora, e o texto em volta continua", () => {
  const pdf = new Pdf();
  const g0 = glyphChar(0);
  const g1 = glyphChar(1);
  const rgba = Buffer.alloc(2 * 2 * 4, 200);
  pdf.setGlyph(g0, { w: 2, h: 2, rgba });
  // as que não servem: outro caractere, tamanhos errados, sem os bytes
  pdf.setGlyph("a", { w: 2, h: 2, rgba });
  pdf.setGlyph(g1, { w: 0, h: 2, rgba });
  pdf.setGlyph(g1, { w: 300, h: 2, rgba });
  pdf.setGlyph(g1, { w: 2, h: 2, rgba: Buffer.alloc(3) });
  pdf.setGlyph(g1, { w: 2.5, h: 2, rgba });
  pdf.setGlyph(g1, { w: 2, h: 2, rgba: "não é buffer" });
  pdf.setGlyph(g1);
  pdf.setGlyph(null, { w: 2, h: 2, rgba });
  assert.deepEqual([...pdf.glyphs.keys()], [g0]);
  pdf.text(10, 20, `Café ${g0} da Ana ${g1}!`, { size: 10, align: "center", spacing: 1 });
  const s = conteudo(pdf);
  assert.equal((s.match(/\/Im1 Do/g) || []).length, 1, "a figura uma vez; a sem figura, nenhuma");
  assert.match(s, /\(Caf\\351 \) Tj/);
  assert.match(s, /\( da Ana \) Tj/);
  assert.match(s, /\(!\) Tj/);
  // só a figura, sem letras
  const so = new Pdf();
  so.setGlyph(g0, { w: 2, h: 2, rgba });
  so.text(0, 10, g0);
  assert.equal(conteudo(so).split("\n").length, 1);
  const arquivo = pdf.build().toString("latin1");
  assert.match(arquivo, /\/Subtype \/Image/);
  assert.match(arquivo, /\/SMask/);
});

test("desenhos: linhas, retângulos e caminhos cheios, com contorno ou os dois", () => {
  const pdf = new Pdf({ width: 200, height: 100 });
  pdf.line(0, 0, 10, 10, { color: "#000000", width: 2, cap: 1 });
  pdf.rect(0, 0, 10, 10, { fill: "#ffffff" });
  pdf.rect(0, 0, 10, 10, { stroke: "#000000" });
  pdf.rect(0, 0, 10, 10, { fill: "#ffffff", stroke: "#000000", r: 2 });
  pdf.path([[0, 0], [5, 5], [10, 0]], { fill: "#ff0000", stroke: "#0000ff", close: true, round: true });
  pdf.path([[0, 0], [5, 5]], { stroke: "#0000ff" });
  pdf.path([[0, 0], [5, 5], [10, 0]], { fill: "#ff0000" });
  const [linha, cheio, contorno, ambos, caminho, aberto, so] = pdf.pages[0];
  assert.equal(linha, "q 0 0 0 RG 2 w 1 J 0 100 m 10 90 l S Q");
  assert.match(cheio, /^q 1 1 1 rg\s+0 90 10 10 re f Q$/);
  assert.match(contorno, /^q\s+0 0 0 RG 0\.8 w 0 90 10 10 re S Q$/);
  assert.match(ambos, / c h B Q$/);
  assert.match(caminho, /^q 1 J 1 j 1 0 0 rg 0 0 1 RG 1 w 0 100 m 5 95 l 10 100 l h B Q$/);
  assert.match(aberto, /^q\s+0 0 1 RG 1 w 0 100 m 5 95 l S Q$/);
  assert.match(so, / f Q$/);
  pdf.addPage();
  assert.equal(pdf.pages.length, 2);
  const arquivo = pdf.build().toString("latin1");
  assert.ok(arquivo.startsWith("%PDF-"));
  assert.match(arquivo, /\/Count 2/);
});
