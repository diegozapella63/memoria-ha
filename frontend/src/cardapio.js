// 1.131.0 (a ideia ME-N04, "O jantar da semana"): num bloco com a opção Cardápio da semana, o que vai em cada um dos próximos 7 dias:
// uma folha do bloco (a receita) ou um texto curto (Outro). O Agora e a Tela cheia mostram o de hoje, e o Pôr tudo na lista leva os
// ingredientes da semana ao EconomIA (compras.js). As contas são do lib/cardapio.js, iguais no servidor.
import { html, nothing, unsafeSVG } from "../vendor/lit-all.min.js";
import { ICONS } from "./icons.js";
import { enterKey, fold, ymd } from "./util.js";
import { comCardapio, deHoje, itensDaSemana, MAX_TXT, nomeDaFolha, noDia, semana } from "../../memoria/rootfs/app/lib/cardapio.js";

const icon = (name, cls = "") =>
  html`<svg class="i ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${unsafeSVG(ICONS[name])}</svg>`;
/** Com mais folhas que isto, a escolha do dia tem o Procurar. */
const PROCURA = 12;

export const CardapioMixin = (Base) =>
  class extends Base {
    _hoje() {
      return new Date(this._now);
    }

    /** No Agora e na Tela cheia: o de hoje, de cada bloco com cardápio desta pessoa; o toque abre a receita. */
    _renderHojeNoAgora() {
      return this._linhasDeHoje(comCardapio(this._data).filter((b) => this._mine(b)));
    }

    /** No bloco com cardápio: o botão da semana, com o de hoje; na Tela cheia, só o de hoje. */
    _renderCardapioDoBloco(b) {
      if (b.cardapio !== true || b.archived) return nothing;
      if (this._fullOn()) return this._linhasDeHoje([b]);
      const x = noDia(this._data, b, ymd(this._hoje()));
      return html`<button class="btn outline cardapio-hoje" @click=${() => this._openCardapio(b.id)}>${icon("utensils")}<span>${x ? html`Hoje: <b>${x.nome}</b>` : "Cardápio da semana"}</span></button>`;
    }

    _linhasDeHoje(blocos) {
      const itens = deHoje(this._data, blocos, ymd(this._hoje()));
      if (!itens.length) return nothing;
      return html`<div class="cardapio-linhas">${itens.map(
        (x) => html`<button class="btn outline cardapio-hoje" @click=${() => (x.page ? this._openPage(x.bloco.id, x.page) : this._fullOn() || this._openCardapio(x.bloco.id))}>${icon("utensils")}<span>${x.rotulo}: <b>${x.nome}</b></span></button>`,
      )}</div>`;
    }

    _openCardapio(id) {
      this._haptic("light");
      this._openSheet("cardapio", { bloco: id });
    }

    _renderCardapio() {
      const b = this._block(this._form.bloco);
      if (!b) return this._sheetHead("Cardápio da semana");
      const dias = semana(this._hoje());
      const compras = this._compras === true && itensDaSemana(this._data, b, this._hoje()).length > 0;
      return html`
        ${this._sheetHead("Cardápio da semana", null, "utensils")}
        <div class="cardapio-dias">
          ${dias.map(({ dia, nome }) => {
            const x = noDia(this._data, b, dia);
            return html`<button class="menu-row op-dica" @click=${() => this._openCardapioDia(b.id, dia, nome)}><span class="op-txt"><b>${nome}</b><small>${x ? x.nome : "Nada escolhido"}</small></span>${icon("chevron-right", "seta")}</button>`;
          })}
        </div>
        ${compras ? html`<div class="sheet-actions"><button class="btn primary" @click=${() => this._openComprasDaSemana(b)}>${icon("shopping-cart")}Pôr tudo na lista</button></div>` : nothing}
      `;
    }

    _openCardapioDia(bloco, dia, nome) {
      const x = ((this._block(bloco) || {}).menu || {})[dia] || {};
      this._openSubSheet("cardapiodia", { bloco, dia, nome, q: "", txt: x.txt || "" });
    }

    /** Guarda a escolha do dia (x: {page}, {txt} ou null, que tira) e volta para a semana; o Desfazer põe a de antes. */
    async _poeNoDia(x) {
      const f = this._form;
      if (f.busy) return;
      const antes = ((this._block(f.bloco) || {}).menu || {})[f.dia] || null;
      this._setForm({ busy: true });
      try {
        await this._guardaDia(f.bloco, f.dia, x);
        this._haptic("light");
        if (this._sheet === "cardapiodia") this._sheetBack();
        if (!x) this._showToast(`${f.nome}: nada escolhido`, { label: "Desfazer", run: () => this._guardaDia(f.bloco, f.dia, antes).catch((err) => this._showToast(this._porqueNaoVeio(err))) });
      } catch (err) {
        if (this._sheet === "cardapiodia") this._setForm({ busy: false });
        this._showToast(this._porqueNaoVeio(err));
      }
    }

    async _guardaDia(bloco, dia, x) {
      const block = await this.api.cardapioDia(bloco, dia, x);
      this._onEvent({ kind: "block", block });
    }

    _renderCardapioDia() {
      const f = this._form;
      const b = this._block(f.bloco);
      if (!b) return this._sheetHead(f.nome);
      const x = (b.menu || {})[f.dia] || {};
      const folhas = this._pagesOf(b.id).map((p) => ({ id: p.id, nome: nomeDaFolha(p) })).filter((p) => p.nome).sort((p, q) => p.nome.localeCompare(q.nome, "pt-BR"));
      const busca = fold(f.q.trim());
      const vistas = busca ? folhas.filter((p) => fold(p.nome).includes(busca)) : folhas;
      const usa = () => {
        const txt = f.txt.trim();
        if (txt) this._poeNoDia({ txt });
        else if (x.txt) this._poeNoDia(null);
        else if (x.page) this._sheetBack();
        else this._showToast("Escreva o que vai nesse dia.");
      };
      return html`
        ${this._sheetHead(f.nome, null, "utensils")}
        ${folhas.length > PROCURA
          ? html`<label class="search-box">${icon("search")}<input type="search" placeholder="Procurar" .value=${f.q} @input=${(e) => this._setForm({ q: e.target.value })} enterkeyhint="search" aria-label="Procurar a folha" />${f.q ? html`<button class="icon-btn" @click=${() => this._setForm({ q: "" })} aria-label="Limpar">${icon("x")}</button>` : nothing}</label>`
          : nothing}
        ${!folhas.length
          ? html`<p class="sheet-note top">Nenhuma folha escrita neste bloco.</p>`
          : !vistas.length
            ? html`<p class="sheet-note top">Nenhuma folha com «${f.q.trim()}».</p>`
            : html`<div class="chip-row grid cardapio-folhas" role="group" aria-label="Folhas do bloco">${vistas.map(
                (p) => html`<button class="pick ${x.page === p.id ? "on" : ""}" aria-pressed=${x.page === p.id ? "true" : "false"} ?disabled=${f.busy} @click=${() => this._poeNoDia(x.page === p.id ? null : { page: p.id })}><span>${p.nome}</span></button>`,
              )}</div>`}
        <label class="field cardapio-outro">
          <span class="flabel">${icon("pencil", "lbl-ic")}Outro</span>
          <input type="text" maxlength=${MAX_TXT} .value=${f.txt} placeholder="Ex.: Pizza, sobras" @input=${(e) => this._setForm({ txt: e.target.value })} @keydown=${(e) => enterKey(e) && usa()} />
        </label>
        <div class="sheet-actions">
          <button class="btn outline" @click=${() => this._sheetBack()}>${icon("x")}Cancelar</button>
          <button class="btn primary" ?disabled=${f.busy} @click=${usa}>${icon("check")}Salvar</button>
        </div>
      `;
    }
  };

