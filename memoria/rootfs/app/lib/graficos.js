// 1.97.0: Estatísticas puras para a aba Gráficos do MemorIA (reaproveitadas pela tela e pelos testes).
// 1.104.0 (o dono: «gráficos que realmente importam, que tragam coisas boas ou ruins»): cada gráfico mostra um sinal bom
// ou ruim que leva a uma ação; contagens paradas (os maiores blocos, as palavras) saíram. Os mesmos números na tela
// (frontend/src/graficos.js), no Relatório (lib/report.js: a página e o PDF) e na ferramenta indicadores do CorrerIA
// (lib/ferramentas.js): memoriaGraficosStats faz as contas e cartoesMemoria, o que cada gráfico diz.
// O histórico (lib/historico.js) entra como `hist`: {desde, edicoes: [[dia, bloco, pessoa, n]], marcas: [[dia, bloco]],
// checks: {chave: [aberto_desde, feito_em?]}}; sem ele, as contas usam só as datas das folhas.
// 1.107.0: o Quem escreve diz bom ou ruim (quemSinal: a escrita caiu, ou uma pessoa só escreveu) e os indicadores levam o
// lembretes_7_dias (lembretes7Dias: o que abre sozinho no resto de hoje e nos 6 dias seguintes).
import { buildSchedule, lembretesDoDia, foldName, fmtMin, minutesOf } from "./schedule.js";
import { checkOf } from "./writing.js";

export const DIA_MS = 86400000;
export const PARADO_DIAS = 30; // entra no ranking dos parados
export const PARADO_RUIM = 60; // 🔴 parado há mais de 60 dias
export const SEM_ESCREVER_RUIM = 14; // 🔴 o diário sem nada escrito há 14 dias
export const VEZES = 7; // abre sozinho: as últimas 7 vezes sem nada escrito
export const ITEM_LISTA = 7; // um item aberto entra na lista com uma semana
export const ITEM_VELHO = 30; // 🔴 aberto há 30 dias ou mais
export const SEMANAS = 16; // o calendário do Hábito de escrita
export const JUNTANDO = 14; // dias de histórico para o Quem escreve
export const QUEDA_MIN = 4; // o Quem escreve só fala em queda com 4 folhas ou mais nas 4 semanas de antes (uma por semana)
export const LEMBRETES_DIAS = 7; // os lembretes_7_dias: hoje e os 6 dias seguintes
const PROXIMOS = 3; // os próximos blocos no detalhe do lembretes_7_dias
const MAX_LINHAS = 8;
const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const pad = (n) => String(n).padStart(2, "0");

/** O dia (AAAA-MM-DD, no fuso daqui) de um instante. */
export const diaDe = (ms) => {
  const d = new Date(ms);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};
const meiaNoite = (dia) => {
  const [y, m, d] = dia.split("-").map(Number);
  return new Date(y, m - 1, d);
};
/** Quantos dias de um dia a outro (AAAA-MM-DD), contando pelo calendário (a hora de verão não muda a conta). */
export const diasEntre = (a, b) => Math.round((meiaNoite(b) - meiaNoite(a)) / DIA_MS);
const somaDias = (dia, n) => {
  const d = meiaNoite(dia);
  d.setDate(d.getDate() + n);
  return diaDe(d.getTime());
};
const ymOf = (ms) => diaDe(ms).slice(0, 7);
const byName = (a, b) => String(a.nome).localeCompare(String(b.nome), "pt-BR");

/** Os itens das caixas de marcar de um texto: [{texto, feito}] (o texto sem a caixa, os espaços juntos). */
export function itensDe(text) {
  const out = [];
  for (const line of String(text || "").split("\n")) {
    const c = checkOf(line);
    if (!c) continue;
    const texto = line.slice(c.len).replace(/\s+/g, " ").trim().slice(0, 200);
    if (texto) out.push({ texto, feito: c.done });
  }
  return out;
}

/** A chave de um item no registro das caixas: o id da folha e um resumo do texto (FNV-1a, 32 bits): o texto não vai. */
export function chaveItem(pageId, texto) {
  let h = 0x811c9dc5;
  const s = String(texto || "");
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return `${pageId}:${h.toString(36)}`;
}

