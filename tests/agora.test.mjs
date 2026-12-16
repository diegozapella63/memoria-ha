// The Agora from now on (1.13.0): what holds now first, then the next two times, past midnight too (ahead), and the
// same for the other apps of the family (trechos, GET /api/integracao/agora). An invented house (Ana and Beto).
import { test } from "node:test";
import assert from "node:assert/strict";
import { buildSchedule, ahead } from "../memoria/rootfs/app/lib/schedule.js";
import { trechos, panelOf, MAX_TEXT_OUT, clockOf, cutMarked, nextOf } from "../memoria/rootfs/app/lib/integracao.js";
import { stripFormat } from "../memoria/rootfs/app/lib/format.js";
import { casa } from "./fixtures/casa.mjs";

const at = (h, m = 0) => h * 60 + m;
const when = (h, m = 0) => new Date(2026, 10, 8, h, m);
const times = (list) => list.map((g) => `${String(Math.floor(g.min / 60)).padStart(2, "0")}:${String(g.min % 60).padStart(2, "0")}`);

// the house: Mercado at 05:00 (Manhã), its sheet Churrasco do Beto at 09:00, Inglês at 19:30
test("ahead: the time of now first, then the next two, wrapping past midnight", () => {
  const entries = buildSchedule(casa());
  let g = ahead(entries, at(13, 30));
  assert.deepEqual(times(g), ["09:00", "19:30", "05:00"]);
  assert.deepEqual(g.map((x) => [x.now, x.yesterday, x.tomorrow]), [[true, false, false], [false, false, false], [false, false, true]]);
  // at 20:00 the last of the day holds: the next ones are tomorrow, never the ones that already passed today first
  g = ahead(entries, at(20));
  assert.deepEqual(times(g), ["19:30", "05:00", "09:00"]);
  assert.deepEqual(g.map((x) => x.tomorrow), [false, true, true]);
  // after midnight: the one of yesterday still holds, and the next ones are today
  g = ahead(entries, at(2));
  assert.deepEqual(times(g), ["19:30", "05:00", "09:00"]);
  assert.deepEqual(g.map((x) => [x.now, x.yesterday, x.tomorrow]), [[true, true, false], [false, false, false], [false, false, false]]);
  // right at a start time, that one holds
  assert.deepEqual(times(ahead(entries, at(9))), ["09:00", "19:30", "05:00"]);
});

test("ahead: never the same time twice; one time, nothing else; nothing with a time, nothing", () => {
  const entries = buildSchedule(casa());
  assert.deepEqual(times(ahead(entries, at(13), 5)), ["09:00", "19:30", "05:00"]);
  assert.deepEqual(times(ahead(entries, at(13), 1)), ["09:00"]);
  const one = casa();
  one.blocks.forEach((b) => ((b.periods = []), (b.times = [])));
  one.pages.forEach((p) => (p.times = []));
  one.blocks[2].times = ["19:30"];
  assert.deepEqual(times(ahead(buildSchedule(one), at(8))), ["19:30"]);
  one.blocks[2].times = [];
  assert.deepEqual(ahead(buildSchedule(one), at(8)), []);
});

test("1.33.0: next, the times after now (up to 12, each once; 2 by default)", () => {
  assert.deepEqual([nextOf(undefined), nextOf(""), nextOf("x"), nextOf("0"), nextOf(5), nextOf("99"), nextOf(-3)], [2, 2, 2, 0, 5, 12, 0]);
  const d = casa();
  d.blocks[1].times = ["15:00", "21:00", "23:00"];
  assert.deepEqual(trechos(d, { now: when(13, 30) }).map((t) => t.inicio), ["09:00", "15:00", "19:30"]);
  const all = trechos(d, { now: when(13, 30), next: 8 });
  assert.deepEqual(all.map((t) => [t.inicio, t.agora, t.amanha]), [["09:00", true, false], ["15:00", false, false], ["19:30", false, false], ["21:00", false, false], ["23:00", false, false], ["05:00", false, true]]);
  assert.equal(trechos(d, { now: when(13, 30), next: 0 }).length, 1);
});

test("ahead: blocks and sheets at the same time are one group", () => {
  const d = casa();
  d.blocks[1].times = ["09:00"]; // Reforma da cozinha at 09:00 too
  const g = ahead(buildSchedule(d), at(10));
  assert.equal(g[0].min, at(9));
  assert.deepEqual(g[0].entries.map((e) => e.block), ["mercado0001", "reforma0001"], "the sheet with its own time first");
});

