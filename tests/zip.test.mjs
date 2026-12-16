// O ZIP da exportação e do Importar (memoria/rootfs/app/lib/zip.js, igual nos apps em Node): o que ele escreve volta
// igual, e um .zip de fora que o app não lê dá uma mensagem que a pessoa entende.
import { test } from "node:test";
import assert from "node:assert/strict";
import zlib from "node:zlib";
import { makeZip, readZip, crc32 } from "../memoria/rootfs/app/lib/zip.js";

/** O começo do diretório central (a 1ª entrada) de um zip. */
const central = (buf) => buf.readUInt32LE(buf.length - 22 + 16);

test("escreve e lê de volta: texto comprimido, bytes guardados como estão, nomes com acento", () => {
  const texto = "Lista da Ana: ".repeat(200);
  const bytes = Buffer.from([0x89, 0x50, 0x4e, 0x47, 1, 2, 3]); // curto demais para comprimir: vai guardado
  const zip = makeZip([
    { name: "notas/mercado.txt", data: texto },
    { name: "foto do Beto.png", data: bytes },
    { name: "ação.md", data: 42 },
  ]);
  const out = readZip(zip);
  assert.deepEqual(out.map((e) => e.name), ["notas/mercado.txt", "foto do Beto.png", "ação.md"]);
  assert.equal(out[0].data.toString("utf8"), texto);
  assert.deepEqual(out[1].data, bytes);
  assert.equal(out[2].data.toString("utf8"), "42");
  // o 1º vai comprimido (método 8) e o 2º guardado (método 0)
  const p = central(zip);
  assert.equal(zip.readUInt16LE(p + 10), 8);
  const p2 = p + 46 + Buffer.byteLength("notas/mercado.txt");
  assert.equal(zip.readUInt16LE(p2 + 10), 0);
  assert.equal(zip.readUInt32LE(p2 + 16), crc32(bytes));
});

test("o CRC-32 é o de sempre", () => {
  assert.equal(crc32(Buffer.from("123456789")), 0xcbf43926);
  assert.equal(crc32(Buffer.alloc(0)), 0);
});

test("pastas ficam de fora; um nome sem a marca de UTF-8 é lido como latin1 (o Windows antigo)", () => {
  const zip = makeZip([{ name: "fotos/", data: "" }, { name: "café.txt", data: "x" }]);
  const p = central(zip);
  const p2 = p + 46 + "fotos/".length;
  // o nome em latin1, sem o bit 11
  zip.writeUInt16LE(0, p2 + 8);
  const out = readZip(zip);
  assert.deepEqual(out.map((e) => e.name), [Buffer.from("café.txt", "utf8").toString("latin1")]);
});

test("um .zip que o app não lê: não é zip, danificado, com senha, grande demais, outra compressão", () => {
  assert.throws(() => readZip(Buffer.from("isto não é um zip, só um texto qualquer")), /incompleto ou não é um backup\. Baixe de novo/);
  assert.throws(() => readZip(Buffer.alloc(5)), /incompleto ou não é um backup\. Baixe de novo/);

  const base = () => makeZip([{ name: "memoria.json", data: JSON.stringify({ a: "Ana ".repeat(50) }) }]);
  const danificado = base();
  danificado.writeUInt32LE(0, central(danificado));
  assert.throws(() => readZip(danificado), /danificado/);

  const senha = base();
  senha.writeUInt16LE(0x0801, central(senha) + 8);
  assert.throws(() => readZip(senha), /tem senha/);

  assert.throws(() => readZip(base(), { maxTotal: 10 }), /o máximo para importar/);

  const outra = base();
  outra.writeUInt16LE(12, central(outra) + 10); // bzip2
  assert.throws(() => readZip(outra), /compactado de um jeito que o app não lê\. Use o arquivo do Exportar/);
});

