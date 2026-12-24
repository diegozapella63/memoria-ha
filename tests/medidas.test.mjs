// MemorIA 1.119.0 (o dono: "Tudo que é [bug] e padrão pode ajustar"): as medidas e as cores, sem abrir a tela (com ela aberta,
// tests/medidas_check.py): nenhuma fileira de escolhas com vão no fim (ME-T28), os códigos da folha que quase somem (ME-T14), o
// contraste do texto pequeno (ME-T22), a letra e o relógio das caixas de Hora (ME-T21), o papel (ME-T27) e a capa (ME-T02).
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { emColunas, ESCOLHAS_CSS, PALETTE } from "../frontend/src/util.js";
import { codigosDoCursor, markRuns } from "../memoria/rootfs/app/lib/format.js";
import { anotacoes, tintaDe, reportHtml } from "../memoria/rootfs/app/lib/report.js";
import { casa } from "./fixtures/casa.mjs";

const ler = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8").replace(/\r\n/g, "\n");
const semNotas = (s) => s.replace(/\/\*[\s\S]*?\*\//g, "");
const css = ler("frontend/src/styles.js");
const app = ler("frontend/src/memoria-app.js");
/** As regras de um CSS: [seletor, corpo], sem os comentários. */
const regras = (s) => [...semNotas(s).matchAll(/([^{}]*)\{([^{}]*)\}/g)].map((m) => [m[1].replace(/\s+/g, " ").trim(), m[2].replace(/\s+/g, " ").trim()]);
const REGRAS = regras(css);
/** Os valores de uma propriedade num seletor, na ordem do CSS. */
const valores = (sel, prop) =>
  REGRAS.filter(([s]) => s.split(",").some((x) => x.trim() === sel))
    .map(([, c]) => new RegExp(`(?:^|; )${prop}: ([^;]+);`).exec(`${c};`))
    .filter(Boolean)
    .map((m) => m[1]);

describe("ME-T28: nenhuma fileira de escolhas termina com vão", () => {
  /** Quantas trilhas ocupa a escolha i de t, pelas regras do emColunas (a grade do navegador, em conta). */
  const ocupa = (r, i, t) => {
    let v = 0;
    for (const [sels, corpo] of r) {
      const span = /grid-column: span (\d+)/.exec(corpo);
      if (!span) continue;
      for (const s of sels.split(", ")) {
        const m = /:nth-child\((\d+)n \+ (\d+)\):nth-last-child\((\d+)\)$/.exec(s);
        if (!m ? s.endsWith("> .pick") : i >= +m[2] && (i - m[2]) % m[1] === 0 && t - i + 1 === +m[3]) v = +span[1];
      }
    }
    return v;
  };

  it("de 1 a 20 escolhas, em 2 a 6 colunas: cada linha soma a largura toda", () => {
    for (let n = 2; n <= 6; n++) {
      const r = regras(emColunas(".x", n));
      const trilhas = +/repeat\((\d+), minmax\(0, 1fr\)\)/.exec(r[0][1])[1];
      for (let t = 1; t <= 20; t++) {
        const linhas = [0];
        for (let i = 1; i <= t; i++) {
          const v = ocupa(r, i, t);
          if (linhas.at(-1) + v > trilhas) linhas.push(0);
          linhas[linhas.length - 1] += v;
        }
        assert.ok(linhas.every((l) => l === trilhas), `${t} escolhas em ${n} colunas: ${linhas} de ${trilhas}`);
        assert.equal(linhas.length, Math.ceil(t / n), `${t} escolhas em ${n} colunas: nem uma linha a mais`);
      }
    }
  });

  it("uma largura, uma conta só: as faixas de cada fileira começam do zero e não se somam", () => {
    const faixas = [...ESCOLHAS_CSS.matchAll(/@container escolhas \(min-width: ([\d.]+)px\)(?: and \(max-width: ([\d.]+)px\))? \{ (.+?) \{/g)].map((m) => ({ de: +m[1], ate: m[2] ? +m[2] : Infinity, sel: m[3] }));
    const sels = [...new Set(faixas.map((f) => f.sel))];
    assert.deepEqual(sels, [".chip-row.grid:not(.periods-pick, .owner-pick, .dur-pick, .two)", ".chip-row.grid.owner-pick", ".chip-row.grid.dur-pick", ".chip-track"]);
    for (const sel of sels) {
      const f = faixas.filter((x) => x.sel === sel);
      assert.equal(f[0].de, 0, sel);
      f.forEach((x, k) => k && assert.ok(f[k - 1].ate < x.de && x.de - f[k - 1].ate < 0.05, `${sel}: ${f[k - 1].ate} e ${x.de}`));
      assert.equal(f.at(-1).ate, Infinity, `${sel}: a última vai até o fim`);
    }
  });

  it("a conta entra no CSS depois das regras de base, com o campo e o grupo do Filtros como medida", () => {
    assert.deepEqual(valores(".field:has(> .chip-row.grid)", "container"), ["escolhas / inline-size"]);
    for (const s of [".chip-row.who-filter", ".chip-row.cat-filter"]) assert.deepEqual(valores(s, "container"), ["escolhas / inline-size"], s);
    const gerado = css.indexOf("${unsafeCSS(ESCOLHAS_CSS)}");
    for (const base of [".chip-track {", ".chip-row.grid {", ".chip-row.grid.owner-pick {"]) assert.ok(css.indexOf(base) > 0 && css.indexOf(base) < gerado, `${base}: antes, senão ela passa por cima das larguras`);
    assert.doesNotMatch(app, /--c3|--c2|colunas\(/);
  });

  it("os horários: 50 px, 8 px entre eles, e o que sobra na última linha a divide", () => {
    assert.deepEqual(valores(".time-list", "display"), ["flex"]);
    assert.deepEqual(valores(".time-list", "gap"), ["8px"]);
    assert.equal(REGRAS.filter(([s, c]) => /time-list|time-chip|add-time/.test(s) && /58px/.test(c)).length, 0);
    assert.equal(REGRAS.filter(([s]) => /\.periods-pick \+ \.time-list/.test(s)).length, 0);
  });

  it("a palavra comprida fica para o semcorte.js (a letra diminui antes de a palavra quebrar)", () => {
    for (const s of [".chip-track .pick > span:not(.dot)", ".chip-row.grid .pick > span"]) assert.deepEqual(valores(s, "overflow-wrap"), [], s);
  });
});

describe("ME-T14: os códigos do negrito, do tamanho e da cor quase somem enquanto o cursor não está neles", () => {
  /** Os códigos à vista com o cursor (ou a seleção de s a e) num lugar da folha. */
  const vistos = (t, s, e) => [...codigosDoCursor(t, s, e)].sort((a, b) => a - b).map((i) => markRuns(t)[i].text).join(" ");
  const t = "a **b** c {vermelho:d} e";
  const no = (parte, k = 0) => t.indexOf(parte) + k;

  it("os da parte do cursor, com a borda dela; e nenhum fora", () => {
    assert.equal(vistos(t, no("b")), "** **");
    assert.equal(vistos(t, no("**")), "** **", "antes do primeiro código");
    assert.equal(vistos(t, no("** c", 2)), "** **", "depois do último");
    assert.equal(vistos(t, no(" c", 1)), "");
    assert.equal(vistos(t, 0), "");
    assert.equal(vistos(t, no("d")), "{vermelho: }");
  });
  it("a seleção que passa por duas partes mostra as duas", () => {
    assert.equal(vistos(t, no("b"), no("d")), "** ** {vermelho: }");
    assert.equal(vistos(t, no(" c"), no(" c") + 2), "** **", "encostada na borda");
  });
  it("uma parte dentro de outra: no meio dela, os das duas; fora dela, só os da de fora", () => {
    const d = "**a {azul:b} c** x ++g **h** i++";
    assert.equal(vistos(d, d.indexOf("b}")), "** {azul: } **");
    assert.equal(vistos(d, d.indexOf("a ")), "** **");
    assert.equal(vistos(d, d.indexOf(" x") + 1), "");
    assert.equal(vistos(d, d.indexOf("g ")), "++ ++");
  });
  it("sem formato, nada; o CSS: quase sumidos, e à vista na parte do cursor", () => {
    assert.equal(codigosDoCursor("só texto", 3).size, 0);
    assert.equal(codigosDoCursor("", 0).size, 0);
    assert.ok(+valores(".ink-mirror .mk", "opacity")[0] <= 0.15);
    assert.deepEqual(valores(".ink-mirror .mk[data-no]", "opacity"), ["1"]);
    assert.deepEqual(valores(".ink-mirror .mk[data-no]", "color"), ["var(--ink-soft)"]);
  });
});

describe("ME-T22: o texto pequeno com 4,5:1 ou mais", () => {
  const cor = (h) => (h.length === 4 ? [...h.slice(1)].map((c) => parseInt(c + c, 16)) : [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
  const mistura = (a, b, k) => a.map((x, i) => x * k + b[i] * (1 - k));
  const luz = (c) => c.map((x) => ((x /= 255) <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)).reduce((s, x, i) => s + x * [0.2126, 0.7152, 0.0722][i], 0);
  const contraste = (a, b) => (Math.max(luz(a), luz(b)) + 0.05) / (Math.min(luz(a), luz(b)) + 0.05);
  /** O valor de uma variável no claro (a primeira vez) e no escuro (a segunda). */
  const tema = (nome, escuro) => {
    const v = [...semNotas(css).matchAll(new RegExp(`${nome}: (?:var\\([^,]+, )?(#[0-9a-f]{3,6}|rgba\\([^)]+\\))`, "gi"))].map((m) => m[1]);
    assert.equal(v.length, 2, `${nome}: ${v}`);
    return v[escuro ? 1 : 0];
  };
  const sobre = (rgba, base) => {
    const [r, g, b, a] = /rgba\((\d+), (\d+), (\d+), ([\d.]+)\)/.exec(rgba).slice(1).map(Number);
    return mistura([r, g, b], base, a);
  };

  for (const escuro of [false, true]) {
    it(`no ${escuro ? "escuro" : "claro"}: o aviso sem conexão, a etiqueta de atraso, o erro da importação e a linha marcada`, () => {
      const v = (n) => cor(tema(n, escuro));
      const papel = v("--rv-surface");
      const fundo = v("--rv-bg");
      const late = tema("--rv-late-soft", escuro);
      const pares = {
        "o aviso, no fundo": [v("--rv-late-ink"), sobre(late, fundo)],
        "a etiqueta, no cartão": [v("--rv-late-ink"), sobre(late, papel)],
        "a data do resultado": [v("--rv-muted"), papel],
        "a frase da linha marcada": [v("--rv-text-2"), papel],
      };
      for (const [nome, [a, b]] of Object.entries(pares)) assert.ok(contraste(a, b) >= 4.5, `${nome}: ${contraste(a, b).toFixed(2)}`);
    });
  }
  it("quem usa cada cor", () => {
    for (const s of [".offline", ".tag.late", ".imp-error"]) assert.equal(valores(s, "color").at(-1), "var(--rv-late-ink)", s);
    assert.deepEqual(valores(".row .hint", "color"), ["var(--rv-muted)"], "o bloco e a data, na linha de uma folha");
    assert.deepEqual(valores(".block-row.selr.on .hint", "color"), ["var(--rv-text-2)"]);
  });

  it("o IA do nome no Relatório: a tinta da cor do app, no papel claro", () => {
    for (const c of PALETTE) {
      assert.equal(tintaDe(c.fill), c.ink, c.label);
      assert.ok(contraste(cor(tintaDe(c.fill)), [255, 255, 255]) >= 4.5, `${c.label}: ${contraste(cor(tintaDe(c.fill)), [255, 255, 255]).toFixed(2)}`);
    }
    assert.equal(tintaDe("#7755ff"), "#412f8c", "de uma cor de fora, a mesma mais escura");
    assert.equal(tintaDe("torta"), tintaDe(undefined), "a que não é cor: a de sempre");
    const pagina = reportHtml(anotacoes(casa(), { now: new Date("2026-09-26T12:00:00") }), { cor: "#B99BFF" });
    assert.match(pagina, /--at:#6D3FD6/);
    assert.match(pagina, /\.wm b\{color:var\(--at\)\}/);
  });
});

describe("as medidas do resto (ME-T02, ME-T05, ME-T21, ME-T27)", () => {
  it("a capa: o nome inteiro (1.121.0; antes, até três linhas), e a palavra nunca quebra pelo CSS", () => {
    assert.deepEqual(valores(".cover .sticker b", "-webkit-line-clamp"), []);
    assert.deepEqual(valores(".cover .sticker b", "overflow-wrap"), []);
    assert.equal(valores(".cover", "min-height").at(-1), "0");
  });
  it("os papéis: quatro iguais, de no máximo 120 px", () => {
    assert.deepEqual(valores(".papers", "grid-template-columns"), ["repeat(4, minmax(0, 120px))"]);
  });
  it("no Rolar, a linha vermelha antes do texto", () => {
    assert.deepEqual(valores(".pad.roll .leaf.pautado::before", "left"), ["12px"]);
  });
  it("as caixas de Hora: a letra do app, e o relógio na dos Períodos do dia", () => {
    assert.ok(valores(".tp-box", "font-family").includes("var(--rv-body)"));
    assert.match(app, /window\.__selectSheet\.icon = \(sel\) =>\s*sel\.matches\("\.time-select"\) \? `<svg [^`]*\$\{ICONS\.clock\}<\/svg>` : null;/);
  });
});
