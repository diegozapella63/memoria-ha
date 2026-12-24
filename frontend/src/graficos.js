// 1.97.0: Aba Gráficos do MemorIA (no padrão dos outros apps da família: cartões dobráveis, Abrir/Fechar tudo e mosaico no computador).
// 1.104.0 (o dono: «gráficos que realmente importam, que tragam coisas boas ou ruins»): os números e os gráficos de
// lib/graficos.js (os mesmos do Relatório e da ferramenta indicadores), cada um com o sinal e a ação dele: Abrir e Arquivar
// nos parados. 1.108.2 (o dono: "pode tirar essa info dos relatórios e gráficos"): sem o Abrem sozinhos, sem escrita.
import { html, nothing, css } from "../vendor/lit-all.min.js";
import { memoriaGraficosStats, cartoesMemoria, numerosMemoria, nivelDia } from "../../memoria/rootfs/app/lib/graficos.js";
import { sameName } from "../../memoria/rootfs/app/lib/schedule.js";
import { colorById, plural, temFolha } from "./util.js";

const FILTROS_KEY = "memoria.graficos.filtros"; // o Filtros fechado ou aberto, no aparelho
const DA_CASA = "__casa__"; // no De quem é, os blocos sem dono (o who do lib/graficos.js)

/**
 * 1.110.0 (o dono: «em todos os apps na parte de gráficos ter a opção de ordem dos cards»; «no mesmo padrão do agora do
 * correria»): os cartões dos Gráficos, na ordem de sempre, com o ícone e o nome da linha de Configurações › Opções ›
 * Gráficos. A ordem e os escondidos ficam nos ajustes do app (charts_order, charts_hidden): os mesmos em todo aparelho.
 */
export const CARTOES_GRAFICOS = [
  { id: "resumo", ic: "chart-column", titulo: "Resumo" },
  { id: "parados", ic: "archive", titulo: "Blocos parados" },
  { id: "habito", ic: "calendar-days", titulo: "Hábito de escrita" },
  { id: "checklists", ic: "list-checks", titulo: "Listas por marcar há muito tempo" },
  { id: "ritmo", ic: "calendar-clock", titulo: "Ritmo de escrita" },
  { id: "pessoas", ic: "users", titulo: "Quem escreve" },
];

/** A ordem guardada primeiro (sem repetir e sem os que não existem mais); um cartão que ela não tem, um novo, no fim. */
export function ordemGraficos(guardada, todos = CARTOES_GRAFICOS.map((c) => c.id)) {
  const fica = (Array.isArray(guardada) ? guardada : []).filter((id, i, a) => todos.includes(id) && a.indexOf(id) === i);
  return [...fica, ...todos.filter((id) => !fica.includes(id))];
}

/** O cartão solto no lugar de outro, na ordem inteira (o Quem escreve, fora da lista sem o Controle por pessoa, fica no lugar). */
export function moverGrafico(ordem, id, para) {
  const ids = [...ordem];
  const i = ids.indexOf(id);
  const j = ids.indexOf(para);
  if (i < 0 || j < 0 || i === j) return ids;
  ids.splice(i, 1);
  ids.splice(j, 0, id);
  return ids;
}

/**
 * Arrastar pela alça (como a Ordem dos cartões do Agora do ResolvIA e do CronologIA): a linha segue o dedo, as outras abrem
 * espaço; ao soltar noutro lugar, soltar(id, noLugarDe).
 */