/** O histórico como as contas usam (de um arquivo velho ou de nada, vazio). */
export function histOk(hist) {
  const h = hist && typeof hist === "object" ? hist : {};
  return {
    desde: typeof h.desde === "string" ? h.desde : "",
    edicoes: Array.isArray(h.edicoes) ? h.edicoes.filter((e) => Array.isArray(e) && typeof e[0] === "string") : [],
    marcas: Array.isArray(h.marcas) ? h.marcas.filter((e) => Array.isArray(e) && typeof e[0] === "string") : [],
    checks: h.checks && typeof h.checks === "object" ? h.checks : {},
  };
}

/** A última escrita de um bloco: a folha mudada por último; sem folhas, quando o bloco foi criado ou mudado. */
export const ultimaEscrita = (b, pgs) => Math.max(0, ...pgs.map((p) => Number(p.updated) || Number(p.created) || 0)) || Number(b.updated) || Number(b.created) || 0;

/**
 * As contas dos Gráficos (e do Relatório e dos indicadores).
 * @param {object} data { blocks, pages, periods, marks, app }
 * @param {object} [opts] now; ownersOn (Controle por pessoa); who ("*", "__casa__" ou o nome: de quem é o bloco);
 *   includeArchived; hist (o histórico); blocos (um Set de ids: só esses, a escolha do Relatório)
 */
