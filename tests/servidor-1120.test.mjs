// 1.120.0, no servidor de verdade, com o Home Assistant de mentira (dev/fake-ha.mjs: a Ana administra e o Beto não):
//  - só quem administra o Home Assistant importa, restaura e apaga tudo (lib/administra.js; o dono, da revisão da primeira
//    versão: "sim para todos"). A tela esconde os botões dos outros, e quem decide é o servidor. Antes, uma criança ou uma
//    visita com usuário no Home Assistant tocava em Apagar tudo, e as folhas da casa sumiam;
//  - o Relatório e o PDF dizem quando os dados não abriram. Antes, saíam como os de uma casa sem nada.
// Uma casa inventada.
import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import net from "node:net";
import path from "node:path";
import { casa } from "./fixtures/casa.mjs";
import { ROOT, tmpDir } from "./_helpers.mjs";
import { NAO_SEI } from "../memoria/rootfs/app/lib/administra.js";
import { NAO_ABRIU } from "../memoria/rootfs/app/lib/dados-aviso.js";

const RESTAURA = "Só quem administra o Home Assistant restaura uma cópia.";
const APAGA = "Só quem administra o Home Assistant apaga tudo.";
const IMPORTA = "Só quem administra o Home Assistant importa dados.";
const abertos = [];

const porta = () =>
  new Promise((ok) => {
    const s = net.createServer();
    s.listen(0, "127.0.0.1", () => {
      const { port } = s.address();
      s.close(() => ok(port));
    });
  });

/** Um programa do Node, pronto quando escreve `pronto`. */
function abrir(arquivo, env, pronto) {
  const limpo = { ...process.env };
  for (const k of ["SUPERVISOR_TOKEN", "NODE_TEST_CONTEXT", "NODE_OPTIONS"]) delete limpo[k];
  const p = spawn(process.execPath, [path.join(ROOT, arquivo)], { cwd: ROOT, env: { ...limpo, ...env }, stdio: ["ignore", "pipe", "pipe"] });
  abertos.push(p);
  return new Promise((ok, falhou) => {
    let saida = "";
    const fim = setTimeout(() => falhou(new Error(`${arquivo} não abriu:\n${saida}`)), 15000);
    const ler = (d) => {
      saida += d;
      if (!pronto.test(saida)) return;
      clearTimeout(fim);
      ok(p);
    };
    p.stdout.on("data", ler);
    p.stderr.on("data", ler);
  });
}

