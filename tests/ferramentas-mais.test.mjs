// As ferramentas do CorrerIA (memoria/rootfs/app/lib/ferramentas.js), os casos de canto: o que a IA ouve quando o nome
// é ambíguo, falta a folha, a data não existe, o texto ficaria vazio; e o que cada ferramenta diz numa casa sem blocos,
// sem categorias ou sem nada no Agora. Uma casa inventada (Ana e Beto, tests/fixtures/casa.mjs), o relógio parado.
import { test, mock, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { Store } from "../memoria/rootfs/app/lib/store.js";
import { callTool, lerArquivo, ToolError, UnknownTool } from "../memoria/rootfs/app/lib/ferramentas.js";
import { casa } from "./fixtures/casa.mjs";
import { tmpDir, fakeLog } from "./_helpers.mjs";

const NOW = new Date(2026, 10, 8, 10, 30); // domingo, 8/11/2026, 10:30 (hora local)
before(() => mock.timers.enable({ apis: ["Date"], now: NOW.getTime() }));
after(() => mock.timers.reset());

function house(mexe) {
  const dir = tmpDir("memoria-tools-");
  const data = casa(NOW.getTime());
  if (mexe) mexe(data);
  fs.writeFileSync(path.join(dir, "memoria.json"), JSON.stringify(data));
  return new Store(dir, fakeLog());
}
const run = (store, nome, argumentos = {}, ctx = {}) => callTool(nome, argumentos, { store, now: NOW, ...ctx });
const read = (store, nome, argumentos, ctx) => JSON.parse(run(store, nome, argumentos, ctx).texto);
const bad = (store, nome, argumentos, re, ctx) => assert.throws(() => run(store, nome, argumentos, ctx), (err) => err instanceof ToolError && re.test(err.message));
const idDe = (store, nome) => store.data.blocks.find((b) => b.name === nome).id;

test("nomes: um começo que serve a dois blocos pede o id; numa casa só com arquivados, a IA ouve que não há blocos", () => {
  const store = house();
  run(store, "novo_bloco", { nome: "Mercado da Ana" });
  bad(store, "ler_bloco", { bloco: "merc" }, /^Mais de um bloco com esse nome: Mercado \(mercado0001\), Mercado da Ana \([0-9a-f]+\)\. Use o id\.$/);
  for (const b of [...store.data.blocks]) run(store, "editar_bloco", { bloco: b.id, arquivado: true });
  bad(store, "ler_bloco", { bloco: "Viagem" }, /^Bloco não encontrado: Viagem\. Ainda não há blocos: crie com memoria_novo_bloco\. Arquivados: Mercado \(mercado0001\)/);
  // um arquivado ainda se acha pelo nome
  assert.equal(read(store, "ler_bloco", { bloco: "Inglês" }).arquivado, "2026-11-08");
});

test("categorias: apagar a que está em blocos a deixa inativa (diz em quantos); sem nenhuma, a IA ouve como criar", () => {
  const store = house();
  // 1.100.0: em blocos, o apagar deixa inativa
  assert.equal(run(store, "editar_categoria", { categoria: "Casa", apagar: true }).texto, "A categoria Casa está em 2 blocos: ficou inativa (fora da escolha dos blocos novos). Os blocos continuam com ela.");
  assert.equal(run(store, "editar_categoria", { categoria: "Estudos", apagar: true }).texto, "A categoria Estudos está em 1 bloco: ficou inativa (fora da escolha dos blocos novos). Os blocos continuam com ela.");
  for (const b of store.data.blocks.filter((x) => x.category)) store.saveBlock({ id: b.id, category: "" });
  assert.equal(run(store, "editar_categoria", { categoria: "Casa", apagar: true }).texto, "Categoria apagada: Casa.");
  assert.equal(run(store, "editar_categoria", { categoria: "Estudos", apagar: true }).texto, "Categoria apagada: Estudos.");
  bad(store, "buscar", { categoria: "Casa" }, /^Categoria não encontrada: Casa\. Ainda não há categorias: crie com memoria_nova_categoria\.$/);
  const nova = run(store, "nova_categoria", { nome: "Jardim" });
  assert.match(nova.texto, /^Categoria criada: Jardim · [a-z]+\. id: /, "sem cor: a menos usada");
  assert.equal(run(store, "editar_categoria", { categoria: "Jardim", apagar: true }).texto, "Categoria apagada: Jardim.");
  bad(store, "nova_categoria", { nome: "   " }, /^Falta o nome da categoria\.$/);
  run(store, "nova_categoria", { nome: "Saúde", cor: "verde" });
  bad(store, "editar_categoria", { categoria: "Saúde", nome: "  " }, /^O nome ficou vazio\.$/);
});

test("categorias demais: o Store recusa e a IA ouve a frase dele, com o limite e o que fazer", () => {
  const store = house();
  for (let i = 0; i < 48; i++) run(store, "nova_categoria", { nome: `Categoria ${i}` });
  bad(store, "nova_categoria", { nome: "Mais uma" }, /^Você já tem 50 categorias, o máximo\. Apague uma que nenhum bloco usa para criar outra\.$/);
});

test("a folha pelo bloco e o número: sem número, um bloco sem folhas, um número fora", () => {
  const store = house();
  bad(store, "ler_folha", { bloco: "Mercado" }, /^Diga a folha: o id \(folha\) ou o bloco e o número \(numero\)\.$/);
  run(store, "novo_bloco", { nome: "Viagem" });
  bad(store, "ler_folha", { bloco: "Viagem", numero: 1 }, /^O bloco Viagem não tem folhas: crie uma com memoria_nova_folha\.$/);
  bad(store, "ler_folha", { bloco: "Inglês", numero: 9 }, /^O bloco Inglês tem 1 folha: numero de 1 a 1 \(-1 é a última\)\.$/);
  bad(store, "ler_folha", { bloco: "Mercado", numero: "dois" }, /^O bloco Mercado tem 2 folhas: numero de 1 a 2/);
  assert.equal(read(store, "ler_folha", { bloco: "Mercado", numero: " -1 " }).titulo, "Churrasco do Beto");
});

test("escrever folhas: o texto que não é texto, os horários em texto, demais ou que não são lista", () => {
  const store = house();
  bad(store, "nova_folha", { bloco: "Mercado", texto: true }, /^Falta o texto\.$/);
  assert.match(run(store, "nova_folha", { bloco: "Mercado", texto: 42 }).texto, /^Folha criada: folha 3 de Mercado \(“42”\)\. id: /);
  const f = run(store, "nova_folha", { bloco: "Mercado", texto: "Remédios da Ana", horarios: "19:30, 07:00;07:00" });
  assert.match(f.texto, /Abre sozinha às 07:00, 19:30\./);
  bad(store, "nova_folha", { bloco: "Mercado", texto: "x", horarios: 7 }, /^horarios: uma lista de horários HH:MM\.$/);
  const muitos = Array.from({ length: 25 }, (_, i) => `${String(i % 24).padStart(2, "0")}:${i < 24 ? "00" : "30"}`);
  bad(store, "nova_folha", { bloco: "Mercado", texto: "x", horarios: muitos }, /^Horários demais \(até 24\)\.$/);
});

test("blocos novos: os períodos em texto, um papel que não existe, períodos que não são lista", () => {
  const store = house();
  assert.match(run(store, "novo_bloco", { nome: "Plantas", periodos: "manha tarde manha" }).texto, /abre de manhã \(05:00\) e à tarde \(12:00\)|manhã.*tarde/);
  bad(store, "novo_bloco", { nome: "Plantas 2", papel: "seda" }, /^Papel inválido: seda\. Use /);
  bad(store, "novo_bloco", { nome: "Plantas 3", periodos: 3 }, /^periodos: uma lista com manha, tarde e noite\.$/);
});

test("buscar por dia: hoje, ontem, amanhã, DD/MM/AAAA; uma data que não existe diz qual campo", () => {
  const store = house();
  // o Churrasco do Beto foi escrito ontem (7/11): de ontem até hoje acha; só hoje, não
  const nomes = (a) => read(store, "buscar", a).folhas.map((f) => f.titulo);
  assert.ok(nomes({ de: "ontem", ate: "hoje" }).includes("Churrasco do Beto"));
  assert.ok(!nomes({ de: "hoje", ate: "amanhã" }).includes("Churrasco do Beto"));
  assert.deepEqual(nomes({ de: "01/11/2026", ate: "2026-11-05" }), ["Lista da semana", "Orçamentos", "Viagem de férias"]);
  assert.deepEqual(nomes({ de: "1/11/2026", ate: "04/11/2026" }), ["Orçamentos", "Viagem de férias"]);
  bad(store, "buscar", { de: "2026-02-30" }, /^de: data inválida \(2026-02-30\)\. Use AAAA-MM-DD\.$/);
  bad(store, "buscar", { ate: "semana que vem" }, /^ate: data inválida/);
  bad(store, "buscar", { de: "hoje", ate: "ontem" }, /^O fim do período \(ate\) vem antes do começo \(de\)\.$/);
});

test("buscar: uma folha mudada hoje entra em hoje, mesmo escrita antes; sem texto procurado, folhas em branco ficam de fora", () => {
  const store = house();
  const lista = store.data.pages.find((p) => p.id === "pg000000001");
  run(store, "acrescentar", { folha: lista.id, texto: "- Leite para o Beto" });
  const hoje = read(store, "buscar", { de: "hoje" });
  assert.deepEqual(hoje.folhas.map((f) => f.id), ["pg000000001"]);
  // as Ideias soltas têm uma folha em branco: só a outra aparece
  assert.deepEqual(read(store, "buscar", { bloco: "Ideias soltas" }).folhas.map((f) => f.titulo), ["Viagem de férias"]);
});

test("o trecho de cada folha achada: nenhum quando só há o título; com «…» quando o achado está longe do começo", () => {
  const store = house();
  run(store, "nova_folha", { bloco: "Reforma da cozinha", texto: "Só o título da Ana" });
  const so = read(store, "buscar", { texto: "título da Ana" }).folhas[0];
  assert.equal(so.titulo, "Só o título da Ana");
  assert.equal(so.trecho, undefined);
  const longe = `Pintura\n\n${"Comparar as tintas da loja do bairro. ".repeat(4)}Beto escolhe o azul.`;
  run(store, "nova_folha", { bloco: "Reforma da cozinha", texto: longe });
  const achada = read(store, "buscar", { texto: "Beto escolhe" }).folhas[0];
  assert.match(achada.trecho, /^…/);
  assert.match(achada.trecho, /Beto escolhe o azul\.$/);
});

test("resumo: parados há N dias sem data nenhuma ficam de fora; com folhas demais, os últimos blocos vêm sem as últimas folhas", () => {
  const store = house();
  store.data.blocks.push({ id: "semdata0001", name: "Sem data", color: "azul", paper: "pautado", periods: [], times: [], order: 9 });
  store.data.pages.push({ id: "pgsemupd001", block: "reforma0001", text: "Antiga", times: [], created: NOW.getTime() - 400 * 86400000 });
  const r = read(store, "resumo", { parados_ha_dias: 2 });
  assert.ok(!r.blocos.some((b) => b.id === "semdata0001"), "sem data: não dá para dizer há quanto tempo");
  assert.ok(r.blocos.some((b) => b.id === "reforma0001"));

  const cheia = house((d) => {
    for (let i = 0; i < 16; i++) {
      d.blocks.push({ id: `cheio${String(i).padStart(6, "0")}`, name: `Caderno ${i}`, color: "azul", paper: "pautado", periods: [], times: [], order: 10 + i, created: 1, updated: 1 });
      for (let j = 0; j < 15; j++) d.pages.push({ id: `pc${String(i).padStart(3, "0")}${String(j).padStart(6, "0")}`, block: `cheio${String(i).padStart(6, "0")}`, text: `Folha ${j}`, times: [], created: 1000 + j, updated: 1000 + j });
    }
  });
  const rc = read(cheia, "resumo", {});
  assert.equal(rc.mostrando_folhas, 200);
  assert.deepEqual(rc.blocos.at(-1).ultimas, [], "o orçamento acabou antes do último");
  assert.equal(rc.blocos.at(-1).folhas, 15);
});

test("ler um bloco grande: as folhas do fim inteiras enquanto cabem; uma folha enorme vem cortada", () => {
  const store = house();
  run(store, "novo_bloco", { nome: "Diário" });
  run(store, "nova_folha", { bloco: "Diário", texto: `Começo\n${"a".repeat(30000)}` });
  run(store, "nova_folha", { bloco: "Diário", texto: `Meio\n${"b".repeat(30000)}` });
  const d = read(store, "ler_bloco", { bloco: "Diário" });
  assert.equal(d.com_texto, 1);
  assert.equal(d.folhas[0].texto, undefined, "a primeira só com o título");
  // (o relógio parado: as duas escritas no mesmo instante, a ordem é a do id) a última, inteira
  assert.match(d.folhas[1].texto, /^(Começo|Meio)\n[ab]{30000}$/);
  run(store, "novo_bloco", { nome: "Livro" });
  run(store, "nova_folha", { bloco: "Livro", texto: `Capítulo 1\n${"c".repeat(45000)}` });
  const l = read(store, "ler_bloco", { bloco: "Livro" });
  assert.match(l.folhas[0].texto, /… \(continua: leia com memoria_ler_folha\)$/);
  assert.equal(l.folhas[0].texto.length, 40000 + "… (continua: leia com memoria_ler_folha)".length);
});

test("ler uma folha: o link sem nome vem pelo endereço; uma folha sem a lista de horários vem com a lista vazia", () => {
  const store = house();
  const id = run(store, "nova_folha", { bloco: "Mercado", texto: "Ofertas\nhttps://mercado.com.br/ofertas" }).events[0].page.id;
  const f = read(store, "ler_folha", { folha: id });
  assert.equal(f.links.length, 1);
  assert.equal(f.links[0].url, "https://mercado.com.br/ofertas");
  assert.ok(f.links[0].nome, "o nome é o que aparece na tela");
  store.page(id).times = undefined;
  assert.deepEqual(read(store, "ler_folha", { folha: id }).horarios, []);
});

test("editar folha: trocar vazio, a linha do meio tirada com a quebra, o texto que ficaria vazio, por sem trocar", () => {
  const store = house();
  const id = "pg000000003"; // Orçamentos\n\nMarceneiro: pedir até sexta.\nPiso: comparar duas lojas.
  bad(store, "editar_folha", { folha: id, trocar: "" }, /^trocar: o trecho exato que sai\.$/);
  const r = run(store, "editar_folha", { folha: id, trocar: "Marceneiro: pedir até sexta." });
  assert.match(r.texto, /^Alterada \(um trecho apagado\)/);
  assert.equal(store.page(id).text, "Orçamentos\n\nPiso: comparar duas lojas.");
  bad(store, "editar_folha", { folha: id, trocar: "Orçamentos\n\nPiso: comparar duas lojas." }, /^O texto ficaria vazio\./);
  bad(store, "editar_folha", { folha: id, por: "Pintor" }, /^por vem com trocar/);
  // a folha em branco das Ideias soltas: a referência sem o título
  assert.match(run(store, "editar_folha", { folha: "pg000000006", horarios: ["08:00"] }).texto, /: folha 2 de Ideias soltas\. id: pg000000006$/);
});

test("adicionar link sem nome: o endereço; apagar uma folha em branco ou enorme", () => {
  const store = house();
  assert.match(run(store, "adicionar_link", { folha: "pg000000005", url: "https://praias.com.br" }).texto, /^Link adicionado na folha 1 de Ideias soltas \(“Viagem de férias”\): https:\/\/praias\.com\.br\/?\. id: /);
  assert.match(run(store, "apagar_folha", { folha: "pg000000006" }).texto, /^Folha apagada: folha 2 de Ideias soltas\. Estava em branco\.$/);
  const id = run(store, "nova_folha", { bloco: "Mercado", texto: `Compras do mês\n${"arroz ".repeat(1000)}` }).events[0].page.id;
  const ap = run(store, "apagar_folha", { folha: id }).texto;
  assert.match(ap, /O texto era:\nCompras do mês/);
  assert.ok(ap.endsWith("…"));
});

test("apagar bloco: com 1 folha e sem nenhuma", () => {
  const store = house();
  assert.match(run(store, "apagar_bloco", { bloco: "Inglês" }).texto, /^Bloco apagado, com 1 folha: Inglês/);
  run(store, "novo_bloco", { nome: "Rascunho" });
  assert.match(run(store, "apagar_bloco", { bloco: "Rascunho" }).texto, /^Bloco apagado, com 0 folhas: Rascunho/);
});

test("marcar no Agora: nada aberto agora (e de quem pede), um bloco sem folhas, a linha já marcada ou já desmarcada", () => {
  const vazia = house((d) => {
    d.blocks = [];
    d.pages = [];
  });
  bad(vazia, "marcar_no_agora", { linha: "1" }, /^Nenhuma folha vale agora no Agora de Ana:/, { pessoa: "Ana" });
  bad(vazia, "marcar_no_agora", { linha: "1" }, /^Nenhuma folha vale agora no Agora: dá para/);

  const semFolhas = house((d) => {
    d.blocks = [{ id: "agora000001", name: "Agora vazio", color: "azul", paper: "pautado", periods: [], times: ["10:00"], order: 0, created: 1, updated: 1 }];
    d.pages = [];
  });
  bad(semFolhas, "marcar_no_agora", { linha: "1" }, /^Nenhuma folha vale agora/);


  const store = house();
  store.savePage({ id: "pg000000002", text: "Churrasco do Beto\n☐ Carvão\n☐ Sal grosso" });
  store.data.marks = undefined; // uma casa de antes das marcas
  assert.equal(run(store, "marcar_no_agora", { linha: "Carvão", marcada: false }).texto, "Carvão já estava desmarcada na folha de agora (Churrasco do Beto).");
});

test("alterar vários blocos: a lista que não é lista; sem categoria e de todos; de uma pessoa sem as pessoas da casa", () => {
  const store = house();
  bad(store, "alterar_blocos", { blocos: "Mercado", categoria: "" }, /^blocos: a lista dos blocos/);
  const r = run(store, "alterar_blocos", { blocos: ["Mercado", "Inglês"], categoria: "", de: "" });
  assert.equal(r.texto, "2 blocos alterados (sem categoria, de todos): Mercado, Inglês.");
  run(store, "alterar_blocos", { blocos: ["Mercado"], de: "Beto" });
  assert.equal(run(store, "alterar_blocos", { blocos: ["Mercado"], de: "Todos" }).texto, "1 bloco alterado (de todos): Mercado.");
  assert.equal(run(store, "alterar_blocos", { blocos: ["Inglês"], de: "Ana" }).texto, "1 bloco alterado (de Ana): Inglês.");
});

test("opções: uma casa sem as opções gravadas lê as de início; a Tela cheia liga e desliga", () => {
  const store = house();
  store.data.app = undefined;
  assert.deepEqual(read(store, "opcoes"), {
    periodos: { manha: "05:00", tarde: "12:00", noite: "18:00" },
    letra_de_mao: false,
    modo_de_ver: "caderno",
    usar_categorias: true,
    controle_por_pessoa: true,
    tela_cheia: true,
    sensor: true,
    usar_ia: true,
    // 1.86.0 e 1.87.0: o InventarIA, desligado de início
    usar_comodos: false,
    usar_equipamentos: false,
    usar_bens: false,
    backup_sozinho: true, // 1.129.0: ligado de início
  });
  const s2 = house();
  assert.equal(run(s2, "mudar_opcoes", { tela_cheia: false }).texto, "Opções mudadas: Tela cheia desligada.");
  assert.equal(s2.data.app.full_off, true);
  assert.equal(run(s2, "mudar_opcoes", { backup_sozinho: false }).texto, "Opções mudadas: backup sozinho desligado.");
  assert.equal(read(s2, "opcoes").backup_sozinho, false);
  assert.equal(run(s2, "mudar_opcoes", { backup_sozinho: true }).texto, "Opções mudadas: backup sozinho ligado.");
  assert.equal(read(s2, "opcoes").backup_sozinho, true);
  assert.equal(run(s2, "mudar_opcoes", { tela_cheia: true }).texto, "Opções mudadas: Tela cheia ligada.");
  assert.equal(read(s2, "opcoes").tela_cheia, true);
});

test("agora e lembretes de hoje: um bloco sem nome, uma folha sem texto, uma casa sem folhas", () => {
  const store = house((d) => {
    d.blocks = [{ id: "unico000001", name: "Único", color: "azul", paper: "pautado", periods: [], times: ["10:00"], order: 0, created: 1, updated: 1 }];
    d.pages = [];
  });
  store.data.blocks[0].name = "";
  const ag = read(store, "agora");
  assert.equal(ag.total, 1);
  assert.equal(ag.linhas[0].texto, "(sem nome)");
  assert.equal(ag.linhas[0].tom, "hoje");
  assert.equal(ag.linhas[0].tipo, "bloco");
  assert.match(ag.linhas[0].detalhe, /^agora/);
  assert.ok(!ag.linhas[0].detalhe.includes("·"), "sem título de folha");
  store.data.pages = undefined;
  assert.deepEqual(read(store, "lembretes_hoje"), { hoje: [{ bloco: "(sem nome)", hora: "10:00", passou: true }] });

  const s2 = house();
  s2.page("pg000000002").text = null;
  const hoje = read(s2, "lembretes_hoje").hoje;
  assert.deepEqual(hoje.find((h) => h.hora === "09:00"), { bloco: "Mercado", hora: "09:00", passou: true }, "a folha sem texto: sem título");
});

test("chamar: sem nome, com os argumentos numa lista (vira vazio)", () => {
  const store = house();
  assert.throws(() => callTool(null, {}, { store }), (err) => err instanceof UnknownTool && err.message === "Ferramenta desconhecida: (sem nome).");
  assert.equal(JSON.parse(callTool("opcoes", ["x"], { store }).texto).modo_de_ver, "caderno");
  bad(store, "fazer_backup", {}, /^O backup não está disponível agora\.$/);
});

test("ler arquivo: um anexo que não é objeto, a IA que não devolve nada, sem o nome da IA, a dica que não é texto", async () => {
  const falta = (p) => assert.rejects(p, (err) => err instanceof ToolError && /^Falta o arquivo/.test(err.message));
  await falta(lerArquivo({}, "foto.jpg", async () => ({ text: "x" })));
  await falta(lerArquivo([], { tipo: "image/png" }, async () => ({ text: "x" })));
  const foto = { tipo: "IMAGE/PNG", b64: "iVBORw0KGgo=" };
  assert.match(await lerArquivo({}, foto, async () => null), /não achou texto/);
  let pedido;
  const texto = await lerArquivo({ dica: 7 }, foto, async (x) => ((pedido = x), { text: "Recado do Beto" }));
  assert.ok(texto.startsWith("O texto do arquivo (lido pela IA do MemorIA):\nRecado do Beto\n"));
  assert.deepEqual(pedido, { text: "", images: [{ data: "iVBORw0KGgo=", mime: "image/png" }] });
});

test("1.129.8: com o InventarIA fechado, a IA ouve que ele não respondeu, e não que o cômodo ou o item não existe", () => {
  const store = house();
  const erro = "O InventarIA não respondeu. Espere um pouco e tente de novo.";
  const inv = { rooms: true, equips: true, comodos: [{ id: "sala", nome: "Sala" }], itens: [], erro };
  const so = new RegExp(`^${erro.replaceAll(".", "\\.")}$`);
  bad(store, "editar_bloco", { bloco: "Mercado", equipamentos: ["Geladeira"] }, so, { inv });
  bad(store, "resumo", { comodo: "Cozinha" }, so, { inv });
  // o que veio na última leitura continua valendo, e sem erro a resposta é a de sempre
  assert.match(run(store, "editar_bloco", { bloco: "Mercado", comodos: ["Sala"] }, { inv }).texto, /Sala/);
  bad(store, "editar_bloco", { bloco: "Mercado", equipamentos: ["Geladeira"] }, /^Equipamento não encontrado: Geladeira\. /, { inv: { ...inv, erro: null } });
});

test("1.129.8: o bloco de um item juntado a outro no InventarIA responde pelo item que ficou, com o cômodo dele", () => {
  const store = house();
  const inv = { rooms: true, equips: true, comodos: [{ id: "sala", nome: "Sala" }, { id: "quarto", nome: "Quarto" }], itens: [{ id: "tv", nome: "TV da sala", comodo: "sala" }], juntados: new Map([["tv-2", "tv"]]) };
  const bloco = store.data.blocks.find((b) => b.name === "Mercado");
  bloco.equips = ["tv-2", "tv"];
  const nomes = (args, com = inv) => JSON.parse(run(store, "resumo", args, { inv: com }).texto).blocos.map((b) => [b.nome, b.equipamentos]);
  assert.deepEqual(nomes({ equipamento: "TV da sala" }), [["Mercado", "TV da sala"]]);
  assert.deepEqual(nomes({ comodo: "Sala" }), [["Mercado", "TV da sala"]]);
  bloco.equips = ["tv-2"];
  assert.deepEqual(nomes({ equipamento: "TV da sala" }), [["Mercado", "TV da sala"]]);
  assert.deepEqual(nomes({ equipamento: "TV da sala" }, { ...inv, juntados: undefined }), [], "sem o Juntar, o item é outro");
});
