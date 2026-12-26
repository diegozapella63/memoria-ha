// 1.132.0 (a ideia ME-N03, "Foto dentro da folha"): a foto entra na folha onde está o cursor, tirada na hora ou escolhida, e um toque
// abre em tela cheia. No texto fica só a marca [Foto <id>] (lib/links.js); os arquivos ficam no servidor (lib/fotos.js).
import { html, nothing, unsafeSVG } from "../vendor/lit-all.min.js";
import { ICONS } from "./icons.js";
import { newId, prepareImage } from "./util.js";
import { marcaDaFoto } from "../../memoria/rootfs/app/lib/links.js";
import { poeFotos, tiraFoto } from "../../memoria/rootfs/app/lib/writing.js";

const icon = (name, cls = "") =>
  html`<svg class="i ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${unsafeSVG(ICONS[name])}</svg>`;

/** O lado maior de uma foto guardada: a letra de uma receita à mão se lê, e cada uma fica com uns 500 KB. */
export const LADO_DA_FOTO = 1600;
const MAX_DE_UMA_VEZ = 6; // o mesmo da câmera

export const FotosMixin = (Base) =>
  class extends Base {
    // ------------------------------------------------------------ pôr

    /** Onde a foto entra: a folha aberta e o lugar do cursor nela. */
    _lugarDaFoto() {
      const ta = this._inkReady();
      return { ...this._pad, pos: ta ? this._absOf(ta, ta.selectionStart) : Infinity };
    }

    _tirarFotoDaFolha() {
      const folha = this._lugarDaFoto();
      this._wpop = "";
      this._inkDone(); // o teclado desce: a câmera usa a tela toda
      return this._openCamera({ folha });
    }

    _escolherFotoDaFolha(folha = this._lugarDaFoto()) {
      this._wpop = "";
      this._inkDone();
      const input = document.createElement("input");
      input.type = "file";
      input.accept = "image/*";
      input.multiple = !this._isHaAndroid(); // o app do Android perde as escolhidas quando são várias
      input.style.display = "none";
      input.addEventListener("cancel", () => input.remove());
      input.addEventListener("change", async () => {
        const files = [...(input.files || [])].slice(0, MAX_DE_UMA_VEZ);
        input.remove();
        if (!files.length) return;
        this._showToast("Preparando a foto…");
        const fotos = [];
        for (const f of files) fotos.push(await prepareImage(f, LADO_DA_FOTO));
        await this._poeFotosNaFolha(fotos, folha);
      });
      document.body.appendChild(input);
      input.click();
    }

    /** Guarda as fotos no servidor e põe as marcas na folha; a que não foi diz por quê. */
    async _poeFotosNaFolha(fotos, folha) {
      const ids = [];
      let falhou = "";
      for (const f of fotos) {
        try {
          if (!falhou) ids.push((await this.api.mandaFoto(f.blob)).id);
        } catch (err) {
          falhou = err.message;
        }
        URL.revokeObjectURL(f.url);
      }
      const page = folha.page === "new" ? null : this._page(folha.page);
      if (ids.length && (folha.page !== "new" ? !page : !this._block(folha.block))) return this._showToast("A folha foi apagada enquanto a foto chegava.");
      if (ids.length) {
        const now = Date.now();
        const nova = page || { id: newId(), block: folha.block, text: "", times: [], created: now, updated: now };
        this._putPage({ ...nova, text: poeFotos(nova.text, folha.pos, ids) });
        this._queueSave(nova.id, 0);
        if (!page && this._pad && this._pad.block === folha.block && this._pad.page === "new") this._pad = { ...this._pad, page: nova.id };
        this._haptic("success");
      }
      if (falhou) this._showToast(`Não consegui guardar a foto: ${falhou}`);
      else this._showToast(ids.length > 1 ? `${ids.length} fotos na folha` : "Foto na folha");
    }

    // ------------------------------------------------------------ na folha

    /** A foto no lugar da marca dela. O espaço é sempre o mesmo (7 linhas), então a folha não pula quando a foto chega. */
    _fotoNaFolha(id, at, live) {
      return html`<button type="button" class="foto-folha foto-${id.slice(-1)}" data-o=${at} tabindex=${live ? "0" : "-1"} aria-label="Abrir a foto" @click=${(e) => this._abreFoto(e, id)}><img src=${this.api.fotoUrl(id)} alt="" decoding="async" @error=${(e) => e.target.parentElement.classList.add("falta")} /><span>Foto não encontrada</span></button>`;
    }

    _abreFoto(e, id) {
      e.stopPropagation();
      if (e.currentTarget.classList.contains("falta") && this._fullOn()) return;
      this._foto = { id, falta: e.currentTarget.classList.contains("falta"), de: e.currentTarget };
      try {
        history.pushState({ ...(history.state || {}), rvFoto: true }, "");
      } catch (err) {
        /* sem o histórico, o Fechar e o Esc bastam */
      }
      this.updateComplete.then(() => {
        const x = this.renderRoot.querySelector(".foto-tela .cam-btn");
        if (x) x.focus({ preventScroll: true });
      });
    }

    async _fechaFoto(doVoltar = false) {
      if (!this._foto) return;
      const { de } = this._foto;
      this._foto = null;
      if (!doVoltar) await this._popEntry("rvFoto");
      await this.updateComplete;
      if (de && de.isConnected) de.focus({ preventScroll: true });
    }

    /** O botão que põe também tira: a foto sai da folha, com o Desfazer. */
    async _tiraFotoDaFolha() {
      const { id } = this._foto;
      const tem = (p) => p && p.text.includes(marcaDaFoto(id));
      const aberta = this._pad && this._page(this._pad.page);
      const page = tem(aberta) ? aberta : this._data.pages.find(tem);
      await this._fechaFoto();
      if (!page) return;
      const text = tiraFoto(page.text, id);
      this._putPage({ ...page, text });
      this._queueSave(page.id, 0);
      this._haptic("light");
      this._showToast("Foto tirada da folha", { label: "Desfazer", run: () => this._voltaTexto(page.id, page.text, text, "Foto de volta na folha") });
    }

    /** A foto por cima de tudo: um toque nela, o Fechar, o Esc ou o Voltar do celular fecham. */
    _renderFoto() {
      const f = this._foto;
      if (!f) return nothing;
      const tecla = (e) => {
        if (e.key === "Escape" || e.key === "ArrowLeft" || e.key === "ArrowRight") e.stopPropagation(); // na Tela cheia, elas mexem na folha
        if (e.key === "Escape") this._fechaFoto();
      };
      return html`<div class="foto-tela" role="dialog" aria-modal="true" aria-label="Foto" tabindex="-1" @keydown=${tecla} @click=${() => this._fechaFoto()}>
        ${f.falta ? html`<p>Esta foto não está mais guardada.</p>` : html`<img src=${this.api.fotoUrl(f.id)} alt="Foto da folha" decoding="async" />`}
        <button class="cam-btn" @click=${(e) => (e.stopPropagation(), this._fechaFoto())} aria-label="Fechar">${icon("x")}</button>
        ${this._fullOn()
          ? nothing
          : html`<button class="btn foto-tirar" @click=${(e) => (e.stopPropagation(), this._tiraFotoDaFolha())}>${icon("trash")}Tirar da folha</button>`}
      </div>`;
    }
  };

