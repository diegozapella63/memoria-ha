// Mais › Configurações › Dados (memoria/rootfs/app/lib/data.js), os casos de canto: o que sai no CSV e no Markdown de
// um bloco sem nada, os nomes dos arquivos no ZIP, importar um .zip de fora, os backups na pasta share e as versões
// anteriores. Uma casa inventada (Ana e Beto).
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { toCSV, toMarkdown, backupZip, parseImport, fileStamp, Backups, listVersions, readVersion, MAX_BACKUPS } from "../memoria/rootfs/app/lib/data.js";
import { makeZip, readZip } from "../memoria/rootfs/app/lib/zip.js";
import { casa } from "./fixtures/casa.mjs";
import { bytes, tmpDir, local } from "./_helpers.mjs";

const linhas = (buf) => buf.toString("utf8").replace(/^\uFEFF/, "").split("\r\n");

test("CSV: sem categorias na casa, folha sem texto e sem horários, ponto e vírgula e aspas entre aspas", () => {
  const data = {
    blocks: [
      { id: "b2", name: "Recados; da Ana", order: 0, created: 2, category: "x" },
      { id: "b1", name: "Contas", order: 0, created: 1 },
    ],
    pages: [
      { id: "p2", block: "b2", text: 'Ligar "já" para o Beto', created: 5, updated: 5 },
      { id: "p1", block: "b2", text: "", created: 5, updated: 6, times: null },
      { id: "p3", block: "b1", text: null, created: 1, updated: 1 },
    ],
  };
  const l = linhas(toCSV(data));
  // a ordem: o bloco criado antes primeiro (mesma ordem); as folhas do mesmo instante pelo id
  assert.equal(l[1].split(";")[0], "Contas");
  assert.equal(l[1].split(";")[1], "", "sem categoria");
  assert.equal(l[1].split(";")[2], "Todos");
  assert.equal(l[1].split(";")[5], "", "sem título");
  assert.match(l[2], /^"Recados; da Ana";;Todos;;1;;/, "o nome com ; entre aspas, a folha vazia primeiro (p1 < p2)");
  assert.match(l[3], /^"Recados; da Ana";;Todos;;2;"Ligar ""já"" para o Beto";/, "as aspas dobradas");
  assert.equal(l[4], "");
});

test("Markdown: sem períodos nem horários não diz quando abre; a folha com horários diz às quantas", () => {
  const data = { pages: [{ id: "p1", block: "b1", text: "  Pão  ", created: local(2026, 3, 4, 9, 5).getTime(), times: ["07:30", "19:00"] }] };
  const md = toMarkdown(data, { id: "b1", name: "Café" }, {});
  assert.equal(md, "# Café\n\n## Folha 1 · 04/03/2026 09:05 · às 07:30, 19:00\n\nPão\n");
  const tarde = toMarkdown({ pages: [] }, { id: "b2", name: "Lanche", periods: ["tarde"], times: ["16:00"] }, { tarde: "12:00" });
  assert.equal(tarde, "# Lanche\n\nAbre sozinho: tarde (12:00), 16:00\n\n\n");
});

test("o ZIP: um arquivo por bloco, com nomes que o Windows aceita e sem repetir", async () => {
  const data = casa();
  data.blocks = [
    { id: "a", name: "Contas/Casa: 2026?", order: 0, created: 1 },
    { id: "b", name: "contas-casa- 2026-", order: 1, created: 1 },
    { id: "c", name: "", order: 2, created: 1 },
    { id: "d", name: "   ", order: 3, created: 1 },
    { id: "e", name: "x".repeat(80), order: 4, created: 1 },
  ];
  data.pages = [];
  const nomes = readZip(await bytes(backupZip(data, "9.9.9"))).map((e) => e.name);
  assert.deepEqual(nomes, [
    "memoria.json",
    "memoria.csv",
    "blocos/Contas-Casa- 2026-.md",
    "blocos/contas-casa- 2026- 2.md",
    "blocos/Bloco.md",
    "blocos/Bloco 2.md",
    `blocos/${"x".repeat(60)}.md`,
    "LEIA-ME.txt",
  ]);
  const leia = readZip(await bytes(backupZip(data, "9.9.9"))).find((e) => e.name === "LEIA-ME.txt").data.toString("utf8");
  assert.match(leia, /^Backup do MemorIA 9\.9\.9 criado em \d\d\/\d\d\/\d{4} \d\d:\d\d\./);
});

