// Juntar o que duas pessoas escreveram na mesma folha (lib/juntar.js), marcar uma caixa pelo texto da linha e repartir um
// texto maior que uma folha (lib/writing.js). Uma lista inventada, de Ana e Beto.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { juntar, levaCursor } from "../memoria/rootfs/app/lib/juntar.js";
import { MAX_TEXT, dividirTexto, setCheck, uncheckAll } from "../memoria/rootfs/app/lib/writing.js";

describe("juntar: linhas diferentes ficam as duas", () => {
  // [o que é, o texto de antes, o de Ana, o de Beto, os dois juntos]
  for (const [nome, antes, ana, beto, junto] of [
    ["ninguém mudou", "Pão", "Pão", "Pão", "Pão"],
    ["só Ana mudou", "Pão", "Pão\nLeite", "Pão", "Pão\nLeite"],
    ["só Beto mudou", "Pão", "Pão", "Pão\nOvos", "Pão\nOvos"],
    ["os dois escreveram o mesmo", "Pão", "Pão\nLeite", "Pão\nLeite", "Pão\nLeite"],
    ["cada um marcou uma caixa, uma do lado da outra", "☐ Pão\n☐ Leite", "☑ Pão\n☐ Leite", "☐ Pão\n☑ Leite", "☑ Pão\n☑ Leite"],
    ["Ana no começo, Beto no fim", "a\nb\nc", "a!\nb\nc", "a\nb\nc?", "a!\nb\nc?"],
    ["os dois puseram uma linha no fim: primeiro a de quem salvou antes", "a", "a\nda Ana", "a\ndo Beto", "a\ndo Beto\nda Ana"],
    ["os dois puseram a mesma linha, e Beto mais uma", "a", "a\nLeite", "a\nLeite\nOvos", "a\nLeite\nOvos"],
    ["os dois encheram a mesma caixa em branco", "☐ Pão\n☐ ", "☐ Pão\n☐ Leite", "☐ Pão\n☐ Ovos", "☐ Pão\n☐ Ovos\n☐ Leite"],
    ["os dois escreveram na folha em branco", "", "da Ana", "do Beto", "do Beto\nda Ana"],
    ["na mesma linha, um marcou a caixa e o outro escreveu", "☐ Leite", "☐ Leite integral", "☑ Leite", "☑ Leite integral"],
    ["e ao contrário", "☐ Leite", "☑ Leite", "☐ Leite integral", "☑ Leite integral"],
    ["os dois marcaram a mesma caixa", "☐ Leite", "☑ Leite", "☑ Leite", "☑ Leite"],
    ["Ana corrigiu a linha e pôs outra embaixo; Beto marcou a caixa", "☐ Pao", "☐ Pão\n☐ Leite", "☑ Pao", "☑ Pão\n☐ Leite"],
    ["Ana pôs uma linha antes da que Beto mudou", "☐ Pão", "Compras\n☐ Pão", "☑ Pão", "Compras\n☑ Pão"],
    ["Ana tirou a linha que Beto só tinha marcado", "☐ a\n☐ b", "☐ b", "☑ a\n☐ b", "☐ b"],
    ["Ana tirou uma, Beto mudou outra", "a\nb\nc", "b\nc", "a\nb\nc!", "b\nc!"],
    ["Ana tirou a linha em branco que Beto encheu", "x\n\ny", "x\ny", "x\nescrita\ny", "x\nescrita\ny"],
  ])
    it(nome, () => assert.equal(juntar(antes, ana, beto), junto));

  it("a mesma linha com dois textos: não escolhe (ficam as duas versões da folha)", () => {
    assert.equal(juntar("texto", "texto da Ana", "texto do Beto"), null);
    assert.equal(juntar("a\nb\nc", "a\nc", "a\nb com mais\nc"), null, "Ana tirou a linha em que Beto escreveu");
    assert.equal(juntar("☐ Pão", "☐ Pão francês", "☑ Leite"), null, "Beto marcou e trocou a linha toda");
    assert.equal(juntar("a\nb", "um texto só no lugar", "a!\nb"), null, "Ana trocou tudo");
  });

  it("4 mil mudanças ao acaso dos dois lados: nenhuma linha escrita se perde, e a ordem de quem salva não muda o que fica", () => {
    let x = 7;
    const r = (n) => ((x = (x * 1103515245 + 12345) & 0x7fffffff) >> 8) % n;
    let seq = 0;
    const nova = () => `${["☐ ", "☑ ", "- ", ""][r(4)]}item ${++seq}`;
    const mexe = (t) => {
      const l = t.split("\n");
      for (let i = 0; i <= r(3); i++) {
        const at = r(l.length);
        const op = r(4);
        if (op === 0) l.splice(at, 0, nova());
        else if (op === 1 && l.length > 1) l.splice(at, 1);
        else if (op === 2) l[at] = /^☐/.test(l[at]) ? l[at].replace("☐", "☑") : l[at].replace("☑", "☐");
        else l[at] += ` mais ${++seq}`;
      }
      return l.join("\n");
    };
    const linhas = (t) => t.split("\n").map((l) => l.replace(/^[☐☑] /, ""));
    let juntos = 0;
    for (let n = 0; n < 4000; n++) {
      const antes = Array.from({ length: 1 + r(7) }, () => (r(9) ? nova() : "")).join("\n");
      const [ana, beto] = [mexe(antes), mexe(antes)];
      const j = juntar(antes, ana, beto);
      const k = juntar(antes, beto, ana);
      assert.equal(j == null, k == null);
      if (j == null) continue;
      juntos++;
      assert.deepEqual(linhas(j).sort(), linhas(k).sort());
      const tinha = new Set(linhas(antes));
      const ficou = new Set(linhas(j));
      for (const l of [...linhas(ana), ...linhas(beto)]) assert.ok(tinha.has(l) || ficou.has(l), JSON.stringify({ antes, ana, beto, j, l }));
    }
    assert.ok(juntos > 2500, String(juntos));
  });

  it("uma folha enorme mudada dos dois lados não prende o app", () => {
    const g = Array.from({ length: 6000 }, (_, i) => `linha ${i}`);
    const t0 = performance.now();
    const j = juntar(g.join("\n"), g.map((l, i) => (i % 7 ? l : `${l}!`)).join("\n"), g.map((l, i) => (i % 7 === 3 ? `${l}?` : l)).join("\n"));
    assert.equal(j.split("\n").filter((l) => /[!?]$/.test(l)).length, 858 + 857);
    // tudo trocado dos dois lados: acima do teto, uma mudança só, sem comparar linha com linha
    assert.equal(juntar(g.join("\n"), g.map((l) => `Ana ${l}`).join("\n"), `${g.join("\n")}\nBeto`).split("\n").length, 6001);
    assert.ok(performance.now() - t0 < 2000);
  });
});

