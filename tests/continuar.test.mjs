// 1.127.0 (as ideias do MemorIA; o dono: "pode ir dai para as ideias do memoria"): o Continuar da Nova folha (a última folha que
// a pessoa escreveu hoje) e o Limpar marcados. Uma casa inventada (Ana e Beto).
import { after, describe, it } from "node:test";
import assert from "node:assert/strict";
import { Historico } from "../memoria/rootfs/app/lib/historico.js";
import { semMarcados } from "../memoria/rootfs/app/lib/writing.js";
import { casa } from "./fixtures/casa.mjs";
import { fakeLog, tmpDir } from "./_helpers.mjs";
import { ate, fechar, ligar } from "./_servidor.mjs";

after(fechar);

describe("as folhas que a pessoa escreveu hoje", () => {
  it("da última para a primeira, só as dela, e recomeça no dia seguinte", () => {
    let t = new Date(2026, 11, 25, 9, 0).getTime();
    const h = new Historico(tmpDir(), fakeLog(), { agora: () => t });
    const escreve = (id, quem) => h.escreveu({ id, block: "b1", text: `Folha ${id}` }, null, quem);
    assert.deepEqual(h.deHoje("Ana"), []);
    escreve("p1", "Ana");
    escreve("p2", "Ana");
    escreve("p3", "Beto");
    assert.deepEqual(h.deHoje("Ana"), ["p2", "p1"]);
    escreve("p1", "Ana"); // volta à primeira: ela passa a ser a última escrita, sem contar duas vezes nos Gráficos
    assert.deepEqual(h.deHoje("Ana"), ["p1", "p2"]);
    assert.deepEqual(h.deHoje("Beto"), ["p3"]);
    assert.deepEqual(h.deHoje(), []);
    assert.deepEqual(h.estado().edicoes.map((e) => e.slice(1)), [["b1", "Ana", 2], ["b1", "Beto", 1]]);
    t += 86400000;
    assert.deepEqual(h.deHoje("Ana"), []);
  });

  it("o servidor diz ao abrir a tela e a cada folha escrita; mudar só o horário não conta", async () => {
    const s = await ligar(casa(Date.now()));
    const ana = await s.tela("u-ana");
    assert.deepEqual((await ana("bootstrap")).escritas, []);
    await ana("page/save", { page: { id: "pg000000003", text: "Orçamentos\n\nPiso: loja da praça." } });
    await ana("page/save", { page: { id: "pg000000001", times: ["08:00"] } });
    const [texto, hora] = await ate(() => (ana.avisos.length > 1 ? ana.avisos : null));
    assert.equal(texto.quem, "Ana");
    assert.ok(!("quem" in hora), "só o horário mudou");
    assert.deepEqual((await ana("bootstrap")).escritas, ["pg000000003"]);
    const beto = await s.tela("u-beto");
    assert.deepEqual((await beto("bootstrap")).escritas, []);
    await beto("page/check", { page_id: "pg000000003", n: 0, text: "x" }).then(assert.fail, (e) => assert.equal(e.code, "changed"));
  });
});

describe("Limpar marcados", () => {
  it("tira só as linhas marcadas, de qualquer jeito de marcar, e conta", () => {
    assert.deepEqual(semMarcados("Mercado\n☑ Arroz\n☐ Café\n  [x] Pão\n[X] Leite\n[ ] Sal\nPagar no débito"), { text: "Mercado\n☐ Café\n[ ] Sal\nPagar no débito", n: 3 });
    assert.deepEqual(semMarcados("Mercado\n☐ Café"), { text: "Mercado\n☐ Café", n: 0 });
    assert.deepEqual(semMarcados(null), { text: "", n: 0 });
  });
});