test("importar: um .zip de fora (sem o memoria.json, com o lixo do macOS), um .json com BOM e um arquivo qualquer", () => {
  const casaJson = JSON.stringify({ blocks: [{ id: "a", name: "Ana" }] });
  const zip = makeZip([
    { name: "__MACOSX/._copia.json", data: "lixo" },
    { name: "pasta/._outra.json", data: "lixo" },
    { name: "pasta/copia.json", data: casaJson },
  ]);
  assert.deepEqual(parseImport(zip, "meu-backup.zip"), { blocks: [{ id: "a", name: "Ana" }] });
  // o nome diz .zip, mas não há .json dentro
  assert.throws(() => parseImport(makeZip([{ name: "leia.txt", data: "oi" }]), "x.ZIP"), (e) => e.code === "invalid_format" && /^Este arquivo não é um backup do MemorIA\. Escolha o arquivo de um Exportar ou de um backup\.$/.test(e.message));
  assert.deepEqual(parseImport(Buffer.from("\uFEFF{\"a\":1}", "utf8"), "casa.json"), { a: 1 });
  assert.throws(() => parseImport(Buffer.from("isto não é json"), "notas.txt"), (e) => e.code === "invalid_format" && /não é um backup do MemorIA/.test(e.message));
  // sem nome, um .zip é reconhecido pelos primeiros bytes
  assert.deepEqual(parseImport(zip), { blocks: [{ id: "a", name: "Ana" }] });
});

test("o nome de cada arquivo leva o dia e a hora: 2026-03-04-0905", () => {
  assert.equal(fileStamp(local(2026, 3, 4, 9, 5)), "2026-03-04-0905");
  assert.match(fileStamp(), /^\d{4}-\d\d-\d\d-\d{4}$/);
});

test("backups na pasta share: lista do mais novo ao mais velho, cria sem repetir o nome e lê de volta", async () => {
  const dir = path.join(tmpDir(), "share", "memoria");
  const b = new Backups({ dir, folderLabel: "share/memoria" });
  assert.deepEqual(b.list(), { available: true, folder: "share/memoria", backups: [] });
  const um = await b.create(casa(), "1.0.0");
  const dois = await b.create(casa(), "1.0.0");
  assert.match(um.name, /^memoria-\d{4}-\d\d-\d\d-\d{4}\.zip$/);
  assert.notEqual(dois.name, um.name, "no mesmo minuto, o segundo ganha um número");
  fs.writeFileSync(path.join(dir, "outra-coisa.txt"), "não é backup");
  fs.utimesSync(path.join(dir, um.name), new Date(2026, 0, 1), new Date(2026, 0, 1));
  const lista = b.list();
  assert.deepEqual(lista.backups.map((x) => x.name), [dois.name, um.name]);
  assert.ok(lista.backups[0].size > 100);
  assert.equal(b.read(um.name).blocks.length, 4);
  assert.throws(() => b.read("../memoria.json"), (e) => e.code === "invalid_format" && e.message === "Backup inválido.");
  assert.throws(() => b.read(undefined), (e) => e.code === "invalid_format");
  assert.throws(() => b.read("memoria-2020-01-01-0000.zip"), (e) => e.code === "not_found" && /não existe mais/.test(e.message));
});

