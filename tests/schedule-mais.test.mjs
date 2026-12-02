// Os horários do Agora (memoria/rootfs/app/lib/schedule.js), os casos de canto: o que é um horário, os períodos que não
// valem, uma casa sem nada, blocos e folhas sem a lista de horários e o mesmo horário duas vezes.
import { test } from "node:test";
import assert from "node:assert/strict";
import { isTime, normTime, toMin, periodAt, buildSchedule } from "../memoria/rootfs/app/lib/schedule.js";

test("o que é um horário: HH:MM de 00:00 a 23:59 (a hora com um dígito também), só em texto", () => {
  assert.equal(isTime("07:30"), true);
  assert.equal(isTime("7:30"), true);
  assert.equal(isTime("24:00"), false);
  assert.equal(isTime("07:60"), false);
  assert.equal(isTime(730), false);
  assert.equal(normTime("7:05"), "07:05");
  assert.equal(normTime(null), null);
  assert.equal(toMin("23:59"), 1439);
  assert.equal(toMin(undefined), null);
});

test("sem nenhum período que valha, é de manhã", () => {
  assert.equal(periodAt(600, {}), "manha");
  assert.equal(periodAt(600, { manha: "x", tarde: null }), "manha");
});

test("uma casa sem nada; blocos e folhas sem a lista de horários; o mesmo horário duas vezes vale uma", () => {
  assert.deepEqual(buildSchedule(null), []);
  assert.deepEqual(buildSchedule({}), []);
  const data = {
    blocks: [
      { id: "b1", name: "Remédios da Ana", periods: ["manha"], times: ["07:00", "7:00"], order: 0 },
      { id: "b2", name: "Recados do Beto", order: 1 },
    ],
    pages: [
      { id: "p1", block: "b1", text: "Vitamina" },
      { id: "p2", block: "b2", text: "Pão", times: ["08:00", "08:00"] },
    ],
  };
  const e = buildSchedule(data);
  assert.deepEqual(e.map((x) => [x.min, x.block, x.page, x.kind]), [
    [300, "b1", null, "period"],
    [420, "b1", null, "time"],
    [480, "b2", "p2", "page"],
  ]);
});
