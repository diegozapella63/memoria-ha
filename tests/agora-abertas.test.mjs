// 1.108.3 (o dono: «colocar no agora, no lado direito em vermelho com a quantidade, igual o resolvia, a quantidade de
// anotações que estão neste momento em execução (pelo tempo em que elas rodam)»; «no caso agora deveria estar mostrando 1
// nela»): o número vermelho ao lado do Agora, na barra lateral e na barra de baixo. Uma casa inventada (Ana e Beto).
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildSchedule, abertasAgora } from "../memoria/rootfs/app/lib/schedule.js";

const at = (h, m = 0) => h * 60 + m;
const bloco = (id, times, extra = {}) => ({ id, name: id, times, periods: [], ...extra });
const casa = (blocks, pages = []) => ({ blocks, pages, app: {} });
const app = readFileSync(new URL("../frontend/src/memoria-app.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../frontend/src/styles.js", import.meta.url), "utf8").replace(/\s+/g, " ");

describe("as anotações abertas agora", () => {
  it("o caso do dono: um bloco às 07:00, 11:00 e 19:00; às 19:10, 1 (o das 19:00), não 3", () => {
    const e = buildSchedule(casa([bloco("alimentacao", ["07:00", "11:00", "19:00"])]));
    assert.equal(abertasAgora(e, at(19, 10)), 1);
    assert.equal(abertasAgora(e, at(8)), 1, "sem o Fica no Agora, o das 07:00 vale até o das 11:00");
  });
  it("nada com horário: 0", () => {
    assert.equal(abertasAgora(buildSchedule(casa([bloco("ideias", [])])), at(19, 10)), 0);
    assert.equal(abertasAgora([], at(12)), 0);
  });
  it("vários no mesmo horário: cada bloco e cada folha conta", () => {
    const data = casa([bloco("treino", ["19:00"]), bloco("diario", ["19:00"])], [{ id: "f1", block: "diario", times: ["19:00"] }]);
    assert.equal(abertasAgora(buildSchedule(data), at(19, 5)), 3);
  });
  it("o que tem Fica no Agora sai no minuto em que acaba", () => {
    const e = buildSchedule(casa([bloco("remedio", ["19:00"], { dur: 30 })]));
    assert.equal(abertasAgora(e, at(19, 29)), 1);
    assert.equal(abertasAgora(e, at(19, 30)), 0);
  });
  it("o de outra pessoa não conta no Agora de quem usa", () => {
    const data = casa([bloco("treino", ["19:00"], { owner: "Beto" }), bloco("diario", ["19:00"])]);
    assert.equal(abertasAgora(buildSchedule(data, { person: "Ana" }), at(19, 5)), 1);
  });
  it("na tela: a pílula vermelha do ResolvIA, 99+ acima de 99, e o nome em palavras", () => {
    assert.equal(app.split('item("now", "", "Agora", "clock-3", this._openNow())').length - 1, 1, "na barra lateral");
    assert.equal(app.split('tab(["now"], "", "Agora", "clock-3", this._openNow())').length - 1, 1, "na barra de baixo");
    assert.match(app, /<span class="side-badge">\$\{badge > 99 \? "99\+" : badge\}<\/span>/);
    assert.match(app, /<span class="badge">\$\{badge > 99 \? "99\+" : badge\}<\/span>/);
    assert.match(app, /n \? `Agora: \$\{n\} \$\{n === 1 \? "anotação aberta" : "anotações abertas"\}` : "Agora"/);
    assert.match(css, /\.side-badge \{ margin-left: auto; min-width: 22px; height: 20px; padding: 0 6px; border-radius: 11px; background: var\(--rv-late\); color: var\(--rv-on-late\);[^}]*font-size: 13px; font-weight: 600;[^}]*font-variant-numeric: tabular-nums;/);
  });
});
