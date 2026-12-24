// Ler com IA e a Conversa (memoria/rootfs/app/lib/ai.js) pelo que vai ao Home Assistant: a instrução de uma mensagem
// colada ou de fotos, as fotos na pasta media só enquanto a IA lê, o texto que volta limpo e o que a tela ouve quando
// falta algo. Um Home Assistant de mentira, duas IAs (uma lê fotos). Uma casa inventada (Ana e Beto).
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { AI, cleanText, SO_MATERIAL } from "../memoria/rootfs/app/lib/ai.js";
import { tmpDir, fakeLog } from "./_helpers.mjs";

const STATES = [
  { entity_id: "light.sala", state: "on", attributes: {} },
  { entity_id: "ai_task.zeta", state: "unknown", attributes: { friendly_name: "Zeta", supported_features: 1 } },
  { entity_id: "ai_task.alfa", state: "unknown", attributes: { friendly_name: "Alfa", supported_features: 1 } },
  { entity_id: "ai_task.sem_nome", state: "unknown", attributes: { supported_features: "3" } },
  { entity_id: "ai_task.so_anexos", state: "unknown", attributes: { friendly_name: "Só anexos", supported_features: 2 } },
  { entity_id: "ai_task.velha", state: "unknown", attributes: { friendly_name: "Velha" } },
];

/** Um Home Assistant que guarda o que recebeu e responde `resposta` à tarefa de IA; vê os arquivos na hora. */
function casaHA(resposta, { ready = true, mediaDir } = {}) {
  const ha = {
    ready,
    pedidos: [],
    send: async (m) => {
      ha.pedidos.push(m);
      if (m.type === "get_states") return STATES;
      if (m.type === "ai_task/preferences/get") return {};
      if (m.type === "call_service") {
        ha.naHora = (m.service_data.attachments || []).map((a) => {
          const nome = a.media_content_id.split("/").pop();
          return fs.existsSync(path.join(mediaDir, "memoria", "ia-temp", nome));
        });
        return typeof resposta === "function" ? resposta(m) : resposta;
      }
      return null;
    },
  };
  return ha;
}
const nova = (ha, mediaDir, o = {}) => new AI({ ha, log: fakeLog(), mediaDir, ...o });
/** O que sobra na pasta das fotos da IA (o app apaga sem esperar: até 3 s para sair). */
async function esvaziada(media) {
  const dir = path.join(media, "memoria", "ia-temp");
  for (let i = 0; i < 60 && fs.readdirSync(dir).length; i++) await new Promise((r) => setTimeout(r, 50));
  return fs.readdirSync(dir);
}

describe("as IAs do Home Assistant: as que leem fotos primeiro, depois pelo nome", () => {
  it("sem nome, o id; sem os recursos, fora; a escolhida no app vazia é a padrão", async () => {
    const media = tmpDir();
    const ai = nova(casaHA(null, { mediaDir: media }), media);
    const ents = await ai.entities();
    assert.deepEqual(ents.map((e) => [e.id, e.name, e.images]), [
      ["ai_task.sem_nome", "ai_task.sem_nome", true],
      ["ai_task.alfa", "Alfa", false],
      ["ai_task.zeta", "Zeta", false],
    ]);
    // sem selected nem selectedPhotos: o padrão do Home Assistant (nenhum preferido: o primeiro que pode)
    assert.equal(ai.selected(), "");
    assert.equal(ai.selectedPhotos(), "");
    assert.equal((await ai.resolve(false)).id, "ai_task.sem_nome");
  });

  it("a escolhida que sumiu, a indisponível e a que não lê fotos", async () => {
    const media = tmpDir();
    const ha = casaHA(null, { mediaDir: media });
    const lista = [
      { id: "ai_task.alfa", name: "Alfa", images: false, available: true },
      { id: "ai_task.zeta", name: "Zeta", images: true, available: false },
    ];
    await assert.rejects(nova(ha, media, { selected: () => "ai_task.outra" }).resolve(false, lista), { code: "gone", message: /não está mais no Home Assistant/ });
    await assert.rejects(nova(ha, media, { selected: () => "ai_task.zeta" }).resolve(false, lista), { code: "unavailable", message: "Zeta está indisponível no Home Assistant." });
    await assert.rejects(nova(ha, media, { selected: () => "ai_task.alfa" }).resolve(true, lista), { code: "no_vision", message: /^Alfa não lê fotos/ });
  });
});