export function memoriaGraficosStats(data, { now = Date.now(), ownersOn = true, who = "*", includeArchived = false, hist = null, blocos = null } = {}) {
  const allBlocks = Array.isArray(data && data.blocks) ? data.blocks : [];
  const allPages = Array.isArray(data && data.pages) ? data.pages : [];
  const H = histOk(hist);
  const hoje = diaDe(now);

  const ofWho = (b) => {
    if (!ownersOn || !who || who === "*") return true;
    if (who === "__casa__") return !b.owner;
    return (b.owner || "") === who;
  };
  const scopedAll = allBlocks.filter((b) => ofWho(b) && (!blocos || blocos.has(b.id)));
  const blocks = scopedAll.filter((b) => includeArchived || !b.archived);
  const ativos = scopedAll.filter((b) => !b.archived);
  const pagesByBlock = new Map(scopedAll.map((b) => [b.id, []]));
  for (const p of allPages) if (pagesByBlock.has(p.block)) pagesByBlock.get(p.block).push(p);
  const pgsOf = (b) => pagesByBlock.get(b.id) || [];
  const inScope = new Set(blocks.map((b) => b.id));
  // sem filtro nenhum, o histórico dos blocos que já saíram também conta (a escrita aconteceu)
  const semFiltro = !blocos && (!ownersOn || !who || who === "*");
  const conhecidos = new Set(allBlocks.map((b) => b.id));
  const histIn = (id) => inScope.has(id) || (semFiltro && !conhecidos.has(id));

  // 1. Blocos parados: os dias sem escrever em cada bloco ativo
  const parados = ativos
    .map((b) => {
      const last = ultimaEscrita(b, pgsOf(b));
      return { id: b.id, nome: b.name, cor: b.color || "lilas", dias: last ? Math.max(0, Math.floor((now - last) / DIA_MS)) : 0 };
    })
    .filter((p) => p.dias >= PARADO_DIAS)
    .sort((a, b) => b.dias - a.dias || byName(a, b));

  // 2. Hábito de escrita: os dias com alguma folha nova ou mudada (as datas das folhas e o registro de cada dia)
  const dasFolhas = new Map();
  const doRegistro = new Map();
  for (const b of blocks) {
    for (const p of pgsOf(b)) {
      const feitos = new Set([p.created, p.updated].filter((t) => Number(t) > 0).map((t) => diaDe(Number(t))));
      for (const d of feitos) dasFolhas.set(d, (dasFolhas.get(d) || 0) + 1);
    }
  }
  for (const [d, b, , n] of H.edicoes) if (histIn(b)) doRegistro.set(d, (doRegistro.get(d) || 0) + (Number(n) || 1));
  const porDia = new Map(dasFolhas);
  for (const [d, n] of doRegistro) porDia.set(d, Math.max(n, porDia.get(d) || 0));
  const comEscrita = [...porDia.keys()].filter((d) => d <= hoje && porDia.get(d) > 0).sort();
  const ultimoDia = comEscrita.length ? comEscrita[comEscrita.length - 1] : "";
  const diasSemEscrever = ultimoDia ? diasEntre(ultimoDia, hoje) : null;
  const porMes = {};
  let semana = 0;
  let semanaAntes = 0;
  for (const [d, n] of porDia) {
    if (d > hoje) continue;
    porMes[d.slice(0, 7)] = (porMes[d.slice(0, 7)] || 0) + n;
    const ha = diasEntre(d, hoje);
    if (ha < 7) semana += n;
    else if (ha < 14) semanaAntes += n;
  }
  const inicio = somaDias(hoje, -(SEMANAS - 1) * 7 - meiaNoite(hoje).getDay()); // o domingo de 15 semanas atrás
  const semanas = [];
  let diasNoCalendario = 0;
  let diasEscritos = 0;
  for (let w = 0; w < SEMANAS; w++) {
    const col = [];
    for (let k = 0; k < 7; k++) {
      const dia = somaDias(inicio, w * 7 + k);
      if (dia > hoje) {
        col.push(null);
        continue;
      }
      const n = porDia.get(dia) || 0;
      diasNoCalendario += 1;
      if (n) diasEscritos += 1;
      col.push({ dia, n });
    }
    semanas.push(col);
  }

  // 3. Abrem sozinhos, mas ninguém escreve: os blocos com horário sem nada escrito (nem marcado no Agora) nas últimas vezes.
  // 1.108.2 (o dono: "pode tirar essa info dos relatórios e gráficos"): fora dos Gráficos e do Relatório; fica só o
  // indicador abrem_sem_escrita da ferramenta indicadores, que o quadro e a ronda do CorrerIA usam
  const usoDoRegistro = new Map();
  const usou = (b, t) => usoDoRegistro.set(b, Math.max(usoDoRegistro.get(b) || 0, t));
  for (const [d, b] of [...H.edicoes, ...H.marcas]) usou(b, meiaNoite(d).getTime() + DIA_MS - 1);
  const pageBlock = new Map(allPages.map((p) => [p.id, p.block]));
  for (const [pid, m] of Object.entries((data && data.marks) || {})) {
    const at = m && typeof m.at === "string" ? new Date(`${m.at}:00`).getTime() : NaN;
    if (pageBlock.has(pid) && Number.isFinite(at)) usou(pageBlock.get(pid), at);
  }
  const minutos = new Map();
  for (const e of buildSchedule(data || {}, { person: "" })) {
    if (!minutos.has(e.block)) minutos.set(e.block, new Set());
    minutos.get(e.block).add(e.min);
  }
  const semEscrita = [];
  for (const b of ativos) {
    const mins = minutos.get(b.id);
    if (!mins || !mins.size) continue;
    const desde = Math.max(ultimaEscrita(b, pgsOf(b)), Number(b.created) || 0, usoDoRegistro.get(b.id) || 0);
    let vezes = 0;
    let dia = diaDe(desde || now);
    for (let k = 0; k <= 400 && dia <= hoje; k++, dia = somaDias(dia, 1)) {
      const base = meiaNoite(dia);
      for (const m of mins) {
        const t = new Date(base.getFullYear(), base.getMonth(), base.getDate(), Math.floor(m / 60), m % 60).getTime();
        if (t > desde && t <= now) vezes += 1;
      }
    }
    if (vezes >= VEZES) semEscrita.push({ id: b.id, nome: b.name, cor: b.color || "lilas", vezes, dias: Math.max(0, Math.floor((now - desde) / DIA_MS)), porDia: mins.size });
  }
  semEscrita.sort((a, b) => b.vezes - a.vezes || byName(a, b));

  // 4. Checklists abertos há muito tempo: desde quando cada item aberto está aberto (o registro; sem ele, a última vez que a
  // folha mudou, a primeira vez em que se vê o item)
  const abertos = [];
  for (const b of blocks) {
    for (const p of pgsOf(b)) {
      for (const it of itensDe(p.text)) {
        if (it.feito) continue;
        const chave = chaveItem(p.id, it.texto);
        const reg = H.checks[chave];
        const desde = Array.isArray(reg) && typeof reg[0] === "string" ? reg[0] : diaDe(Number(p.updated) || Number(p.created) || now);
        abertos.push({ chave, bloco: b.id, nome: b.name, cor: b.color || "lilas", folha: p.id, texto: it.texto, desde, dias: Math.max(0, diasEntre(desde, hoje)) });
      }
    }
  }
  abertos.sort((a, b) => b.dias - a.dias || byName(a, b));
  const itensVelhos = abertos.filter((x) => x.dias >= ITEM_VELHO).length;

  // 5. Ritmo de escrita: as folhas novas de cada um dos últimos 6 meses
  const hojeD = new Date(now);
  const ritmo = [];
  const mesMap = new Map();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(hojeD.getFullYear(), hojeD.getMonth() - i, 1);
    const item = { ym: `${d.getFullYear()}-${pad(d.getMonth() + 1)}`, label: MESES[d.getMonth()], folhas: 0 };
    ritmo.push(item);
    mesMap.set(item.ym, item);
  }
  for (const b of blocks) for (const p of pgsOf(b)) {
    const m = mesMap.get(ymOf(Number(p.created) || Number(p.updated) || 0));
    if (m) m.folhas += 1;
  }

  // 6. Quem escreve: as folhas escritas por pessoa em cada uma das últimas 8 semanas (só pelo registro)
  const pessoas = new Map();
  for (const [d, b, quem, n] of H.edicoes) {
    if (!quem || !histIn(b) || d > hoje) continue;
    const w = 7 - Math.floor(diasEntre(d, hoje) / 7);
    if (w < 0 || w > 7) continue;
    if (!pessoas.has(quem)) pessoas.set(quem, { nome: quem, semanas: [0, 0, 0, 0, 0, 0, 0, 0] });
    pessoas.get(quem).semanas[w] += Number(n) || 1;
  }
  const quemEscreve = [...pessoas.values()]
    .map((p) => ({ ...p, ultimas4: p.semanas.slice(4).reduce((a, n) => a + n, 0), antes4: p.semanas.slice(0, 4).reduce((a, n) => a + n, 0) }))
    .sort((a, b) => b.ultimas4 - a.ultimas4 || byName(a, b));
  const juntando = !H.desde || diasEntre(H.desde, hoje) < JUNTANDO;
  // 1.107.0: quantas pessoas o Quem escreve conhece (quem escreveu nas 8 semanas e os donos dos blocos ativos): com uma
  // só, «só ela escreveu» não diz nada
  const casa = new Set([...quemEscreve.map((p) => p.nome), ...ativos.map((b) => b.owner).filter(Boolean)].map(foldName));

  return {
    resumo: {
      blocos: blocks.length,
      arquivados: scopedAll.filter((b) => !!b.archived).length,
      folhas: blocks.reduce((n, b) => n + pgsOf(b).length, 0),
      parados: parados.filter((p) => p.dias > PARADO_RUIM).length,
      semEscrever: diasSemEscrever,
      itensVelhos,
      abremSemEscrita: semEscrita.length,
    },
    parados,
    habito: { semanas, ultimoDia, diasSemEscrever, diasEscritos, diasNoCalendario, porMes, semana, semanaAntes },
    semEscrita,
    abertos,
    ritmo,
    pessoas: ownersOn ? quemEscreve : [],
    pessoasCasa: ownersOn ? casa.size : 0,
    juntando,
  };
}

