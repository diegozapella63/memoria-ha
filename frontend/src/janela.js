// 1.74.0 («Adicionar pelo CorrerIA»; o dono: "não queria escrever as telas do zero no correria para inserir, ele deveria
// abrir a tela do próprio app"): <tela>/?novo=<tipo>&janela=1 abre só a janela de cadastro daquele tipo, a mesma do + do
// app, dentro de um quadro do CorrerIA (a página é a janela; o CorrerIA põe a moldura). O contrato é o mesmo nos 8 apps
// (o AGENTS.md do CorrerIA):
//   - nenhuma entrada no histórico do navegador: o Voltar é do CorrerIA. O app continua usando o history (as entradas da
//     janela, dos passos, da câmera, da pergunta), mas num histórico só na memória (historicoNaMemoria);
//   - os avisos só para a página em volta (window.parent, e só dentro de um quadro), com a origem desta página:
//     {novo: "pronto", tipo}, {novo: "salvo", tipo, nome?}, {novo: "fechou", tipo} e, de um tipo que não há,
//     {novo: "fechou", tipo, erro: "tipo"};
//   - as ordens, só da página em volta e da mesma origem: {novo: "fechar"} (o mesmo que o X).

/**
 * O modo janela pedido no endereço (?novo=<tipo>&janela=1): {tipo}, ou null fora dele. 1.98.0 (o dono, no InventarIA:
 * "opção de nova folha aqui", nas Anotações no MemorIA da ficha de um item): &equipamento=<id do item>&nome=<nome do item>
 * vão junto em {equipamento, nome}, para a Nova folha cair no bloco ligado a ele.
 */
export function janelaDaUrl(search = "") {
  const q = new URLSearchParams(search);
  if (q.get("janela") !== "1") return null;
  const eq = String(q.get("equipamento") || "");
  const nome = String(q.get("nome") || "").replace(/\s+/g, " ").trim().slice(0, 80);
  return { tipo: String(q.get("novo") || "").slice(0, 40), ...(/^[\w.-]{1,80}$/.test(eq) ? { equipamento: eq, ...(nome ? { nome } : {}) } : {}) };
}

/**
 * O histórico só na memória: o pushState, o replaceState, o go, o back e o forward do app mexem numa pilha daqui, e o
 * state é o da posição de agora; o go avisa o app com o popstate depois, como o navegador. O navegador não ganha entrada
 * nenhuma. Devolve {tamanho(), onde()} (para os testes).
 */
export function historicoNaMemoria(win = window) {
  const h = win.history;
  const pilha = [null];
  let i = 0;
  const copia = (st) => (st == null ? null : structuredClone(st));
  const avisa = () =>
    setTimeout(() => {
      const Ev = win.PopStateEvent || win.Event;
      win.dispatchEvent(new Ev("popstate", { state: pilha[i] }));
    }, 0);
  Object.defineProperty(h, "state", { configurable: true, get: () => pilha[i] });
  h.pushState = (st) => {
    pilha.splice(i + 1);
    pilha.push(copia(st));
    i = pilha.length - 1;
  };
  h.replaceState = (st) => {
    pilha[i] = copia(st);
  };
  h.go = (n = 0) => {
    const j = Math.max(0, Math.min(pilha.length - 1, i + (Number(n) || 0)));
    if (j === i) return;
    i = j;
    avisa();
  };
  h.back = () => h.go(-1);
  h.forward = () => h.go(1);
  return { tamanho: () => pilha.length, onde: () => i };
}

/** Um aviso para a página em volta (o CorrerIA): só dentro de um quadro, só para a mesma origem. true quando foi. */
export function avisar(msg, win = window) {
  if (!win.parent || win.parent === win) return false;
  try {
    win.parent.postMessage(msg, win.location.origin);
    return true;
  } catch (e) {
    return false;
  }
}

/** As ordens da página em volta: só da janela de cima e da mesma origem; fechar() no {novo: "fechar"}. Devolve o desligar. */
export function ouvirOrdens(fechar, win = window) {
  const ouvir = (e) => {
    if (win.parent === win || e.source !== win.parent || e.origin !== win.location.origin) return;
    if (e.data && typeof e.data === "object" && e.data.novo === "fechar") fechar();
  };
  win.addEventListener("message", ouvir);
  return () => win.removeEventListener("message", ouvir);
}
