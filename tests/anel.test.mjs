// 1.99.0 (o dono, com a Rotina da casa da CronologIA: "deixa aquela mesma vibe ali do 3/5 do remédios… isso vale para todos
// esses cards que tem quantidade X de X"; "faltou uns icones nesses cards de resumo, de todos os apps"): o anel e os ícones
// do Resumo dos Gráficos.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { render } from "./_lit.mjs";

const { anelDe } = await import("../frontend/src/anel.js");
const graf = readFileSync(new URL("../frontend/src/graficos.js", import.meta.url), "utf8").replace(/\s+/g, " ");

describe("1.99.0: quantos de quantos num anel", () => {
  it("«feitos/total» no meio, a volta do que já foi, verde com tudo feito", () => {
    const h = render(anelDe(3, 5, "graf-kpi-anel")).html;
    assert.match(h, /class="anel graf-kpi-anel" role="img" aria-label="3 de 5"/);
    assert.match(h, /<circle class="a-fg" cx="18" cy="18" r="15" stroke-dasharray="56\.55 94\.25"><\/circle>/);
    assert.match(h, /<b class="">3\/5<\/b>/);
    assert.match(render(anelDe(5, 5)).html, /class="anel ok"/);
    assert.doesNotMatch(render(anelDe(0, 4)).html, /a-fg/, "nada feito, só o fundo");
    assert.match(render(anelDe(120, 133)).html, /<b class="longo">120\/133<\/b>/, "o número comprido, menor");
    assert.match(render(anelDe(0, 0)).html, /class="anel ok"[\s\S]*a-fg/, "sem nenhuma, a volta cheia");
    assert.match(render(anelDe(7, 5)).html, /stroke-dasharray="94\.25 94\.25"/, "mais do que o total, a volta só fecha");
  });
  it("1.104.0: o Resumo dos Gráficos: o ícone em cada um dos 4 números (de numerosMemoria), sem o anel das Checklists", () => {
    // o dono: «gráficos que realmente importam»: a porcentagem das caixas marcadas (uma contagem parada) saiu
    assert.match(graf, /numerosMemoria\(st\)\.map\( \(n\) => html`<div class="graf-kpi \$\{n\.ruim \? "ruim" : ""\}" data-n=\$\{n\.id\}><span class="graf-kpi-ic">\$\{icon\(n\.ic\)\}<\/span>/);
    assert.doesNotMatch(graf, /anelDe|graf-kpi-anel/);
  });
});
