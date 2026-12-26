// 1.130.0 (a ideia ME-N01, aprovada pelo dono em 26/12: "as ideias do memoria pode colocar na fila também, pode fazer toas"): o ⋯ da
// folha › Pôr na lista de compras. Os itens da folha (lib/ingredientes.js), cada um com o círculo e o nome para corrigir, vão para a
// lista do EconomIA. O que já está nela ou foi comprado há poucos dias vem desmarcado.
import { html, nothing, unsafeSVG } from "../vendor/lit-all.min.js";
import { ICONS } from "./icons.js";
import { plural } from "./util.js";
import { deNovo } from "./busca.js";
import { itensDaSemana } from "../../memoria/rootfs/app/lib/cardapio.js";
import { comOQueTem, itensDaFolha } from "../../memoria/rootfs/app/lib/ingredientes.js";

const icon = (name) =>
  html`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${unsafeSVG(ICONS[name])}</svg>`;
const maiuscula = (s) => s && s[0].toUpperCase() + s.slice(1);

export const ComprasMixin = (Base) =>
  class extends Base {
    /** A linha do ⋯ aparece: o EconomIA aceita os itens daqui e a folha tem o que comprar. */
    _temCompras(page) {
      return this._compras === true && itensDaFolha(page.text).length > 0;
    }

    _openCompras(id) {
      const page = this._page(id);
      return page ? this._abreCompras(id, itensDaFolha(page.text)) : this._closeSheet();
    }

    /** 1.131.0: o Pôr tudo na lista do Cardápio da semana: os ingredientes de todas as receitas dos próximos dias. */
    _openComprasDaSemana(b) {
      return this._abreCompras(`semana:${b.id}`, itensDaSemana(this._data, b, this._hoje()));
    }

    _abreCompras(de, itens) {
      this._openSubSheet("compras", { page: de, da_folha: itens, itens: null, error: null });
      return this._lerCompras();
    }

    async _lerCompras() {
      const { page, da_folha } = this._form;
      const aberta = () => this._sheet === "compras" && this._form.page === page;
      try {
        const { itens } = await this.api.comprasSaber(da_folha.map((i) => i.nome));
        if (aberta()) this._setForm({ itens: comOQueTem(da_folha, itens), error: null });
      } catch (err) {
        if (aberta()) this._setForm({ error: this._porqueCompras(err) });
      }
    }

    /** O que o servidor disse do EconomIA; sem o servidor, o motivo de sempre. */
    _porqueCompras(err) {
      return String(err.code || "").startsWith("economia") ? err.message : this._porqueNaoVeio(err);
    }

    _compraMuda(n, muda) {
      this._setForm({ itens: this._form.itens.map((x, i) => (i === n ? { ...x, ...muda } : x)) });
    }

    async _porNaLista() {
      const f = this._form;
      if (f.busy || !f.itens) return;
      const nomes = f.itens.filter((i) => i.on).map((i) => i.nome.trim()).filter((n) => n.length > 1);
      if (!nomes.length) return this._showToast("Marque pelo menos um item.");
      this._setForm({ busy: true });
      try {
        const { postos, novos, lista } = await this.api.comprasPor(nomes);
        this._closeSheet();
        this._haptic("success");
        const onde = lista ? `na lista ${lista}` : "na lista de compras";
        if (!postos.length) this._showToast(nomes.length === 1 ? `O item já estava ${onde}` : `Os itens já estavam ${onde}`);
        else this._showToast(`${plural(postos.length, "item posto", "itens postos")} ${onde}`, novos.length ? { label: "Desfazer", run: () => this._tiraDaLista(novos) } : null);
      } catch (err) {
        if (this._sheet === "compras") this._setForm({ busy: false });
        this._showToast(this._porqueCompras(err));
      }
    }

    async _tiraDaLista(nomes) {
      try {
        await this.api.comprasTirar(nomes);
        this._showToast(nomes.length === 1 ? "Item fora da lista de compras" : "Itens fora da lista de compras");
      } catch (err) {
        this._showToast(this._porqueCompras(err));
      }
    }

    _renderCompras() {
      const f = this._form;
      const n = (f.itens || []).filter((i) => i.on).length;
      return html`
        ${this._sheetHead("Pôr na lista de compras", null, "shopping-cart")}
        ${f.error
          ? deNovo(f.error, () => (this._setForm({ error: null }), this._lerCompras()))
          : !f.itens
            ? html`<div class="imp-loading"><span class="spin">${icon("loader-circle")}</span><span>Carregando…</span></div>`
            : html`<p class="sheet-note top">Confira o nome de cada produto. A quantidade não vai.</p>
                <div class="compras">${f.itens.map((i, k) => this._renderCompra(i, k))}</div>
                <div class="sheet-actions">
                  <button class="btn outline" @click=${() => this._sheetBack()}>${icon("x")}Cancelar</button>
                  <button class="btn primary" ?disabled=${f.busy} @click=${() => this._porNaLista()}>${icon("plus")}${f.busy ? "Pondo…" : n ? `Pôr ${plural(n, "item", "itens")}` : "Pôr na lista"}</button>
                </div>`}
      `;
    }

    _renderCompra(i, k) {
      const embaixo = maiuscula([i.linha.toLowerCase() === i.nome.toLowerCase() ? "" : i.linha, i.diz].filter(Boolean).join(" · "));
      return html`<div class="field compra ${i.on ? "" : "off"}">
        <button class="compra-marca" role="checkbox" aria-checked=${i.on ? "true" : "false"} aria-label=${i.nome || i.linha} @click=${() => this._compraMuda(k, { on: !i.on })}><span class="sel-mark ${i.on ? "on" : ""}">${i.on ? icon("check") : nothing}</span></button>
        <div class="compra-txt">
          <input type="text" maxlength="120" autocomplete="off" aria-label="Nome do produto de ${i.linha}" .value=${i.nome} @input=${(e) => this._compraMuda(k, { nome: e.target.value, on: true, diz: "" })} />
          ${embaixo ? html`<span class="field-hint">${embaixo}</span>` : nothing}
        </div>
      </div>`;
    }
  };

export const comprasStyles = `
  .compras { display: grid; gap: 12px; }
  .sheet .field.compra { flex-direction: row; align-items: flex-start; gap: 4px; margin: 0; }
  .compra-marca { flex: none; display: grid; place-items: center; width: 44px; height: 50px; margin-left: -9px; padding: 0; border: 0; background: none; cursor: pointer; }
  .compra-txt { flex: 1; min-width: 0; }
  .compra-txt > input { width: 100%; }
  .compra-txt > .field-hint { display: block; margin: 4px 2px 0; overflow-wrap: anywhere; }
  .compra.off .compra-txt > input { color: var(--rv-muted); }
  .compras + .sheet-actions { margin-top: 18px; }
  @media (min-width: 1000px) { .compras { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 24px; } }
`;
