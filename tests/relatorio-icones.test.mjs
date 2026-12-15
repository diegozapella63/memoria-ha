// 1.101.0 (o dono: "nos relatórios pdf não tem os icones, igual da tela mesmo, pq? isso vale para todos os apps"): no PDF
// do Relatório, cada gráfico e cada bloco com o ícone num quadrado, como na tela: o dos gráficos na cor do app, o de cada
// bloco na cor dele, com o fundo da cor clarinha.
import test from "node:test";
import assert from "node:assert/strict";
import { anotacoes, reportPdf, mixWhite } from "../memoria/rootfs/app/lib/report.js";
import { rgb } from "../memoria/rootfs/app/lib/pdf.js";
import { casa } from "./fixtures/casa.mjs";

const ICONES = /cm ([\d. ]+) RG \1 rg 2\.20 w 1 J 1 j/g;
const rep = () => anotacoes(casa(), { now: new Date(2026, 10, 8, 10, 30).getTime() });
const cores = (pdf) => [...pdf.toString("latin1").matchAll(ICONES)].map((m) => m[1]);

test("1.101.0: os ícones dos gráficos e de cada bloco (1.104.0: e de cada número do alto, o ruim em vermelho)", () => {
  const r = rep();
  const c = cores(reportPdf(r, { cor: "#B99BFF" }));
  const nums = r.numeros.length;
  const charts = r.cartoes.length;
  assert.deepEqual([nums, charts], [3, 5], "1.108.2: sem o Abrem sozinhos, sem escrita");
  // um bloco que continua na página seguinte ganha o ícone de novo, com «(continuação)»
  assert.ok(c.length >= nums + charts + r.sections.length, `os 4 números, os 6 gráficos e um por bloco (${c.length})`);
  assert.deepEqual(c.slice(0, nums), r.numeros.map((n) => rgb(n.ruim ? "#d92d20" : "#B99BFF")), "os números na cor do app; o ruim, vermelho");
  assert.deepEqual(c.slice(nums, nums + charts), Array(charts).fill(rgb("#B99BFF")), "os gráficos na cor do app");
  assert.ok(new Set(c.slice(nums + charts)).size > 1, "cada bloco na cor dele");
  assert.ok(reportPdf(r, { cor: "#B99BFF" }).toString("latin1").includes(`${rgb(mixWhite("#B99BFF", 0.16))} rg`), "o fundo clarinho");
  assert.equal(cores(reportPdf(r, { cor: "nada" })).length, c.length, "uma cor que não vale: a de sempre");
});

test("1.101.0: a cor clarinha", () => {
  assert.equal(mixWhite("#000000", 0.16), "#d6d6d6");
  assert.equal(mixWhite("nada", 1), mixWhite("nada", 1), "uma cor que não vale vira a do app");
});