describe("Ler com IA: uma mensagem colada", () => {
  it("vai a instrução de transformar a mensagem, com a guarda na frente, e volta o texto limpo", async () => {
    const media = tmpDir();
    const ha = casaHA({ response: { data: { text: "Feira\r\n\r\n\r\n\r\n- banana\n- maçã  " } } }, { mediaDir: media });
    const ai = nova(ha, media, { selected: () => "ai_task.alfa" });
    const out = await ai.extract({ text: "  [10:02] Ana: compra banana e maçã na feira  " });
    assert.deepEqual(out, { text: "Feira\n\n- banana\n- maçã", provider: "Alfa", entity: "ai_task.alfa" });
    const call = ha.pedidos.find((m) => m.type === "call_service");
    assert.equal(call.service_data.entity_id, "ai_task.alfa");
    assert.equal(call.service_data.task_name, "MemorIA: Ler mensagem colada"); // 1.110.9: o nome do Uso da IA
    assert.ok(call.service_data.instructions.startsWith(SO_MATERIAL));
    assert.match(call.service_data.instructions, /Transforme a mensagem abaixo/);
    assert.match(call.service_data.instructions, /Mensagem:\n"""\n\[10:02\] Ana: compra banana e maçã na feira\n"""/);
    assert.equal(call.service_data.attachments, undefined);
    assert.equal(call.service_data.structure.text.required, true);
  });

  it("nada para ler: nada vai à IA; sem conexão, a tela ouve isso", async () => {
    const media = tmpDir();
    const ha = casaHA(null, { mediaDir: media });
    assert.deepEqual(await nova(ha, media).extract({ text: "   ", images: "não é lista" }), { text: "", provider: null });
    assert.deepEqual(await nova(ha, media).extract({ text: 42 }), { text: "", provider: null });
    assert.equal(ha.pedidos.length, 0);
    await assert.rejects(nova(casaHA(null, { ready: false, mediaDir: media }), media).extract({ text: "oi" }), { code: "no_ai", message: "Sem conexão com o Home Assistant." });
  });

  it("1.119.0: uma mensagem maior que a IA lê de uma vez não vai (antes, ia só o começo, e o fim sumia da folha)", async () => {
    const media = tmpDir();
    const ha = casaHA({ response: { data: { text: "Resumo" } } }, { mediaDir: media });
    const linhas = (n) => Array.from({ length: n }, (_, i) => `linha ${i}`).join("\n");
    const comprida = linhas(3000); // umas 32 mil letras
    assert.ok(comprida.length > 30000);
    await assert.rejects(nova(ha, media).extract({ text: comprida }), { code: "grande", message: "Mensagem grande demais para a IA. Ela fica como veio." });
    assert.equal(ha.pedidos.length, 0);
    // a maior que cabe vai inteira, até a última linha
    const cabe = `${linhas(1900)}\nfim`.padEnd(20000, "!");
    assert.equal((await nova(ha, media).extract({ text: cabe })).text, "Resumo");
    assert.ok(ha.pedidos.find((m) => m.type === "call_service").service_data.instructions.includes(cabe));
  });

  it("a IA que não devolve nada: o texto vazio", async () => {
    const media = tmpDir();
    for (const resposta of [null, {}, { response: null }, { response: { data: 7 } }]) {
      const out = await nova(casaHA(resposta, { mediaDir: media }), media).extract({ text: "Beto: pão" });
      assert.equal(out.text, "");
    }
  });
});