const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
const diaCurto = (dia) => `${dia.slice(8, 10)}/${dia.slice(5, 7)}`;
/** O nível de cor de um dia do calendário: 0 (nada) a 4 (5 folhas ou mais). */
export const nivelDia = (n) => (n <= 0 ? 0 : n === 1 ? 1 : n === 2 ? 2 : n <= 4 ? 3 : 4);

/** Os números do alto dos Gráficos e do Relatório (o ruim em vermelho): [{id, titulo, ic, valor, nota, ruim}]. */
export function numerosMemoria(st) {
  const r = st.resumo;
  const sem = r.semEscrever;
  return [
    { id: "parados", titulo: "Parados", ic: "archive", valor: String(r.parados), nota: `há mais de ${PARADO_RUIM} dias`, ruim: r.parados > 0 },
    { id: "sem_escrever", titulo: "Sem escrever", ic: "pen-line", valor: sem == null ? "—" : plural(sem, "dia", "dias"), nota: sem == null ? "nenhuma folha" : sem >= SEM_ESCREVER_RUIM ? "diário parado" : "desde a última folha", ruim: sem != null && sem >= SEM_ESCREVER_RUIM },
    { id: "itens", titulo: "Itens abertos", ic: "list-checks", valor: String(r.itensVelhos), nota: `há ${ITEM_VELHO} dias ou mais`, ruim: r.itensVelhos > 0 },
  ];
}

