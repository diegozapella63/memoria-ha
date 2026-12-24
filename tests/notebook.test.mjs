// 1.106.0 (o dono: «Podem fazer o Gemini no memória também»): «Mandar ao Gemini Notebook» (lib/notebook.js): o bloco em
// Markdown na pasta de entrada do share, o .json com o título, o status lido do estado.json do CorrerIA (inventado aqui) e o
// «Mandar de novo quando mudar» (uma vez por semana, só se o texto mudou). Uma casa inventada, o relógio dos testes.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { Notebook, markdownDoBloco, partesDe, dataBR, sha256, quando, NB_SEMANA } from "../memoria/rootfs/app/lib/notebook.js";
import { Store, normalize } from "../memoria/rootfs/app/lib/store.js";
import { tmpDir } from "./_helpers.mjs";

const T0 = new Date(2026, 11, 13, 10, 0).getTime();
const log = () => {
  const l = { avisos: [], warn: (m) => l.avisos.push(m), info() {}, error: (m) => l.avisos.push(m) };
  return l;
};
const casa = () => ({
  categories: [{ id: "catcasa0001", name: "Casa" }],
  blocks: [
    { id: "mercado0001", name: "Mercado", category: "catcasa0001", color: "verde" },
    { id: "viagem00001", name: "Viagem da **Carla**", color: "azul" },
  ],
  pages: [
    { id: "p1", block: "mercado0001", text: "Feira de **sábado**\n☐ Pão\n☑ {azul:Leite}\n  [x] ++Café++\n[ ] Banana\n\n", created: 1 },
    { id: "p2", block: "mercado0001", text: "☐ Arroz\nsó uma linha", created: 2 },
    { id: "p3", block: "mercado0001", text: "   \n", created: 3 },
    { id: "p4", block: "viagem00001", text: "Roteiro\nSaída às 8h, com o Beto", created: 1 },
  ],
});
/** Uma casa com a pasta share (o share/memoria do app e o share/correria do CorrerIA) e o /data. */
function montar({ estado = null, agora = T0 } = {}) {
  const raiz = tmpDir("memoria-nb-");
  const r = { raiz, t: agora, l: log() };
  r.share = path.join(raiz, "share");
  r.app = path.join(r.share, "memoria");
  r.data = path.join(raiz, "data");
  fs.mkdirSync(r.data, { recursive: true });
  r.entrada = path.join(r.app, "notebook", "entrada");
  r.estado = (v) => {
    fs.mkdirSync(path.join(r.share, "correria", "notebook"), { recursive: true });
    const f = path.join(r.share, "correria", "notebook", "estado.json");
    fs.writeFileSync(f, typeof v === "string" ? v : JSON.stringify(v));
    // o mtime muda de verdade (o estado é lido de novo só quando muda)
    const s = (r.passo = (r.passo || 0) + 1);
    fs.utimesSync(f, new Date(T0 + s * 1000), new Date(T0 + s * 1000));
  };
  if (estado) r.estado(estado);
  r.nb = () => new Notebook({ shareRoot: r.share, appDir: r.app, dataDir: r.data, log: r.l, agora: () => r.t });
  return r;
}
const arquivos = (r) => (fs.existsSync(r.entrada) ? fs.readdirSync(r.entrada).sort() : []);
const iso = (ms) => new Date(ms).toISOString();