test("revisão: backups na pasta share: ficam os últimos 10 (o PADROES.md); o que não sai fica para a próxima", async () => {
  const dir = path.join(tmpDir(), "share", "memoria");
  fs.mkdirSync(dir, { recursive: true });
  // 11 de antes, um por dia de janeiro, e um que não sai (uma pasta com o nome de backup)
  const velhos = Array.from({ length: 11 }, (_, i) => `memoria-2026-01-${String(i + 1).padStart(2, "0")}-0900.zip`);
  for (const [i, n] of velhos.entries()) {
    fs.writeFileSync(path.join(dir, n), "zip");
    fs.utimesSync(path.join(dir, n), new Date(2026, 0, i + 1), new Date(2026, 0, i + 1));
  }
  fs.mkdirSync(path.join(dir, "memoria-2025-12-31-0900.zip"));
  fs.utimesSync(path.join(dir, "memoria-2025-12-31-0900.zip"), new Date(2025, 11, 31), new Date(2025, 11, 31));
  fs.writeFileSync(path.join(dir, "outra-coisa.txt"), "não é backup");
  const b = new Backups({ dir });
  assert.equal(MAX_BACKUPS, 10);
  const novo = await b.create(casa(), "1.0.0");
  const lista = b.list().backups.map((x) => x.name);
  assert.deepEqual(lista, [novo.name, ...velhos.slice(-9).reverse(), "memoria-2025-12-31-0900.zip"], "o novo e os 9 mais novos; a pasta não sai");
  assert.ok(fs.existsSync(path.join(dir, "outra-coisa.txt")), "o que não é backup fica");
  assert.equal(b.read(novo.name).blocks.length, 4);
});

test("backups: sem a pasta share (um arquivo no lugar dela), a lista diz que não dá e criar recusa", async () => {
  const raiz = tmpDir();
  const arquivo = path.join(raiz, "share");
  fs.writeFileSync(arquivo, "um arquivo, não uma pasta");
  const b = new Backups({ dir: path.join(arquivo, "memoria") });
  assert.equal(b.available(), false);
  assert.deepEqual(b.list(), { available: false, folder: "share/memoria", backups: [] });
  await assert.rejects(b.create(casa(), "1.0.0"), (e) => e.code === "no_share" && /não consegue gravar na pasta do Home Assistant onde ficam os backups/.test(e.message));
});

test("versões anteriores: as válidas da mais nova à mais velha, com o porquê; as quebradas e os outros arquivos ficam de fora", () => {
  const dir = tmpDir();
  assert.deepEqual(listVersions(path.join(dir, "nao-existe")), []);
  fs.writeFileSync(path.join(dir, "memoria-20261101-083000.json"), JSON.stringify({ blocks: [{}, {}], pages: [{}] }));
  fs.writeFileSync(path.join(dir, "memoria-20261102-090500-antes-de-importar.json"), JSON.stringify({}));
  fs.writeFileSync(path.join(dir, "memoria-20261103-100000.json"), "{quebrado");
  fs.writeFileSync(path.join(dir, "leia.txt"), "outro");
  const v = listVersions(dir);
  assert.deepEqual(v, [
    { name: "memoria-20261102-090500-antes-de-importar.json", when: local(2026, 11, 2, 9, 5).getTime(), reason: "antes-de-importar", blocks: 0, pages: 0 },
    { name: "memoria-20261101-083000.json", when: local(2026, 11, 1, 8, 30).getTime(), reason: "auto", blocks: 2, pages: 1 },
  ]);
  assert.deepEqual(readVersion(dir, "memoria-20261101-083000.json").pages, [{}]);
  assert.throws(() => readVersion(dir, "../memoria.json"), (e) => e.code === "invalid_format" && e.message === "Versão inválida.");
  assert.throws(() => readVersion(dir, null), (e) => e.code === "invalid_format");
  assert.throws(() => readVersion(dir, "memoria-20200101-000000.json"), (e) => e.code === "not_found" && /não existe mais/.test(e.message));
});
