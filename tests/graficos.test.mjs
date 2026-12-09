import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { memoriaGraficosStats } from "../memoria/rootfs/app/lib/graficos.js";
import { clockOf, panelOf, cutMarked, nextOf } from "../memoria/rootfs/app/lib/integracao.js";
import * as U from "../frontend/src/util.js";

test("util: cobre cores, texto, datas, imagem, yieldToMain e withViewTransition", async () => {
  const azul = U.colorById("azul");
  assert.equal(U.hexToRgba("#fff", 0.5), "rgba(255, 255, 255, 0.5)");
  assert.match(U.colorVars(azul, true), /--c:#62B5FF/);
  assert.match(U.colorVars(azul, false), /--ci:#0B67A8/);
  assert.equal(U.foldKeepLength("Café"), "cafe");
  assert.equal(U.plural(1, "item", "itens"), "1 item");
  assert.equal(U.plural(2, "item", "itens"), "2 itens");
  assert.equal(U.clip("curto", 10), "curto");
  assert.equal(U.clip("texto bem grande aqui", 10), "texto bem…");
  const ref = new Date(2026, 11, 8, 10, 30);
  assert.equal(U.ymd(U.addDays(U.fromYmd("2026-12-08"), 1)), "2026-12-09");
  assert.match(U.writtenAt(ref.getTime(), ref), /^hoje/);
  assert.match(U.writtenAt(ref.getTime() - 86400000, ref), /^ontem/);
  assert.match(U.writtenAt(new Date(2026, 9, 17, 10, 0).getTime(), ref), /17 out$/);
  assert.match(U.writtenAt(new Date(2025, 9, 17, 10, 0).getTime(), ref), /2025$/);
  assert.equal(U.newId().length, 12);
  assert.equal(U.greeting("Ana Silva", new Date(2026, 11, 8, 9, 0)), "Bom dia, Ana");
  assert.equal(U.greeting("", new Date(2026, 11, 8, 15, 0)), "Boa tarde");
  assert.equal(U.greeting("Beto", new Date(2026, 11, 8, 22, 0)), "Boa noite, Beto");

  // prepareImage (caminho canvas e fallback)
  const prevFR = globalThis.FileReader, prevCIB = globalThis.createImageBitmap, prevDoc = globalThis.document, prevUrl = URL.createObjectURL;
  try {
    globalThis.FileReader = class {
      readAsDataURL(b) {
        if (b && b.fail) return this.onerror && ((this.error = new Error("falhou")), this.onerror());
        this.result = "data:image/jpeg;base64,QUFB";
        this.onload();
      }
    };
    URL.createObjectURL = () => "blob:ok";
    globalThis.createImageBitmap = async () => ({ width: 2000, height: 1000, close() {} });
    globalThis.document = {
      createElement: () => ({ width: 0, height: 0, getContext: () => ({ drawImage() {} }), toBlob: (cb) => cb({}) }),
    };
    const r1 = await U.prepareImage({ type: "image/png" });
    assert.equal(r1.data, "QUFB");
    globalThis.createImageBitmap = async () => { throw new Error("sem decode"); };
    const r2 = await U.prepareImage({ type: "" });
    assert.equal(r2.mime, "image/jpeg");
    await assert.rejects(U.prepareImage({ fail: true }));
  } finally {
    globalThis.FileReader = prevFR;
    globalThis.createImageBitmap = prevCIB;
    if (prevDoc === undefined) delete globalThis.document; else globalThis.document = prevDoc;
    URL.createObjectURL = prevUrl;
  }

  await U.yieldToMain();
  let yielded = false;
  const prev = globalThis.scheduler;
  globalThis.scheduler = { yield: () => { yielded = true; return Promise.resolve(); } };
  try {
    await U.yieldToMain();
    assert.equal(yielded, true);
  } finally {
    if (prev === undefined) delete globalThis.scheduler;
    else globalThis.scheduler = prev;
  }
  let calls = 0;
  const prevDoc2 = globalThis.document;
  const prevMm = globalThis.matchMedia;
  try {
    delete globalThis.document;
    assert.equal(U.withViewTransition(() => ++calls), 1);
    globalThis.document = { startViewTransition: (arg) => { calls += 10; return typeof arg === "function" ? arg() : arg.update(); } };
    globalThis.matchMedia = () => ({ matches: false });
    assert.equal(U.withViewTransition(() => ++calls), 12);
    assert.equal(U.withViewTransition(() => ++calls, "forward"), 23);
    globalThis.matchMedia = () => ({ matches: true });
    assert.equal(U.withViewTransition(() => ++calls), 24);
  } finally {
    if (prevDoc2 === undefined) delete globalThis.document; else globalThis.document = prevDoc2;
    if (prevMm === undefined) delete globalThis.matchMedia; else globalThis.matchMedia = prevMm;
  }
  // withScopedTransition
  const prevMm2 = globalThis.matchMedia;
  let scopedRan = 0;
  try {
    globalThis.matchMedia = () => ({ matches: false });
    assert.equal(U.withScopedTransition(null, () => ++scopedRan), 1);
    const fakeScope = { startViewTransition(fn) { fn(); return { ready: Promise.reject(new Error("skipped")) }; } };
    assert.ok(U.withScopedTransition(fakeScope, () => ++scopedRan).ready);
    assert.equal(scopedRan, 2);
    globalThis.matchMedia = () => ({ matches: true });
    assert.equal(U.withScopedTransition(fakeScope, () => ++scopedRan), 3);
  } finally {
    if (prevMm2 === undefined) delete globalThis.matchMedia; else globalThis.matchMedia = prevMm2;
  }
  // isSameOrigin e formatDurationPt (nativo e fallback)
  assert.equal(U.isSameOrigin("https://casa.local:443/x", "https://casa.local/y"), true);
  assert.equal(U.isSameOrigin({ origin: "https://casa.local" }, "https://casa.local/"), true);
  assert.equal(U.isSameOrigin({ href: "https://casa.local/a" }, "https://casa.local/b"), true);
  assert.equal(U.isSameOrigin("null", "https://casa.local"), false);
  assert.equal(U.isSameOrigin("data:text/html,hi", "data:text/html,hi"), false);
  assert.equal(U.isSameOrigin(null, "https://casa.local"), false);
  const prevOrig = globalThis.Origin;
  try {
    globalThis.Origin = { from: (v) => ({ v, isSameOrigin: (o) => o.v === v }) };
    assert.equal(U.isSameOrigin("https://casa.local", "https://casa.local"), true);
    assert.equal(U.isSameOrigin({ origin: "https://casa.local" }, "https://casa.local"), true);
    assert.equal(U.isSameOrigin("https://a.local", "https://b.local"), false);
  } finally {
    if (prevOrig === undefined) delete globalThis.Origin; else globalThis.Origin = prevOrig;
  }
  assert.equal(U.greeting("Ana Silva", new Date(2026, 0, 1, 8, 0)), "Bom dia, Ana");
  assert.equal(U.greeting("", new Date(2026, 0, 1, 14, 0)), "Boa tarde");
  assert.equal(U.greeting("Beto", new Date(2026, 0, 1, 21, 0)), "Boa noite, Beto");

  // integracao.js edge branches (clockOf, panelOf, cutMarked, nextOf)
  const fb = new Date(2026, 5, 1, 10, 0);
  assert.equal(clockOf("25:00", "2026-06-01", fb), fb);
  assert.equal(clockOf("10:00", "2026-02-31", fb), fb);
  assert.equal(clockOf("09:15", "2026-06-02", fb).getDate(), 2);
  assert.equal(panelOf("abc123-memoria"), "/app/abc123_memoria");
  assert.equal(panelOf("localhost"), null);
  assert.equal(cutMarked("linha curta", 50), "linha curta");
  assert.equal(cutMarked("a".repeat(30), 10), null);
  assert.match(cutMarked("linha1\nlinha2\nlinha3", 14), /linha2…$/);
  assert.equal(nextOf("99"), 12);
  assert.equal(nextOf("-5"), 0);
  assert.equal(nextOf("abc"), 2);
  assert.equal(U.formatDurationPt(), "");
  const prevDF = Intl.DurationFormat;
  try {
    Intl.DurationFormat = class { format(p) { return `${p.days} dias`; } };
    assert.match(U.formatDurationPt({ days: 2, hours: 1 }), /2 dias/);
    Intl.DurationFormat = undefined;
    assert.equal(U.formatDurationPt({ days: 1, hours: 2 }), "1 dia, 2 horas");
    assert.equal(U.formatDurationPt({ days: 0 }), "");
  } finally {
    Intl.DurationFormat = prevDF;
  }
});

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

  const soCasa = memoriaGraficosStats(data, { now, who: "__casa__", catsOn: false, ownersOn: true });
  assert.equal(soCasa.resumo.blocos, 1);
  assert.deepEqual(soCasa.porCategoria, []);
  const semDono = memoriaGraficosStats(data, { now, who: "__casa__", catsOn: false, ownersOn: false });
  assert.equal(semDono.resumo.blocos, 2);
  assert.deepEqual(semDono.porPessoa, []);

  // cobertura de borda: dados vazios, bloco sem categoria/cor/data, horários inválidos e desempates
  const vazio = memoriaGraficosStats({});
  assert.equal(vazio.resumo.blocos, 0);
  const edge = memoriaGraficosStats(
    {
      categories: [{ id: "c1", name: "Alpha" }, { id: "c2", name: "Beta" }],
      blocks: [
        { id: "x1", name: "Zeta", periods: ["invalido", "tarde"], times: ["xx", "14:00"], created: now - 40 * dia },
        { id: "x2", name: "Alfa", category: "c1", owner: "Ana", created: now - 40 * dia },
        { id: "x3", name: "Beta", category: "c2", owner: "Ana", created: now - 40 * dia },
        { id: "x4", name: "SemData", owner: "Beto" },
      ],
      pages: [
        { id: "q1", block: "x1", text: "", times: ["bad", "08:00"], updated: now - 40 * dia },
        { id: "q2", block: "x2", text: "☐ Um", created: now - 40 * dia },
        { id: "q3", block: "x3", text: "☐ Dois", created: now - 40 * dia },
        { id: "q4", block: "x4", text: "☑ Feito", created: now - 10 * dia },
        { id: "q5", block: "inexistente", text: "ignorado" },
      ],
    },
    { now, catsOn: true, ownersOn: true, includeArchived: true },
  );
  assert.equal(edge.resumo.blocos, 4);
  assert.ok(edge.porCategoria.some((c) => c.id === "sem"));
  assert.equal(edge.checklists.length, 3);
  assert.equal(edge.parados.length, 3);
});

test("MemorIA registra a rota /graficos na barra lateral e no Mais", () => {
  const src = fs.readFileSync(path.join(process.cwd(), "frontend/src/memoria-app.js"), "utf8");
  assert.match(src, /const NA_LATERAL = \["\/graficos", "\/relatorio"\]/);
  assert.match(src, /if \(p === "\/graficos"\) return \{ name: "graficos" \}/);
  assert.match(src, /item\("graficos", "\/graficos", "Gráficos", "chart-column"\)/);
});