test("1.106.0: o bloco em Markdown: o nome, a categoria, cada folha como ##, as caixas como - [ ] e - [x], sem ids", () => {
  const data = casa();
  const md = markdownDoBloco(data, data.blocks[0]);
  assert.equal(
    md,
    [
      "# Mercado",
      "",
      "Categoria: Casa",
      "",
      "## Feira de sábado",
      "",
      "- [ ] Pão",
      "- [x] Leite",
      "  - [x] **Café**",
      "- [ ] Banana",
      "",
      "## Folha 2",
      "",
      "- [ ] Arroz",
      "só uma linha",
      "",
    ].join("\n"),
  );
  // sem ids nem campos internos; a folha em branco não entra
  for (const x of ["mercado0001", "catcasa0001", "p1", "verde", "{azul", "++"]) assert.ok(!md.includes(x), x);
  // Usar categorias desligado: sem a categoria
  assert.ok(!markdownDoBloco(data, data.blocks[0], { cats: false }).includes("Categoria"));
  // o nome sem as marcas; uma folha só com o título
  assert.equal(markdownDoBloco(data, data.blocks[1]), "# Viagem da Carla\n\n## Roteiro\n\nSaída às 8h, com o Beto\n");
  assert.equal(markdownDoBloco({ pages: [{ block: "x", text: "Só o título" }] }, { id: "x", name: "X" }), "# X\n\n## Só o título\n");
  assert.equal(markdownDoBloco({}, { id: "x", name: "Vazio", category: "c" }), "# Vazio\n");
  assert.equal(dataBR(T0), "13/12/2026");
  // o em do CorrerIA: ISO, só o dia, ms ou segundos
  assert.equal(quando("2026-12-13T10:00:00"), T0);
  assert.equal(quando("2026-12-13"), new Date(2026, 11, 13).getTime());
  assert.equal(quando(T0), T0);
  assert.equal(quando(T0 / 1000), T0);
  assert.deepEqual([quando("ontem"), quando(null), quando(-1), quando({})], [null, null, null, null]);
  assert.equal(sha256("a"), "ca978112ca1bbdcafac231b39a23dc4da786eff8147c4e72b9807785afee48bb");
});