export const fotosStyles = `
  /* 224 px são 7 linhas da folha: o texto de baixo continua em cima das linhas */
  .foto-folha {
    display: inline-block;
    position: relative;
    height: 224px;
    max-width: 100%;
    margin: 0;
    padding: 6px 8px 6px 0;
    border: 0;
    background: none;
    vertical-align: bottom;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .foto-h {
    width: 300px;
  }
  .foto-v {
    width: 170px;
  }
  .foto-q {
    width: 226px;
  }
  .foto-folha img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 10px;
    background: var(--rule);
  }
  .foto-folha:focus-visible {
    outline: 0;
  }
  .foto-folha:focus-visible img {
    outline: 2px solid var(--rv-accent-ink);
    outline-offset: 2px;
  }
  .foto-folha > span {
    display: none;
  }
  .foto-folha.falta img {
    display: none;
  }
  .foto-folha.falta > span {
    height: 100%;
    display: grid;
    place-items: center;
    padding: 12px;
    border: 1.5px dashed var(--ink-soft);
    border-radius: 10px;
    color: var(--ink-soft);
    font: 400 15px/1.4 var(--rv-body);
    text-align: center;
  }
  .foto-tela {
    position: fixed;
    inset: 0;
    z-index: 70;
    display: grid;
    place-items: center;
    padding: 12px;
    background: rgba(0, 0, 0, 0.92);
    outline: 0;
  }
  .foto-tela img {
    max-width: 100%;
    max-height: calc(100vh - 24px);
    max-height: calc(100dvh - 24px);
    object-fit: contain;
    border-radius: 8px;
  }
  .foto-tela p {
    margin: 0;
    color: #fff;
    font-size: 16px;
    text-align: center;
  }
  .foto-tela .cam-btn {
    position: absolute;
    top: 12px;
    right: 12px;
    background: rgba(0, 0, 0, 0.6);
  }
  .foto-tela .foto-tirar {
    position: absolute;
    bottom: calc(20px + env(safe-area-inset-bottom, 0px));
    left: 50%;
    transform: translateX(-50%);
    border-color: rgba(255, 255, 255, 0.55);
    background: rgba(0, 0, 0, 0.6);
    color: #fff;
  }
`;
