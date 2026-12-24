// O ZIP da exportação e do Importar (memoria/rootfs/app/lib/zip.js, igual nos apps em Node): o que ele escreve volta
// igual, e um .zip de fora que o app não lê dá uma mensagem que a pessoa entende.
import { test, describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { makeZip, readZip, crc32, openZip, zipStream } from "../memoria/rootfs/app/lib/zip.js";
import { local, tmpDir } from "./_helpers.mjs";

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
  // 50 MB de zeros cabem em ~50 KB comprimidos; o cabeçalho diz 100 KB (passa do limite do total declarado)
  const bomba = makeZip([{ name: "memoria.json", data: Buffer.alloc(50 * 1024 * 1024) }]);
  assert.ok(bomba.length < 100 * 1024);
  const p = central(bomba);
  bomba.writeUInt32LE(100 * 1024, p + 24);
  assert.throws(() => readZip(bomba), /^Error: O arquivo passa de 200 MB, o máximo para importar\.$/);
  // 1.119.0: o que diz abrir menor que comprimido nem é aberto
  bomba.writeUInt32LE(100, p + 24);
  assert.throws(() => readZip(bomba), /^Error: O arquivo está danificado\. Exporte de novo e tente outra vez\.$/);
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

// ---------- 1.119.0: o zip.js mais novo da família (o que o ResolvIA usa para os anexos), com os testes dele

/** Deterministic bytes that do not compress. */
function noise(n, seed = 12345) {
  const b = Buffer.alloc(n);
  let x = seed;
  for (let i = 0; i < n; i++) {
    x = (x * 1103515245 + 12345) >>> 0;
    b[i] = x >>> 24;
  }
  return b;
}

/** Offsets of the structures of a zip made here. */
function layout(zip) {
  const eocd = zip.length - 22;
  assert.equal(zip.readUInt32LE(eocd), 0x06054b50);
  return { eocd, count: zip.readUInt16LE(eocd + 10), cdSize: zip.readUInt32LE(eocd + 12), cdAt: zip.readUInt32LE(eocd + 16) };
}

describe("readZip: broken files", () => {
  it("1.119.0: a file cut in the middle, or that says a size it does not have, is damaged (never half of it)", () => {
    const zip = makeZip([{ name: "a.bin", data: noise(400) }, { name: "b.txt", data: "b".repeat(300) }]);
    const { cdAt, eocd } = layout(zip);
    // the index points past the end of the file
    const fora = Buffer.from(zip);
    fora.writeUInt32LE(zip.length + 10, eocd + 16);
    assert.throws(() => readZip(fora), /danificado/);
    // the beginning of a file is past the end
    const longe = Buffer.from(zip);
    longe.writeUInt32LE(zip.length - 5, cdAt + 42);
    assert.throws(() => readZip(longe), /danificado/);
    // stored: more bytes than there are; packed: many times the size it opens to
    const maior = Buffer.from(zip);
    maior.writeUInt32LE(1_000_000, cdAt + 20);
    maior.writeUInt32LE(1_000_000, cdAt + 24);
    assert.throws(() => readZip(maior), /danificado/);
    const inchado = Buffer.from(zip);
    inchado.writeUInt32LE(5000, cdAt + 46 + 5 + 20);
    assert.throws(() => readZip(inchado), /danificado/);
  });
});

// 1.119.0: o .zip com os anexos sai e entra aos poucos: um arquivo de cada vez na memória (um Raspberry Pi)
describe("1.119.0: zipStream and openZip (a .zip of hundreds of MB, one file at a time)", () => {
  const inteiro = async (z) => {
    const partes = [];
    await z.write((b) => void partes.push(Buffer.from(b)));
    return Buffer.concat(partes);
  };
  const quando = local(2026, 11, 2, 13, 45, 31);
  const textos = [{ name: "memoria.json", data: JSON.stringify({ a: "ção".repeat(50) }) }, { name: "bin.dat", data: noise(3000) }, { name: "vazio.txt", data: "" }];

  it("writes the same bytes as makeZip, and knows the size before writing", async () => {
    const z = zipStream(textos, quando);
    const buf = await inteiro(z);
    assert.ok(buf.equals(makeZip(textos, quando)));
    assert.equal(z.size, buf.length);
    assert.ok((await inteiro(zipStream([], quando))).equals(makeZip([], quando)));
  });

  it("a file of the disk goes as it is, read when its turn comes, and the slow side is waited for", async () => {
    const dir = tmpDir("memoria-zip-");
    const foto = noise(200_000);
    fs.writeFileSync(path.join(dir, "a.jpg"), foto);
    const z = zipStream([textos[0], { name: "fotos/a.jpg", path: path.join(dir, "a.jpg"), size: foto.length }, { name: "fim.txt", data: "fim" }], quando);
    let aberto = 0;
    let juntos = 0;
    const partes = [];
    await z.write(async (b) => {
      juntos = Math.max(juntos, ++aberto);
      await new Promise((r) => setTimeout(r, 1));
      partes.push(Buffer.from(b));
      aberto--;
    });
    const buf = Buffer.concat(partes);
    assert.equal(juntos, 1, "one piece at a time");
    assert.equal(buf.length, z.size);
    const out = readZip(buf);
    assert.deepEqual(out.map((f) => f.name), ["memoria.json", "fotos/a.jpg", "fim.txt"]);
    assert.ok(out[1].data.equals(foto));
  });

  it("a file that changed or left meanwhile stops it (the size was already said), and so does the other side", async () => {
    const dir = tmpDir("memoria-zip-");
    const f = path.join(dir, "a.jpg");
    fs.writeFileSync(f, noise(100));
    const z = zipStream([{ name: "a.jpg", path: f, size: 100 }]);
    fs.writeFileSync(f, noise(90));
    await assert.rejects(inteiro(z), /mudou enquanto/);
    fs.rmSync(f);
    await assert.rejects(inteiro(z), { code: "ENOENT" });
    await assert.rejects(zipStream(textos).write(() => { throw new Error("a tela fechou"); }), /a tela fechou/);
  });

  it("more than a .zip holds (4 GB) is refused before anything is written", () => {
    const gb = (n) => ({ name: `${n}.pdf`, path: "nada", size: 1024 ** 3 });
    assert.throws(() => zipStream([1, 2, 3, 4].map(gb)), /passam de 4 GB/);
  });

  it("openZip: the index of a file of the disk; each file is read only when asked, and its beginning without opening it all", () => {
    const dir = tmpDir("memoria-zip-");
    const f = path.join(dir, "x.zip");
    const texto = "linha de texto\n".repeat(5000);
    fs.writeFileSync(f, makeZip([{ name: "pasta/", data: "" }, { name: "a.txt", data: texto }, { name: "b.bin", data: noise(3000) }, { name: "c.txt", data: "" }]));
    const es = openZip(f);
    assert.deepEqual(es.map((e) => [e.name, e.size]), [["a.txt", texto.length], ["b.bin", 3000], ["c.txt", 0]]);
    assert.equal(es[0].data().toString(), texto);
    assert.equal(es[0].comeco(20).toString(), texto.slice(0, 20));
    assert.ok(es[1].comeco(16).equals(noise(3000).subarray(0, 16)));
    assert.deepEqual([es[2].comeco(16).length, es[2].data().length], [0, 0]);
    // in the memory too, with the same answers
    assert.equal(openZip(makeZip([{ name: "a.txt", data: texto }]))[0].comeco(5).toString(), "linha");
  });

  it("openZip: the beginning of a broken or unknown file is empty, without an error (the others still come)", () => {
    const zip = makeZip([{ name: "a.txt", data: "abc".repeat(1000) }, { name: "b", data: "b" }]);
    zip.fill(0xff, 35, 43);
    const { cdAt } = layout(zip);
    zip.writeUInt16LE(12, cdAt + 46 + 5 + 10);
    assert.deepEqual(openZip(zip).map((e) => e.comeco(8).length), [0, 0]);
    assert.throws(() => openZip(zip)[1].data(), /compactado de um jeito/);
  });
});