test("1.106.0: mais de 1 MB vai em partes, cada uma com o título «(parte N)»", () => {
  const md = `# Grande\n\n${Array.from({ length: 40 }, (_, i) => `## Folha ${i + 1}\n\n${"texto ".repeat(10)}`).join("\n\n")}\n`;
  assert.deepEqual(partesDe(md, "Grande"), [md]);
  const partes = partesDe(md, "**Grande**", 600);
  assert.ok(partes.length > 2);
  for (const p of partes) assert.ok(Buffer.byteLength(p) <= 600, String(Buffer.byteLength(p)));
  assert.match(partes[0], /^# Grande\n/);
  assert.match(partes[1], /^# Grande \(parte 2\)\n\n/);
  assert.match(partes.at(-1), new RegExp(`^# Grande \\(parte ${partes.length}\\)`));
  // nada se perde (fora os títulos das partes)
  const junto = partes.map((p, i) => (i ? p.replace(/^# .*\n\n/, "") : p).trimEnd()).join("\n");
  assert.equal(junto.replace(/\n+/g, "\n"), md.trimEnd().replace(/\n+/g, "\n"));
  // uma linha maior que uma parte é cortada
  const longa = partesDe(`# L\n${"ç".repeat(900)}\n`, "L", 400);
  assert.ok(longa.length >= 3);
  for (const p of longa) assert.ok(Buffer.byteLength(p) <= 400);
  assert.equal(longa.join("").replace(/# L( \(parte \d\))?\n\n?/g, "").replace(/\n/g, ""), "ç".repeat(900));
});

test("1.106.0: mandar põe o .md e o .json na pasta de entrada do app; o registro fica em /data", () => {
  const r = montar({ estado: { conectado: true } });
  const nb = r.nb();
  assert.equal(nb.conectado(), true);
  assert.equal(nb.status("mercado0001"), null);
  const data = casa();
  const out = nb.mandar(data, data.blocks[0], { cats: false });
  assert.deepEqual(out.slugs, ["mercado0001-20261213"]);
  assert.equal(out.partes, 1);
  assert.deepEqual(arquivos(r), ["mercado0001-20261213.json", "mercado0001-20261213.md"]);
  const md = fs.readFileSync(path.join(r.entrada, "mercado0001-20261213.md"), "utf8");
  assert.equal(md, markdownDoBloco(data, data.blocks[0], { cats: false }));
  assert.ok(!md.includes("Categoria"));
  const meta = JSON.parse(fs.readFileSync(path.join(r.entrada, "mercado0001-20261213.json"), "utf8"));
  assert.deepEqual(meta, { titulo: "Mercado — 13/12/2026", app: "memoria", pedido_em: "2026-12-13T10:00:00" });
  const reg = JSON.parse(fs.readFileSync(path.join(r.data, "notebook.json"), "utf8"));
  assert.deepEqual(reg.blocos.mercado0001, { slugs: ["mercado0001-20261213"], sha: sha256(md), em: T0 });
  if (process.platform !== "win32") assert.equal(fs.statSync(path.join(r.data, "notebook.json")).mode & 0o777, 0o600);
  // em partes: cada parte com o seu .json; o pedido de antes do mesmo bloco que ainda está lá sai
  r.t = T0 + 86400000;
  const grande = { ...data, pages: [{ id: "g", block: "mercado0001", text: `Lista\n${"item comprido da lista\n".repeat(60000)}`, created: 1 }] };
  const dois = nb.mandar(grande, data.blocks[0]);
  assert.deepEqual(dois.slugs, ["mercado0001-20261214", "mercado0001-20261214-parte-2"]);
  assert.deepEqual(arquivos(r), ["mercado0001-20261214-parte-2.json", "mercado0001-20261214-parte-2.md", "mercado0001-20261214.json", "mercado0001-20261214.md"]);
  assert.equal(JSON.parse(fs.readFileSync(path.join(r.entrada, "mercado0001-20261214-parte-2.json"), "utf8")).titulo, "Mercado — 14/12/2026 (parte 2)");
  for (const f of arquivos(r).filter((f) => f.endsWith(".md"))) assert.ok(fs.statSync(path.join(r.entrada, f)).size <= 1000 * 1000);
  assert.match(fs.readFileSync(path.join(r.entrada, "mercado0001-20261214-parte-2.md"), "utf8"), /^# Mercado \(parte 2\)\n/);
  // outro Notebook (o app reiniciado) lê o registro
  assert.deepEqual(r.nb().reg.blocos.mercado0001.slugs, dois.slugs);
});

test("1.106.0: o status de cada bloco, pelo estado.json do CorrerIA", () => {
  const r = montar({ estado: { conectado: true, ultimo: {} } });
  const nb = r.nb();
  const data = casa();
  nb.mandar(data, data.blocks[0]);
  const slug = "memoria/mercado0001-20261213";
  assert.deepEqual(nb.status("mercado0001"), { estado: "fila", texto: "Na fila do CorrerIA" });
  r.estado({ conectado: true, ultimo: { [slug]: { estado: "enviado", em: iso(T0 + 60000), fonte_id: "f1" } } });
  assert.equal(nb.status("mercado0001").texto, "Enviado ao Gemini Notebook em 13/12");
  r.estado({ conectado: true, ultimo: { [slug]: { estado: "repetido", em: iso(T0 + 60000) } } });
  assert.equal(nb.status("mercado0001").texto, "Já estava igual lá");
  r.estado({ conectado: true, ultimo: { [slug]: { estado: "erro", em: iso(T0 + 60000), motivo: "O notebook chegou ao limite de fontes." } } });
  assert.deepEqual(nb.status("mercado0001"), { estado: "erro", em: T0 + 60000, motivo: "O notebook chegou ao limite de fontes.", texto: "Não foi enviado: O notebook chegou ao limite de fontes." });
  r.estado({ conectado: true, ultimo: { [slug]: { estado: "erro", em: iso(T0 + 60000) } } });
  assert.equal(nb.status("mercado0001").texto, "Não foi enviado: o CorrerIA não disse o motivo");
  // um estado estranho não vale
  r.estado({ conectado: true, ultimo: { [slug]: { estado: "talvez" } } });
  assert.equal(nb.status("mercado0001").estado, "fila");
  r.estado({ conectado: true, ultimo: { [slug]: "enviado", outro: 1 } });
  assert.equal(nb.status("mercado0001").estado, "fila");
  // sem a hora: a do pedido
  r.estado({ conectado: true, ultimo: { [slug]: { estado: "enviado" } } });
  assert.equal(nb.status("mercado0001").texto, "Enviado ao Gemini Notebook em 13/12");
  // mandado de novo no mesmo dia (o mesmo nome): o que o CorrerIA dizia antes do pedido não vale; o que ele disser depois, sim
  const antes = { estado: "enviado", em: iso(T0 + 1000), fonte_id: "f1" };
  r.estado({ conectado: true, ultimo: { [slug]: antes } });
  assert.equal(nb.status("mercado0001").estado, "enviado");
  nb.mandar(data, data.blocks[0]);
  assert.deepEqual(r.nb().reg.blocos.mercado0001.visto, { "mercado0001-20261213": JSON.stringify(antes) });
  assert.equal(nb.status("mercado0001").estado, "fila");
  r.estado({ conectado: true, ultimo: { [slug]: { ...antes, estado: "repetido", em: iso(T0 + 2000) } } });
  assert.equal(nb.status("mercado0001").texto, "Já estava igual lá");
  r.estado({ conectado: true, ultimo: [] });
  assert.equal(nb.status("mercado0001").estado, "fila");
  // em partes: um erro vale para o bloco; uma parte ainda na fila, na fila; todas enviadas, a última hora
  const p2 = { ...data, pages: [{ id: "g", block: "mercado0001", text: `L\n${"x".repeat(1200000)}`, created: 1 }] };
  // (uma linha de 1,2 MB não existe numa folha; aqui só para ter duas partes)
  nb.mandar(p2, data.blocks[0]);
  const s2 = "memoria/mercado0001-20261213-parte-2";
  r.estado({ conectado: true, ultimo: { [slug]: { estado: "enviado", em: iso(T0 + 1000) } } });
  assert.equal(nb.status("mercado0001").estado, "fila");
  r.estado({ conectado: true, ultimo: { [slug]: { estado: "enviado", em: iso(T0 + 1000) }, [s2]: { estado: "erro", em: iso(T0 + 2000), motivo: "Falhou." } } });
  assert.equal(nb.status("mercado0001").texto, "Não foi enviado: Falhou.");
  r.estado({ conectado: true, ultimo: { [slug]: { estado: "repetido", em: iso(T0 + 1000) }, [s2]: { estado: "enviado", em: iso(T0 + 86400000 * 2) } } });
  assert.equal(nb.status("mercado0001").texto, "Enviado ao Gemini Notebook em 15/12");
  r.estado({ conectado: true, ultimo: { [slug]: { estado: "repetido", em: iso(T0 + 1000) }, [s2]: { estado: "repetido", em: iso(T0 + 1000) } } });
  assert.equal(nb.status("mercado0001").texto, "Já estava igual lá");
  // o que a tela recebe: só os blocos que existem
  const tela = nb.paraTela({ blocks: [{ id: "mercado0001" }] });
  assert.deepEqual(tela, { conectado: true, blocos: { mercado0001: { estado: "repetido", texto: "Já estava igual lá" } } });
  assert.deepEqual(nb.paraTela({ blocks: [] }, false), { conectado: false, blocos: {} });
  assert.deepEqual(nb.paraTela(null, false), { conectado: false, blocos: {} });
});

test("1.106.0: conectado só com conectado: true no estado.json; sem ele ou estragado, não", () => {
  const r = montar();
  const nb = r.nb();
  assert.equal(nb.conectado(), false);
  r.estado({ conectado: true });
  assert.equal(nb.conectado(), true);
  r.estado("{meio escrito");
  assert.equal(nb.conectado(), false);
  r.estado([1, 2]);
  assert.equal(nb.conectado(), false);
  r.estado({ conectado: "sim" });
  assert.equal(nb.conectado(), false);
  r.estado({ conectado: true });
  assert.equal(nb.conectado(), true);
  fs.rmSync(path.join(r.share, "correria"), { recursive: true });
  assert.equal(nb.conectado(), false);
  assert.deepEqual(r.l.avisos, []);
});

test("1.106.0: Mandar de novo quando mudar: uma vez por semana no máximo, só se o texto mudou (sha256)", () => {
  const r = montar({ estado: { conectado: true } });
  const nb = r.nb();
  const data = casa();
  data.blocks[0].nb_auto = true;
  // nunca mandado: o automático não manda sozinho
  assert.deepEqual(nb.revisar(data), []);
  nb.mandar(data, data.blocks[0]);
  nb.mandar(data, data.blocks[1]);
  // mudou, mas faz menos de uma semana
  data.pages[0].text += "\n☐ Ovos";
  r.t = T0 + NB_SEMANA - 1;
  assert.deepEqual(nb.revisar(data), []);
  // uma semana: vai de novo (o Viagem não tem o automático: não vai, mesmo mudado)
  data.pages[3].text += "\nVolta no domingo";
  r.t = T0 + NB_SEMANA;
  assert.deepEqual(nb.revisar(data), ["mercado0001"]);
  assert.ok(arquivos(r).includes("mercado0001-20261220.md"));
  assert.ok(!arquivos(r).includes("mercado0001-20261213.md"), "o pedido de antes, ainda na pasta, sai");
  assert.ok(arquivos(r).includes("viagem00001-20261213.md"));
  assert.match(fs.readFileSync(path.join(r.entrada, "mercado0001-20261220.md"), "utf8"), /- \[ \] Ovos/);
  // o mesmo texto, semanas depois: não vai (dedupe)
  r.t = T0 + 5 * NB_SEMANA;
  assert.deepEqual(nb.revisar(data), []);
  // categorias desligadas mudam o texto: vai
  assert.deepEqual(nb.revisar(data, { cats: false }), ["mercado0001"]);
  // desconectado: nada
  data.pages[0].text += "\n☐ Sal";
  r.t = T0 + 9 * NB_SEMANA;
  r.estado({ conectado: false });
  assert.deepEqual(nb.revisar(data), []);
  r.estado({ conectado: true });
  assert.deepEqual(nb.revisar(null), []);
  data.blocks[0].nb_auto = false;
  assert.deepEqual(nb.revisar(data), []);
});

test("1.106.0: um notebook.json estragado vai para o log; um erro ao gravar também (o pedido não cai)", () => {
  const r = montar({ estado: { conectado: true } });
  fs.writeFileSync(path.join(r.data, "notebook.json"), "{x");
  const nb = r.nb();
  assert.match(r.l.avisos[0], /não consegui ler notebook\.json/);
  assert.deepEqual(nb.reg.blocos, {});
  fs.writeFileSync(path.join(r.data, "notebook.json"), JSON.stringify({ blocos: null }));
  assert.deepEqual(r.nb().reg.blocos, {});
  // /data sem como gravar (uma pasta no lugar do arquivo)
  fs.rmSync(path.join(r.data, "notebook.json"));
  fs.mkdirSync(path.join(r.data, "notebook.json.tmp"));
  const data = casa();
  const out = nb.mandar(data, data.blocks[1]);
  assert.equal(out.partes, 1);
  assert.ok(r.l.avisos.some((m) => /não consegui gravar notebook\.json/.test(m)));
  assert.equal(nb.status("viagem00001").estado, "fila");
});

test("1.106.0: o Store guarda o nb_auto do bloco (desligado de início)", () => {
  const dir = tmpDir("memoria-nb-store-");
  const store = new Store(dir, log());
  const b = store.saveBlock({ name: "Mercado" });
  assert.equal("nb_auto" in b, false);
  assert.equal(store.saveBlock({ id: b.id, nb_auto: true }).nb_auto, true);
  assert.equal(store.saveBlock({ id: b.id, name: "Feira" }).nb_auto, true);
  assert.equal("nb_auto" in store.saveBlock({ id: b.id, nb_auto: false }), false);
  store.saveBlock({ id: b.id, nb_auto: true });
  store.flush();
  assert.equal(new Store(dir, log()).block(b.id).nb_auto, true);
  // importar: só true vale
  const raw = JSON.parse(fs.readFileSync(path.join(dir, "memoria.json"), "utf8"));
  raw.blocks.push({ ...raw.blocks[0], id: "outro000001", nb_auto: "sim" });
  const imp = normalize(raw);
  assert.equal(imp.blocks.find((x) => x.id === b.id).nb_auto, true);
  assert.equal("nb_auto" in imp.blocks.find((x) => x.id === "outro000001"), false);
  // e o automático só manda o bloco com nb_auto: true
  const r = montar({ estado: { conectado: true } });
  const nb = r.nb();
  const data = casa();
  nb.mandar(data, data.blocks[0]);
  data.blocks[0].nb_auto = "sim";
  data.pages[0].text += "\n☐ Sal";
  r.t = T0 + NB_SEMANA;
  assert.deepEqual(nb.revisar(data), []);
});

test("1.108.2: a opção Gemini Notebook (o nb do bloco), desligada de início; desligada, sai também o nb_auto", () => {
  // o dono: "mandar ao gemini deixa como uma opção de ligar ou desligar, que é o padrão das opções"
  const dir = tmpDir("memoria-nb-opcao-");
  const store = new Store(dir, log());
  const b = store.saveBlock({ name: "Mercado" });
  assert.equal("nb" in b, false);
  assert.equal(store.saveBlock({ id: b.id, nb: true, nb_auto: true }).nb, true);
  assert.deepEqual([store.block(b.id).nb, store.block(b.id).nb_auto], [true, true]);
  assert.equal(store.saveBlock({ id: b.id, name: "Feira" }).nb, true, "outra mudança: fica");
  const off = store.saveBlock({ id: b.id, nb: false });
  assert.deepEqual(["nb" in off, "nb_auto" in off, "nb" in store.block(b.id), "nb_auto" in store.block(b.id)], [false, false, false, false], "desligada: nada mais vai");
  store.saveBlock({ id: b.id, nb: true });
  store.flush();
  assert.equal(new Store(dir, log()).block(b.id).nb, true);
  // importar: só true vale
  const raw = JSON.parse(fs.readFileSync(path.join(dir, "memoria.json"), "utf8"));
  raw.blocks.push({ ...raw.blocks[0], id: "outro000001", nb: "sim" });
  const imp = normalize(raw);
  assert.equal(imp.blocks.find((x) => x.id === b.id).nb, true);
  assert.equal("nb" in imp.blocks.find((x) => x.id === "outro000001"), false);
});

test("1.108.2: a tela: a chave Gemini Notebook ligada com o nb ou, nos de antes, com o nb_auto", async () => {
  const src = fs.readFileSync(new URL("../frontend/src/memoria-app.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");
  const linha = src.match(/ nb: (!!b && \(b\.nb === true \|\| b\.nb_auto === true\)), \/\/ 1\.108\.2/)[1];
  const nbLigado = new Function("b", `return ${linha}`);
  assert.deepEqual([nbLigado(null), nbLigado({}), nbLigado({ nb: true }), nbLigado({ nb_auto: true }), nbLigado({ nb: "sim" })], [false, false, true, true, false]);
  // 1.119.0: contra o bloco como estava quando a janela abriu
  assert.match(src, /const nbAntes = !!f\.id && \(de\.nb === true \|\| de\.nb_auto === true\);/, "a mesma conta ao salvar");
  // sem o botão; o «Mandar de novo quando mudar» só com ela ligada; ligada agora, manda depois de salvar
  assert.doesNotMatch(src, /nb-mandar|Mandar ao Gemini Notebook<\/button>/);
  assert.match(src, /aria-label="Gemini Notebook"/);
  assert.match(src, /\$\{f\.nb\n\s+\? html`<div class="row sub-row">\n\s+<div class="grow">\n\s+<div class="label">\$\{icon\("rotate-ccw", "lbl-ic"\)\}Mandar de novo quando mudar/);
  assert.match(src, /const nbLigou = !!f\.id && !!f\.nb && !nbAntes;/);
  assert.match(src, /if \(nbLigou\) await this\._nbMandar\(saved\.id\);/);
  assert.match(src, /if \(f\.id && f\.nb && !!f\.nbAuto !== /, "desligada, o nb_auto não vai (o servidor tira)");
});