/** O app aberto com este arquivo dos dados: a pasta, o endereço e as telas (cada uma, com o usuário dela). */
async function ligar(dados, fakeEnv = {}) {
  const dir = tmpDir("memoria-1120-");
  fs.mkdirSync(path.join(dir, "media"));
  fs.writeFileSync(path.join(dir, "memoria.json"), dados);
  const [ha, port] = [await porta(), await porta()];
  const ligarHa = () => abrir("dev/fake-ha.mjs", { FAKE_HA_PORT: String(ha), FAKE_HA_TOKEN: "dev", FAKE_MEDIA_DIR: path.join(dir, "media"), ...fakeEnv }, /fake Home Assistant on/);
  let casaHa = await ligarHa();
  await abrir(
    "memoria/rootfs/app/server.js",
    {
      MEMORIA_DEV: "1",
      PORT: String(port),
      HA_WS_URL: `ws://127.0.0.1:${ha}/api/websocket`,
      HA_REST_URL: `http://127.0.0.1:${ha}/api`,
      HA_TOKEN: "dev",
      DATA_DIR: dir,
      SHARE_DIR: path.join(dir, "share", "memoria"),
      MEDIA_DIR: path.join(dir, "media"),
    },
    /ouvindo na porta/,
  );
  const s = { dir, port, url: `http://127.0.0.1:${port}`, telas: [] };
  /** O Home Assistant cai (e o app já sabe) e volta (e o app já o achou). */
  s.haCai = async () => {
    casaHa.kill("SIGKILL");
    await s.avisado(false);
  };
  s.haVolta = async () => {
    casaHa = await ligarHa();
    await s.avisado(true);
  };
  /** Uma tela ouve que o Home Assistant está fora (up: false) ou voltou. */
  s.avisado = (up) =>
    new Promise((ok) => {
      const ws = s.telas[0];
      const ler = (m) => {
        const msg = JSON.parse(m.data);
        if (msg.type !== "ha" || msg.up !== up) return;
        ws.removeEventListener("message", ler);
        ok();
      };
      ws.addEventListener("message", ler);
    });
  s.tela = async (usuario = "") => {
    const ws = new WebSocket(`ws://127.0.0.1:${port}/ws`, usuario ? { headers: { "x-remote-user-id": usuario } } : undefined);
    await new Promise((ok, falhou) => ((ws.onopen = ok), (ws.onerror = falhou)));
    s.telas.push(ws);
    const espera = new Map();
    ws.onmessage = (m) => {
      const msg = JSON.parse(m.data);
      const p = espera.get(msg.id);
      if (msg.type !== "result" || !p) return;
      if (msg.success) p.ok(msg.result);
      else p.falhou(Object.assign(new Error(msg.error.message), { code: msg.error.code }));
    };
    let n = 0;
    return (tipo, resto = {}) =>
      new Promise((ok, falhou) => {
        espera.set(++n, { ok, falhou });
        ws.send(JSON.stringify({ id: n, type: `memoria/${tipo}`, ...resto }));
      });
  };
  return s;
}

/** A casa inventada com um backup e uma versão anterior, e o que os testes comparam. */
async function comCopias(fakeEnv) {
  const s = await ligar(JSON.stringify(casa(Date.now())), fakeEnv);
  s.semNome = await s.tela(); // o modo de desenvolvimento, sem ninguém identificado
  s.backup = await s.semNome("backups/create");
  await s.semNome("backups/restore", { name: s.backup.name }); // e fica uma versão de antes
  s.versao = (await s.semNome("versions/list"))[0];
  s.json = await (await fetch(`${s.url}/api/export/json`)).text();
  s.importar = async (usuario, corpo = s.json) => {
    const res = await fetch(`${s.url}/api/import`, { method: "POST", body: corpo, headers: { "x-file-name": "memoria.json", ...(usuario ? { "x-remote-user-id": usuario } : {}) } });
    return { status: res.status, ...(await res.json()) };
  };
  /** O que não pode mudar: os blocos, as folhas, as versões e os backups. */
  s.retrato = async () => {
    const { data } = await s.semNome("bootstrap");
    return {
      blocos: data.blocks.map((b) => [b.id, b.name]),
      folhas: data.pages.map((p) => [p.id, p.text, p.updated]),
      versoes: (await s.semNome("versions/list")).map((v) => v.name),
      backups: (await s.semNome("backups/list")).backups.map((b) => b.name),
    };
  };
  return s;
}

/** Um arquivo grande mandado aos pedaços: a resposta do servidor, ou "caiu" (a conexão fechada no meio). */
const mandar = (s, mb, headers) =>
  new Promise((ok) => {
    const req = http.request({ host: "127.0.0.1", port: s.port, path: "/api/import", method: "POST", headers: { "content-length": mb * 1024 * 1024, ...headers } }, (res) => {
      let texto = "";
      res.on("data", (c) => (texto += c));
      res.on("end", () => ok(`${res.statusCode} ${texto}`));
    });
    req.on("error", () => ok("caiu"));
    let n = 0;
    const parte = Buffer.alloc(1024 * 1024, 32);
    const vai = () => {
      while (n < mb) {
        n++;
        if (!req.write(parte)) return req.once("drain", vai);
      }
      req.end();
    };
    vai();
  });

const fechar = async (s) => {
  for (const ws of (s && s.telas) || []) ws.close();
};
after(() => Promise.all(abertos.map((p) => new Promise((ok) => (p.exitCode != null ? ok() : (p.once("exit", ok), p.kill("SIGKILL")))))));

