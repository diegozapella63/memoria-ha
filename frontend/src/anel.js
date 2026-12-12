// 1.99.0 (o dono, com a Rotina da casa da CronologIA: "deixa aquela mesma vibe ali do 3/5 do remédios… isso vale para todos
// esses cards que tem quantidade X de X"; o PADROES.md, «Quantos de quantos»): o anel dos Remédios de hoje da CronologIA.
// 44 px, «feitos/total» no meio (menor com mais de 5 letras), a volta na cor do app e verde com tudo feito. O CSS fica no
// graficos.js (o .anel), onde ele aparece.
import { html, svg, nothing } from "../vendor/lit-all.min.js";

export function anelDe(feitos, total, cls = "") {
  const r = 15;
  const c = 2 * Math.PI * r;
  const v = total ? Math.max(0, Math.min(1, feitos / total)) : 1;
  const rot = `${feitos}/${total}`;
  const tom = feitos >= total ? "ok" : "";
  return html`<span class="${["anel", tom, cls].filter(Boolean).join(" ")}" role="img" aria-label="${feitos} de ${total}"
    ><svg viewBox="0 0 36 36" aria-hidden="true"
      ><circle class="a-bg" cx="18" cy="18" r=${r}></circle>${v > 0
        ? svg`<circle class="a-fg" cx="18" cy="18" r=${r} stroke-dasharray=${`${(v * c).toFixed(2)} ${c.toFixed(2)}`}></circle>`
        : nothing}</svg
    ><b class=${rot.length > 5 ? "longo" : ""}>${rot}</b></span
  >`;
}