export function arrastarCartao(ev, soltar) {
  if (ev.button > 0) return;
  ev.preventDefault();
  const alca = ev.currentTarget;
  const row = alca.closest(".nc-row");
  const rows = [...row.parentElement.querySelectorAll(":scope > .nc-row")];
  const index = rows.indexOf(row);
  if (index < 0 || rows.length < 2) return;
  const rects = rows.map((r) => r.getBoundingClientRect());
  const mids = rects.map((r) => r.top + r.height / 2);
  const st = { y: ev.clientY, target: index };
  try {
    alca.setPointerCapture(ev.pointerId);
  } catch (e) {
    /* sem captura */
  }
  row.classList.add("dragging");
  rows.forEach((r, i) => i !== index && r.classList.add("shifting"));
  const move = (e) => {
    const d = e.clientY - st.y;
    row.style.transform = `translateY(${d}px)`;
    let t = 0;
    for (let i = 0; i < rows.length; i++) if (i !== index && mids[i] < mids[index] + d) t++;
    st.target = t;
    rows.forEach((r, i) => {
      if (i === index) return;
      const vai = index < t && i > index && i <= t ? -1 : t < index && i >= t && i < index ? 1 : 0;
      r.style.transform = vai ? `translateY(${rects[i + vai].top - rects[i].top}px)` : "";
    });
  };
  const end = () => {
    alca.removeEventListener("pointermove", move);
    alca.removeEventListener("pointerup", end);
    alca.removeEventListener("pointercancel", end);
    rows.forEach((r) => {
      r.style.transform = "";
      r.classList.remove("dragging", "shifting");
    });
    if (st.target !== index) soltar(row.dataset.card, rows[st.target].dataset.card);
  };
  alca.addEventListener("pointermove", move);
  alca.addEventListener("pointerup", end);
  alca.addEventListener("pointercancel", end);
}

/**
 * Gráficos › Ordem dos cartões (1.110.2; o dono: «falei para você fazer a ordem dos cards igual do resolvia que fica direto
 * na aba lá embaixo num botão ordem dos cards»; «E você tá jogando isso para dentro das configs?»): a janela da Ordem dos
 * cartões do Agora do ResolvIA e da Agora do CronologIA: o título, a frase, uma linha por cartão com o ícone, o nome, a
 * alça e a chave Mostrar e o Voltar à ordem de sempre (1.110.3, o dono: «também deve ter o botão voltar ao original, o
 * mesmo do resolvia»: sempre no fim; na ordem de sempre, desativado). Sem o Controle por pessoa, sem o Quem
 * escreve (que nem aparece nos Gráficos).
 */
export function renderGraficosOrdem(host, icon) {
  const ocultos = new Set(host._app("charts_hidden", null) || []);
  const ordem = ordemGraficos(host._app("charts_order", null));
  const vis = ordem.filter((id) => id !== "pessoas" || host._ownersOn());
  const mostrar = (id, on) => {
    const h = [...ocultos].filter((x) => x !== id);
    if (!on) h.push(id);
    host._saveSettings({ app: { charts_hidden: h.length ? h : null } });
  };
  const soltar = (id, para) => host._saveSettings({ app: { charts_order: moverGrafico(ordem, id, para) } });
  const propria = ordem.join() !== CARTOES_GRAFICOS.map((c) => c.id).join();
  return html`${host._sheetHead("Ordem dos cartões", null, "sliders-horizontal")}
    <p class="sheet-note top">A ordem dos Gráficos e quais cartões aparecem, para todos da casa.</p>
    <ol class="now-cards">
      ${vis.map((id) => {
        const c = CARTOES_GRAFICOS.find((x) => x.id === id);
        return html`<li class="row nc-row ${ocultos.has(id) ? "off" : ""}" data-card=${id}>
          <span class="tile">${icon(c.ic)}</span>
          <div class="grow"><div class="label">${c.titulo}</div></div>
          <button type="button" class="icon-btn grip" tabindex="-1" aria-label="Arrastar ${c.titulo}" title="Arrastar para mudar a ordem" @pointerdown=${(e) => arrastarCartao(e, soltar)} @click=${(e) => e.preventDefault()}>${icon("grip-vertical")}</button>
          ${host._switch(!ocultos.has(id), `Mostrar ${c.titulo}`, (e) => mostrar(id, e.target.checked))}
        </li>`;
      })}
    </ol>
    <button type="button" class="now-reset" ?disabled=${!propria} @click=${() => propria && host._saveSettings({ app: { charts_order: null } })}>${icon("rotate-ccw")}Voltar à ordem de sempre</button>`;
}