test("revisão: zip bomb: o que diz um tamanho pequeno e abre muito mais é recusado, sem abrir tudo na memória", () => {
  // 50 MB de zeros cabem em ~50 KB comprimidos; o cabeçalho diz 100 bytes (passa do limite do total declarado)
  const bomba = makeZip([{ name: "memoria.json", data: Buffer.alloc(50 * 1024 * 1024) }]);
  assert.ok(bomba.length < 200 * 1024);
  const p = central(bomba);
  bomba.writeUInt32LE(100, p + 24);
  assert.throws(() => readZip(bomba), /^Error: O arquivo passa de 200 MB, o máximo para importar\.$/);
  // e o total: muitas entradas pequenas que, somadas, passam do limite
  const varias = makeZip(Array.from({ length: 5 }, (_, i) => ({ name: `f${i}.txt`, data: "Ana ".repeat(100) })));
  assert.equal(readZip(varias, { maxTotal: 2000 }).length, 5);
  assert.throws(() => readZip(varias, { maxTotal: 1999 }), /o máximo para importar/);
  // o comprimido estragado: danificado (e não a mensagem do zlib, em inglês)
  const estragado = makeZip([{ name: "memoria.json", data: JSON.stringify({ a: "Beto ".repeat(200) }) }]);
  estragado.fill(0xff, 30 + "memoria.json".length, 30 + "memoria.json".length + 8);
  assert.throws(() => readZip(estragado), /^Error: O arquivo está danificado\. Exporte de novo e tente outra vez\.$/);
  // o guardado (sem comprimir) com o tamanho diferente do que diz: danificado (várias entradas no mesmo pedaço)
  const guardado = makeZip([{ name: "a.bin", data: Buffer.from([1, 2, 3]) }]);
  guardado.writeUInt32LE(2, central(guardado) + 24);
  assert.throws(() => readZip(guardado), /danificado/);
  // o que abre no tamanho exato que diz continua abrindo
  const certo = makeZip([{ name: "x", data: "x".repeat(50) }]);
  assert.equal(readZip(certo)[0].data.toString(), "x".repeat(50));
});

test("um .zip feito por outro programa, com campos extras e comentário, também abre", () => {
  // à mão: uma entrada guardada, com 4 bytes de extra no local e no central e um comentário no central
  const nome = Buffer.from("memoria.json");
  const dado = Buffer.from('{"blocks":[]}');
  const extra = Buffer.from([1, 2, 3, 4]);
  const comentario = Buffer.from("do Beto");
  const local = Buffer.alloc(30);
  local.writeUInt32LE(0x04034b50, 0);
  local.writeUInt32LE(dado.length, 18);
  local.writeUInt32LE(dado.length, 22);
  local.writeUInt16LE(nome.length, 26);
  local.writeUInt16LE(extra.length, 28);
  const corpo = Buffer.concat([local, nome, extra, dado]);
  const cen = Buffer.alloc(46);
  cen.writeUInt32LE(0x02014b50, 0);
  cen.writeUInt16LE(0x0800, 8);
  cen.writeUInt32LE(dado.length, 20);
  cen.writeUInt32LE(dado.length, 24);
  cen.writeUInt16LE(nome.length, 28);
  cen.writeUInt16LE(extra.length, 30);
  cen.writeUInt16LE(comentario.length, 32);
  const cd = Buffer.concat([cen, nome, extra, comentario]);
  const fim = Buffer.alloc(22);
  fim.writeUInt32LE(0x06054b50, 0);
  fim.writeUInt16LE(1, 10);
  fim.writeUInt32LE(cd.length, 12);
  fim.writeUInt32LE(corpo.length, 16);
  const out = readZip(Buffer.concat([corpo, cd, fim]));
  assert.deepEqual(out.map((e) => [e.name, e.data.toString()]), [["memoria.json", '{"blocks":[]}']]);
  // e o que o zlib comprime, o app descomprime
  assert.equal(zlib.inflateRawSync(zlib.deflateRawSync(dado)).toString(), '{"blocks":[]}');
});