test("trechos: the sheet of now and of the next two times, for the other apps", () => {
  const out = trechos(casa(), { now: when(13, 30) });
  assert.equal(out.length, 3);
  assert.deepEqual(out[0], {
    inicio: "09:00",
    agora: true,
    ontem: false,
    amanha: false,
    bloco: "Mercado",
    bloco_id: "mercado0001",
    cor: "laranja",
    folha_id: "pg000000002",
    titulo: "Churrasco do Beto",
    texto: "Churrasco do Beto\n\nCarvão, sal grosso, linguiça e pão de alho.",
    tipo: "trecho",
    papel: "pautado",
    letra: "mao",
    outros: 0,
  });
  // a block with a time: its last sheet, the one the Agora opens
  assert.deepEqual([out[1].inicio, out[1].tipo, out[1].bloco, out[1].folha_id, out[1].titulo, out[1].agora], ["19:30", "horario", "Inglês", "pg000000004", "Aula 12", false]);
  // a block with a period, tomorrow
  assert.deepEqual([out[2].inicio, out[2].tipo, out[2].periodo, out[2].amanha], ["05:00", "periodo", "Manhã", true]);
  // after midnight, the one of yesterday
  const night = trechos(casa(), { now: when(1) });
  assert.deepEqual([night[0].inicio, night[0].ontem, night[1].amanha], ["19:30", true, false]);
});

test("trechos: links as their names, long text cut, a block without sheets, the person's blocks and everyone's", () => {
  const d = casa();
  d.pages[1].text = `Churrasco do Beto\n[Receita da farofa](https://exemplo.com.br/farofa)\n☐ Carvão\n☑ Sal grosso\n${"x".repeat(3000)}`;
  let out = trechos(d, { now: when(10) });
  assert.match(out[0].texto, /^Churrasco do Beto\nReceita da farofa\n☐ Carvão\n☑ Sal grosso\nx+…$/);
  assert.equal(out[0].texto.length, MAX_TEXT_OUT);
  // a block with a time and no sheet yet
  d.pages = d.pages.filter((p) => p.block !== "ingles00001");
  out = trechos(d, { now: when(10) });
  assert.deepEqual([out[1].bloco, out[1].folha_id, out[1].titulo, out[1].texto], ["Inglês", null, "", ""]);
  // Inglês is Beto's: not in Ana's, in Beto's; nobody in particular: every block
  d.blocks[2].owner = "Beto";
  assert.deepEqual(trechos(d, { person: "Ana", now: when(10) }).map((t) => t.bloco), ["Mercado", "Mercado"]);
  assert.deepEqual(trechos(d, { person: "Beto", now: when(10) }).map((t) => t.inicio), ["09:00", "19:30", "05:00"]);
  assert.equal(trechos(d, { now: when(10) }).length, 3);
  // an archived block never
  d.blocks[2].archived = Date.now();
  assert.equal(trechos(d, { person: "Beto", now: when(10) }).length, 2);
  assert.deepEqual(trechos({ blocks: [], pages: [] }), []);
});

test("the address of the app in Home Assistant", () => {
  assert.equal(panelOf("a1b2c3d4-memoria"), "/app/a1b2c3d4_memoria");
  assert.equal(panelOf("local-memoria"), "/app/local_memoria");
  assert.equal(panelOf("meu-computador"), null);
  // 1.20.0: MEMORIA_HOST takes the place of the hostname (the tests of Atalho no celular)
  process.env.MEMORIA_HOST = "a1b2c3d4-memoria";
  try {
    assert.equal(panelOf(), "/app/a1b2c3d4_memoria");
  } finally {
    delete process.env.MEMORIA_HOST;
  }
});

// ---------- 1.14.0: Fica no Agora (how long a time holds) and the marks of the Agora (only for that time of the sheet)
import { currentAt, nextAfter, occurrence } from "../memoria/rootfs/app/lib/schedule.js";
import { Store } from "../memoria/rootfs/app/lib/store.js";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { tmpDir } from "./_helpers.mjs";

