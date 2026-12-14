// 1.104.0 (o dono: «gráficos que realmente importam, que tragam coisas boas ou ruins»): o histórico dos Gráficos
// (lib/historico.js): as folhas escritas por dia e pessoa, os blocos usados no Agora e desde quando cada item das caixas de
// marcar está aberto. Uma casa inventada (Ana e Beto), o relógio dos testes.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { Historico, EDICOES, CHECKS, GUARDA_DIAS } from "../memoria/rootfs/app/lib/historico.js";
import { chaveItem } from "../memoria/rootfs/app/lib/graficos.js";
import { Store } from "../memoria/rootfs/app/lib/store.js";
import { tmpDir } from "./_helpers.mjs";

const DIA = 86400000;
const T0 = new Date(2026, 11, 8, 10, 0).getTime();
const pasta = () => tmpDir("memoria-hist-");
const log = () => {
  const l = { avisos: [], warn: (m) => l.avisos.push(m), info() {}, error: (m) => l.avisos.push(m) };
  return l;
};
const relogio = (t) => {
  const r = { t, agora: () => r.t };
  return r;
};
const ler = (dir, arq) => JSON.parse(fs.readFileSync(path.join(dir, arq), "utf8"));

test("1.104.0: as folhas escritas por dia, bloco e pessoa (cada folha uma vez por dia e pessoa)", () => {
  const dir = pasta();
  const r = relogio(T0);
  const h = new Historico(dir, log(), { agora: r.agora });
  const p = { id: "p1", block: "b1", text: "Feira" };
  h.escreveu(p, null, "Ana");
  h.escreveu({ ...p, text: "Feira\nbanana" }, { text: "Feira", updated: T0 }, "Ana");
  h.escreveu({ ...p, text: "Feira\nbanana\nmaçã" }, { text: "Feira\nbanana", updated: T0 }, "Beto");
  h.escreveu({ id: "p2", block: "b1", text: "  " }, null, "Ana"); // em branco: não conta
  h.escreveu({ id: "p3", block: "b2", text: "Outra" }, null, ""); // sem saber quem
  h.escreveu(null, null, "Ana");
  h.escreveu({ id: "p4", block: "b2", text: "x" }, null, "A|na  Paula");
  r.t += DIA;
  h.escreveu({ ...p, text: "Feira de sábado" }, { text: "Feira\nbanana\nmaçã", updated: T0 }, "Ana");
  const e = h.estado();
  assert.equal(e.desde, "2026-12-08");
  assert.deepEqual(e.edicoes, [
    ["2026-12-08", "b1", "Ana", 1],
    ["2026-12-08", "b1", "Beto", 1],
    ["2026-12-08", "b2", "", 1],
    ["2026-12-08", "b2", "A na Paula", 1],
    ["2026-12-09", "b1", "Ana", 1],
  ]);
  h.marcou("b5");
  h.marcou("b5");
  h.marcou("");
  assert.deepEqual(h.estado().marcas, [["2026-12-09", "b5"]]);
  // grava meio segundo depois, ou agora (ao sair), com permissão 600
  h.gravar();
  const ed = ler(dir, EDICOES);
  assert.deepEqual(Object.keys(ed.dias), ["2026-12-08", "2026-12-09"]);
  assert.equal(ed.dias["2026-12-08"]["b1|Ana"], 1);
  if (process.platform !== "win32") assert.equal(fs.statSync(path.join(dir, EDICOES)).mode & 0o777, 0o600);
  assert.ok(!fs.existsSync(path.join(dir, `${EDICOES}.tmp`)));
  // abre de novo com o que gravou, e a mesma folha no mesmo dia não conta de novo
  const h2 = new Historico(dir, log(), { agora: r.agora });
  h2.escreveu({ ...p, text: "Feira de domingo" }, { text: "Feira de sábado", updated: T0 + DIA }, "Ana");
  assert.equal(h2.estado().edicoes.at(-1)[3], 1);
  h2.gravar();
  h2.gravar(); // nada mudou: nada a gravar
});

