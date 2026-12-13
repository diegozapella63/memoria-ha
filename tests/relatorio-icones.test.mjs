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

test("1.101.0: os ícones dos gráficos e de cada bloco", () => {
  const r = rep();
  const c = cores(reportPdf(r, { cor: "#B99BFF" }));
  assert.equal(c.length, 2 + r.sections.length, "os 2 gráficos e um por bloco");
  assert.deepEqual(c.slice(0, 2), [rgb("#B99BFF"), rgb("#B99BFF")], "os gráficos na cor do app");
  assert.ok(new Set(c.slice(2)).size > 1, "cada bloco na cor dele");
  assert.ok(reportPdf(r, { cor: "#B99BFF" }).toString("latin1").includes(`${rgb(mixWhite("#B99BFF", 0.16))} rg`), "o fundo clarinho");
  assert.equal(cores(reportPdf(r, { cor: "nada" })).length, c.length, "uma cor que não vale: a de sempre");
});

test("1.101.0: a cor clarinha", () => {
  assert.equal(mixWhite("#000000", 0.16), "#d6d6d6");
  assert.equal(mixWhite("nada", 1), mixWhite("nada", 1), "uma cor que não vale vira a do app");
});