/** «1.234,5». 1.121.0: o Node da imagem (Alpine) só tem o inglês, e o toLocaleString("pt-BR") dizia «3.8 por mês». */
const decimal = (n) => {
  const [inteiro, resto] = String(Math.round(n * 10) / 10).split(".");
  return `${inteiro.replace(/\B(?=(\d{3})+(?!\d))/g, ".")}${resto ? `,${resto}` : ""}`;
};

/** Como o Ritmo de escrita está: o mês passado com a média dos 4 de antes. */
function ritmoSinal(ritmo) {
  const antes = ritmo.slice(0, 4).map((m) => m.folhas);
  const media = antes.reduce((a, n) => a + n, 0) / antes.length;
  const passado = ritmo[4].folhas;
  // com menos de uma folha por mês, a média não diz nada
  if (media < 1) return { sinal: "neutro", sub: "Folhas novas por mês" };
  const m = `${decimal(media)} por mês`;
  if (passado >= media) return { sinal: "bom", sub: `${ritmo[4].label}: na média ou acima (${m})` };
  if (passado < media / 2) return { sinal: "ruim", sub: `${ritmo[4].label}: menos da metade da média (${m})` };
  return { sinal: "neutro", sub: `${ritmo[4].label}: abaixo da média (${m})` };
}

/** Uma pessoa que escreveu menos da metade das 4 semanas de antes (com uma folha por semana ou mais antes). */
const caiu = (agora, antes) => antes >= QUEDA_MIN && agora < antes / 2;

/**
 * 1.107.0 (o Quem escreve sempre neutro não dizia nada): as últimas 4 semanas da casa com as 4 de antes (menos da metade é
 * ruim; igual ou mais, bom) e uma pessoa só escrevendo quando a casa tem mais gente (ruim).
 */
function quemSinal(st) {
  if (st.juntando || !st.pessoas.length) return { sinal: "neutro", sub: "" };
  const agora = st.pessoas.reduce((a, p) => a + p.ultimas4, 0);
  const antes = st.pessoas.reduce((a, p) => a + p.antes4, 0);
  const conta = `${plural(agora, "folha", "folhas")} nas últimas 4 semanas (antes, ${antes})`;
  if (caiu(agora, antes)) return { sinal: "ruim", sub: `A escrita caiu: ${conta}` };
  const escreveram = st.pessoas.filter((p) => p.ultimas4 > 0);
  if (escreveram.length === 1 && st.pessoasCasa > 1) return { sinal: "ruim", sub: `Só ${escreveram[0].nome} escreveu nas últimas 4 semanas` };
  if (agora >= antes) return { sinal: "bom", sub: conta };
  return { sinal: "neutro", sub: `Abaixo das 4 semanas de antes: ${conta}` };
}

/**
 * O que cada gráfico diz (o título, o ícone, a pergunta, o sinal, a linha de baixo e as linhas), na ordem da tela: a tela,
 * o Relatório e os indicadores usam o mesmo. Cada linha: {id?, nome, detalhe?, cor?, valor, texto, ruim?}.
 */