test("Fica no Agora: past its time, nothing holds until the next start", () => {
  const d = casa();
  d.blocks[2].dur = 120; // Inglês 19:30 for 2 h: until 21:30
  const entries = buildSchedule(d);
  let cur = currentAt(entries, at(20));
  assert.deepEqual([cur.min, cur.end], [at(19, 30), at(21, 30)]);
  assert.equal(currentAt(entries, at(21, 30)), null, "21:30: over");
  assert.equal(currentAt(entries, at(23)), null);
  assert.equal(currentAt(entries, at(4)), null, "after midnight too: not the one of yesterday");
  assert.equal(currentAt(entries, at(5)).min, at(5), "the next one starts as always");
  assert.equal(currentAt(entries, at(10)).end, null, "Até o próximo: no end");
  // nothing now: the next ones, none of them now
  const g = ahead(entries, at(23));
  assert.deepEqual(times(g), ["05:00", "09:00", "19:30"]);
  assert.deepEqual(g.map((x) => [x.now, x.tomorrow]), [[false, true], [false, true], [false, true]]);
  assert.deepEqual(times(ahead(entries, at(4))), ["05:00", "09:00", "19:30"]);
  assert.equal(nextAfter(entries, at(23)).min, at(5));
  // a sheet with a time and the block of the same time: the longest holds (one until the next: until the next)
  d.blocks[1].times = ["19:30"];
  assert.equal(currentAt(buildSchedule(d), at(23)).min, at(19, 30), "Reforma até o próximo keeps 19:30 on");
  d.blocks[1].dur = 240;
  assert.equal(currentAt(buildSchedule(d), at(23)).end, at(23, 30));
  // only one time a day, over: the next is it, tomorrow
  const one = { blocks: [{ id: "b1", name: "Janta", times: ["18:00"], dur: 240 }], pages: [] };
  assert.equal(currentAt(buildSchedule(one), at(23)), null);
  assert.deepEqual([nextAfter(buildSchedule(one), at(23)).min, nextAfter(buildSchedule(one), at(23)).tomorrow], [at(18), true]);
  assert.equal(nextAfter(buildSchedule(one), at(19)), null, "on: it is the one of all day");
  // a duration that isn't a choice counts as Até o próximo
  assert.equal(currentAt(buildSchedule({ blocks: [{ id: "b1", name: "X", times: ["18:00"], dur: 7 }], pages: [] }), at(3)).min, at(18));
});

test("the time a start comes: the one of now started today or yesterday; one peeked at, its next time", () => {
  const now = new Date(2026, 10, 9, 6, 52);
  assert.equal(occurrence(at(18), now, true), "2026-11-08T18:00", "18:00 still on at 06:52: since yesterday");
  assert.equal(occurrence(at(6), now, true), "2026-11-09T06:00");
  assert.equal(occurrence(at(7), now, false), "2026-11-09T07:00", "the next 07:00 is today");
  assert.equal(occurrence(at(6), now, false), "2026-11-10T06:00", "the next 06:00 is tomorrow");
  assert.equal(occurrence(at(23, 30), new Date(2026, 11, 31, 23, 45), false), "2027-01-01T23:30", "across the year");
});

test("the store: Fica no Agora on blocks and sheets, and the marks apart from the text", () => {
  const dir = tmpDir("memoria-tempo-");
  const s = new Store(dir, { warn() {}, info() {} });
  const b = s.saveBlock({ name: "Janta", times: ["18:00"], dur: 240 });
  assert.equal(b.dur, 240);
  // 1.50.0 (o dono: "Fica no Agora, ter opção de horário customizado"): qualquer tempo de 5 em 5 minutos, até 24 h
  assert.equal(s.saveBlock({ id: b.id, dur: 45 }).dur, 45);
  assert.equal(s.saveBlock({ id: b.id, dur: 1440 }).dur, 1440);
  for (const ruim of [7, 1445, 2.5, "60", -60]) assert.throws(() => s.saveBlock({ id: b.id, dur: ruim }), /tempo inválido/, String(ruim));
  assert.equal(s.saveBlock({ id: b.id, dur: 0 }).dur, undefined, "Até o próximo: not kept");
  const p = s.savePage({ block: b.id, text: "Janta\n☐ Arroz\n☐ Feijão", times: ["18:00"], dur: 120 });
  assert.equal(p.dur, 120);
  assert.equal(s.savePage({ id: p.id, dur: 0 }).dur, undefined);
  const at1 = occurrence(at(18), new Date(), true);
  assert.deepEqual(s.saveMarks(p.id, at1, ["Arroz", " Arroz ", "", 3]), { at: at1, lines: ["Arroz"] });
  assert.equal(s.page(p.id).text, "Janta\n☐ Arroz\n☐ Feijão", "the text doesn't change");
  assert.equal(s.saveMarks(p.id, at1, []), null, "nothing ticked: no marks");
  assert.equal(s.data.marks[p.id], undefined);
  s.saveMarks(p.id, at1, ["Feijão"]);
  assert.throws(() => s.saveMarks(p.id, "ontem", ["Arroz"]), /horário inválido/);
  assert.throws(() => s.saveMarks("nao-existe", at1, ["Arroz"]), /a folha não existe mais/);
  // a restore keeps them while they are fresh; old ones (over 3 days) and those of sheets gone are dropped
  const raw = JSON.parse(JSON.stringify(s.data));
  raw.marks.velha00001 = { at: at1, lines: ["X"] };
  raw.marks[p.id + "x"] = { at: "2020-01-01T18:00", lines: ["X"] };
  s.replaceAll(raw, "teste");
  assert.deepEqual(s.data.marks, { [p.id]: { at: at1, lines: ["Feijão"] } });
  assert.deepEqual(Object.keys(s.replaceAll({ ...raw, marks: { [p.id]: { at: "2020-01-01T18:00", lines: ["Arroz"] } } }, "teste").marks), []);
  s.saveMarks(p.id, at1, ["Arroz"]);
  s.deletePage(p.id);
  assert.deepEqual(s.data.marks, {}, "the sheet gone: its marks too");
  const p2 = s.savePage({ block: b.id, text: "☐ Suco" });
  s.saveMarks(p2.id, at1, ["Suco"]);
  s.deleteBlock(b.id);
  assert.deepEqual(s.data.marks, {}, "the block gone: the marks of its sheets too");
  clearTimeout(s.timer);
  fs.rmSync(dir, { recursive: true, force: true });
});

