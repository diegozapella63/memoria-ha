// 1.97.0: Aba Gráficos do MemorIA (no padrão dos outros apps da família: cartões dobráveis, Abrir/Fechar tudo e mosaico no computador).
// 1.104.0 (o dono: «gráficos que realmente importam, que tragam coisas boas ou ruins»): os números e os gráficos de
// lib/graficos.js (os mesmos do Relatório e da ferramenta indicadores), cada um com o sinal e a ação dele: Abrir e Arquivar
// nos parados, Mudar o horário e Tirar o horário nos que abrem sozinhos sem escrita.
import { html, nothing, css } from "../vendor/lit-all.min.js";
import { memoriaGraficosStats, cartoesMemoria, numerosMemoria, nivelDia } from "../../memoria/rootfs/app/lib/graficos.js";
import { colorById, plural } from "./util.js";

export const graficosStyles = css`
  .graf-page .graf-filtros {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px 14px;
    margin-bottom: 14px;
  }
  .graf-page .graf-filtros .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    flex: 1 1 220px;
  }
  .graf-page .graf-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 36px;
    padding: 0 12px;
    border-radius: 999px;
    border: 1px solid var(--rv-line);
    background: var(--rv-surface);
    color: var(--rv-text-2);
    font: inherit;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
  }
  .graf-page .graf-chip.on {
    border-color: var(--rv-accent-ink);
    background: var(--rv-accent-soft);
    color: var(--rv-accent-ink);
    font-weight: 600;
  }
  .graf-page .graf-arq-lbl {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    color: var(--rv-text-2);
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
  @media (min-width: 1000px) {
    .graf-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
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
  @media (min-width: 640px) {
    .graf-kpis {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }
  /* 1.99.0: o ícone e o nome em cima, o número embaixo (1.104.0: o nome quebra a linha, nunca cortado) */
  .graf-kpi {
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
    overflow-wrap: anywhere;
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
    font-size: 14.5px;
  }
  .graf-bar-name {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    font-weight: 600;
  }
  .graf-bar-name > span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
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
  .graf-col span {
    font-size: 12.5px;
    color: var(--rv-text-2);
    text-transform: uppercase;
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
    font-size: 12.5px;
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

/** «Tirar o horário»: o bloco e as folhas dele deixam de abrir sozinhos; o Desfazer põe de volta. */
async function tirarHorario(host, id) {
  const b = ((host._data && host._data.blocks) || []).find((x) => x.id === id);
  if (!b) return;
  const antes = { periods: [...(b.periods || [])], times: [...(b.times || [])] };
  const folhas = ((host._data && host._data.pages) || []).filter((p) => p.block === id && (p.times || []).length).map((p) => ({ id: p.id, times: [...p.times] }));
  const gravar = async (bloco, paginas) => {
    host._onEvent({ kind: "block", block: await host.api.saveBlock({ id, ...bloco }) });
    for (const p of paginas) host._onEvent({ kind: "page", page: await host.api.savePage(p) });
  };
  try {
    await gravar({ periods: [], times: [] }, folhas.map((p) => ({ id: p.id, times: [] })));
    host._haptic("success");
    host._showToast("O bloco não abre mais sozinho", {
      label: "Desfazer",
      run: () => gravar(antes, folhas).catch((err) => host._showToast(`Não consegui desfazer: ${err.message}`)),
    });
  } catch (err) {
    host._showToast(`Não consegui tirar o horário: ${err.message}`);
  }
}

export function renderMemoriaGraficos(host, icon) {
  const ownersOn = host._ownersOn();
  const who = host._grafWho || "*";
  const includeArchived = !!host._grafArq;
  const st = memoriaGraficosStats(host._data, { now: host._now || Date.now(), ownersOn, who, includeArchived, hist: host._hist || null });
  const r = st.resumo;
  const corHex = (id) => (colorById(id) || {}).fill || "var(--rv-accent-ink)";
  const blocoDe = (id) => ((host._data && host._data.blocks) || []).find((b) => b.id === id);

  const donos = ownersOn
    ? [...new Set(((host._data && host._data.blocks) || []).map((b) => b.owner).filter(Boolean))].sort((a, b) => a.localeCompare(b, "pt-BR"))
    : [];
  const temFiltros = (ownersOn && donos.length > 0) || r.arquivados > 0;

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
      <div class="graf-track"><span class="graf-fill" style=${`width:${Math.max(2, Math.round((l.valor / max) * 100))}%;background:${l.ruim ? "var(--rv-late)" : l.cor ? corHex(l.cor) : "var(--rv-accent-ink)"}`}></span></div>`;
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
    parados: (l) => html`<button type="button" class="btn sm" @click=${() => host._openPage(l.id)}>${icon("book-open")}Abrir</button>
      <button type="button" class="btn sm" @click=${() => blocoDe(l.id) && host._setArchived(blocoDe(l.id), true)}>${icon("archive")}Arquivar</button>`,
    abrem: (l) => html`<button type="button" class="btn sm" @click=${() => blocoDe(l.id) && host._openBlockSheet(blocoDe(l.id))}>${icon("clock")}Mudar o horário</button>
      <button type="button" class="btn sm" @click=${() => tirarHorario(host, l.id)}>${icon("x")}Tirar o horário</button>`,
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

  return html`
    <section class="page graf-page">
      ${host._renderHead("Gráficos", null, !host._sideOn())}
      <div class="dobrar-linha"><button type="button" class="dobrar-tudo" data-cabecas=".panel > .mais-head" data-escopo=".graf-page" hidden></button></div>
      ${temFiltros
        ? html`<div class="panel graf-filtros">
            ${ownersOn && donos.length
              ? html`<div class="chips" role="group" aria-label="Filtrar por pessoa">
                  <button type="button" class="graf-chip ${who === "*" ? "on" : ""}" @click=${() => { host._grafWho = "*"; host.requestUpdate(); }}>Todos</button>
                  <button type="button" class="graf-chip ${who === "__casa__" ? "on" : ""}" @click=${() => { host._grafWho = "__casa__"; host.requestUpdate(); }}>Da casa</button>
                  ${donos.map((d) => html`<button type="button" class="graf-chip ${who === d ? "on" : ""}" @click=${() => { host._grafWho = d; host.requestUpdate(); }}>${d}</button>`)}
                </div>`
              : nothing}
            ${r.arquivados > 0
              ? html`<label class="graf-arq-lbl"><span>Incluir arquivados (${r.arquivados})</span>${host._switch(includeArchived, "Incluir arquivados", (e) => { host._grafArq = e.target.checked; host.requestUpdate(); })}</label>`
              : nothing}
          </div>`
        : nothing}

      <div class="graf-grid">
        <div class="panel graf-full" id="mg-resumo">
          ${host._secHead("chart-column", "Resumo", `${plural(r.blocos, "bloco", "blocos")} · ${plural(r.folhas, "folha", "folhas")}`)}
          <div class="graf-kpis">
            ${numerosMemoria(st).map(
              (n) => html`<div class="graf-kpi ${n.ruim ? "ruim" : ""}" data-n=${n.id}><span class="graf-kpi-ic">${icon(n.ic)}</span><b>${n.valor}</b><span class="graf-kpi-t">${n.titulo}</span><small>${n.nota}</small></div>`,
            )}
          </div>
        </div>
        ${cartoesMemoria(st, { ownersOn }).map(
          (c) => html`<div class="panel" id=${`mg-${c.id}`}>
            ${host._secHead(c.ic, c.titulo)}
            ${lead(c)}
            ${corpoDe(c)}
          </div>`,
        )}
      </div>
    </section>
  `;
}