test("1.104.0: as caixas de marcar: o item novo, o que vira ☑, o que volta a abrir e o que sai da folha", () => {
  const dir = pasta();
  const r = relogio(T0);
  const h = new Historico(dir, log(), { agora: r.agora });
  const k = (t) => chaveItem("p1", t);
  h.escreveu({ id: "p1", block: "b1", text: "☐ Pão\n☐ Leite\n☑ Café" }, null, "Ana");
  assert.deepEqual(h.estado().checks, { [k("Pão")]: ["2026-12-08"], [k("Leite")]: ["2026-12-08"] });
  r.t += 3 * DIA;
  // o Pão foi feito, o Leite saiu, a Manteiga é nova
  h.escreveu({ id: "p1", block: "b1", text: "☑ Pão\n☐ Manteiga\n☑ Café" }, { text: "☐ Pão\n☐ Leite\n☑ Café", updated: T0 }, "Ana");
  assert.deepEqual(h.estado().checks, { [k("Pão")]: ["2026-12-08", "2026-12-11"], [k("Manteiga")]: ["2026-12-11"] });
  // o Pão volta a abrir (desde quando abriu a primeira vez); a folha muda de bloco
  h.escreveu({ id: "p1", block: "b2", text: "☐ Pão\n☐ Manteiga" }, { text: "☑ Pão\n☐ Manteiga\n☑ Café", updated: T0 }, "Ana");
  assert.deepEqual(h.estado().checks, { [k("Pão")]: ["2026-12-08"], [k("Manteiga")]: ["2026-12-11"] });
  assert.equal(h.ck.itens[k("Manteiga")].b, "b2");
  // um item aberto de antes do registro, feito agora: desde a última mudança da folha
  h.escreveu({ id: "p9", block: "b1", text: "☑ Velho\n☐ Antigo" }, { text: "☐ Velho\n☐ Antigo", updated: T0 - 40 * DIA }, "");
  assert.deepEqual(h.estado().checks[chaveItem("p9", "Velho")], ["2026-10-29", "2026-12-11"]);
  assert.deepEqual(h.estado().checks[chaveItem("p9", "Antigo")], ["2026-10-29"]);
  // feito duas vezes: o dia da primeira fica
  r.t += DIA;
  h.escreveu({ id: "p9", block: "b1", text: "☑ Velho\n☐ Antigo\nmais" }, { text: "☑ Velho\n☐ Antigo", updated: T0 }, "");
  assert.deepEqual(h.estado().checks[chaveItem("p9", "Velho")], ["2026-10-29", "2026-12-11"]);
  h.gravar();
  const ck = ler(dir, CHECKS);
  assert.equal(ck.versao, 1);
  assert.doesNotMatch(JSON.stringify(ck), /Pão|Manteiga|Velho/, "o texto dos itens não vai para o arquivo");
});