test("trechos for the CronologIA: fim with Fica no Agora, none now past it, and the boxes ticked in the Agora", () => {
  const d = casa();
  d.pages[1].text = "Churrasco do Beto\n☐ Carvão\n☐ Sal grosso";
  d.pages[1].dur = 180; // 09:00 for 3 h
  let out = trechos(d, { now: when(10) });
  assert.deepEqual([out[0].inicio, out[0].agora, out[0].fim], ["09:00", true, "12:00"]);
  assert.equal(out[1].fim, undefined, "only the one of now");
  d.marks = { [d.pages[1].id]: { at: "2026-11-08T09:00", lines: ["Carvão"] } };
  assert.equal(trechos(d, { now: when(10) })[0].texto, "Churrasco do Beto\n☑ Carvão\n☐ Sal grosso", "ticked in the Agora at 09:00 today");
  d.marks[d.pages[1].id].at = "2026-11-07T09:00";
  assert.equal(trechos(d, { now: when(10) })[0].texto, "Churrasco do Beto\n☐ Carvão\n☐ Sal grosso", "yesterday's marks: clean");
  out = trechos(d, { now: when(13) });
  assert.deepEqual(out.map((t) => [t.inicio, t.agora]), [["19:30", false], ["05:00", false], ["09:00", false]], "past 12:00: none now, the next three");
});

test("1.15.1: the clock of whoever is looking (their phone), the paper of the block and the letters of the sheets", () => {
  const fallback = new Date(2026, 10, 9, 14, 9);
  const c = clockOf("12:09", "2026-11-09", fallback);
  assert.deepEqual([c.getFullYear(), c.getMonth(), c.getDate(), c.getHours(), c.getMinutes()], [2026, 10, 9, 12, 9]);
  for (const [h, d] of [["", "2026-11-09"], ["12:09", ""], ["24:00", "2026-11-09"], ["12:9", "2026-11-09"], ["12:09", "2026-02-30"], ["12:09", "09/11/2026"]]) {
    assert.equal(clockOf(h, d, fallback), fallback, `${h} ${d}: the server's`);
  }
  // the server is ahead (another time zone): at its 20:00 the last one holds; at the phone's 13:30, the sheet of 09:00
  const data = casa();
  assert.equal(trechos(data, { now: when(20) })[0].inicio, "19:30");
  const t = trechos(data, { now: clockOf("13:30", "2026-11-08", when(20)) });
  assert.deepEqual([t[0].inicio, t[0].agora], ["09:00", true]);
  assert.deepEqual([t[0].papel, t[0].letra], ["pautado", "mao"]);
  data.blocks.forEach((b) => (b.paper = "quadriculado"));
  data.app = { ...(data.app || {}), hand: false };
  assert.deepEqual([trechos(data, { now: when(13, 30) })[0].papel, trechos(data, { now: when(13, 30) })[0].letra], ["quadriculado", "normal"]);
  data.blocks.forEach((b) => (b.paper = "<script>"));
  assert.equal(trechos(data, { now: when(13, 30) })[0].papel, "pautado", "an unknown paper: the default");
});