export const graficosStyles = css`
  /* 1.110.2: Gráficos › Ordem dos cartões, o botão no fim da aba e a lista da janela (os do Agora do ResolvIA e da Agora do
     CronologIA: o .now-order, o .now-cards e o .now-reset) */
  .now-order,
  .now-reset {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    font-weight: 600;
    font-size: 14px;
  }
  .now-order {
    min-height: 50px;
    padding: 14px 4px 18px;
    color: var(--rv-muted);
  }
  .now-reset {
    padding: 14px 4px 6px;
    color: var(--rv-accent-ink);
  }
  /* 1.110.3: na ordem de sempre, o Voltar à ordem de sempre fica apagado e sem toque */
  .now-reset:disabled {
    opacity: 0.45;
    pointer-events: none;
  }
  .now-order .i,
  .now-reset .i {
    width: 18px;
    height: 18px;
  }
  .now-cards {
    list-style: none;
    margin: 0;
    padding: 0 4px;
  }
  .now-cards .row {
    gap: 10px;
    padding: 8px 0;
  }
  .now-cards .tile {
    background: var(--rv-accent-soft);
    color: var(--rv-accent-ink);
  }
  .now-cards .row.off .label {
    color: var(--rv-muted);
  }
  .now-cards .grip {
    touch-action: none;
    cursor: grab;
    flex: none;
  }
  .now-cards .grip:active {
    cursor: grabbing;
  }
  .now-cards .nc-row.dragging {
    position: relative;
    z-index: 5;
    background: var(--rv-surface);
    border-radius: 12px;
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.18);
  }
  .now-cards .nc-row.shifting {
    transition: transform 0.16s ease;
  }
  /* 1.98.0 (o dono: "o espaçamento no final entre o final do card e o texto está fora do padrão"): o fim do cartão com o
     mesmo respiro do alto (22 px: os 6 do cartão e os 16 do título), e os dois cartões de uma linha com a altura do maior
     (o fechado fica só com o título) */
  .graf-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
    align-items: stretch;
  }
  /* 1.108.2 (o dono: "e essas bordas fora do padrão no memoria?", "no resolvia tá lindo"): duas colunas com o vão dos
     .g-grid do ResolvIA (20 px entre as linhas, 24 px entre as colunas) */
  @media (min-width: 1000px) {
    .graf-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 20px 24px;
    }
    .graf-grid > .graf-full {
      grid-column: 1 / -1;
    }
  }
  .graf-grid > .panel {
    margin: 0;
    padding-bottom: 22px;
  }
  .graf-grid > .panel.fechada {
    align-self: start;
    padding-bottom: 6px;
  }
  .graf-kpis {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
    margin-top: 10px;
  }
  /* 1.119.0: em duas colunas, o que sobra ocupa a linha */
  .graf-kpis > :last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }
  /* 1.108.2: todos os números numa linha, quantos forem (o --k, como os .g-kpis do ResolvIA) */
  @media (min-width: 640px) {
    .graf-kpis {
      grid-template-columns: repeat(var(--k, 4), minmax(0, 1fr));
    }
    .graf-kpis > :last-child:nth-child(odd) {
      grid-column: auto;
    }
  }
  /* 1.99.0: o ícone e o nome em cima, o número embaixo (1.104.0: o nome quebra a linha, nunca cortado) */
  .graf-kpi {
    container: kpi / inline-size;
    min-width: 0;
    padding: 12px 14px;
    border-radius: 14px;
    background: color-mix(in srgb, var(--rv-text) 4%, transparent);
    border: 1px solid var(--rv-line);
    display: grid;
    grid-template-columns: 30px minmax(0, 1fr);
    align-items: center;
    align-content: start;
    column-gap: 10px;
    row-gap: 6px;
  }
  .graf-kpi-ic {
    grid-column: 1;
    grid-row: 1;
    width: 30px;
    height: 30px;
    border-radius: 9px;
    display: grid;
    place-items: center;
    background: var(--rv-accent-soft);
    color: var(--rv-accent-ink);
  }
  .graf-kpi-ic .i {
    width: 18px;
    height: 18px;
  }
  .graf-kpi > .graf-kpi-t {
    grid-column: 2 / -1;
    grid-row: 1;
    min-width: 0;
    font-size: 14px;
    font-weight: 600;
    line-height: 1.2;
    color: var(--rv-text);
  }
  .graf-kpi > b {
    grid-column: 1 / 3;
    grid-row: 2;
    min-width: 0;
    font-family: var(--rv-display);
    font-size: 28px;
    line-height: 1.05;
    font-variant-numeric: tabular-nums;
  }
  .graf-kpi > small {
    grid-column: 1 / -1;
    grid-row: 3;
    margin-top: -4px;
    font-size: 12px;
    color: var(--rv-text-2);
    opacity: 0.85;
  }
  /* 1.119.0: onde o nome não cabe ao lado do ícone, ele vai para a linha de baixo, como no ResolvIA (em 320 px, a palavra
     quebrava no meio: «Parado», «s») */
  @container kpi (max-width: 115.98px) {
    .graf-kpi > .graf-kpi-t {
      grid-column: 1 / -1;
      grid-row: 2;
    }
    .graf-kpi > b {
      grid-row: 3;
    }
    .graf-kpi > small {
      grid-row: 4;
    }
  }
  .graf-bars {
    display: grid;
    gap: 10px;
    margin-top: 10px;
  }
  .graf-bar-row {
    display: grid;
    gap: 5px;
    width: 100%;
    padding: 4px 2px;
    border: 0;
    background: none;
    color: inherit;
    font: inherit;
    text-align: left;
  }
  button.graf-bar-row {
    cursor: pointer;
    border-radius: 10px;
  }
  button.graf-bar-row:active {
    background: color-mix(in srgb, var(--rv-text) 5%, transparent);
  }
  .graf-bar-top {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 10px;
    font-size: 15px;
  }
  .graf-bar-name {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    font-weight: 600;
  }
  .graf-bar-name > span {
    min-width: 0;
    overflow-wrap: break-word;
  }
  .graf-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    flex: none;
  }
  .graf-bar-val {
    flex: none;
    font-size: 13.5px;
    color: var(--rv-text-2);
    font-variant-numeric: tabular-nums;
  }
  .graf-bar-val b {
    color: var(--rv-text);
    font-weight: 700;
  }
  .graf-track {
    height: 8px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--rv-text) 8%, transparent);
    overflow: hidden;
  }
  .graf-fill {
    display: block;
    height: 100%;
    border-radius: 999px;
    min-width: 4px;
  }
  .graf-cols {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 8px;
    align-items: end;
    height: 132px;
    margin-top: 12px;
    padding-top: 8px;
  }
  .graf-col {
    display: grid;
    grid-template-rows: auto 1fr auto;
    align-items: end;
    justify-items: center;
    gap: 6px;
    height: 100%;
  }
  .graf-col b {
    font-size: 13px;
    font-weight: 700;
    color: var(--rv-text);
    font-variant-numeric: tabular-nums;
  }
  .graf-col-track {
    width: 100%;
    max-width: 34px;
    height: 100%;
    border-radius: 10px;
    background: color-mix(in srgb, var(--rv-text) 6%, transparent);
    display: flex;
    align-items: flex-end;
    overflow: hidden;
  }
  .graf-col-bar {
    width: 100%;
    border-radius: 10px;
    background: var(--rv-accent-ink);
    transition: height 0.2s;
  }
  /* 1.111.0 (a skill padroes-tela, «Proibido» 1): o mês embaixo da coluna sem maiúsculas, como o .g-col small do ResolvIA */
  .graf-col span {
    font-size: 13px;
    color: var(--rv-text-2);
  }
  .graf-empty {
    margin: 10px 0 0;
    font-size: 14px;
    color: var(--rv-text-2);
  }
  /* 1.104.0: o ruim em vermelho (o número, o ícone dele, a linha de baixo do gráfico e o valor da linha) */
  .graf-kpi.ruim > b {
    color: var(--rv-late);
  }
  .graf-kpi.ruim .graf-kpi-ic {
    background: color-mix(in srgb, var(--rv-late) 16%, transparent);
    color: var(--rv-late);
  }
  .graf-page .panel-lead.ruim,
  .graf-bar-val.ruim,
  .graf-bar-val.ruim b {
    color: var(--rv-late);
    font-weight: 600;
  }
  .graf-bar-det {
    font-size: 13px;
    color: var(--rv-text-2);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .graf-acoes {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
    margin-top: 4px;
  }
  .graf-acoes .btn.sm {
    width: 100%;
    justify-content: center;
  }
  .graf-cal {
    display: grid;
    grid-template-rows: repeat(7, auto);
    grid-auto-flow: column;
    grid-auto-columns: minmax(0, 1fr);
    gap: 3px;
    max-width: 420px;
    margin-top: 12px;
  }
  .graf-cal i {
    display: block;
    aspect-ratio: 1;
    border-radius: 3px;
  }
  .graf-cal .n0,
  .graf-legenda .n0 {
    background: color-mix(in srgb, var(--rv-text) 8%, transparent);
  }
  .graf-cal .n1,
  .graf-legenda .n1 {
    background: color-mix(in srgb, var(--rv-accent-ink) 30%, transparent);
  }
  .graf-cal .n2,
  .graf-legenda .n2 {
    background: color-mix(in srgb, var(--rv-accent-ink) 55%, transparent);
  }
  .graf-cal .n3,
  .graf-legenda .n3 {
    background: color-mix(in srgb, var(--rv-accent-ink) 80%, transparent);
  }
  .graf-cal .n4,
  .graf-legenda .n4 {
    background: var(--rv-accent-ink);
  }
  .graf-legenda {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 3px;
    max-width: 420px;
    margin-top: 8px;
    font-size: 12px;
    color: var(--rv-text-2);
  }
  .graf-legenda i {
    display: block;
    width: 11px;
    height: 11px;
    border-radius: 3px;
  }
  .graf-legenda span {
    margin: 0 4px;
  }
`;