test("1.104.0: semear ao abrir, podar os 400 dias, começar do zero e um arquivo que não abre", () => {
  const dir = pasta();
  const r = relogio(T0);
  const l = log();
  fs.writeFileSync(path.join(dir, EDICOES), "{não é json");
  fs.writeFileSync(path.join(dir, CHECKS), JSON.stringify({ versao: 1, desde: "2025-01-01", itens: { "p1:zz": { b: "b1", d: "2025-01-01" }, feito: { b: "b1", d: "2025-01-01", f: "2025-02-01" }, ruim: { d: "ontem" }, nada: null } }));
  const h = new Historico(dir, l, { agora: r.agora });
  assert.match(l.avisos[0], /Não consegui ler .*historico_edicoes\.json/);
  assert.equal(h.estado().desde, "2025-01-01", "o mais antigo dos dois");
  h.semear({
    pages: [
      { id: "p1", block: "b1", text: "☐ Um\n☑ Dois", updated: T0 - 10 * DIA },
      { id: "p2", block: "b1", text: "☐ Sem data" },
    ],
  });
  const c = h.estado().checks;
  assert.deepEqual(c[chaveItem("p1", "Um")], ["2026-11-28"]);
  assert.deepEqual(c[chaveItem("p2", "Sem data")], ["2026-12-08"]);
  assert.equal(c["p1:zz"], undefined, "o aberto que não está mais na folha sai");
  assert.deepEqual(c.feito, ["2025-01-01", "2025-02-01"], "o feito fica");
  assert.equal(c.ruim, undefined);
  h.semear({ pages: [{ id: "p1", block: "b1", text: "☐ Um", updated: T0 }] });
  assert.deepEqual(h.estado().checks[chaveItem("p1", "Um")], ["2026-11-28"], "já estava: fica a primeira vez");
  h.semear(null);
  // os dias de mais de 400 dias saem ao gravar
  h.ed.dias["2025-01-01"] = { "b1|Ana": 1 };
  h.ed.dias.lixo = {};
  h.ed.marcas["2025-01-01"] = ["b1"];
  h.ed.marcas["2026-12-08"] = "não é lista";
  h.marcou("b2");
  h.gravar();
  assert.deepEqual(Object.keys(ler(dir, EDICOES).dias), []);
  assert.deepEqual(Object.keys(ler(dir, EDICOES).marcas), ["2026-12-08"]);
  assert.equal(ler(dir, CHECKS).itens.feito, undefined, `o feito de mais de ${GUARDA_DIAS} dias sai`);
  // começar do zero
  h.escreveu({ id: "p5", block: "b1", text: "x" }, null, "Ana");
  h.zerar();
  assert.deepEqual(h.estado(), { desde: "2026-12-08", edicoes: [], marcas: [], checks: {} });
  h.gravar();
  // não dá para gravar (a pasta sumiu): só o aviso
  const sem = new Historico(path.join(dir, "nao-existe"), l, { agora: r.agora });
  sem.marcou("b1");
  sem.gravar();
  assert.match(l.avisos.at(-1), /Não consegui gravar/);
  // o arquivo sem as chaves de agora (de outra versão)
  fs.writeFileSync(path.join(dir, EDICOES), JSON.stringify({ desde: "2026-01-01", dias: { "2026-01-02": { semPessoa: 2 } }, vistos: { dia: "x", lista: [1, "a"] } }));
  const velho = new Historico(dir, log(), { agora: r.agora });
  assert.deepEqual(velho.estado().edicoes, [["2026-01-02", "semPessoa", "", 2]]);
  assert.deepEqual(velho.ed.vistos, { dia: "", lista: ["a"] });
});

test("1.104.0: o Store avisa o histórico de cada folha escrita (com quem escreveu) e de cada marca do Agora", () => {
  const dir = pasta();
  const l = log();
  const store = new Store(dir, l);
  const visto = [];
  store.onText = (p, antes, quem) => visto.push([p.text, antes && antes.text, quem]);
  store.onMark = (b) => visto.push(["marca", b]);
  const b = store.saveBlock({ name: "Feira" });
  const p = store.comAutor("Ana", () => store.savePage({ block: b.id, text: "☐ Pão" }));
  store.savePage({ id: p.id, times: ["08:00"] }); // só o horário: não é escrita
  store.comAutor("Beto", () => store.savePage({ id: p.id, text: "☑ Pão" }));
  assert.equal(store.autor, "", "volta ao de antes");
  store.saveMarks(p.id, "2026-12-08T08:00", ["Pão"]);
  store.saveMarks(p.id, "2026-12-08T08:00", []);
  assert.deepEqual(visto, [["☐ Pão", null, "Ana"], ["☑ Pão", "☐ Pão", "Beto"], ["marca", b.id]]);
  // um erro no histórico não derruba quem salvou
  store.onText = () => {
    throw new Error("disco cheio");
  };
  assert.equal(store.savePage({ id: p.id, text: "outra" }).text, "outra");
  assert.match(l.avisos.at(-1), /Histórico: disco cheio/);
  assert.throws(() => store.comAutor("Ana", () => store.savePage({ block: "nada", text: "x" })), /bloco não existe/);
  assert.equal(store.autor, "");
  store.flush();
});
