// 1.97.0: Aba Gráficos do MemorIA (no padrão dos outros apps da família: cartões dobráveis, Abrir/Fechar tudo e mosaico no computador).
import { html, nothing, css } from "../vendor/lit-all.min.js";
import { memoriaGraficosStats } from "../../memoria/rootfs/app/lib/graficos.js";
import { colorById, plural } from "./util.js";
import { anelDe } from "./anel.js";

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
  /* 1.99.0: o ícone e o nome em cima, o número embaixo; num que conta, o anel à direita do número */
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
  .graf-kpi.com-anel {
    grid-template-columns: 30px minmax(0, 1fr) auto;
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
    color: var(--rv-text);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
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
  .graf-kpi > .graf-kpi-anel {
    grid-column: 3;
    grid-row: 2;
  }
  .anel {
    position: relative;
    width: 44px;
    height: 44px;
    flex: none;
    display: inline-grid;
    place-items: center;
  }
  .anel svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
  }
  .anel circle {
    fill: none;
    stroke-width: 3.6;
  }
  .anel .a-bg {
    stroke: var(--rv-line);
  }
  .anel .a-fg {
    stroke: var(--rv-accent);
    stroke-linecap: round;
  }
  .anel.ok .a-fg {
    stroke: var(--rv-ok, #2f9e44);
  }
  .anel b {
    position: relative;
    font-family: var(--rv-display);
    font-size: 13px;
    font-weight: 700;
    color: var(--rv-text);
    font-variant-numeric: tabular-nums;
  }
  .anel b.longo {
    font-size: 10px;
    letter-spacing: -0.2px;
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
`;

export function renderMemoriaGraficos(host, icon) {
  const catsOn = host._catsOn();
  const ownersOn = host._ownersOn();
  const who = host._grafWho || "*";
  const includeArchived = !!host._grafArq;
  const st = memoriaGraficosStats(host._data, { now: host._now || Date.now(), catsOn, ownersOn, who, includeArchived });
  const r = st.resumo;
  const corHex = (id) => (colorById(id) || {}).fill || "var(--rv-accent-ink)";

  const donos = ownersOn
    ? [...new Set(((host._data && host._data.blocks) || []).map((b) => b.owner).filter(Boolean))].sort((a, b) => a.localeCompare(b, "pt-BR"))
    : [];
  const temFiltros = (ownersOn && donos.length > 0) || r.arquivados > 0;

  const maxMes = Math.max(1, ...st.atividade.map((m) => m.folhas));
  const maxCat = Math.max(1, ...st.porCategoria.map((c) => c.folhas || c.blocos));
  const maxBloco = Math.max(1, ...st.maioresBlocos.map((b) => b.folhas || 1));
  const maxHor = Math.max(1, ...st.horarios.map((h) => h.entradas));
  const maxPes = Math.max(1, ...st.porPessoa.map((p) => p.folhas || p.blocos));
  const maxPar = Math.max(1, ...st.parados.map((p) => p.dias));
  const totChecks = r.checkFeitos + r.checkAbertos;

  const abrirCat = (catId) => {
    if (host._openShelfCat) host._openShelfCat(catId);
    else host._goTab("/blocos");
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
            ${/* 1.99.0 (o dono: "faltou uns icones nesses cards de resumo, de todos os apps"): o ícone ao lado do nome; as
                 Checklists com o anel («3/5») no lugar do «3 de 5 marcados» */ ""}
            <div class="graf-kpi"><span class="graf-kpi-ic">${icon("notebook")}</span><b>${r.blocos}</b><span class="graf-kpi-t">${r.blocos === 1 ? "Bloco" : "Blocos"}</span>${r.arquivados ? html`<small>${plural(r.arquivados, "arquivado", "arquivados")}</small>` : nothing}</div>
            <div class="graf-kpi"><span class="graf-kpi-ic">${icon("notebook-text")}</span><b>${r.folhas}</b><span class="graf-kpi-t">${r.folhas === 1 ? "Folha" : "Folhas"}</span><small>${r.palavras.toLocaleString("pt-BR")} palavras</small></div>
            <div class="graf-kpi${totChecks ? " com-anel" : ""}"><span class="graf-kpi-ic">${icon("square-check")}</span><b>${totChecks ? `${Math.round((r.checkFeitos / totChecks) * 100)}%` : "—"}</b><span class="graf-kpi-t">Checklists</span>${totChecks ? anelDe(r.checkFeitos, totChecks, "graf-kpi-anel") : html`<small>Nenhuma caixa</small>`}</div>
            <div class="graf-kpi"><span class="graf-kpi-ic">${icon("clock")}</span><b>${r.comHorario}</b><span class="graf-kpi-t">Com horário</span><small>${r.comEquip ? `${plural(r.comEquip, "ligado a item", "ligados a itens")}` : "Abrem sozinhos"}</small></div>
          </div>
        </div>

        <div class="panel" id="mg-ritmo">
          ${host._secHead("calendar-clock", "Ritmo de escrita", "Folhas criadas nos últimos 6 meses")}
          <div class="graf-cols" role="img" aria-label="Folhas criadas por mês nos últimos 6 meses">
            ${st.atividade.map(
              (m) => html`<div class="graf-col">
                <b>${m.folhas || ""}</b>
                <div class="graf-col-track"><span class="graf-col-bar" style=${`height:${m.folhas ? Math.max(8, Math.round((m.folhas / maxMes) * 100)) : 0}%`}></span></div>
                <span>${m.label}</span>
              </div>`,
            )}
          </div>
        </div>

        ${catsOn && st.porCategoria.length
          ? html`<div class="panel" id="mg-cats">
              ${host._secHead("tag", "Por categoria", "Folhas e blocos em cada categoria")}
              <div class="graf-bars">
                ${st.porCategoria.map(
                  (c) => html`<button type="button" class="graf-bar-row" @click=${() => abrirCat(c.id)}>
                    <div class="graf-bar-top">
                      <span class="graf-bar-name"><i class="graf-dot" style=${`background:${corHex(c.cor)}`}></i><span>${c.nome}</span></span>
                      <span class="graf-bar-val"><b>${c.folhas}</b> ${c.folhas === 1 ? "folha" : "folhas"} · ${plural(c.blocos, "bloco", "blocos")}</span>
                    </div>
                    <div class="graf-track"><span class="graf-fill" style=${`width:${Math.round(((c.folhas || c.blocos) / maxCat) * 100)}%;background:${corHex(c.cor)}`}></span></div>
                  </button>`,
                )}
              </div>
            </div>`
          : nothing}

        <div class="panel" id="mg-blocos">
          ${host._secHead("notebook-text", "Maiores blocos", "Por quantidade de folhas")}
          ${st.maioresBlocos.length
            ? html`<div class="graf-bars">
                ${st.maioresBlocos.map(
                  (b) => html`<button type="button" class="graf-bar-row" @click=${() => host._go(`/bloco/${b.id}`)}>
                    <div class="graf-bar-top">
                      <span class="graf-bar-name"><i class="graf-dot" style=${`background:${corHex(b.cor)}`}></i><span>${b.nome}</span></span>
                      <span class="graf-bar-val"><b>${b.folhas}</b> ${b.folhas === 1 ? "folha" : "folhas"}</span>
                    </div>
                    <div class="graf-track"><span class="graf-fill" style=${`width:${Math.round((b.folhas / maxBloco) * 100)}%;background:${corHex(b.cor)}`}></span></div>
                  </button>`,
                )}
              </div>`
            : html`<p class="graf-empty">Nenhum bloco ainda.</p>`}
        </div>

        <div class="panel" id="mg-checks">
          ${host._secHead("list-checks", "Checklists", "Progresso das caixas de marcar por bloco")}
          ${st.checklists.length
            ? html`<div class="graf-bars">
                ${st.checklists.map(
                  (c) => html`<button type="button" class="graf-bar-row" @click=${() => host._go(`/bloco/${c.id}`)}>
                    <div class="graf-bar-top">
                      <span class="graf-bar-name"><i class="graf-dot" style=${`background:${corHex(c.cor)}`}></i><span>${c.nome}</span></span>
                      <span class="graf-bar-val"><b>${c.feitos}/${c.total}</b> · ${c.pct}%</span>
                    </div>
                    <div class="graf-track"><span class="graf-fill" style=${`width:${c.pct}%;background:${corHex(c.cor)}`}></span></div>
                  </button>`,
                )}
              </div>`
            : html`<p class="graf-empty">Nenhuma lista com caixas de marcar.</p>`}
        </div>

        <div class="panel" id="mg-horarios">
          ${host._secHead("clock", "Abre sozinho por período", "Blocos e folhas ligados a horários do dia")}
          ${st.horarios.some((h) => h.entradas > 0)
            ? html`<div class="graf-bars">
                ${st.horarios.map(
                  (h) => html`<div class="graf-bar-row">
                    <div class="graf-bar-top">
                      <span class="graf-bar-name"><span>${h.label}</span></span>
                      <span class="graf-bar-val"><b>${h.entradas}</b> ${h.entradas === 1 ? "horário" : "horários"} · ${plural(h.blocos, "bloco", "blocos")}</span>
                    </div>
                    <div class="graf-track"><span class="graf-fill" style=${`width:${h.entradas ? Math.round((h.entradas / maxHor) * 100) : 0}%;background:var(--rv-accent-ink)`}></span></div>
                  </div>`,
                )}
              </div>`
            : html`<p class="graf-empty">Nenhum bloco ou folha com horário automático.</p>`}
        </div>

        ${ownersOn && st.porPessoa.length > 1
          ? html`<div class="panel" id="mg-pessoas">
              ${host._secHead("users", "Por pessoa", "Blocos da casa e de cada pessoa")}
              <div class="graf-bars">
                ${st.porPessoa.map(
                  (p) => html`<div class="graf-bar-row">
                    <div class="graf-bar-top">
                      <span class="graf-bar-name"><span>${p.nome}</span></span>
                      <span class="graf-bar-val"><b>${p.folhas}</b> ${p.folhas === 1 ? "folha" : "folhas"} · ${plural(p.blocos, "bloco", "blocos")}</span>
                    </div>
                    <div class="graf-track"><span class="graf-fill" style=${`width:${Math.round(((p.folhas || p.blocos) / maxPes) * 100)}%;background:var(--rv-accent-ink)`}></span></div>
                  </div>`,
                )}
              </div>
            </div>`
          : nothing}

        ${st.parados.length
          ? html`<div class="panel" id="mg-parados">
              ${host._secHead("archive", "Sem mexer há mais tempo", "Blocos ativos há 30 dias ou mais sem edição")}
              <div class="graf-bars">
                ${st.parados.map(
                  (p) => html`<button type="button" class="graf-bar-row" @click=${() => host._go(`/bloco/${p.id}`)}>
                    <div class="graf-bar-top">
                      <span class="graf-bar-name"><i class="graf-dot" style=${`background:${corHex(p.cor)}`}></i><span>${p.nome}</span></span>
                      <span class="graf-bar-val">há <b>${p.dias}</b> dias</span>
                    </div>
                    <div class="graf-track"><span class="graf-fill" style=${`width:${Math.round((p.dias / maxPar) * 100)}%;background:${corHex(p.cor)}`}></span></div>
                  </button>`,
                )}
              </div>
            </div>`
          : nothing}
      </div>
    </section>
  `;
}
