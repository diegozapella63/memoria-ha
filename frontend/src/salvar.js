// As folhas: escrever, salvar e não perder nada (1.119.0; antes, no memoria-app.js). O que a pessoa escreve vai ao servidor 0,6 s
// depois da última letra, com o texto de onde ela partiu: se outra pessoa mudou outras linhas, o servidor junta
// (lib/juntar.js); se mudou a mesma linha, a versão daqui vira uma folha nova, e quem está escrevendo continua nela. Marcar uma
// caixa manda só a linha. Sem conexão, o texto fica guardado neste aparelho e vai quando ela volta ou quando o app abre de
// novo. Uma folha ou um bloco apagado em outro aparelho não leva junto o que foi escrito aqui.
import { juntar, levaCursor } from "../../memoria/rootfs/app/lib/juntar.js";
import { MAX_TEXT, checkOf, dividirTexto, toggleCheck, uncheckAll } from "../../memoria/rootfs/app/lib/writing.js";
import { byCreated, naoDeu, newId } from "./util.js";

const SAVE_DELAY = 600;
const FOLHA_SAIU = "Esta folha foi apagada em outro aparelho.";
const BLOCO_SAIU = "Este bloco foi apagado em outro aparelho.";
const VIROU = "O que você escreveu virou uma folha nova.";
const MUDOU = "Esta folha mudou em outro aparelho. Sua versão virou uma folha nova.";
const NAO_APAGOU = "Sem conexão: a folha não foi apagada";
/** Importar, restaurar ou começar do zero em outro aparelho, com algo escrito aqui e não salvo. */
export const TUDO_TROCADO = `Os dados do MemorIA foram trocados em outro aparelho. ${VIROU}`;

/** O que falta salvar, neste aparelho: {id da folha: {block, text, times, dur, created, base, antes, foi}}. */
export const NAO_SALVO_KEY = "memoria.nao-salvo";

function guardadas() {
  try {
    const v = JSON.parse(localStorage.getItem(NAO_SALVO_KEY) || "{}");
    return v && typeof v === "object" ? v : {};
  } catch (e) {
    return {};
  }
}

function gravaGuardadas(todas) {
  try {
    if (Object.keys(todas).length) localStorage.setItem(NAO_SALVO_KEY, JSON.stringify(todas));
    else localStorage.removeItem(NAO_SALVO_KEY);
  } catch (e) {
    /* navegação anônima ou sem espaço */
  }
}