describe("Ler com IA: fotos e PDF", () => {
  const png = Buffer.from("png de mentira").toString("base64");

  it("as fotos vão como anexos da pasta media, só enquanto a IA lê; uma foto ou várias páginas", async () => {
    const media = tmpDir();
    const ha = casaHA({ response: { data: { body: ["Página 1", "Página 2"] } } }, { mediaDir: media });
    const ai = nova(ha, media, { selected: () => "ai_task.alfa", selectedPhotos: () => "ai_task.sem_nome" });
    const out = await ai.extract({ text: "", images: [{ data: png, mime: "image/png" }, { data: png, mime: "application/pdf" }, { data: `data:image/jpeg;base64,${png}`, mime: "image/jpeg" }] });
    assert.deepEqual(out, { text: "Página 1\nPágina 2", provider: "ai_task.sem_nome", entity: "ai_task.sem_nome" });
    const call = ha.pedidos.find((m) => m.type === "call_service");
    assert.match(call.service_data.instructions, /Transcreva estas fotos de páginas de caderno/);
    assert.deepEqual(call.service_data.attachments.map((a) => [a.media_content_id.replace(/arq-[0-9a-f]{12}/, "arq-X"), a.media_content_type]), [
      ["media-source://media_source/local/memoria/ia-temp/arq-X.png", "image/png"],
      ["media-source://media_source/local/memoria/ia-temp/arq-X.pdf", "application/pdf"],
      ["media-source://media_source/local/memoria/ia-temp/arq-X.jpg", "image/jpeg"],
    ]);
    assert.deepEqual(ha.naHora, [true, true, true], "os arquivos estavam lá quando a IA leu");
    assert.deepEqual(await esvaziada(media), [], "e saíram depois");

    // uma foto só; no máximo 6
    const um = casaHA({ response: { data: { content: "Recado da Ana" } } }, { mediaDir: media });
    const fotos = Array.from({ length: 8 }, () => ({ data: png, mime: "image/jpeg" }));
    assert.equal((await nova(um, media).extract({ images: fotos.slice(0, 1) })).text, "Recado da Ana");
    assert.match(um.pedidos.find((m) => m.type === "call_service").service_data.instructions, /Transcreva esta foto de uma página/);
    const seis = casaHA({ response: { data: "ok" } }, { mediaDir: media });
    await nova(seis, media).extract({ images: fotos });
    assert.equal(seis.pedidos.find((m) => m.type === "call_service").service_data.attachments.length, 6);
  });

  it("revisão: um arquivo que não é foto nem PDF (ou sem o tipo) é recusado antes de ir à IA, como na Conversa", async () => {
    const media = tmpDir();
    const ha = casaHA({ response: { data: "x" } }, { mediaDir: media });
    for (const ruim of [{ data: png, mime: "text/plain" }, { data: png, mime: "image/heic" }, { data: png }, { data: "não é base64!", mime: "image/png" }]) {
      await assert.rejects(nova(ha, media).extract({ images: [{ data: png, mime: "image/png" }, ruim] }), { code: "invalid_format", message: /Use uma foto \(JPG ou PNG\) ou um PDF/ });
    }
    assert.equal(ha.pedidos.filter((m) => m.type === "call_service").length, 0, "nada foi à IA");
    const temp = path.join(media, "memoria", "ia-temp");
    assert.deepEqual(fs.existsSync(temp) ? fs.readdirSync(temp) : [], [], "nem para a pasta media");
  });

  it("a pasta media fora do alcance: nada vai, e a tela ouve por quê", async () => {
    const raiz = tmpDir();
    const arquivo = path.join(raiz, "media");
    fs.writeFileSync(arquivo, "um arquivo no lugar da pasta");
    const ha = casaHA({ response: { data: "x" } }, { mediaDir: arquivo });
    await assert.rejects(nova(ha, arquivo).extract({ images: [{ data: png, mime: "image/png" }] }), { code: "no_media", message: /pasta de mídia do Home Assistant/ });
    assert.equal(ha.pedidos.filter((m) => m.type === "call_service").length, 0);
  });

  it("a IA que falha: as fotos saem da pasta assim mesmo", async () => {
    const media = tmpDir();
    const ha = casaHA(() => {
      throw new Error("tempo esgotado");
    }, { mediaDir: media });
    await assert.rejects(nova(ha, media).extract({ images: [{ data: png, mime: "image/png" }] }), { code: "ha_error", message: "A IA não respondeu. Tente de novo." });
    assert.deepEqual(await esvaziada(media), []);
  });
});