describe("levaCursor: quem está escrevendo continua na mesma palavra", () => {
  // o | é o cursor
  for (const [nome, antes, depois] of [
    ["uma linha nova em cima", "a\n☐ Lei|te", "a\n☐ Ovos\n☐ Lei|te"],
    ["uma linha a menos em cima", "a\nb\nc|", "a\nc|"],
    ["uma linha nova embaixo", "oi|", "oi|\nmais"],
    ["outra pessoa marcou a caixa da linha", "☐ Lei|te", "☑ Lei|te"],
    ["a linha ganhou um começo", "bc| d", "xbc| d"],
    ["a linha dele saiu: a que ficou no lugar", "a\nb|\nc", "a\n|c"],
    ["saiu, e era a última", "a\nb|", "a|"],
    ["nada mudou", "a\n|b", "a\n|b"],
  ])
    it(nome, () => {
      const [t, d] = [antes.replace("|", ""), depois.replace("|", "")];
      assert.equal(levaCursor(t, d, antes.indexOf("|")), depois.indexOf("|"));
    });
});

describe("setCheck e uncheckAll: a caixa pelo texto da linha", () => {
  it("marca e desmarca a linha pedida, também a escrita como [ ] e [x]", () => {
    assert.equal(setCheck("Compras\n☐ Pão\n☐ Leite", 1, "Pão", true), "Compras\n☑ Pão\n☐ Leite");
    assert.equal(setCheck("Compras\n☑ Pão\n☐ Leite", 1, "Pão", false), "Compras\n☐ Pão\n☐ Leite");
    assert.equal(setCheck("[ ] Pão", 0, "Pão", true), "☑ Pão");
    assert.equal(setCheck("[x] Pão", 0, "Pão", true), "[x] Pão", "já estava");
  });
  it("com linhas novas em cima, acha a linha; duas iguais, a mais perto; mudou de texto, não marca", () => {
    assert.equal(setCheck("☐ Ovos\n☐ Pão", 0, "Pão", true), "☐ Ovos\n☑ Pão");
    assert.equal(setCheck("☐ Pão\na\nb\n☐ Pão", 3, "Pão", true), "☐ Pão\na\nb\n☑ Pão");
    assert.equal(setCheck("☐ Pão francês", 0, "Pão", true), null);
    assert.equal(setCheck("Pão", 0, "Pão", true), null, "sem caixa");
  });
  it("uncheckAll: o mesmo texto com as caixas por marcar", () => {
    assert.equal(uncheckAll("☑ Pão\n[x] Leite\n  ☐ Ovos\nnada"), "☐ Pão\n☐ Leite\n  ☐ Ovos\nnada");
    assert.equal(uncheckAll(undefined), "");
  });
});

describe("dividirTexto: o que passa de uma folha segue em outras", () => {
  const junta = (t, partes) => partes.forEach((p, i) => assert.equal(t.slice(p.de, p.de + p.texto.length), p.texto, `parte ${i}`));
  it("cabe: um pedaço só, como veio", () => {
    assert.deepEqual(dividirTexto("Pão\nLeite", 20), [{ de: 0, texto: "Pão\nLeite" }]);
    assert.deepEqual(dividirTexto(""), [{ de: 0, texto: "" }]);
    assert.equal(MAX_TEXT, 50000);
  });
  it("no fim de uma linha; nenhuma linha se perde nem se parte", () => {
    const t = Array.from({ length: 40 }, (_, i) => `linha ${i}`).join("\n");
    const partes = dividirTexto(t, 50);
    assert.ok(partes.length > 5 && partes.every((p) => p.texto.length <= 50));
    assert.equal(partes.map((p) => p.texto).join("\n"), t);
    junta(t, partes);
    assert.deepEqual(dividirTexto("aaaa\nbbbb", 4).map((p) => p.texto), ["aaaa", "bbbb"], "a linha do tamanho exato");
  });
  it("uma linha maior que a folha: entre duas palavras; uma palavra maior que a folha: no limite, sem partir um emoji", () => {
    assert.deepEqual(dividirTexto("um dois tres", 6).map((p) => p.texto), ["um", "dois", "tres"]);
    assert.deepEqual(dividirTexto("abcdefgh", 3).map((p) => p.texto), ["abc", "def", "gh"]);
    assert.deepEqual(dividirTexto("ab😀cd", 3).map((p) => p.texto), ["ab", "😀c", "d"]);
  });
  it("sobrou só espaço no fim: não vira uma folha em branco", () => {
    assert.deepEqual(dividirTexto("aaaa\n\n  \n", 4), [{ de: 0, texto: "aaaa" }]);
  });
});