export function cartoesMemoria(st, { ownersOn = true } = {}) {
  const r = st.resumo;
  const h = st.habito;
  const lista = (rows, f) => rows.slice(0, MAX_LINHAS).map(f);
  const out = [
    {
      id: "parados",
      titulo: "Blocos parados",
      ic: "archive",
      pergunta: "Que blocos estão sem ninguém escrever há mais tempo?",
      sinal: r.parados ? "ruim" : st.parados.length ? "neutro" : "bom",
      sub: r.parados ? `${plural(r.parados, "bloco parado", "blocos parados")} há mais de ${PARADO_RUIM} dias` : `Sem escrita há ${PARADO_DIAS} dias ou mais`,
      linhas: lista(st.parados, (p) => ({ id: p.id, nome: p.nome, cor: p.cor, valor: p.dias, texto: `${p.dias} dias`, ruim: p.dias > PARADO_RUIM })),
      mais: Math.max(0, st.parados.length - MAX_LINHAS),
      vazio: `Nenhum bloco sem escrita há ${PARADO_DIAS} dias ou mais.`,
    },
    {
      id: "habito",
      titulo: "Hábito de escrita",
      ic: "calendar-days",
      pergunta: "Em que dias alguém escreveu ou mudou uma folha?",
      tipo: "calendario",
      sinal: h.diasSemEscrever == null ? "neutro" : h.diasSemEscrever >= SEM_ESCREVER_RUIM ? "ruim" : "bom",
      sub:
        h.diasSemEscrever == null
          ? "Nenhuma folha escrita"
          : h.diasSemEscrever >= SEM_ESCREVER_RUIM
            ? `Diário parado: nada escrito há ${h.diasSemEscrever} dias (desde ${diaCurto(h.ultimoDia)})`
            : `${h.diasSemEscrever === 0 ? "Escrito hoje" : `Última escrita há ${plural(h.diasSemEscrever, "dia", "dias")}`} · ${plural(h.diasEscritos, "dia", "dias")} com escrita em ${SEMANAS} semanas`,
      semanas: h.semanas,
    },
    {
      id: "checklists",
      titulo: "Listas por marcar há muito tempo",
      ic: "list-checks",
      pergunta: "Que itens das listas por marcar estão abertos há mais tempo?",
      sinal: r.itensVelhos ? "ruim" : "bom",
      sub: r.itensVelhos ? `${plural(r.itensVelhos, "item aberto", "itens abertos")} há ${ITEM_VELHO} dias ou mais` : st.abertos.length && st.abertos[0].dias >= ITEM_LISTA ? `Há mais tempo: ${st.abertos[0].dias} dias` : `Nenhum item aberto há ${ITEM_VELHO} dias`,
      linhas: lista(
        st.abertos.filter((x) => x.dias >= ITEM_LISTA),
        (x) => ({ id: x.bloco, folha: x.folha, nome: x.texto, detalhe: x.nome, cor: x.cor, valor: x.dias, texto: `${x.dias} dias`, ruim: x.dias >= ITEM_VELHO }),
      ),
      mais: Math.max(0, st.abertos.filter((x) => x.dias >= ITEM_LISTA).length - MAX_LINHAS),
      vazio: "Nenhum item aberto há uma semana ou mais.",
    },
    { id: "ritmo", titulo: "Ritmo de escrita", ic: "calendar-clock", pergunta: "Quantas folhas novas por mês nos últimos 6 meses?", tipo: "colunas", ...ritmoSinal(st.ritmo), colunas: st.ritmo.map((m) => ({ label: m.label, n: m.folhas })) },
  ];
  if (ownersOn)
    out.push({
      id: "pessoas",
      titulo: "Quem escreve",
      ic: "users",
      pergunta: "Quantas folhas cada pessoa escreveu nas últimas semanas?",
      ...quemSinal(st),
      juntando: st.juntando,
      linhas: st.juntando ? [] : lista(st.pessoas, (p) => ({ nome: p.nome, valor: p.ultimas4, texto: `${p.ultimas4}`, detalhe: `antes, ${p.antes4}`, semanas: p.semanas, ruim: caiu(p.ultimas4, p.antes4) })),
      vazio: st.juntando ? `O gráfico aparece com 2 semanas de histórico.` : "Ninguém escreveu nas últimas 8 semanas.",
    });
  return out;
}

/** O último dia com alguma folha escrita na casa (as datas das folhas e o registro), "" sem nenhum: o «diário parado». */
export function ultimoDiaEscrito(data, hist) {
  let t = 0;
  for (const p of (data && data.pages) || []) t = Math.max(t, Number(p.updated) || 0, Number(p.created) || 0);
  let d = t ? diaDe(t) : "";
  for (const [dia] of histOk(hist).edicoes) if (dia > d) d = dia;
  return d;
}

/**
 * 1.107.0: os lembretes dos próximos 7 dias: quantas vezes algo abre sozinho na casa toda no resto de hoje (o que ainda não
 * passou, como o passou do lembretes_hoje) e nos 6 dias seguintes (todo dia igual: o lembretesDoDia), e os próximos
 * blocos, cada um uma vez, com a hora: {valor, porDia, proximos: [{bloco, hora, amanha}]}.
 */
