// The tools of the CorrerIA (memoria/rootfs/app/lib/ferramentas.js): the list, each tool on an invented house (Ana and
// Beto, tests/fixtures/casa.mjs) and the errors that say what works. The clock is fixed (mock.timers).
import { test, mock, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { Store } from "../memoria/rootfs/app/lib/store.js";
import { callTool, listTools, ToolError, UnknownTool, FERRAMENTAS } from "../memoria/rootfs/app/lib/ferramentas.js";
import { appendText, appendLink, freeColor } from "../memoria/rootfs/app/lib/writing.js";
import { casa } from "./fixtures/casa.mjs";
import { tmpDir } from "./_helpers.mjs";

const log = { info() {}, warn() {}, error() {} };
const NOW = new Date(2026, 10, 8, 10, 30); // Sunday, 8 Nov 2026, 10:30 (local)

before(() => mock.timers.enable({ apis: ["Date"], now: NOW.getTime() }));
after(() => mock.timers.reset());

function house() {
  const dir = tmpDir("memoria-tools-");
  fs.writeFileSync(path.join(dir, "memoria.json"), JSON.stringify(casa(NOW.getTime())));
  return new Store(dir, log);
}
const run = (store, nome, argumentos = {}) => callTool(nome, argumentos, { store, now: NOW });
const read = (store, nome, argumentos) => JSON.parse(run(store, nome, argumentos).texto);
const bad = (store, nome, argumentos, re) => assert.throws(() => run(store, nome, argumentos), (err) => err instanceof ToolError && re.test(err.message));

test("1.44.0: ler_arquivo: the AI of the app reads the photo or the PDF of the conversation; nothing is written", async () => {
  const { lerArquivo } = await import("../memoria/rootfs/app/lib/ferramentas.js");
  const def = listTools().ferramentas.find((f) => f.nome === "ler_arquivo");
  assert.deepEqual([def.grava, def.apaga, def.anexo], [false, false, ["image/jpeg", "image/png", "image/webp", "application/pdf"]]);
  const arq = (tipo = "image/jpeg", b64 = "data:image/jpeg;base64,/9j/AAAA") => ({ tipo, nome: "pagina.jpg", b64 });
  let got = null;
  const ler = async (x) => {
    got = x;
    return { text: "Comprar tinta\nLigar para o pintor", provider: "IA de teste" };
  };
  assert.equal(await lerArquivo({ dica: "a página do caderno" }, arq(), ler), "O texto do arquivo (lido pela IA do MemorIA, IA de teste):\nComprar tinta\nLigar para o pintor\nNada foi escrito. Mostre à pessoa e guarde com memoria_nova_folha ou memoria_acrescentar no bloco que ela disser.");
  assert.deepEqual(got, { text: "a página do caderno", images: [{ data: "/9j/AAAA", mime: "image/jpeg" }] });
  assert.match(await lerArquivo(null, arq("application/pdf", "JVBERi0="), async () => ({ text: "  " })), /não achou texto/);
  // 1.119.0: mais texto do que cabe numa folha: a resposta diz que veio só uma parte
  const comprido = await lerArquivo({}, arq(), async () => ({ text: "a".repeat(50001) }));
  assert.match(comprido, /\na{50000}\nO arquivo tem mais texto: veio só o que cabe numa folha\. Diga isso à pessoa\.\nNada foi escrito/);
  assert.doesNotMatch(await lerArquivo({}, arq(), async () => ({ text: "a".repeat(50000) })), /mais texto/);
  const bad = (p, re) => assert.rejects(p, (err) => err instanceof ToolError && re.test(err.message));
  await bad(lerArquivo({}, null, ler), /Falta o arquivo/);
  await bad(lerArquivo({}, arq("image/heic"), ler), /lê foto \(JPG, PNG ou WebP\) ou PDF/);
  await bad(lerArquivo({}, arq(), null), /não está disponível/);
  await bad(lerArquivo({}, arq(), async () => { throw new Error("a IA está desligada no MemorIA."); }), /não conseguiu ler o arquivo: a IA está desligada.*sem inventar/);
  assert.throws(() => run(house(), "ler_arquivo"), (err) => err instanceof ToolError && /Falta o arquivo/.test(err.message));
  // 1.92.0: all the photos of the message go to the AI together
  const txt = await lerArquivo({}, arq(), ler, [arq(), arq("image/heic"), arq("application/pdf", "JVBERi0=")]);
  assert.deepEqual(got.images, [{ data: "/9j/AAAA", mime: "image/jpeg" }, { data: "JVBERi0=", mime: "application/pdf" }]);
  assert.match(txt, /^O texto dos 2 arquivos \(lido pela IA do MemorIA, IA de teste\):/);
  await bad(lerArquivo({}, null, ler, [arq("image/heic")]), /lê foto/);
});

test("the list follows the contract: 27 tools, reads first, JSON Schema, grava and apaga", () => {
  const { instrucoes, ferramentas } = listTools();
  assert.match(instrucoes, /memoria_resumo/);
  assert.equal(ferramentas.length, 27);
  assert.deepEqual(ferramentas.slice(0, 4).map((f) => f.nome), ["resumo", "buscar", "ler_bloco", "ler_folha"]);
  for (const f of ferramentas) {
    assert.match(f.nome, /^[a-z0-9_]{1,40}$/);
    assert.ok(f.titulo && f.titulo.length < 40, f.nome);
    assert.ok(f.descricao.length > 20, f.nome);
    assert.equal(f.entrada.type, "object");
    assert.equal(f.entrada.additionalProperties, false);
    for (const r of f.entrada.required) assert.ok(r in f.entrada.properties, `${f.nome}: ${r}`);
    assert.equal(typeof f.grava, "boolean");
    assert.equal(typeof f.apaga, "boolean");
    if (f.apaga) assert.equal(f.grava, true);
  }
  assert.deepEqual(ferramentas.filter((f) => f.apaga).map((f) => f.nome), ["apagar_folha", "apagar_bloco", "editar_categoria"]);
  assert.deepEqual(ferramentas.filter((f) => !f.grava).map((f) => f.nome), ["resumo", "buscar", "ler_bloco", "ler_folha", "ler_arquivo", "opcoes", "cardapio", "agora", "lembretes_hoje", "indicadores"]);
  assert.equal(FERRAMENTAS.length, 27);
  assert.throws(() => run(house(), "voar"), (err) => err instanceof UnknownTool && err.message === "Ferramenta desconhecida: voar.");
});

test("1.47.0: resumo with parados_ha_dias: only the blocks nobody writes in for that long", () => {
  const s = house();
  const day = 86400000;
  const [a, b] = s.data.blocks;
  // the first block: last sheet changed 40 days ago; the second: today
  for (const p of s.data.pages) {
    if (p.block === a.id) p.updated = p.created = NOW.getTime() - 40 * day;
    if (p.block === b.id) p.updated = NOW.getTime();
  }
  const r = read(s, "resumo", { parados_ha_dias: 30 });
  const ids = r.blocos.map((x) => x.id);
  assert.ok(ids.includes(a.id) && !ids.includes(b.id), JSON.stringify(ids));
  assert.equal(r.blocos.find((x) => x.id === a.id).parado_ha_dias, 40);
  assert.ok(read(s, "resumo", { parados_ha_dias: 41 }).blocos.every((x) => x.id !== a.id));
  assert.equal(read(s, "resumo").blocos[0].parado_ha_dias, undefined, "without the filter, the summary of always");
  bad(s, "resumo", { parados_ha_dias: 0 }, /vai de 1 a 3650/);
  bad(s, "resumo", { parados_ha_dias: "muito" }, /vai de 1 a 3650/);
});

test("resumo: categories, blocks with their last sheets and ids, and the block of the moment", () => {
  const r = read(house(), "resumo");
  assert.equal(r.hoje, "2026-11-08 10:30");
  // 10:30: the sheet of the Mercado with its own time (09:00) is on; next, Inglês at 19:30
  assert.deepEqual(r.agora, { periodo: "manhã", bloco: "Mercado", bloco_id: "mercado0001", desde: "09:00", folha_id: "pg000000002", proximo: "19:30 Inglês" });
  assert.deepEqual(r.categorias, [
    { id: "catcasa0001", nome: "Casa", blocos: 2 },
    { id: "catestudo01", nome: "Estudos", blocos: 1 },
  ]);
  assert.deepEqual(r.blocos.map((b) => b.nome), ["Mercado", "Reforma da cozinha", "Inglês", "Ideias soltas"]);
  const m = r.blocos[0];
  assert.equal(m.categoria, "Casa");
  assert.equal(m.abre, "abre de manhã (05:00)");
  assert.equal(m.folhas, 2);
  assert.deepEqual(m.ultimas[1], { n: 2, id: "pg000000002", titulo: "Churrasco do Beto", editada: "2026-11-07", horarios: "09:00" });
  assert.equal(r.blocos[3].categoria, undefined);
  assert.equal(r.blocos[3].ultimas[1].titulo, "(folha em branco)");
  assert.equal(r.total_folhas, 6);
  assert.equal(r.mostrando_folhas, 6);
});

test("buscar: accents don't matter; by block, category and period; the most recent first", () => {
  const s = house();
  let r = read(s, "buscar", { texto: "cafe" });
  assert.equal(r.encontradas, 1);
  assert.deepEqual(
    { ...r.folhas[0], trecho: undefined },
    { id: "pg000000001", bloco: "Mercado", bloco_id: "mercado0001", n: 1, titulo: "Lista da semana", trecho: undefined, editada: "2026-11-05 10:30" },
  );
  assert.match(r.folhas[0].trecho, /Café/);
  r = read(s, "buscar", { texto: "PÃO" });
  assert.deepEqual(r.folhas.map((f) => f.id), ["pg000000002", "pg000000001"]);
  assert.equal(r.folhas[0].horarios, "09:00");
  assert.equal(read(s, "buscar", { texto: "pão", bloco: "reforma" }).encontradas, 0);
  assert.deepEqual(read(s, "buscar", { categoria: "estudos" }).folhas.map((f) => f.id), ["pg000000004"]);
  // written or changed yesterday (the blank sheet doesn't count without a text to look for)
  assert.deepEqual(read(s, "buscar", { de: "ontem", ate: "2026-11-07" }).folhas.map((f) => f.id), ["pg000000002"]);
  // nothing: the latest sheets, with a limit
  r = read(s, "buscar", { limite: 2 });
  assert.equal(r.encontradas, 5);
  assert.equal(r.mostrando, 2);
  bad(s, "buscar", { limite: 0 }, /limite: de 1 a 200/);
  bad(s, "buscar", { categoria: "Saúde" }, /^Categoria não encontrada: Saúde\. As categorias: Casa \(catcasa0001\), Estudos \(catestudo01\)\./);
  bad(s, "buscar", { de: "31/02/2026" }, /de: data inválida/);
  bad(s, "buscar", { de: "2026-11-08", ate: "2026-11-01" }, /vem antes/);
});

test("ler_bloco and ler_folha: by id, by name, by number (-1 the last); errors list what there is", () => {
  const s = house();
  const b = read(s, "ler_bloco", { bloco: "merc" });
  assert.equal(b.id, "mercado0001");
  assert.equal(b.folhas_no_bloco, 2);
  assert.match(b.folhas[0].texto, /^Lista da semana\n\n- Arroz/);
  assert.equal(b.folhas[1].escrita, "2026-11-07 10:30");
  bad(s, "ler_bloco", { bloco: "Academia" }, /^Bloco não encontrado: Academia\. Os blocos: Mercado \(mercado0001\), Reforma da cozinha \(reforma0001\), Inglês \(ingles00001\), Ideias soltas \(ideias00001\)\.$/);
  bad(s, "ler_bloco", {}, /Falta o bloco/);
  let f = read(s, "ler_folha", { bloco: "Mercado", numero: -1 });
  assert.equal(f.id, "pg000000002");
  assert.equal(f.n, 2);
  assert.equal(f.de, 2);
  assert.deepEqual(f.horarios, ["09:00"]);
  f = read(s, "ler_folha", { folha: "pg000000004" });
  assert.equal(f.bloco, "Inglês");
  assert.equal(f.titulo, "Aula 12");
  bad(s, "ler_folha", { bloco: "Mercado", numero: 5 }, /O bloco Mercado tem 2 folhas: numero de 1 a 2/);
  bad(s, "ler_folha", { bloco: "Mercado" }, /Diga a folha/);
  bad(s, "ler_folha", {}, /Diga a folha/);
  bad(s, "ler_folha", { folha: "naoexiste01" }, /Folha não encontrada: naoexiste01/);
});

test("nova_folha and acrescentar: the same rules as the screen (title, \\n, end of the sheet)", () => {
  const s = house();
  const out = run(s, "nova_folha", { bloco: "Inglês", texto: "Aula 13\\nPresent perfect", horarios: ["7:30"] });
  assert.match(out.texto, /^Folha criada: folha 2 de Inglês \(“Aula 13”\)\. Abre sozinha às 07:30\. id: [a-f0-9]{12}$/);
  assert.equal(out.events.length, 1);
  assert.equal(out.events[0].kind, "page");
  const page = out.events[0].page;
  assert.equal(page.text, "Aula 13\nPresent perfect");
  assert.deepEqual(page.times, ["07:30"]);
  assert.equal(s.page(page.id).block, "ingles00001");
  bad(s, "nova_folha", { bloco: "Inglês", texto: "   " }, /Falta o texto/);
  bad(s, "nova_folha", { bloco: "Inglês", texto: "x", horarios: ["25:00"] }, /Horário inválido: 25:00/);
  const add = run(s, "acrescentar", { bloco: "Mercado", numero: 1, texto: "- Azeite" });
  assert.match(add.texto, /^Acrescentado na folha 1 de Mercado \(“Lista da semana”\)\. id: pg000000001$/);
  assert.match(s.page("pg000000001").text, /- Pão integral\n- Azeite$/);
  // a blank sheet gets the text without a line before it
  run(s, "acrescentar", { folha: "pg000000006", texto: "Ideia nova" });
  assert.equal(s.page("pg000000006").text, "Ideia nova");
  bad(s, "acrescentar", { folha: "pg000000001", texto: "x".repeat(50001) }, /grande demais/);
  s.flush();
});

test("editar_folha: the whole text, a piece (a whole line goes with its break), times and moving", () => {
  const s = house();
  let out = run(s, "editar_folha", { folha: "pg000000001", trocar: "- Café", por: "" });
  assert.match(out.texto, /^Alterada \(um trecho apagado\): folha 1 de Mercado/);
  assert.equal(s.page("pg000000001").text, "Lista da semana\n\n- Arroz e feijão\n- Frutas para a Ana\n- Pão integral");
  run(s, "editar_folha", { folha: "pg000000001", trocar: "Arroz e feijão", por: "Arroz, feijão e lentilha" });
  assert.match(s.page("pg000000001").text, /- Arroz, feijão e lentilha\n/);
  bad(s, "editar_folha", { folha: "pg000000001", trocar: "Chocolate" }, /Trecho não encontrado na folha: “Chocolate”/);
  bad(s, "editar_folha", { folha: "pg000000001", texto: "a", trocar: "b" }, /não os dois/);
  bad(s, "editar_folha", { folha: "pg000000001", texto: "  " }, /memoria_apagar_folha/);
  bad(s, "editar_folha", { folha: "pg000000001" }, /Diga o que muda/);
  out = run(s, "editar_folha", { folha: "pg000000003", texto: "Orçamentos\nMarceneiro: fechado.", horarios: ["08:00"] });
  assert.equal(s.page("pg000000003").text, "Orçamentos\nMarceneiro: fechado.");
  assert.deepEqual(s.page("pg000000003").times, ["08:00"]);
  out = run(s, "editar_folha", { folha: "pg000000005", mover_para: "Reforma da cozinha", horarios: [] });
  assert.match(out.texto, /^Alterada \(sem horários; movida de Ideias soltas\): folha 1 de Reforma da cozinha \(“Viagem de férias”\)/);
  assert.equal(s.page("pg000000005").block, "reforma0001");
  bad(s, "editar_folha", { folha: "pg000000005", mover_para: "Reforma da cozinha" }, /já está no bloco Reforma da cozinha/);
  s.flush();
});

test("adicionar_link: the link of Adicionar link at the end; only http and https", () => {
  const s = house();
  const out = run(s, "adicionar_link", { folha: "pg000000005", url: "praias-exemplo.com.br/janeiro", nome: "Praias de janeiro" });
  assert.match(out.texto, /^Link adicionado na folha 1 de Ideias soltas \(“Viagem de férias”\): Praias de janeiro \(https:\/\/praias-exemplo\.com\.br\/janeiro\)\./);
  assert.match(s.page("pg000000005").text, /serra em julho\?\n\[Praias de janeiro\]\(https:\/\/praias-exemplo\.com\.br\/janeiro\)$/);
  const f = read(s, "ler_folha", { folha: "pg000000005" });
  assert.deepEqual(f.links, [{ nome: "Praias de janeiro", url: "https://praias-exemplo.com.br/janeiro" }]);
  bad(s, "adicionar_link", { folha: "pg000000005", url: "javascript:alert(1)" }, /^Esse link não abre/);
  s.flush();
});

test("apagar_folha: the sheet goes and its text comes back in the answer", () => {
  const s = house();
  const out = run(s, "apagar_folha", { bloco: "Ideias soltas", numero: 1 });
  assert.match(out.texto, /^Folha apagada: folha 1 de Ideias soltas \(“Viagem de férias”\)\. O texto era:\nViagem de férias/);
  assert.deepEqual(out.events, [{ kind: "page_deleted", id: "pg000000005" }]);
  assert.equal(s.page("pg000000005"), undefined);
  bad(s, "apagar_folha", { folha: "pg000000005" }, /Folha não encontrada/);
  s.flush();
});

test("novo_bloco, editar_bloco and nova_categoria: free color, category by name, what works", () => {
  const s = house();
  let out = run(s, "novo_bloco", { nome: "Receitas", categoria: "casa", periodos: ["noite"], horarios: ["18:30"] });
  const b = out.events[0].block;
  // the first color no block uses (the screen does the same)
  assert.deepEqual({ name: b.name, color: b.color, paper: b.paper, category: b.category, periods: b.periods, times: b.times }, { name: "Receitas", color: "vermelho", paper: "pautado", category: "catcasa0001", periods: ["noite"], times: ["18:30"] });
  assert.match(out.texto, /^Bloco criado: Receitas · categoria Casa · vermelho · pautado · abre à noite \(18:00\) e às 18:30\. id: /);
  out = run(s, "novo_bloco", { nome: "mercado", cor: "lilás" });
  assert.match(out.texto, /Atenção: já havia um bloco com esse nome \(Mercado \(mercado0001\)\)/);
  assert.equal(out.events[0].block.color, "lilas");
  bad(s, "novo_bloco", { nome: "X", cor: "roxo" }, /^Cor inválida: roxo\. As cores: vermelho, coral/);
  bad(s, "novo_bloco", { nome: "X", categoria: "Lazer" }, /Categoria não encontrada: Lazer/);
  bad(s, "novo_bloco", { nome: "X", periodos: ["madrugada"] }, /Use manha, tarde ou noite/);
  bad(s, "novo_bloco", { nome: " " }, /Falta o nome/);
  out = run(s, "editar_bloco", { bloco: "Ideias soltas", categoria: "Estudos", papel: "liso" });
  assert.match(out.texto, /^Bloco alterado: Ideias soltas · categoria Estudos · lilas · liso · não abre sozinho\. Antes: Ideias soltas · sem categoria · lilas · pautado/);
  assert.equal(s.block("ideias00001").category, "catestudo01");
  run(s, "editar_bloco", { bloco: "ideias00001", categoria: "" });
  assert.equal("category" in s.block("ideias00001"), false);
  bad(s, "editar_bloco", { bloco: "ideias00001" }, /Diga o que muda/);
  out = run(s, "nova_categoria", { nome: "Saúde" });
  assert.match(out.texto, /^Categoria criada: Saúde · vermelho\. id: /);
  assert.equal(out.events[0].kind, "category");
  bad(s, "nova_categoria", { nome: "casa" }, /^Já existe a categoria Casa \(catcasa0001\)\.$/);
  s.flush();
});

test("the rules shared with the screen (lib/writing.js)", () => {
  assert.equal(appendText("Lista\n- arroz  \n\n", "- café"), "Lista\n- arroz\n- café");
  assert.equal(appendText("", "oi"), "oi");
  assert.equal(appendLink("Bolo", "https://receitas-exemplo.com.br/bolo", "Bolo da vó"), "Bolo\n[Bolo da vó](https://receitas-exemplo.com.br/bolo)");
  assert.equal(freeColor([{ color: "vermelho" }, { color: "coral" }], ["vermelho", "coral", "rosa"], "lilas"), "rosa");
  assert.equal(freeColor([{ color: "vermelho" }], ["vermelho"], "lilas"), "lilas");
});

// ------------------------------------------------------------------ Arquivar bloco e De quem é (1.9.0)

test("arquivados: out of resumo and buscar unless asked, read when named, no writes until desarquivado", () => {
  const s = house();
  let out = run(s, "editar_bloco", { bloco: "Ideias", arquivado: true });
  assert.match(out.texto, /^Bloco arquivado \(as folhas continuam lá\): Ideias soltas · sem categoria · lilas · pautado · arquivado em 2026-11-08\. Antes: Ideias soltas · sem categoria · lilas · pautado · não abre sozinho\. id: ideias00001$/);
  assert.equal(out.events[0].block.archived, NOW.getTime());
  assert.equal(s.data.pages.filter((p) => p.block === "ideias00001").length, 2, "nothing deleted");
  let r = read(s, "resumo");
  assert.deepEqual(r.blocos.map((b) => b.nome), ["Mercado", "Reforma da cozinha", "Inglês"]);
  assert.equal(r.blocos_arquivados, 1);
  assert.equal(r.total_folhas, 4);
  r = read(s, "resumo", { arquivados: true });
  assert.deepEqual(r.blocos.map((b) => [b.nome, b.arquivado]), [["Mercado", undefined], ["Reforma da cozinha", undefined], ["Inglês", undefined], ["Ideias soltas", "2026-11-08"]]);
  assert.equal(r.blocos_arquivados, undefined);
  // buscar: only when asked, or in the archived block asked
  assert.equal(read(s, "buscar", { texto: "praia" }).encontradas, 0);
  r = read(s, "buscar", { texto: "praia", arquivados: true });
  assert.equal(r.encontradas, 1);
  assert.equal(r.folhas[0].arquivado, true);
  assert.equal(read(s, "buscar", { texto: "praia", bloco: "Ideias soltas" }).encontradas, 1);
  // read: when named (the ones in use first, then the archived)
  r = read(s, "ler_bloco", { bloco: "ideias" });
  assert.equal(r.arquivado, "2026-11-08");
  assert.equal(r.abre, undefined);
  assert.equal(read(s, "ler_folha", { folha: "pg000000005" }).bloco_arquivado, true);
  // no writes in it
  bad(s, "nova_folha", { bloco: "Ideias soltas", texto: "x" }, /^O bloco Ideias soltas está arquivado\. Para mexer nas folhas dele, desarquive antes com memoria_editar_bloco \(arquivado: false\)\.$/);
  bad(s, "acrescentar", { folha: "pg000000005", texto: "x" }, /está arquivado/);
  bad(s, "editar_folha", { folha: "pg000000005", texto: "x" }, /está arquivado/);
  bad(s, "adicionar_link", { folha: "pg000000005", url: "https://site.com.br" }, /está arquivado/);
  bad(s, "apagar_folha", { folha: "pg000000005" }, /está arquivado/);
  bad(s, "editar_folha", { folha: "pg000000001", mover_para: "Ideias soltas" }, /está arquivado/);
  bad(s, "editar_bloco", { bloco: "Ideias soltas", arquivado: true }, /^O bloco Ideias soltas já está arquivado\.$/);
  bad(s, "editar_bloco", { bloco: "Ideias soltas", arquivado: "sim" }, /^arquivado: true \(arquivar\) ou false \(desarquivar\)\.$/);
  // a block not found lists the archived ones too
  bad(s, "ler_bloco", { bloco: "Academia" }, /Os blocos: Mercado \(mercado0001\), .* Arquivados: Ideias soltas \(ideias00001\)\.$/);
  // a new block with the same name: the one in use wins
  const novo = run(s, "novo_bloco", { nome: "Ideias soltas" }).events[0].block;
  assert.equal(read(s, "ler_bloco", { bloco: "Ideias soltas" }).id, novo.id);
  // back
  out = run(s, "editar_bloco", { bloco: "ideias00001", arquivado: false });
  assert.match(out.texto, /^Bloco desarquivado: Ideias soltas · sem categoria · lilas · pautado · não abre sozinho\./);
  assert.equal("archived" in s.block("ideias00001"), false);
  assert.match(run(s, "nova_folha", { bloco: "ideias00001", texto: "De volta" }).texto, /^Folha criada: folha 3 de Ideias soltas/);
  s.flush();
});

test("De quem é: de in novo_bloco and editar_bloco (a person of the house); resumo shows it and its agora is the person's", () => {
  const s = house();
  const people = [
    { id: "person.ana", name: "Ana" },
    { id: "person.beto", name: "Beto" },
  ];
  const call = (nome, argumentos, extra = {}) => callTool(nome, argumentos, { store: s, now: NOW, people, ...extra });
  let out = call("editar_bloco", { bloco: "Mercado", de: "ana" });
  assert.match(out.texto, /^Bloco alterado: Mercado · categoria Casa · de Ana · laranja · pautado · abre de manhã \(05:00\)\. Antes: Mercado · categoria Casa · laranja/);
  assert.equal(s.block("mercado0001").owner, "Ana");
  out = call("novo_bloco", { nome: "Treino", de: "person.beto", horarios: ["07:00"] });
  const treino = out.events[0].block;
  assert.equal(treino.owner, "Beto");
  assert.throws(() => call("editar_bloco", { bloco: "Mercado", de: "Carla" }), (err) => err instanceof ToolError && err.message === "Pessoa não encontrada: Carla. As pessoas da casa: Ana, Beto. Vazio ou Todos: de todos.");
  // 10:30: for Beto, his Treino (07:00); for Ana, the sheet of the Mercado at 09:00; for anyone, the same as Ana
  let r = JSON.parse(call("resumo", {}, { pessoa: "Beto" }).texto);
  assert.deepEqual(r.agora, { periodo: "manhã", pessoa: "Beto", bloco: "Treino", bloco_id: treino.id, desde: "07:00", proximo: "19:30 Inglês" });
  r = JSON.parse(call("resumo", {}, { pessoa: "Ana" }).texto);
  assert.equal(r.agora.bloco, "Mercado");
  assert.equal(r.agora.folha_id, "pg000000002");
  r = JSON.parse(call("resumo", {}).texto);
  assert.equal(r.agora.pessoa, undefined);
  assert.equal(r.agora.bloco, "Mercado");
  assert.deepEqual(r.blocos.map((b) => [b.nome, b.de]), [["Mercado", "Ana"], ["Reforma da cozinha", undefined], ["Inglês", undefined], ["Ideias soltas", undefined], ["Treino", "Beto"]]);
  assert.equal(read(s, "ler_bloco", { bloco: "Treino" }).de, "Beto");
  // Todos (or empty): everyone's again
  call("editar_bloco", { bloco: "Mercado", de: "Todos" });
  assert.equal("owner" in s.block("mercado0001"), false);
  // without the people of Home Assistant, the name as written
  callTool("editar_bloco", { bloco: "Mercado", de: "Carla" }, { store: s, now: NOW });
  assert.equal(s.block("mercado0001").owner, "Carla");
  s.flush();
});

test("resumo (1.10.1): a sheet with its own time counts for its owner; nothing with a time, no block of the moment", () => {
  const s = house();
  // no block opens by itself; only a sheet of the Reforma (Beto's) at 18:00
  for (const b of s.data.blocks) s.saveBlock({ id: b.id, periods: [], times: [] });
  s.savePage({ id: "pg000000002", times: [] });
  s.saveBlock({ id: "reforma0001", owner: "Beto" });
  s.savePage({ id: "pg000000003", times: ["18:00"] });
  const resumo = (pessoa) => JSON.parse(callTool("resumo", {}, { store: s, now: NOW, pessoa }).texto).agora;
  assert.deepEqual(resumo("Beto"), { periodo: "manhã", pessoa: "Beto", bloco: "Reforma da cozinha", bloco_id: "reforma0001", desde: "18:00", folha_id: "pg000000003" });
  assert.deepEqual(resumo("Ana"), { periodo: "manhã", pessoa: "Ana" });
  s.flush();
});

test("1.48.0: apagar_bloco (with its sheets) and editar_categoria (name, color, delete)", () => {
  const s = house();
  const folhas = s.data.pages.filter((p) => p.block === "ideias00001").length;
  let out = run(s, "apagar_bloco", { bloco: "Ideias soltas" });
  assert.match(out.texto, new RegExp(`^Bloco apagado, com ${folhas} folhas?: Ideias soltas`));
  assert.equal(out.events[0].kind, "block_deleted");
  assert.equal(s.block("ideias00001"), undefined);
  assert.equal(s.data.pages.filter((p) => p.block === "ideias00001").length, 0);
  bad(s, "apagar_bloco", { bloco: "Ideias soltas" }, /Bloco não encontrado/);
  out = run(s, "editar_categoria", { categoria: "casa", nome: "Lar", cor: "verde" });
  assert.equal(out.texto, "Categoria mudada: Lar · verde. Antes: Casa · " + out.texto.split("Antes: Casa · ")[1]);
  assert.deepEqual([s.category("catcasa0001").name, s.category("catcasa0001").color], ["Lar", "verde"]);
  bad(s, "editar_categoria", { categoria: "Lar" }, /Diga o que muda/);
  bad(s, "editar_categoria", { categoria: "Lar", nome: "estudos" }, /Já existe a categoria Estudos/);
  bad(s, "editar_categoria", { categoria: "Lar", cor: "roxo" }, /Cor inválida/);
  // 1.100.0: em algum bloco, o apagar a deixa inativa; sem bloco nenhum, ela sai de vez
  for (const b of s.data.blocks.filter((x) => x.category === "catcasa0001")) s.saveBlock({ id: b.id, category: "" });
  out = run(s, "editar_categoria", { categoria: "Lar", apagar: true });
  assert.equal(out.texto, "Categoria apagada: Lar.");
  assert.equal(s.category("catcasa0001"), undefined);
  assert.equal(out.events[0].kind, "category_deleted");
  s.flush();
});

test("1.100.0: a categoria em uso fica inativa; ativa de novo pelo editar ou pela nova com o mesmo nome", () => {
  const s = house();
  const c = s.data.categories.find((x) => s.data.blocks.some((b) => b.category === x.id));
  const n = s.data.blocks.filter((b) => b.category === c.id).length;
  let out = run(s, "editar_categoria", { categoria: c.name, apagar: true });
  assert.equal(out.texto, `A categoria ${c.name} está em ${n === 1 ? "1 bloco" : `${n} blocos`}: ficou inativa (fora da escolha dos blocos novos). Os blocos continuam com ela.`);
  assert.equal(s.category(c.id).inactive, true);
  assert.equal(s.data.blocks.filter((b) => b.category === c.id).length, n, "os blocos continuam com ela");
  assert.deepEqual(out.events, [{ kind: "category", category: s.category(c.id) }]);
  const resumo = JSON.parse(run(s, "resumo", {}).texto);
  assert.equal(resumo.categorias.find((x) => x.id === c.id).inativa, true);
  assert.equal(resumo.categorias.filter((x) => x.inativa).length, 1, "as outras sem o inativa");
  // ativa de novo: pelo editar e pela nova categoria com o mesmo nome
  out = run(s, "editar_categoria", { categoria: c.name, ativa: true });
  assert.match(out.texto, / · inativa\.$/, "o antes diz que estava inativa");
  assert.equal(s.category(c.id).inactive, undefined);
  run(s, "editar_categoria", { categoria: c.name, ativa: false });
  assert.equal(s.category(c.id).inactive, true);
  bad(s, "editar_categoria", { categoria: c.name, ativa: "sim" }, /ativa: true ou false/);
  out = run(s, "nova_categoria", { nome: c.name.toUpperCase() });
  assert.equal(out.texto, `A categoria ${c.name} estava inativa: voltou a ser ativa. id: ${c.id}`);
  assert.equal(s.category(c.id).inactive, undefined);
  bad(s, "nova_categoria", { nome: c.name }, /Já existe a categoria/);
  s.flush();
});

// 1.53.0: a auditoria da tela contra as ferramentas
test("1.53.0: marcar_no_agora: só a folha de agora, só desta vez", () => {
  const s = house();
  const pg = s.page("pg000000002"); // a folha das 09:00 do Mercado: a que vale às 10:30
  s.savePage({ id: pg.id, text: "Churrasco do Beto\n☐ Carvão\n☐ Sal grosso\n☑ Pão de alho\nlinguiça" });
  let r = run(s, "marcar_no_agora", { linha: "carvao" });
  assert.equal(r.texto, "Marcada no Agora: Carvão (Churrasco do Beto, desta vez). 1 de 3 marcadas.");
  assert.deepEqual(s.data.marks.pg000000002, { at: "2026-11-08T09:00", lines: ["Carvão"] });
  assert.deepEqual(r.events, [{ kind: "marks", id: "pg000000002", marks: { at: "2026-11-08T09:00", lines: ["Carvão"] } }]);
  assert.match(run(s, "marcar_no_agora", { linha: "2" }).texto, /^Marcada no Agora: Sal grosso .* 2 de 3 marcadas\.$/);
  assert.match(run(s, "marcar_no_agora", { linha: "Carvão" }).texto, /já estava marcada/);
  assert.match(run(s, "marcar_no_agora", { linha: "sal", marcada: false }).texto, /^Desmarcada no Agora: Sal grosso/);
  assert.deepEqual(s.data.marks.pg000000002.lines, ["Carvão"]);
  bad(s, "marcar_no_agora", { linha: "linguiça" }, /Linha não encontrada.*1\. Carvão; 2\. Sal grosso; 3\. Pão de alho/);
  bad(s, "marcar_no_agora", { linha: "9" }, /Linha não encontrada/);
  s.savePage({ id: pg.id, text: "Churrasco do Beto\nsem caixas" });
  bad(s, "marcar_no_agora", { linha: "1" }, /não tem linhas com caixa/);
  // sem horário nenhum valendo, nada a marcar
  const vazia = house();
  for (const b of vazia.data.blocks) vazia.saveBlock({ id: b.id, periods: [], times: [] });
  for (const p of vazia.data.pages) vazia.savePage({ id: p.id, times: [] });
  bad(vazia, "marcar_no_agora", { linha: "1" }, /Nenhuma folha vale agora/);
});

test("1.53.0: marcar_no_agora numa folha sem horário próprio: a última do bloco do horário", () => {
  const s = house();
  s.savePage({ id: "pg000000002", times: [] }); // sem o 09:00: vale o Mercado da manhã, e a folha é a última dele
  s.savePage({ id: "pg000000002", text: "Churrasco\n☐ Carvão" });
  assert.match(run(s, "marcar_no_agora", { linha: "1" }).texto, /^Marcada no Agora: Carvão \(Churrasco, desta vez\)/);
  assert.equal(s.data.marks.pg000000002.at, "2026-11-08T05:00");
});

test("1.53.0: alterar_blocos: a categoria e de quem é de vários blocos", () => {
  const s = house();
  const people = [{ id: "person.ana", name: "Ana" }, { id: "person.beto", name: "Beto" }];
  const go = (a) => callTool("alterar_blocos", a, { store: s, now: NOW, people });
  let r = go({ blocos: ["Mercado", "ideias soltas", "mercado0001"], categoria: "Estudos", de: "ana" });
  assert.equal(r.texto, "2 blocos alterados (categoria Estudos, de Ana): Mercado, Ideias soltas.");
  assert.deepEqual([s.block("mercado0001").category, s.block("ideias00001").owner], ["catestudo01", "Ana"]);
  assert.equal(r.events.length, 2);
  assert.equal(go({ blocos: ["Mercado"], categoria: "Estudos" }).texto, "Nada mudou: os blocos já estavam assim.");
  assert.match(go({ blocos: ["Mercado"], categoria: "", de: "todos" }).texto, /^1 bloco alterado \(sem categoria, de todos\): Mercado\.$/);
  bad(s, "alterar_blocos", { blocos: [] }, /a lista dos blocos/);
  bad(s, "alterar_blocos", { blocos: ["Mercado"] }, /Diga o que muda/);
  bad(s, "alterar_blocos", { blocos: ["Nada"], de: "" }, /Bloco não encontrado/);
});

test("1.53.0: opcoes, mudar_opcoes (pelo caminho da tela) e fazer_backup", async () => {
  const s = house();
  assert.deepEqual(read(s, "opcoes"), { periodos: { manha: "05:00", tarde: "12:00", noite: "18:00" }, letra_de_mao: false, modo_de_ver: "caderno", usar_categorias: true, controle_por_pessoa: true, tela_cheia: true, sensor: true, usar_ia: true, usar_comodos: false, usar_equipamentos: false, usar_bens: false, backup_sozinho: true });
  const vistos = [];
  const aplicar = (x) => (vistos.push(x), s.saveSettings(x));
  const r = callTool("mudar_opcoes", { manha: "6:30", noite: "19:00", letra_de_mao: true, modo_de_ver: "rolar", usar_categorias: false }, { store: s, now: NOW, aplicar });
  assert.equal(r.texto, "Opções mudadas: manhã começa às 06:30; noite começa às 19:00; letra de mão; categorias desligadas; modo de ver: rolar.");
  assert.deepEqual(vistos, [{ periods: { manha: "06:30", noite: "19:00" }, app: { hand: true, cats_off: true, view: "rolar" } }]);
  assert.equal(r.events[0].kind, "settings");
  let o = read(s, "opcoes");
  assert.deepEqual([o.periodos.manha, o.modo_de_ver, o.usar_categorias, o.letra_de_mao], ["06:30", "rolar", false, true]);
  // revisão: uma chave só para os dois sensores, como na tela (o sensor_ia não mudava nada e a ferramenta dizia que sim)
  assert.match(run(s, "mudar_opcoes", { modo_de_ver: "caderno", controle_por_pessoa: false, sensor: false, usar_categorias: true }).texto, /; sensores desligados;/);
  assert.equal("sensor_ia" in read(s, "opcoes"), false);
  assert.equal(FERRAMENTAS.find((t) => t.nome === "mudar_opcoes").entrada.properties.sensor_ia, undefined);
  bad(s, "mudar_opcoes", { sensor_ia: true }, /^Argumento desconhecido: sensor_ia\. Valem: manha, /);
  o = read(s, "opcoes");
  assert.deepEqual([o.modo_de_ver, o.controle_por_pessoa, o.sensor, o.usar_categorias], ["caderno", false, false, true]);
  bad(s, "mudar_opcoes", {}, /Nada a mudar/);
  bad(s, "mudar_opcoes", { tarde: "meio-dia" }, /tarde: HH:MM/);
  bad(s, "mudar_opcoes", { sensor: "sim" }, /sensor: true ou false/);
  bad(s, "mudar_opcoes", { modo_de_ver: "lista" }, /caderno ou rolar/);
  bad(s, "fazer_backup", {}, /não está disponível/);
  const b = await callTool("fazer_backup", {}, { store: s, now: NOW, backup: () => ({ folder: "share/memoria", name: "memoria-1.zip" }) });
  assert.deepEqual(b, { texto: "Backup salvo em share/memoria/memoria-1.zip.", events: [] });
});

test("1.71.0: lembretes_hoje: what opens by itself today in the whole house, for the quadro of the CorrerIA", () => {
  const s = house();
  // the manhã of the Mercado (05:00) and the time of its sheet (09:00) already went; the Inglês (19:30) is still to come
  assert.deepEqual(read(s, "lembretes_hoje"), { hoje: [
    { bloco: "Mercado", hora: "05:00", passou: true },
    { bloco: "Mercado", hora: "09:00", titulo: "Churrasco do Beto", passou: true },
    { bloco: "Inglês", hora: "19:30", passou: false },
  ] });
  // a block of Beto counts (the whole house); an archived one does not; at 10:30, a sheet's time is what opens, not the block's
  const [, reforma, , ideias] = s.data.blocks;
  Object.assign(reforma, { owner: "Beto", times: ["10:30", "21:00"] });
  s.data.pages.find((p) => p.id === "pg000000003").times = ["10:30"];
  Object.assign(ideias, { times: ["08:00"], archived: NOW.getTime() });
  const r = read(s, "lembretes_hoje").hoje;
  assert.deepEqual(r.map((x) => [x.hora, x.bloco, x.titulo || "", x.passou]), [
    ["05:00", "Mercado", "", true], ["09:00", "Mercado", "Churrasco do Beto", true], ["10:30", "Reforma da cozinha", "Orçamentos", false],
    ["19:30", "Inglês", "", false], ["21:00", "Reforma da cozinha", "", false]]);
  assert.deepEqual(JSON.parse(callTool("lembretes_hoje", {}, { store: s, now: new Date(2026, 10, 8, 23, 30) }).texto).hoje.every((x) => x.passou), true);
  assert.equal(FERRAMENTAS.find((f) => f.nome === "lembretes_hoje").grava, false);
});

test("1.54.0: agora: what is open now and what opens next, for the Agora of the CorrerIA", () => {
  const s = house();
  const r = read(s, "agora");
  assert.deepEqual(r, { linhas: [{ texto: "Mercado", detalhe: "agora · Churrasco do Beto", tom: "hoje", tipo: "bloco" }, { texto: "Inglês", detalhe: "às 19:30 · Aula 12", tipo: "bloco" }, { texto: "Mercado", detalhe: "amanhã às 05:00 · Churrasco do Beto", tipo: "bloco" }], total: 3 });
  const noite = JSON.parse(callTool("agora", {}, { store: s, now: new Date(2026, 10, 8, 23, 30) }).texto);
  assert.equal(noite.linhas[0].texto, "Inglês");
  assert.equal(FERRAMENTAS.find((f) => f.nome === "agora").grava, false);
});

// 1.104.0 (o dono: «gráficos que realmente importam»; «no CorrerIA a conversa precisa ter o contexto dos gráficos para me
// gerar análises quando eu pedir uma análise»)
test("1.104.0: indicadores: os sinais, o mensal e, com graficos, as séries dos Gráficos", () => {
  const s = house();
  const def = listTools().ferramentas.find((f) => f.nome === "indicadores");
  assert.deepEqual([def.grava, def.apaga, Object.keys(def.entrada.properties)], [false, false, ["graficos"]]);
  assert.match(def.descricao, /análise.*como estamos.*o que piorou/);
  const hist = { desde: "2026-10-01", edicoes: [["2026-11-08", "mercado0001", "Ana", 2]], marcas: [], checks: {} };
  const ind = JSON.parse(callTool("indicadores", {}, { store: s, now: NOW, hist: () => hist }).texto);
  assert.deepEqual([ind.app, ind.em], ["memoria", "2026-11-08"]);
  assert.deepEqual(ind.itens.map((i) => i.id), ["blocos_parados_60d", "dias_sem_escrever", "checklists_abertos_30d", "abrem_sem_escrita", "edicoes_semana", "lembretes_7_dias"]);
  assert.match(def.descricao, /lembretes_7_dias .*memoria_lembretes_hoje/, "1.107.0: o que vem, ao lado do lembretes_hoje");
  assert.equal(ind.itens[1].valor, 0, "o registro: escrito hoje");
  assert.deepEqual(ind.pessoas, { Ana: { edicoes_semana: 2, edicoes_4_semanas: 2 } });
  assert.equal(ind.graficos, undefined);
  const g = read(s, "indicadores", { graficos: true });
  assert.equal(g.graficos.length, 5, "1.108.2: sem o Abrem sozinhos, sem escrita");
  assert.equal(g.itens[1].valor, 1, "sem o registro: a folha de ontem");
  bad(s, "indicadores", { graficos: "sim" }, /graficos é true ou false/);
});

test("1.104.0: agora: o diário parado (nada escrito há 14 dias) vem primeiro, em vermelho, no Hoje nos apps do CorrerIA", () => {
  const s = house();
  const daqui = (dias) => JSON.parse(callTool("agora", {}, { store: s, now: new Date(NOW.getTime() + dias * 86400000) }).texto);
  assert.ok(!daqui(0).linhas.some((l) => l.tom === "atrasado"));
  assert.ok(!daqui(12).linhas.some((l) => l.texto === "Diário parado"), "13 dias depois da última folha (ontem): ainda não");
  assert.equal(daqui(13).linhas[0].detalhe, "nada escrito há 14 dias");
  const r = daqui(15);
  assert.deepEqual(r.linhas[0], { texto: "Diário parado", detalhe: "nada escrito há 16 dias", tom: "atrasado", tipo: "bloco" });
  assert.equal(r.total, r.linhas.length);
  // o registro sabe de uma escrita mais nova (uma folha que já saiu)
  const comHist = JSON.parse(callTool("agora", {}, { store: s, now: new Date(NOW.getTime() + 15 * 86400000), hist: () => ({ edicoes: [["2026-11-20", "x", "Ana", 1]] }) }).texto);
  assert.ok(!comHist.linhas.some((l) => l.texto === "Diário parado"));
  const vazia = new Store(tmpDir("memoria-tools-"), log);
  vazia.data.blocks = [];
  vazia.data.pages = [];
  assert.deepEqual(JSON.parse(callTool("agora", {}, { store: vazia, now: NOW }).texto), { linhas: [], total: 0 }, "sem nenhuma folha, nada");
});

// 1.105.0 (o dono, revendo as configurações de todos os apps: «Sim, todos»): a lista das ferramentas segue as chaves
test("1.105.0: recursosDe: os ids da família (categorias, comodos, equipamentos, bens e ia) e a chave de cada um", async () => {
  const { recursosDe } = await import("../memoria/rootfs/app/lib/ferramentas.js");
  assert.deepEqual(recursosDe(undefined), { categorias: true, comodos: false, equipamentos: false, bens: false, ia: true, notebook: false, compras: false, cardapio: false });
  assert.deepEqual(recursosDe({ cats_off: true, ai_off: true, bens_on: true }), { categorias: false, comodos: false, equipamentos: false, bens: false, ia: false, notebook: false, compras: false, cardapio: false }, "bens só com os cômodos ou os equipamentos");
  assert.deepEqual(recursosDe({ rooms_on: true, bens_on: true }), { categorias: true, comodos: true, equipamentos: false, bens: true, ia: true, notebook: false, compras: false, cardapio: false });
  assert.deepEqual(recursosDe({ equips_on: true }, { notebook: true }), { categorias: true, comodos: false, equipamentos: true, bens: false, ia: true, notebook: true, compras: false, cardapio: false });
  assert.equal(recursosDe({}, { notebook: "sim" }).notebook, false);
});

test("1.105.0: listTools(on): o que está desligado sai da lista (as ferramentas, os campos e as frases)", async () => {
  const { recursosDe, FRASES, INSTRUCOES } = await import("../memoria/rootfs/app/lib/ferramentas.js");
  // cada frase que sai existe mesmo no texto de hoje (uma mudança no texto não deixa a frase para trás)
  for (const [, nome, de] of FRASES) assert.ok((nome ? FERRAMENTAS.find((f) => f.nome === nome).descricao : INSTRUCOES).includes(de), `${nome}: ${de}`);
  const tudo = listTools();
  assert.deepEqual(listTools(recursosDe({ rooms_on: true, equips_on: true }, { notebook: true, compras: true, cardapio: true })), tudo, "tudo ligado: a lista inteira");
  const nomes = (l) => l.ferramentas.map((f) => f.nome);
  const def = (l, n) => l.ferramentas.find((f) => f.nome === n);
  // de início (sem o InventarIA): sem os campos dos cômodos e dos equipamentos, nem a frase
  const inicio = listTools(recursosDe({}));
  assert.equal(inicio.ferramentas.length, 23);
  for (const f of inicio.ferramentas) assert.ok(!/^(comodos?|equipamentos?)$/.test(Object.keys(f.entrada.properties).join("|").replace(/\|.*/, "")) && !["comodo", "comodos", "equipamento", "equipamentos"].some((k) => k in f.entrada.properties), f.nome);
  assert.doesNotMatch(def(inicio, "resumo").descricao + def(inicio, "editar_bloco").descricao, /InventarIA/);
  // só os cômodos: o campo deles, a frase fica
  const comodos = listTools(recursosDe({ rooms_on: true }));
  assert.deepEqual([("comodos" in def(comodos, "novo_bloco").entrada.properties), ("equipamentos" in def(comodos, "novo_bloco").entrada.properties), ("comodo" in def(comodos, "resumo").entrada.properties)], [true, false, true]);
  assert.match(def(comodos, "resumo").descricao, /InventarIA/);
  // sem as categorias: sem as duas ferramentas, sem o campo, sem a palavra (fora das opções, que ligam de novo)
  const semCats = listTools(recursosDe({ cats_off: true }, { notebook: true, compras: true, cardapio: true }));
  assert.deepEqual(nomes(tudo).filter((n) => !nomes(semCats).includes(n)), ["nova_categoria", "editar_categoria"]);
  for (const f of semCats.ferramentas) {
    assert.equal("categoria" in f.entrada.properties, false, f.nome);
    if (!["opcoes", "mudar_opcoes", "fazer_backup"].includes(f.nome)) assert.doesNotMatch(f.descricao, /categori/i, f.nome);
  }
  assert.doesNotMatch(semCats.instrucoes, /categori/i);
  assert.match(semCats.instrucoes, /Um bloco pode abrir sozinho de manhã/);
  assert.deepEqual(def(semCats, "alterar_blocos").entrada.required, ["blocos"]);
  assert.equal(def(semCats, "alterar_blocos").descricao, "Muda de uma vez de quem é de vários blocos, como o Alterar do Selecionar de Blocos.");
  assert.ok("usar_categorias" in def(semCats, "mudar_opcoes").entrada.properties, "dá para ligar de novo");
  assert.equal(FERRAMENTAS.find((f) => f.nome === "buscar").entrada.properties.categoria.type, "string", "a lista de sempre fica como estava");
  // sem o Usar IA: sem ler_arquivo
  assert.deepEqual(nomes(tudo).filter((n) => !nomes(listTools(recursosDe({ ai_off: true }, { notebook: true, compras: true, cardapio: true }))).includes(n)), ["ler_arquivo"]);
  // 1.106.0: sem o Gemini Notebook conectado (o de início): sem mandar_ao_notebook
  assert.deepEqual(nomes(tudo).filter((n) => !nomes(listTools(recursosDe({ rooms_on: true, equips_on: true }))).includes(n)), ["mandar_ao_notebook", "por_na_lista", "cardapio", "mudar_cardapio"]); // 1.130.0: e sem o EconomIA; 1.131.0: e sem um bloco com o cardápio
});

test("1.106.0: mandar_ao_notebook: só com o Gemini Notebook conectado; o bloco vai pela função do servidor", () => {
  const s = house();
  const def = listTools().ferramentas.find((f) => f.nome === "mandar_ao_notebook");
  assert.deepEqual([def.grava, def.apaga, def.entrada.required], [true, false, ["bloco"]]);
  bad(s, "mandar_ao_notebook", { bloco: "Mercado" }, /não está conectado no CorrerIA/);
  const foram = [];
  const evento = { kind: "notebook", notebook: { conectado: true, blocos: {} } };
  const notebook = (b) => (foram.push(b.id), { slugs: [`${b.id}-20261213`], partes: foram.length, evento });
  const call = (a) => callTool("mandar_ao_notebook", a, { store: s, now: NOW, notebook });
  const out = call({ bloco: "Mercado" });
  assert.equal(out.texto, "O bloco Mercado foi para a fila do CorrerIA, que manda ao Gemini Notebook. Cada envio é uma fonte nova lá.");
  assert.deepEqual(out.events, [evento]);
  assert.match(call({ bloco: "mercado0001" }).texto, /\(em 2 partes\)/);
  assert.deepEqual(foram, ["mercado0001", "mercado0001"]);
  assert.throws(() => call({ bloco: "Bloco que não existe" }), ToolError);
  assert.throws(() => call({}), ToolError);
});

test("1.105.0: Usar categorias desligado: as ferramentas não mostram nem mudam as categorias (como a tela)", () => {
  const s = house();
  s.saveSettings({ app: { cats_off: true } });
  const res = read(s, "resumo");
  assert.equal("categorias" in res, false);
  assert.ok(res.blocos.length && res.blocos.every((b) => !("categoria" in b)));
  assert.equal("categoria" in read(s, "ler_bloco", { bloco: "mercado0001" }), false);
  const off = /^Usar categorias está desligado no MemorIA \(Mais › Configurações › Opções\)\. Para ligar: memoria_mudar_opcoes com usar_categorias: true\.$/;
  bad(s, "nova_categoria", { nome: "Viagens" }, off);
  bad(s, "editar_categoria", { categoria: "Casa", nome: "Lar" }, off);
  bad(s, "buscar", { categoria: "Casa" }, off);
  bad(s, "editar_bloco", { bloco: "Mercado", categoria: "Casa" }, off);
  bad(s, "alterar_blocos", { blocos: ["Mercado"], categoria: "Casa" }, off);
  const txt = run(s, "editar_bloco", { bloco: "Mercado", cor: "azul" }).texto;
  assert.doesNotMatch(txt, /categoria/);
  assert.equal(s.block("mercado0001").category, "catcasa0001", "a categoria do bloco fica guardada: ligada de novo, volta");
  s.saveSettings({ app: { cats_off: null } });
  assert.ok("categorias" in read(s, "resumo"));
  assert.match(run(s, "editar_bloco", { bloco: "Mercado", cor: "verde" }).texto, /categoria Casa/);
});
