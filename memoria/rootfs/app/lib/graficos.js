// 1.97.0: Estatísticas puras para a aba Gráficos do MemorIA (reaproveitadas pela tela e pelos testes).
import { PERIODS, periodTimes, periodAt, toMin } from "./schedule.js";
import { linksToText } from "./links.js";

const CHECK_OPEN = /^[ \t]*(?:☐|\[ \])(?=[ \t]|$)/gm;
const CHECK_DONE = /^[ \t]*(?:☑|\[[xX]\])(?=[ \t]|$)/gm;
const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const DIA_MS = 86400000;

const countMatches = (text, re) => {
  const m = String(text || "").match(re);
  return m ? m.length : 0;
};

const wordsOf = (text) => {
  const clean = linksToText(String(text || "")).replace(/[*_`~#>\[\]()☐☑]/g, " ").trim();
  return clean ? clean.split(/\s+/).length : 0;
};

const ymOf = (ms) => {
  const d = new Date(ms);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
};

/**
 * Calcula todos os cartões da aba Gráficos do MemorIA.
 * @param {object} data { blocks, pages, categories, periods }
 * @param {object} [opts] { now, catsOn, ownersOn, who, includeArchived }
 */
export function memoriaGraficosStats(data, { now = Date.now(), catsOn = true, ownersOn = true, who = "*", includeArchived = false } = {}) {
  const allBlocks = Array.isArray(data && data.blocks) ? data.blocks : [];
  const allPages = Array.isArray(data && data.pages) ? data.pages : [];
  const allCats = Array.isArray(data && data.categories) ? data.categories : [];
  const pTimes = periodTimes(data);

  const ofWho = (b) => {
    if (!ownersOn || !who || who === "*") return true;
    if (who === "__casa__") return !b.owner;
    return (b.owner || "") === who;
  };

  const scopedAll = allBlocks.filter(ofWho);
  const arquivadosTotal = scopedAll.filter((b) => !!b.archived).length;
  const blocks = scopedAll.filter((b) => includeArchived || !b.archived);
  const blockIds = new Set(blocks.map((b) => b.id));
  const pagesByBlock = new Map();
  for (const b of blocks) pagesByBlock.set(b.id, []);
  for (const p of allPages) {
    if (blockIds.has(p.block)) pagesByBlock.get(p.block).push(p);
  }

  let totalFolhas = 0;
  let totalPalavras = 0;
  let checkFeitos = 0;
  let checkAbertos = 0;
  let comHorario = 0;
  let comEquip = 0;

  // Ritmo dos últimos 6 meses (folhas criadas/editadas no mês)
  const hoje = new Date(now);
  const meses = [];
  const mesMap = new Map();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(hoje.getFullYear(), hoje.getMonth() - i, 1);
    const ym = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const item = { ym, label: MESES[d.getMonth()], folhas: 0 };
    meses.push(item);
    mesMap.set(ym, item);
  }

  // Horários por período do dia (manhã, tarde, noite)
  const periodos = PERIODS.map((p) => ({ id: p.id, label: p.label, icon: p.icon, entradas: 0, blocos: new Set() }));
  const perMap = new Map(periodos.map((p) => [p.id, p]));

  const maiores = [];
  const checklists = [];
  const parados = [];

  for (const b of blocks) {
    const pgs = pagesByBlock.get(b.id) || [];
    totalFolhas += pgs.length;
    let bWords = 0;
    let bDone = 0;
    let bOpen = 0;
    let lastTouch = Number(b.updated || b.created || 0);
    let temHor = false;

    for (const p of b.periods || []) {
      const slot = perMap.get(p);
      if (slot) {
        slot.entradas += 1;
        slot.blocos.add(b.id);
        temHor = true;
      }
    }
    for (const t of b.times || []) {
      const m = toMin(t);
      if (m != null) {
        const pid = periodAt(m, pTimes);
        const slot = perMap.get(pid);
        if (slot) {
          slot.entradas += 1;
          slot.blocos.add(b.id);
        }
        temHor = true;
      }
    }

    for (const pg of pgs) {
      bWords += wordsOf(pg.text);
      bDone += countMatches(pg.text, CHECK_DONE);
      bOpen += countMatches(pg.text, CHECK_OPEN);
      const ts = Number(pg.updated || pg.created || 0);
      if (ts > lastTouch) lastTouch = ts;
      const bucket = mesMap.get(ymOf(Number(pg.created || pg.updated || 0)));
      if (bucket) bucket.folhas += 1;
      for (const t of pg.times || []) {
        const m = toMin(t);
        if (m != null) {
          const pid = periodAt(m, pTimes);
          const slot = perMap.get(pid);
          if (slot) {
            slot.entradas += 1;
            slot.blocos.add(b.id);
          }
          temHor = true;
        }
      }
    }

    totalPalavras += bWords;
    checkFeitos += bDone;
    checkAbertos += bOpen;
    if (temHor) comHorario += 1;
    if (Array.isArray(b.equipment) && b.equipment.length) comEquip += 1;

    maiores.push({ id: b.id, nome: b.name, cor: b.color || "lilas", folhas: pgs.length, palavras: bWords, arquivado: !!b.archived });
    if (bDone + bOpen > 0) {
      const total = bDone + bOpen;
      checklists.push({ id: b.id, nome: b.name, cor: b.color || "lilas", feitos: bDone, abertos: bOpen, total, pct: Math.round((bDone / total) * 100) });
    }
    if (!b.archived && lastTouch > 0) {
      const dias = Math.floor((now - lastTouch) / DIA_MS);
      if (dias >= 30) parados.push({ id: b.id, nome: b.name, cor: b.color || "lilas", dias, folhas: pgs.length });
    }
  }

  maiores.sort((a, b) => b.folhas - a.folhas || b.palavras - a.palavras || a.nome.localeCompare(b.nome, "pt-BR"));
  checklists.sort((a, b) => b.abertos - a.abertos || b.total - a.total || a.nome.localeCompare(b.nome, "pt-BR"));
  parados.sort((a, b) => b.dias - a.dias || a.nome.localeCompare(b.nome, "pt-BR"));

  // Por categoria
  const porCategoria = [];
  if (catsOn) {
    const catStats = new Map(allCats.map((c) => [c.id, { id: c.id, nome: c.name, cor: c.color || "lilas", blocos: 0, folhas: 0 }]));
    const sem = { id: "sem", nome: "Sem categoria", cor: "grafite", blocos: 0, folhas: 0 };
    for (const b of blocks) {
      const target = b.category && catStats.has(b.category) ? catStats.get(b.category) : sem;
      target.blocos += 1;
      target.folhas += (pagesByBlock.get(b.id) || []).length;
    }
    for (const c of catStats.values()) if (c.blocos > 0) porCategoria.push(c);
    if (sem.blocos > 0) porCategoria.push(sem);
    porCategoria.sort((a, b) => b.folhas - a.folhas || b.blocos - a.blocos || a.nome.localeCompare(b.nome, "pt-BR"));
  }

  // Por pessoa (sempre sobre o conjunto completo da casa para dar contexto quando Controle por pessoa está ligado)
  const porPessoa = [];
  if (ownersOn) {
    const pMap = new Map();
    const visibleAll = allBlocks.filter((b) => includeArchived || !b.archived);
    for (const b of visibleAll) {
      const key = b.owner || "__casa__";
      if (!pMap.has(key)) pMap.set(key, { id: key, nome: b.owner || "Todos (casa)", blocos: 0, folhas: 0 });
      const row = pMap.get(key);
      row.blocos += 1;
      row.folhas += allPages.filter((p) => p.block === b.id).length;
    }
    for (const row of pMap.values()) porPessoa.push(row);
    porPessoa.sort((a, b) => b.folhas - a.folhas || b.blocos - a.blocos || a.nome.localeCompare(b.nome, "pt-BR"));
  }

  return {
    resumo: {
      blocos: blocks.length,
      ativos: blocks.filter((b) => !b.archived).length,
      arquivados: arquivadosTotal,
      folhas: totalFolhas,
      palavras: totalPalavras,
      checkFeitos,
      checkAbertos,
      comHorario,
      comEquip,
    },
    atividade: meses,
    porCategoria,
    maioresBlocos: maiores.slice(0, 8),
    checklists: checklists.slice(0, 8),
    horarios: periodos.map((p) => ({ id: p.id, label: p.label, icon: p.icon, entradas: p.entradas, blocos: p.blocos.size })),
    porPessoa,
    parados: parados.slice(0, 6),
  };
}
