import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { memoriaGraficosStats } from "../memoria/rootfs/app/lib/graficos.js";

test("memoriaGraficosStats calcula resumo, ritmo, categorias, checklists, horários, pessoas e parados", () => {
  const now = new Date(2026, 11, 8, 12, 0).getTime(); // 08/12/2026
  const dia = 86400000;
  const data = {
    categories: [
      { id: "c1", name: "Casa", color: "verde" },
      { id: "c2", name: "Receitas", color: "laranja" },
    ],
    blocks: [
      { id: "b1", name: "Rotina", category: "c1", owner: "Ana", color: "verde", periods: ["manha"], times: ["19:00"], created: now - 5 * dia, updated: now - 2 * dia },
      { id: "b2", name: "Pães", category: "c2", owner: "", color: "laranja", created: now - 50 * dia, updated: now - 45 * dia, equipment: ["item-1"] },
      { id: "b3", name: "Antigo", category: "c1", owner: "Beto", color: "azul", archived: now - 10 * dia, created: now - 90 * dia },
    ],
    pages: [
      { id: "p1", block: "b1", text: "☑ Regar plantas\n☐ Comprar adubo\n☐ Trocar filtro", created: now - 3 * dia, updated: now - 2 * dia },
      { id: "p2", block: "b1", text: "Anotação da noite", times: ["20:30"], created: now - 35 * dia, updated: now - 35 * dia },
      { id: "p3", block: "b2", text: "Receita simples de pão caseiro", created: now - 45 * dia, updated: now - 45 * dia },
      { id: "p4", block: "b3", text: "Arquivo antigo", created: now - 80 * dia, updated: now - 80 * dia },
    ],
  };

  const st = memoriaGraficosStats(data, { now, catsOn: true, ownersOn: true, who: "*", includeArchived: false });
  assert.equal(st.resumo.blocos, 2);
  assert.equal(st.resumo.arquivados, 1);
  assert.equal(st.resumo.folhas, 3);
  assert.equal(st.resumo.checkFeitos, 1);
  assert.equal(st.resumo.checkAbertos, 2);
  assert.equal(st.resumo.comHorario, 1);
  assert.equal(st.resumo.comEquip, 1);
  assert.equal(st.atividade.length, 6);
  assert.equal(st.atividade[5].folhas, 1); // dez/2026
  assert.equal(st.porCategoria.length, 2);
  assert.equal(st.maioresBlocos[0].id, "b1");
  assert.equal(st.checklists.length, 1);
  assert.equal(st.checklists[0].pct, 33);
  assert.equal(st.parados.length, 1);
  assert.equal(st.parados[0].id, "b2");
  assert.ok(st.horarios.find((h) => h.id === "manha").entradas >= 1);
  assert.ok(st.horarios.find((h) => h.id === "noite").entradas >= 2);
  assert.equal(st.porPessoa.length, 2);

  const comArq = memoriaGraficosStats(data, { now, includeArchived: true });
  assert.equal(comArq.resumo.blocos, 3);
  assert.equal(comArq.resumo.folhas, 4);

  const soAna = memoriaGraficosStats(data, { now, who: "Ana" });
  assert.equal(soAna.resumo.blocos, 1);
  assert.equal(soAna.resumo.folhas, 2);
});

test("MemorIA registra a rota /graficos na barra lateral e no Mais", () => {
  const src = fs.readFileSync(path.join(process.cwd(), "frontend/src/memoria-app.js"), "utf8");
  assert.match(src, /const NA_LATERAL = \["\/graficos", "\/relatorio"\]/);
  assert.match(src, /if \(p === "\/graficos"\) return \{ name: "graficos" \}/);
  assert.match(src, /item\("graficos", "\/graficos", "Gráficos", "chart-column"\)/);
});