describe("só quem administra o Home Assistant importa, restaura e apaga tudo", () => {
  let s;
  before(async () => {
    s = await comCopias();
  });
  after(() => fechar(s));

  it("o Beto não importa, não restaura e não apaga: a frase diz por quê, e nada muda na casa", async () => {
    const beto = await s.tela("u-beto");
    const antes = await s.retrato();
    assert.ok(antes.blocos.length && antes.folhas.length && antes.versoes.length && antes.backups.length, JSON.stringify(antes));
    await assert.rejects(beto("versions/restore", { name: s.versao.name }), { code: "unauthorized", message: RESTAURA });
    await assert.rejects(beto("backups/restore", { name: s.backup.name }), { code: "unauthorized", message: RESTAURA });
    await assert.rejects(beto("data/erase"), { code: "unauthorized", message: APAGA });
    assert.deepEqual(await s.importar("u-beto"), { status: 403, error: IMPORTA, code: "unauthorized" });
    // também com um arquivo grande: a resposta chega (a conexão não cai no meio)
    assert.equal(await mandar(s, 6, { "x-file-name": "grande.zip", "x-remote-user-id": "u-beto" }), `403 ${JSON.stringify({ error: IMPORTA, code: "unauthorized" })}`);
    assert.deepEqual(await s.retrato(), antes);
  });

  it("quem o Home Assistant não conhece também não", async () => {
    const quem = await s.tela("u-que-saiu");
    await assert.rejects(quem("data/erase"), { code: "unauthorized", message: APAGA });
    assert.equal((await s.importar("u-que-saiu")).status, 403);
  });

  it("o Beto exporta, cria um backup e vê o que há, como todos", async () => {
    const beto = await s.tela("u-beto");
    const novo = await beto("backups/create");
    assert.ok(fs.existsSync(path.join(s.dir, "share", "memoria", novo.name)));
    for (const f of ["json", "csv", "zip"]) assert.equal((await fetch(`${s.url}/api/export/${f}`, { headers: { "x-remote-user-id": "u-beto" } })).status, 200, f);
    assert.ok((await beto("versions/list")).length);
    assert.ok((await beto("block/delete", { block_id: "ideias00001" })) !== undefined, "e apaga um bloco, como sempre");
  });

  it("a Ana restaura a versão e o backup, importa e apaga tudo", async () => {
    const ana = await s.tela("u-ana");
    const tem = async () => (await ana("bootstrap")).data.blocks.some((b) => b.id === "ideias00001");
    assert.equal(await tem(), false, "o Beto apagou");
    await ana("versions/restore", { name: s.versao.name });
    assert.equal(await tem(), true);
    await ana("block/delete", { block_id: "ideias00001" });
    assert.equal((await s.importar("u-ana")).status, 200);
    assert.equal(await tem(), true);
    await ana("block/delete", { block_id: "ideias00001" });
    await ana("backups/restore", { name: s.backup.name });
    assert.equal(await tem(), true);
    assert.deepEqual(await ana("data/erase"), { blocks: 0, pages: 0 });
  });
});

describe("só quem administra, sem a resposta do Home Assistant", () => {
  let s;
  before(async () => {
    s = await comCopias({ FAKE_HA_FAIL: "config/auth/list" });
  });
  after(() => fechar(s));

  it("na dúvida, ninguém importa, restaura nem apaga: a frase pede para tentar de novo, e nada muda", async () => {
    const ana = await s.tela("u-ana");
    const antes = await s.retrato();
    for (const [tipo, dados] of [["versions/restore", { name: s.versao.name }], ["backups/restore", { name: s.backup.name }], ["data/erase", {}]])
      await assert.rejects(ana(tipo, dados), { code: "unavailable", message: NAO_SEI }, tipo);
    assert.deepEqual(await s.importar("u-ana"), { status: 503, error: NAO_SEI, code: "unavailable" });
    assert.deepEqual(await s.retrato(), antes);
  });
});