export function lembretes7Dias(data, now = Date.now()) {
  const dia = lembretesDoDia(data);
  const min = minutesOf(new Date(now));
  const hoje = dia.filter((e) => e.min >= min);
  const nomes = new Map(((data && data.blocks) || []).map((b) => [b.id, String(b.name || "").replace(/\s+/g, " ").trim().slice(0, 60) || "(sem nome)"]));
  const proximos = [];
  const vistos = new Set();
  for (const [e, amanha] of [...hoje.map((e) => [e, false]), ...dia.map((e) => [e, true])]) {
    if (proximos.length >= PROXIMOS) break;
    if (vistos.has(e.block)) continue;
    vistos.add(e.block);
    proximos.push({ bloco: nomes.get(e.block), hora: fmtMin(e.min), amanha });
  }
  return { valor: hoje.length + (LEMBRETES_DIAS - 1) * dia.length, porDia: dia.length, proximos };
}

/**
 * 1.104.0: a ferramenta indicadores do CorrerIA (os gráficos da família: saúde da casa, carga por pessoa, o que piorou no
 * mês): os sinais de agora (itens), até 12 meses (mensal), por pessoa (com Controle por pessoa) e, com graficos, as séries
 * de cada gráfico da tela, pequenas (até 24 pontos), só com números e os nomes das pessoas: nada do texto das folhas.
 */