export const SalvarMixin = (Base) =>
  class extends Base {
    constructor() {
      super();
      this._saving = new Map(); // id da folha -> {timer, inflight: quantos pedidos no ar, dirty, sentText, caixas: são só caixas}
      this._base = new Map(); // id da folha -> o `updated` que o servidor confirmou por último
      this._antes = new Map(); // id da folha -> o texto que ele confirmou: de onde a escrita daqui partiu
      this._dropped = new Set(); // as folhas apagadas aqui: um eco atrasado não as traz de volta
      this._aReler = false; // a conexão caiu, e os dados do servidor não foram lidos de novo
    }

    /** O que o servidor tem desta folha: é daí que o próximo salvar parte. */
    _confirma(p) {
      this._base.set(p.id, p.updated);
      this._antes.set(p.id, p.text);
    }

    /** Nada mais a salvar desta folha. */
    _larga(id) {
      const s = this._saving.get(id);
      if (s) clearTimeout(s.timer);
      this._saving.delete(id);
      this._base.delete(id);
      this._antes.delete(id);
      this._esqueceAqui(id);
    }

    _isDirty(id) {
      const s = this._saving.get(id);
      return !!(s && (s.dirty || s.inflight || s.timer));
    }

    /** As folhas com algo escrito aqui que o servidor não tem (uma caixa marcada não conta como escrito). */
    _porSalvar(vale = () => true) {
      return [...this._saving.keys()]
        .map((id) => this._page(id))
        .filter((p) => p && vale(p) && this._isDirty(p.id) && p.text.trim() && uncheckAll(p.text) !== uncheckAll(this._antes.get(p.id)));
    }

    /** Com conexão e com os dados do servidor já lidos: o que foi antes de ela cair pode ter chegado, e só a leitura diz. */
    _podeMandar() {
      return this._online && !this._aReler;
    }

    // ------------------------------------------------------------ guardado neste aparelho

    _guardaAqui(id) {
      const p = this._page(id);
      if (!p) return;
      const s = this._saving.get(id);
      const daqui = { block: p.block, text: p.text, times: p.times || [], dur: p.dur || 0, created: p.created };
      if (this._base.has(id)) Object.assign(daqui, { base: this._base.get(id), antes: this._antes.get(id) });
      if (s && s.sentText != null) daqui.foi = s.sentText;
      gravaGuardadas({ ...guardadas(), [id]: daqui });
    }

    _esqueceAqui(id) {
      const todas = guardadas();
      if (!(id in todas)) return;
      delete todas[id];
      gravaGuardadas(todas);
    }

    /** A conexão caiu: o que não foi (ou foi e não teve resposta) fica guardado aqui. */
    _semServidor() {
      this._aReler = true;
      for (const id of this._saving.keys()) if (this._isDirty(id)) this._guardaAqui(id);
    }

    /** Ao abrir o app: o que ficou guardado neste aparelho (sem conexão, ou o app fechou antes) volta para a tela e vai ao servidor. */
    _mandaGuardadas() {
      for (const [id, g] of Object.entries(guardadas())) {
        if (this._saving.has(id)) continue; // já está sendo salva
        const p = this._page(id);
        if (!g || typeof g.text !== "string" || (p ? p.text === g.text : !g.text.trim())) {
          this._esqueceAqui(id);
          continue;
        }
        if (p) {
          // o último que foi chegou, e só a resposta se perdeu: parte dele (o _recebe já o confirmou); senão, do texto de antes
          if (p.text !== g.foi) {
            this._base.set(id, g.base || 0);
            this._antes.set(id, g.antes != null ? g.antes : g.foi);
          }
          this._putPage({ ...p, text: g.text });
          this._queueSave(id, 0);
          continue;
        }
        const minha = { id, block: g.block, text: g.text, times: g.times || [], created: g.created, updated: Date.now(), ...(g.dur ? { dur: g.dur } : {}) };
        if (g.base == null && this._block(g.block)) {
          this._putPage(minha); // escrita sem conexão: nunca chegou ao servidor
          this._queueSave(id, 0);
        } else {
          this._esqueceAqui(id);
          this._viraNova(minha, `${this._porque(minha)} ${VIROU}`);
        }
      }
    }

    // ------------------------------------------------------------ o que vem do servidor

    /** O editor com o foco (null: ninguém está escrevendo). */
    _inkFocado() {
      const ta = this.renderRoot && this.renderRoot.activeElement;
      return ta && ta.matches && ta.matches("textarea.ink") ? ta : null;
    }

    /** Põe na tela a folha que veio do servidor; quem está escrevendo nela continua com o cursor na mesma palavra. */
    _poeFolha(p) {
      const antes = this._page(p.id);
      const ta = antes && antes.text !== p.text && this._pad && this._pad.page === p.id ? this._inkFocado() : null;
      const [de, ate] = ta ? [ta.selectionStart, ta.selectionEnd].map((n) => levaCursor(antes.text, p.text, this._absOf(ta, n))) : [];
      this._putPage(p);
      if (!ta) return;
      if (this._spread()) {
        this._caretAbs = de; // o caderno aberto em duas páginas: o _measureSplit põe
        return;
      }
      const topo = ta.scrollTop;
      this.updateComplete.then(() => {
        if (this._inkFocado() !== ta) return;
        ta.setSelectionRange(de, ate);
        ta.scrollTop = topo;
      });
    }

    /** Os dados inteiros do servidor (ao abrir e a cada volta da conexão), com o que falta salvar daqui por cima. */
    _recebe(data) {
      this._aReler = false;
      const pages = data.pages.filter((p) => !this._dropped.has(p.id));
      const lugar = new Map(pages.map((p, i) => [p.id, i]));
      const blocos = new Set(data.blocks.map((b) => b.id));
      const minhas = [...this._saving.keys()].map((id) => this._page(id)).filter((p) => p && this._isDirty(p.id));
      const escritas = this._porSalvar();
      const aberta = this._pad && this._page(this._pad.page);
      const sairam = [];
      for (const p of pages) if (!this._isDirty(p.id)) this._confirma(p);
      for (const minha of minhas) {
        const i = lugar.get(minha.id);
        if (i == null) {
          if (this._base.has(minha.id) || !blocos.has(minha.block)) sairam.push(minha);
          else pages.push(minha);
          continue;
        }
        // o último que foi chegou, e só a resposta se perdeu com a conexão (antes, a folha virava duas): parte dele
        const la = pages[i];
        if (la.text === minha.text || la.text === this._saving.get(minha.id).sentText) this._confirma(la);
        pages[i] = { ...la, text: minha.text };
      }
      this._data = { ...data, pages };
      if (aberta && !sairam.includes(aberta) && !this._page(aberta.id)) sairam.push(aberta);
      for (const p of sairam) this._saiu(p, escritas.includes(p));
    }

    /** Tudo trocado (importar, restaurar, começar do zero, em qualquer aparelho): devolve o que falta salvar daqui. */
    _trocaTudo(data) {
      const escritas = this._porSalvar();
      for (const id of [...this._saving.keys()]) this._larga(id);
      this._dropped.clear();
      this._base.clear();
      this._antes.clear();
      for (const p of data.pages) this._confirma(p);
      this._data = data;
      return escritas.filter((p) => (this._page(p.id) || {}).text !== p.text);
    }

    /** Por que a folha saiu daqui: foi ela, ou o bloco inteiro. */
    _porque(p) {
      return this._block(p.block) ? FOLHA_SAIU : BLOCO_SAIU;
    }

    /** A folha apagada em outro aparelho. O que foi escrito aqui e não tinha ido vira uma folha nova. */
    _folhaSaiu(id) {
      const p = this._page(id);
      if (p && this._base.has(id)) this._saiu(p, this._porSalvar().includes(p));
    }

    _saiu(p, escrita) {
      const aberta = this._padAberto(p.id);
      const pos = aberta ? this._ondeEscreve() : null;
      const nova = escrita ? this._viraNova(p, `${this._porque(p)} ${VIROU}`, aberta ? { acao: null } : {}) : null;
      this._dropPageLocally(p.id);
      if (nova && aberta) this._continuaEm(nova, pos);
      else if (!escrita && aberta && p.text.trim()) this._showToast(this._porque(p));
    }

    /** O bloco apagado sai da tela com as folhas dele; apagado em outro aparelho, o que foi escrito aqui fica (`daqui`: por mim). */
    _tiraBloco(id, daqui = false) {
      const bloco = this._block(id);
      if (!bloco) return;
      const pad = this._pad && this._pad.block === id ? this._pad : null;
      const pos = this._ondeEscreve();
      const escritas = daqui ? [] : this._porSalvar((p) => p.block === id);
      const saem = this._data.pages.filter((p) => p.block === id);
      this._data = { ...this._data, blocks: this._data.blocks.filter((b) => b.id !== id), pages: this._data.pages.filter((p) => p.block !== id) };
      if (this._sheet === "block" && this._form && this._form.id === id) this._closeSheet(); // os ajustes dele, abertos aqui
      let segue = null;
      for (const p of escritas) {
        const aberta = !!pad && pad.page === p.id;
        const nova = this._viraNova(p, `${BLOCO_SAIU} ${VIROU}`, { bloco, ...(aberta ? { acao: null } : {}) });
        if (aberta) segue = nova;
      }
      for (const p of saem) this._larga(p.id);
      if (!pad) return;
      if (segue) return this._continuaEm(segue, pos);
      const tela = this._view().name;
      if (tela === "block") this._go("/blocos", true);
      else this._enterView();
      if (!daqui && !escritas.length && (tela === "block" || tela === "now")) this._showToast(BLOCO_SAIU);
    }

    /** O Desfazer do Apagar bloco, aqui ou em outro aparelho: ele volta com as folhas e o que estava marcado no Agora. */
    _voltaBloco({ block, pages, marks }) {
      const ids = new Set(pages.map((p) => p.id));
      for (const p of pages) {
        this._dropped.delete(p.id);
        this._confirma(p);
      }
      this._data = { ...this._data, pages: [...this._data.pages.filter((p) => !ids.has(p.id)), ...pages], marks: { ...(this._data.marks || {}), ...(marks || {}) } };
      this._putBlock(block);
    }

    // ------------------------------------------------------------ escrever e salvar

    _onInkText(text) {
      const pad = this._pad;
      if (!pad) return;
      this._lastTyped = Date.now();
      let page = pad.page !== "new" ? this._page(pad.page) : null;
      if (!page) {
        if (!text.trim()) return;
        const now = Date.now();
        page = { id: newId(), block: pad.block, text, times: [], created: now, updated: now };
        this._putPage(page);
        this._pad = { ...pad, page: page.id };
        if (this._editing === "new") this._editing = page.id; // still writing it: the editor stays (not the view of its boxes)
      } else {
        this._putPage({ ...page, text });
      }
      this._queueSave(page.id);
    }

    _queueSave(id, delay = SAVE_DELAY) {
      const p = this._page(id);
      if (p && p.text.length > MAX_TEXT) this._reparte(p);
      const s = this._saving.get(id) || { timer: null, inflight: 0, dirty: false };
      s.dirty = true;
      clearTimeout(s.timer);
      s.timer = setTimeout(() => this._flushSave(id), delay);
      this._saving.set(id, s);
      if (!this._podeMandar()) this._guardaAqui(id);
    }

    /**
     * O que passa do tamanho de uma folha segue em folhas novas, logo depois dela, cortado no fim de uma linha. Antes, um texto
     * comprido colado aparecia inteiro e o servidor recusava: parecia salvo.
     */
    _reparte(page) {
      const pos = this._padAberto(page.id) ? this._ondeEscreve() : null;
      const cortes = dividirTexto(page.text);
      // o lugar no bloco é a hora em que a folha nasceu: as partes, 1 ms depois uma da outra, e sempre antes da seguinte
      const seguinte = this._pagesOf(page.block).find((p) => byCreated(page, p) < 0);
      const passo = seguinte ? Math.min(1, (seguinte.created - page.created) / cortes.length) : 1;
      const partes = cortes.map(({ de, texto }, i) => ({
        de,
        folha: i ? { id: newId(), block: page.block, text: texto, times: [], created: page.created + i * passo, updated: Date.now() } : { ...page, text: texto },
      }));
      for (const x of partes) this._putPage(x.folha);
      for (const x of partes.slice(1)) this._queueSave(x.folha.id, 0);
      if (partes.length > 1) this._showToast(`O texto não cabe numa folha só: ficou em ${partes.length} folhas seguidas.`);
      if (pos == null) return;
      const onde = partes.findLast((x) => x.de <= pos);
      this._continuaEm(onde.folha, pos - onde.de);
    }

    async _flushSave(id) {
      const s = this._saving.get(id);
      if (!s) return;
      clearTimeout(s.timer);
      s.timer = null;
      if (!s.dirty) return;
      const page = this._page(id);
      if (!page) return this._larga(id);
      this._guardaAqui(id); // guardado aqui antes de ir: a conexão pode cair no caminho, e o app, fechar
      if (s.inflight || !this._podeMandar()) return;
      s.dirty = false;
      s.caixas = false;
      const folha = { id, text: page.text };
      if (this._base.has(id)) Object.assign(folha, { base: this._base.get(id), antes: this._antes.get(id) });
      else Object.assign(folha, { block: page.block, created: page.created, times: page.times || [], ...(page.dur ? { dur: page.dur } : {}) }); // nova, ou de volta pelo Desfazer: inteira
      await this._manda(id, s, () => this.api.savePage(folha));
    }

    /** Um pedido que muda o texto da folha (o texto inteiro, ou só uma caixa), e o que fazer com a resposta. */
    async _manda(id, s, pedido) {
      s.sentText = this._page(id).text;
      s.inflight++;
      let salva = null;
      let erro = null;
      try {
        salva = await pedido();
      } catch (err) {
        erro = err;
      }
      s.inflight--;
      if (this._saving.get(id) !== s) return; // a folha saiu, ou tudo foi trocado, enquanto a resposta vinha
      if (s.deleteAfter && !s.inflight) return this._apagaLa(id, s.deleteAfter, erro);
      if (erro && erro.code === "gone") {
        s.dirty = true; // não entrou
        return this._folhaSaiu(id);
      }
      if (erro && erro.code === "changed" && erro.page) {
        this._showToast(erro.message);
        salva = erro.page;
        erro = null;
      }
      if (s.inflight) return; // outra caixa no ar: a última resposta traz as duas
      if (erro && erro.code === "conflict" && erro.page) return this._resolveConflict(id, erro.page);
      if (erro) {
        s.dirty = true; // continua guardado aqui: vai com a próxima letra ou quando a conexão voltar
        this._guardaAqui(id);
        if (erro.code !== "disconnected") this._showToast(naoDeu("Não consegui salvar a folha", erro));
        return;
      }
      // o que foi escrito enquanto a resposta vinha se junta com ela (nela pode vir o que outra pessoa escreveu)
      const cur = this._page(id);
      const text = cur.text === s.sentText ? salva.text : juntar(s.sentText, cur.text, salva.text);
      if (text == null) return this._resolveConflict(id, salva);
      this._confirma(salva);
      s.sentText = null;
      this._poeFolha({ ...salva, text, times: cur.times, block: cur.block });
      if (text !== salva.text) {
        if (!s.timer) this._queueSave(id, 200);
        return;
      }
      clearTimeout(s.timer);
      this._saving.delete(id);
      this._esqueceAqui(id);
    }

    /** Ticks (or unticks) the box of a line, out of the editor: só a linha vai (duas pessoas na mesma lista não se atropelam). */
    async _tickLine(id, n) {
      const page = this._page(id);
      const linha = page ? page.text.split("\n")[n] : null;
      const c = linha == null ? null : checkOf(linha);
      if (!c) return;
      this._haptic("light");
      this._putPage({ ...page, text: toggleCheck(page.text, n) });
      const s = this._saving.get(id) || { timer: null, inflight: 0, dirty: false };
      // com texto daqui a salvar, a caixa vai com ele
      if (!this._podeMandar() || !this._base.has(id) || s.dirty || s.timer || (s.inflight && !s.caixas)) return this._queueSave(id, 300);
      s.caixas = true;
      this._saving.set(id, s);
      this._guardaAqui(id);
      await this._manda(id, s, () => this.api.checkLine(id, n, linha.slice(c.len), !c.done));
    }

    // ------------------------------------------------------------ nada se perde

    /** A folha está aberta no caderno à vista. */
    _padAberto(id) {
      return !!(this._pad && this._pad.page === id && ["block", "now"].includes(this._view().name));
    }

    /** A letra da folha em que está o cursor de quem escreve (null: ninguém está escrevendo). */
    _ondeEscreve() {
      const ta = this._inkFocado();
      return ta ? this._absOf(ta, ta.selectionStart) : null;
    }

    /** O caderno passa para a folha, e quem estava escrevendo continua nela, com o cursor na letra `pos`. */
    async _continuaEm(page, pos) {
      if (this._pad && this._pad.block === page.block) this._pad = { ...this._pad, page: page.id };
      else await this._openPage(page.block, page.id);
      if (pos == null) return;
      this._editing = page.id;
      if (this._spread()) this._caretAbs = pos; // o caderno aberto em duas páginas: o _measureSplit põe
      await this.updateComplete;
      const ta = this._inkFocado() || this.renderRoot.querySelector(".pad textarea.ink");
      if (!ta || this._spread()) return;
      if (ta !== this._inkFocado()) ta.focus({ preventScroll: true });
      ta.setSelectionRange(pos, pos);
      this._scrollToCaret(ta, pos);
    }

    /**
     * O texto de uma folha que não dá mais para salvar nela vira uma folha nova, no fim do mesmo bloco ou, se ele saiu, do
     * primeiro. acao: o botão do aviso (o de sempre abre a folha nova; null, nenhum); bloco: o que saiu.
     */
    _viraNova(p, aviso, { acao, bloco } = {}) {
      const casa = this._block(p.block) || this._blocks().find((b) => this._mine(b)) || this._blocks()[0];
      if (!casa) {
        // não sobrou bloco nenhum: um novo, com o nome e a cor do que saiu
        const { name = "Novo bloco", color, paper } = bloco || {};
        this.api
          .saveBlock({ name, color, paper })
          .then((b) => (this._putBlock(b), this._viraNova(p, aviso)))
          .catch(() => gravaGuardadas({ ...guardadas(), [p.id]: { block: "", text: p.text, created: p.created } })); // fica para a próxima vez que o app abrir
        return null;
      }
      const now = Date.now();
      const nova = { id: newId(), block: casa.id, text: p.text, times: [], created: now, updated: now };
      this._putPage(nova);
      this._queueSave(nova.id, 0);
      this._showToast(aviso, acao === undefined ? { label: "Ver", run: () => this._openPage(nova.block, nova.id) } : acao);
      return nova;
    }

    /** Outra pessoa mudou a mesma linha: ficam as duas versões, a de lá na folha e a daqui numa folha nova. */
    _resolveConflict(id, server) {
      const minha = this._page(id);
      const aberta = this._padAberto(id);
      const pos = aberta ? this._ondeEscreve() : null;
      this._larga(id);
      this._confirma(server);
      if (!minha.text.trim() || minha.text === server.text) return this._poeFolha(server);
      // quem está escrevendo continua na versão dele: as próximas letras não fazem outra cópia
      const acao = aberta ? { label: "Ver a outra", run: () => this._openPage(server.block, id) } : undefined;
      const nova = this._viraNova({ ...minha, block: server.block }, MUDOU, { acao });
      this._putPage(server);
      if (nova && aberta) this._continuaEm(nova, pos);
    }

    // ------------------------------------------------------------ os horários, o bloco e apagar

    /** Save page fields other than the text (times, block) right away. */
    async _savePageMeta(id, changes) {
      const page = this._page(id);
      if (!page) return null;
      const volta = Object.fromEntries(Object.keys(changes).map((k) => [k, page[k]]));
      this._putPage({ ...page, ...changes });
      if (!this._base.has(id) && !this._podeMandar()) {
        this._queueSave(id); // não chegou ao servidor: vai inteira, com isto
        return this._page(id);
      }
      const s = this._saving.get(id);
      if (s && (s.timer || s.dirty)) await this._flushSave(id);
      try {
        const saved = await this.api.savePage({ id, ...(this._base.has(id) ? {} : { block: page.block, text: page.text, created: page.created }), ...changes });
        const cur = this._page(id);
        if (cur && this._isDirty(id)) this._putPage({ ...saved, text: cur.text });
        else if (cur) {
          this._confirma(saved);
          this._poeFolha(saved);
        }
        return saved;
      } catch (err) {
        const cur = this._page(id);
        if (cur) this._putPage({ ...cur, ...volta });
        this._showToast(`Não consegui salvar: ${err.message}`);
        return null;
      }
    }

    /** Tira a folha da tela; o caderno aberto nela vai para a de antes (ou a primeira, ou uma em branco). */
    _dropPageLocally(id) {
      const page = this._page(id);
      this._larga(id);
      if (page) this._removePage(id);
      if (!this._pad || this._pad.page !== id) return;
      const list = this._pagesOf(this._pad.block);
      const before = page ? list.filter((p) => byCreated(p, page) < 0) : list;
      this._pad = { ...this._pad, page: before.length ? before[before.length - 1].id : list.length ? list[0].id : "new" };
    }

    /** Apaga a folha (calada: a em branco, ao sair dela). Sem conexão, ela fica na tela, e devolve false. */
    _deletePage(id, calada = false) {
      const s = this._saving.get(id);
      const volta = { page: this._page(id), base: this._base.get(id), antes: this._antes.get(id), calada };
      const known = this._base.has(id);
      if (known && !this._online) {
        if (!calada) this._showToast(NAO_APAGOU);
        return false;
      }
      this._dropped.add(id);
      this._dropPageLocally(id);
      if (s && s.inflight) {
        s.deleteAfter = volta;
        this._saving.set(id, s);
      } else if (known) this._apagaLa(id, volta);
      return true;
    }

    /** Apaga no servidor. Não deu: a folha volta para a tela (antes, sumia daqui e aparecia de novo depois). */
    async _apagaLa(id, volta, salvarFalhou = null) {
      this._saving.delete(id);
      if (salvarFalhou && volta.base == null) return; // nunca chegou lá
      try {
        await this.api.deletePage(id);
      } catch (err) {
        if (!this._dropped.delete(id)) return; // o Desfazer já a trouxe
        this._putPage(volta.page);
        if (volta.base != null) this._confirma({ id, updated: volta.base, text: volta.antes });
        if (volta.page.text !== volta.antes) this._queueSave(id);
        if (!volta.calada) this._showToast(err.code === "disconnected" ? NAO_APAGOU : `Não consegui apagar a folha: ${err.message}`);
      }
    }

    /** O Desfazer do Apagar folha: ela volta inteira (o texto, os horários, o Fica no Agora, o lugar no bloco e o que estava marcado). */
    async _desfazApagar(page) {
      const s = this._saving.get(page.id);
      if (s) s.deleteAfter = null;
      const marcas = (this._data.marks || {})[page.id];
      this._dropped.delete(page.id);
      this._putPage(page);
      this._queueSave(page.id, 0);
      this._setPad({ block: page.block, page: page.id });
      if (!marcas) return;
      await this._flushSave(page.id);
      if (this._base.has(page.id)) for (const linha of marcas.lines) this.api.markLine(page.id, marcas.at, linha, true).catch(() => {});
    }

    /** Leaving a page: save it now, and throw away blank pages. */
    _leave(pad) {
      if (!pad || !pad.page || pad.page === "new") return;
      const p = this._page(pad.page);
      if (!p) return;
      if (!p.text.trim() && !(p.times || []).length) this._deletePage(p.id, true);
      else if (this._saving.has(p.id)) this._flushSave(p.id);
    }
  };