describe("com o Home Assistant fora, nada fica esperando para gravar quando ele voltar (1.121.0)", () => {
  let s;
  before(async () => {
    s = await comCopias();
  });
  after(() => fechar(s));
  /** A resposta, ou "esperou" quando ela não vem antes da volta do Home Assistant. */
  const jaResponde = (p) => Promise.race([p.then((v) => ({ ok: v }), (e) => ({ code: e.code, message: e.message })), new Promise((ok) => setTimeout(() => ok("esperou"), 3000))]);

  it("dois toques no Restaurar, no Apagar tudo e no Importar dizem na hora que não deu; ele volta, e nada acontece sozinho", async () => {
    const ana = await s.tela("u-ana");
    const antes = await s.retrato();
    await s.haCai();
    const nao = { code: "unavailable", message: NAO_SEI };
    const pedidos = [0, 1].flatMap(() => [ana("versions/restore", { name: s.versao.name }), ana("backups/restore", { name: s.backup.name }), ana("data/erase")]);
    const imports = [0, 1].map(() => s.importar("u-ana"));
    const r = await Promise.all([...pedidos.map(jaResponde), ...imports.map(jaResponde)]);
    await s.haVolta();
    assert.deepEqual(r, [...pedidos.map(() => nao), ...imports.map(() => ({ ok: { status: 503, error: NAO_SEI, code: "unavailable" } }))]);
    assert.deepEqual(await s.retrato(), antes);
  });

  it("o que se escreve não depende dele: salva na hora, uma vez só", async () => {
    const ana = await s.tela("u-ana");
    const antes = await s.retrato();
    await s.haCai();
    const bloco = await jaResponde(ana("block/save", { block: { name: "Feira" } }));
    const cat = await jaResponde(ana("category/save", { category: { name: "Compras" } }));
    const folha = await jaResponde(ana("page/save", { page: { id: "pgsemha00001", block: bloco.ok.id, text: "Pão" } }));
    assert.deepEqual([bloco.ok.name, cat.ok.name, folha.ok.text], ["Feira", "Compras", "Pão"]);
    await s.haVolta();
    const depois = await s.retrato();
    assert.deepEqual(depois.blocos.filter(([, nome]) => nome === "Feira").length, 1);
    assert.deepEqual([depois.blocos.length, depois.folhas.length], [antes.blocos.length + 1, antes.folhas.length + 1]);
  });
});

describe("o Relatório e os dados que não abriram", () => {
  let s;
  before(async () => {
    s = await ligar('{"cortado": [1, 2');
  });
  after(() => fechar(s));

  it("a página, a parte da tela e o PDF dizem que os dados não abriram; importado um arquivo, o relatório volta", async () => {
    for (const caminho of ["relatorio", "relatorio?parte=1&tema=claro", "relatorio.pdf"]) {
      const res = await fetch(`${s.url}/${caminho}`);
      assert.deepEqual([res.status, res.headers.get("content-type"), await res.text()], [502, "text/plain; charset=utf-8", NAO_ABRIU], caminho);
    }
    // também com uma folha escrita agora (ela não fica guardada): não é o relatório da casa
    const ana = await s.tela("u-ana");
    const b = await ana("block/save", { block: { name: "Feira" } });
    await ana("page/save", { page: { block: b.id, text: "Pão e leite" } });
    assert.equal((await fetch(`${s.url}/relatorio.pdf`)).status, 502);
    const res = await fetch(`${s.url}/api/import`, { method: "POST", body: JSON.stringify(casa(Date.now())), headers: { "x-file-name": "memoria.json", "x-remote-user-id": "u-ana" } });
    assert.equal(res.status, 200);
    assert.equal((await fetch(`${s.url}/relatorio.pdf`)).headers.get("content-type"), "application/pdf");
    assert.match(await (await fetch(`${s.url}/relatorio`)).text(), /Mercado/);
  });
});