export function indicadoresMemoria(data, hist, { now = Date.now(), graficos = false } = {}) {
  const app = (data && data.app) || {};
  const ownersOn = app.owners_off !== true;
  const st = memoriaGraficosStats(data, { now, ownersOn, hist });
  const H = histOk(hist);
  const r = st.resumo;
  const h = st.habito;
  const hoje = diaDe(now);
  const itens = [
    {
      id: "blocos_parados_60d",
      titulo: `Blocos parados há mais de ${PARADO_RUIM} dias`,
      valor: r.parados,
      unidade: "blocos",
      sinal: r.parados ? "ruim" : "bom",
      detalhe: st.parados.length ? `${plural(st.parados.length, "bloco", "blocos")} sem escrita há ${PARADO_DIAS} dias ou mais; o mais antigo, ${st.parados[0].dias} dias` : `nenhum bloco sem escrita há ${PARADO_DIAS} dias`,
    },
    {
      id: "dias_sem_escrever",
      titulo: "Dias sem escrever",
      valor: h.diasSemEscrever == null ? 0 : h.diasSemEscrever,
      unidade: "dias",
      sinal: h.diasSemEscrever == null ? "neutro" : h.diasSemEscrever >= SEM_ESCREVER_RUIM ? "ruim" : "bom",
      detalhe: h.ultimoDia ? `última escrita em ${h.ultimoDia.split("-").reverse().join("/")}; ${SEM_ESCREVER_RUIM} dias ou mais é diário parado` : "nenhuma folha escrita",
    },
    {
      id: "checklists_abertos_30d",
      titulo: `Itens das listas por marcar abertos há ${ITEM_VELHO} dias ou mais`,
      valor: r.itensVelhos,
      unidade: "itens",
      sinal: r.itensVelhos ? "ruim" : "bom",
      detalhe: `${plural(st.abertos.length, "item aberto", "itens abertos")} ao todo`,
    },
    {
      id: "abrem_sem_escrita",
      titulo: "Blocos que abrem sozinhos sem escrita",
      valor: r.abremSemEscrita,
      unidade: "blocos",
      sinal: r.abremSemEscrita ? "ruim" : "bom",
      detalhe: `sem nada escrito nem marcado nas últimas ${VEZES} vezes que abriram`,
    },
    {
      id: "edicoes_semana",
      titulo: "Folhas escritas ou mudadas em 7 dias",
      valor: h.semana,
      unidade: "folhas",
      sinal: h.semana > h.semanaAntes ? "bom" : h.semana < h.semanaAntes ? "ruim" : "neutro",
      detalhe: `nos 7 dias de antes, ${h.semanaAntes}`,
    },
  ];
  // 1.107.0: o que vem (os de hoje, um a um, na ferramenta lembretes_hoje); para o «O que vence logo» do CorrerIA
  const lem = lembretes7Dias(data, now);
  itens.push({
    id: "lembretes_7_dias",
    titulo: `Lembretes nos próximos ${LEMBRETES_DIAS} dias`,
    valor: lem.valor,
    unidade: "lembretes",
    sinal: "neutro",
    detalhe: lem.porDia
      ? `${lem.porDia} por dia; a seguir: ${lem.proximos.map((p) => `${p.bloco} ${p.amanha ? "amanhã " : ""}às ${p.hora}`).join(", ")}`
      : "nada abre sozinho",
  });
  const mesDesde = H.desde.slice(0, 7);
  const feitos = {};
  for (const e of Object.values(H.checks)) if (Array.isArray(e) && typeof e[1] === "string") feitos[e[1].slice(0, 7)] = (feitos[e[1].slice(0, 7)] || 0) + 1;
  const novas = {};
  for (const p of (data && data.pages) || []) {
    const ym = diaDe(Number(p.created) || Number(p.updated) || 0).slice(0, 7);
    novas[ym] = (novas[ym] || 0) + 1;
  }
  const mensal = [];
  const base = new Date(now);
  for (let i = 11; i >= 0; i--) {
    const d = new Date(base.getFullYear(), base.getMonth() - i, 1);
    const mes = `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
    const m = { mes, edicoes: h.porMes[mes] || 0, folhas_novas: novas[mes] || 0 };
    if (mesDesde && mes >= mesDesde) m.checks_feitos = feitos[mes] || 0;
    mensal.push(m);
  }
  while (mensal.length > 1 && !mensal[0].edicoes && !mensal[0].folhas_novas) mensal.shift();
  const out = { app: "memoria", em: hoje, itens, mensal };
  if (ownersOn && st.pessoas.length) {
    out.pessoas = {};
    for (const p of st.pessoas) out.pessoas[p.nome] = { edicoes_semana: p.semanas[7], edicoes_4_semanas: p.ultimas4 };
  }
  if (graficos) {
    const serie = {
      parados: st.parados.slice(0, 24).map((p) => p.dias),
      habito: h.semanas.map((col) => col.filter((c) => c && c.n).length),
      checklists: st.abertos.slice(0, 24).map((x) => x.dias),
      ritmo: st.ritmo.map((m) => ({ mes: m.ym, n: m.folhas })),
      pessoas: st.juntando ? [] : st.pessoas.slice(0, 8).map((p) => ({ nome: p.nome, semanas: p.semanas })),
    };
    out.graficos = cartoesMemoria(st, { ownersOn }).map((c) => ({ id: c.id, titulo: c.titulo, pergunta: c.pergunta, sinal: c.sinal, nota: (c.juntando ? c.vazio : c.sub) || c.vazio || "", serie: serie[c.id] }));
  }
  return out;
}

/**
 * 1.129.0 (o dono: "RELATORIOS DEIXAR TER ORDEM DOS CARTÕES EM TODOS OS APPS"): os cartões do Relatório na ordem de sempre, os
 * dos Gráficos e, no fim, as folhas de cada bloco. A ordem e os escondidos ficam nos ajustes do app (relatorio_ordem,
 * relatorio_ocultos), à parte dos Gráficos, para todos da casa; a tela e o PDF saem iguais.
 */
export const CARTOES_DO_RELATORIO = ["resumo", "parados", "habito", "checklists", "ritmo", "pessoas", "blocos"];

/** Todos escondidos na Ordem dos cartões: a frase dos Gráficos e do Relatório. */
export const TUDO_ESCONDIDO = "Todos os cartões estão escondidos. Mostre algum em Ordem dos cartões.";

/** A ordem guardada primeiro (sem repetir e sem os que não existem mais); um cartão que ela não tem, um novo, no fim. */
export function ordemDosCartoes(guardada, todos) {
  const fica = (Array.isArray(guardada) ? guardada : []).filter((id, i, a) => todos.includes(id) && a.indexOf(id) === i);
  return [...fica, ...todos.filter((id) => !fica.includes(id))];
}

/** Os cartões à vista no Relatório, na ordem: os que a tela pede (pedidos) ou os dos ajustes do app. */
export function cartoesDoRelatorio(app = {}, pedidos = null) {
  if (Array.isArray(pedidos)) return pedidos.filter((id, i, a) => CARTOES_DO_RELATORIO.includes(id) && a.indexOf(id) === i);
  const ocultos = new Set(app.relatorio_ocultos || []);
  return ordemDosCartoes(app.relatorio_ordem, CARTOES_DO_RELATORIO).filter((id) => !ocultos.has(id));
}
