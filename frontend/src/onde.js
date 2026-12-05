/**
 * 1.87.0 (o dono: "no memoria faltou o recurso de dizer se é comodo, bens, enfim, igual nos outros apps"): o **Onde** do
 * Ajustes do bloco, como na CronologIA (1.107.0) e no ResolvIA (2.79.0): Nenhum, Casa ou Bens. A área Bens do InventarIA
 * (a casa, o carro) não é um cômodo da casa: Casa mostra os cômodos e os equipamentos da casa; Bens, só os bens. Nenhum
 * vem primeiro e é onde um bloco novo começa (sem cômodo nem equipamento). Sem a área Bens, não há o que escolher
 * ("casa").
 *
 *   ondeDe({rooms, items, sel, eqs, where})  {bensId, now, bens, rooms, items}: o que está escolhido (o where do
 *                                            formulário ou, sem ele, o que o bloco tem) e os cômodos e os itens à vista
 *   ondeVai(to, {bensId, items, eqs})        o que o formulário recebe ao trocar: os equipamentos do lado novo ficam,
 *                                            e os cômodos: o da área Bens em Bens, nenhum nos outros
 */
export function ondeDe({ rooms = [], items = [], sel = [], eqs = [], where = "" } = {}) {
  const bensId = (rooms.find((c) => c.tipo === "bens") || {}).id || null;
  const roomOf = (id) => (items.find((i) => i.id === id) || {}).roomId;
  const now = !bensId
    ? "casa"
    : where || (sel.includes(bensId) || eqs.some((id) => roomOf(id) === bensId) ? "bens" : sel.length || eqs.length ? "casa" : "nenhum");
  const bens = now === "bens";
  return {
    bensId,
    now,
    bens,
    rooms: now === "casa" ? rooms.filter((c) => c.id !== bensId) : [],
    items: now === "nenhum" ? [] : bensId ? items.filter((i) => (i.roomId === bensId) === bens) : items,
  };
}

export function ondeVai(to, { bensId = null, items = [], eqs = [] } = {}) {
  const keep = to === "nenhum" ? [] : eqs.filter((id) => ((items.find((x) => x.id === id) || {}).roomId === bensId) === (to === "bens"));
  return { where: to, equips: keep, eqQ: "", eqAdding: false, rooms: to === "bens" && bensId ? [bensId] : [] };
}