/**
 * O alto dos Gráficos (1.119.0, igual ao de Blocos e de Folhas): o Filtros com o De quem é (as pessoas com algum bloco, quem
 * usa primeiro, o Da casa e o Todos) e o Incluir arquivados, só com o que há para filtrar. As escolhas valem até sair do
 * app, como antes. muda(o que mudou) guarda e desenha de novo.
 */
function filtrosDosGraficos(host, donos, temArq, who, arq, muda) {
  if (!donos.length && !temArq) return nothing;
  const nome = { "*": "Todos", [DA_CASA]: "Da casa" }[who] || who;
  const val = [donos.length ? nome : "", arq ? "Com arquivados" : ""].filter(Boolean).join(", ") || "Todos os blocos";
  const opcoes = [...donos.map((n) => [n, n, "user-round", host._pessoaCor(n)]), [DA_CASA, "Da casa", "house", ""], ["*", "Todos", "users", ""]];
  return html`<div class="panel alto-lista">${host._renderFiltros(
    "filtros",
    FILTROS_KEY,
    val,
    html`${donos.length ? host._whoField(opcoes, who, (v) => muda({ _grafWho: v })) : nothing}
      ${temArq ? host._renderArquivados(arq, () => muda({ _grafArq: !arq })) : nothing}`,
  )}</div>`;
}