test("1.32.0: texto_formatado, the text with the marks of the bold, the bigger and the colors, for the CronologIA", () => {
  const d = casa();
  d.pages[1].text = "++{verde:Café da Tarde}++\n**Opção 1**\n☐ Iogurte [farofa](https://exemplo.com.br/f)";
  let out = trechos(d, { now: when(10) });
  assert.equal(out[0].texto, "Café da Tarde\nOpção 1\n☐ Iogurte farofa", "texto stays without the marks");
  assert.equal(out[0].texto_formatado, "++{verde:Café da Tarde}++\n**Opção 1**\n☐ Iogurte farofa");
  // the box ticked in the Agora goes in the formatted text too
  d.marks = { [d.pages[1].id]: { at: "2026-11-08T09:00", lines: ["Iogurte [farofa](https://exemplo.com.br/f)"] } };
  assert.match(trechos(d, { now: when(10) })[0].texto_formatado, /\n☑ Iogurte farofa$/);
  // no part in bold or in a color: no field
  d.pages[1].text = "Churrasco do Beto\n☐ Carvão";
  assert.equal(trechos(d, { now: when(10) })[0].texto_formatado, undefined);
  // long: cut at the end of a line, so no mark is cut in half
  d.pages[1].text = `**Título**\n${Array.from({ length: 200 }, (_, i) => `{azul:linha ${i}}`).join("\n")}`;
  out = trechos(d, { now: when(10) });
  const f = out[0].texto_formatado;
  assert.ok(f.endsWith("}…"), f.slice(-20));
  assert.ok(f.split("\n").every((l) => /^(\*\*Título\*\*|\{azul:linha \d+\}…?)$/.test(l)));
  assert.ok(stripFormat(f).length <= MAX_TEXT_OUT);
  // one line alone longer than the cap: none (the other app shows texto)
  d.pages[1].text = `**${"x".repeat(3000)}**`;
  assert.equal(trechos(d, { now: when(10) })[0].texto_formatado, undefined);
  assert.equal(cutMarked("**a**\nb"), "**a**\nb");
});

test("1.50.0: o tempo escrito (Outro tempo) e o horário digitado", async () => {
  const { fmtDur, durOk, durOf } = await import("../memoria/rootfs/app/lib/schedule.js");
  assert.deepEqual([fmtDur(45), fmtDur(60), fmtDur(90), fmtDur(605), fmtDur(1440)], ["45 min", "1 h", "1 h 30", "10 h 05", "24 h"]);
  assert.deepEqual([durOk(5), durOk(0), durOk(1440), durOk(1445), durOk(62)], [true, false, true, false, false]);
  assert.equal(durOf({ dur: 90 }), 90);
  assert.equal(durOf({ dur: 7 }), 0);
});

test("revisão: no mesmo horário, o trecho com o Fica no Agora vencido não aparece como o de agora (só o que ainda vale)", () => {
  const d = casa();
  d.blocks[3].times = ["09:00"]; // Ideias soltas, também às 09:00, sem tempo: até o próximo
  d.pages[1].dur = 30; // a folha Churrasco do Beto, às 09:00, só por 30 minutos
  const entries = buildSchedule(d);
  // às 09:10, os dois valem: a folha primeiro
  let g = ahead(entries, at(9, 10))[0];
  assert.deepEqual([g.now, g.main.page, g.entries.length], [true, "pg000000002", 2]);
  // às 09:45, a folha venceu: o de agora é o Ideias soltas, sozinho (antes: a folha vencida, com «outros: 1»)
  g = ahead(entries, at(9, 45))[0];
  assert.deepEqual([g.now, g.main.block, g.main.page, g.entries.length], [true, "ideias00001", null, 1]);
  const t = trechos(d, { now: when(9, 45) })[0];
  assert.deepEqual([t.agora, t.bloco, t.folha_id, t.outros], [true, "Ideias soltas", "pg000000006", 0], "a última folha do bloco");
  // o próximo das 09:00 (amanhã) volta com os dois
  g = ahead(entries, at(20), 4).find((x) => x.min === at(9));
  assert.deepEqual([g.now, g.tomorrow, g.entries.length], [false, true, 2]);
});
