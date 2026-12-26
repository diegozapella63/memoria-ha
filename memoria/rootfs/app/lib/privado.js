// 1.133.0 (a ideia ME-N02, "Bloco que só eu vejo"): o bloco com a chave Só eu vejo leva em `so` o id do login (do Home Assistant) de
// quem ligou. Para os outros ele não existe: nem na tela, nem no Relatório, nem no Exportar, nem em Dados › Apagados. O CorrerIA, os
// sensores, a CronologIA, o InventarIA e o Gemini Notebook não veem nenhum (`deFora`). Os arquivos do app e os backups levam tudo.

const oculto = (b, uid) => !!(b && b.so && b.so !== uid);

/** Os ids dos blocos que o login `uid` não vê ("": quem não é ninguém não vê nenhum deles). */
export const ocultos = (data, uid = "") => new Set(data.blocks.filter((b) => oculto(b, uid)).map((b) => b.id));

/** Os dados como o login `uid` os vê; sem nada a esconder, os próprios dados. */
export function vistos(data, uid = "") {
  const fora = ocultos(data, uid);
  if (!fora.size) return data;
  const pages = data.pages.filter((p) => !fora.has(p.block));
  const ids = new Set(pages.map((p) => p.id));
  return { ...data, blocks: data.blocks.filter((b) => !fora.has(b.id)), pages, marks: Object.fromEntries(Object.entries(data.marks || {}).filter(([id]) => ids.has(id))) };
}

/** A folha, o bloco ou o apagado com este id é de um bloco que o login não vê? */
export function escondido(store, id, uid = "") {
  if (!id) return false;
  const { data, guardados } = store;
  const itens = guardados.itens;
  const p = data.pages.find((x) => x.id === id);
  const g = p ? null : itens.find((x) => x.bloco.id === id || x.folhas.some((f) => f.id === id));
  const bid = p ? p.block : g ? g.bloco.id : id;
  // o bloco de agora; apagado, como estava ao ser apagado (a folha apagada antes de a chave ser ligada também some)
  const b = data.blocks.find((x) => x.id === bid) || (itens.find((x) => x.tipo === "bloco" && x.bloco.id === bid) || g || {}).bloco;
  return oculto(b, uid);
}

/**
 * O aviso como o login o recebe (null: não recebe). `antes`: como era antes da mudança, {so} do bloco ou {bloco} da folha: quem via e
 * deixou de ver recebe que saiu; quem não via e passou a ver recebe o bloco com as folhas.
 */
export function avisoPara(e, data, uid = "", antes = {}) {
  if (e.kind === "block" && antes.so && antes.so !== uid && !oculto(e.block, uid)) {
    const pages = data.pages.filter((p) => p.block === e.block.id);
    const marks = Object.fromEntries(pages.filter((p) => (data.marks || {})[p.id]).map((p) => [p.id, data.marks[p.id]]));
    return { kind: "block_restored", block: e.block, pages, marks };
  }
  const fora = ocultos(data, uid);
  if (!fora.size) return e;
  switch (e.kind) {
    case "block":
      return !fora.has(e.block.id) ? e : antes.so ? null : { kind: "block_deleted", id: e.block.id, pages: [] };
    case "block_restored":
      return fora.has(e.block.id) ? null : e;
    case "page":
      return !fora.has(e.page.block) ? e : antes.bloco && !fora.has(antes.bloco) ? { kind: "page_deleted", id: e.page.id } : null;
    case "marks":
      return data.pages.some((p) => p.id === e.id && fora.has(p.block)) ? null : e;
    case "category_deleted":
      return { ...e, blocks: e.blocks.filter((b) => !fora.has(b.id)) };
    case "reset":
      return { ...e, data: vistos(e.data, uid) };
    default:
      return e;
  }
}

/** O histórico dos Gráficos sem o que foi escrito nos blocos que o login não vê. */
export function historicoPara(hist, data, uid = "") {
  const fora = ocultos(data, uid);
  if (!fora.size) return hist;
  const folhas = new Set(data.pages.filter((p) => fora.has(p.block)).map((p) => p.id));
  return {
    ...hist,
    edicoes: hist.edicoes.filter(([, b]) => !fora.has(b)),
    marcas: hist.marcas.filter(([, b]) => !fora.has(b)),
    checks: Object.fromEntries(Object.entries(hist.checks).filter(([k]) => !folhas.has(k.slice(0, k.lastIndexOf(":"))))),
  };
}

// o que cada gravação mexe: [folha, bloco]
const MEXE = {
  savePage: (p) => [p && p.id, p && p.block],
  saveBlock: (b) => [b && b.id],
  saveMarks: (id) => [id],
  saveCardapio: (id) => [id],
  deletePage: (id) => [id],
  deleteBlock: (id) => [id],
};

/** O armazém para quem é de fora da tela (o CorrerIA, os sensores): os blocos Só eu vejo não existem, para ler nem para gravar. */
export function deFora(store) {
  const some = (id) => escondido(store, id);
  return new Proxy(store, {
    get(alvo, k) {
      if (k === "data") return vistos(alvo.data);
      if (k === "block" || k === "page") return (id) => (some(id) ? undefined : alvo[k](id));
      const v = alvo[k];
      if (typeof v !== "function") return v;
      return (...a) => {
        if (MEXE[k] && MEXE[k](a[0]).some(some)) throw Object.assign(new Error("bloco não existe"), { code: "invalid_format" });
        return v.apply(alvo, a);
      };
    },
  });
}

/** Trocar tudo (Importar, Restaurar) não apaga os Só eu vejo das outras pessoas: os que o arquivo não tem continuam na casa. */
export function comOsDosOutros(novo, atual, uid = "") {
  const tem = new Set(novo.blocks.map((b) => b.id));
  const ficam = atual.blocks.filter((b) => oculto(b, uid) && !tem.has(b.id));
  if (!ficam.length) return novo;
  const ids = new Set(ficam.map((b) => b.id));
  const cats = new Set(novo.categories.map((c) => c.id));
  const jaTem = new Set(novo.pages.map((p) => p.id));
  const pages = atual.pages.filter((p) => ids.has(p.block) && !jaTem.has(p.id));
  const marks = Object.fromEntries(pages.filter((p) => (atual.marks || {})[p.id]).map((p) => [p.id, atual.marks[p.id]]));
  return {
    ...novo,
    blocks: [...novo.blocks, ...ficam.map(({ category, ...b }) => (cats.has(category) ? { ...b, category } : b))],
    pages: [...novo.pages, ...pages],
    marks: { ...(novo.marks || {}), ...marks },
  };
}