export function renderMemoriaGraficos(host, icon) {
  const blocos = (host._data && host._data.blocks) || [];
  const cabeca = host._renderHead("Gráficos", null, !host._sideOn());
  // 1.119.0: sem folha nenhuma, um cartão só, com o próximo passo (eram seis, cada um dizendo que não tinha nada)
  if (host._dadosNaoAbriu() || !temFolha(host._data))
    return html`<section class="page graf-page">
      ${cabeca}${host._vazia("chart-column", "Nenhuma folha", html`<p>Os gráficos aparecem quando houver folhas escritas.</p>`, !blocos.length, true)}
    </section>`;
  const ownersOn = host._ownersOn();
  const eu = host._me();
  const donos = ownersOn ? [...new Set(blocos.map((b) => b.owner).filter(Boolean))].sort((a, b) => sameName(b, eu) - sameName(a, eu) || a.localeCompare(b, "pt-BR")) : [];
  const temArq = blocos.some((b) => b.archived);
  // a pessoa que não tem mais bloco nenhum e o Incluir arquivados sem nenhum arquivado não ficam valendo escondidos
  const who = donos.length && [...donos, DA_CASA].includes(host._grafWho) ? host._grafWho : "*";
  const includeArchived = temArq && !!host._grafArq;
  const st = memoriaGraficosStats(host._data, { now: host._now || Date.now(), ownersOn, who, includeArchived, hist: host._hist || null });
  const r = st.resumo;
  const corHex = (id) => (colorById(id) || {}).fill || "var(--rv-accent-ink)";
  const blocoDe = (id) => blocos.find((b) => b.id === id);
  const muda = (x) => {
    host._haptic("light");
    Object.assign(host, x);
    host.requestUpdate();
  };

  const lead = (c) => (c.sub ? html`<p class="panel-lead ${c.sinal === "ruim" ? "ruim" : ""}">${c.sub}</p>` : nothing);
  const valor = (l) => html`<span class="graf-bar-val ${l.ruim ? "ruim" : ""}"><b>${l.valor}</b> ${l.texto.replace(/^\d+\s*/, "")}</span>`;
  const barras = (c, acoes = null, abrir = null) => {
    if (!c.linhas.length) return html`<p class="graf-empty">${c.vazio}</p>`;
    const max = Math.max(1, ...c.linhas.map((l) => l.valor));
    const corpo = (l) => html`<div class="graf-bar-top">
        <span class="graf-bar-name">${l.cor ? html`<i class="graf-dot" style=${`background:${corHex(l.cor)}`}></i>` : nothing}<span>${l.nome}</span></span>
        ${valor(l)}
      </div>
      ${l.detalhe ? html`<span class="graf-bar-det">${l.detalhe}</span>` : nothing}
      <div class="graf-track"><span class="graf-fill" style=${`width:${Math.max(2, Math.round((l.valor / max) * 100))}%;background:${l.ruim ? "var(--rv-late)" : l.cor && c.id === "pessoas" ? corHex(l.cor) : "var(--rv-accent-ink)"}`}></span></div>`; // a cor do bloco fica na bolinha: um bloco vermelho não é um alerta
    return html`<div class="graf-bars">
      ${c.linhas.map((l) =>
        acoes
          ? html`<div class="graf-bar-row" data-bloco=${l.id}>${corpo(l)}<div class="graf-acoes">${acoes(l)}</div></div>`
          : abrir
            ? html`<button type="button" class="graf-bar-row" @click=${() => abrir(l)}>${corpo(l)}</button>`
            : html`<div class="graf-bar-row">${corpo(l)}</div>`,
      )}
      ${c.mais ? html`<p class="graf-empty">e mais ${c.mais}</p>` : nothing}
    </div>`;
  };
  const acoesDe = {
    parados: (l) => html`<button type="button" class="btn outline sm" @click=${() => host._openPage(l.id)}>${icon("book-open")}Abrir</button>
      <button type="button" class="btn outline sm" @click=${() => blocoDe(l.id) && host._setArchived(blocoDe(l.id), true)}>${icon("archive")}Arquivar</button>`,
  };
  const corpoDe = (c) => {
    if (c.tipo === "calendario")
      return html`<div class="graf-cal" role="img" aria-label=${`${c.titulo}: ${c.sub}`}>
          ${c.semanas.flat().map((d) => (d ? html`<i class=${`n${nivelDia(d.n)}`} title=${`${d.dia.slice(8, 10)}/${d.dia.slice(5, 7)}: ${plural(d.n, "folha", "folhas")}`}></i>` : html`<i></i>`))}
        </div>
        <div class="graf-legenda" aria-hidden="true"><span>Menos</span><i class="n0"></i><i class="n1"></i><i class="n2"></i><i class="n3"></i><i class="n4"></i><span>Mais</span></div>`;
    if (c.tipo === "colunas") {
      const max = Math.max(1, ...c.colunas.map((m) => m.n));
      return html`<div class="graf-cols" role="img" aria-label=${`${c.titulo}: ${c.colunas.map((m) => `${m.label} ${m.n}`).join(", ")}`}>
        ${c.colunas.map(
          (m) => html`<div class="graf-col">
            <b>${m.n || ""}</b>
            <div class="graf-col-track"><span class="graf-col-bar" style=${`height:${m.n ? Math.max(8, Math.round((m.n / max) * 100)) : 0}%`}></span></div>
            <span>${m.label}</span>
          </div>`,
        )}
      </div>`;
    }
    if (c.id === "checklists") return barras(c, null, (l) => host._openPage(l.id, l.folha));
    return barras(c, acoesDe[c.id] || null);
  };

  // 1.110.0: na ordem e sem os escondidos da Ordem dos cartões (1.110.2: o botão no fim dos Gráficos)
  const ocultos = new Set(host._app("charts_hidden", null) || []);
  const cartoes = new Map(cartoesMemoria(st, { ownersOn }).map((c) => [c.id, c]));
  const resumo = () => resumoMemoria(host, icon, st, r);
  const cartao = (c) => html`<div class="panel" id=${`mg-${c.id}`}>
    ${host._secHead(c.ic, c.titulo)}
    ${lead(c)}
    ${corpoDe(c)}
  </div>`;
  const alto = html`${cabeca}
      <div class="dobrar-linha"><button type="button" class="dobrar-tudo" data-cabecas=".panel > .mais-head" data-escopo=".graf-page" hidden></button></div>
      ${filtrosDosGraficos(host, donos, temArq, who, includeArchived, muda)}`;
  // 1.119.0: os filtros que não deixam folha nenhuma: a frase e o botão, como em Blocos e em Folhas
  if (!r.folhas)
    return html`<section class="page graf-page">
      ${alto}
      ${who === "*" && !includeArchived
        ? host._semBlocos("As folhas escritas estão em blocos arquivados.", "Incluir arquivados", "archive", () => muda({ _grafArq: true }))
        : host._semBlocos("Nenhuma folha com esses filtros.", "Limpar filtros", "x", () => muda({ _grafWho: "*", _grafArq: false }))}
    </section>`;
  return html`
    <section class="page graf-page">
      ${alto}
      <div class="graf-grid">${ordemGraficos(host._app("charts_order", null))
        .filter((id) => !ocultos.has(id))
        .map((id) => (id === "resumo" ? resumo() : cartoes.has(id) ? cartao(cartoes.get(id)) : nothing))}</div>
      ${/* 1.110.2: no fim da aba, como no Agora do ResolvIA */ ""}
      <button type="button" class="now-order" @click=${() => host._openSheet("graficos")}>${icon("sliders-horizontal")}Ordem dos cartões</button>
    </section>
  `;
}

/** Os cartões dos Gráficos, cada um no seu painel; o Resumo à parte (a linha toda). */
function resumoMemoria(host, icon, st, r) {
  return html`<div class="panel graf-full" id="mg-resumo">
          ${host._secHead("chart-column", "Resumo", `${plural(r.blocos, "bloco", "blocos")} · ${plural(r.folhas, "folha", "folhas")}`)}
          <div class="graf-kpis" style=${`--k:${numerosMemoria(st).length}`}>
            ${numerosMemoria(st).map(
              (n) => html`<div class="graf-kpi ${n.ruim ? "ruim" : ""}" data-n=${n.id}><span class="graf-kpi-ic">${icon(n.ic)}</span><b>${n.valor}</b><span class="graf-kpi-t">${n.titulo}</span><small>${n.nota}</small></div>`,
            )}
          </div>
        </div>`;
}