export const cardapioStyles = `
  .cardapio-hoje { width: 100%; margin: 0 0 12px; }
  .cardapio-hoje > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .cardapio-hoje b { font-weight: 600; }
  .cardapio-linhas { display: grid; gap: 8px; margin-bottom: 12px; }
  .cardapio-linhas > .cardapio-hoje { margin: 0; }
  .cardapio-dias > .menu-row + .menu-row { border-top: 1px solid var(--rv-line); }
  .cardapio-dias .op-txt { flex: 1; min-width: 0; }
  .cardapio-dias .op-txt > small { overflow-wrap: anywhere; }
  .cardapio-dias .seta { align-self: center; color: var(--rv-muted); }
  .cardapio-dias + .sheet-actions { margin-top: 18px; }
  .sheet > .search-box:has(+ .cardapio-folhas, + .sheet-note) { margin-bottom: 12px; }
  .cardapio-outro { margin-top: 18px; }
  @media (min-width: 1000px) {
    .cardapio-linhas { grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); }
    .cardapio-dias { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 24px; }
    .cardapio-dias > .menu-row:nth-child(2) { border-top: 0; }
  }
  .page:has(> .cardapio-linhas) > .pad { --page-h: clamp(358px, calc(100vh - 392px), 980px); }
  :host([full]) .cardapio-hoje { font-size: 20px; }
  :host([full]) .page:has(> .cardapio-linhas) > .pad { --page-h: clamp(420px, calc(100vh - 262px), 1600px); }
  :host([full]) .page:has(> .cardapio-linhas) > .pad.tall { --page-h: clamp(420px, calc(100vh - 212px), 1600px); }
`;