describe("o texto que volta da IA", () => {
  it("de um objeto (também uma lista dentro dele) ou de um texto; o resto vira vazio; inteiro, por mais comprido", () => {
    assert.equal(cleanText({ text: "a" }), "a");
    assert.equal(cleanText({ body: "b" }), "b");
    assert.equal(cleanText({ content: "c" }), "c");
    assert.equal(cleanText({ outro: "d" }), "");
    assert.equal(cleanText({ text: ["Feira", "- pão"] }), "Feira\n- pão");
    assert.equal(cleanText({ content: ["x", "y"] }), "x\ny");
    assert.equal(cleanText(null), "");
    assert.equal(cleanText(12), "");
    assert.equal(cleanText("  um\r\ndois\n\n\n\ntrês  "), "um\ndois\n\ntrês");
    assert.equal(cleanText("x".repeat(60000)).length, 60000); // 1.119.0: não corta: o que passa de uma folha segue na outra
  });
});

describe("a Conversa: o que a tela ouve", () => {
  const ctx = { blocos: [{ id: "b1", nome: "Mercado", folhas: [] }] };
  const msgs = (texto) => ({ messages: [{ role: "user", text: texto }], context: ctx });

  it("sem uma mensagem da pessoa por último: Escreva alguma coisa", async () => {
    const media = tmpDir();
    const ai = nova(casaHA(null, { mediaDir: media }), media);
    await assert.rejects(ai.chat({ messages: [] }), { code: "invalid_format", message: "Escreva alguma coisa." });
    await assert.rejects(ai.chat({ messages: [{ role: "user", text: "oi" }, { role: "ia", text: "Olá, Ana" }] }), { code: "invalid_format" });
    await assert.rejects(ai.chat(null), { code: "invalid_format" });
  });

  it("sem conexão; a pasta media fora do alcance com um arquivo", async () => {
    const media = tmpDir();
    await assert.rejects(nova(casaHA(null, { ready: false, mediaDir: media }), media).chat(msgs("oi")), { code: "no_ai" });
    const arquivo = path.join(tmpDir(), "media");
    fs.writeFileSync(arquivo, "x");
    const ha = casaHA({ response: { data: { resposta: "ok" } } }, { mediaDir: arquivo });
    const foto = [{ data: Buffer.from("jpg").toString("base64"), mime: "image/jpeg", nome: "nota.jpg" }];
    await assert.rejects(nova(ha, arquivo).chat(msgs("o que diz?"), new Date(), foto), { code: "no_media" });
    assert.equal(ha.pedidos.filter((m) => m.type === "call_service").length, 0);
  });

  it("a IA que não responde nada: tente de novo; com a resposta em texto, ela volta", async () => {
    const media = tmpDir();
    for (const resposta of [null, { response: null }, { response: { data: { resposta: "", acoes: [] } } }, { response: { data: 5 } }]) {
      await assert.rejects(nova(casaHA(resposta, { mediaDir: media }), media).chat(msgs("oi")), { code: "formato", message: "A IA não respondeu. Tente de novo." });
    }
    const ok = await nova(casaHA({ response: { data: "Oi, Ana!" } }, { mediaDir: media }), media, { selected: () => "ai_task.zeta" }).chat(msgs("oi"));
    assert.deepEqual(ok, { reply: "Oi, Ana!", actions: [], provider: "Zeta", entity: "ai_task.zeta" });
  });

  it("com uma foto: vai como anexo, o nome dela fica na mensagem, e sai da pasta depois", async () => {
    const media = tmpDir();
    const ha = casaHA({ response: { data: { resposta: "É a lista do Beto." } } }, { mediaDir: media });
    const foto = [{ data: Buffer.from("jpg").toString("base64"), mime: "image/jpeg", nome: "lista.jpg" }];
    const out = await nova(ha, media, { selectedPhotos: () => "ai_task.sem_nome" }).chat(msgs("o que diz?"), new Date(), foto);
    assert.equal(out.reply, "É a lista do Beto.");
    assert.equal(out.entity, "ai_task.sem_nome");
    const call = ha.pedidos.find((m) => m.type === "call_service");
    assert.equal(call.service_data.task_name, "MemorIA: Conversa por chat");
    assert.equal(call.service_data.attachments.length, 1);
    assert.deepEqual(ha.naHora, [true]);
    assert.match(call.service_data.instructions, /lista\.jpg/);
    assert.deepEqual(await esvaziada(media), []);
  });
});
