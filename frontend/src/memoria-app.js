import { LitElement, html, nothing, repeat, live, unsafeSVG, unsafeCSS } from "../vendor/lit-all.min.js";
import "./teclas.js"; // 1.61.0: o Tab e as setas no computador (o mesmo arquivo em todos os apps)
import "./abanova.js"; // a tela numa aba nova pelo botão do meio (o mesmo arquivo em todos os apps)
import "./dobrartudo.js"; // Abrir tudo e Fechar tudo (o mesmo arquivo em todos os apps)
import "./sempular.js"; // 1.112.0: o título do cartão que fecha fica no lugar (o mesmo arquivo no ResolvIA e no EconomIA)
import "./semcorte.js"; // 1.95.0: o texto dos botões nunca é cortado (o mesmo arquivo em todos os apps)
import { cartoesDoRelatorio } from "../../memoria/rootfs/app/lib/graficos.js";
import { baixarNoTopo, dadosDaParte, desenharEmojis } from "./relatorio.js"; // 1.73.0: o relatório numa tela do app (o <rel-corpo>)
import { renderMemoriaGraficos, renderGraficosOrdem, renderRelatorioOrdem, graficosStyles } from "./graficos.js"; // 1.97.0: aba Gráficos
import { ICONS } from "./icons.js";
import { MemoriaIaMixin, memoriaIaStyles } from "./memoria-ia.js";
import { BUSCA_NADA, BuscaMixin, altoFechado, buscaStyles, deNovo, naoVeio } from "./busca.js";
import { campoRecusado } from "./teclado.js"; // 1.72.0: o campo obrigatório recusado (o foco só no computador)
import { GuardaMixin, guardaStyles } from "./guarda.js";
import { SalvarMixin, TUDO_TROCADO } from "./salvar.js"; // 1.119.0: escrever, salvar e não perder nada
import { FolhasMixin, nomeDe } from "./folhas.js"; // 1.121.0: a tela Folhas
import { ComprasMixin, comprasStyles } from "./compras.js"; // 1.130.0: o Pôr na lista de compras
import { CardapioMixin, cardapioStyles } from "./cardapio.js"; // 1.131.0: o Cardápio da semana
import { FotosMixin, fotosStyles, LADO_DA_FOTO } from "./fotos.js"; // 1.132.0: as fotos dentro da folha
import { DadosAvisoMixin, dadosAvisoStyles } from "./dados-aviso.js"; // os dados que não abriram ou não estão sendo guardados
import { comeco, comecoStyles } from "./comeco.js"; // o «Vamos começar» da casa nova
import { paintFieldVals } from "./campovalor.js";
import { ensureFonts } from "./fonts.js";
import { styles, notebookStyles } from "./styles.js";
import { aboutPage, aboutStyles } from "./about.js";
import { themePicker, colorPicker, lookStyles, colorOfDay } from "./look.js";
import { swipeStart, swipeEnd, slideIn } from "./swipe.js";
import { chatStyles, chatFiles, chatAberto, chatFresh } from "./chat.js";
import { usagePanel, usageStyles, aiLabel } from "./usage-panel.js";
import { USO_NOMES } from "./uso-nomes.js"; // o nome de cada tipo no Uso da IA
import { ChatMixin } from "./chat-panel.js";
import { appIcon } from "./appicon.js";
import { renderEquipPicker, equipPickerStyles } from "./equip-picker.js"; // 1.86.0: o mesmo do ResolvIA e da CronologIA
import { ondeDe, ondeVai } from "./onde.js"; // 1.87.0: Nenhum, Casa ou Bens, como na CronologIA e no ResolvIA
import { avisar, ouvirOrdens } from "./janela.js"; // 1.74.0: a janela de cadastro dentro do CorrerIA (?novo=<tipo>&janela=1)
import { Recorder, micError, VOICE_RATE, VOICE_MAX_S } from "./voice.js";
import { PALETTE, colorById, colorVars, hexToRgba, fold, achou, local, plural, clip, writtenAt, hm, ymd, byCreated, newId, firstLine, prepareImage, enterKey, temFolha, naoDeu, tempoDoAviso, daquiA } from "./util.js";
import { parentHass, administra, detectDark, semFrase } from "./api.js";
import { parseLinks, hasLinks, linksToText, normalizeUrl, semFotos } from "../../memoria/rootfs/app/lib/links.js";
import { corDaPessoa } from "../../memoria/rootfs/app/lib/cor-pessoas.js"; // 1.113.0: a pessoa pelo nome (o mesmo da CronologIA)
import { hasFormat, parseFormat, formatText, formatAt, markRuns, codigosDoCursor, FORMAT_COLORS } from "../../memoria/rootfs/app/lib/format.js";
import { appendLink, dividirTexto, freeColor, checkOf, hasChecks, semMarcados, CHECK_TODO } from "../../memoria/rootfs/app/lib/writing.js";
import { lerTextos, textoDe } from "../../memoria/rootfs/app/lib/textos.js";
import { juntar } from "../../memoria/rootfs/app/lib/juntar.js";
import { PERIODS, PAPERS, DURATIONS, fmtDur, buildSchedule, currentAt, abertasAgora, nextAfter, timeline, ahead, occurrence, minutesOf, fmtMin, periodAt, periodTimes, normTime, opensFor, sameName, ownerName, toMin } from "../../memoria/rootfs/app/lib/schedule.js";

const THEME_KEY = "memoria.theme";
const TURN_MS = 600;
// 1.120.0: o caderno aberto em duas páginas mede só estas linhas da folha: a da esquerda, com 32 px por linha, não mostra tantas
// nem numa TV. Antes, a folha inteira era desenhada três vezes a cada letra: nas duas páginas e na cópia que mede
const LINHAS_ESQ = 200;
const AGORA_CARTOES = 4; // 1.73.4: os cartões da linha do alto do Agora (o de agora e os três seguintes; eram três)
const PAPER_LABEL = { pautado: "Pautado", quadriculado: "Quadriculado", pontilhado: "Pontilhado", liso: "Liso" };
const RINGS = Array.from({ length: 14 }, () => html`<i></i>`);
// The screens of Mais (a menu, like the other apps): each one goes over the menu, and Back returns to it.
const IN_MORE = ["categorias", "graficos", "relatorio", "config", "sobre"];
// 1.66.0 (o dono: "se as opções aparecem na barra lateral na tela, não faz sentido aparecer no mais, ajustar isto em todos
// os apps"): as linhas do Mais que são também uma linha da barra lateral (_renderSide); com ela à vista, ficam só lá
const NA_LATERAL = ["/graficos", "/relatorio"];
const SHELF_KEY = "memoria.blocos.categoria";
// Blocos em lista (1.10.0): "lista", or "" for the covers (kept on this device)
const VIEW_KEY = "memoria.blocos.vista";
// Blocos de quem (1.10.0): "" the person using it (theirs and everyone's), a name, or "*" every block (on this device)
const WHO_KEY = "memoria.blocos.pessoa";
// 1.51.0: Blocos › Agrupar por (o que está escolhido, o bloco fechado e os grupos fechados ficam no aparelho)
const AGRUPAR_KEY = "memoria.blocos.agrupar";
const AGRUPAR_FECHADO_KEY = "memoria.blocos.agrupar-fechado";
const VER_FECHADO_KEY = "memoria.blocos.ver-fechado";  // 1.85.0: o Ver como, uma linha que fecha sozinha
const GRUPOS_KEY = "memoria.blocos.grupos-fechados";
const REPORT_KEY = "memoria.relatorio";
const REPORT_FOLD_KEY = "memoria.relatorio.filtros"; // o Filtros do Relatório, fechado ou aberto
// 1.52.0 (o dono: "os filtros lá de cima devem poder ser retraídos igual os outros filtros"): Blocos › Filtros fechado
const SHELF_FOLD_KEY = "memoria.blocos.filtros";
// 1.28.0: the emojis of the bar of the writing: the last ones used (on this device), then these
const EMOJI_KEY = "memoria.emojis";
const EMOJIS = ["✅", "❌", "⭐", "❤️", "👍", "🙏", "😊", "😂", "🎉", "💡", "📌", "⚠️", "❗", "❓", "👉", "📅", "⏰", "🛒", "💊", "🍎", "☕", "🏠", "🚗", "💰"];

/**
 * How much of the bottom of the app is behind the keyboard (or below the screen), in px: by the visible part of the page
 * (visualViewport) and, inside the Home Assistant, of the page around it (same origin; the panel is an iframe there).
 */
function keyboardOver() {
  let hidden = 0;
  try {
    let w = window;
    const vv = w.visualViewport;
    if (vv) hidden = w.innerHeight - (vv.offsetTop + vv.height);
    while (w.frameElement && w.parent && w.parent !== w) {
      const r = w.frameElement.getBoundingClientRect();
      const p = w.parent;
      const pv = p.visualViewport;
      hidden = Math.max(hidden, r.bottom - (pv ? pv.offsetTop + pv.height : p.innerHeight));
      w = p;
    }
  } catch {
    // another origin around the app: only this page
  }
  return hidden > 1 ? Math.round(hidden) : 0;
}

const icon = (name, cls = "") =>
  html`<svg class="i ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${unsafeSVG(ICONS[name] || ICONS.notebook)}</svg>`;

// 1.119.0: a caixa de escolher um horário fora de um campo (os Períodos do dia) abre com o relógio; a de dentro de um campo já
// vem com o ícone dele (sem isso, o selectsheet.js punha o de uma lista)
if (window.__selectSheet)
  window.__selectSheet.icon = (sel) =>
    sel.matches(".time-select") ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS.clock}</svg>` : null;

/** The icon of each screen (the family: every title with its icon). */
/* 1.99.0 (o dono: "em telas maiores essas telas de adicionar de todos os apps poderiam ter largura pelo menos o dobro
   maior, até para ter mais espaço para os botões, isso vale para TODOS os APPS"): as janelas de adicionar e de editar
   (.sheet.larga, até 1280 px a partir de 1000 px); as confirmações, os menus, o link e a Conversa ficam como estão.
   1.99.1 (o dono, com o print da janela de uma folha: "nao deveria ficar com a largura aumentada nos nossos padroes?"): a
   da folha (pagemenu: o horário, o Fica no Agora, o bloco e as opções) também */
export const JANELAS_LARGAS = new Set(["new", "block", "category", "bulk", "pagemenu", "compras", "cardapio", "cardapiodia"]);
// a casa sem nenhum bloco: o mesmo começo no Agora e em Blocos
const COMECE_TXT = "Crie um bloco de anotações e escolha quando ele abre sozinho: de manhã, à tarde, à noite ou num horário exato.";
const COMECE = html`<p>${COMECE_TXT}</p>`;
const PAGE_IC = { Agora: "clock-3", Blocos: "library", Folhas: "file-text", Mais: "ellipsis", Categorias: "tag", "Gráficos": "chart-column", "Configurações": "settings-2", Sobre: "info", "Relatório": "clipboard-list" };
/** The icon of each window, by its title. */
export const sheetIc = (title = "") =>
  /^Novo|^Nova/.test(title) ? "plus" : /^Folha/.test(title) ? "notebook-text" : /^Alterar/.test(title) ? "pencil" : /^Ajustes/.test(title) ? "sliders-horizontal" :
  { "Adicionar link": "link", Categoria: "tag", "Colar mensagem": "clipboard-paste", Falar: "mic", "Lendo…": "scan-text", "Organizando…": "sparkles", "Transcrevendo…": "mic", "Revisar folha": "list-checks", "Versões anteriores": "archive-restore", Backups: "archive" }[title] || "notebook";
/** The icon of a confirmation (its title and its button), by what the button does. */
export const confirmIc = (label = "") =>
  /^Apagar/.test(label) ? "trash" : /^Restaurar/.test(label) ? "archive-restore" : /^Importar/.test(label) ? "upload" : "circle-alert";
/** Where the closed sections of this device are kept, and the name of each one: its id, its card or its title. */
const FOLD_KEY = "memoria-fechadas";
const LADO_CURTO = "memoria-lado-curto"; // 1.122.0: a barra lateral recolhida, em cada aparelho
const ladoLido = () => {
  try {
    return localStorage.getItem(LADO_CURTO) === "1";
  } catch (e) {
    return false;
  }
};
const ladoGravado = (curto) => {
  try {
    localStorage.setItem(LADO_CURTO, curto ? "1" : "0");
  } catch (e) {
    /* janela anônima: só por agora */
  }
};
// 1.41.0: os campos de escolhas das janelas (Cor da capa, Folha, Quando abrir sozinho, De quem é, Categoria) fecham e
// abrem num toque no título, como no ResolvIA; o aparelho lembra os fechados (a chave é o título)
const FIELD_KEY = "memoria-campos";
export const fieldKeyOf = (field) => {
  const l = field && field.querySelector(":scope > .flabel");
  // 1.87.0: um título que muda com a escolha (Cômodo/Cômodos, Equipamento/Equipamentos) guarda pelo data-chave
  if (l && field.dataset && field.dataset.chave) return field.dataset.chave;
  return l ? l.textContent.trim().replace(/\s*\(.*\)$/, "") : "";
};
export const foldKeyOf = (card) => {
  if (!card) return "";
  const h2 = card.querySelector(":scope > .mais-head h2");
  return card.id || (card.dataset && card.dataset.card) || (h2 ? h2.textContent.trim() : "");
};

/** 1.50.0: o horário digitado: só os números, com os dois pontos antes dos minutos (0710 → 07:10, 7h10 → 7:10). */
export const typedTime = (v) => {
  const d = String(v || "").replace(/\D/g, "").slice(0, 4);
  return d.length > 2 ? `${d.slice(0, d.length - 2)}:${d.slice(-2)}` : d;
};
const pad2 = (n) => String(n).padStart(2, "0");
const periodOf = (id) => PERIODS.find((p) => p.id === id);
// 1.29.0: from this width (the app's, without the sidebar of the Home Assistant), two sheets side by side
const WIDE_MIN = 1100;
// 1.35.0: with the sidebar (1000 px or more, out of Tela cheia), the open notebook needs this much, so each page keeps its width
const SPREAD_SIDE_MIN = 1200;
// 1.35.0: from this width (out of Tela cheia), the sidebar in place of the bar at the bottom (the @media of .side in styles.js)
const SIDE_MIN = 1000;
const reduceMotion = () => !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

class MemoriaApp extends FotosMixin(CardapioMixin(ComprasMixin(FolhasMixin(SalvarMixin(DadosAvisoMixin(GuardaMixin(BuscaMixin(MemoriaIaMixin(ChatMixin(LitElement)))))))))) {
  static properties = {
    _ladoCurto: { state: true }, // 1.122.0: a barra lateral recolhida
    janela: { attribute: false }, // 1.74.0: {tipo} no modo janela (o main.js lê o ?novo=<tipo>&janela=1), ou null
    _busca: { state: true }, // 1.58.0: a busca rápida ({chave: texto})
    _sair: { state: true }, // 1.58.0: «Salvar as mudanças?»
    api: { attribute: false },
    env: { attribute: false },
    _data: { state: true },
    _ready: { state: true },
    _bootError: { state: true },
    _online: { state: true },
    _haFora: { state: true },
    _path: { state: true },
    _sel: { state: true },
    _sheet: { state: true },
    _form: { state: true },
    _falta: { state: true }, // 1.72.0: o campo obrigatório que o Salvar recusou vazio (a borda vermelha)
    _toast: { state: true },
    _query: { state: true },
    _sideQ: { state: true }, // 1.67.0: o Procurar dos blocos da barra lateral
    _theme: { state: true },
    _cam: { state: true },
    _foto: { state: true }, // 1.132.0: a foto da folha aberta em tela cheia
    _pad: { state: true },
    _wide: { state: true },
    _spreadWide: { state: true },
    _sideWide: { state: true },
    _full: { state: true },
    _turn: { state: true },
    _peek: { state: true },
    _choice: { state: true },
    _now: { state: true },
    _dark: { state: true },
    _editing: { state: true },
    _correria: { state: true },
    _compras: { state: true }, // 1.130.0: o EconomIA aceita os itens de uma folha
    _notebook: { state: true }, // 1.106.0: o Gemini Notebook (pelo CorrerIA): conectado e o status de cada bloco
  };

  static styles = [styles, notebookStyles, aboutStyles, graficosStyles, unsafeCSS(lookStyles), unsafeCSS(chatStyles), unsafeCSS(usageStyles), unsafeCSS(memoriaIaStyles), unsafeCSS(buscaStyles), unsafeCSS(comprasStyles), unsafeCSS(cardapioStyles), unsafeCSS(fotosStyles), unsafeCSS(guardaStyles), unsafeCSS(dadosAvisoStyles), unsafeCSS(comecoStyles), unsafeCSS(equipPickerStyles)];

  constructor() {
    super();
    this._busca = {};
    this.api = null;
    this.env = null;
    this._data = null;
    this._correria = { ultimo: null }; // Integrações › CorrerIA: the last use ({cliente, em})
    this._ready = false;
    this._bootError = null;
    this._online = true;
    this._haFora = false; // o app sem o Home Assistant: os blocos seguem salvos aqui; a IA, o Falar e as pessoas esperam
    this._path = (history.state && history.state.rvPath) || "";
    this._sheet = null;
    this._form = null;
    this._toast = null;
    this._query = "";
    this._theme = local.get(THEME_KEY, "auto");
    this._cam = null;
    this._pad = null;
    this._turn = null;
    this._peek = null;
    this._choice = null;
    this._now = Date.now();
    this._dark = false;
    this._editing = null; // the sheet being written (the editor shows the real text, links included)
    this._user = { name: "" }; // {name, person}: person, the person of the house using this screen ("": none)
    this._people = []; // De quem é: the people of the house (names, from Home Assistant)
    this._pessoas = []; // 1.113.0: as pessoas e os pets da CronologIA com a cor de cada um ([{nome, pet, cor}])
    this._archOpen = false; // Blocos › Arquivados, folded until tapped
    this._ai = { ready: false, images: false, entities: [] };
    this._aiAt = 0;
    this._voice = null; // Falar: the speech-to-text of Home Assistant
    this._backups = null; // {available, folder, backups}
    this._version = "";
    this._slotKey = null;
    this._lastTyped = 0;
    this._cache = { data: null, pages: new Map(), schedule: [] };
    this._onPopState = this._onPopState.bind(this);
    this._onVisible = this._onVisible.bind(this);
    this._onResize = () => (this._fitTitles(), this._fitCapas(), this._fitPad(), this._measureSplit());
    // 1.119.0: a letra do app chega depois do primeiro desenho: os nomes medidos com a do aparelho, de novo
    this._onLetras = () => {
      for (const el of this.renderRoot.querySelectorAll("[data-fit]")) delete el.dataset.fit;
      this._fitTitles();
      this._fitCapas();
    };
    // 1.119.0: o cursor andou na folha (o aviso chega no documento num navegador e no próprio campo em outro)
    this._onCursor = () => {
      const t = this.renderRoot && this.renderRoot.activeElement;
      if (t && t.matches("textarea.ink.live")) this._codigos(t);
    };
    this._mql = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
    // 1.29.0: a wide screen (a computer): two sheets side by side, like an open notebook
    this._wideMq = window.matchMedia ? window.matchMedia(`(min-width: ${WIDE_MIN}px)`) : null;
    this._wide = !!(this._wideMq && this._wideMq.matches);
    this._spreadMq = window.matchMedia ? window.matchMedia(`(min-width: ${SPREAD_SIDE_MIN}px)`) : null;
    // 1.66.0: the width of the sidebar (the same of the CSS of .side): the Mais leaves out what is in it
    this._sideMq = window.matchMedia ? window.matchMedia(`(min-width: ${SIDE_MIN}px)`) : null;
    this._onWide = () => {
      this._wide = !!(this._wideMq && this._wideMq.matches);
      this._spreadWide = !!(this._spreadMq && this._spreadMq.matches);
      this._sideWide = !!(this._sideMq && this._sideMq.matches);
    };
    this._onWide();
    // 1.30.0: Tela cheia: Esc leaves it (a window open over it closes first); leaving the fullscreen of the browser too
    // Tela cheia: Esc leaves it; the arrows ← → go through the sheets (1.31.0)
    this._onFullKey = (e) => {
      if (!this._full || this._sheet || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "Escape") return this._setFull(false);
      if ((e.key !== "ArrowRight" && e.key !== "ArrowLeft") || !this._fullOn()) return;
      const t = e.composedPath()[0];
      if (t && /^(INPUT|SELECT)$/.test(t.tagName || "")) return;
      e.preventDefault();
      this._flip(e.key === "ArrowRight" ? 1 : -1);
    };
    /* 1.123.0 (o dono, com a lista de ideias: "Os 8 juntos / Pode fazer essa sessão inteira"): a tecla «/» leva ao Procurar da tela, como no ResolvIA; sem ele, ao das Folhas. Não vale com uma janela
       aberta, na Tela cheia nem enquanto se escreve. */
    this._onBarra = (e) => {
      if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented || this._sheet || this._fullOn()) return;
      const t = (e.composedPath && e.composedPath()[0]) || e.target;
      if (t && t.closest && t.closest("input, textarea, select, [contenteditable]")) return;
      e.preventDefault();
      if (this._focaBusca()) return;
      this._querBusca = true;
      this._goTab("/buscar");
    };
    this._onFsChange = () => {
      const d = this._fsDoc;
      if (d && d.fullscreenElement) this._fsOn = true;
      else if (this._fsOn) {
        this._fsOn = false;
        this._full = false;
        this._fullAgora();
      }
    };
    this._onScheme = () => this._syncDark();
  }

  // ------------------------------------------------------------ lifecycle

  connectedCallback() {
    super.connectedCallback();
    this._ladoCurto = ladoLido();
    this.toggleAttribute("lado-curto", this._ladoCurto);
    ensureFonts();
    window.addEventListener("popstate", this._onPopState);
    document.addEventListener("visibilitychange", this._onVisible);
    document.addEventListener("selectionchange", this._onCursor);
    window.addEventListener("resize", this._onResize);
    if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", this._onLetras);
    if (this._mql && this._mql.addEventListener) this._mql.addEventListener("change", this._onScheme);
    if (this._wideMq && this._wideMq.addEventListener) this._wideMq.addEventListener("change", this._onWide);
    if (this._spreadMq && this._spreadMq.addEventListener) this._spreadMq.addEventListener("change", this._onWide);
    if (this._sideMq && this._sideMq.addEventListener) this._sideMq.addEventListener("change", this._onWide);
    window.addEventListener("keydown", this._onFullKey);
    window.addEventListener("keydown", this._onBarra);
    this._tickTimer = setInterval(() => this._tick(), 20000);
    // Sistema follows Home Assistant's light/dark mode while the app is open (and the system, and in the
    // preview the viewer's choice on the page)
    this._themeTimer = setInterval(() => this._theme === "auto" && this._syncDark(), 1500);
    if (window.MutationObserver) {
      this._hostTheme = new MutationObserver(() => this._syncDark());
      this._hostTheme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    }
    this._syncDark();
    if (this.api && !this._started) this._start();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this._stopTeclas) this._stopTeclas();
    window.removeEventListener("popstate", this._onPopState);
    document.removeEventListener("visibilitychange", this._onVisible);
    document.removeEventListener("selectionchange", this._onCursor);
    window.removeEventListener("resize", this._onResize);
    if (document.fonts && document.fonts.removeEventListener) document.fonts.removeEventListener("loadingdone", this._onLetras);
    if (this._mql && this._mql.removeEventListener) this._mql.removeEventListener("change", this._onScheme);
    if (this._wideMq && this._wideMq.removeEventListener) this._wideMq.removeEventListener("change", this._onWide);
    if (this._spreadMq && this._spreadMq.removeEventListener) this._spreadMq.removeEventListener("change", this._onWide);
    if (this._sideMq && this._sideMq.removeEventListener) this._sideMq.removeEventListener("change", this._onWide);
    window.removeEventListener("keydown", this._onFullKey);
    window.removeEventListener("keydown", this._onBarra);
    if (this._fsDoc) this._fsDoc.removeEventListener("fullscreenchange", this._onFsChange);
    clearInterval(this._tickTimer);
    clearInterval(this._themeTimer);
    clearInterval(this._kbTimer);
    if (this._hostTheme) this._hostTheme.disconnect();
    if (this._toastTira) this._toastTira();
    clearTimeout(this._turnTimer);
    clearTimeout(this._peopleRetry);
    this._stopStream();
    this._stopVoice();
    this._chatStop();
    for (const id of [...this._saving.keys()]) this._flushSave(id);
  }

  willUpdate(changed) {
    if (changed.has("api") && this.api && !this._started && this.isConnected) this._start();
    if (this._data && this._cache.data !== this._data) this._reindex();
    // 1.121.0: a janela fechou com o Salvar dela ainda esperando a conexão: ele não vai depois
    if (["block", "category"].includes(changed.get("_sheet")) && !this._parentSheet && this.api.largaSalvar) this.api.largaSalvar();
  }

  /** When the tabs don't fit, the end where there are more fades, with an arrow. */
  _markTabs() {
    const t = this.renderRoot && this.renderRoot.querySelector(".tabs-wrap > .more-tabs");
    if (!t) return;
    t.parentElement.classList.toggle("tem-esq", t.scrollLeft > 2);
    t.parentElement.classList.toggle("tem-dir", t.scrollLeft + t.clientWidth < t.scrollWidth - 2);
    // the width of the tabs changes when the font of the app finishes loading: each one is watched
    if (window.ResizeObserver && (!this._tabsRo || this._tabsRo.t !== t)) {
      if (this._tabsRo) this._tabsRo.ro.disconnect();
      const ro = new ResizeObserver(() => this._markTabs());
      ro.observe(t);
      t.querySelectorAll("button").forEach((b) => ro.observe(b));
      this._tabsRo = { t, ro };
    }
  }

  /** The sections closed on this device (a tap on the heading closes or opens; kept for the next time). */
  _closedCards() {
    if (!this._fechadas) {
      try {
        this._fechadas = new Set(JSON.parse(localStorage.getItem(FOLD_KEY) || "[]"));
      } catch (e) {
        this._fechadas = new Set();
      }
    }
    return this._fechadas;
  }

  /** Each card with a heading folds: closed ones show only the heading (the arrow turns). */
  _applyFolds() {
    const root = this.renderRoot;
    if (!root || !root.querySelectorAll) return;
    const shut = this._closedCards();
    for (const head of root.querySelectorAll(".panel > .mais-head")) {
      const card = head.parentElement;
      const key = foldKeyOf(card);
      if (!key) continue;
      // 1.100.0: um cartão com o data-inicio-fechado (as Inativas de Categorias) começa fechado, e a chave guardada diz que a
      // pessoa abriu; procurando (.buscando), fica aberto (o do ResolvIA 2.153.0)
      const off = shut.has(key) !== card.hasAttribute("data-inicio-fechado") && !card.classList.contains("buscando");
      card.classList.add("dobra");
      card.classList.toggle("fechada", off);
      head.setAttribute("role", "button");
      head.setAttribute("tabindex", "-1"); // 1.61.0: os títulos que fecham ficam fora do Tab
      head.setAttribute("aria-expanded", off ? "false" : "true");
    }
  }

  _closedFields() {
    if (!this._camposFechados) {
      try {
        this._camposFechados = new Set(JSON.parse(localStorage.getItem(FIELD_KEY) || "[]"));
      } catch (e) {
        this._camposFechados = new Set();
      }
    }
    return this._camposFechados;
  }

  /** The fields of choices of the windows fold (see fieldKeyOf): closed, only the title shows. */
  _applyFieldFolds() {
    const root = this.renderRoot;
    if (!root || !root.querySelectorAll) return;
    const shut = this._closedFields();
    for (const field of root.querySelectorAll(".sheet .field")) {
      const lab = field.querySelector(":scope > .flabel");
      // 1.74.2 (o dono, com o print do Alterar 1 bloco: "deixar opção de abrir/retrair tudo"): os do Alterar vários blocos
      // (.bulk-pick) também, e com dois o dobrartudo.js põe o Abrir tudo e o Fechar tudo no alto da janela
      // 1.86.3 (o dono: o Equipamento também fecha pelo título): o equip-picker.js (.eq-pick, ou o .eq-sel de um só)
      if (!lab || !field.querySelector(":scope > .chip-row, :scope > .tag-swatches, :scope > .papers, :scope > .time-list, :scope > .opt-rows, :scope > .eq-pick, :scope > .eq-sel, :scope > .seg.where")) continue;
      const key = fieldKeyOf(field);
      if (!key) continue;
      const off = shut.has(key);
      field.classList.add("dobravel");
      field.classList.toggle("shut", off);
      lab.setAttribute("role", "button");
      lab.setAttribute("tabindex", "-1");
      lab.setAttribute("aria-expanded", off ? "false" : "true");
    }
    // 1.49.0: closed, what is chosen comes after the title ("Papel · Pautado"), as in the CronologIA
    paintFieldVals(root);
  }

  _toggleField(lab) {
    const key = fieldKeyOf(lab.parentElement);
    if (!key) return;
    const shut = this._closedFields();
    if (shut.has(key)) shut.delete(key);
    else shut.add(key);
    try {
      localStorage.setItem(FIELD_KEY, JSON.stringify([...shut]));
    } catch (e) {
      /* private window: only for now */
    }
    this._haptic("light");
    this._applyFieldFolds();
  }

  _toggleFold(head) {
    const key = foldKeyOf(head.parentElement);
    if (!key) return;
    const shut = this._closedCards();
    if (shut.has(key)) shut.delete(key);
    else shut.add(key);
    try {
      localStorage.setItem(FOLD_KEY, JSON.stringify([...shut]));
    } catch (e) {
      /* private window: only for now */
    }
    this._haptic("light");
    // 1.112.0 (o dono: "se eu clico em expandir, o scroll sobe e some o uso da ia, tendo que ir no scroll de novo, pq? parece um bug
    // geral nos apps"): o título tocado fica no mesmo lugar da tela, também no fim da página (o sempular.js)
    window.semPular.segurar(head);
    this._applyFolds();
    window.semPular.acertar();
  }

  firstUpdated() {
    if (this._stopTeclas) this._stopTeclas();
    this._stopTeclas = window.tecladoComputador({ raiz: () => this.renderRoot, realce: false, janelas: ".sheet, .sair-caixa, .foto-tela", adicionar: ".add-top, .tab.fab" }); // 1.61.0: o Tab e as setas no computador
    // o Abrir tudo e o Fechar tudo; 1.65.0, nas janelas também, numa linha logo depois do título (o dono: "faltou o abrir
    // tudo e fechar tudo dentro das telas de cadastro")
    window.dobrarTudo.observar(this.renderRoot, { janelas: [{ janela: ".sheet", cabeca: ".sheet-head", cabecas: ".field > .flabel[aria-expanded]" }] });
    // 1.65.0 (o dono: "nas telas de configurações o abrir tudo e fechar vale para todas as abas"): por um instante, as
    // Configurações desenham os cartões de todas as abas, e o Abrir tudo e o Fechar tudo tocam em todos
    this.renderRoot.addEventListener("dobrartudo-todas", (e) => {
      this._cfgTodas = !!e.detail.liga;
      this.requestUpdate();
      e.detail.espera = this.updateComplete;
    });
    // 1.95.0 (o dono: "os textos nunca devem cortar nos botões, em todos os apps"): sem o ícone, a linha de baixo, a letra menor
    if (window.semCorte) window.semCorte.observar(this.renderRoot, { botoes: ".seg > button, .btn, .pick, .chip" });
    window.abaNova.ligar(this.renderRoot); // 1.64.0: a tela numa aba nova pelo botão do meio do mouse
    // 1.74.0: no modo janela, a página em volta é o CorrerIA (não o painel do Home Assistant): só as ordens dele
    if (this.janela) {
      this.toggleAttribute("janela", true);
      ouvirOrdens(() => this._janelaFechar());
    } else this._olharHaPath();
    const foldOf = (e) => {
      const head = e.target.closest && e.target.closest(".panel.dobra > .mais-head");
      return head && !e.target.closest("button, a, input, select, textarea, label") ? head : null;
    };
    const fieldOf = (e) => (e.target.closest && e.target.closest(".sheet .field.dobravel > .flabel")) || null;
    this.renderRoot.addEventListener("click", (e) => {
      const head = foldOf(e);
      if (head) return this._toggleFold(head);
      const lab = fieldOf(e);
      if (lab) {
        e.preventDefault(); // inside a <label>, the tap would go to its field
        this._toggleField(lab);
      }
    });
    this.renderRoot.addEventListener("keydown", (e) => {
      if (!enterKey(e) && e.key !== " ") return;
      const head = foldOf(e) || fieldOf(e);
      if (!head) return;
      e.preventDefault();
      if (head.classList.contains("flabel")) this._toggleField(head);
      else this._toggleFold(head);
    });
  }

  updated(changed) {
    this.toggleAttribute("dark", this._dark);
    // 1.74.0: no modo janela, a janela fechou sem salvar (o X, o Cancelar, o Descartar, a ordem fechar)
    const j = this._janelaEst;
    if (j && j.aberta && !j.fim && !j.trocando && !this._sheet && !this._cam) this._janelaFim({ novo: "fechou", tipo: j.tipo });
    this._repLoad(); // 1.73.0: a parte do relatório, na tela do relatório
    this._histLoad(); // 1.104.0: o histórico, na tela dos Gráficos
    this._novidadesLoad(); // 1.129.0: as novidades da versão, no Sobre
    this._buscaConfig();
    if (this._querBusca && this._view().name === "search") this._querBusca = !this._focaBusca(); // 1.123.0: a tecla «/», de outra tela
    this._cfgPares(); // 1.101.0: as Configurações em linhas de dois no computador (busca.js)
    // o que se procurou, marcado depois de a tela parar de mudar (busca.js). 1.121.0: o de Folhas já vem marcado nas linhas dela
    // e segue só na folha que ela achou (antes, em todas as telas e nos botões do Filtros)
    this._realcarDepois(this._pad && this._pad.page === this._achada ? this._query : "");
    this._folhasVigia();
    this._overSync();
    this.toggleAttribute("full", this._fullOn());
    for (const t of this.renderRoot.querySelectorAll("textarea.ink.live")) this._syncMirror(t), this._codigos(t);
    this._fitPad();
    this._measureSplit();
    this._markTabs();
    this._applyFolds();
    this._applyFieldFolds();
    requestAnimationFrame(() => paintFieldVals(this.renderRoot));
    this._chatAfterRender();
    if (changed.has("_dark")) {
      // the page around the app too (behind the keyboard and the edges of the phone)
      document.documentElement.style.colorScheme = this._dark ? "dark" : "light";
      document.body.style.background = this._dark ? "var(--ha-bg-dark, #111111)" : "var(--ha-bg-light, #fafafa)";
    }
    if (this._turn && changed.has("_turn")) {
      const el = this.renderRoot.querySelector(".turn .face.front .ink");
      if (el) el.scrollTop = this._turn.snap.scroll || 0;
    }
    // 1.46.5 (o dono: "faz igual o ResolvIA e não foca no buscar na hora de abrir a aba"): a aba Buscar abre sem o foco
    // no campo, para o teclado não subir sozinho
    this._fitTitles();
    this._fitCapas();
    if (this._scrollChip) {
      this._scrollChip = false;
      const chip = this.renderRoot.querySelector(".tchip.on, .tchip.peek");
      if (chip && chip.scrollIntoView) chip.scrollIntoView({ inline: "center", block: "nearest", behavior: "instant" });
    }
  }

  /**
   * A name as a title (a block on its screen or in Agora) never breaks inside a word: when a word doesn't fit the
   * width, the letters get smaller until it does (down to 20 px).
   */
  _fitTitles() {
    for (const el of this.renderRoot.querySelectorAll(".fit-title")) {
      const key = `${el.textContent}|${el.clientWidth}`;
      if (el.dataset.fit === key) continue;
      el.style.fontSize = "";
      let size = parseFloat(getComputedStyle(el).fontSize) || 34;
      // 1.73.1: até 16 px; com o Voltar ao lado do nome (1.70.0), em 320 px uma palavra comprida não cabia com 20 px.
      // 1.91.1: até 12 px; com o ícone do bloco entre o Voltar e o nome (1.81.0), sobra menos lugar
      while (el.scrollWidth > el.clientWidth + 1 && size > 12) {
        size -= 2;
        el.style.fontSize = `${size}px`;
      }
      el.dataset.fit = key;
    }
  }

  /**
   * 1.119.0: o nome na capa do caderno, sempre inteiro. A capa tem sempre o mesmo tamanho: quem cede é a letra (25, 22 e 20 px),
   * até a maior palavra caber inteira e o nome ficar em três linhas; o mais comprido segue em mais linhas (1.121.0; antes, «…»),
   * e a letra só diminui de novo (até 14 px) se ele ou uma palavra ainda não cabe na capa. Só a palavra que nem assim cabe quebra
   * no meio.
   */
  _fitCapas() {
    const passa = (b) => b.scrollWidth > b.clientWidth;
    const naoCabe = (b) => b.closest(".cover").scrollHeight > b.closest(".cover").clientHeight;
    // todas de uma vez, primeiro lendo e depois mudando: uma por uma, a tela era medida de novo a cada capa
    let nomes = [...this.renderRoot.querySelectorAll(".cover .sticker b")]
      .map((b) => [b, b.clientWidth, `${b.textContent}|${b.clientWidth}`])
      .filter(([b, larg, chave]) => larg && b.dataset.fit !== chave)
      .map(([b, , chave]) => ((b.dataset.fit = chave), b.removeAttribute("style"), b));
    let antes = 25;
    for (const px of [22, 20, 18, 16, 14]) {
      nomes = nomes.filter((b) => passa(b) || (px >= 20 ? b.clientHeight > antes * 3.7 : naoCabe(b))); // 3,7 letras: mais de três linhas
      for (const b of nomes) b.style.fontSize = `${px}px`;
      antes = px;
    }
    for (const b of nomes.filter(passa)) b.style.cssText = "font-size: 20px; overflow-wrap: anywhere";
  }

  _onVisible() {
    if (document.visibilityState === "visible") {
      this._syncDark();
      this._tick();
    } else {
      for (const [id, s] of this._saving) if (s.timer) this._flushSave(id);
    }
  }

  _syncDark() {
    let dark;
    if (this._theme === "dark") dark = true;
    else if (this._theme === "light") dark = false;
    else dark = detectDark();
    if (dark !== this._dark) this._dark = dark;
  }

  _setTheme(theme) {
    this._theme = theme;
    local.set(THEME_KEY, theme);
    this._syncDark();
  }

  // ------------------------------------------------------------ data

  async _start() {
    this._started = true;
    this.api.onStatus((up) => {
      this._online = up;
      if (!up) this._semServidor();
    });
    if (this.api.onHa) this.api.onHa((up) => this._onHa(up));
    if (this.api.onDados) this.api.onDados((d) => this._dadosMudou(d));
    this.api.onReconnect(() => this._boot(true));
    await this._boot(false);
    this.api.subscribe((ev) => this._onEvent(ev)).catch(() => {});
  }

  /** O app perdeu o Home Assistant (a faixa do alto diz) ou voltou a ter: o que foi lido sem ele, de novo. */
  _onHa(up) {
    this._haFora = !up;
    if (!up || !this._ready) return;
    this._voltou();
    this._loadPeople();
    if (!this._aiOn()) return;
    this._refreshAi();
    this._loadVoice(true);
  }

  /** 1.118.0: a conexão voltou: o relatório e o histórico dos Gráficos que não tinham carregado, sozinhos. */
  _voltou() {
    if (this._repErro) this._repDeNovo();
    if (this._histFalhou) {
      this._histAqui = false;
      this.requestUpdate();
    }
  }

  /** A faixa do alto sem conexão ("": com tudo). Sem o MemorIA, o que se escreve fica no aparelho (salvar.js). */
  _semConexao() {
    if (!this._online) return "Sem conexão. O que você escrever fica guardado neste aparelho.";
    return this._haFora ? "Sem conexão com o Home Assistant. Reconectando…" : "";
  }

  async _boot(again) {
    try {
      const res = await this.api.bootstrap();
      this._version = res.version || "";
      this._atalho = res.atalho || null;
      this._user = res.user || { name: "" };
      this._people = Array.isArray(res.people) ? res.people : [];
      this._pessoas = Array.isArray(res.pessoas) ? res.pessoas : [];
      // Home Assistant still starting: the people (and who uses this screen) a little later
      if (!this._people.length && !this._peopleRetry) this._peopleRetry = setTimeout(() => this._loadPeople(), 5000);
      this._ai = res.ai || { ready: false, images: false, entities: [] };
      this._aiAt = Date.now();
      this._correria = res.correria || { ultimo: null };
      this._rooms = res.rooms || null; // 1.86.0: os cômodos e os equipamentos do InventarIA
      this._notebook = res.notebook || null; // 1.106.0
      this._compras = res.compras === true; // 1.130.0: o EconomIA aceita os itens daqui
      this._recebe(res.data); // com o que falta salvar daqui por cima
      this._escritas = { dia: ymd(new Date()), ids: Array.isArray(res.escritas) ? res.escritas : [] };
      this._ready = true;
      this._bootError = null;
      if (!this._guardadasForam && !this.janela) {
        this._guardadasForam = true;
        this._mandaGuardadas();
      }
      if (this._aiOn() && !this._voiceAsked) {
        this._voiceAsked = true;
        this._loadVoice();
      }
      if (!this._pad || !this._block(this._pad.block)) this._enterView();
      if (this.janela) this._janelaAbrir();
      else if (this._novoDepois) {
        const t = this._novoDepois;
        this._novoDepois = null;
        this._abrirNovo(t);
      }
      if (again) {
        for (const [id, s] of this._saving) if (s.dirty) this._flushSave(id);
        this._voltou();
      }
      this._tick();
    } catch (err) {
      if (!this._ready) this._bootError = err.code === "disconnected" ? ["wifi-off", "Sem conexão com o Home Assistant. Reconectando…"] : ["circle-alert", "Não consegui abrir o MemorIA. Tentando de novo…"];
      // sem conexão, a volta dela tenta de novo; outro motivo, daqui a pouco (nada é salvo sem ler os dados de novo)
      if (!again || err.code !== "disconnected") setTimeout(() => this._boot(again), 3000);
    }
  }

  _reindex() {
    const pages = new Map();
    for (const p of this._data.pages) {
      if (!pages.has(p.block)) pages.set(p.block, []);
      pages.get(p.block).push(p);
    }
    for (const list of pages.values()) list.sort(byCreated);
    // the Agora of the person using this screen: their blocks and everyone's, never the archived ones
    const person = this._agoraPerson();
    this._cache = { data: this._data, person, pages, schedule: buildSchedule(this._data, { person }) };
  }

  /** Every block, archived too, in order. */
  _allBlocks() {
    return ((this._data && this._data.blocks) || []).toSorted((a, b) => a.order - b.order || a.created - b.created);
  }

  /** The blocks in use (not archived), in order: the shelf, Nova, Buscar, the Conversa. */
  _blocks() {
    return this._allBlocks().filter((b) => !b.archived);
  }

  /** The person of the house using this screen ("": a login that is not a person, like a shared tablet: sees all). */
  _me() {
    return (this._user && this._user.person) || "";
  }

  /** Whether a block opens in this person's Agora (theirs or everyone's, not archived; every one without Controle por pessoa). */
  _mine(b) {
    return opensFor(b, this._agoraPerson());
  }

  /**
   * Whose Agora this is: the person using the screen ("" sees every block: a login that is not a person, Controle por
   * pessoa off, or, 1.30.1, Tela cheia, the screen of the house, like a TV, with everyone's).
   */
  _agoraPerson() {
    return this._ownersOn() && !(this._full && this._wide) ? this._me() : "";
  }

  /** Mais › Configurações › Opções › Usar categorias (1.11.0; on unless turned off): off, no category anywhere. */
  _catsOn() {
    return this._app("cats_off", false) !== true;
  }

  /**
   * Mais › Configurações › Opções › Controle por pessoa (1.11.0; on unless turned off): off, no De quem é, every block
   * opens for everyone and no filter De quem (the owners stay saved, for when it is turned on again).
   */
  _ownersOn() {
    return this._app("owners_off", false) !== true;
  }

  /**
   * 1.86.0 (o dono: "no memória igual os outros apps, eu poder integrar com o inventaria para integrar com cômodos ou
   * equipamentos e daí na parte de agrupar poder agrupar por equipamentos, bem no padrão resolvia os recursos de integração
   * com inventaria"): Integrações › InventarIA › Usar cômodos e Usar equipamentos (desligados de início). Desligado, some de
   * tudo (o Ajustes do bloco, o Agrupar por e a lista), e o que o bloco tinha fica guardado.
   */
  _roomsOn() {
    return this._app("rooms_on", false) === true;
  }

  _equipsOn() {
    return this._app("equips_on", false) === true;
  }

  /** The rooms read from the InventarIA, in its order ([{id, nome}]). */
  _invRooms() {
    return (this._rooms && this._rooms.comodos) || [];
  }

  /**
   * 1.113.0 (o dono: "no cadastro de comodos também temos que ter o recurso de informar uma cor, igual as categorias, e essa
   * cor deve refletir nos botões dos comodos em todos os apps"): a cor do cômodo, a do InventarIA, como as variáveis de uma
   * categoria (--c, --ci, --cs); sem ela (um InventarIA antigo), "" (o botão neutro, com a porta).
   */
  _comodoCor(id) {
    const c = this._invRooms().find((x) => x.id === id);
    const cor = c && colorById(c.cor);
    return cor ? colorVars(cor, this._dark) : "";
  }

  /**
   * 1.113.0 (o dono: "também termos cores para as pessoas e pets e os botões se entenderem nessas cores em todos os apps"): a
   * cor de uma pessoa, a da CronologIA (Mais › Família de lá), pelo nome inteiro sem acento ou pelo primeiro nome de uma
   * pessoa só; sem a CronologIA ou sem a pessoa lá, "" (o botão neutro).
   */
  _pessoaCor(nome) {
    const cor = colorById(corDaPessoa(this._pessoas || [], nome));
    return cor ? colorVars(cor, this._dark) : "";
  }

  /** The items read (the equipment), with the room for the picker and the groups, by the room and then the name. */
  _invItems() {
    const src = this._rooms;
    if (this._itemsMemo && this._itemsMemo.src === src) return this._itemsMemo.list;
    const rooms = this._invRooms();
    const at = (id) => {
      const i = rooms.findIndex((c) => c.id === id);
      return i < 0 ? rooms.length : i;
    };
    const list = ((src && src.itens) || [])
      .map((i) => ({ ...i, roomId: i.comodo, roomName: (rooms.find((c) => c.id === i.comodo) || {}).nome || "" }))
      .sort((a, b) => at(a.roomId) - at(b.roomId) || a.nome.localeCompare(b.nome, "pt-BR"));
    this._itemsMemo = { src, list };
    return list;
  }

  /** The rooms of a block (ids): its own or, without them, the rooms of its equipment. */
  _roomsOfBlock(b) {
    if (b.rooms && b.rooms.length) return b.rooms;
    const items = this._invItems();
    return [...new Set((b.equips || []).map((id) => (items.find((i) => i.id === id) || {}).roomId).filter(Boolean))];
  }

  /** The names of the equipment of a block (only with Usar equipamentos), for the line of Blocos. */
  _equipNames(b) {
    if (!this._equipsOn() || !(b.equips && b.equips.length)) return [];
    const items = this._invItems();
    return b.equips.map((id) => (items.find((i) => i.id === id) || {}).nome).filter(Boolean);
  }

  /** Whose a block is, as the screens show it ("" everyone's, and always without Controle por pessoa). */
  _owner(b) {
    return this._ownersOn() ? (b && b.owner) || "" : "";
  }

  /** «de Ana»; 1.133.0: «só eu vejo» num bloco com essa chave, também com o Controle por pessoa desligado. */
  _deQuem(b) {
    if (b && b.so) return "só eu vejo";
    return this._owner(b) ? `de ${this._owner(b)}` : "";
  }

  _block(id) {
    return this._data && this._data.blocks.find((b) => b.id === id);
  }

  /** The categories of the blocks (Mais › Categorias), in order. */
  _cats() {
    return ((this._data && this._data.categories) || []).toSorted((a, b) => a.order - b.order || a.name.localeCompare(b.name, "pt-BR"));
  }

  _cat(id) {
    return id ? this._cats().find((c) => c.id === id) : null;
  }

  _page(id) {
    return this._data && this._data.pages.find((p) => p.id === id);
  }

  _pagesOf(blockId) {
    if (this._data && this._cache.data !== this._data) this._reindex();
    return this._cache.pages.get(blockId) || [];
  }

  _schedule() {
    if (this._data && (this._cache.data !== this._data || this._cache.person !== this._agoraPerson())) this._reindex();
    return this._cache.schedule;
  }

  _app(key, fallback) {
    const v = this._data && this._data.app ? this._data.app[key] : undefined;
    return v === undefined ? fallback : v;
  }

  /** Mais › Configurações › Aparência › Cor do dia: on unless turned off (like the other apps). */
  _accentDaily() {
    return this._app("accent_daily", true) !== false;
  }

  _accent() {
    if (this._accentDaily()) return colorOfDay(PALETTE, new Date(this._now));
    return colorById(this._app("accent", "lilas")) || colorById("lilas");
  }

  _colorOf(block) {
    return (block && colorById(block.color)) || colorById("lilas");
  }

  _cv(block) {
    return colorVars(this._colorOf(block), this._dark);
  }

  _putPage(page) {
    const pages = this._data.pages.slice();
    const i = pages.findIndex((p) => p.id === page.id);
    if (i >= 0) pages[i] = page;
    else pages.push(page);
    this._data = { ...this._data, pages };
  }

  _removePage(id) {
    this._data = { ...this._data, pages: this._data.pages.filter((p) => p.id !== id) };
  }

  _putBlock(block) {
    const blocks = this._data.blocks.slice();
    const i = blocks.findIndex((b) => b.id === block.id);
    if (i >= 0) blocks[i] = block;
    else blocks.push(block);
    this._data = { ...this._data, blocks };
  }

  _onEvent(ev) {
    if (!this._data || !ev) return;
    if (ev.kind === "page") {
      const p = ev.page;
      if (this._dropped.has(p.id)) return;
      if (ev.quem && ev.quem === (this._user.person || this._user.name)) this._escreveu(p.id);
      const mine = this._page(p.id);
      if (this._isDirty(p.id) && mine) {
        // Typing here: keep our text and take the rest (the times, the block), as the reconnection does. The same text
        // there: that is the base now. Another device changed the text: our next save joins the two (1.119.0: juntar.js; the
        // same line on both sides is a conflict, both versions kept).
        if (p.text === mine.text) this._confirma(p);
        this._putPage({ ...p, text: mine.text });
        return;
      }
      this._confirma(p);
      this._poeFolha(p);
    } else if (ev.kind === "page_deleted") {
      this._folhaSaiu(ev.id);
    } else if (ev.kind === "marks") {
      const marks = { ...(this._data.marks || {}) };
      if (ev.marks) marks[ev.id] = ev.marks;
      else delete marks[ev.id];
      this._data = { ...this._data, marks };
    } else if (ev.kind === "block") {
      this._putBlock(ev.block);
      // archived or someone else's now: Agora goes to what is on for this person (and an empty Agora takes one back)
      const pb = this._pad && this._block(this._pad.block);
      if (this._view().name === "now" && (!pb || !this._mine(pb))) {
        this._peek = null;
        this._choice = null;
        this._setPad(this._nowPad());
      }
    } else if (ev.kind === "block_deleted") {
      this._tiraBloco(ev.id);
    } else if (ev.kind === "block_restored") {
      this._voltaBloco(ev);
    } else if (ev.kind === "category") {
      const categories = this._cats().slice();
      const i = categories.findIndex((c) => c.id === ev.category.id);
      if (i >= 0) categories[i] = ev.category;
      else categories.push(ev.category);
      this._data = { ...this._data, categories };
    } else if (ev.kind === "category_deleted") {
      const blocks = this._data.blocks.map((b) => (b.category === ev.id ? Object.fromEntries(Object.entries(b).filter(([k]) => k !== "category")) : b));
      this._data = { ...this._data, categories: this._cats().filter((c) => c.id !== ev.id), blocks };
    } else if (ev.kind === "reset") {
      this._applyReset(ev.data);
      return;
    } else if (ev.kind === "correria") {
      this._correria = { ...this._correria, ultimo: ev.ultimo || null };
    } else if (ev.kind === "rooms") {
      this._rooms = ev.rooms || null;
    } else if (ev.kind === "notebook") {
      this._notebook = ev.notebook || null;
    } else if (ev.kind === "compras") {
      this._compras = ev.on === true;
    } else if (ev.kind === "settings") {
      // 1.108.0: the CorrerIA option too (its Claude and Gemini come and go in the AI selects)
      const aiChanged = ["ai_entity", "ai_photos", "correria"].some((k) => (ev.app && ev.app[k]) !== this._app(k, undefined));
      const wasOn = this._aiOn();
      const falaMudou = (ev.app && ev.app.correria) !== this._app("correria", undefined); // 1.125.0: the Gemini in the Falar too
      this._data = { ...this._data, periods: ev.periods, app: ev.app };
      if (aiChanged) this._refreshAi();
      if ((falaMudou || !wasOn) && this._aiOn()) this._loadVoice();
    }
    this._tick();
  }

  /** Import, restore or erase on any screen: take the new data as it is. */
  _applyReset(data) {
    const escritas = this._trocaTudo(data);
    this._pad = null;
    this._peek = null;
    this._choice = null;
    this._slotKey = null;
    const v = this._view();
    if (v.name === "block" && !this._block(v.id)) this._go("/blocos", true);
    else this._enterView();
    for (const p of escritas) this._viraNova(p, TUDO_TROCADO);
    this._tick();
  }

  // ------------------------------------------------------------ the pad

  _onInk(ev) {
    const spread = this._spreadText();
    if (spread != null) this._caretAbs = this._absOf(ev.target, ev.target.selectionStart);
    this._onInkText(spread != null ? spread : ev.target.value);
  }

  _lastPad(blockId) {
    const list = this._pagesOf(blockId);
    return { block: blockId, page: list.length ? list[list.length - 1].id : "new" };
  }

  _setPad(pad, { keepTurn = false } = {}) {
    const old = this._pad;
    if (old && pad && old.block === pad.block && old.page === pad.page) return;
    if (!keepTurn) {
      clearTimeout(this._turnTimer);
      this._turn = null;
      this._pendingPad = null;
    }
    this._pad = pad;
    if (old) this._leave(old);
  }

  _padEntryPad(e) {
    if (!e) return null;
    if (e.page && this._page(e.page)) return { block: e.block, page: e.page };
    return this._lastPad(e.block);
  }

  _slot() {
    const entries = this._schedule();
    const min = minutesOf(new Date(this._now));
    return { entries, min, cur: currentAt(entries, min), next: nextAfter(entries, min) };
  }

  /** The red number beside Agora (1.108.3): the notes open now by their own time, the same rule as the Agora. */
  _openNow() {
    return abertasAgora(this._schedule(), minutesOf(new Date(this._now)));
  }

  /** «Agora: 2 anotações abertas» for the reader of the screen; only «Agora» with nothing open. */
  _nowLabel(n) {
    return n ? `Agora: ${n} ${n === 1 ? "anotação aberta" : "anotações abertas"}` : "Agora";
  }

  _keyOf(e) {
    return e ? `${e.min}|${e.block}|${e.page || ""}` : "";
  }

  _pickIn(group) {
    if (!group) return null;
    return group.entries.find((e) => this._keyOf(e) === this._choice) || group.main;
  }

  _nowPad() {
    const { cur } = this._slot();
    if (this._peek) {
      const p = this._padEntryPad(this._pickIn(this._peek));
      if (p) return p;
    }
    if (cur) return this._padEntryPad(this._pickIn(cur));
    // Nothing with a time for this person (block or sheet): no block is "the one of the moment", and Agora says so
    return null;
  }

  _enterView() {
    if (!this._data) return;
    const v = this._view();
    if (v.name !== "shelf") this._sel = null;
    if (v.name === "block") {
      if (!this._block(v.id)) return;
      const want = this._openAt && this._openAt.block === v.id ? this._openAt.page : null;
      this._openAt = null;
      this._setPad(want && (want === "new" || this._page(want)) ? { block: v.id, page: want } : this._lastPad(v.id));
    } else if (v.name === "now") {
      this._peek = null;
      this._choice = null;
      this._setPad(this._nowPad());
      this._scrollChip = true;
    } else if (this._pad) {
      this._leave(this._pad);
    }
    if (v.name === "config") {
      const tab = this._configTab();
      if (tab === "integracoes") {
        this._refreshAi(false);
        if (this._aiOn() && !this._voice) this._loadVoice();
        if (this._aiOn()) this._loadUsage();
      }
      if (tab === "dados") this._loadBackups();
    }
  }

  _tick() {
    this._now = Date.now();
    if (!this._data) return;
    const { cur } = this._slot();
    const key = cur ? `${cur.min}|${cur.entries.map((e) => this._keyOf(e)).join(",")}` : "";
    if (key === this._slotKey) return;
    const first = this._slotKey == null;
    const auto = !first && this._view().name === "now" && !this._peek;
    // Time for another notebook, but never while the page is open for writing:
    // it switches once the keyboard closes.
    const ta = this.renderRoot && this.renderRoot.querySelector("textarea.ink");
    if (auto && ta && this.renderRoot.activeElement === ta) return;
    this._slotKey = key;
    this._choice = null;
    this._scrollChip = true;
    if (auto) this._setPad(this._nowPad());
  }

  _peekAt(group) {
    const { cur } = this._slot();
    this._choice = null;
    const peek = cur && group.min === cur.min ? null : group;
    if (!peek) return this._backToNow();
    this._peek = peek;
    // 1.46.5 (o dono: "se eu clico em voltar ele sai do app"): espiar outro horário ocupa uma entrada do histórico, e o
    // Voltar do celular volta para a folha de agora
    try {
      if (!(history.state && history.state.rvPeek)) history.pushState({ ...(history.state || {}), rvPeek: true }, "");
    } catch (e) {
      /* ignore */
    }
    this._setPad(this._nowPad());
    this._haptic("light");
  }

  _backToNow() {
    if (this._peek && history.state && history.state.rvPeek && !history.state.rvSheet) return history.back(); // the popstate leaves it
    this._peekOff();
  }

  _peekOff() {
    this._peek = null;
    this._choice = null;
    this._scrollChip = true;
    this._setPad(this._nowPad());
  }

  _choose(entry) {
    this._choice = this._keyOf(entry);
    this._setPad(this._padEntryPad(entry));
  }

  _snap(pad) {
    const b = this._block(pad.block);
    const list = this._pagesOf(pad.block);
    const page = pad.page !== "new" ? this._page(pad.page) : null;
    const idx = page ? list.indexOf(page) : list.length;
    const ta = this.renderRoot.querySelector("textarea.ink");
    return {
      text: page ? page.text : "",
      paper: b ? b.paper : "pautado",
      created: page ? page.created : null,
      times: page ? page.times : [],
      num: idx + 1,
      total: list.length + (page ? 0 : 1),
      scroll: ta && this._pad && this._pad.page === pad.page ? ta.scrollTop : 0,
    };
  }

  _flip(dir) {
    if (this._turn || !this._pad) return;
    const pad = this._pad;
    const list = this._pagesOf(pad.block);
    const isNew = pad.page === "new" || !this._page(pad.page);
    const cur = isNew ? list.length : list.findIndex((p) => p.id === pad.page);
    // Tela cheia (1.31.0): round, no new sheet
    const ring = this._fullOn() && list.length > 1;
    let target;
    if (ring && !isNew && dir > 0 && cur >= list.length - 1) target = list[0].id;
    else if (ring && dir < 0 && cur <= 0) target = list[list.length - 1].id;
    else if (this._fullOn() && dir > 0 && (isNew || cur >= list.length - 1)) return this._haptic("light");
    else if (dir > 0) {
      if (isNew) return this._haptic("light");
      if (cur >= list.length - 1) {
        if (!list[cur].text.trim()) return this._showToast("Escreva nesta folha antes de abrir outra.");
        target = "new";
      } else target = list[cur + 1].id;
    } else {
      if (cur <= 0) return this._haptic("light");
      target = list[cur - 1].id;
    }
    this._haptic("light");
    const to = { block: pad.block, page: target };
    if (this._spread()) {
      // the open notebook of a wide screen: the sheet changes without the turning
      const ta = this.renderRoot.querySelector("textarea.ink");
      if (ta && this.renderRoot.activeElement === ta && target !== "new") ta.blur();
      this._setPad(to);
      if (target === "new") this.updateComplete.then(() => (this.renderRoot.querySelector("textarea.ink") || { focus() {} }).focus({ preventScroll: true }));
      return;
    }
    if (target === "new") {
      // Inside the tap, so the phone opens the keyboard.
      const ta = this.renderRoot.querySelector("textarea.ink");
      if (ta) ta.focus({ preventScroll: true });
    } else {
      const ta = this.renderRoot.querySelector("textarea.ink");
      if (ta && this.renderRoot.activeElement === ta) ta.blur();
    }
    if (reduceMotion()) {
      this._setPad(to);
      return;
    }
    if (dir > 0) {
      const snap = this._snap(pad);
      this._setPad(to);
      this._turn = { dir: "next", snap, key: Date.now() };
    } else {
      this._turn = { dir: "prev", snap: this._snap(to), key: Date.now() };
      this._pendingPad = to;
    }
    clearTimeout(this._turnTimer);
    this._turnTimer = setTimeout(() => {
      const next = this._pendingPad;
      this._pendingPad = null;
      if (next) this._setPad(next, { keepTurn: true });
      this._turn = null;
      const ta = this.renderRoot.querySelector("textarea.ink");
      if (ta && !this._turn) ta.scrollTop = 0;
    }, TURN_MS);
  }

  _touchStart(ev) {
    const t = ev.touches && ev.touches[0];
    this._tx = t ? { x: t.clientX, y: t.clientY, at: Date.now() } : null;
  }

  _touchEnd(ev) {
    const s = this._tx;
    this._tx = null;
    const t = ev.changedTouches && ev.changedTouches[0];
    if (!s || !t || Date.now() - s.at > 600) return;
    const dx = t.clientX - s.x;
    const dy = t.clientY - s.y;
    if (Math.abs(dx) > 60 && Math.abs(dy) < 45) this._flip(dx < 0 ? 1 : -1);
  }

  /** Open a block (optionally at a page) in its own screen. */
  async _openPage(blockId, pageId = null) {
    this._closeSheet();
    const v = this._view();
    if ((v.name === "block" && v.id === blockId) || (v.name === "now" && this._pad && this._pad.block === blockId)) {
      this._setPad(pageId ? { block: blockId, page: pageId } : this._lastPad(blockId));
    } else {
      this._openAt = { block: blockId, page: pageId };
      await this._go(`/bloco/${blockId}`);
    }
    if (pageId === "new") {
      this.updateComplete.then(() => {
        const ta = this.renderRoot.querySelector("textarea.ink");
        if (ta) ta.focus({ preventScroll: true });
      });
    }
  }

  // ------------------------------------------------------------ navigation

  _view() {
    const p = (this._path || "").replace(/\/+$/, "");
    let m;
    if ((m = p.match(/^\/bloco\/([a-z0-9]+)$/i))) return { name: "block", id: m[1] };
    if (p === "/blocos") return { name: "shelf" };
    if (p === "/buscar") return { name: "search" };
    // Mais is a menu (/mais): Categorias (/categorias), Relatório (/relatorio; 1.73.0: a screen of the app), Configurações
    // (/config/<aba>) and, last, Sobre (/sobre)
    if (p === "/mais") return { name: "more" };
    if (p === "/graficos") return { name: "graficos" };
    if (p === "/relatorio") return { name: "relatorio" };
    if (p === "/categorias") return { name: "categorias" };
    if (p === "/sobre") return { name: "sobre" };
    if ((m = p.match(/^\/config(?:\/(integracoes|dados|aparencia|opcoes))?$/))) return { name: "config", tab: m[1] || "integracoes" };
    return { name: "now" };
  }

  async _go(path, replace = false, extra = null) {
    if (this._sheet) this._closeSheet();
    this._buscaSaiu(); // 1.58.0: a busca é da tela de onde se saiu
    // Let the sheet's history entry go first, so Back never lands on a stale screen.
    if (this._popping) await this._popping;
    // 1.46.5: saindo do Agora espiando outro horário, a entrada do espiar vira a da tela nova (não sobra no caminho da volta)
    const overPeek = !replace && !!(history.state && history.state.rvPeek && !history.state.rvSheet);
    const depth = ((history.state && history.state.rvDepth) || 0) + (replace || overPeek ? 0 : 1);
    const state = { ...(extra || {}), rvDepth: depth, rvPath: path };
    if (replace || overPeek) history.replaceState(state, "");
    else history.pushState(state, "");
    this._path = path;
    this._enterView();
    const main = this.renderRoot && this.renderRoot.querySelector("main");
    if (main) main.scrollTo({ top: 0, behavior: "instant" });
  }

  _back() {
    if (history.state && history.state.rvDepth > 0) history.back();
    else this._go("", true);
  }

  /** A row of the menu Mais: its screen goes over the menu, so Back returns to it. */
  _openFromMenu(path) {
    this._haptic("light");
    this._go(path, false, { rvUp: true });
  }

  /**
   * Mais › Relatório (1.73.0; o dono: "pq o relatório do inventaria trás e deixa o menu lateral e quando eu faço
   * isso no do memoria e no do resolvia ele faz totalmente diferente?"; "Igual ao InventarIA"): uma tela do app
   * (/relatorio), com a barra lateral e o ‹ Mais; o relatório é a parte que o servidor faz (relatorio?parte=1), no
   * <rel-corpo> (relatorio.js); a categoria e o bloco escolhidos ficam para a próxima vez (memoria.relatorio).
   */
  _openReport() {
    if (this._view().name !== "relatorio") this._go("/relatorio");
  }

  /** As consultas do relatório: a parte da tela (com o tema) e o PDF (a categoria, o bloco, os cartões da Ordem dos cartões e a cor do app). */
  _repQuery(parte) {
    const last = local.get(REPORT_KEY, {}) || {};
    const q = new URLSearchParams();
    if (parte) q.set("parte", "1");
    if (last.categoria && (last.categoria === "sem" || this._cat(last.categoria))) q.set("categoria", last.categoria);
    if (last.bloco && this._block(last.bloco)) q.set("bloco", last.bloco);
    if (parte) q.set("tema", this._dark ? "escuro" : "claro");
    q.set("cor", this._accent().fill);
    q.set("ordem", cartoesDoRelatorio(this._data.app).join(",")); // 1.129.0: vai no pedido, para a tela não esperar o ajuste ser gravado
    return q.toString();
  }

  /** Uma escolha do alto do relatório (a categoria tira o bloco), guardada para a próxima vez. */
  _repEscolher(k, v) {
    const last = { ...(local.get(REPORT_KEY, {}) || {}) };
    last[k] = v || "";
    if (k === "categoria") last.bloco = "";
    local.set(REPORT_KEY, last);
    this.requestUpdate();
  }

  /** Busca a parte do relatório quando a tela abre ou uma escolha, o tema ou a cor mudam (sair da tela esquece). 1.119.0: na
   *  casa sem folha nenhuma (ou com os dados que não abriram) não há o que pedir; com a primeira, de qualquer aparelho, ele vem. */
  _repLoad() {
    if (this._view().name !== "relatorio" || this._dadosNaoAbriu() || !temFolha(this._data)) {
      this._repKey = null;
      this._repErro = "";
      return;
    }
    // 1.111.0: o <rel-corpo> tem o Shadow DOM só dele, sem o CSS do app: o estilo do aviso vai junto, como no relatório
    const aviso = (t) => `<style>p{margin:16px 0;color:var(--rv-text-2,#888)}</style><p>${t}</p>`;
    if (!this.api.reportUrl) {
      if (this._repKey !== "previa") {
        this._repKey = "previa";
        this._repHtml = aviso("Na prévia, o relatório não abre.");
        this.requestUpdate();
      }
      return;
    }
    const key = this._repQuery(true);
    if (this._repKey === key) return;
    this._repKey = key;
    if (!this._repHtml) this._repHtml = aviso("Abrindo o relatório…");
    fetch(this.api.reportUrl(key))
      .then((res) => (res.ok ? res.text() : Promise.reject(semFrase(res))))
      .then((t) => {
        if (this._repKey !== key) return;
        const d = dadosDaParte(t);
        this._repErro = "";
        this._repHtml = t;
        this._repEscolhas = d.escolhas;
        this.requestUpdate();
        this._repEmojis(d.faltam);
      })
      .catch((e) => {
        if (this._repKey !== key) return;
        // 1.118.0: a chave fica (sem ela, cada desenho da tela pedia o relatório outra vez, sem parar)
        this._repErro = e.code === "sessao" ? e.message : naoVeio(e, "MemorIA");
        this.requestUpdate();
      });
  }

  /** 1.118.0: o Tentar de novo do relatório; a volta da conexão faz o mesmo. */
  _repDeNovo() {
    this._repErro = "";
    this._repKey = null;
    this.requestUpdate();
  }

  /**
   * 1.104.0: o histórico dos Gráficos (lib/historico.js: as folhas escritas por dia e pessoa, os blocos usados no Agora e
   * desde quando cada item aberto está aberto), pedido cada vez que a tela abre; até chegar, as contas usam as datas das
   * folhas, e o que está na tela fica à vista (Trocar o filtro não pisca).
   */
  _histLoad() {
    const aqui = this._view().name === "graficos";
    const entrou = aqui && !this._histAqui;
    this._histAqui = aqui;
    if (!entrou || !this.api.historico) return;
    this.api
      .historico()
      .then((h) => {
        this._hist = h;
        this._histFalhou = false;
        this.requestUpdate();
      })
      .catch(() => {
        this._histFalhou = true; // 1.118.0: a volta da conexão pede de novo (o _voltou)
      });
  }

  /** Os emojis que o PDF ainda não tem: desenhados aqui e mandados ao servidor; o Baixar PDF espera (até 4 segundos). */
  _repEmojis(faltam) {
    const g = faltam && faltam.length ? desenharEmojis(faltam) : {};
    if (!Object.keys(g).length) return;
    const fim = () => {
      clearTimeout(t);
      this._repEsperando = false;
      this.requestUpdate();
    };
    const t = setTimeout(fim, 4000);
    this._repEsperando = true;
    this.requestUpdate();
    fetch(new URL("relatorio/emojis", location.href), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ glifos: g }) }).then(fim, fim);
  }

  /** O Baixar PDF: pela página do Home Assistant (o app do Android); na prévia, o aviso. */
  _baixarPdf(e) {
    if (!this.api.reportUrl) {
      e.preventDefault();
      return this._showToast("Na prévia o PDF não é baixado.");
    }
    if (this._repEsperando) return e.preventDefault();
    if (baixarNoTopo(e)) this._showToast("Baixando o PDF…");
  }

  /** A tela do relatório (como a do InventarIA): o alto de toda tela com o ‹ Mais, as escolhas e o Baixar PDF, e o relatório. */
  _renderReport() {
    // 1.86.2 (o dono: "os relatórios também não mostram o titulo, devem mostrar igual as outras abas"; "pq o gráfico mostra
    // o mais, se ele não veio da sessão mais?"): o alto de toda tela, com o título; o ‹ Mais só sem a barra lateral
    const cabeca = this._renderHead("Relatório", null, !this._sideOn());
    // 1.119.0: sem folha nenhuma, quando o relatório aparece e o próximo passo (dizia só «Nenhum bloco.»)
    if (this._dadosNaoAbriu() || !temFolha(this._data)) return html`<section class="page relatorio-tela">${cabeca}${this._vazia("clipboard-list", "Nenhuma folha", html`<p>O relatório aparece quando houver folhas escritas.</p>`, !this._allBlocks().length, true)}</section>`;
    const esc = this._repEscolhas;
    const pdf = this.api.reportUrl ? this.api.reportUrl(this._repQuery(false)).replace(/\/relatorio\?/, "/relatorio.pdf?") : "#";
    const nada = !cartoesDoRelatorio(this._data.app).length; // 1.129.5: todos os cartões escondidos, não há PDF
    // 1.127.0 (o dono, com o print da caixa fechada: "nao deveria ser assim a lsita, deveria aparecer todas na tela, conforme padrão"): um botão por categoria e por bloco, na cor
    // dele (eram duas caixas fechadas); os arquivados no fim, com a caixa de arquivo no lugar da cor
    const cor = (k, id) => {
      const b = k === "bloco" && this._allBlocks().find((x) => x.id === id);
      const c = k === "categoria" && this._cat(id);
      return b ? this._cv(b) : c ? colorVars(colorById(c.color) || colorById("grafite"), this._dark) : "";
    };
    const opt = (k, v, nome, ic, cv = "") => {
      const on = (esc[k] || "") === v;
      return html`<button type="button" class="pick ${cv ? "list" : ""} ${on ? "on" : ""}" style=${cv} role="radio" aria-checked=${on ? "true" : "false"} @click=${() => {
        this._haptic("light");
        this._repEscolher(k, v);
      }}>${cv ? html`<span class="dot"></span>` : icon(ic)}<span>${nome}</span></button>`;
    };
    const grupo = (id, ic, titulo, opcoes) => html`<div class="field"><span class="flabel" id=${id}>${icon(ic, "lbl-ic")}${titulo}</span><div class="chip-row grid" role="radiogroup" aria-labelledby=${id}>${opcoes}</div></div>`;
    const nome = (lista, id) => (lista.find((x) => x.id === id) || {}).nome;
    const val = esc && ([esc.categoria === "sem" ? "Sem categoria" : nome(esc.categorias, esc.categoria), nome(esc.blocos, esc.bloco)].filter(Boolean).join(", ") || "Todos os blocos");
    // 1.119.0: no Filtros de Blocos, cada escolha com o título e o ícone (eram duas caixas sem nome)
    const filtros = esc
      ? this._renderFiltros(
          "filtros",
          REPORT_FOLD_KEY,
          val,
          html`${esc.categorias.length
            ? grupo("rep-cat", "tag", "Categoria", [opt("categoria", "", "Todas", "layers"), ...esc.categorias.map((c) => opt("categoria", c.id, c.nome, "tag", cor("categoria", c.id))), ...(esc.sem ? [opt("categoria", "sem", "Sem categoria", "x")] : [])])
            : nothing}
          ${grupo("rep-bloco", "notebook", "Bloco", [opt("bloco", "", "Todos", "layers"), ...[...esc.blocos].sort((a, b) => !!a.arquivado - !!b.arquivado).map((b) => opt("bloco", b.id, b.nome, b.arquivado ? "archive" : "notebook", b.arquivado ? "" : cor("bloco", b.id)))])}`,
        )
      : nothing;
    return html`<section class="page relatorio-tela">
      ${cabeca}
      ${/* 1.121.1 (o dono, com o print do Relatório: "cade opção de retrair? só dos filtros no caso dos relatórios"; "e o baixar pdf deve estar fora do retrair"; "igual o gerencia"): só o Filtros no cartão, e o Baixar PDF fora */ ""}
      <div class="rep-tools">
        ${esc ? html`<div class="panel alto-lista">${filtros}</div>` : nothing}
        ${nada
          ? html`<button type="button" class="btn primary" disabled>${icon("download")}Baixar PDF</button>`
          : html`<a class="btn primary" href=${pdf} download=${(esc && esc.pdf) || "anotacoes.pdf"} aria-disabled=${this._repEsperando ? "true" : "false"} @click=${(e) => this._baixarPdf(e)}>${icon("download")}Baixar PDF</a>`}
      </div>
      ${this._repErro
        ? deNovo(this._repErro, () => this._repDeNovo())
        : html`<rel-corpo class="rep-corpo" .html=${this._repHtml || ""}></rel-corpo>
          ${this._repHtml ? html`<button type="button" class="now-order" @click=${() => this._openSheet("relatorio")}>${icon("sliders-horizontal")}Ordem dos cartões</button>` : nothing}`}
    </section>`;
  }

  /** A screen of Mais opened from its menu (Back returns to the menu). */
  _fromMenu() {
    return IN_MORE.includes(this._view().name) && !!(history.state && history.state.rvUp);
  }

  /** "‹ Mais", Mais in the bar and the swipe to the right on a screen of Mais: back to the menu. */
  _toMenu() {
    if (this._fromMenu()) history.back();
    else this._go("/mais", true);
  }

  // Arrastar para o lado: Agora ⇄ Blocos ⇄ Buscar ⇄ Mais, like the other apps; inside a block, to the right
  // goes back, and on a screen of Mais, to the right goes back to the menu. The notebook keeps its own swipe
  // (it turns the page), and so do the rows that scroll sideways.
  _onSwipeStart(e) {
    this._sw = this._sheet || this._cam || this._turn ? null : swipeStart(e, ".pad");
  }

  _onSwipeEnd(e) {
    const d = swipeEnd(e, this._sw);
    this._sw = null;
    if (!d || this._sheet || this._cam) return;
    const order = [
      ["now", ""],
      ["shelf", "/blocos"],
      ["search", "/buscar"],
      ["more", "/mais"],
    ];
    const name = this._view().name;
    if (name === "block") {
      if (d > 0) return;
      this._haptic("light");
      this._back();
      return;
    }
    if (IN_MORE.includes(name)) {
      if (d > 0) return;
      this._haptic("light");
      this._toMenu();
      slideIn(this, "more", d);
      return;
    }
    const i = order.findIndex(([n]) => n === name);
    const j = i + d;
    if (i < 0 || j < 0 || j >= order.length) return;
    this._haptic("light");
    this._goTab(order[j][1]);
    slideIn(this, order[j][0], d);
  }

  /** Leave a history entry we pushed (sheet, camera; n: two for a window opened from another); resolves once it is gone. */
  _popEntry(flag, n = 1) {
    if (!(history.state && history.state[flag])) return Promise.resolve();
    const p = new Promise((resolve) => {
      const done = () => {
        clearTimeout(timer);
        this._popWaiters = (this._popWaiters || []).filter((f) => f !== done);
        if (this._popping === p) this._popping = null;
        resolve();
      };
      const timer = setTimeout(done, 600);
      this._popWaiters = [...(this._popWaiters || []), done];
    });
    this._popping = p;
    history.go(-n);
    return p;
  }

  /** O cursor no Procurar da tela, se ela tem um. */
  _focaBusca() {
    const c = [...this.renderRoot.querySelectorAll("main input[type=search]")].find((i) => i.offsetWidth);
    if (c) {
      c.focus();
      c.select();
    }
    return !!c;
  }

  _goTab(path) {
    const view = this._view().name;
    if (IN_MORE.includes(view)) {
      if (path === "/mais") return this._toMenu();
      if (path !== "" && this._fromMenu()) {
        // the menu under this screen goes too: as if the tab were tapped on the menu
        this._afterPop = path;
        history.back();
        return;
      }
    }
    if (path === "") {
      if (view === "now") {
        if (this._peek) this._backToNow();
        const main = this.renderRoot.querySelector("main");
        if (main) main.scrollTo({ top: 0 });
        return;
      }
      // Agora is the first screen: go all the way back to it.
      const depth = (history.state && history.state.rvDepth) || 0;
      if (depth > 0) history.go(-depth);
      else this._go("", true);
      return;
    }
    if (path === "/blocos" && view === "block") {
      this._go(path, true);
      return;
    }
    // Switching between tabs replaces the entry so Back always returns to Agora.
    this._go(path, view !== "now");
  }

  /**
   * The owner: "na primeira vez que eu clico em voltar até funciona, na segunda ele sai". What opens over a window (the
   * microphone, the menu of the clip, the ready questions of the Conversa) takes an entry of the history when it opens, in
   * the tap: an entry put after a Back (with no tap) is skipped by Chrome, and the next Back would leave the app.
   */
  _overWant() {
    return !!(this._sheet && (this._rec || this._chatRec || (this._sheet === "chat" && chatAberto())));
  }

  _overSync() {
    if (!this._sheet || this._cam) return;
    const has = !!(history.state && history.state.rvOver);
    const want = this._overWant();
    if (want && !has) {
      try {
        history.pushState({ ...(history.state || {}), rvOver: true }, "");
      } catch (e) {
        /* ignore */
      }
    } else if (!want && has && !this._overPop) {
      this._overPop = true;
      history.back();
    }
  }

  _onPopState() {
    this._sobra = false; // 1.64.3: a entrada que sobrou da câmera saiu (o Voltar na escolha da foto)
    if (this._foto && !(history.state && history.state.rvFoto)) return this._fechaFoto(true); // o Voltar fecha só a foto
    // o PADROES.md (o dono: "se eu clico em voltar enquanto está gravando não deve sair do app, só deve parar de gravar"):
    // a gravação e o menu do clipe (ou as perguntas prontas) da Conversa têm a entrada deles (_overSync); o Voltar que a tira
    // só para a gravação ou fecha o menu, e a janela continua aberta
    if (this._overPop) {
      this._overPop = false;
      for (const done of [...(this._popWaiters || [])]) done();
      return;
    }
    // 1.64.2: saiu a entrada do passo da Nova folha (o Colar mensagem, o Falar, as fotos): volta para as opções
    if (this._passo && !(history.state && history.state.rvStep)) {
      this._passo = false;
      if (this._sheet === "new" && history.state && history.state.rvSheet && !this._cam) {
        if (this._sair) return this._sairDescartar(); // o Voltar com a pergunta aberta fecha sem salvar, como nas outras janelas
        this._stopVoice();
        this._importToken = 0;
        this._setForm({ step: "pick", error: null, note: null, rec: "off" });
        for (const done of [...(this._popWaiters || [])]) done();
        return;
      }
    }
    if (this._sheet && history.state && history.state.rvSheet && !history.state.rvOver && !this._cam && this._overWant()) {
      const voz = !!this._rec;
      if (voz) this._stopVoice();
      if (this._chatRec) this._chatMicCancel();
      chatFresh();
      if (voz && this._form && this._form.step === "voice") this._setForm({ rec: "off" });
      this.requestUpdate();
      for (const done of [...(this._popWaiters || [])]) done();
      return;
    }
    // 1.58.0 (o dono: "se eu altero algo e clico em fechar ou voltar, deve perguntar"): o Voltar numa janela com mudança
    if (this._sheet && !this._parentSheet && (this._guardaPula || !(history.state && history.state.rvSheet)) && !this._cam && this._guardaPop()) {
      for (const done of [...(this._popWaiters || [])]) done();
      return;
    }
    if (this._cam && !(history.state && history.state.rvCam)) this._closeCamera(true);
    // a window opened from another one (a confirmation): Back returns to that one
    if (this._parentSheet && !(history.state && history.state.rvSub)) {
      const parent = this._parentSheet;
      this._parentSheet = null;
      if (this._sheet && history.state && history.state.rvSheet) {
        this._sheet = parent.sheet;
        this._form = parent.form;
      }
    }
    if (this._sheet && !(history.state && history.state.rvSheet)) {
      this._stopVoice();
      this._chatStop();
      this._sheet = null;
      this._form = null;
    }
    // Agora: espiando outro horário, o Voltar volta para a folha de agora (1.46.5)
    if (this._peek && !(history.state && history.state.rvPeek) && !this._sheet) this._peekOff();
    // Blocos › Selecionar: Back leaves it
    if (this._sel && !(history.state && history.state.rvSel) && !this._sheet) this._sel = null;
    const path = (history.state && history.state.rvPath) || "";
    if (path !== this._path) {
      this._path = path;
      const v = this._view();
      // An old history entry can point to a block deleted since then.
      if (v.name === "block" && this._data && !this._block(v.id)) this._go("/blocos", true);
      else this._enterView();
      if (v.name === "search") this._folhasNoLugar();
    }
    for (const done of [...(this._popWaiters || [])]) done();
    // a tab of the bar tapped on a screen of Mais: once back on the menu, the tab in its place
    const to = this._afterPop;
    this._afterPop = null;
    if (to != null) this._go(to, true);
  }

  async _openSheet(sheet, form = null) {
    const wasOpen = !!this._sheet;
    if (!wasOpen && this._popping) await this._popping;
    this._sheet = sheet;
    this._form = form;
    this._falta = "";
    this._guardaAbriu(); // 1.58.0: o que era, para perguntar antes de fechar sem salvar
    // 1.61.0: no computador, o foco vai para a janela (o Tab seguinte é o primeiro campo dela), não fica na tela de trás
    if (!wasOpen && matchMedia("(hover: hover) and (pointer: fine)").matches)
      this.updateComplete.then(() => {
        const sh = this.renderRoot && this.renderRoot.querySelector(".sheet");
        if (sh && !sh.contains(this.renderRoot.activeElement)) sh.focus({ preventScroll: true });
      });
    if (!wasOpen) {
      try {
        history.pushState({ ...(history.state || {}), rvSheet: true }, "");
      } catch (e) {
        /* ignore */
      }
    }
  }

  _closeSheet() {
    if (!this._sheet) return Promise.resolve();
    this._releaseImages();
    this._stopVoice();
    if (this._sheet === "chat") this._chatStop();
    const sub = !!this._parentSheet;
    const passo = !!(history.state && history.state.rvStep);
    this._parentSheet = null;
    this._passo = false;
    this._sheet = null;
    this._form = null;
    const sobra = this._sobra && !passo;
    this._sobra = false;
    return this._popEntry("rvSheet", (sub ? 2 : 1) + (passo || sobra ? 1 : 0) + (history.state && history.state.rvOver ? 1 : 0)); // the entry of the microphone or the clip too
  }

  /** 1.64.2 (o dono: "quando clico em voltar deve voltar mas ele fecha a tela de novo"): na Nova folha, o Colar mensagem, o
   *  Falar e as fotos ganham uma entrada no histórico (rvStep); o Voltar e a seta voltam para as opções. */
  _passoEntra(troca = false) {
    if (this._sheet !== "new" || (history.state && history.state.rvStep)) return;
    // 1.64.3: depois da câmera, a entrada dela vira a do passo (troca), sem voltar e pôr outra: uma entrada posta logo depois
    // de um Voltar, sem um toque novo, o Chrome pula, e o Voltar fechava a Nova folha
    const st = { ...(history.state || {}), rvStep: true, rvOver: false, rvCam: false };
    try {
      if (troca || this._sobra) history.replaceState(st, "");
      else history.pushState(st, "");
      this._passo = true;
    } catch (e) {
      /* ignore */
    }
    this._sobra = false;
  }

  /** 1.64.3: desistiu da escolha da foto depois da câmera (o Escolher foto dela): a entrada que sobrou da câmera sai. */
  _sobraSai() {
    if (!this._sobra) return;
    this._sobra = false;
    if (history.state && history.state.rvSheet && !history.state.rvStep) history.back();
  }

  /** A window opened from another one (a confirmation): Back, the X and Cancelar return to that one. */
  _openSubSheet(sheet, form) {
    if (!this._sheet) return this._openSheet(sheet, form);
    this._parentSheet = { sheet: this._sheet, form: this._form };
    this._sheet = sheet;
    this._form = form;
    try {
      history.pushState({ ...(history.state || {}), rvSheet: true, rvSub: true }, "");
    } catch (e) {
      /* ignore */
    }
  }

  /** The X, Cancelar, a tap outside and Esc: back to the window under this one, or closed. */
  _sheetBack() {
    if (this._parentSheet && history.state && history.state.rvSub) history.back();
    else this._fechar(); // 1.58.0: com mudança, a pergunta
  }

  /** 1.58.0: as janelas com Salvar e o que salva cada uma (o GuardaMixin pergunta antes de fechar sem salvar). */
  _guardaSalvar(sheet) {
    return { block: "_saveBlockSheet", category: "_saveCategorySheet", bulk: "_applyBulk", pagemenu: "_savePageMenu", new: "_salvarNova" }[sheet] || null;
  }

  /** 1.119.0: na Nova folha, a mudança é o texto (o colado, o que a IA leu, o escrito); o bloco e as fotos, não. */
  _mudou() {
    return this._sheet === "new" ? !!this._guarda && !!this._textoDaNova().trim() : super._mudou();
  }

  /** O texto da Nova folha no passo em que ela está: o já lido pela IA e corrigido ou, sem ele, o colado. */
  _textoDaNova() {
    const { result, text } = this._form || {};
    return result || text || "";
  }

  /** O Salvar da pergunta, ao fechar a Nova folha: a folha, no bloco escolhido. */
  _salvarNova() {
    this._importToken = 0; // a leitura que ainda vinha não vale mais
    return this._createFromText(this._textoDaNova());
  }

  _openConfirm(form) {
    return this._openSubSheet("confirm", form);
  }

  _setForm(changes) {
    if (this._falta && this._falta in changes) this._falta = ""; // escreveu: sai o vermelho
    this._form = { ...this._form, ...changes };
  }

  /** 1.72.0 (o PADROES.md, «Campo obrigatório»; o dono: "o foco deve ir para o campo obrigatório quando rodado em desktop,
   *  no celular nunca ir para o campo automático, pois isso iria disparar o teclado do celular"): o Salvar recusou o campo
   *  vazio (o data-obrigatorio dele); a borda vermelha (aria-invalid, até a pessoa escrever) e, no computador, o foco nele;
   *  no celular, nunca o foco: só a rolagem até ele, quando está fora da tela. */
  async _recusar(campo) {
    this._falta = campo;
    await this.updateComplete;
    campoRecusado(this.renderRoot && this.renderRoot.querySelector(`.sheet [data-obrigatorio="${campo}"]`));
  }

  // ------------------------------------------------------------ feedback

  _haptic(type) {
    if (this.env && this.env.haptic) this.env.haptic(type);
  }

  _showToast(text, action = null) {
    if (this._toastTira) this._toastTira();
    this._toast = { text, action, id: Date.now() };
    this._toastTira = daquiA(tempoDoAviso(text, !!action), () => (this._toast = null));
  }

  _userName() {
    const p = parentHass();
    const name = (this._user && this._user.name) || (p && p.user && p.user.name) || "";
    return name.trim().split(/\s+/)[0];
  }

  /** 1.120.0: só quem administra o Home Assistant importa, restaura e apaga tudo (o servidor confere: lib/administra.js). */
  _administra() {
    return administra();
  }

  // ------------------------------------------------------------ AI (Mais › Configurações › Integrações)

  /** Usar IA: on unless turned off (off, no reading by AI, no Falar, no Conversa). */
  _aiOn() {
    return this._app("ai_off", false) !== true;
  }

  /** The AI as the screens see it: with Usar IA off, none. */
  _aiEff() {
    return this._aiOn() ? this._ai || {} : { ready: false, images: false, entities: [], off: true };
  }

  async _setAiOn(on) {
    await this._saveSettings({ app: { ai_off: on ? null : true } });
    if (on) {
      this._refreshAi();
      this._loadVoice(true);
    }
  }

  // ------------------------------------------------------------ Falar

  /** Whether Falar works here (the speech-to-text of Home Assistant). */
  async _loadVoice(fresh = false) {
    if (!this.api || !this.api.voiceStatus) return;
    try {
      this._voice = await this.api.voiceStatus(fresh);
    } catch (err) {
      this._voice = { ready: false, fora: true, reason: err.message }; // não se sabe se há fala para texto
    }
    this.requestUpdate();
  }

  /** Mais › Configurações › Integrações › Falar: the speech-to-text the app uses ("" = the voice assistant's). */
  async _chooseVoice(id) {
    await this._saveSettings({ app: { voice_engine: id || null } });
    await this._loadVoice(true);
    this._showToast("Fala para texto atualizada");
  }

  /** Falar, at the top right of the screens: say a sheet; the AI organizes it and you review. */
  _renderMicBtn() {
    if (!this._aiOn() || !this._voice || !this._voice.ready) return nothing;
    return html`<button class="mic-top" aria-label="Falar: adicionar folha falando" title="Falar" @click=${() => this._openNew("voice")}>${icon("mic")}<span class="top-lbl">Falar</span></button>`;
  }

  async _startVoice() {
    if (this._rec || !this._form) return;
    this._setForm({ step: "voice", rec: "starting", secs: 0, level: 0, error: null });
    const rec = new Recorder((lvl) => (this._voiceLevel = lvl));
    this._rec = rec;
    try {
      await rec.start();
    } catch (err) {
      rec.cancel();
      if (this._rec === rec) this._rec = null;
      if (this._form && this._form.step === "voice") this._setForm({ rec: "off", error: micError(err) });
      return;
    }
    if (this._rec !== rec || !this._form || this._form.step !== "voice") return rec.cancel();
    this._setForm({ rec: "on" });
    clearInterval(this._recTimer);
    this._recTimer = setInterval(() => {
      if (this._rec !== rec) return clearInterval(this._recTimer);
      const secs = rec.seconds();
      this._setForm({ secs, level: this._voiceLevel || 0 });
      if (secs >= VOICE_MAX_S) this._finishVoice();
    }, 120);
  }

  _stopVoice() {
    clearInterval(this._recTimer);
    if (this._rec) this._rec.cancel();
    this._rec = null;
  }

  async _finishVoice() {
    const rec = this._rec;
    if (!rec) return;
    clearInterval(this._recTimer);
    this._rec = null;
    const pcm = rec.stop();
    if (pcm.length < VOICE_RATE * 0.4) {
      this._setForm({ rec: "off", error: "Não ouvi nada. Toque no microfone e fale." });
      return;
    }
    const token = (this._importToken = Date.now());
    this._setForm({ step: "loading", error: null, prevStep: "voice", loadingText: "Transcrevendo o que você disse…" });
    try {
      const r = await this.api.voiceText(pcm);
      if (this._importToken !== token || this._sheet !== "new") return;
      // what was said is read like a pasted message: the AI organizes it, you review
      this._setForm({ text: r.text, heard: r.text, result: "" });
      this._readText(true);
    } catch (err) {
      if (this._importToken !== token || this._sheet !== "new") return;
      this._setForm({ step: "voice", rec: "off", error: err.message || "Não consegui transcrever." });
    }
  }

  _renderVoiceStep(head) {
    const f = this._form;
    const on = f.rec === "on";
    const mm = Math.floor((f.secs || 0) / 60);
    const ss = String(Math.floor((f.secs || 0) % 60)).padStart(2, "0");
    const target = this._block(f.target);
    return html`
      ${head}
      <div class="voice ${on ? "on" : ""}">
        ${/* 1.121.0: ouvindo, o círculo só mostra a voz; quem termina é o Pronto, embaixo (eram dois botões para a mesma coisa) */ ""}
        ${on
          ? html`<div class="voice-mic" style="--lvl:${(f.level || 0).toFixed(2)}" aria-hidden="true"><span class="voice-ring"></span>${icon("mic")}</div>`
          : html`<button class="voice-mic" aria-label="Começar a falar" @click=${() => this._startVoice()}><span class="voice-ring"></span>${icon("mic")}</button>`}
        <div class="voice-state">${on ? html`<b>Ouvindo…</b> <span class="voice-time">${mm}:${ss}</span>` : f.rec === "starting" ? "Abrindo o microfone…" : "Toque no microfone e fale"}</div>
        <p class="voice-hint">${on ? "Toque em Pronto quando terminar." : html`Por exemplo: <i>“Reunião de sexta: levar o orçamento e confirmar o horário com a Ana”</i>.`}</p>
        ${target ? html`<p class="voice-hint">Vai para <b>${target.name}</b> (dá para trocar na revisão).</p>` : nothing}
      </div>
      ${f.error ? html`<div class="imp-error">${icon("circle-alert")}<span>${f.error}</span></div>` : nothing}
      <div class="sheet-actions">
        <button class="btn primary" ?disabled=${!on} @click=${() => this._finishVoice()}>${icon("sparkles")}Pronto</button>
      </div>
    `;
  }

  /** Mais › Configurações › Integrações › Falar. */
  _renderVoicePanel() {
    const v = this._voice;
    const sel = this._app("voice_engine", "") || "";
    const opts = (v && v.options) || [];
    const checking = !v || this._voiceChecking;
    const tone = checking ? "off" : v.ready && !v.missing ? "ok" : v.ready ? "warn" : "bad";
    const title = checking ? "Verificando…" : v.ready ? "Pronto para ouvir" : "Sem fala para texto";
    const detail = checking ? "" : v.ready ? `Transcreve com ${v.name}.${v.missing ? " O escolhido não foi encontrado: usando o automático." : ""}` : v.reason || "";
    const again = async () => {
      this._voiceChecking = true;
      this.requestUpdate();
      await this._loadVoice(true);
      this._voiceChecking = false;
      this.requestUpdate();
    };
    return html`<div class="panel" id="falar">
      ${this._secHead("mic", "Falar", "Quem transforma a sua fala em texto.")}
      <div class="ai-state ${tone}"><span class="dot"></span><div><b>${title}</b>${detail ? html`<span>${detail}</span>` : nothing}</div></div>
      ${opts.length || sel
        ? html`<label class="field">
            <span class="flabel">${icon("mic", "lbl-ic")}Fala para texto</span>
            <select class="select" aria-label="Fala para texto" @change=${(e) => this._chooseVoice(e.target.value)}>
              <option value="" ?selected=${!sel}>Automático${v && v.auto ? `: ${v.auto.name}` : ""}</option>
              ${opts.map((o) => html`<option value=${o.id} ?selected=${o.id === sel}>${o.name}</option>`)}
              ${sel && !opts.some((o) => o.id === sel) ? html`<option value=${sel} selected>${sel === "correria.gemini" ? "Gemini (pelo CorrerIA)" : sel} (não encontrado)</option>` : nothing}
            </select>
            ${sel === "correria.gemini" && v && !v.missing
              ? html`<span class="field-hint">${icon("info")}<span>O áudio vai para o Google. No nível grátis, o Google usa o áudio para melhorar os produtos dele.</span></span>`
              : nothing}
          </label>`
        : nothing}
      <div class="ai-actions"><button class="btn outline" ?disabled=${checking} @click=${again}>${icon("rotate-ccw")}Verificar de novo</button></div>
      ${v && !v.ready && !v.fora
        ? html`<div class="steps-box">
            <b>Como configurar</b>
            <ol class="steps">
              <li>Com o <a class="site" href="https://www.nabucasa.com/" target="_blank" rel="noopener noreferrer">Home Assistant Cloud</a>, a fala para texto já vem pronta.</li>
              <li>Sem ele, instale o app Whisper e aceite a integração que o Home Assistant oferecer. Ele é de graça e roda em casa.</li>
              <li>Volte aqui, toque em Verificar de novo e escolha o motor na lista.</li>
            </ol>
          </div>`
        : nothing}
    </div>`;
  }

  /** Mais › Configurações › Integrações › Uso da IA: the calls counted by the server (uso_ia.json), like the other apps. */
  async _loadUsage() {
    if (!this.api.usage) return;
    try {
      this._usage = await this.api.usage();
    } catch (err) {
      this._usage = null;
    }
    this.requestUpdate();
  }

  _renderUsage() {
    const ai = this._ai || {};
    return usagePanel({
      u: this._usage,
      day: this._usageDay,
      onDay: (d) => ((this._usageDay = d), this.requestUpdate()),
      head: this._secHead("chart-column", "Uso da IA", "Quantas vezes o app usou a IA, dia a dia."),
      app: "MemorIA",
      using: [ai.using && ai.using.id, ai.photos && ai.photos.id], // a de conversar e a de ler fotos: o consumo de cada uma
      names: Object.fromEntries((ai.entities || []).map((e) => [e.id, e.name])),
      kinds: USO_NOMES,
    });
  }

  async _refreshAi(force = true) {
    if (!force && Date.now() - this._aiAt < 60000) return;
    this._aiChecking = true;
    this.requestUpdate();
    try {
      this._ai = await this.api.aiStatus();
    } catch (err) {
      this._ai = { ...this._ai, ready: false, images: false, reason: err.message };
    }
    this._aiAt = Date.now();
    this._aiChecking = false;
    this.requestUpdate();
  }

  /** 1.34.0: key ai_entity (for conversing and reading text) or ai_photos (for photos and PDFs; none: the same). */
  async _chooseAi(id, key = "ai_entity") {
    await this._saveSettings({ app: { [key]: id } });
    await this._refreshAi();
    this._showToast("IA do app atualizada");
  }

  _openAiSettings() {
    this._closeSheet();
    this._go("/config", this._view().name !== "now").then(() =>
      this.updateComplete.then(() => {
        const el = this.renderRoot.querySelector("#leitura-ia");
        if (el) el.scrollIntoView({ block: "start", behavior: "smooth" });
      }),
    );
  }

  // ------------------------------------------------------------ Dados (export, backup, import, versions)

  /** 1.129.4: por que a lista de uma janela não veio. O motivo que o servidor deu (quem pode, a folha que saiu) fica; sem rede ou sem
   *  resposta, a frase da família. */
  _porqueNaoVeio(err) {
    return ["unauthorized", "unavailable", "gone"].includes(err.code) ? err.message : naoVeio(err, "MemorIA");
  }

  async _loadBackups() {
    try {
      this._backups = await this.api.backups();
    } catch (err) {
      this._backups = { erro: this._porqueNaoVeio(err), backups: [] }; // 1.129.4: dizia que a pasta não deixa gravar
    }
    this.requestUpdate();
  }

  _backupsDeNovo() {
    this._backups = null;
    this.requestUpdate();
    return this._loadBackups();
  }

  async _createBackup() {
    this._busy = "backup";
    this.requestUpdate();
    try {
      const out = await this.api.createBackup();
      this._showToast("Backup criado");
      this._haptic("success");
      await this._loadBackups();
    } catch (err) {
      this._showToast(`Não consegui criar o backup. ${err.message}`);
    }
    this._busy = null;
    this.requestUpdate();
  }

  _export(fmt, ev) {
    if (!this.api.exportUrl(fmt)) {
      ev.preventDefault();
      this._showToast("Na prévia os arquivos não são baixados.");
    }
  }

  _pickImport() {
    const input = this.renderRoot.querySelector("#mm-import");
    if (!input) return;
    input.value = "";
    input.click();
  }

  _onImportFile(ev) {
    const files = [...(ev.target.files || [])];
    ev.target.value = "";
    const file = files[0];
    if (!file) return;
    // 1.128.0: os .txt e os .md entram como blocos novos, conferidos antes
    const textos = files.filter((f) => /\.(txt|md|markdown)$/i.test(f.name) || /^text\/(plain|markdown)$/.test(f.type || ""));
    if (textos.length === files.length) return this._confereTextos(files);
    if (files.length > 1) return this._showToast("Escolha um backup sozinho ou só arquivos de texto.");
    this._openConfirm({
      title: "Importar arquivo?",
      text: `Os blocos e folhas de agora são trocados pelos de “${clip(file.name, 40)}”. Antes, o app guarda uma cópia do que existe hoje em Versões anteriores.`,
      label: "Importar",
      run: async () => {
        this._closeSheet();
        try {
          const n = await this.api.importFile(file);
          this._haptic("success");
          this._showToast(`Importado: ${plural(n.blocks, "bloco", "blocos")} e ${plural(n.pages, "folha", "folhas")}`);
        } catch (err) {
          // a recusa de quem não administra o Home Assistant é uma frase inteira
          this._showToast(["unauthorized", "unavailable"].includes(err.code) ? err.message : `Não consegui importar. ${err.message}`);
        }
      },
    });
  }

  /** 1.128.0, Importar arquivos de texto: a janela mostra os blocos que vão entrar, antes. */
  async _confereTextos(files) {
    const textos = [];
    for (const f of files) {
      const texto = textoDe(await f.arrayBuffer());
      if (texto == null) return this._showToast(`“${clip(f.name, 40)}” não é um arquivo de texto.`);
      textos.push({ nome: f.name, texto });
    }
    const blocos = lerTextos(textos, this._data);
    if (!blocos.length) return this._showToast("Nenhum texto nesses arquivos.");
    this._openSheet("textos", { textos, blocos });
  }

  _renderTextos() {
    const f = this._form;
    const nomes = (b) => b.folhas.map((x) => firstLine(linksToText(x.texto)) || "Folha em branco").join(", ");
    return html`
      ${this._sheetHead("Trazer anotações", null, "upload")}
      <p class="sheet-note top">Cada arquivo vira um bloco novo, e cada título com ##, uma folha.</p>
      <div class="data-list">
        ${f.blocos.map(
          (b) => html`<div class="data-item"><div><b>${icon("notebook", "lbl-ic")}${b.nome}</b><span title=${nomes(b)}>${plural(b.folhas.length, "folha", "folhas")}${b.arquivado ? " · arquivado" : ""} · ${nomes(b)}</span></div></div>`,
        )}
      </div>
      <div class="sheet-actions">
        <button class="btn outline" @click=${() => this._sheetBack()}>${icon("x")}Cancelar</button>
        <button class="btn primary" ?disabled=${f.busy} @click=${() => this._trazTextos()}>${icon("check")}${f.busy ? "Trazendo…" : `Trazer ${plural(f.blocos.length, "bloco", "blocos")}`}</button>
      </div>
    `;
  }

  async _trazTextos() {
    const f = this._form;
    if (f.busy) return;
    this._setForm({ busy: true });
    try {
      const n = await this.api.importTexts(f.textos);
      this._closeSheet();
      this._haptic("success");
      this._showToast(`${plural(n.blocks, "bloco novo", "blocos novos")}, com ${plural(n.pages, "folha", "folhas")}`, { label: "Ver", run: () => this._go("/blocos") });
    } catch (err) {
      if (this._sheet === "textos") this._setForm({ busy: false });
      this._showToast(["unauthorized", "unavailable", "limite"].includes(err.code) ? err.message : `Não consegui trazer. ${err.message}`);
    }
  }

  // ---------- 1.128.0: Dados › Apagados

  async _openApagados() {
    this._openSheet("apagados", { list: null, error: null });
    await this._lerApagados();
  }

  async _lerApagados() {
    try {
      const list = await this.api.apagados();
      if (this._sheet === "apagados") this._setForm({ list, error: null });
    } catch (err) {
      if (this._sheet === "apagados") this._setForm({ error: this._porqueNaoVeio(err) });
    }
  }

  async _trazDeVolta(x) {
    try {
      const volta = await this.api.voltaApagado(x.id);
      this._onEvent({ kind: "block_restored", ...volta });
      this._haptic("success");
      this._showToast(x.tipo === "bloco" ? "Bloco de volta aos blocos" : `Folha de volta ao bloco ${clip(volta.block.name, 22)}`, {
        label: "Ver",
        run: () => this._openPage(volta.block.id, x.tipo === "folha" ? x.id : null),
      });
    } catch (err) {
      this._showToast(err.message);
    }
    await this._lerApagados();
  }

  _renderApagados() {
    const f = this._form;
    return html`
      ${this._sheetHead("Apagados", null, "rotate-ccw")}
      ${f.error
        ? deNovo(f.error, () => (this._setForm({ list: null, error: null }), this._lerApagados()))
        : f.list == null
          ? html`<div class="imp-loading"><span class="spin">${icon("loader-circle")}</span><span>Carregando…</span></div>`
          : !f.list.length
            ? html`<p class="sheet-note top">Nada apagado nos últimos 30 dias.</p>`
            : html`<div class="data-list apagados">
                ${f.list.map(
                  (x) => html`<div class="data-item"><div><b>${icon(x.tipo === "bloco" ? "notebook" : "file-text", "lbl-ic")}${x.nome}</b><span>${x.tipo === "bloco" ? `Bloco com ${plural(x.folhas, "folha", "folhas")}` : x.bloco} · ${this._dateTime(x.em)}</span></div>
                    <button class="btn outline sm" aria-label="Trazer de volta: ${x.nome}" @click=${() => this._trazDeVolta(x)}>${icon("rotate-ccw")}Trazer de volta</button></div>`,
                )}
              </div>`}
    `;
  }

  // ---------- 1.128.0: o ⋯ da folha › Versões desta folha

  async _openVersoesDaFolha(id) {
    this._openSubSheet("folhaversoes", { page: id, list: null, error: null });
    await this._lerVersoesDaFolha(id);
  }

  async _lerVersoesDaFolha(id) {
    try {
      await this._flushSave(id);
      const list = await this.api.versoesDaFolha(id);
      if (this._sheet === "folhaversoes") this._setForm({ list });
    } catch (err) {
      if (this._sheet === "folhaversoes") this._setForm({ error: this._porqueNaoVeio(err) });
    }
  }

  async _voltaVersao(id, v) {
    const antes = (this._page(id) || {}).text;
    try {
      const p = await this.api.voltarFolha(id, v.em);
      this._closeSheet();
      this._confirma(p);
      this._poeFolha(p);
      this._haptic("success");
      this._showToast(`Folha como estava em ${this._dateTime(v.em)}`, { label: "Desfazer", run: () => this._voltaTexto(id, antes, p.text, "Folha como estava antes") });
    } catch (err) {
      this._showToast(err.message);
    }
  }

  _renderVersoesDaFolha() {
    const f = this._form;
    return html`
      ${this._sheetHead("Versões desta folha", null, "archive-restore")}
      ${f.error
        ? deNovo(f.error, () => (this._setForm({ list: null, error: null }), this._lerVersoesDaFolha(f.page)))
        : f.list == null
          ? html`<div class="imp-loading"><span class="spin">${icon("loader-circle")}</span><span>Carregando…</span></div>`
          : !f.list.length
            ? html`<p class="sheet-note top">Nenhuma versão desta folha. A primeira aparece quando ela mudar depois de uma hora parada.</p>`
            : f.list.map(
                (v) => html`<div class="versao">
                  <div class="data-item"><div><b>${this._dateTime(v.em)}</b></div>
                    <button class="btn outline sm" aria-label="Voltar a ${this._dateTime(v.em)}" @click=${() => this._voltaVersao(f.page, v)}>${icon("archive-restore")}Voltar a esta</button></div>
                  <div class="versao-txt" tabindex="0" role="group" aria-label="Texto de ${this._dateTime(v.em)}">${linksToText(v.text)}</div>
                </div>`,
              )}
    `;
  }

  _confirmRestoreBackup(b) {
    this._openConfirm({
      title: "Restaurar este backup?",
      text: `Os blocos e folhas de agora são trocados pelos do backup de ${this._dateTime(b.date)}. Antes, o app guarda uma cópia do que existe hoje.`,
      label: "Restaurar",
      run: async () => {
        this._closeSheet();
        try {
          const n = await this.api.restoreBackup(b.name);
          this._showToast(`Backup restaurado: ${plural(n.pages, "folha", "folhas")}`);
        } catch (err) {
          this._showToast(err.message);
        }
      },
    });
  }

  async _openVersions() {
    this._openSheet("versions", { list: null, error: null });
    await this._lerVersoes();
  }

  async _lerVersoes() {
    try {
      const list = await this.api.versions();
      if (this._sheet === "versions") this._setForm({ list });
    } catch (err) {
      if (this._sheet === "versions") this._setForm({ error: this._porqueNaoVeio(err) });
    }
  }

  _confirmRestoreVersion(v) {
    this._openConfirm({
      title: "Restaurar esta versão?",
      text: `Os blocos e folhas de agora são trocados pelos de ${this._dateTime(v.when)}. Antes, o app guarda uma cópia do que existe hoje.`,
      label: "Restaurar",
      run: async () => {
        this._closeSheet();
        try {
          await this.api.restoreVersion(v.name);
          this._showToast("Versão restaurada");
        } catch (err) {
          this._showToast(err.message);
        }
      },
    });
  }

  _confirmErase() {
    const d = this._data;
    this._openConfirm({
      title: "Apagar tudo?",
      text: `Saem ${plural(d.blocks.length, "bloco", "blocos")} e ${plural(d.pages.length, "folha", "folhas")}. Uma cópia fica guardada em Versões anteriores.`,
      label: "Apagar tudo",
      danger: true,
      run: async () => {
        this._closeSheet();
        try {
          await this.api.eraseAll();
          this._showToast("Tudo apagado. Uma cópia ficou em Versões anteriores.");
        } catch (err) {
          this._showToast(err.message);
        }
      },
    });
  }

  _dateTime(ms) {
    const d = new Date(ms);
    const p = (n) => String(n).padStart(2, "0");
    return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()} às ${p(d.getHours())}:${p(d.getMinutes())}`;
  }

  // ------------------------------------------------------------ blocks & settings

  _openBlockSheet(block, pre = {}) {
    const b = block || null;
    const cat = this._cat(this._shelfCat());
    this._openSheet("block", {
      id: b ? b.id : null,
      de: b, // 1.119.0: como o bloco estava ao abrir (o Salvar manda só o que mudou)
      name: b ? b.name : pre.name || "",
      color: b ? b.color : freeColor(this._data.blocks, PALETTE.map((c) => c.id), "lilas"),
      paper: b ? b.paper : "pautado",
      periods: b ? [...(b.periods || [])] : [],
      times: b ? [...(b.times || [])] : [],
      dur: b ? b.dur || 0 : 0,
      // a new block from Blocos filtered by a category goes into it
      category: b ? b.category || "" : cat && !cat.inactive ? cat.id : "",
      // De quem é: "" = Todos. 1.66.0 (o dono: "se eu clico em adicionar dentro da lista de compras ele deve já sugerir por
      // padrão a lista de compras… vale para todos os apps"): de Blocos com uma pessoa escolhida no Filtros, dela
      owner: b ? b.owner || "" : this._novoDono(),
      so: !!(b && b.so), // 1.133.0: a chave Só eu vejo
      archived: !!(b && b.archived), // 1.80.0: a chave Arquivar das Opções
      cardapio: !!(b && b.cardapio), // 1.131.0: a chave Cardápio da semana das Opções
      nbAuto: !!(b && b.nb_auto), // 1.106.0: Mandar de novo quando mudar (o Gemini Notebook)
      nb: !!b && (b.nb === true || b.nb_auto === true), // 1.108.2: a opção Gemini Notebook (os de antes: ligada com o nb_auto)
      // 1.86.0: os cômodos e os equipamentos do InventarIA (eqQ e eqAdding são da tela: a busca e o Outro equipamento)
      rooms: b ? [...(b.rooms || [])] : [],
      equips: b ? [...(b.equips || [])] : [...(pre.equips || [])], // 1.98.0: o equipamento da ficha do InventarIA
      eqQ: "",
      eqAdding: false,
    });
    this._loadPeople();
    if (!b) this._cursorNo(".sheet input[type=text]");
  }

  /**
   * 1.121.0: the cursor in a field, once the window is drawn. Who is already in another field of that window stays there: on a slow
   * machine this can come late, and what the person typed went to the wrong field.
   */
  _cursorNo(seletor) {
    this.updateComplete.then(() => {
      const campo = this.renderRoot.querySelector(seletor), em = this.renderRoot.activeElement;
      if (!campo || (em && em !== campo && em.matches("input, textarea, select") && em.closest(".sheet") === campo.closest(".sheet"))) return;
      campo.focus();
    });
  }

  /** De quem é: the people of the house, fresh from Home Assistant (the sheet shows them as they come). */
  async _loadPeople() {
    if (!this.api.people) return;
    try {
      const r = await this.api.people();
      if (Array.isArray(r.people)) this._people = r.people;
      if (Array.isArray(r.pessoas)) this._pessoas = r.pessoas;
      if ((r.person || "") !== this._me()) {
        // now the app knows who uses this screen: Agora becomes theirs
        this._user = { ...this._user, person: r.person || "" };
        this._cache = { ...this._cache, data: null };
        if (this._view().name === "now" && !this._sheet) this._enterView();
      }
      this.requestUpdate();
    } catch (e) {
      /* keep the ones from the start */
    }
  }

  /** extra: {archived: true|false}; the Arquivar of Opções (1.80.0) goes in it when it changed. outro (1.102.0, o dono, com o
   *  Adicionar e abrir outro do GerencIA: "faz para todos os apps"): o bloco novo é criado e a janela fica aberta, limpa, com a
   *  mesma categoria, de quem é e o papel (sem fechar: nenhuma entrada nova no histórico; a folha do bloco não abre). */
  async _saveBlockSheet(extra = {}, outro = false) {
    const f = this._form;
    // salvando: o Enter de novo, o F4 ou outro toque no botão não criam o bloco (e a categoria nova) em dobro
    if (f.busy) return;
    const janela = this._guarda; // 1.121.0: a resposta que demora e acha outra janela aberta não fecha nem muda essa outra
    // 1.119.0: o que mudou é contado desde que a janela abriu: o que outra pessoa mudou no meio, nos ajustes do mesmo bloco, fica
    const de = f.de || this._block(f.id) || {};
    if (f.id && !("archived" in extra) && !!f.archived !== !!de.archived) extra = { ...extra, archived: !!f.archived };
    // 1.108.2: a opção Gemini Notebook (desligada, sai também o Mandar de novo quando mudar); ligada agora, manda depois de salvar
    if (!!f.so !== !!de.so) extra = { ...extra, so: !!f.so };
    if (f.id && !!f.cardapio !== !!de.cardapio) extra = { ...extra, cardapio: !!f.cardapio };
    const nbAntes = !!f.id && (de.nb === true || de.nb_auto === true);
    const nbLigou = !!f.id && !!f.nb && !nbAntes;
    if (f.id && !!f.nb !== nbAntes) extra = { ...extra, nb: !!f.nb };
    if (f.id && f.nb && !!f.nbAuto !== !!de.nb_auto) extra = { ...extra, nb_auto: !!f.nbAuto };
    const block = {
      name: (f.name || "").trim() || "Novo bloco",
      color: f.color,
      paper: f.paper,
      periods: f.periods,
      times: f.times,
      dur: f.periods.length || f.times.length ? f.dur || 0 : 0,
      category: f.category || "",
      owner: ownerName(f.owner || ""),
      // 1.86.0: só com a opção ligada (desligada, o que o bloco tinha fica)
      ...(this._roomsOn() && this._invRooms().length ? { rooms: f.rooms || [] } : {}),
      ...(this._equipsOn() && this._invItems().length ? { equips: f.equips || [] } : {}),
      ...extra,
    };
    if (f.id) block.id = f.id;
    this._setForm({ busy: true });
    try {
      const nada = (v) => !v || v.length === 0;
      if (f.id && f.de) for (const k of Object.keys(block)) if (k !== "id" && (JSON.stringify(block[k]) === JSON.stringify(de[k]) || (nada(block[k]) && nada(de[k])))) delete block[k];
      const saved = await this.api.saveBlock(block);
      if (this._guarda !== janela) return this._onEvent({ kind: "block", block: saved });
      if (outro && !f.id) {
        this._onEvent({ kind: "block", block: saved });
        this._openBlockSheet(null);
        this._form = { ...this._form, category: block.category, owner: f.owner || "", paper: f.paper };
        this._abriuOutro(saved.name);
        return;
      }
      // 1.98.0: o bloco novo da Nova folha de um equipamento segue para a folha (o aviso salvo vem depois, da folha)
      const j = this._janelaEst, seguir = !f.id && !!this.janela && !!j && j.depois === "folha";
      if (seguir) j.trocando = true;
      else this._janelaSalvou(saved.name); // 1.74.0: no modo janela, o aviso salvo antes de fechar
      await this._closeSheet();
      this._onEvent({ kind: "block", block: saved });
      this._haptic("success");
      if ("archived" in extra) this._afterArchive(saved, !!extra.archived);
      else if (!f.id) {
        if (seguir) {
          j.depois = null;
          await this._openNew("pick", saved.id);
          j.trocando = false;
        } else if (!this.janela) this._openPage(saved.id, "new");
      } else this._showToast("Bloco salvo");
      if (nbLigou) await this._nbMandar(saved.id);
    } catch (err) {
      if (err.code === "largado") return;
      if (this._sheet === "block" && this._guarda === janela) this._setForm({ busy: false });
      this._showToast(naoDeu("Não consegui salvar o bloco", err));
    }
  }

  /**
   * Arquivar bloco (nothing is deleted): it leaves Agora, the shelf, Nova and Buscar and waits under Arquivados, at
   * the end of Blocos. From its own screen, back to Blocos; Desfazer brings it back.
   */
  _afterArchive(block, on) {
    if (!on) return this._showToast("Bloco de volta aos blocos");
    const v = this._view();
    if (v.name === "block" && v.id === block.id) this._go("/blocos", true);
    this._showToast("Bloco arquivado", { label: "Desfazer", run: () => this._setArchived(block, false) });
  }

  /** Arquivar / Desarquivar without the sheet (Desarquivar on the block's screen, Desfazer). */
  async _setArchived(block, on) {
    try {
      const saved = await this.api.saveBlock({ id: block.id, archived: on });
      this._onEvent({ kind: "block", block: saved });
      this._haptic("success");
      this._afterArchive(saved, on);
    } catch (err) {
      this._showToast(`Não consegui ${on ? "arquivar" : "desarquivar"}: ${err.message}`);
    }
  }

  _confirmDeleteBlock() {
    const f = this._form;
    const b = this._block(f.id);
    if (!b) return;
    const n = this._pagesOf(b.id).length;
    this._openConfirm({
      title: `Apagar “${clip(b.name, 24)}”?`,
      text: n > 1 ? `As ${n} folhas deste bloco também serão apagadas.` : n ? "A folha deste bloco também será apagada." : "Este bloco está vazio.",
      label: "Apagar bloco",
      danger: true,
      run: async () => {
        this._closeSheet();
        try {
          await Promise.all(this._pagesOf(b.id).map((p) => this._flushSave(p.id))); // o Desfazer traz também o que acabou de ser escrito
          await this.api.deleteBlock(b.id);
          this._tiraBloco(b.id, true);
          this._showToast("Bloco apagado", { label: "Desfazer", run: () => this._desfazApagarBloco(b.id) }); // 1.119.0: como o da folha
        } catch (err) {
          this._showToast(`Não consegui apagar: ${err.message}`);
        }
      },
    });
  }

  async _desfazApagarBloco(id) {
    try {
      this._onEvent({ kind: "block_restored", ...(await this.api.restoreBlock(id)) });
      this._haptic("success");
      this._showToast("Bloco de volta aos blocos");
    } catch (err) {
      this._showToast(naoDeu("Não consegui desfazer", err));
    }
  }

  // ---------- Mais › Categorias

  /** The color for a new category: one not used yet by the others. */
  _freeCatColor() {
    return freeColor(this._cats(), PALETTE.map((c) => c.id), "grafite");
  }

  _openCategorySheet(cat) {
    this._openSheet("category", { id: cat ? cat.id : null, name: cat ? cat.name : "", color: cat ? cat.color : this._freeCatColor(), inactive: !!(cat && cat.inactive) });
    if (!cat) this._cursorNo(".sheet input[type=text]");
  }

  _putCategory(c) {
    this._onEvent({ kind: "category", category: c });
  }

  async _saveCategorySheet(outro = false) {
    const f = this._form;
    const name = (f.name || "").trim();
    if (f.busy) return;
    if (!name) return this._recusar("name");
    const janela = this._guarda;
    this._setForm({ busy: true });
    try {
      const saved = await this.api.saveCategory({ ...(f.id ? { id: f.id, inactive: !!f.inactive } : {}), name, color: f.color });
      this._putCategory(saved);
      if (this._guarda !== janela) return;
      if (outro && !f.id) {
        // 1.103.0: a categoria nova gravada e a janela limpa, com a próxima cor livre
        this._openCategorySheet(null);
        this._abriuOutro(saved.name);
        return;
      }
      this._janelaSalvou(saved.name);
      this._closeSheet();
      this._haptic("success");
      this._showToast(f.id ? "Categoria salva" : "Categoria criada");
    } catch (err) {
      if (err.code === "largado") return;
      if (this._sheet === "category" && this._guarda === janela) this._setForm({ busy: false });
      this._showToast(err.message);
    }
  }

  /**
   * 1.100.0 (o dono: "ao excluir a categoria, se ela já estiver sendo usada em blocos, ele deve ser inativado"): numa
   * categoria em algum bloco (também arquivado), o Apagar a deixa inativa (o servidor decide; Categorias › Inativas);
   * em nenhum, apaga de vez.
   */
  _confirmDeleteCategory() {
    const c = this._cat(this._form.id);
    if (!c) return;
    const n = this._data.blocks.filter((b) => b.category === c.id).length;
    this._openConfirm({
      title: n ? `Inativar “${clip(c.name, 24)}”?` : `Apagar “${clip(c.name, 24)}”?`,
      ...(n ? { icon: "eye-off" } : {}),
      text: n ? `Está em ${n === 1 ? "1 bloco" : `${n} blocos`}: vai para Inativas e sai da escolha dos blocos novos. Os blocos continuam na categoria.` : "Nenhum bloco usa esta categoria.",
      label: n ? "Inativar" : "Apagar categoria",
      danger: !n,
      run: async () => {
        this._closeSheet();
        try {
          const r = await this.api.deleteCategory(c.id);
          if (r && r.inativa) {
            this._putCategory(r.category);
            return this._showToast("Categoria inativa");
          }
          this._onEvent({ kind: "category_deleted", id: c.id });
          if (local.get(SHELF_KEY, "") === c.id) local.set(SHELF_KEY, "");
          this._showToast("Categoria apagada");
        } catch (err) {
          this._showToast(`Não consegui apagar: ${err.message}`);
        }
      },
    });
  }

  async _saveSettings(changes) {
    const prev = { periods: this._data.periods, app: this._data.app };
    const app = { ...this._data.app, ...(changes.app || {}) };
    const periods = { ...this._data.periods, ...(changes.periods || {}) };
    this._data = { ...this._data, app, periods };
    try {
      const res = await this.api.saveSettings(changes);
      this._data = { ...this._data, ...res };
    } catch (err) {
      this._data = { ...this._data, ...prev };
      this._showToast(`Não consegui salvar: ${err.message}`);
    }
    this._tick();
  }

  _whenParts(b, withPages = true) {
    const periods = periodTimes(this._data);
    const out = [];
    for (const id of b.periods || []) {
      const p = periodOf(id);
      if (p) out.push({ icon: p.icon, label: p.label, time: periods[id] });
    }
    for (const t of b.times || []) out.push({ icon: "clock", label: t, time: t });
    if (withPages) {
      const pinned = this._pagesOf(b.id).filter((p) => (p.times || []).length).length;
      if (pinned) out.push({ icon: "pin", label: plural(pinned, "folha com horário", "folhas com horário") });
    }
    return out;
  }

  // ------------------------------------------------------------ page menu

  /** 1.46.5 (o dono: "os 3 pontinhos da folha devem aparecer sempre, e não só quando clica"): no modo Rolar, toda folha tem
   *  os três pontinhos; os de uma folha que não é a aberta abrem primeiro a folha (as opções valem para a folha aberta). */
  async _openPageMenu(id = null) {
    const pad = this._pad;
    if (id && pad && pad.page !== id) {
      this._rollOpen(pad.block, id);
      await this.updateComplete;
    }
    const now = this._pad;
    const page = now && now.page !== "new" ? this._page(now.page) : null;
    if (!page) return;
    // 1.67.0 (o dono, com o print da janela da folha: "faltou botão de salvar aqui, igual os outros padrões"): o que se
    // escolhe fica na janela (os horários, o tempo no Agora, o bloco) e o Salvar grava tudo (_savePageMenu)
    this._openSheet("pagemenu", { page: page.id, times: [...(page.times || [])], dur: page.dur || 0, block: page.block });
  }

  /** 1.67.0: the Salvar of the window of a sheet: what changed (the times, the time in Agora, the block), then it closes. */
  async _savePageMenu() {
    const f = this._form;
    const page = f && this._page(f.page);
    if (!page) return this._closeSheet();
    const times = [...new Set((f.times || []).map(normTime).filter(Boolean))].sort();
    const meta = {};
    if (times.join() !== (page.times || []).toSorted().join()) meta.times = times;
    if ((f.dur || 0) !== (page.dur || 0)) meta.dur = times.length ? f.dur || 0 : 0;
    if (Object.keys(meta).length) {
      await this._savePageMeta(page.id, meta);
      this._tick();
    }
    if (f.block && f.block !== page.block) return this._movePage(page.id, f.block); // closes the window
    this._closeSheet();
    this._showToast("Folha salva");
  }

  async _setPageDur(id, dur) {
    await this._savePageMeta(id, { dur });
    this._tick();
  }

  /**
   * Fica no Agora: how long the block or the sheet holds after its time (Até o próximo: until the next one starts).
   * Past it, Agora has nothing until the next time.
   */
  _durPick(value, onPick) {
    // 1.50.0 (o dono: "Fica no Agora, ter opção de horário customizado"): Outro tempo: as horas e depois os minutos, nas
    // janelas do selectsheet.js, como o + Horário; escolhido, fica marcado com o tempo (1 h 30)
    const outro = value && !DURATIONS.includes(value);
    const boxes = (el) => el.closest(".field").querySelectorAll("select.tp-box");
    const open = (ev) => {
      const [h, m] = boxes(ev.currentTarget);
      h.value = "";
      m.value = "";
      this._dpHour = "";
      if (window.__selectSheet && window.__selectSheet.open) window.__selectSheet.open(h);
    };
    const hour = Number(this._dpHour || 0);
    return html`<div class="field">
      <span class="flabel" id="dur-l">${icon("hourglass", "lbl-ic")}Fica no Agora</span>
      <div class="chip-row grid dur-pick" data-sc-grade role="radiogroup" aria-labelledby="dur-l">
        ${DURATIONS.map((d) => html`<button class="pick ${value === d ? "on" : ""}" role="radio" aria-checked=${value === d ? "true" : "false"} @click=${() => onPick(d)}>${icon(d ? "hourglass" : "arrow-right-left")}<span>${d ? fmtDur(d) : "Até o próximo"}</span></button>`)}
        <button class="pick ${outro ? "on" : ""}" role="radio" aria-checked=${outro ? "true" : "false"} @click=${open}>${icon(outro ? "hourglass" : "plus")}<span>${outro ? fmtDur(value) : "Outro tempo"}</span></button>
      </div>
      <select class="tp-box" tabindex="-1" aria-label="Horas" @change=${(e) => {
        this._dpHour = e.target.value;
        this.requestUpdate();
        const m = boxes(e.target)[1];
        this.updateComplete.then(() => window.__selectSheet && window.__selectSheet.open(m));
      }}><option value="" hidden selected></option>${Array.from({ length: 25 }, (_, k) => html`<option value=${k}>${k} h</option>`)}</select>
      <select class="tp-box" tabindex="-1" aria-label="Minutos" @change=${(e) => {
        const d = Number(this._dpHour || 0) * 60 + Number(e.target.value || 0);
        const [h, m] = boxes(e.target);
        h.value = "";
        m.value = "";
        if (d >= 5 && d <= 1440) onPick(d);
      }}><option value="" hidden selected></option>${(hour === 24 ? [0] : Array.from({ length: 12 }, (_, k) => k * 5)).filter((k) => hour || k).map((k) => html`<option value=${k}>${fmtDur(hour * 60 + k)}</option>`)}</select>
    </div>`;
  }

  async _setPageTimes(id, times) {
    const clean = [...new Set(times.map(normTime).filter(Boolean))].sort();
    await this._savePageMeta(id, { times: clean });
    this._tick();
  }

  async _movePage(id, blockId) {
    const page = this._page(id);
    const target = this._block(blockId);
    if (!page || !target || page.block === blockId) return;
    const from = page.block;
    const list = this._pagesOf(from);
    const i = list.indexOf(page);
    const stay = list[i - 1] || list[i + 1];
    this._closeSheet();
    const here = this._pad && this._pad.page === id;
    if (here) this._pad = { block: from, page: stay ? stay.id : "new" };
    const saved = await this._savePageMeta(id, { block: blockId });
    if (!saved) {
      if (here) this._pad = { block: from, page: id };
      return;
    }
    this._showToast(`Folha movida para ${clip(target.name, 22)}`, { label: "Ver", run: () => this._openPage(blockId, id) });
  }

  _confirmDeletePage(id) {
    const page = this._page(id);
    if (!page) return;
    this._openConfirm({
      title: "Apagar esta folha?",
      text: page.text.trim() ? `“${clip(firstLine(linksToText(page.text)), 60)}” será apagada.` : "A folha em branco será apagada.",
      label: "Apagar folha",
      danger: true,
      run: () => {
        this._closeSheet();
        const backup = { ...(this._page(id) || page) };
        if (!this._deletePage(id)) return;
        this._haptic("medium");
        this._showToast("Folha apagada", { label: "Desfazer", run: () => this._desfazApagar(backup) });
      },
    });
  }

  // ---------- Adicionar link (the ⋯ of the sheet): Link and, optionally, Nome; it goes at the end of the sheet

  _openLinkSheet(pageId) {
    this._openSubSheet("link", { page: pageId, url: "", name: "", error: "" });
    this._cursorNo('.sheet textarea[aria-label="Link"]');
  }

  _renderLinkSheet() {
    const f = this._form;
    return html`
      ${this._sheetHead("Adicionar link")}
      <label class="field">
        <span class="flabel">${icon("link", "lbl-ic")}Link</span>
        <textarea class="grow" rows="1" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" data-obrigatorio="url" aria-required="true" aria-invalid=${f.error || this._falta === "url" ? "true" : "false"} .value=${f.url} placeholder="https://…" aria-label="Link" @input=${(e) => this._setForm({ url: e.target.value, error: "" })} @keydown=${(e) => enterKey(e) && (e.preventDefault(), this._addLink())}></textarea>
        ${f.error || this._falta === "url" ? html`<span class="field-error" role="alert">${f.error || "Escreva o link."}</span>` : nothing}
      </label>
      <label class="field">
        <span class="flabel">${icon("pencil", "lbl-ic")}Nome</span>
        <textarea class="grow" rows="1" maxlength="120" .value=${f.name} placeholder="Ex.: Receita do bolo" aria-label="Nome do link" @input=${(e) => this._setForm({ name: e.target.value })} @keydown=${(e) => enterKey(e) && (e.preventDefault(), this._addLink())}></textarea>
      </label>
      <div class="sheet-actions">
        <button class="btn outline outro" @click=${() => this._addLink(true)}>${icon("plus")}Adicionar e abrir outro</button>
        <button class="btn primary" @click=${() => this._addLink()}>${icon("plus")}Adicionar</button>
      </div>
    `;
  }

  async _addLink(outro = false) {
    const f = this._form;
    const page = this._page(f.page);
    if (!page) return this._closeSheet();
    if (!(f.url || "").trim()) return this._recusar("url");
    const url = normalizeUrl(f.url);
    if (!url) {
      this._setForm({ error: "Esse link não abre. Use um endereço como https://site.com.br" });
      return;
    }
    this._putPage({ ...page, text: appendLink(page.text, url, f.name) });
    this._queueSave(page.id, 0);
    if (outro) {
      // 1.103.0: o link entra no fim da folha e os campos ficam limpos para o próximo
      this._setForm({ url: "", name: "", error: "" });
      return this._abriuOutro("");
    }
    this._closeSheet();
    this._haptic("success");
    this._showToast("Link adicionado");
  }

  /** 1.127.0: o Limpar marcados do ⋯ da folha: saem as linhas já marcadas, com o Desfazer. */
  _limpaMarcados(id) {
    const page = this._page(id);
    const antes = page ? page.text : "";
    const { text, n } = semMarcados(antes);
    this._closeSheet();
    if (!n) return;
    this._putPage({ ...page, text });
    this._queueSave(id, 0);
    this._haptic("success");
    this._showToast(n === 1 ? "1 item tirado da folha" : `${n} itens tirados da folha`, { label: "Desfazer", run: () => this._voltaTexto(id, antes, text, "Itens de volta à folha") });
  }

  /** O Desfazer do Limpar marcados e do Voltar a uma versão: o texto de `antes` volta, com o que foi escrito depois. */
  _voltaTexto(id, antes, novo, aviso) {
    const page = this._page(id);
    const text = page && (page.text === novo ? antes : juntar(novo, antes, page.text));
    if (typeof text !== "string") return this._showToast("Não consegui desfazer. A folha mudou depois.");
    this._putPage({ ...page, text });
    this._queueSave(id, 0);
    this._showToast(aviso);
  }

  async _copyPage(id) {
    const page = this._page(id);
    if (!page) return;
    try {
      await navigator.clipboard.writeText(semFotos(page.text));
      this._showToast("Texto copiado");
    } catch (e) {
      this._showToast("Não consegui copiar");
    }
    this._closeSheet();
  }

  // ------------------------------------------------------------ new page / import (message, photos, scan)

  _defaultTarget() {
    const pad = this._pad;
    const pb = pad && this._block(pad.block);
    if (pb && !pb.archived) return pb.id;
    const b = this._blocks().find((x) => this._mine(x)) || this._blocks()[0];
    return b ? b.id : null;
  }

  /** O Adicionar do meio (e o da barra lateral) sabe onde está (PADROES.md: "o sistema precisa ser inteligente"): em Blocos,
   *  um bloco novo; em Categorias, uma categoria nova; no resto, uma folha (com um bloco aberto, nele). */
  _addHere(view) {
    if (view.name === "shelf") return this._openBlockSheet(null);
    if (view.name === "categorias") return this._openCategorySheet(null);
    return this._openNew();
  }

  /** O que o _addHere cria na tela (o title do Adicionar do alto e do + da barra); no resto, o Adicionar (a janela com o jeito de escrever). */
  _addLabel(view) {
    return view.name === "shelf" ? "Novo bloco" : view.name === "categorias" ? "Nova categoria" : "Adicionar";
  }

  /** 1.108.4 (o dono: «na verdade em todos os apps o botão de adicionar lá do topo não pode ficar sendo renomeado, deve
   *  sempre se chamar Adicionar»): na tela, sempre Adicionar; o nome do botão (o aria-label) começa por ele, como o
   *  botaoAdicionar do CorrerIA: «Adicionar: novo bloco» quando cria uma coisa só, e só «Adicionar» no resto. */
  _addRotulo(view) {
    const n = this._addLabel(view);
    return n === "Adicionar" ? n : `Adicionar: ${n.toLowerCase()}`;
  }

  async _openNew(start = "pick", alvo = null) {
    const target = (alvo && this._block(alvo) ? alvo : null) || this._defaultTarget();
    if (!target) {
      this._openBlockSheet(null);
      return;
    }
    this._releaseImages();
    this._importToken = 0;
    const opening = this._openSheet("new", { target, step: start === "text" ? "text" : start === "voice" ? "voice" : "pick", text: "", images: [], result: "", provider: null, error: null, note: null });
    if (start === "voice") this.updateComplete.then(() => this._startVoice());
    if (start === "photos") this._pickFiles("photos");
    if (start === "scan") this._openCamera();
    if (start === "text") this._focusSheetText();
    return opening;
  }

  /** 1.127.0: esta pessoa escreveu a folha agora, aqui ou em outro aparelho (o Continuar da Nova folha). */
  _escreveu(id) {
    const dia = ymd(new Date());
    const antes = this._escritas && this._escritas.dia === dia ? this._escritas.ids : [];
    this._escritas = { dia, ids: [id, ...antes.filter((x) => x !== id)].slice(0, 10) };
  }

  /** A última folha que esta pessoa escreveu hoje; null: nenhuma, ou é a que está aberta na tela. */
  _folhaDeHoje() {
    const e = this._escritas;
    if (this.janela || !e || e.dia !== ymd(new Date())) return null;
    const p = e.ids.map((id) => this._page(id)).find((x) => x && x.text.trim() && !(this._block(x.block) || { archived: 1 }).archived);
    const aberta = ["now", "block"].includes(this._view().name) && this._pad && this._pad.page === (p || {}).id;
    return aberta ? null : p || null;
  }

  _write() {
    // 1.74.0: no modo janela não há o caderno atrás: o Escrever é um passo da janela (o texto e o Criar folha)
    if (this.janela) {
      this._passoEntra();
      this._setForm({ step: "escrever", result: "", error: null, note: null });
      return;
    }
    const target = this._form.target;
    this._closeSheet();
    this._openPage(target, "new");
  }

  _focusSheetText() {
    this._cursorNo(".sheet textarea");
  }

  _pickFiles(kind) {
    const input = this.renderRoot.querySelector(kind === "scan" ? "#mm-scan" : "#mm-photos");
    if (!input) return;
    input.value = "";
    input.click();
  }

  _releaseImages() {
    const f = this._form;
    if (f && f.images) for (const img of f.images) if (img.url) URL.revokeObjectURL(img.url);
  }

  /**
   * The Home Assistant Android app (2026.10.x and older) drops selections made
   * with `multiple` and ignores `capture`, so it gets one photo at a time and
   * our own camera screen instead.
   */
  _isHaAndroid() {
    return /Home Assistant\//.test(navigator.userAgent) && /Android/.test(navigator.userAgent);
  }

  async _onFiles(ev) {
    // 1.26.0: a PDF too (Escolher fotos ou PDF), as it is; one PDF goes alone
    const isPdf = (f) => f.type === "application/pdf" || /\.pdf$/i.test(f.name || "");
    let files = [...(ev.target.files || [])].filter((f) => !f.type || f.type.startsWith("image/") || isPdf(f)).slice(0, 6);
    ev.target.value = "";
    if (files.some(isPdf)) files = [files.find(isPdf)];
    if (!files.length) return this._sobraSai();
    if (this._sheet !== "new") await this._openNew("pick");
    const appending = this._form.step === "review";
    this._setForm({ step: "loading", error: null, loadingText: "Preparando as fotos…", prevStep: appending ? "review" : "pick" });
    const images = [];
    for (const file of files) {
      if (isPdf(file)) {
        const { files: got } = await chatFiles([file]);
        if (got[0]) images.push({ mime: "application/pdf", data: got[0].data, url: "", pdf: true, nome: got[0].nome });
      } else images.push(await prepareImage(file));
    }
    this._readImages(images, appending);
  }

  _readImages(images, appending) {
    if (this._sheet !== "new" || !images.length) return;
    if (!appending) this._passoEntra(); // 1.64.2: o Voltar volta para as opções
    const all = appending ? [...(this._form.images || []), ...images] : (this._releaseImages(), images);
    this._setForm({
      step: "loading",
      images: all,
      prevStep: appending ? "review" : "pick",
      loadingText: images.some((i) => i.pdf) ? "Lendo o PDF com IA…" : images.length > 1 ? `Lendo ${images.length} fotos com IA…` : "Lendo a foto com IA…",
    });
    this._runExtract({ images, appending });
  }

  async _runExtract({ text, images, appending = false }) {
    const token = (this._importToken = Date.now());
    const live = () => token === this._importToken && this._sheet === "new";
    const before = appending ? (this._form.result || "").trim() : "";
    try {
      const res = await this.api.extract({ text, images: images ? images.map(({ data, mime }) => ({ data, mime })) : undefined });
      if (!live()) return;
      const found = (res.text || "").trim();
      if (!found) {
        const msg = text ? "A IA não devolveu nada para essa mensagem." : "Não consegui ler essa foto. Tente mais de perto e com boa luz.";
        if (appending) this._setForm({ step: "review", note: msg });
        else this._setForm({ step: text ? "text" : "pick", error: msg });
        return;
      }
      this._haptic("success");
      this._setForm({ step: "review", result: before ? `${before}\n\n${found}` : found, provider: res.provider || null, note: null, error: null });
    } catch (err) {
      if (!live()) return;
      if (text) {
        this._setForm({ step: "review", result: text.trim(), provider: "local", note: err.code === "grande" ? err.message : "A IA não respondeu, então mantive o texto como veio." });
        return;
      }
      if (appending) this._setForm({ step: "review", note: err.message || "Algo deu errado" });
      else this._setForm({ step: "pick", error: err.message || "Algo deu errado" });
    }
  }

  _readText(useAi) {
    const text = (this._form.text || "").trim();
    if (!text) {
      this._focusSheetText();
      return;
    }
    if (useAi && this._aiEff().ready) {
      this._setForm({ step: "loading", error: null, note: null, prevStep: this._form.heard ? "voice" : "text", loadingText: "Organizando com IA…" });
      this._runExtract({ text });
      return;
    }
    this._createFromText(text);
  }

  async _pasteClipboard() {
    try {
      const t = await navigator.clipboard.readText();
      if (!t) throw new Error("empty");
      this._setForm({ text: t, result: "", error: null });
    } catch (e) {
      this._focusSheetText();
      this._showToast("Toque e segure no campo para colar");
    }
  }

  _createFromText(text, outro = false) {
    // o bloco escolhido pode ter sido apagado em outro aparelho com a janela aberta: vai para o de sempre
    const target = this._block(this._form.target) ? this._form.target : this._defaultTarget();
    if (!target || !text.trim()) return;
    if (this.janela) return this._janelaCriarFolha(target, text, outro);
    const now = Date.now();
    const page = { id: newId(), block: target, text: text.trim(), times: [], created: now, updated: now };
    this._putPage(page);
    this._queueSave(page.id, 0);
    if (outro) return this._outroFolha(page.text);
    this._haptic("success");
    this._closeSheet();
    this._openPage(target, page.id);
    if (this._page(page.id).text === page.text) this._showToast("Folha criada"); // repartida em várias: fica o aviso disso
  }

  // ------------------------------------------------------------ camera ("Digitalizar com IA")

  async _openCamera(opts = {}) {
    const md = navigator.mediaDevices;
    // 1.26.0: from the clip of the Conversa (Tirar foto), the photos go to the chat
    const chat = !!opts.chat;
    const folha = opts.folha || null; // 1.132.0: as fotos vão para dentro de uma folha (fotos.js)
    if (!md || !md.getUserMedia) {
      if (folha) return this._escolherFotoDaFolha(folha);
      if (chat) return this._chatAttach("fotos");
      this._pickFiles("scan");
      return;
    }
    const appending = !chat && !folha && !!(this._form && this._form.step === "review");
    this._cam = { status: "starting", shots: [], torch: false, torchOk: false, appending, chat, folha, flash: 0 };
    try {
      history.pushState({ ...(history.state || {}), rvCam: true }, "");
    } catch (e) {
      /* ignore */
    }
    try {
      const stream = await md.getUserMedia({
        audio: false,
        video: { facingMode: { ideal: "environment" }, width: { ideal: 1920 }, height: { ideal: 1440 } },
      });
      if (!this._cam) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      this._stream = stream;
      const track = stream.getVideoTracks()[0];
      const caps = track && track.getCapabilities ? track.getCapabilities() : {};
      this._cam = { ...this._cam, status: "live", torchOk: !!caps.torch };
      await this.updateComplete;
      const video = this.renderRoot.querySelector(".cam video");
      if (video) {
        video.srcObject = stream;
        video.play().catch(() => {});
      }
    } catch (err) {
      if (!this._cam) return;
      const denied = err && (err.name === "NotAllowedError" || err.name === "SecurityError");
      this._cam = {
        ...this._cam,
        status: "error",
        error: denied
          ? "Sem permissão para usar a câmera. Libere a câmera para o app do Home Assistant nas configurações do celular, ou escolha uma foto."
          : "Não consegui abrir a câmera. Você pode escolher uma foto da galeria.",
      };
    }
  }

  _stopStream() {
    if (this._stream) this._stream.getTracks().forEach((t) => t.stop());
    this._stream = null;
  }

  _closeCamera(fromHistory = false) {
    if (!this._cam) return;
    this._stopStream();
    const shots = this._cam.shots || [];
    if (!this._cam.used) for (const s of shots) URL.revokeObjectURL(s.url);
    this._cam = null;
    if (!fromHistory) this._popEntry("rvCam");
  }

  async _toggleTorch() {
    const track = this._stream && this._stream.getVideoTracks()[0];
    if (!track) return;
    const on = !this._cam.torch;
    try {
      await track.applyConstraints({ advanced: [{ torch: on }] });
      this._cam = { ...this._cam, torch: on };
    } catch (e) {
      this._cam = { ...this._cam, torchOk: false };
    }
  }

  async _shoot() {
    const video = this.renderRoot.querySelector(".cam video");
    if (!video || !video.videoWidth || !this._cam || this._cam.shots.length >= 6) return;
    const max = this._cam.folha ? LADO_DA_FOTO : 1800;
    const scale = Math.min(1, max / Math.max(video.videoWidth, video.videoHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(video.videoWidth * scale);
    canvas.height = Math.round(video.videoHeight * scale);
    canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.86));
    if (!blob || !this._cam) return;
    const shot = await prepareImage(blob, max);
    this._haptic("light");
    this._cam = { ...this._cam, shots: [...this._cam.shots, shot], flash: Date.now() };
  }

  async _useShots() {
    if (!this._cam || !this._cam.shots.length) return;
    const shots = this._cam.shots;
    const appending = this._cam.appending;
    const { chat, folha } = this._cam;
    this._cam = { ...this._cam, used: true };
    if (folha) {
      this._closeCamera();
      return this._poeFotosNaFolha(shots, folha);
    }
    // 1.64.3 (o dono: "acontece a mesma coisa no memória o voltar fecha a tela do novo"): da Nova folha, a entrada da câmera
    // vira a do passo, e o Voltar volta para as opções
    if (!chat && !appending && this._sheet === "new" && history.state && history.state.rvCam && !history.state.rvStep) {
      this._closeCamera(true);
      this._passoEntra(true);
      return this._readImages(shots, false);
    }
    this._closeCamera();
    if (this._popping) await this._popping;
    if (chat) return this._chatAddShots(shots);
    if (this._sheet !== "new") await this._openNew("pick");
    this._readImages(shots, appending && this._form.step === "review");
  }

  _cameraFallback() {
    const appending = this._cam && this._cam.appending;
    if (this._cam && this._cam.folha) {
      const { folha } = this._cam;
      this._closeCamera();
      return this._escolherFotoDaFolha(folha);
    }
    if (this._cam && this._cam.chat) {
      this._closeCamera();
      return this._chatAttach("fotos");
    }
    // 1.64.3: da Nova folha, a entrada da câmera fica para a escolha da foto (o passo a troca); desistindo, sai (_sobraSai)
    if (!appending && this._sheet === "new" && history.state && history.state.rvCam && !history.state.rvStep) {
      this._closeCamera(true);
      try {
        history.replaceState({ ...history.state, rvCam: false }, "");
        this._sobra = true;
      } catch (e) {
        /* ignore */
      }
      return this._pickFiles("scan");
    }
    this._closeCamera();
    if (appending && this._form) this._setForm({ step: "review" });
    this._pickFiles("scan");
  }

  // ------------------------------------------------------------ render

  render() {
    if (!this._ready) {
      return html`<div class="root"><div class="app"><main><div class="boot-msg">${this._bootError ? html`${icon(this._bootError[0])}<span>${this._bootError[1]}</span>` : html`<span class="spin">${icon("loader-circle")}</span><span>Abrindo o caderno…</span>`}</div></main></div></div>`;
    }
    const view = this._view();
    // 1.111.0 (o dono: "o tema é o que prevalece, as cores das categorias, listas, etc.. serve somente para o botão"): o
    // bloco aberto não troca mais a cor da tela
    const accent = this._accent();
    const dark = this._dark;
    // --mm-cor-app: a cor do app, também onde uma linha pinta o --rv-accent com a cor do bloco (a caixinha do Selecionar)
    const app = this._accent();
    const style =
      `--rv-accent:${accent.fill};--rv-accent-ink:${dark ? accent.claro || accent.fill : accent.ink};` +
      `--rv-accent-soft:${hexToRgba(accent.fill, dark ? 0.18 : 0.14)};--rv-accent-ink-light:${accent.ink};--mm-cor-app:${app.fill};`;
    // 1.74.0: no modo janela, só a janela de cadastro (e o que abre dela: a câmera, a pergunta, o aviso), na página toda
    if (this.janela) {
      return html`<div class="root" style=${style}>
        ${this._renderSheet()} ${this._renderToast()} ${this._renderCamera()} ${this._renderFoto()}
        <input id="mm-photos" class="sr" type="file" accept="image/*,application/pdf" ?multiple=${!this._isHaAndroid()} tabindex="-1" aria-hidden="true" @change=${(e) => this._onFiles(e)} @cancel=${() => this._sobraSai()} />
        <input id="mm-scan" class="sr" type="file" accept="image/*" capture="environment" tabindex="-1" aria-hidden="true" @change=${(e) => this._onFiles(e)} @cancel=${() => this._sobraSai()} />
      </div>`;
    }
    let page;
    if (view.name === "block") page = this._renderBlock(view.id);
    else if (view.name === "shelf") page = this._renderShelf();
    else if (view.name === "search") page = this._renderSearch();
    else if (view.name === "more") page = this._renderMore();
    else if (view.name === "config") page = this._renderConfig();
    else if (view.name === "categorias") page = this._renderCategories();
    else if (view.name === "graficos") page = renderMemoriaGraficos(this, icon);
    else if (view.name === "relatorio") page = this._renderReport();
    else if (view.name === "sobre") page = this._renderAbout();
    else page = this._dadosNaoAbriu() ? html`<section class="page">${this._renderHead("Agora", null)}</section>` : this._renderNow();
    return html`
      <div class="root" style=${style}>
        <div class="app">
          ${!this.env || this.env.topbar
            ? html`<header class="topbar"><div class="title">Memor<b>IA</b></div></header>`
            : nothing}
          ${this._semConexao() ? html`<div class="offline" role="status">${icon("wifi-off")}<span>${this._semConexao()}</span></div>` : this._dadosFaixa()}
          ${this._renderSide(view)}
          <main @touchstart=${(e) => this._onSwipeStart(e)} @touchend=${(e) => this._onSwipeEnd(e)}>${page}</main>
          ${/* 1.74.2 (o dono: "ao entrar na tela cheia, ter botão lá no topo direito de sair da tela cheia, igual o correria"):
            o Sair da tela cheia à vista, no alto à direita (o da barra de baixo continua, e o Esc) */ ""}
          ${this._fullOn() ? html`<button class="mic-top full-sair" @click=${() => this._setFull(false)} aria-label="Sair da tela cheia" title="Sair da tela cheia (Esc)">${icon("minimize")}<span class="top-lbl">Sair da tela cheia</span></button>` : nothing}
          ${this._editing != null ? this._renderWriteBar() : this._renderNav(view)}
        </div>
        ${this._renderSheet()} ${this._renderToast()} ${this._renderCamera()} ${this._renderFoto()}
        <input id="mm-photos" class="sr" type="file" accept="image/*,application/pdf" ?multiple=${!this._isHaAndroid()} tabindex="-1" aria-hidden="true" @change=${(e) => this._onFiles(e)} @cancel=${() => this._sobraSai()} />
        <input id="mm-scan" class="sr" type="file" accept="image/*" capture="environment" tabindex="-1" aria-hidden="true" @change=${(e) => this._onFiles(e)} @cancel=${() => this._sobraSai()} />
        <input id="mm-import" class="sr" type="file" multiple accept=".zip,.json,.txt,.md,application/zip,application/x-zip-compressed,application/json,text/plain,text/markdown" tabindex="-1" aria-hidden="true" @change=${(e) => this._onImportFile(e)} />
      </div>
    `;
  }

  /**
   * 1.35.0: no computador (1000 px ou mais, fora da Tela cheia), a barra lateral dos outros apps no lugar da barra de
   * baixo: o Adicionar, Agora, Buscar, Blocos e Mais, os blocos (um toque abre) e a versão.
   */
  /**
   * 1.75.0 (o dono: "quando eu clicar no ícone (vale para todos apps) ir para a janela inicial"): o ícone e o nome do
   * app, no alto e na barra lateral, levam ao Agora.
   */
  _marca(cls, so = false) {
    return html`<button type="button" class="${cls} marca" tabindex="-1" aria-label="Ir para o Agora" title="Agora" @click=${() => this._goTab("")}>${appIcon()}${so ? nothing : html`Memor<span>IA</span>`}</button>`;
  }

  /**
   * 1.122.0 (o dono: "os menus dos 8 apps com opção de retrair o menu da direita quando aberto em tela grande"): o
   * botão ao lado do nome recolhe a barra para só os ícones das telas, e a tela ganha a largura; o aparelho lembra. O
   * lado-curto do elemento só vale com a barra à vista (styles.js).
   */
  _dobraLado() {
    const nome = this._ladoCurto ? "Abrir o menu" : "Recolher o menu";
    return html`<button type="button" class="side-dobra" tabindex="-1" aria-label=${nome} title=${nome} @click=${() => this._dobrarLado()}>${icon(this._ladoCurto ? "panel-left-open" : "panel-left-close")}</button>`;
  }

  _dobrarLado() {
    this._ladoCurto = !this._ladoCurto;
    ladoGravado(this._ladoCurto);
    this.toggleAttribute("lado-curto", this._ladoCurto); // antes do desenho: as colunas já contam a largura nova
    this.updateComplete.then(() => window.dispatchEvent(new Event("resize")));
  }

  _renderSide(view) {
    // the blocks of the person chosen in Blocos (De quem é), like the shelf
    const who = this._shelfWho();
    const blocks = this._blocks().filter((b) => this._ofWho(b, who));
    // 1.67.0 (o dono, com o print da barra lateral: "um botão procurar aqui igual no correria para pesquisar conteudos"): o
    // Procurar acha pelo nome do bloco e pelo que está escrito nas folhas dele
    const sq = (this._sideQ || "").trim();
    const sideShown = sq ? blocks.filter((b) => achou(b.name, sq) || this._pagesOf(b.id).some((p) => achou(linksToText(p.text), sq))) : blocks;
    const listed = view.name === "block" && blocks.some((b) => b.id === view.id);
    const cur = view.name === "block" ? (listed ? "" : "shelf") : view.name === "graficos" ? "graficos" : view.name === "relatorio" ? "relatorio" : IN_MORE.includes(view.name) ? "more" : view.name;
    // 1.64.0 (o dono: "Só pressionar Scroll do meio no menu lateral deveria abrir uma nova página"): o data-caminho do abanova.js
    const item = (name, path, label, ic, badge = 0) => html`<button class="side-link" data-caminho=${path || "/"} aria-current=${cur === name ? "page" : "false"} aria-label=${badge ? this._nowLabel(badge) : nothing} @click=${() => this._goTab(path)} title=${this._ladoCurto ? label : nothing}>${icon(ic)}<span>${label}</span>${badge ? html`<span class="side-badge">${badge > 99 ? "99+" : badge}</span>` : nothing}</button>`;
    // 1.66.0: a tela do Mais que tem uma linha aqui (Gráficos e Relatório) sai do Mais com a lateral à vista (NA_LATERAL, _moreRows)
    return html`<aside class="side" aria-label="Navegação">
      <div class="side-alto">${this._marca("side-brand", this._ladoCurto)}${this._dobraLado()}</div>
      <div class="side-nav">
        ${item("now", "", "Agora", "clock-3", this._openNow())} ${item("search", "/buscar", "Folhas", "file-text")}
        ${item("shelf", "/blocos", "Blocos", "library")}
        ${item("graficos", "/graficos", "Gráficos", "chart-column")}
        ${item("relatorio", "/relatorio", "Relatório", "clipboard-list")}
        ${item("more", "/mais", "Mais", "ellipsis")}
      </div>
      ${blocks.length
        ? html`<div class="side-h"><span>Blocos</span><small>${blocks.length}</small></div>
            ${/* 1.69.0 (o dono, com o print da lateral com um bloco só: "opção de busca aqui, sempre visivel para buscar o
               conteudo de dentro dos blocos"): o Procurar à vista com qualquer número de blocos */ nothing}
            <label class="side-busca">${icon("search")}<input type="search" placeholder="Procurar" aria-label="Procurar nos blocos" .value=${this._sideQ || ""} @input=${(e) => (this._sideQ = e.target.value)} /></label>
            <div class="side-lists" data-resultados>
              ${sideShown.length ? nothing : html`<p class="side-vazio">${BUSCA_NADA}</p>`}
              ${repeat(
                sideShown,
                (b) => b.id,
                (b) => html`<button class="side-list" data-resultado data-caminho=${`/bloco/${b.id}`} aria-current=${view.name === "block" && view.id === b.id ? "page" : "false"} style=${this._cv(b)} @click=${() => this._sideOpen(b.id)}>
                  <span class="side-tile">${icon("notebook")}</span><span class="sl-name">${b.name}</span><span class="sl-num">${this._pagesOf(b.id).length || ""}</span>
                </button>`,
              )}
            </div>`
        : nothing}
      <div class="side-foot">MemorIA${this._version ? ` ${this._version}` : ""}</div>
    </aside>`;
  }

  /**
   * 1.64.0: dentro do Home Assistant, o painel do app (/app/<slug>/<o resto>) passa o resto do endereço por mensagem
   * (home-assistant/properties), no começo e quando muda: a aba nova do botão do meio do mouse abre a tela dele.
   */
  _olharHaPath() {
    if (window.parent === window) return;
    let visto = null;
    window.addEventListener("message", (e) => {
      if (e.source !== window.parent || (e.origin && e.origin !== location.origin) || !e.data || e.data.type !== "home-assistant/properties") return;
      const p = String((e.data.route && e.data.route.path) || "").replace(/\/+$/, "");
      if (p === visto) return;
      visto = p;
      if (!p) return;
      const m = /^\/bloco\/([a-z0-9]+)$/i.exec(p);
      if (m) return this._sideOpen(m[1]);
      // 1.74.0: /novo/<tipo> (o Adicionar do CorrerIA sem o endereço da tela): o app, com a janela daquele tipo aberta
      const nv = /^\/novo\/([a-z_]{1,20})$/.exec(p);
      if (nv) return this._abrirNovo(nv[1]);
      const ir = p === "/agora" ? "" : /^\/(blocos|buscar|mais|categorias|graficos|relatorio|sobre|config(\/(integracoes|dados|aparencia|opcoes))?)$/.test(p) ? p : null;
      if (ir !== null && ir !== this._path) this._go(ir);
    });
    try {
      window.parent.postMessage({ type: "home-assistant/subscribe-properties" }, "*");
    } catch (e) {
      /* fora do Home Assistant */
    }
  }

  /** 1.74.0: o que o + daqui cria, pelo tipo do contrato do CorrerIA (os novos do correria.json): a janela de cada um, ou
   *  null (um tipo que não há, ou a categoria sem as categorias). */
  _abridorDe(tipo) {
    switch (tipo) {
      case "folha":
        // 1.98.0: a Nova folha de um equipamento (a ficha do item no InventarIA)
        if (this.janela && this.janela.equipamento) return () => this._folhaDoEquip(this.janela.equipamento, this.janela.nome);
        return () => this._openNew();
      case "bloco":
        return () => this._openBlockSheet(null);
      case "categoria":
        return this._catsOn() ? () => this._openCategorySheet(null) : null;
      default:
        return null;
    }
  }

  /**
   * 1.98.0 (o dono, no InventarIA: "opção de nova folha aqui", nas Anotações no MemorIA da ficha de um item): a Nova folha
   * de um equipamento. Ela vai para o bloco ligado a ele (o de folha mais recente, fora dos arquivados); sem nenhum, abre o
   * Novo bloco com o nome do item e o equipamento escolhido, e o Adicionar dele segue para a Nova folha no bloco novo.
   */
  _folhaDoEquip(eq, nome = "") {
    const ligados = (this._data.blocks || []).filter((b) => !b.archived && (b.equips || []).includes(eq));
    const quando = (b) => Math.max(0, ...this._data.pages.filter((p) => p.block === b.id).map((p) => p.updated || p.created || 0));
    const alvo = ligados.sort((a, b) => quando(b) - quando(a))[0];
    if (alvo) return this._openNew("pick", alvo.id);
    if (this._janelaEst) this._janelaEst.depois = "folha";
    return this._openBlockSheet(null, { name: nome, equips: [eq] });
  }

  /** 1.74.0: /novo/<tipo> (o painel do Home Assistant passa o caminho): a janela daquele tipo, no app de sempre. */
  _abrirNovo(tipo) {
    if (!this._ready) {
      this._novoDepois = tipo;
      return;
    }
    const abrir = this._abridorDe(tipo);
    if (!abrir) return;
    this._closeSheet();
    abrir();
  }

  /** 1.74.0: o modo janela, depois de carregar: a janela do tipo pedido e o aviso pronto (um tipo que não há: fechou). */
  async _janelaAbrir() {
    if (!this._janelaEst) this._janelaEst = { tipo: this.janela.tipo, aberta: false, fim: false };
    const j = this._janelaEst;
    if (j.aberta || j.fim) return;
    const abrir = this._abridorDe(j.tipo);
    if (!abrir) return this._janelaFim({ novo: "fechou", tipo: j.tipo, erro: "tipo" });
    j.aberta = true;
    // 1.129.11: um item cadastrado agora no InventarIA não está na última leitura: lê de novo (até 4 s), para ele vir com o nome
    const eq = this.janela.equipamento;
    if (eq && this._equipsOn() && !this._invItems().some((i) => i.id === eq)) await Promise.race([this._refreshRooms(), new Promise((r) => setTimeout(r, 4000))]);
    await abrir();
    await this.updateComplete;
    if (!j.fim) avisar({ novo: "pronto", tipo: j.tipo });
  }

  /** O último aviso da janela (salvo ou fechou): um só. */
  _janelaFim(msg) {
    const j = this._janelaEst || (this._janelaEst = { tipo: this.janela.tipo, aberta: false, fim: false });
    if (j.fim) return;
    j.fim = true;
    avisar(msg);
    this.requestUpdate();
  }

  /** 1.103.0 (o dono: "Cadê os adicionar e abrir outra? Tem um monte de lugar faltando"): o Adicionar e abrir outro também
   *  na janela que outro app abre (o CorrerIA): cada um gravado avisa adicionado (a janela fica aberta, limpa); fechada
   *  depois, o fechou de sempre. */
  _janelaAdicionou(nome) {
    if (!this.janela) return;
    avisar({ novo: "adicionado", tipo: this.janela.tipo, ...(nome ? { nome: String(nome).slice(0, 80) } : {}) });
  }

  /** 1.103.0: a janela limpa para o próximo, sem entrada nova no histórico, com o aviso de sempre. */
  _abriuOutro(nome) {
    this._haptic("success");
    this._janelaAdicionou(nome);
    this._guardaAbriu();
    this.updateComplete.then(() => {
      const sh = this.renderRoot && this.renderRoot.querySelector(".sheet");
      if (sh) sh.scrollTop = 0;
    });
    this._showToast("Adicionado. Pode adicionar o próximo.");
  }

  /** Salvou de verdade (o bloco, a categoria, a folha): no modo janela, o aviso salvo com o nome. */
  _janelaSalvou(nome) {
    if (!this.janela) return;
    this._janelaFim({ novo: "salvo", tipo: this.janela.tipo, ...(nome ? { nome: String(nome).slice(0, 80) } : {}) });
  }

  /** A folha escrita (ou lida) no modo janela: gravada já (sem esperar o caderno), e então o aviso salvo e a janela fecha. */
  /** 1.103.3 (o dono: "Já falei 200x que vale pra tudo"): o Adicionar e abrir outro do Escrever e do Revisar folha: a
   *  folha gravada e a janela de novo no começo, limpa, no mesmo bloco (o Escrever continua no Escrever; o que a IA leu
   *  volta às opções, pelo Voltar da entrada do passo, como a seta). */
  _outroFolha(texto) {
    const escrever = this._form.step === "escrever";
    this._releaseImages();
    this._importToken = 0;
    const limpo = { text: "", images: [], result: "", provider: null, heard: null, error: null, note: null, busy: false };
    if (!escrever && history.state && history.state.rvStep && this._passo) {
      this._setForm(limpo);
      history.go(history.state.rvOver ? -2 : -1);
    } else this._setForm({ ...limpo, step: escrever ? "escrever" : "pick" });
    this._abriuOutro(firstLine(linksToText(texto)) || "Folha");
  }

  async _janelaCriarFolha(target, text, outro = false) {
    if (this._form.busy) return;
    this._setForm({ busy: true });
    const now = Date.now();
    try {
      // 1.119.0: o que passa do tamanho de uma folha segue em outras (como no caderno: salvar.js)
      for (const [i, { texto }] of dividirTexto(text.trim()).entries()) {
        const saved = await this.api.savePage({ id: newId(), block: target, text: texto, created: now + i });
        this._confirma(saved);
        this._putPage(saved);
      }
      if (outro) return this._outroFolha(text.trim());
      this._haptic("success");
      this._janelaSalvou(firstLine(linksToText(text.trim())) || "Folha");
      this._closeSheet();
    } catch (err) {
      if (this._sheet === "new") this._setForm({ busy: false });
      this._showToast(naoDeu("Não consegui salvar a folha", err));
    }
  }

  /** A ordem fechar do CorrerIA: o mesmo que o X (com mudança, a pergunta; com a pergunta aberta, fecha sem salvar). */
  async _janelaFechar() {
    const j = this._janelaEst;
    if (!this.janela || (j && j.fim)) return;
    if (!j || !j.aberta || !this._sheet) return this._janelaFim({ novo: "fechou", tipo: this.janela.tipo }); // ainda carregando
    if (this._sair && this._mudou()) return this._sairDescartar();
    if (this._cam) this._closeCamera();
    if (this._parentSheet) await this._popEntry("rvSub"); // uma confirmação aberta: volta para a janela dela
    this._fechar();
  }

  /** A block of the sidebar: its screen (also the one open on the Agora), on the last sheet seen. */
  _sideOpen(id) {
    const v = this._view();
    if (v.name === "block" && v.id === id) return;
    this._closeSheet();
    this._openAt = { block: id, page: null };
    this._go(`/bloco/${id}`, v.name === "block");
  }

  _renderNav(view) {
    const tab = (names, path, label, ic, badge = 0) => html`
      <button class="tab ${names.includes(view.name) ? "on" : ""}" @click=${() => this._goTab(path)} aria-label=${badge ? this._nowLabel(badge) : label}>${icon(ic)}<span>${label}</span>${badge ? html`<span class="badge">${badge > 99 ? "99+" : badge}</span>` : nothing}</button>
    `;
    return html`
      <nav>
        <div class="tabs">
          ${tab(["now"], "", "Agora", "clock-3", this._openNow())} ${tab(["search"], "/buscar", "Folhas", "file-text")}
          <button class="tab fab" @click=${() => this._addHere(view)} aria-label=${this._addRotulo(view)} title=${this._addLabel(view)}>
            <span class="pill">${icon("plus")}</span>
          </button>
          ${tab(["shelf", "block"], "/blocos", "Blocos", "library")} ${tab(["more", ...IN_MORE], "/mais", "Mais", "ellipsis")}
        </div>
        ${this._full && this._wide ? html`<button class="full-exit" @click=${() => this._setFull(false)}>${icon("minimize")}<span>Sair da tela cheia</span></button>` : nothing}
      </nav>
    `;
  }

  /** 1.63.0 (o dono: "No resolvia em tela grande o adicionar fica no lado direito e no memória no lado esquerdo, deixa do
   * lado direito também"): no computador, o Adicionar no alto, à direita, depois do Conversar e do Falar (a barra lateral
   * fica só com as telas e os blocos); no celular, é o + da barra de baixo. */
  _renderAddTop() {
    const v = this._view();
    return html`<button class="btn nova add-top" aria-label=${this._addRotulo(v)} title=${this._addLabel(v)} @click=${() => this._addHere(v)}>${icon("plus")}Adicionar</button>`;
  }

  /** The top of a screen; up: a screen of Mais, with "‹ Mais" above the title; fit: a name (it shrinks to fit, never broken). */
  _renderHead(title, status, up = false, fit = false, ic = "", full = false, side = nothing) {
    const name = this._userName();
    // 1.61.0 (o dono: "pode eliminar para sempre essa linha… ocupa espaço desnecessário, em todos os apps"): embaixo do
    // título, só o Espiando, que tem o Voltar para agora; sem conexão, quem diz é a faixa do alto (a .offline)
    const st = status && status.extra ? status : null;
    return html`<header class="brand-head">
      <div class="head-row"><p class="eyebrow">${this._marca("brand")}${name ? html`<span class="sep"> · </span>Olá, ${name}` : ""}</p><div class="top-acts">${this._renderChatBtn()}${this._renderMicBtn()}${full ? this._renderFullBtn() : nothing}${this._renderAddTop()}</div></div>
      ${up ? html`<button class="uplink" @click=${() => this._toMenu()}>${icon("chevron-left")}Mais</button>` : nothing}
      ${side !== nothing
        ? html`<div class="title-row"><h1 class="page-title ${fit ? "fit-title" : ""}"><span class="mais-ic page-ic" aria-hidden="true">${icon(PAGE_IC[ic || title] || "notebook")}</span>${title}</h1>${side}</div>`
        : html`<h1 class="page-title ${fit ? "fit-title" : ""}"><span class="mais-ic page-ic" aria-hidden="true">${icon(PAGE_IC[ic || title] || "notebook")}</span>${title}</h1>`}
      ${st ? html`<p class="status"><span class="dot ${st.tone || ""}" aria-hidden="true"></span><span>${st.text}</span>${st.extra || nothing}</p>` : nothing}
    </header>${(ic || title) === "Agora" ? this._dadosCard() : nothing}`;
  }

  // ---------- Agora

  /** Agora with no notebook to show: the reason, Ver blocos and Novo bloco (or Importar backup, the first time). */
  _renderNowEmpty(status, h3, text, first = false) {
    return html`<section class="page">
      ${this._renderHead("Agora", status, false, false, "", true)}
      ${first ? nothing : this._renderHojeNoAgora()}
      ${this._vazia(first ? "notebook-pen" : "calendar-clock", h3, text, first)}
    </section>`;
  }

  /** Uma tela sem nada: o desenho, o que houve, o que fazer e os botões (first: a casa sem nenhum bloco, no Agora, em Blocos e em
   *  Folhas, com o Importar backup; senão, o Ver blocos). folha: nos Gráficos e no Relatório falta a primeira folha, e o
   *  botão é o Adicionar do alto. 1.120.0: com os dados que não abriram, a casa não está vazia, e o cartão diz o que houve. */
  _vazia(ic, h3, text, first = false, folha = false) {
    if (this._dadosNaoAbriu()) return this._dadosCard();
    return html`<div class="panel now-empty"><div class="empty"><div class="em-icon">${icon(ic)}</div><h3>${h3}</h3>${text}</div></div>
      <div class="sheet-actions">
        ${first
          ? this._administra()
            ? html`<button class="btn outline" @click=${() => this._pickImport()}>${icon("upload")}Importar backup</button>`
            : nothing
          : html`<button class="btn outline" @click=${() => this._goTab("/blocos")}>${icon("library")}Ver blocos</button>`}
        ${folha && !first
          ? html`<button class="btn nova" @click=${() => this._openNew()}>${icon("plus")}Adicionar</button>`
          : html`<button class="btn nova" @click=${() => this._openBlockSheet(null)}>${icon("plus")}Novo bloco</button>`}
      </div>`;
  }

  /** Blocks with a time (of the block or of a sheet) that are someone else's: they open only in that person's Agora. */
  _othersTimed() {
    const timed = (b) => (b.periods || []).length || (b.times || []).length || this._pagesOf(b.id).some((p) => (p.times || []).length);
    return this._blocks().filter((b) => b.owner && !this._mine(b) && timed(b));
  }

  _renderNow() {
    const { entries, min, cur } = this._slot();
    const pad = this._pad;
    const b = pad ? this._block(pad.block) : null;
    if (!b) {
      if (!this._data.blocks.length) {
        // 1.123.0 (o começo igual nos 8 apps): a casa nova
        if (this._dadosNaoAbriu()) return this._renderNowEmpty(null, "Comece um bloco", COMECE, true);
        return html`<section class="page">${this._renderHead("Agora", null, false, false, "", true)}${comeco(COMECE_TXT, [
          ["plus", "Novo bloco", () => this._openBlockSheet(null), "nova"],
          ...(this._administra() ? [["upload", "Importar backup", () => this._pickImport()]] : []),
        ])}</section>`;
      }
      // there are blocks, but none for this Agora: archived, or someone else's (De quem é)
      if (!this._blocks().some((x) => this._mine(x))) {
        return this._renderNowEmpty(null, "Nada para agora", html`<p>Os blocos arquivados e os de outras pessoas ficam em Blocos.</p>`);
      }
      // something has a time, but its Fica no Agora is over: nothing until the next one (tap a time to peek)
      if (entries.length && !cur) {
        // 1.28.0: the times are in the line of the day; no text above it saying them again
        return html`<section class="page">
          ${this._renderHead("Agora", null, false, false, "", true)}
          ${this._renderTline(ahead(entries, min, AGORA_CARTOES), null)}
          ${this._renderHojeNoAgora()}
          <div class="panel now-empty now-idle"><div class="empty"><div class="em-icon">${icon("calendar-clock")}</div><h3>Nada agora</h3><p>Toque num horário para espiar.</p></div></div>
        </section>`;
      }
      // blocks of this person (or everyone's), none with a time: no block pretends to be the one of the moment
      const period = periodOf(periodAt(min, periodTimes(this._data)));
      const others = this._othersTimed();
      const whose =
        others.length === 1
          ? `${clip(others[0].name, 30)} é de ${others[0].owner}: só abre no Agora de ${others[0].owner}.`
          : others.length
            ? `Os blocos de outras pessoas (${others.slice(0, 3).map((x) => clip(x.name, 24)).join(", ")}${others.length > 3 ? "…" : ""}) só abrem no Agora delas.`
            : "";
      return this._renderNowEmpty(
        { text: period.label, tone: "off" },
        "Nada com horário",
        html`<p>Um bloco ou uma folha com horário abre aqui sozinho. Escolha o horário no lápis do bloco, em Blocos, ou no ⋯ da folha.</p>${whose ? html`<p class="now-whose">${whose}</p>` : nothing}`,
      );
    }
    const period = periodOf(periodAt(min, periodTimes(this._data)));
    // what holds now first, then the next three times (past midnight too); the whole day is in Blocos › Seu dia
    const groups = ahead(entries, min, AGORA_CARTOES);
    const active = this._peek || cur;
    let status;
    if (this._peek) {
      status = {
        text: `Espiando ${fmtMin(this._peek.min)}`,
        tone: "off",
        extra: html`<button class="text-btn now-btn" @click=${() => this._backToNow()}>${icon("clock-3")}Voltar para agora</button>`,
      };
    } else if (cur) {
      // 1.28.0: the line of the day already says the time of now and the next ones: no text above it saying them again
      status = null;
    } else {
      status = { text: period.label, tone: "off" };
    }
    return html`
      <section class="page">
        ${this._renderHead(b.name, status, false, true, "Agora", true)}
        ${this._renderTline(groups, cur)}
        ${this._renderHojeNoAgora()}
        ${active && active.entries.length > 1
          ? html`<div class="switcher">
              ${active.entries.map((e) => {
                const eb = this._block(e.block);
                if (!eb) return nothing;
                const on = this._keyOf(this._pickIn(active)) === this._keyOf(e);
                return html`<button class="pick list ${on ? "on" : ""}" style=${this._cv(eb)} @click=${() => this._choose(e)}><span class="dot"></span><span>${eb.name}${e.page ? " · folha" : ""}</span></button>`;
              })}
            </div>`
          : nothing}
        ${this._renderPad()}
      </section>
    `;
  }

  /**
   * The line at the top of Agora: what holds now (on), then the next times; the one peeked at, marked. 1.73.4 (o dono, com
   * o print do alto do Agora: "coloca mais um card ali e coloca de forma bonita uma flecha, para indicar que o próximo é o
   * do lado"): quatro cartões (AGORA_CARTOES; era três) e, entre um e o seguinte, a seta fina (.tseta, sem caixa, cinza,
   * no meio da altura), nunca depois do último; a linha rola para o lado com as setas.
   */
  _renderTline(groups, cur) {
    const gs = groups.filter((g) => this._block(g.main.block));
    if (!gs.length) return nothing;
    return html`<div class="tline" role="list" aria-label="Agora e a seguir" style="--n:${gs.length}">
      ${gs.map((g, i) => {
        const gb = this._block(g.main.block);
        const on = cur && g.min === cur.min && !this._peek;
        const peek = this._peek && this._peek.min === g.min;
        const kind = g.main.kind === "page" ? "pin" : g.main.kind === "period" ? periodOf(g.main.period).icon : "clock";
        return html`${i ? html`<span class="tseta" aria-hidden="true">${icon("chevron-right")}</span>` : nothing}<button class="tchip ${on ? "on" : ""} ${peek ? "peek" : ""}" role="listitem" style=${this._cv(gb)} @click=${() => this._peekAt(g)} aria-label="${fmtMin(g.min)} ${gb.name}">
          ${icon(kind)}<b>${fmtMin(g.min)}</b><span class="dot"></span><span class="t-nome">${gb.name}</span>${g.entries.length > 1 ? html`<span class="t-mais">+${g.entries.length - 1}</span>` : nothing}
        </button>`;
      })}
    </div>`;
  }

  // ---------- the notepad itself

  _renderPad(opts = {}) {
    const pad = this._pad;
    const b = pad && this._block(pad.block);
    if (!b) return nothing;
    const list = this._pagesOf(b.id);
    const page = pad.page !== "new" ? this._page(pad.page) : null;
    const idx = page ? list.indexOf(page) : list.length;
    const total = list.length + (page ? 0 : 1);
    const hand = this._app("hand", true);
    const last = page && idx === list.length - 1;
    const canNext = page && !(last && !page.text.trim());
    // a sheet with links or boxes, not being written: the links as short chips and the boxes to tick (tap the text to write)
    // 1.27.0: also with a part in bold or in a color (the marks show only while writing)
    // 1.30.2: Tela cheia is for reading (the TV of the house): a tap never starts writing; the boxes and the links still work
    const readOnly = this._fullOn();
    const viewing = !!page && (readOnly || (this._editing !== page.id && (hasLinks(page.text) || hasChecks(page.text) || hasFormat(page.text))));
    const writing = !readOnly && !!page && this._editing === page.id;
    const label = `Folha ${idx + 1} de ${total} do bloco ${b.name}`;
    // 1.29.1: on a wide screen, the notebook open: the left page doesn't scroll, what doesn't fit on it goes on on the right
    // page (which scrolls); each page has its own part of the sheet to write in (whole lines: a line is never split)
    const wide = this._spread();
    const roll = this._roll();
    const sp = wide ? this._splitOf(page, viewing) : null;
    // 1.31.0: in Tela cheia the sheets go round (after the last, the first; before the first, the last), no new sheet
    const ring = readOnly && !!page && list.length > 1;
    const prevEdge = idx > 0 || ring ? html`<button class="edge prev" @click=${() => this._flip(-1)} aria-label=${idx > 0 ? "Folha anterior" : "Última folha"}><span class="hint">${icon("chevron-left")}</span></button>` : nothing;
    const nextEdge = ring
      ? html`<button class="edge next" @click=${() => this._flip(1)} aria-label=${last ? "Primeira folha" : "Próxima folha"}><span class="hint">${icon("chevron-right")}</span></button>`
      : canNext && !readOnly
      ? html`<button class="edge next ${last ? "new" : ""}" @click=${() => this._flip(1)} aria-label=${last ? "Virar para uma folha nova" : "Próxima folha"}><span class="hint">${icon(last ? "plus" : "chevron-right")}</span></button>`
      : nothing;
    // the text of a page (all of it, or a part of the open notebook): the sheet as it reads, the editor and, writing with
    // bold or colors, the letters drawn over it
    const ink = (text, base, n0, part) => html`
      ${viewing ? this._renderInkView(page, hand, label, text, base, n0) : nothing}
      <textarea
        class="ink ${hand ? "" : "normal"} ${viewing ? "behind" : ""} ${writing && hasFormat(text) ? "live" : ""}"
        data-size="off"
        data-part=${part}
        @scroll=${(e) => this._syncMirror(e.target)}
        @selectionchange=${this._onCursor}
        .value=${live(text)}
        placeholder=${page || part === "r" ? "" : idx === 0 ? "Escreva a primeira folha deste bloco…" : "Folha nova. Escreva aqui…"}
        spellcheck="true"
        aria-label=${part === "r" ? `${label}, continuação` : label}
        @input=${(e) => this._onInk(e)}
        @beforeinput=${(e) => this._onBeforeInk(e)}
        @keydown=${(e) => sp && this._inkKeys(e)}
        ?readonly=${readOnly}
        tabindex=${readOnly ? "-1" : "0"}
        @focus=${(e) => (readOnly ? e.target.blur() : ((this._editing = pad.page), this._writing(true)))}
        @blur=${() => {
          this._editing = null;
          this._wpop = "";
          this._writing(false);
          if (page && this._saving.has(page.id)) this._flushSave(page.id);
          setTimeout(() => this._tick(), 400);
        }}
      ></textarea>
      ${writing && hasFormat(text) ? this._renderMirror(text, hand) : nothing}
    `;
    // 1.70.0 (o dono: "no modo tela cheia do memoria, não deve habilitar os ... para alterar a folha"): na Tela cheia, só
    // leitura, sem o ⋯ da folha
    const top = this._renderLeafTop({ created: page ? page.created : null, times: page ? page.times : [], num: idx + 1, total }, !!page && !readOnly, !readOnly, this._editing != null && this._editing === pad.page);
    const leaves = sp
      ? [
          html`<div class="leaf ${b.paper} left">
            ${top}${ink(sp.left, 0, 0, "l")}${this._renderMeasure(page, hand, viewing)}${prevEdge}
          </div>`,
          html`<div class="leaf ${b.paper} right">
            <div class="leaf-top"></div>
            ${sp.right != null ? ink(sp.right, sp.left.length + 1, sp.L, "r") : html`<div class="ink blank" @click=${() => !readOnly && this._inkReady()}></div>`}${nextEdge}
          </div>`,
        ]
      : [
          html`<div class="leaf ${b.paper} ${roll ? "on" : ""}" data-pid=${page ? page.id : "new"}>
            ${top}${ink(page ? page.text : "", 0, 0, "")}${roll ? nothing : html`${prevEdge}${nextEdge}`}
          </div>`,
        ];
    if (roll) {
      // the block: every sheet, one under the other (the open one is the one being read or written; a tap on another opens
      // it there); the Agora: only the sheet of now, whole
      const all = opts.tall ? list : page ? [page] : [];
      const still = (p, i) => html`<div class="leaf ${b.paper}" data-pid=${p.id}>
        ${this._renderLeafTop({ created: p.created, times: p.times, num: i + 1, total: list.length + (page ? 0 : 1) }, true, false, false, p.id)}
        <div class="ink ink-view still ${hand ? "" : "normal"}" role="button" tabindex="0" aria-label=${`Folha ${i + 1} de ${list.length} do bloco ${b.name}`}
          @click=${(e) => !e.target.closest("a") && this._rollOpen(b.id, p.id)}
          @keydown=${(e) => (enterKey(e) || e.key === " ") && (e.preventDefault(), this._rollOpen(b.id, p.id))}>${this._inkParts(p.text)}</div>
      </div>`;
      return html`<div class="pad roll ${opts.tall ? "tall" : ""}" style=${this._cv(b)}>
        ${all.map((p, i) => (page && p.id === page.id ? leaves[0] : still(p, opts.tall ? i : idx)))}
        ${!page ? leaves[0] : nothing}
        ${opts.tall && page && !readOnly
          ? html`<button class="btn nova roll-new" @click=${() => this._openPage(b.id, "new")}>${icon("plus")}Nova folha</button>`
          : nothing}
      </div>`;
    }
    return html`
      <div class="pad ${opts.tall ? "tall" : ""} ${wide ? "spread" : ""}" style=${this._cv(b)} @touchstart=${(e) => this._touchStart(e)} @touchend=${(e) => this._touchEnd(e)}>
        <div class="pad-cover"></div>
        <div class="pad-stack"></div>
        ${leaves}
        <div class="spiral" aria-hidden="true">${RINGS}</div>
        ${this._turn && !wide
          ? html`<div class="turn ${this._turn.dir}" aria-hidden="true">
              <div class="face front leaf ${this._turn.snap.paper}">
                ${this._renderLeafTop(this._turn.snap, false)}
                <div class="ink ${hand ? "" : "normal"}">${this._inkParts(this._turn.snap.text)}</div>
              </div>
              <div class="face back"></div>
              <div class="shade"></div>
            </div>`
          : nothing}
      </div>
    `;
  }

  /**
   * 1.29.1: the open notebook: the lines of the sheet on the left page (as many as fit, whole) and the rest on the right
   * one. How many fit is measured after each drawing (_measureSplit) and kept for that sheet and that way of showing it.
   */
  _splitOf(page, viewing) {
    const lines = (page ? page.text : "").split("\n");
    const key = `${page ? page.id : "new"}|${viewing ? "v" : "e"}`;
    // the same sheet shown the other way (starting to write, or done): the split of before until it is measured again
    const same = this._split && this._split.key.split("|")[0] === key.split("|")[0];
    const L = Math.min(lines.length, same ? Math.max(1, this._split.L) : LINHAS_ESQ);
    return { key, L, left: lines.slice(0, L).join("\n"), right: L < lines.length ? lines.slice(L).join("\n") : null };
  }

  /**
   * The first lines of the sheet, hidden, on the left page, line by line: how far down each line goes says how many fit there
   * (the editor's text with its marks while writing, or the sheet as it reads).
   */
  _renderMeasure(page, hand, viewing) {
    const lines = (page ? page.text : "").split("\n", LINHAS_ESQ);
    return html`<div class="ink measure ${viewing ? "ink-view" : ""} ${hand ? "" : "normal"}" aria-hidden="true">${lines.map(
      (line, i) => html`<span class="ln">${viewing ? this._inkParts(line) : line}\u200b</span>${i < lines.length - 1 ? "\n" : ""}`,
    )}</div>`;
  }

  /** Rolar: a tap on a sheet makes it the open one, right where it is (the page doesn't jump). */
  _rollOpen(blockId, pageId) {
    const main = this.renderRoot.querySelector("main");
    const top = main ? main.scrollTop : 0;
    this._setPad({ block: blockId, page: pageId });
    this.updateComplete.then(() => main && (main.scrollTop = top));
  }

  /**
   * 1.41.0: the screen of a block never scrolls: the sheet takes exactly the room left under the heading (which can
   * have one line or three), and a long text scrolls inside the sheet. Before, the height was a guess (the screen
   * minus 330 px) and a taller heading pushed the sheet past the end, with a scroll of the page besides the one of the sheet.
   * 1.120.0: só lê as medidas, e grava a altura quando ela muda. Antes, punha 300 px para medir, a cada desenho: o navegador refazia
   * o estilo da folha inteira duas vezes, e no caderno aberto (a folha vai de 32 em 32 px) a tela ainda rolava até 28 px.
   */
  _fitPad() {
    const root = this.renderRoot;
    const main = root && root.querySelector && root.querySelector("main");
    const pad = main && main.querySelector(".pad");
    if (!pad) return;
    const sec = pad.closest(".page");
    const era = pad.style.getPropertyValue("--page-h");
    if (this._view().name !== "block" || this._fullOn() || this._roll() || !sec) {
      if (era) pad.style.removeProperty("--page-h");
      return;
    }
    const cs = getComputedStyle(main);
    const rest = sec.offsetHeight - pad.querySelector(".leaf").offsetHeight + (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
    const h = `${Math.max(170, Math.floor(main.clientHeight - rest - 1))}px`;
    if (h !== era) pad.style.setProperty("--page-h", h);
  }

  /** After drawing the open notebook: how many lines fit on the left page; then the cursor where it was in the sheet. */
  _measureSplit() {
    const leaf = this.renderRoot.querySelector(".pad.spread .leaf.left");
    const m = leaf && leaf.querySelector(".measure");
    const pad = this._pad;
    if (!m || !pad) return;
    const left = leaf.querySelector(".ink-view:not(.measure)") || leaf.querySelector("textarea.ink");
    const page = pad.page !== "new" ? this._page(pad.page) : null;
    const viewing = !!left && left.classList.contains("ink-view");
    const key = `${page ? page.id : "new"}|${viewing ? "v" : "e"}`;
    const room = left.getBoundingClientRect().top + left.clientHeight + 0.5;
    const spans = [...m.querySelectorAll(".ln")];
    let L = 0;
    for (const sp of spans) {
      const rs = sp.getClientRects();
      const bottom = rs.length ? rs[rs.length - 1].bottom : 0;
      if (bottom > room) break;
      L++;
    }
    L = Math.max(1, L);
    if (!this._split || this._split.key !== key || this._split.L !== L) {
      this._split = { key, L };
      this.requestUpdate();
      return;
    }
    // the cursor where it was in the sheet (a line that went to the other page takes the cursor with it)
    const at = this._caretAbs;
    this._caretAbs = null;
    if (at == null) return;
    const tas = [...this.renderRoot.querySelectorAll(".pad.spread textarea.ink")];
    // the editor with the cursor may have gone (its lines went to the other page): the cursor goes to the new one
    const act = this.renderRoot.activeElement;
    if (!tas.length || (act && !tas.includes(act))) return;
    const l = tas[0];
    const ta = at <= l.value.length || tas.length < 2 ? l : tas[1];
    const pos = ta === l ? Math.min(at, l.value.length) : Math.min(at - l.value.length - 1, ta.value.length);
    if (this.renderRoot.activeElement !== ta) ta.focus({ preventScroll: true });
    if (ta.selectionStart !== pos || ta.selectionEnd !== pos) ta.setSelectionRange(pos, pos);
    if (ta !== l) this._scrollToCaret(ta, pos);
  }

  /** The editors of the open notebook: the text of the sheet is theirs together, a line break between them. */
  _spreadText() {
    const tas = [...this.renderRoot.querySelectorAll(".pad.spread textarea.ink")];
    return tas.length ? tas.map((t) => t.value).join("\n") : null;
  }

  /** Where a place of an editor is in the whole sheet. */
  _absOf(ta, pos) {
    if (ta.dataset.part !== "r") return pos;
    const l = this.renderRoot.querySelector('.pad.spread textarea.ink[data-part="l"]');
    return (l ? l.value.length + 1 : 0) + pos;
  }

  /**
   * The keys between the two pages: the arrows go on to the other page, Backspace at the start of the right page joins
   * its first line to the last one of the left page, Delete at the end of the left page the other way round.
   */
  _inkKeys(e) {
    const ta = e.target;
    const tas = [...this.renderRoot.querySelectorAll(".pad.spread textarea.ink")];
    if (tas.length < 2 || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const [l, r] = tas;
    const s = ta.selectionStart;
    if (s !== ta.selectionEnd) return;
    const go = (to, pos) => {
      e.preventDefault();
      to.focus({ preventScroll: true });
      to.setSelectionRange(pos, pos);
      if (to === r) this._scrollToCaret(r, pos);
    };
    if (ta === l) {
      const lastStart = l.value.lastIndexOf("\n") + 1;
      if (e.key === "ArrowRight" && s === l.value.length) return go(r, 0);
      if (e.key === "ArrowDown" && s >= lastStart) return go(r, Math.min(s - lastStart, r.value.split("\n")[0].length));
      if (e.key === "Delete" && s === l.value.length) {
        e.preventDefault();
        return this._inkPutAbs(`${l.value}${r.value}`, s);
      }
    } else {
      const firstEnd = r.value.indexOf("\n") < 0 ? r.value.length : r.value.indexOf("\n");
      const lastStart = l.value.lastIndexOf("\n") + 1;
      if (e.key === "ArrowLeft" && s === 0) return go(l, l.value.length);
      if (e.key === "ArrowUp" && s <= firstEnd) return go(l, Math.min(lastStart + s, l.value.length));
      if (e.key === "Backspace" && s === 0) {
        e.preventDefault();
        return this._inkPutAbs(`${l.value}${r.value}`, l.value.length);
      }
    }
  }

  /** A new text of the sheet from the open notebook, with the cursor at `abs` in it (saved like the rest). */
  _inkPutAbs(text, abs) {
    this._caretAbs = abs;
    this._onInkText(text);
    this.requestUpdate();
  }

  /** The text of a sheet with each link as a chip (the name, or the site and a bit of the address) and each box to tick
   * (onCheck(n): the line n was ticked). */
  _inkParts(text, live = false, onCheck = null, flips = null, base = 0, n0 = 0) {
    // base and n0 (1.29.1): a part of the sheet (the right page of the open notebook) starts there and on that line
    if (!hasLinks(text) && !hasChecks(text) && !hasFormat(text)) return base ? html`<span data-o=${base}>${text}</span>` : text;
    // no spaces between the parts: the text keeps its line breaks (pre-wrap); a part in bold or in a color without its
    // marks (data-o: where its text starts in the sheet, so a tap puts the cursor in the right place)
    const fmt = (t, at) =>
      parseFormat(t, at).map((f) =>
        f.bold || f.big || f.color
          ? html`<span data-o=${f.start} class="fmt ${f.bold ? "b" : ""} ${f.big ? "big" : ""} ${f.color ? `c-${f.color}` : ""}">${f.text}</span>`
          : html`<span data-o=${f.start}>${f.text}</span>`,
      );
    const parts = (s, base) =>
      parseLinks(s).map((p) =>
        p.type === "foto"
          ? this._fotoNaFolha(p.id, base + p.start, live)
          : p.type === "link"
          ? html`<a class="lnk" href=${p.url} target="_blank" rel="noopener noreferrer" title=${p.url} tabindex=${live ? "0" : "-1"} @click=${(e) => this._openLink(e, p.url)}>${icon("link")}<span>${p.label}</span></a>`
          : fmt(p.text, base + p.start),
      );
    const out = [];
    let at = base;
    const lines = String(text).split("\n");
    lines.forEach((line, n) => {
      const c = checkOf(line);
      if (!c) out.push(parts(line, at));
      else {
        const rest = line.slice(c.len);
        // ticked in the Agora for this time: the other way round from the text
        const done = flips && flips.has(rest.replace(/\s+/g, " ").trim()) ? !c.done : c.done;
        const tick = (e) => {
          e.stopPropagation();
          if (onCheck) onCheck(n + n0);
        };
        out.push(html`<span class="chk-line ${done ? "done" : ""}"><span data-o=${at}>${c.indent}</span><button class="chk" role="checkbox" aria-checked=${done ? "true" : "false"} aria-label=${`${done ? "Desmarcar" : "Marcar como feito"}: ${rest.trim() || "item"}`} tabindex=${live ? "0" : "-1"} @click=${tick}>${icon("check")}</button>${parts(rest, at + c.len)}</span>`);
      }
      if (n < lines.length - 1) out.push(html`<span data-o=${at + line.length}>\n</span>`);
      at += line.length + 1;
    });
    return out;
  }

  /** The sheet with its links as chips; a tap on the text opens the editor there (with the real text). */
  /**
   * 1.28.0: over the editor, the same text with the bold and the colors (the marks faint), letter by letter in the same
   * place: the editor's own letters are transparent, its cursor and selection stay. The bold doesn't change the width of
   * the letters here (an outline), so everything stays aligned.
   */
  _renderMirror(text, hand) {
    return html`<div class="ink ink-mirror ${hand ? "" : "normal"}" aria-hidden="true">${this._renderRuns(text)}</div>`;
  }

  /** The text as the editor has it, with the bold and the colors (the marks faint); data-o: where each part starts. */
  _renderRuns(text) {
    let at = 0;
    return html`${markRuns(text).map((r) => {
      const o = at;
      at += r.text.length;
      return html`<span data-o=${o} class="${r.mark ? "mk" : ""} ${r.bold ? "lb" : ""} ${r.big && !r.mark ? "lg" : ""} ${r.color ? `lc c-${r.color}` : ""}">${r.text}</span>`;
    })}${/\n$/.test(text) ? " " : ""}`;
  }

  _syncMirror(ta) {
    const m = ta && ta.parentElement && ta.parentElement.querySelector(".ink-mirror");
    if (m && m.scrollTop !== ta.scrollTop) m.scrollTop = ta.scrollTop;
  }

  /** 1.119.0: os códigos da parte em que o cursor está ficam à vista (data-no); os outros quase somem (o .mk do CSS). */
  _codigos(ta) {
    const m = ta && ta.parentElement && ta.parentElement.querySelector(".ink-mirror");
    if (!m) return;
    const perto = codigosDoCursor(ta.value, ta.selectionStart, ta.selectionEnd);
    [...m.children].forEach((el, i) => el.toggleAttribute("data-no", perto.has(i)));
  }

  _renderInkView(page, hand, label, text = page.text, base = 0, n0 = 0) {
    // in the Agora, ticking is only for this time of the sheet (the text stays as it is); in Blocos, it writes the box
    const agora = this._view().name === "now";
    const onCheck = agora ? (n) => this._markLine(page, n) : (n) => this._tickLine(page.id, n);
    return html`<div class="ink ink-view ${hand ? "" : "normal"}" data-escrever role="textbox" aria-readonly="true" aria-label=${label} tabindex="0" @click=${(e) => this._editFromView(e, page)} @keydown=${(e) => enterKey(e) && !e.target.closest("a, .chk") && this._editFromView(e, page)}>${this._inkParts(text, true, onCheck, agora ? this._marksOf(page.id) : null, base, n0)}</div>`;
  }

  /** The time of the Agora on screen ("AAAA-MM-DDTHH:MM"): the one holding now, or the next time of one peeked at. */
  _occ() {
    const { cur } = this._slot();
    const g = this._peek || cur;
    if (!g) return "";
    return occurrence(g.min, new Date(this._now), !!cur && g.min === cur.min);
  }

  /** The lines ticked in the Agora for this time of the sheet (another time: none). */
  _marksOf(id) {
    const m = (this._data.marks || {})[id];
    const at = this._occ();
    return new Set(at && m && m.at === at ? m.lines : []);
  }

  /** Marcar no Agora: ticks (or unticks) a line only for this time of the sheet; next time it comes, it starts clean. */
  async _markLine(page, n) {
    const line = String(page.text || "").split("\n")[n] || "";
    const c = checkOf(line);
    const key = c ? line.slice(c.len).replace(/\s+/g, " ").trim() : "";
    const at = this._occ();
    if (!key || !at) return;
    const set = this._marksOf(page.id);
    const marked = !set.has(key);
    if (marked) set.add(key);
    else set.delete(key);
    const lines = [...set];
    this._haptic("light");
    const before = this._data.marks || {};
    const marks = { ...before };
    if (lines.length) marks[page.id] = { at, lines };
    else delete marks[page.id];
    this._data = { ...this._data, marks };
    try {
      // só a linha que mudou: o servidor marca sobre as marcas dele (a ferramenta marcar_no_agora ou outra tela podem ter
      // marcado outra no meio; mandar o conjunto daqui apagava aquela)
      await this.api.markLine(page.id, at, key, marked);
    } catch (err) {
      this._data = { ...this._data, marks: before };
      this._showToast(`Não consegui marcar: ${err.message}`);
    }
  }

  _openLink(e, url) {
    e.stopPropagation();
    this._haptic("light");
    // the link opens outside the app (in the app of Home Assistant, the browser of the phone)
    if (!e.currentTarget.href) {
      e.preventDefault();
      window.open(url, "_blank", "noopener");
    }
  }

  /** Where the finger fell on the view, as a place in the text of the sheet. */
  _offsetAt(e, page) {
    const root = this.renderRoot;
    let node = null;
    let offset = 0;
    try {
      if (e.clientX || e.clientY) {
        if (document.caretPositionFromPoint) {
          const pos = document.caretPositionFromPoint(e.clientX, e.clientY, { shadowRoots: [root] });
          if (pos) ({ offsetNode: node, offset } = pos);
        } else if (document.caretRangeFromPoint) {
          const r = document.caretRangeFromPoint(e.clientX, e.clientY);
          if (r) ({ startContainer: node, startOffset: offset } = r);
        }
      }
    } catch (err) {
      node = null;
    }
    const span = node && (node.nodeType === 3 ? node.parentElement : node);
    if (span && span.dataset && span.dataset.o != null && node.nodeType === 3) return Math.min(page.text.length, Number(span.dataset.o) + offset);
    const tapped = e.target && e.target.closest && e.target.closest("[data-o]");
    if (tapped) return Math.min(page.text.length, Number(tapped.dataset.o) + tapped.textContent.length);
    return page.text.length;
  }

  // ---------- writing: a box (Caixa de marcar) and Pronto, from the top of the sheet (the emojis came out in 1.21.0: the
  // keyboard of the phone has them)

  /** The editor ready to take something: with the focus (inside the tap, so the phone opens the keyboard) and the cursor
   * at the end when it had no focus. */
  _inkReady() {
    const tas = [...this.renderRoot.querySelectorAll(".pad textarea.ink")];
    if (!tas.length) return null;
    const on = tas.find((t) => t === this.renderRoot.activeElement);
    if (on) return on;
    // out of the editor: the end of the sheet (on the open notebook, the last page that has text)
    const ta = tas[tas.length - 1];
    ta.focus({ preventScroll: true });
    ta.setSelectionRange(ta.value.length, ta.value.length);
    return ta;
  }

  /** The new text in the editor, as if typed (it is saved like the rest), with the cursor at `caret`. */
  _inkSet(ta, text, caret) {
    ta.value = text;
    ta.setSelectionRange(caret, caret);
    ta.dispatchEvent(new Event("input", { bubbles: true, composed: true }));
    this.updateComplete.then(() => this._scrollToCaret(ta, caret));
  }

  /** Caixa de marcar: the line of the cursor becomes a box (or stops being one); out of the editor, a new box at the end. */
  _inkCheck() {
    const focused = [...this.renderRoot.querySelectorAll(".pad textarea.ink")].includes(this.renderRoot.activeElement);
    const ta = this._inkReady();
    if (!ta) return;
    this._haptic("light");
    const v = ta.value;
    if (!focused && v.trim() && !/\n[ \t]*$/.test(v)) {
      const add = `${/\n$/.test(v) || !v ? "" : "\n"}${CHECK_TODO} `;
      return this._inkSet(ta, v + add, v.length + add.length);
    }
    const pos = ta.selectionStart;
    const start = v.lastIndexOf("\n", pos - 1) + 1;
    const c = checkOf(v.slice(start));
    if (c) return this._inkSet(ta, v.slice(0, start) + c.indent + v.slice(start + c.len), Math.max(start + c.indent.length, pos - (c.len - c.indent.length)));
    const indent = /^[ \t]*/.exec(v.slice(start))[0];
    const at = start + indent.length;
    this._inkSet(ta, `${v.slice(0, at)}${CHECK_TODO} ${v.slice(at)}`, pos + 2);
  }

  /** Enter on a box makes another box below; Enter on an empty box ends the list (the box goes away). */
  _onBeforeInk(e) {
    if (e.inputType !== "insertLineBreak" && e.inputType !== "insertParagraph" && !(e.inputType === "insertText" && e.data === "\n")) return;
    const ta = e.target;
    const v = ta.value;
    const pos = ta.selectionStart;
    if (pos !== ta.selectionEnd) return;
    const start = v.lastIndexOf("\n", pos - 1) + 1;
    const c = checkOf(v.slice(start));
    if (!c || pos < start + c.len) return;
    let end = v.indexOf("\n", pos);
    if (end < 0) end = v.length;
    e.preventDefault();
    if (!v.slice(start + c.len, end).trim()) return this._inkSet(ta, v.slice(0, start) + c.indent + v.slice(end), start + c.indent.length);
    const add = `\n${c.indent}${CHECK_TODO} `;
    this._inkSet(ta, v.slice(0, pos) + add + v.slice(pos), pos + add.length);
  }

  /** Pronto: out of the editor (the keyboard closes; a sheet with boxes or links shows them again). */
  _inkDone() {
    const ta = [...this.renderRoot.querySelectorAll(".pad textarea.ink")].find((t) => t === this.renderRoot.activeElement) || this.renderRoot.querySelector("textarea.ink");
    if (!ta) return;
    this._haptic("light");
    ta.blur();
  }

  _editFromView(e, page) {
    if (e.target.closest && e.target.closest("a, .chk, .foto-folha")) return;
    if (this._fullOn()) return; // Tela cheia: only reading
    const abs = this._offsetAt(e, page);
    const tas = [...this.renderRoot.querySelectorAll(".pad textarea.ink")];
    if (!tas.length) return;
    // the open notebook (1.29.1): the page of that place; the lines may change pages while writing, the cursor goes along
    const second = tas.length > 1 && abs > tas[0].value.length;
    const ta = second ? tas[1] : tas[0];
    const at = second ? abs - tas[0].value.length - 1 : abs;
    if (tas.length > 1 || this._spread()) this._caretAbs = abs;
    // inside the tap, so the phone opens the keyboard
    ta.focus({ preventScroll: true });
    ta.setSelectionRange(at, at);
    this.updateComplete.then(() => {
      if (this.renderRoot.activeElement !== ta) return;
      ta.setSelectionRange(at, at);
      this._scrollToCaret(ta, at);
    });
  }

  /** The editor scrolled so the cursor is in sight. */
  _scrollToCaret(ta, at) {
    const y = this._caretY(ta, at);
    if (y < ta.scrollTop || y > ta.scrollTop + ta.clientHeight - 40) ta.scrollTop = Math.max(0, y - ta.clientHeight / 3);
  }

  /** How far down the line of the cursor is: a copy of the text up to it says; at the end of the sheet, its own height does (1.120.0:
   *  in a long sheet, the copy cost as much as drawing the sheet, at each Enter). */
  _caretY(ta, at) {
    const cs = getComputedStyle(ta);
    if (at >= ta.value.length) return ta.scrollHeight - parseFloat(cs.paddingBottom) - parseFloat(cs.lineHeight);
    const m = document.createElement("div");
    for (const k of ["fontFamily", "fontSize", "fontWeight", "lineHeight", "letterSpacing", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft"]) m.style[k] = cs[k];
    Object.assign(m.style, { position: "absolute", visibility: "hidden", left: "-9999px", top: "0", width: `${ta.clientWidth}px`, whiteSpace: "pre-wrap", overflowWrap: "anywhere", boxSizing: "border-box" });
    m.textContent = ta.value.slice(0, at);
    const mark = document.createElement("span");
    mark.textContent = "\u200b";
    m.appendChild(mark);
    this.renderRoot.appendChild(m);
    const y = mark.offsetTop;
    m.remove();
    return y;
  }

  _renderLeafTop(s, menu, tools = false, editing = false, pageId = null) {
    // the box is a shortcut to start a list; while writing, it and the rest are in the bar at the bottom (1.28.0)
    const keep = (e) => e.preventDefault();
    return html`<div class="leaf-top">
      <span class="when">${s.created ? writtenAt(s.created, new Date(this._now)) : "folha nova"}</span>
      ${(s.times || []).length ? html`<span class="pin">${icon("clock")}${s.times.join(" · ")}</span>` : nothing}
      <span class="num">${s.num}/${s.total}</span>
      ${menu ? html`<button class="icon-btn" @click=${() => this._openPageMenu(pageId)} aria-label="Opções da folha">${icon("ellipsis")}</button>` : html`<span class="icon-btn ghost"></span>`}
    </div>`;
  }

  /**
   * 1.28.0: writing, the bar at the bottom (in the place of the tabs, above the keyboard) has the tools: Caixa de marcar,
   * Negrito, Maior (1.29.0), Cor, Emoji and Pronto. At the bottom, the menu of the phone over a selection (Copiar, Colar…) doesn't cover
   * them. None of them takes the focus from the sheet (the keyboard stays open).
   */
  _renderWriteBar() {
    const keep = (e) => {
      e.preventDefault();
      // what is selected now (on the phone, the tap could undo the selection before the click)
      const ta = this.renderRoot.querySelector("textarea.ink");
      if (ta) this._selDown = { s: ta.selectionStart, e: ta.selectionEnd, v: ta.value };
    };
    const pop = this._wpop || "";
    const toggle = (p) => {
      this._haptic("light");
      this._wpop = pop === p ? "" : p;
      this.requestUpdate();
    };
    const btn = (label, ic, fn, open) =>
      html`<button type="button" class="wbtn ${open ? "on" : ""}" @pointerdown=${keep} @mousedown=${keep} @click=${fn} aria-label=${label} title=${label} aria-expanded=${open == null ? nothing : open ? "true" : "false"}>${icon(ic)}</button>`;
    return html`<nav class="write" aria-label="Escrever">
      ${pop === "cor"
        ? html`<div class="wpop" role="toolbar" aria-label="Cor">
            ${FORMAT_COLORS.map((c) => {
              const col = colorById(c);
              const name = col ? col.label : c;
              return html`<button type="button" class="fmt-c c-${c}" @pointerdown=${keep} @mousedown=${keep} @click=${() => this._inkFormat(c)} aria-label=${name} title=${name}><span></span></button>`;
            })}
            <button type="button" class="fmt-x" @pointerdown=${keep} @mousedown=${keep} @click=${() => this._inkFormat("sem-cor")} aria-label="Sem cor" title="Sem cor">${icon("eraser")}</button>
          </div>`
        : nothing}
      ${pop === "emoji"
        ? html`<div class="wpop emojis" role="toolbar" aria-label="Emoji">
            ${this._emojis().map((em) => html`<button type="button" class="emo" @pointerdown=${keep} @mousedown=${keep} @click=${() => this._inkEmoji(em)} aria-label=${em}>${em}</button>`)}
          </div>`
        : nothing}
      ${pop === "foto"
        ? html`<div class="wpop" role="toolbar" aria-label="Foto">
            <button type="button" class="btn outline" @pointerdown=${keep} @mousedown=${keep} @click=${() => this._tirarFotoDaFolha()}>${icon("camera")}Tirar foto</button>
            <button type="button" class="btn outline" @pointerdown=${keep} @mousedown=${keep} @click=${() => this._escolherFotoDaFolha()}>${icon("images")}Escolher foto</button>
          </div>`
        : nothing}
      <div class="wtools">
        ${btn("Caixa de marcar", "square-check", () => this._inkCheck())}
        ${btn("Negrito", "bold", () => this._inkFormat("negrito"))}
        ${btn("Maior", "a-arrow-up", () => this._inkFormat("maior"))}
        ${btn("Cor", "palette", () => toggle("cor"), pop === "cor")}
        ${btn("Emoji", "smile", () => toggle("emoji"), pop === "emoji")}
        ${btn("Foto", "camera", () => toggle("foto"), pop === "foto")}
        <button type="button" class="ink-done" @pointerdown=${keep} @mousedown=${keep} @click=${() => this._inkDone()}>${icon("check")}Pronto</button>
      </div>
    </nav>`;
  }

  /** The emojis of the bar: the last ones used on this device first, then the usual ones of a note. */
  _emojis() {
    const used = (local.get(EMOJI_KEY, []) || []).filter((x) => typeof x === "string" && x.length <= 16);
    return [...new Set([...used, ...EMOJIS])].slice(0, 24);
  }

  _inkEmoji(em) {
    const ta = this._inkReady();
    if (!ta) return;
    this._haptic("light");
    const s = ta.selectionStart;
    const e = ta.selectionEnd;
    this._inkSet(ta, ta.value.slice(0, s) + em + ta.value.slice(e), s + em.length);
    local.set(EMOJI_KEY, [em, ...(local.get(EMOJI_KEY, []) || []).filter((x) => x !== em)].slice(0, 8));
  }

  /**
   * Writing on the phone (1.28.0): the bar at the bottom stays above the keyboard, and a swipe can go past the top of the
   * app (the page of the Home Assistant moves to show the sheet; a swipe down brings its top back).
   */
  _writing(on) {
    clearInterval(this._kbTimer);
    this.toggleAttribute("writing", on);
    // 1.42.3: the bar goes up and down with the keyboard, and the sheet takes the room that is left each time (before,
    // it was measured only when the screen was drawn: a new sheet, opened with the keyboard, stayed short after it closed)
    const refit = () => this._fitPad();
    if (!on) {
      const had = this._kb;
      this._kb = 0;
      this.style.removeProperty("--kb");
      if (had) refit();
      return;
    }
    const lift = () => {
      const kb = keyboardOver();
      if (kb !== (this._kb || 0)) {
        this._kb = kb;
        if (kb) this.style.setProperty("--kb", `${kb}px`);
        else this.style.removeProperty("--kb");
        refit();
      }
    };
    lift();
    this._kbTimer = setInterval(lift, 250);
  }

  /** Negrito e cor (1.27.0): the selection of the editor in bold, in a color, or back to the color of the ink. */
  _inkFormat(kind) {
    const ta = this._inkReady();
    if (!ta) return;
    this._haptic("light");
    let s = ta.selectionStart;
    let e = ta.selectionEnd;
    const d = this._selDown;
    this._selDown = null;
    if (s === e && d && d.s !== d.e && d.v === ta.value) [s, e] = [d.s, d.e];
    // 1.28.0: without a selection, the word under the cursor (or the part it is in)
    const r = s === e ? formatAt(ta.value, s, kind) : formatText(ta.value, s, e, kind);
    if (FORMAT_COLORS.includes(kind) || kind === "sem-cor") {
      this._wpop = "";
      this.requestUpdate();
    }
    if (r.text === ta.value) return;
    ta.value = r.text;
    ta.setSelectionRange(r.s, r.e);
    ta.dispatchEvent(new Event("input", { bubbles: true, composed: true }));
  }

  // ---------- Blocos

  /** The category chosen in Blocos (kept on this device): "" all, a category id or "sem". */
  _shelfCat() {
    return this._catEscolhida(SHELF_KEY, this._vistos(this._shelfWho()));
  }

  _catEscolhida(key, vistos) {
    if (!this._catsOn()) return "";
    const v = local.get(key, "") || "";
    if (v === "sem") return this._cats().length && this._allBlocks().some((b) => !this._cat(b.category)) ? "sem" : "";
    return this._catsFiltro(vistos).some((c) => c.id === v) ? v : "";
  }

  /** Os blocos à vista numa tela, antes da categoria: os de quem está escolhido no Filtros e, com arq, também os arquivados. */
  _vistos(who, arq = false) {
    return this._allBlocks().filter((b) => (arq || !b.archived) && this._ofWho(b, who));
  }

  /** As categorias que o Filtros mostra: as ativas e, das inativas, só as de algum bloco à vista. */
  _catsFiltro(vistos) {
    return this._catsOn() ? this._cats().filter((c) => !c.inactive || vistos.some((b) => b.category === c.id)) : [];
  }

  /** O nome da categoria do bloco nas telas ("" sem ela e, sempre, com o Usar categorias desligado). */
  _catNome(b) {
    return ((this._catsOn() && this._cat(b.category)) || {}).name || "";
  }

  _setShelfCat(v, key = SHELF_KEY) {
    this._haptic("light");
    local.set(key, v);
    this.requestUpdate();
  }

  /** The chips of the categories (Blocos and Buscar): Todas, each one (cats, the _catsFiltro) with its color, Sem categoria. */
  _renderCatChips(cats, fcat, key) {
    if (!cats.length) return nothing;
    const none = this._allBlocks().some((b) => !this._cat(b.category));
    const chip = (v, label, c = null, ic = "") => html`<button class="pick ${c ? "list" : ""} ${fcat === v ? "on" : ""}" style=${c ? colorVars(colorById(c.color) || colorById("grafite"), this._dark) : ""} aria-pressed=${fcat === v ? "true" : "false"} @click=${() => this._setShelfCat(v, key)}>${c ? html`<span class="dot"></span>` : icon(ic)}<span>${label}</span></button>`;
    return html`<div class="field"><span class="flabel" id="filtro-cat">${icon("tag", "lbl-ic")}Categoria</span><div class="chip-row cat-filter" role="group" aria-labelledby="filtro-cat"><div class="chip-track">
        ${chip("", "Todas", null, "layers")} ${cats.map((c) => chip(c.id, c.name, c))} ${none ? chip("sem", "Sem categoria", null, "x") : nothing}
      </div></div></div>`;
  }

  /** The people to filter Blocos by: the person using it first, the others of the house, then names written on blocks. */
  _whoNames() {
    const out = [];
    const add = (n) => n && !out.some((x) => sameName(x, n)) && out.push(n);
    add(this._me());
    for (const n of this._people || []) add(n);
    for (const b of this._allBlocks()) add(ownerName(b.owner || ""));
    return out;
  }

  /** Whether the filter de quem shows: more than one person, or a block with an owner. */
  _whoOn() {
    return this._ownersOn() && (this._whoNames().length > 1 || this._allBlocks().some((b) => b.owner));
  }

  /** De quem (Blocos, Buscar): a name (their blocks and everyone's) or "*" (all); the person using it to begin with. */
  /** 1.66.0: the person of a new block from Blocos: the one chosen in Filtros › De quem (chosen, not the start), else "". */
  _novoDono() {
    if (!this._whoOn() || this._view().name !== "shelf") return "";
    const v = local.get(WHO_KEY, "") || "";
    return v && v !== "*" ? this._whoNames().find((x) => sameName(x, v)) || "" : "";
  }

  _shelfWho(key = WHO_KEY) {
    if (!this._whoOn()) return "*";
    const v = local.get(key, "") || "";
    if (v === "*") return "*";
    const n = v && this._whoNames().find((x) => sameName(x, v));
    if (n) return n;
    return this._me() || "*";
  }

  _setShelfWho(v, key = WHO_KEY) {
    this._haptic("light");
    local.set(key, v === this._me() ? "" : v);
    this.requestUpdate();
  }

  /** A block of that filter: someone's blocks come with everyone's (the ones without an owner). */
  _ofWho(b, who) {
    return who === "*" || !b.owner || sameName(b.owner, who);
  }

  /** The chips de quem: each person (the one using it first), then Todos. */
  _renderWhoChips(who, key) {
    if (!this._whoOn()) return nothing;
    // 1.113.0: a pessoa na cor dela (a da CronologIA), com o pontinho
    return this._whoField([...this._whoNames().map((n) => [n, n, "user-round", this._pessoaCor(n)]), ["*", "Todos", "users", ""]], who, (v) => this._setShelfWho(v, key));
  }

  /** O De quem é de um Filtros (Blocos, Folhas e, desde a 1.119.0, os Gráficos): [valor, nome, ícone, cor] de cada botão. */
  _whoField(opcoes, who, escolher) {
    return html`<div class="field"><span class="flabel" id="filtro-quem">${icon("user-round", "lbl-ic")}De quem é</span><div class="chip-row who-filter" role="radiogroup" aria-labelledby="filtro-quem"><div class="chip-track">
      ${opcoes.map(([v, nome, ic, cor]) => {
        const on = sameName(v, who);
        return html`<button class="pick ${cor ? "list" : ""} ${on ? "on" : ""}" style=${cor} role="radio" aria-checked=${on ? "true" : "false"} @click=${() => escolher(v)}>${cor ? html`<span class="dot"></span>` : icon(ic)}<span>${nome}</span></button>`;
      })}
    </div></div></div>`;
  }

  /** O Incluir arquivados de um Filtros (Folhas e Gráficos). */
  _renderArquivados(on, mudar) {
    return html`<div class="chip-row search-opts"><button class="pick ${on ? "on" : ""}" aria-pressed=${on ? "true" : "false"} @click=${mudar}>${icon("archive")}<span>Incluir arquivados</span></button></div>`;
  }

  /** Blocos in a list instead of the covers (the quick choice at the top, kept on this device). */
  _shelfList() {
    return local.get(VIEW_KEY, "") === "lista";
  }

  _setShelfView(list) {
    if (list === this._shelfList()) return;
    this._haptic("light");
    if (this._sel) this._selEnd(); // o Selecionar é da Lista
    local.set(VIEW_KEY, list ? "lista" : "");
    this.requestUpdate();
  }

  _renderShelf() {
    const all = this._allBlocks();
    // 1.119.0: a casa sem nenhum bloco, com o mesmo começo do Agora
    if (!all.length) return html`<section class="page">${this._renderHead("Blocos", null)}${this._vazia("notebook-pen", "Comece um bloco", COMECE, true)}</section>`;
    const fcat = this._shelfCat();
    const who = this._shelfWho();
    const cats = this._catsFiltro(this._vistos(who));
    // 1.59.0 (o dono: "criar o campo de buscar na aba blocos"): o nome do bloco, a categoria ou de quem é
    const acha = (b) => this._casa("blocos", b.name, this._catNome(b), this._owner(b) || "");
    const inCat = (b) => this._ofWho(b, who) && (!fcat || (fcat === "sem" ? !this._cat(b.category) : b.category === fcat)) && acha(b);
    const blocks = this._blocks().filter(inCat);
    // Arquivados: at the end of the shelf, folded (the last archived first)
    const archived = all.filter((b) => b.archived && inCat(b)).sort((a, b) => b.archived - a.archived);
    // 1.119.0: a busca e os filtros valem para a tela toda: no Seu dia, só os horários dos blocos à vista
    const passam = new Set(blocks.map((b) => b.id));
    const groups = timeline(this._schedule().filter((e) => passam.has(e.block)));
    // 1.121.0: o Selecionar, que muda a categoria e o De quem é de vários blocos de uma vez, fica aqui, em Lista (era em Folhas).
    // Os arquivados entram nele com o grupo deles aberto
    const lista = this._shelfList();
    const sel = lista && !!this._sel;
    const marcaveis = this._archOpen ? [...blocks, ...archived] : blocks;
    const diaShut = (local.get(GRUPOS_KEY, []) || []).includes("seu-dia");
    const { min, cur } = this._slot();
    const ags = this._shelfAgrupar();
    const como = this._shelfComo(ags);
    // 1.66.0 (o dono, com o print de Blocos: "opção de abrir tudo fechar tudo aqui também, nos mesmos padrões dos outros
    // apps"): os grupos do Agrupar e o Seu dia; ao lado da busca ou, sem ela, no fim de uma linha fina. O Filtros e o Agrupar
    // e ver como num cartão só (.panel.alto-lista; o dono: "colocar os filtros e o agrupar por dentro de algum card para
    // ficar com as bordas padrões dos apps"), com o que mostram abertos
    // 1.68.1 (o dono, com o print do Buscar com um grupo só: "faltou o abrir e fechar tudo aqui"): nos grupos de uma lista,
    // já com um (data-min="1", o PADROES.md)
    const dobrar = html`<button type="button" class="dobrar-tudo" data-cabecas=".shelf-grp > .grp-h" data-escopo=".page" data-min="1" hidden></button>`;
    // 1.70.0 (o dono: "na parte de blocos colocar a busca rapida, ao lado esquerdo do abrir e fechar, igual nos outros
    // apps"): o Procurar bloco à vista já com um bloco, com o Abrir tudo e o Fechar tudo à direita dele (.busca-linha)
    return html`
      <section class="page">
        ${this._renderHead("Blocos", null)}
        ${this._buscaCampo("blocos", "Procurar bloco", !blocks.length && !archived.length, dobrar)}
        ${/* 1.121.0: a classe busca deixa o Filtros e o Agrupar por de fora da marca do que se procura (o teclas.js) */ ""}
        <div class="panel alto-lista busca">
          ${this._whoOn() || cats.length
            ? this._renderFiltros("blocos-filtros", SHELF_FOLD_KEY, this._filtrosVal(who, fcat) || "Todos os blocos", html`${this._renderWhoChips(who, WHO_KEY)}${this._renderCatChips(cats, fcat, SHELF_KEY)}`)
            : nothing}
          ${this._renderAgrupar(ags, como)}
        </div>
        ${lista && (sel || blocks.length) ? this._renderSelHead(marcaveis, blocks.length) : nothing}
        ${this._renderShelfGroups(blocks, como)}
        ${archived.length ? this._renderArchived(archived) : nothing}
        ${!blocks.length && !archived.length && !this._buscando("blocos") ? this._semBlocos("Nenhum bloco com esses filtros.", "Limpar filtros", "x", { [WHO_KEY]: "*", [SHELF_KEY]: "" }) : nothing}
        ${/* 1.81.0 (o dono, com o print de Blocos: "O tamanho do card seu dia e saúde deve ser o mesmo"): o Seu dia é um
          grupo como os de Blocos (o .shelf-grp: o mesmo título, a mesma altura fechado), e fecha pelo título como eles */ ""}
        ${groups.length && !sel
          ? html`<section class="shelf-grp seu-dia ${diaShut ? "shut" : ""}" data-grupo="seu-dia">
              <button type="button" class="grp-h" tabindex="-1" aria-expanded=${diaShut ? "false" : "true"} @click=${(e) => this._dobraGrupo(GRUPOS_KEY, "seu-dia", e.currentTarget)}><span class="tile">${icon("calendar-clock")}</span><span class="grp-t"><b>Seu dia</b><span class="grp-n">${plural(groups.reduce((t, g) => t + g.entries.length, 0), "horário", "horários")}</span></span>${icon("chevron-down", "seta")}</button>
              ${diaShut ? nothing : html`<div class="dia-linhas">${groups.map((g) =>
                g.entries.map((e) => {
                  const eb = this._block(e.block);
                  if (!eb) return nothing;
                  const pg = e.page ? this._page(e.page) : null;
                  const why = e.kind === "period" ? `${periodOf(e.period).label}` : e.kind === "page" ? `Folha: ${clip(firstLine(linksToText(pg && pg.text)) || "em branco", 34)}` : "Horário fixo";
                  // 1.82.0 / 1.95.2: o horário que já passou hoje (antes da hora atual, mesmo fora de um horário ativo) fica apagado, com o ✓ verde
                  const isCur = !!cur && cur.min === g.min;
                  const passou = !isCur && g.min < min;
                  return html`<button class="day-row ${isCur ? "on" : ""} ${passou ? "passou" : ""}" style=${this._cv(eb)} @click=${() => this._openPage(eb.id, e.page || null)}>
                    <b>${fmtMin(e.min)}</b><span class="dot"></span>
                    <span class="grow"><span class="label">${eb.name}</span><span class="hint">${why}</span></span>
                    ${isCur ? html`<span class="now-tag">agora</span>` : passou ? html`<span class="feito" aria-label="Já passou">${icon("check")}</span>` : icon("chevron-right")}
                  </button>`;
                }),
              )}</div>`}
            </section>`
          : nothing}
        ${sel ? this._renderSelBar(marcaveis) : nothing}
      </section>
    `;
  }

  /** Fecha ou abre um grupo de Blocos ou de Folhas; o aparelho lembra os fechados (key), e o título fica no mesmo lugar da
   *  tela, também no fim da página (o sempular.js). */
  _dobraGrupo(key, id, titulo) {
    const shut = new Set(local.get(key, []) || []);
    if (!shut.delete(id)) shut.add(id);
    local.set(key, [...shut]);
    window.semPular.segurar(titulo);
    this.requestUpdate();
  }

  /** 1.51.0 (o dono: "do mesmo jeito que criamos esse agrupar por… a gente precisa adicionar ele em outros locais"; o modelo
   *  é o dos Consumíveis do InventarIA): Blocos › Agrupar por Nenhum, Categoria (com categorias), De quem é (com o Controle
   *  por pessoa e mais de uma pessoa) e Horário (Manhã, Tarde, Noite, Sem horário; um bloco que abre em mais de um período
   *  aparece em cada um). */
  _shelfAgrupar() {
    // 1.52.0 (PADROES.md): de início, a que mais ajuda (a primeira); o Nenhum por último
    return [
      ...(this._catsOn() && this._cats().length ? [["cat", "Categoria", "tag"]] : []),
      ...(this._whoOn() ? [["quem", "De quem é", "user-round"]] : []),
      ...this._invAgrupar(),
      ["hora", "Horário", "clock"],
      ["nenhum", "Nenhum", "layout-grid"],
    ];
  }

  /** 1.86.0: o Cômodo e o Equipamento no Agrupar por (Blocos e Buscar), com as opções ligadas e o InventarIA lido. */
  _invAgrupar() {
    return [...(this._roomsOn() && this._invRooms().length ? [["comodo", "Cômodo", "door-open"]] : []), ...(this._equipsOn() && this._invItems().length ? [["equip", "Equipamento", "package"]] : [])];
  }

  /** The grouping now: the one chosen on this device, or the first; Nenhum is "". */
  _shelfComo(ags = this._shelfAgrupar()) {
    const v = local.get(AGRUPAR_KEY, "") || "";
    const k = ags.some(([x]) => x === v) ? v : ags[0][0];
    return k === "nenhum" ? "" : k;
  }

  /** The Agrupar por block: the small title that folds it (folded, the choice at its side), the choices in one bar. */
  /** 1.62.0 (o dono: "chama de agrupar e ver como, e daí coloca o modelo de visualização dentro do grupo que atualmente é
   *  agrupar"): um bloco só, que fecha como o Filtros; aberto, o Agrupar (com duas escolhas ou mais) e o Ver como (Capas ou
   *  Lista); fechado, os dois escolhidos ao lado do título. 1.80.1 (o dono: "Agrupar e ver como chama só de agrupar"):
   *  o título é Agrupar, e a primeira barra, Por. */
  _renderAgrupar(ags, como) {
    // 1.85.0 (o dono, com o print de Blocos: "Separar em duas linhas o agrupar por e organizar melhor essas sub opções igual
    // dos outros apps"): duas linhas, como o Filtros: o Agrupar por (com duas escolhas ou mais) e o Ver como (Capas ou Lista),
    // cada uma fecha sozinha (o aparelho lembra) e, fechada, diz o escolhido ao lado; as escolhas logo abaixo, sem o subtítulo
    const cur = como || "nenhum";
    const agrupa = ags.length > 1;
    const list = this._shelfList();
    const pick = (k) => {
      this._haptic("light");
      local.set(AGRUPAR_KEY, k);
      this.requestUpdate();
    };
    const linha = (id, chave, ic, titulo, val, corpo) => {
      const shut = altoFechado(local.get(chave));
      return html`<div class="agrupar ${shut ? "fechado" : ""}">
        <button type="button" class="agrupar-l" id=${id} tabindex="-1" aria-expanded=${shut ? "false" : "true"} @click=${() => (local.set(chave, !shut), this.requestUpdate())}>${icon(ic, "lbl-ic")}<span>${titulo}</span>${shut ? html`<span class="agrupar-val">· ${val}</span>` : nothing}${icon("chevron-down", "seta")}</button>
        ${shut ? nothing : corpo(id)}
      </div>`;
    };
    const verOps = [[false, "Capas", "layout-grid"], [true, "Lista", "list"]];
    return html`${agrupa
        ? linha("blocos-agrupar", AGRUPAR_FECHADO_KEY, "layers", "Agrupar por", (ags.find(([k]) => k === cur) || ags[0])[1], (id) => html`<div class="seg agrupar-seg" role="radiogroup" aria-labelledby=${id} style="--n:${ags.length}">
            ${ags.map(([k, n, ic]) => html`<button type="button" class=${cur === k ? "on" : ""} role="radio" aria-checked=${cur === k ? "true" : "false"} @click=${() => pick(k)}>${icon(ic)}<span>${n}</span></button>`)}
          </div>`)
        : nothing}
      ${linha("blocos-ver", VER_FECHADO_KEY, "layout-grid", "Ver como", list ? "Lista" : "Capas", (id) => html`<div class="seg agrupar-seg ver-seg" role="radiogroup" aria-labelledby=${id} style="--n:2">
          ${verOps.map(([v, n, ic]) => html`<button type="button" class=${list === v ? "on" : ""} role="radio" aria-checked=${list === v ? "true" : "false"} @click=${() => this._setShelfView(v)}>${icon(ic)}<span>${n}</span></button>`)}
        </div>`)}`;
  }

  /** The groups of Blocos for Agrupar por: [{k, nome, ic, cor?, blocks}], in order, only the ones with blocks. */
  _shelfGroups(blocks, como) {
    // 1.103.0 (o dono: "Abrir e fechar tudo deve sempre aparecer, mesmo quando marcado nenhum, padrão, todos os apps"): com o
    // Nenhum, os blocos num cartão só (Blocos, com quantos), que fecha como os outros grupos
    if (!como) return blocks.length ? [{ k: "", nome: "Blocos", ic: "notebook", blocks }] : [];
    const m = new Map();
    const put = (k, b) => (m.has(k) ? m.get(k) : m.set(k, []).get(k)).push(b);
    let ordem;
    if (como === "cat") {
      for (const b of blocks) put(this._cat(b.category) ? b.category : "", b);
      ordem = [...this._cats().map((c) => ({ k: c.id, nome: c.name, ic: "tag", cor: c.color })), { k: "", nome: "Sem categoria", ic: "tag" }];
    } else if (como === "quem") {
      const names = this._whoNames();
      for (const b of blocks) put(b.owner ? names.find((n) => sameName(n, b.owner)) || ownerName(b.owner) : "", b);
      ordem = [...names.map((n) => ({ k: n, nome: n, ic: "user-round", cor: corDaPessoa(this._pessoas || [], n) })), { k: "", nome: "De todos", ic: "users" }];
    } else if (como === "comodo") {
      // 1.86.0: o primeiro cômodo do bloco (sem cômodo, o dos equipamentos dele), como no Buscar do ResolvIA
      const rooms = this._invRooms();
      for (const b of blocks) put(this._roomsOfBlock(b).find((id) => rooms.some((c) => c.id === id)) || "", b);
      ordem = [...rooms.map((c) => ({ k: c.id, nome: c.nome, ic: "door-open", cor: c.cor })), { k: "", nome: "Sem cômodo", ic: "door-open" }];
    } else if (como === "equip") {
      const items = this._invItems();
      for (const b of blocks) put((b.equips || []).find((id) => items.some((i) => i.id === id)) || "", b);
      ordem = [...items.map((i) => ({ k: i.id, nome: i.nome, ic: "package" })), { k: "", nome: "Sem equipamento", ic: "package" }];
    } else {
      const periods = periodTimes(this._data);
      for (const b of blocks) {
        const ids = new Set(b.periods || []);
        for (const t of [...(b.times || []), ...this._pagesOf(b.id).flatMap((p) => p.times || [])]) {
          const min = toMin(t);
          if (min != null) ids.add(periodAt(min, periods));
        }
        const ok = PERIODS.filter((p) => ids.has(p.id));
        if (!ok.length) put("", b);
        for (const p of ok) put(p.id, b);
      }
      ordem = [...PERIODS.map((p) => ({ k: p.id, nome: p.label, ic: p.icon })), { k: "", nome: "Sem horário", ic: "notebook" }];
    }
    return ordem.filter((g) => m.has(g.k)).map((g) => ({ ...g, blocks: m.get(g.k) }));
  }

  /** Blocos grouped: each group with the icon, the name and how many, folding by its title. */
  /** 1.70.1 (o dono: "no memoria em telas grandes também quebrar em 2 colunas"; no ResolvIA: "o que é duas colunas é os
   *  itens dentro de cada lista"): cada grupo na largura toda e, em Lista, no computador (a partir de 1000 px, fora da Tela
   *  cheia), os blocos dele em duas colunas (o CSS de .shelf-grp > .panel.shelf-list). 1.119.0: em Capas, no computador, os
   *  grupos de até três capas (data-capas) ficam lado a lado (o .shelf-grps). */
  _renderShelfGroups(blocks, como) {
    const shut = new Set(local.get(GRUPOS_KEY, []) || []);
    const list = this._shelfList();
    const grupos = this._shelfGroups(blocks, como).map((g) => {
      const id = `${como}:${g.k || "-"}`;
      const off = shut.has(id);
      const n = g.blocks.length;
      const cv = g.cor ? colorVars(colorById(g.cor) || colorById("grafite"), this._dark) : "";
      return html`<section class="shelf-grp ${off ? "shut" : ""}" data-grupo=${id} data-capas=${!list && n <= 3 ? n : nothing}>
          <button type="button" class="grp-h" style=${cv} tabindex="-1" aria-expanded=${off ? "false" : "true"} @click=${(e) => this._dobraGrupo(GRUPOS_KEY, id, e.currentTarget)}>
            <span class="tile">${icon(g.ic)}</span><span class="grp-t"><b>${g.nome}</b><span class="grp-n">${plural(n, "bloco", "blocos")}</span></span>${icon("chevron-down", "seta")}
          </button>
          ${off ? nothing : list ? this._renderShelfList(g.blocks, como, g.nome) : this._renderCovers(g.blocks)}
        </section>`;
    }); // 1.61.1 (o dono: "eliminar o botão de novo bloco ali, já tem o botão padrão lá embaixo"): o + da barra cria
    return list ? html`${grupos}` : html`<div class="shelf-grps">${grupos}</div>`;
  }

  /** A lista que os filtros deixaram sem nenhum bloco: a frase e o botão que muda as escolhas guardadas no aparelho (chaves)
   *  ou, nos Gráficos, as da tela (a função). */
  _semBlocos(frase, rotulo, ic, chaves) {
    return html`<div class="busca-nada" role="status"><p>${frase}</p><button type="button" class="btn outline" @click=${() => {
      if (typeof chaves === "function") return chaves();
      this._haptic("light");
      for (const [k, v] of Object.entries(chaves)) local.set(k, v);
      this.requestUpdate();
    }}>${icon(ic)}${rotulo}</button></div>`;
  }

  /**
   * 1.73.3 (o dono, com o print de um caderno em Blocos: "ao lado inferior direito colocar botão para abrir a edição do
   * bloco, pensar também no modo lista para mostrar isso"): o lápis que abre o Ajustes do bloco (a janela de sempre) sem
   * abrir o bloco; no caderno, embaixo à direita, na altura dos horários; na lista, no fim da linha, antes da seta. Fica
   * no Tab (é um botão de ação); no Selecionar e na Tela cheia, não há.
   */
  _lapis(b, onde) {
    return html`<button type="button" class="lapis ${onde}" aria-label="Editar bloco" title="Editar bloco" @click=${(e) => {
      e.stopPropagation();
      this._haptic("light");
      this._openBlockSheet(b);
    }}>${icon("pencil")}</button>`;
  }

  /** The covers of some blocks. */
  _renderCovers(blocks) {
    return html`<div class="shelf" data-resultados>
      ${repeat(
        blocks,
        (b) => b.id,
        (b) => {
          const n = this._pagesOf(b.id).length;
          // 1.81.0 (o dono, com o print das capas: "Essa de ícone de sem horário e 4 trechos pode tirar, coloca no lugar quantas
          // folhas"): embaixo, quantas folhas o bloco tem; na etiqueta, o nome e de quem é (o quando abre fica no Ajustes)
          return html`<div class="capa" data-resultado style=${this._cv(b)}>
            <button class="cover" @click=${() => this._openPage(b.id)} aria-label="Abrir ${b.name}">
              <div class="sticker"><b>${b.name}</b>${this._deQuem(b) ? html`<small><span class="owner">${clip(this._deQuem(b), 19)}</span></small>` : nothing}</div>
              <div class="when"><span>${icon("notebook-text")}${plural(n, "folha", "folhas")}</span></div>
            </button>
            ${this._lapis(b, "na-capa")}
          </div>`;
        },
      )}
    </div>`;
  }

  /** Blocos em lista: uma linha por bloco (o ícone na cor dele, o nome, as folhas, de quem é, os equipamentos e quando abre),
   *  sem o que o nome do grupo já diz (como e grupo; 1.121.0). Selecionando, a linha marca (_renderSelRow). */
  _renderShelfList(blocks, como = "", grupo = "") {
    if (this._sel) return html`<div class="panel shelf-list" data-resultados>${repeat(blocks, (b) => b.id, (b) => this._renderSelRow(b, como))}</div>`;
    return html`<div class="panel shelf-list" data-resultados>
      ${repeat(
        blocks,
        (b) => b.id,
        (b) => {
          const quando = this._whenParts(b).map((p) => p.label);
          const hint = [
            plural(this._pagesOf(b.id).length, "folha", "folhas"),
            como !== "quem" || b.so ? this._deQuem(b) : "",
            this._equipNames(b).filter((n) => como !== "equip" || n !== grupo).join(", "),
            ...(quando.length ? quando : ["Sem horário"]).filter((q) => como !== "hora" || q !== grupo),
          ].filter(Boolean).map((t) => t.replace(" ", "\u00a0")).join("\u00a0· "); // a linha não quebra entre o número e o nome dele
          return html`<div class="bl-linha" data-resultado style=${this._cv(b)}>
            <button class="row block-row" @click=${() => this._openPage(b.id)} @contextmenu=${(e) => this._selSegura(e, b)} aria-label="Abrir ${b.name}">
              <span class="tile">${icon("notebook")}</span>
              <span class="grow"><span class="label">${b.name}</span><span class="hint">${hint}</span></span>
              <span class="lapis-lugar"></span>${icon("chevron-right", "chev")}
            </button>
            ${this._lapis(b, "na-linha")}
          </div>`;
        },
      )}
    </div>`;
  }

  /** Blocos › Arquivados: um grupo como os outros (1.121.0), no fim e fechado de início; a linha abre o bloco. */
  _renderArchived(list) {
    const open = this._archOpen;
    const sel = this._shelfList() && this._sel;
    return html`<section class="shelf-grp arquivados ${open ? "" : "shut"}" data-grupo="arquivados">
      <button type="button" class="grp-h" tabindex="-1" aria-expanded=${open ? "true" : "false"} @click=${(e) => {
        this._archOpen = !this._archOpen;
        window.semPular.segurar(e.currentTarget);
        this.requestUpdate();
      }}><span class="tile">${icon("archive")}</span><span class="grp-t"><b>Arquivados</b><span class="grp-n">${plural(list.length, "bloco", "blocos")}</span></span>${icon("chevron-down", "seta")}</button>
      ${open
        ? html`<div class="panel shelf-list" data-resultados>${repeat(
            list,
            (b) => b.id,
            (b) => sel ? this._renderSelRow(b) : html`<button class="row block-row arch-row" data-resultado style=${this._cv(b)} @click=${() => this._openPage(b.id)} @contextmenu=${(e) => this._selSegura(e, b)} aria-label="Abrir ${b.name} (arquivado)">
              <span class="tile">${icon("notebook")}</span>
              <span class="grow"><span class="label">${b.name}</span><span class="hint">${[plural(this._pagesOf(b.id).length, "folha", "folhas"), this._deQuem(b), `arquivado ${this._day(b.archived)}`].filter(Boolean).join(" · ")}</span></span>
              ${icon("chevron-right", "chev")}
            </button>`,
          )}</div>`
        : nothing}
    </section>`;
  }

  // ---------- Blocos › Lista › Selecionar (1.15.0; até a 1.120.0, em Folhas): marca vários blocos e muda a categoria e o De
  // quem é de uma vez, como no ResolvIA

  /** 1.41.0: só com algo para mudar: as categorias em uso (ligadas e com alguma criada) ou o Controle por pessoa. */
  _podeSel() {
    return (this._catsOn() && this._cats().length > 0) || this._ownersOn();
  }

  /** A linha da contagem, com o Selecionar; selecionando, o X, quantos e o Todos. */
  _renderSelHead(marcaveis, quantos) {
    const sel = this._sel;
    if (!sel) {
      return html`<div class="sel-head busca">
        <span class="sel-n">${plural(quantos, "bloco", "blocos")}</span>
        ${this._podeSel() ? html`<button class="text-btn" data-sel-start @click=${() => this._selStart()}>${icon("list-checks")}Selecionar</button>` : nothing}
      </div>`;
    }
    const n = marcaveis.filter((b) => sel.has(b.id)).length;
    const all = n > 0 && n === marcaveis.length;
    return html`<div class="sel-head on">
      <button class="icon-btn" @click=${() => this._selEnd()} aria-label="Cancelar seleção">${icon("x")}</button>
      <span class="sel-n">${n ? plural(n, "selecionado", "selecionados") : "Selecionar"}</span>
      <button class="text-btn" data-sel-all @click=${() => this._selAll(marcaveis, all)}>${icon(all ? "x" : "square-check")}${all ? "Nenhum" : "Todos"}</button>
    </div>`;
  }

  /** A linha de um bloco no Selecionar. 1.73.2 (o dono, com o print do Selecionar: "modo selecionar não está mostrando a opção de
   *  checkbox de seleção"): a marca à vista em cada linha, vazia ou na cor do app; 1.77.0 (o dono: "o check de seleção de cada
   *  linha fique em um lugar só na esquerda"): na ponta esquerda. Embaixo do nome, o que o Alterar muda. */
  _renderSelRow(b, como = "") {
    const on = this._sel.has(b.id);
    const hint = [como === "cat" ? "" : this._catNome(b), plural(this._pagesOf(b.id).length, "folha", "folhas"), como !== "quem" || b.so ? this._deQuem(b) : "", b.archived ? "arquivado" : ""].filter(Boolean).join(" · ");
    return html`<button class="row block-row selr ${on ? "on" : ""}" data-resultado style=${this._cv(b)} role="checkbox" aria-checked=${on ? "true" : "false"} @click=${() => this._selToggle(b.id)}>
      <span class="sel-mark ${on ? "on" : ""}" aria-hidden="true">${icon("check")}</span>
      <span class="tile">${icon("notebook")}</span>
      <span class="grow"><span class="label">${b.name}</span><span class="hint">${hint}</span></span>
    </button>`;
  }

  /** Segurar o dedo num bloco da Lista começa o Selecionar com ele marcado, como no ResolvIA. */
  _selSegura(e, b) {
    if (!this._shelfList() || !this._podeSel()) return;
    e.preventDefault();
    this._selStart(b.id);
  }

  /** "em 08/11" ("em 08/11/2025" in another year). */
  _day(ms) {
    const d = new Date(ms);
    const p = (n) => String(n).padStart(2, "0");
    return `em ${p(d.getDate())}/${p(d.getMonth() + 1)}${d.getFullYear() !== new Date(this._now).getFullYear() ? `/${d.getFullYear()}` : ""}`;
  }

  /** O alto da tela de um bloco (1.57.2, o PADROES.md, «O alto das telas»): a linha do MemorIA, como nas outras telas, e o Voltar,
   *  o ícone na cor dele (1.81.0, o dono: "Olha o ícone do alimentação dessa, fica sumindo em alguns lugares") e o nome; no
   *  computador, o nome na linha dos botões, como o título das outras (1.121.0). Em cima do nome, só o que a tela não diz em
   *  outro lugar (1.42.0): a categoria e de quem é. Sem os ajustes (1.70.0, o dono: "no memoria tira esse botão, lá na aba de
   *  blocos já tem essa alteração"), sem a linha do Abre sozinho (1.74.2: "essa linha pode morrer") e sem a Tela cheia ("só deve
   *  aparecer na aba agora"). */
  _renderBlockHead(nome, over = "", cor = nothing) {
    return html`<div class="detail-head">
      <div class="head-row dh-brand"><p class="eyebrow">${this._marca("brand")}${this._userName() ? html`<span class="sep"> · </span>Olá, ${this._userName()}` : ""}</p><div class="top-acts">${this._renderChatBtn()}${this._renderMicBtn()}${this._renderAddTop()}</div></div>
      <div class="dh-row dh-title-row">
        <button class="icon-btn" @click=${() => this._back()} aria-label="Voltar">${icon("chevron-left")}</button>
        <span class="tile dh-ic" style=${cor} aria-hidden="true">${icon("notebook")}</span>
        <div class="dh-text">
          ${over ? html`<div class="overline">${over}</div>` : nothing}
          <h1 class="display fit-title">${nome}</h1>
        </div>
      </div>
    </div>`;
  }

  _renderBlock(id) {
    const b = this._block(id);
    if (!b) {
      return html`<section class="page">
        ${this._renderBlockHead("Blocos", "", colorVars(this._accent(), this._dark))}
        <div class="panel"><div class="empty"><div class="em-icon">${icon("circle-alert")}</div><h3>Bloco não encontrado</h3><p>O bloco pode ter sido apagado em outro aparelho.</p></div></div>
        <div class="sheet-actions"><button class="btn outline" @click=${() => this._go("/blocos", true)}>${icon("library")}Ver blocos</button></div>
      </section>`;
    }
    return html`
      <section class="page">
        ${this._renderBlockHead(b.name, [this._catNome(b), this._deQuem(b)].filter(Boolean).join(" · "), this._cv(b))}
        ${b.archived
          ? html`<div class="hint-card arch-card"><button type="button" class="arch-txt" title="Ajustes do bloco" @click=${() => this._openBlockSheet(b)}>${icon("archive")}<span>Arquivado ${this._day(b.archived)}. Não abre sozinho.</span></button><button class="text-btn" @click=${() => this._setArchived(b, false)}>${icon("archive-restore")}Desarquivar</button></div>`
          : nothing}
        ${this._renderCardapioDoBloco(b)}
        ${this._renderPad({ tall: true })}
      </section>
    `;
  }

  // ---------- Tela cheia (1.30.0)

  /**
   * The open notebook, two pages (1.29.0): a wide screen; next to the sidebar of the computer (1.35.0), from 1200 px,
   * so each page keeps its width (in Tela cheia the sidebar goes away: from 1100, as before).
   */
  _spread() {
    return !this._roll() && this._wide && (this._spreadWide || this._fullOn());
  }

  /**
   * 1.43.0 (Opções › Modo de ver): Rolar instead of Caderno. The sheets are plain pages one under the other and the screen
   * scrolls, like a PDF: no rings, no turning, no scroll inside the sheet. Tela cheia stays a notebook (the TV of the house).
   */
  _roll() {
    return this._app("view", "caderno") === "rolar" && !this._fullOn();
  }

  /** Tela cheia is on and there is a notebook on screen (a wide screen: the block, or the Agora with one). */
  _fullOn() {
    if (!this._full || !this._wide || !this._fullAllowed()) return false;
    const v = this._view();
    // 1.31.1: the Agora also with nothing now (only the next times): the top and the bar hide as well
    return v.name === "block" || v.name === "now";
  }

  /** Tela cheia on or off: the Agora shows what is on for everyone (or again for this person). */
  _fullAgora() {
    if (this._view().name !== "now" || !this._data) return;
    this._peek = null;
    this._choice = null;
    this._setPad(this._nowPad());
  }

  /** The button of the top of the notebook (wide screens). */
  /** 1.67.0: Opções › Modo de ver › Tela cheia (app.full_off: off; a house that already used it, without the key, keeps it). */
  _fullAllowed() {
    return this._app("full_off", false) !== true;
  }

  _renderFullBtn() {
    if (!this._wide || !this._fullAllowed()) return nothing;
    // on already: the same button leaves it (in Tela cheia the top hides; Sair da tela cheia is in the bar, and Esc)
    const label = this._full ? "Sair da tela cheia" : "Tela cheia";
    // 1.70.0 (o dono: "no modo tela grande pode colocar o label ali de tela cheia"): o mesmo botão do Conversar e do Falar
    // (.mic-top), com o nome ao lado do ícone no computador (.top-lbl)
    return html`<button class="mic-top full-btn ${this._full ? "on" : ""}" @click=${() => this._setFull(!this._full)} aria-label=${label} title=${label}>${icon(this._full ? "minimize" : "maximize")}<span class="top-lbl">${label}</span></button>`;
  }

  /**
   * Tela cheia: only the notebook (the top row and the line of when it opens go away; the bar at the bottom shows when
   * the mouse goes down to it) and, when the browser lets, the whole screen (without the sidebar of the Home Assistant).
   */
  _setFull(on) {
    this._haptic("light");
    if (on) {
      const ta = [...this.renderRoot.querySelectorAll(".pad textarea.ink")].find((t) => t === this.renderRoot.activeElement);
      if (ta) ta.blur();
    }
    this._full = on;
    this._fullAgora();
    let el = document.documentElement;
    try {
      // inside the Home Assistant, the frame of the app (the same origin): the whole screen is the app
      if (window.frameElement) el = window.frameElement;
    } catch {
      // another origin around: only this page
    }
    const doc = el.ownerDocument;
    if (this._fsDoc !== doc) {
      if (this._fsDoc) this._fsDoc.removeEventListener("fullscreenchange", this._onFsChange);
      this._fsDoc = doc;
      doc.addEventListener("fullscreenchange", this._onFsChange);
    }
    try {
      if (on && !doc.fullscreenElement && el.requestFullscreen) el.requestFullscreen().catch(() => {});
      if (!on && doc.fullscreenElement && doc.exitFullscreen) doc.exitFullscreen().catch(() => {});
    } catch {
      // the browser doesn't let: only the app without its top
    }
  }

  /** 1.52.0 (PADROES.md, "O alto das listas"): the Filtros row, that folds what is under it (the device remembers); folded,
   *  what is on goes beside the name. Blocos and Buscar. */
  _renderFiltros(id, key, val, body) {
    const shut = altoFechado(local.get(key));
    return html`<button type="button" class="filters-label" id=${id} tabindex="-1" aria-expanded=${shut ? "false" : "true"} @click=${() => {
        this._haptic("light");
        local.set(key, !shut);
        this.requestUpdate();
      }}>${icon("sliders-horizontal", "lbl-ic")}<span>Filtros</span>${shut && val ? html`<span class="filters-val">· ${val}</span>` : nothing}</button>
      ${shut ? nothing : html`<div class="filtros" role="group" aria-labelledby=${id}>${body}</div>`}`;
  }

  /** What the filters De quem and the category have now, for the folded Filtros ("Ana, Trabalho"). */
  _filtrosVal(who, fcat) {
    const out = [];
    if (this._whoOn()) out.push(who === "*" ? "Todos" : who);
    if (this._catsOn() && fcat) out.push(fcat === "sem" ? "Sem categoria" : (this._cat(fcat) || {}).name || "");
    return out.filter(Boolean).join(", ");
  }

  _renderSelBar(blocks) {
    const n = blocks.filter((b) => this._sel.has(b.id)).length;
    return html`<div class="sel-bar"><button class="btn primary" data-sel-change ?disabled=${!n} @click=${() => this._openBulk(blocks)}>${icon("pencil")}${n ? `Alterar ${plural(n, "bloco", "blocos")}` : "Alterar"}</button></div>`;
  }

  _selStart(first = null) {
    this._haptic("light");
    if (this._sel) return; // already selecting: a tap marks
    this._sel = new Set(first ? [first] : []);
    try {
      history.pushState({ ...(history.state || {}), rvSel: true }, "");
    } catch (e) {
      /* ignore */
    }
  }

  _selEnd() {
    if (history.state && history.state.rvSel) history.back(); // the popstate leaves it
    else this._sel = null;
  }

  _selToggle(id) {
    this._haptic("light");
    const s = new Set(this._sel);
    if (s.has(id)) s.delete(id);
    else s.add(id);
    this._sel = s;
  }

  _selAll(blocks, all) {
    this._haptic("light");
    this._sel = new Set(all ? [] : blocks.map((b) => b.id));
  }

  /** Alterar N blocos: Categoria and De quem é, each starting on Manter (nothing changes until something is chosen). */
  _openBulk(blocks) {
    const ids = blocks.filter((b) => this._sel.has(b.id)).map((b) => b.id);
    if (!ids.length) return;
    this._openSheet("bulk", { ids, category: null, owner: null });
  }

  _renderBulkSheet() {
    const f = this._form;
    const n = plural(f.ids.length, "bloco", "blocos");
    const cats = this._cats().filter((c) => !c.inactive); // 1.119.0: só as ativas, como no Ajustes do bloco
    const people = this._ownersOn() ? this._whoNames() : [];
    const pick = (key, value, label, ic = null, style = null) => {
      const on = f[key] === value;
      return html`<button class="pick ${style ? "list" : ""} ${on ? "on" : ""}" role="radio" aria-checked=${on ? "true" : "false"} style=${style || nothing} @click=${() => this._setForm({ [key]: value })}>${ic ? icon(ic) : style ? html`<span class="dot"></span>` : nothing}<span>${label}</span></button>`;
    };
    const changed = f.category !== null || f.owner !== null;
    return html`
      ${this._sheetHead(`Alterar ${n}`)}
      ${this._catsOn() && this._cats().length
        ? html`<div class="field">
            <span class="flabel" id="bk-cat">${icon("tag", "lbl-ic")}Categoria</span>
            <div class="chip-row grid bulk-pick" role="radiogroup" aria-labelledby="bk-cat">
              ${pick("category", null, "Manter", "lock")}${cats.map((c) => pick("category", c.id, c.name, null, this._cv(c)))}${pick("category", "", "Sem categoria", "x")}
            </div>
          </div>`
        : nothing}
      ${this._ownersOn()
        ? html`<div class="field">
            <span class="flabel" id="bk-owner">${icon("user-round", "lbl-ic")}De quem é</span>
            <div class="chip-row grid bulk-pick" role="radiogroup" aria-labelledby="bk-owner">
              ${pick("owner", null, "Manter", "lock")}${pick("owner", "", "Todos", "users")}${people.map((p) => pick("owner", p, p, this._pessoaCor(p) ? null : "user-round", this._pessoaCor(p) || null))}
            </div>
          </div>`
        : nothing}
      <div class="sheet-actions">
        <button class="btn primary" data-bulk-ok ?disabled=${!changed} @click=${() => this._applyBulk()}>${icon("check")}Aplicar</button>
      </div>
    `;
  }

  async _applyBulk() {
    const f = this._form;
    const todo = [];
    for (const id of f.ids) {
      const b = this._block(id);
      if (!b) continue;
      const c = {};
      if (f.category !== null && (b.category || "") !== f.category) c.category = f.category;
      if (f.owner !== null && !b.so && !sameName(b.owner || "", f.owner) && (b.owner || f.owner)) c.owner = f.owner;
      if (Object.keys(c).length) todo.push({ id, change: c, before: { category: b.category || "", owner: b.owner || "" } });
    }
    await this._closeSheet();
    if (!todo.length) return this._showToast("Nada mudou.");
    const run = async (list) => {
      for (const t of list) this._putBlock(await this.api.saveBlock({ id: t.id, ...t.change }));
    };
    try {
      await run(todo);
    } catch (err) {
      return this._showToast(`Não consegui alterar: ${err.message}`);
    }
    this._selEnd();
    this._showToast(plural(todo.length, "bloco alterado", "blocos alterados"), {
      label: "Desfazer",
      run: () => run(todo.map((t) => ({ id: t.id, change: Object.fromEntries(Object.keys(t.change).map((k) => [k, t.before[k]])) }))).catch((err) => this._showToast(`Não consegui desfazer: ${err.message}`)),
    });
  }

  // ---------- Mais

  /** The tabs of Mais › Configurações, like the other apps: [key, label, icon, how the menu says it]. */
  _configTabs() {
    return [
      ["integracoes", "Integrações", "blocks", "integrações"],
      ["dados", "Dados", "archive", "dados e backup"],
      ["aparencia", "Aparência", "palette", "aparência"],
      ["opcoes", "Opções", "toggle-right", "opções"],
    ];
  }

  /** The tab of Configurações on screen (the first one when the address asks for one that is not there). */
  _configTab() {
    const tabs = this._configTabs();
    const want = this._view().tab;
    return tabs.some((t) => t[0] === want) ? want : tabs[0][0];
  }

  /** The address of a tab of Configurações (Integrações, the first one, is /config). */
  _configPath(tab) {
    return tab === "integracoes" ? "/config" : `/config/${tab}`;
  }

  /** The sidebar is on screen: the computer (1000 px or more), out of Tela cheia (the same as the CSS of .side). */
  _sideOn() {
    return !!this._sideWide && !this._fullOn();
  }

  /** The rows of the menu Mais, in order: Categorias, Relatório, Configurações and, last, Sobre. 1.66.0 (o dono: "se as
   *  opções aparecem na barra lateral na tela, não faz sentido aparecer no mais"): with the sidebar on screen, without the
   *  ones that are a line of it (NA_LATERAL: the Relatório); on the phone, all of them. */
  _moreRows() {
    const words = this._configTabs().map((t) => t[3]);
    const cfg = `${words.slice(0, -1).join(", ")} e ${words[words.length - 1]}.`;
    const side = this._sideOn();
    return [
      // without Usar categorias, no Categorias
      // 1.83.1 (o dono: "Categorias não está explicando o que é, igual os outros"): a linha diz o que é a tela, não os nomes
      ...(this._catsOn() ? [["/categorias", "tag", "Categorias", "Para agrupar os blocos, cada uma com a sua cor."]] : []),
      // 1.104.0: os gráficos que trazem o bom ou o ruim
      ["/graficos", "chart-column", "Gráficos", "Blocos parados, hábito de escrita e listas por marcar."],
      ["/relatorio", "clipboard-list", "Relatório", "Os blocos e as folhas, para imprimir ou salvar em PDF."],
      ["/config", "settings-2", "Configurações", cfg[0].toUpperCase() + cfg.slice(1)],
      ["/sobre", "info", "Sobre", "CorrerIA Code, os apps e o GitHub."],
    ].filter(([path]) => !(side && NA_LATERAL.includes(path)));
  }

  /** Section heading of a screen of Mais: the icon in a soft square, a big title and, optionally, a line about it. */
  /** Memória da IA: the command of the server (get, add, del) -> {lista, max}. */
  _memoriaIaCall(acao, payload = {}) {
    return this.api.memoriaIa(acao, payload);
  }

  _secHead(ic, title, lead = null) {
    return html`<div class="mais-head"><span class="mais-ic" aria-hidden="true">${icon(ic)}</span><h2>${title}</h2></div>${lead ? html`<p class="panel-lead">${lead}</p>` : nothing}`;
  }

  _renderFoot() {
    // 1.62.2 (o dono: "Coloca a versão e objetivo e não coisas técnicas"): o nome, a versão e o que o app é (a linha do Sobre), só embaixo do Mais
    return html`<p class="foot"><b>Memor<span class="ia">IA</span></b><br />v${this._version} · Cadernos de anotação que abrem na hora certa.</p>`;
  }

  // ---------- Mais: a menu; each row opens its own screen (Configurações, then Sobre)

  _renderMore() {
    return html`
      <section class="page">
        ${this._renderHead("Mais", null)}
        <div class="panel more-menu" role="navigation" aria-label="Mais">
          <ul>
            ${this._moreRows().map(
              ([path, ic, title, text]) => html`<li>
                <button class="more-row" @click=${() => this._openFromMenu(path)}>
                  <span class="mais-ic" aria-hidden="true">${icon(ic)}</span>
                  <span class="mb"><b>${title}</b><span>${text}</span></span>
                  ${icon("chevron-right", "chev")}
                </button>
              </li>`,
            )}
          </ul>
        </div>
        ${this._renderFoot()}
      </section>
    `;
  }

  /**
   * Mais › Configurações, in tabs at the top like the other apps: /config (Integrações), /config/dados,
   * /config/aparencia, /config/opcoes. Switching tabs replaces the history entry, so Back goes to the menu.
   */
  _renderConfig() {
    const tabs = this._configTabs();
    const tab = this._configTab();
    const go = (k) => {
      if (k === tab) return;
      this._haptic("light");
      this._go(this._configPath(k), true, history.state && history.state.rvUp ? { rvUp: true } : null);
    };
    let body;
    // 1.58.0 (o dono: "busca rápida de uma config, vale para todos os apps"; "direto num campo em cima"): com algo escrito
    // no campo, os cartões de todas as abas, um embaixo do outro, sem as abas (o _buscaConfig esconde os que não casam)
    const busca = this._buscando("config");
    // the order of the family: the other apps (1.86.0: o InventarIA) › CorrerIA › IA › Falar › Uso da IA › Sensores
    if (busca || this._cfgTodas)
      body = html`${this._renderInventarioPanel()} ${this._renderCorreriaPanel()} ${this._renderAiPanel()} ${this._aiOn() && this.api.memoriaIa ? this._renderMemoriaIa() : nothing} ${this._aiOn() && this.api.voiceStatus ? this._renderVoicePanel() : nothing}
        ${this._aiOn() ? this._renderUsage() : nothing} ${this._renderSensorPanel()} ${this._renderDataPanel()} ${this._renderAppearanceTab()} ${this._renderOptionsTab()}`;
    else if (tab === "integracoes")
      body = html`${this._renderInventarioPanel()} ${this._renderCorreriaPanel()} ${this._renderAiPanel()} ${this._aiOn() && this.api.memoriaIa ? this._renderMemoriaIa() : nothing} ${this._aiOn() && this.api.voiceStatus ? this._renderVoicePanel() : nothing}
        ${this._aiOn() ? this._renderUsage() : nothing} ${this._renderSensorPanel()}`;
    else if (tab === "dados") body = this._renderDataPanel();
    else if (tab === "aparencia") body = this._renderAppearanceTab();
    else body = this._renderOptionsTab();
    return html`
      <section class="page config-page">
        ${this._renderHead("Configurações", null, true)}
        ${this._buscaCampo("config", "Procurar", false, html`<button type="button" class="dobrar-tudo" data-cabecas=".panel > .mais-head" data-escopo=".page" data-todas hidden></button>`)}${this._buscaNada("config", "config-nada")}
        ${busca
          ? html`<div class="config-tudo cfg-pares">${body}</div>`
          : html`<div class="tabs-wrap"><div class="seg compact more-tabs" role="tablist" aria-label="Seções de Configurações" @scroll=${() => this._markTabs()}>
          ${tabs.map(([k, label, ic]) => html`<button class=${tab === k ? "on" : ""} role="tab" aria-selected=${tab === k ? "true" : "false"} @click=${() => go(k)}>${icon(ic)}<span>${label}</span></button>`)}
        </div><span class="tabs-fim esq" aria-hidden="true">${icon("chevron-left")}</span><span class="tabs-fim dir" aria-hidden="true">${icon("chevron-right")}</span></div>
        <div class="cfg-pares" role="tabpanel" aria-label=${tabs.find((t) => t[0] === tab)[1]}>${body}</div>`}
      </section>
    `;
  }

  /** 1.58.0: a busca nas Configurações esconde os cartões que não casam (e diz quando nenhum casou). */
  _buscaConfig() {
    const raiz = this.renderRoot && this.renderRoot.querySelector(".config-page .config-tudo");
    const nada = this.renderRoot && this.renderRoot.querySelector("#config-nada");
    // sem nada escrito não há a caixa dos resultados: a frase do que não achou sai junto
    const algum = !raiz || this._buscaCartoes(raiz, "config");
    if (nada) nada.hidden = algum || !this._buscando("config");
  }

  _switch(on, label, ev) {
    return html`<label class="switch"><input type="checkbox" switch role="switch" .checked=${on} @change=${ev} aria-label=${label} /><span class="track"></span></label>`;
  }

  /** Mais › Configurações › Aparência: theme, color of the app and the handwriting. */
  _renderAppearanceTab() {
    const daily = this._accentDaily();
    const accent = daily ? this._accent().id : this._app("accent", "lilas");
    return html`
      <div class="panel">
        ${this._secHead("contrast", "Tema", "Cada aparelho guarda a sua escolha.")}
        ${themePicker({ theme: this._theme, onTheme: (k) => this._setTheme(k), icon })}
      </div>
      <div class="panel">
        ${this._secHead("palette", "Cor do app", "Vale para todos os aparelhos.")}
        <div class="row switch-row daily-row">
          <div class="grow"><div class="label">${icon("calendar-days", "lbl-ic")}Cor do dia</div><div class="hint">Muda a cor do app todo dia.</div></div>
          ${this._switch(daily, "Cor do dia", (e) => this._saveSettings({ app: { accent_daily: e.target.checked ? null : false } }))}
        </div>
        ${colorPicker({ palette: PALETTE, value: accent, onPick: (id) => this._saveSettings({ app: { accent: id, accent_daily: false } }) })}
      </div>
      <div class="panel">
        ${this._secHead("pen-line", "Letra de mão")}
        <div class="row switch-row">
          <div class="grow"><div class="label">${icon("pen-line", "lbl-ic")}Folhas com letra de mão</div><div class="hint" style="white-space:normal">Como num caderno de verdade.</div></div>
          ${this._switch(this._app("hand", true), "Letra de mão", (e) => this._saveSettings({ app: { hand: e.target.checked } }))}
        </div>
      </div>
    `;
  }

  /** Mais › Configurações › Opções: categories and whose (1.11.0) and when the periods of the day start. */
  _renderOptionsTab() {
    const periods = periodTimes(this._data);
    const cats = this._catsOn();
    const owners = this._ownersOn();
    const view = this._app("view", "caderno");
    const modo = (k, nome, ic) => html`<button role="radio" aria-checked=${view === k ? "true" : "false"} class=${view === k ? "on" : ""}
      @click=${() => this._saveSettings({ app: { view: k === "rolar" ? "rolar" : null } })}>${icon(ic)}${nome}</button>`;
    return html`<div class="panel" id="modo-ver">
      ${this._secHead("book-open", "Modo de ver")}
      <div class="row" style="display:block">
        <div class="label">${icon("book-open", "lbl-ic")}As folhas</div>
        <div class="seg view-seg" role="radiogroup" aria-label="Modo de ver">${modo("caderno", "Caderno", "notebook")}${modo("rolar", "Rolar", "file-text")}</div>
        <div class="hint view-hint">${view === "rolar" ? "As folhas uma embaixo da outra: a tela rola." : "Uma folha de cada vez, como num caderno."}</div>
      </div>
      ${'' /* 1.67.0 (o dono: "o recurso de tela cheia do memoria deve ser ativável na tela de configurações"): numa
         instalação nova começa desligada (o PADROES.md, «De início, o básico»); desligada, sem o botão e sem a Tela cheia */}
      <div class="row switch-row">
        <div class="grow"><div class="label">${icon("maximize", "lbl-ic")}Tela cheia</div><div class="hint" style="white-space:normal">Um botão no alto mostra só a folha, na tela toda, como numa TV.</div></div>
        ${this._switch(this._fullAllowed(), "Tela cheia", (e) => this._saveSettings({ app: { full_off: e.target.checked ? null : true } }))}
      </div>
    </div>
    <div class="panel" id="organizar">
      ${this._secHead("library", "Blocos")}
      <div class="row switch-row">
        <div class="grow"><div class="label">${icon("tag", "lbl-ic")}Usar categorias</div><div class="hint" style="white-space:normal">Separe os blocos por assunto, cada um com a sua cor.</div></div>
        ${this._switch(cats, "Usar categorias", (e) => this._saveSettings({ app: { cats_off: e.target.checked ? null : true } }))}
      </div>
      <div class="row switch-row">
        <div class="grow"><div class="label">${icon("users", "lbl-ic")}Controle por pessoa</div><div class="hint" style="white-space:normal">Cada bloco tem dono, e cada pessoa vê os seus no Agora.</div></div>
        ${this._switch(owners, "Controle por pessoa", (e) => this._saveSettings({ app: { owners_off: e.target.checked ? null : true } }))}
      </div>
    </div>
    <div class="panel" id="periodos">
      ${this._secHead("sun-moon", "Períodos do dia", "Os blocos de um período abrem sozinhos a partir desse horário.")}
      ${PERIODS.map(
        (p) => html`<div class="row">
          <span class="tile" style=${colorVars(this._accent(), this._dark)}>${icon(p.icon)}</span>
          <div class="grow"><div class="label">${p.label}</div><div class="hint">Começa às</div></div>
          ${this._timeSelect(periods[p.id], `Começo da ${p.label}`, (t) => this._saveSettings({ periods: { [p.id]: t } }))}
        </div>`,
      )}
    </div>
    ${this._renderShortcut()}`;
  }

  /**
   * Opções › Atalho no celular: the path of the panel, for a pinned shortcut of the Home Assistant app (Android) that
   * opens the MemorIA straight from the home screen. Only inside Home Assistant (the path comes from the server).
   */
  _renderShortcut() {
    if (!this._atalho) return nothing;
    return html`<div class="panel shortcut" id="atalho">
      ${this._secHead("smartphone", "Atalho no celular", "Um ícone na tela inicial do celular que abre o MemorIA direto.")}
      <ol class="steps">
        <li>No app do Home Assistant: <b>Configurações › Aplicativo complementar › Gerenciar atalhos</b>.</li>
        <li>Em <b>Atalho fixado</b>, escolha o tipo <b>Painel</b> e cole o <b>Caminho</b> abaixo.</li>
      </ol>
      <label class="field">
        <span class="flabel">${icon("smartphone", "lbl-ic")}Caminho</span>
        <span class="copy-row"
          ><input type="text" id="mm-atalho" readonly .value=${this._atalho} @focus=${(e) => e.target.select()} /><button
            type="button"
            class="btn outline"
            @click=${() => this._copyShortcut()}
          >
            ${icon("copy")}Copiar
          </button></span
        >
      </label>
    </div>`;
  }

  /** Copiar of Atalho no celular: over http there is no clipboard, so the text stays selected for a long press. */
  async _copyShortcut() {
    const input = this.renderRoot.querySelector("#mm-atalho");
    try {
      await navigator.clipboard.writeText(input.value);
      this._showToast("Caminho copiado");
    } catch {
      input.focus();
      input.select();
      this._showToast("Toque e segure no texto para copiar");
    }
  }

  /**
   * Mais › Configurações › Integrações › CorrerIA (off unless turned on, with or without Usar IA): the WhatsApp, the
   * Claude and the Gemini read and change the blocks through the app CorrerIA. When on, who used it last and when.
   */
  /** 1.86.0, Mais › Configurações › Integrações › InventarIA (o do ResolvIA): Cômodos do InventarIA e Equipamentos do
   *  InventarIA (1.105.0: os nomes da família, «<Dado> do <App>») e, num quadro recuado embaixo, o que foi lido e o
   *  Verificar de novo. Bens do InventarIA com o InventarIA sem a área Bens: o motivo no lugar da chave. */
  _renderInventarioPanel() {
    const r = this._rooms || {};
    const on = this._roomsOn();
    const eon = this._equipsOn();
    const nr = (r.comodos || []).length;
    const ne = (r.itens || []).length;
    let state = nothing;
    if (on || eon) {
      const busy = !!this._roomsBusy;
      const got = [on && nr ? plural(nr, "cômodo", "cômodos") : "", eon && ne ? plural(ne, "equipamento", "equipamentos") : ""].filter(Boolean).join(" · ");
      const tone = busy ? "off" : got ? (r.erro ? "warn" : "ok") : "bad";
      const title = busy ? "Verificando…" : got || (r.encontrado ? "Nada cadastrado" : "InventarIA não encontrado");
      const detail = busy ? "" : r.erro || (got ? "" : r.encontrado ? "Cadastre os cômodos e os itens no InventarIA." : "Instale ou atualize o InventarIA neste Home Assistant.");
      state = html`<div class="sub-op"><div class="sub-box"><div class="ai-state ${tone}"><span class="dot"></span><div><b>${title}</b>${detail ? html`<span>${detail}</span>` : nothing}</div></div>
        <div class="ai-actions"><button class="btn outline" ?disabled=${busy} @click=${() => this._refreshRooms()}>${icon("rotate-ccw")}Verificar de novo</button></div></div></div>`;
    }
    const sw = (label, ic, value, hint, key) => html`<div class="row switch-row">
      <div class="grow"><div class="label">${icon(ic, "lbl-ic")}${label}</div><div class="hint" style="white-space:normal">${hint}</div></div>
      ${this._switch(value, label, (e) => this._toggleInv(key, e.target.checked))}
    </div>`;
    return html`<div class="panel" id="inventario">
      ${this._secHead("house", "InventarIA", "Para ligar um bloco a um cômodo ou a um equipamento da casa.")}
      ${sw("Cômodos do InventarIA", "door-open", on, "Cada bloco pode ter cômodos, e Blocos agrupa por cômodo.", "rooms_on")}
      ${sw("Equipamentos do InventarIA", "package", eon, "Cada bloco pode ser de um equipamento. O InventarIA mostra as anotações na ficha do equipamento.", "equips_on")}
      ${(on || eon) && (!r.encontrado || r.bens) ? sw("Bens do InventarIA", "car", this._app("bens_on", false) === true, "Um bloco pode ser de um bem, como a casa ou o carro.", "bens_on") : nothing}
      ${(on || eon) && r.encontrado && !r.erro && !r.bens
        ? html`<div class="row" id="inv-bens-motivo">
            <div class="grow"><div class="label">${icon("car", "lbl-ic")}Bens do InventarIA</div><div class="hint" style="white-space:normal">O InventarIA não está compartilhando os bens: ligue em InventarIA › Configurações › Opções › Usar bens.</div></div>
          </div>`
        : nothing}
      ${state}
    </div>`;
  }

  async _toggleInv(key, on) {
    await this._saveSettings({ app: { [key]: on ? true : null } });
    await this._refreshRooms();
  }

  async _refreshRooms() {
    if (!this.api.rooms) return;
    this._roomsBusy = true;
    this.requestUpdate();
    try {
      this._rooms = await this.api.rooms(true);
    } catch (e) {
      /* keep the ones read before */
    }
    this._roomsBusy = false;
    this.requestUpdate();
  }

  _renderCorreriaPanel() {
    const on = this._app("correria", false) === true;
    const last = this._correria && this._correria.ultimo;
    let used = "";
    if (last && last.em) {
      const d = new Date(last.em);
      if (!Number.isNaN(d.getTime())) {
        const today = new Date(this._now);
        const days = Math.round((new Date(today.getFullYear(), today.getMonth(), today.getDate()) - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 86400000);
        const when = days === 0 ? "hoje" : days === 1 ? "ontem" : `em ${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`;
        used = `${last.cliente || "CorrerIA"} usou ${when} às ${hm(d)}`;
      }
    }
    return html`<div class="panel" id="correria">
      ${this._secHead("zap", "CorrerIA")}
      <div class="row switch-row">
        <div class="grow"><div class="label">${icon("zap", "lbl-ic")}Usar com o CorrerIA</div><div class="hint" style="white-space:normal">Veja e mude os seus blocos pela Conversa do CorrerIA, pelo WhatsApp ou por outra IA.</div></div>
        ${this._switch(on, "Usar com o CorrerIA", (e) => this._saveSettings({ app: { correria: e.target.checked ? true : null } }))}
      </div>
      ${on
        ? html`<div class="sub-op"><div class="sub-box"><div class="ai-state ${used ? "ok" : "off"} correria-uso"><span class="dot"></span><div>${used ? html`<b>${used}</b>` : html`<b>Nenhum pedido</b><span>Faça um pedido na Conversa do CorrerIA.</span>`}</div></div></div></div>`
        : nothing}
    </div>`;
  }

  /** Mais › Configurações › Integrações › Sensores no Home Assistant: Criar sensores and, in the box under it, each one (like the ResolvIA). */
  _renderSensorPanel() {
    const on = this._app("sensor", true);
    return html`<div class="panel" id="sensor">
      ${this._secHead("activity", "Sensores no Home Assistant")}
      <div class="row switch-row">
        <div class="grow"><div class="label">${icon("activity", "lbl-ic")}Criar sensores</div><div class="hint" style="white-space:normal">O que o MemorIA acompanha aparece no Home Assistant, para usar em painéis e automações.</div></div>
        ${this._switch(on, "Criar sensores", (e) => this._saveSettings({ app: { sensor: e.target.checked } }))}
      </div>
      ${on
        ? html`<div class="sub-op"><div class="sub-box sensor-list">
            ${[
              ["sensor.memoria_agora", "O bloco e a folha do momento"],
              ["sensor.memoria_proximo", "A hora do próximo bloco ou folha com horário"],
              ["sensor.memoria_dias_sem_escrever", "Os dias sem escrever"],
              ...(this._aiOn() ? [["sensor.memoria_ia_hoje", "Pedidos à IA hoje"]] : []),
            ].map(([id, what]) => html`<div class="sensor-row"><code>${id}</code><span>${what}</span></div>`)}
          </div></div>`
        : nothing}
    </div>`;
  }

  /**
   * Mais › Categorias: the categories of the blocks; tap one to change its name or color, or delete it. 1.100.0 (o dono:
   * "dai você vai criar dois cards Ativos e Inativos na aba categorias e criar o abrir tudo/fechar tudo"): o cartão Ativas
   * e, com alguma inativa, o Inativas embaixo, fechado de início (o data-inicio-fechado); o Abrir tudo e o Fechar tudo dos
   * dois ao lado do Procurar (sem a busca, na linha fina).
   */
  _renderCategories() {
    const cats = this._cats();
    const blocks = this._blocks();
    const ativas = cats.filter((c) => !c.inactive && this._casa("cats", c.name));
    const inativas = cats.filter((c) => c.inactive && this._casa("cats", c.name));
    const buscando = this._buscando("cats");
    const cab = (ic, titulo, n) => html`<div class="mais-head"><span class="mais-ic" aria-hidden="true">${icon(ic)}</span><h2>${titulo}</h2><small class="mh-count">${plural(n, "categoria", "categorias")}</small></div>`;
    const dobrar = html`<button type="button" class="dobrar-tudo" data-cabecas=".cats-panel > .mais-head" data-escopo=".page" data-min="1" hidden></button>`;
    const linha = (c) => {
      const mine = blocks.filter((b) => b.category === c.id);
      const arch = this._data.blocks.filter((b) => b.archived && b.category === c.id).length;
      const hint = [mine.length ? `${plural(mine.length, "bloco", "blocos")}: ${mine.map((b) => b.name).join(", ")}` : arch ? "" : "Nenhum bloco", arch ? plural(arch, "arquivado", "arquivados") : ""].filter(Boolean).join(" · ");
      return html`<button class="row cat-row" data-resultado style=${colorVars(colorById(c.color) || colorById("grafite"), this._dark)} @click=${() => this._openCategorySheet(c)}>
        <span class="tile">${icon("tag")}</span>
        <div class="grow"><div class="label">${c.name}</div><div class="hint">${hint}</div></div>
        ${icon("chevron-right", "chev")}
      </button>`;
    };
    return html`<section class="page">
      ${this._renderHead("Categorias", null, true)}
      ${cats.length > 1 ? this._buscaCampo("cats", "Procurar categoria", !ativas.length && !inativas.length, dobrar) : cats.length ? html`<div class="dobrar-linha">${dobrar}</div>` : nothing}
      ${ativas.length || !buscando
        ? html`<section class="panel cats-panel" id="cats-ativas" data-resultados>
            ${cats.length ? cab("tag", "Ativas", ativas.length) : nothing}
            ${cats.length
              ? ativas.length
                ? repeat(ativas, (c) => c.id, linha)
                : html`<div class="row"><div class="hint">Nenhuma categoria ativa.</div></div>`
              : html`<div class="empty"><div class="em-icon">${icon("tag")}</div><h3>Agrupe os blocos</h3><p>Por exemplo Trabalho, Casa e Estudos. Em Blocos, filtre por categoria.</p></div>`}
            ${cats.length ? nothing : html`<div class="btn-row nova-fim"><button class="btn nova nova-cat" @click=${() => this._openCategorySheet(null)}>${icon("plus")}Nova categoria</button></div>`}
          </section>`
        : nothing}
      ${inativas.length
        ? html`<section class="panel cats-panel inativas ${buscando ? "buscando" : ""}" id="cats-inativas" data-inicio-fechado data-resultados>${cab("eye-off", "Inativas", inativas.length)}${repeat(inativas, (c) => c.id, linha)}</section>`
        : nothing}
    </section>`;
  }

  /** 1.129.0, Sobre › Novidades da versão: pedidas uma vez, quando o Sobre abre; sem elas, o cartão não aparece. */
  _novidadesLoad() {
    const aqui = this._view().name === "sobre";
    const entrou = aqui && !this._sobreAqui;
    this._sobreAqui = aqui;
    if (!entrou || this._novidades || !this.api.novidades) return;
    this.api.novidades().then((r) => {
      this._novidades = r.versoes;
      this.requestUpdate();
    }, () => {}); // não veio: pede de novo quando o Sobre abrir
  }

  /** Mais › Sobre: CorrerIA Code, the apps of the family and the GitHub (the same page as the other apps). */
  _renderAbout() {
    return html`<section class="page">
      ${this._renderHead("Sobre", null, true)} ${aboutPage({ app: "MemorIA", version: this._version, novidades: this._novidades })}
    </section>`;
  }

  /** Mais › Configurações › Dados: export, backup, import, versions and start over (like the other apps). 1.120.0: for who does
   *  not administer Home Assistant, only the Exportar, the Criar backup and where the data is. */
  _renderDataPanel() {
    const b = this._backups;
    const dono = this._administra();
    // 1.53.1 (o PADROES.md, A aba Dados): cada formato com o ícone pequeno antes do nome
    const EXP_IC = { csv: "sheet", json: "braces", zip: "archive" };
    const naoAbriu = this._dadosNaoAbriu();
    const exp = (fmt, title, text, label) => html`<li>
      <div class="ot"><b>${icon(EXP_IC[fmt], "lbl-ic")}${title}</b><span>${text}</span></div>
      ${naoAbriu
        ? html`<button class="btn outline sm" disabled>${icon("download")}${label}</button>`
        : html`<a class="btn outline sm" href=${this.api.exportUrl(fmt) || "#"} download @click=${(e) => this._export(fmt, e)}>${icon("download")}${label}</a>`}
    </li>`;
    return html`<div id="dados" class="cfg-junto ${dono ? "" : "de-todos"}">
      ${this._dadosCard(true)}
      <div class="panel">
        ${this._secHead("download", "Exportar")}
        <ul class="opts">
          ${exp("csv", "Planilha (CSV)", "Abre no Excel e no Google Planilhas, com uma folha por linha.", "Baixar CSV")}
          ${exp("json", "Dados completos (JSON)", "Todos os campos, para backup ou para outro sistema.", "Baixar JSON")}
          ${exp("zip", "Tudo (ZIP)", "Um arquivo de texto por bloco, a planilha e os dados completos.", "Baixar ZIP")}
        </ul>
      </div>
      <div class="panel">
        ${this._secHead("archive", "Backup na pasta share", "Uma cópia completa do app, para restaurar quando precisar.")}
        <div class="btn-row sec-actions ${dono ? "two" : ""}">
          <button class="btn primary sm" ?disabled=${naoAbriu || this._busy === "backup" || (b && b.available === false)} @click=${() => this._createBackup()}>${icon("archive")}${this._busy === "backup" ? "Criando…" : "Criar backup"}</button>
          ${dono ? html`<button class="btn outline sm" @click=${() => this._openBackups()}>${icon("archive-restore")}Ver backups</button>` : nothing}
        </div>
        ${b && b.available === false ? html`<p class="data-note">O app não consegue gravar na pasta do Home Assistant onde ficam os backups. Confira se há espaço livre e reinicie o MemorIA em Configurações › Aplicativos do Home Assistant.</p>` : nothing}
        ${b && b.sem_espaco && this._app("backup_auto", null) !== false ? html`<p class="data-note">O backup sozinho está parado: há menos de 2 GB livres no Home Assistant. Libere espaço.</p>` : nothing}
        <div class="row switch-row">
          <div class="grow"><div class="label">${icon("calendar-clock", "lbl-ic")}Criar backup sozinho</div><div class="hint" style="white-space:normal">Um por semana. Ficam os 10 últimos.</div></div>
          ${this._switch(this._app("backup_auto", null) !== false, "Criar backup sozinho", (e) => this._saveSettings({ app: { backup_auto: e.target.checked ? null : false } }))}
        </div>
      </div>
      <div class="panel" id="apagados">
        ${this._secHead("rotate-ccw", "Apagados", "As folhas e os blocos apagados ficam aqui por 30 dias.")}
        <div class="btn-row sec-actions"><button class="btn outline sm" @click=${() => this._openApagados()}>${icon("rotate-ccw")}Ver apagados</button></div>
      </div>
      ${dono ? html`<div class="panel">
        ${this._secHead("upload", "Importar", "Um .zip ou .json do MemorIA troca tudo o que existe hoje, e o app guarda uma cópia antes. Cada .txt ou .md vira um bloco novo.")}
        <div class="btn-row sec-actions"><button class="btn outline sm" @click=${() => this._pickImport()}>${icon("upload")}Escolher arquivos</button></div>
      </div>
      <div class="panel">
        ${this._secHead("archive-restore", "Versões anteriores", "O app guarda uma cópia sozinho enquanto você usa e antes de importar, restaurar ou começar do zero.")}
        <div class="btn-row sec-actions"><button class="btn outline sm" @click=${() => this._openVersions()}>${icon("archive-restore")}Ver versões</button></div>
      </div>` : nothing}
      <div class="panel" id="onde">
        ${this._secHead("database", "Onde ficam os dados", "Os backups do Home Assistant guardam os blocos, as folhas, os ajustes e as versões anteriores.")}
      </div>
      ${dono ? html`<div class="panel" id="zerar">
        ${this._secHead("trash", "Começar do zero", "Apaga os blocos e as folhas. As categorias, os horários e os ajustes ficam. Antes, o app guarda uma cópia em Versões anteriores.")}
        <div class="btn-row sec-actions"><button class="btn danger sm" @click=${() => this._confirmErase()}>${icon("trash")}Apagar tudo</button></div>
      </div>` : nothing}
    </div>`;
  }

  _renderAiPanel() {
    const ai = this._ai || {};
    const ents = ai.entities || [];
    const sel = this._app("ai_entity", "");
    const selPhotos = this._app("ai_photos", "");
    const tone = this._aiChecking ? "off" : ai.ready && ai.images ? "ok" : ai.ready ? "warn" : "bad";
    const title = this._aiChecking ? "Verificando…" : ai.ready && ai.images ? "Pronta para ler fotos" : ai.ready ? "Só lê mensagens" : ai.sem_ia ? "Não configurada" : "A IA não está pronta";
    let detail = "";
    if (ai.ready) {
      detail = `Usando ${ai.using.name}${sel ? "" : ", a IA padrão do Home Assistant"}.`;
      if (ai.photos) detail += ` Para fotos, ${ai.photos.name}.`;
    }
    if (ai.sem_ia) detail = `Nenhuma IA no Home Assistant. ${ents.length ? "Escolha uma na lista abaixo." : "Siga os passos abaixo."}`;
    else if (ai.reason) detail = `${detail} ${ai.reason}`.trim();
    const on = this._aiOn();
    const head = html`${this._secHead("sparkles", "IA", "Usa a IA do Home Assistant ou o Claude e o Gemini pelo CorrerIA.")}
      <div class="row switch-row ai-switch">
        <div class="grow"><div class="label">${icon("sparkles", "lbl-ic")}Usar IA</div><div class="hint" style="white-space:normal">A IA organiza o que você fala, lê fotos e mensagens e conversa com você.</div></div>
        ${this._switch(on, "Usar IA", (e) => this._setAiOn(e.target.checked))}
      </div>`;
    if (!on) return html`<div class="panel" id="leitura-ia">${head}</div>`;
    return html`<div class="panel" id="leitura-ia">
      ${head}
      <div class="sub-op"><div class="sub-box">
      <div class="ai-state ${tone}"><span class="dot"></span><div><b>${title}</b>${detail ? html`<span>${detail}</span>` : nothing}</div></div>
      ${ents.length || sel || selPhotos
        ? html`<label class="field">
              <span class="flabel">${icon("message-circle", "lbl-ic")}Para conversar</span>
              <select class="select" aria-label="IA para conversar" @change=${(e) => this._chooseAi(e.target.value)}>
                <option value="" ?selected=${!sel}>Padrão do Home Assistant</option>
                ${ents.map((e) => html`<option value=${e.id} ?selected=${e.id === sel}>${e.name}${e.available ? "" : " (indisponível)"}</option>`)}
                ${/* a escolhida que saiu (do Home Assistant ou do CorrerIA): só o nome, que cabe na caixa no celular; o porquê vai no alto do cartão */ ""}
                ${sel && !ents.some((e) => e.id === sel) ? html`<option value=${sel} selected>${aiLabel(sel)}</option>` : nothing}
              </select>
            </label>
            <label class="field">
              <span class="flabel">${icon("scan-text", "lbl-ic")}Para ler fotos e PDFs</span>
              <select class="select" aria-label="IA para ler fotos e PDFs" @change=${(e) => this._chooseAi(e.target.value, "ai_photos")}>
                <option value="" ?selected=${!selPhotos}>Igual à de conversar</option>
                ${ents.filter((e) => e.images || e.id === selPhotos).map((e) => html`<option value=${e.id} ?selected=${e.id === selPhotos}>${e.name}${e.available ? "" : " (indisponível)"}</option>`)}
                ${selPhotos && !ents.some((e) => e.id === selPhotos) ? html`<option value=${selPhotos} selected>${aiLabel(selPhotos)}</option>` : nothing}
              </select>
            </label>`
        : nothing}
      ${/* 1.119.0: os passos são para quem não tem IA (ou uma que leia fotos): com ela fora do ar, o motivo já diz o que fazer */ ""}
      ${!ai.sem_ia && !(ai.ready && !ai.images)
        ? nothing
        : html`<div class="steps-box">
            <b>Como configurar</b>
            <ol class="steps">
              <li>No Home Assistant, abra Configurações › Dispositivos e serviços › Adicionar integração.</li>
              <li>Escolha a IA: Anthropic para o Claude, OpenAI, Google Gemini ou Ollama, que roda em casa e é de graça. Cole a chave quando o Home Assistant pedir.</li>
              <li>Na integração, adicione uma tarefa de IA. Para ler fotos, escolha um modelo que entenda imagens.</li>
              <li>Volte aqui e escolha essa IA na lista.</li>
            </ol>
          </div>`}
      </div></div>
      ${/* o dono: "Botões devem ter a mesma largura": o Verificar de novo fora do quadro recuado, no fim do cartão, com a mesma largura e o mesmo lado dos outros botões */ ""}
      <div class="ai-actions"><button class="btn outline" ?disabled=${this._aiChecking} @click=${() => this._refreshAi()}>${icon("rotate-ccw")}Verificar de novo</button></div>
    </div>`;
  }

  // ---------- sheets

  /** O Falar (e o Transcrevendo… depois dele): a janela pequena, até 440 px no computador, também quando é um passo da
   * janela larga de adicionar (o dono: "a tela do falar pode ficar bem menor, para todos os apps"); nos outros passos, a
   * largura de sempre. */
  _passoFalar() {
    const f = this._form || {};
    return this._sheet === "new" && (f.step === "voice" || (f.step === "loading" && f.prevStep === "voice"));
  }

  _renderSheet() {
    if (!this._sheet) return nothing;
    let body = nothing;
    if (this._sheet === "block") body = this._renderBlockSheet();
    else if (this._sheet === "category") body = this._renderCategorySheet();
    else if (this._sheet === "link") body = this._renderLinkSheet();
    else if (this._sheet === "chat") body = this._renderChatSheet();
    else if (this._sheet === "pagemenu") body = this._renderPageMenu();
    else if (this._sheet === "new") body = this._renderNewSheet();
    else if (this._sheet === "confirm") body = this._renderConfirm();
    else if (this._sheet === "versions") body = this._renderVersions();
    else if (this._sheet === "backups") body = this._renderBackups();
    else if (this._sheet === "apagados") body = this._renderApagados();
    else if (this._sheet === "folhaversoes") body = this._renderVersoesDaFolha();
    else if (this._sheet === "compras") body = this._renderCompras();
    else if (this._sheet === "cardapio") body = this._renderCardapio();
    else if (this._sheet === "cardapiodia") body = this._renderCardapioDia();
    else if (this._sheet === "textos") body = this._renderTextos();
    else if (this._sheet === "bulk") body = this._renderBulkSheet();
    else if (this._sheet === "graficos") body = renderGraficosOrdem(this, icon); // 1.110.2: Gráficos › Ordem dos cartões
    else if (this._sheet === "relatorio") body = renderRelatorioOrdem(this, icon); // 1.129.0: a do Relatório
    // 1.110.9 (o dono: "as cores devem mudar somente do botão... o tema é o que prevalece, as cores das categorias, listas,
    // etc.. serve somente para o botão e em lugares onde essa lista é visualizada como informação"): a janela fica com a cor
    // do app; a cor do bloco ou da categoria só nos botões .pick.list e nas amostras, cada um com o seu style
    const falar = this._passoFalar();
    return html`
      <div class="scrim ${this._sheet === "chat" ? "chat-scrim" : ""}" @click=${() => this._sheetBack()}></div>
      <div class="sheet ${JANELAS_LARGAS.has(this._sheet) && !falar ? "larga" : ""} ${falar ? "falar" : ""} ${this._sheet === "chat" ? "sheet-chat" : ""}" tabindex="-1" role="dialog" aria-modal="true" @keydown=${(e) => e.key === "Escape" && this._sheetBack()}>
        ${body}
      </div>
      ${this._renderSair()}
    `;
  }

  _sheetHead(title, back, ic = "") {
    return html`<div class="sheet-head">
      ${back ? html`<button class="icon-btn back" @click=${back} aria-label="Voltar">${icon("chevron-left")}</button>` : nothing}
      <h3 class="display">${icon(ic || sheetIc(title), "sh-ic")}${title}</h3>
      <button class="icon-btn" tabindex="-1" @click=${() => this._sheetBack()} aria-label="Fechar">${icon("x")}</button>
    </div>`;
  }

  /**
   * A time in a box of choice in the look of the app (1.16.0): never the clock of the phone (nor AM/PM). Every half
   * hour, plus the time it has when that is another one; opens the sheet of selectsheet.js.
   */
  _timeSelect(value, label, onPick) {
    const cur = normTime(value) || "";
    const times = Array.from({ length: 48 }, (_, k) => `${pad2(k >> 1)}:${k % 2 ? "30" : "00"}`);
    if (cur && !times.includes(cur)) times.push(cur), times.sort();
    return html`<select class="select time-select" aria-label=${label} @change=${(e) => normTime(e.target.value) && onPick(normTime(e.target.value))}>
      ${times.map((t) => html`<option value=${t} ?selected=${t === cur}>${t}</option>`)}
    </select>`;
  }

  /**
   * + Horário (a block, a sheet): the hour and then the minutes, each in the sheet of selectsheet.js (1.16.0), never
   * the clock of the phone. The two boxes stay hidden; they start on nothing, so any choice counts.
   */
  _timePicker(onPick, label = "Horário") {
    const boxes = (el) => el.closest(".add-time-wrap").querySelectorAll("select");
    const open = (ev) => {
      const [h, m] = boxes(ev.currentTarget);
      h.value = "";
      m.value = "";
      this._tpHour = "";
      if (window.__selectSheet && window.__selectSheet.open) window.__selectSheet.open(h);
    };
    const hour = this._tpHour || "00";
    // 1.50.0 (o dono: "colocar aqui a possibilidade de colocar um horário customizado"): na janela da Hora, Digitar o
    // horário: um campo de números no lugar do botão (07:10, 7h10, 0710), sem o relógio do celular; o ✓ ou o Enter põe
    if (this._tpTyping === label) {
      const put = (input) => {
        const t = normTime(typedTime(input.value));
        if (!t) {
          this._showToast("Escreva o horário, como 07:10");
          input.focus();
          return;
        }
        this._tpTyping = "";
        this.requestUpdate();
        onPick(t);
      };
      return html`<span class="add-time-wrap"><span class="tp-digitar">
        <input class="tp-input" type="text" inputmode="numeric" maxlength="5" placeholder="07:10" aria-label="Horário" enterkeyhint="done"
          @input=${(e) => (e.target.value = typedTime(e.target.value))}
          @keydown=${(e) => {
            if (enterKey(e)) {
              e.preventDefault();
              put(e.target);
            } else if (e.key === "Escape") {
              this._tpTyping = "";
              this.requestUpdate();
            }
          }} />
        <button class="icon-btn tp-ok" aria-label="Pôr o horário" @click=${(e) => put(e.currentTarget.parentElement.querySelector("input"))}>${icon("check")}</button>
        <button class="icon-btn tp-x" aria-label="Cancelar" @click=${() => ((this._tpTyping = ""), this.requestUpdate())}>${icon("x")}</button>
      </span></span>`;
    }
    return html`<span class="add-time-wrap"><button class="pick add-time" @click=${open}>${icon("plus")}<span>${label}</span></button>
      <select class="tp-box" tabindex="-1" aria-label="Hora" @change=${(e) => {
        if (e.target.value === "digitar") {
          e.target.value = "";
          this._tpTyping = label;
          this.requestUpdate();
          this._cursorNo(".tp-input");
          return;
        }
        this._tpHour = e.target.value;
        this.requestUpdate();
        const m = boxes(e.target)[1];
        // the minutes of that hour, then the second sheet
        this.updateComplete.then(() => window.__selectSheet && window.__selectSheet.open(m));
      }}><option value="" hidden selected></option><option value="digitar">Digitar o horário</option>${Array.from({ length: 24 }, (_, k) => html`<option value=${pad2(k)}>${pad2(k)}h</option>`)}</select>
      <select class="tp-box" tabindex="-1" aria-label="Minutos" @change=${(e) => {
        const t = normTime(`${this._tpHour}:${e.target.value}`);
        const [h, m] = boxes(e.target);
        h.value = "";
        m.value = "";
        if (t) onPick(t);
      }}><option value="" hidden selected></option>${Array.from({ length: 12 }, (_, k) => html`<option value=${pad2(k * 5)}>${hour}:${pad2(k * 5)}</option>`)}</select>
    </span>`;
  }

  /** 1.106.0 (o dono: «Podem fazer o Gemini no memória também»): o CorrerIA conectado ao Gemini Notebook (o estado.json de lá). */
  _nbOn() {
    return this._app("correria", false) === true && !!(this._notebook && this._notebook.conectado);
  }

  /**
   * 1.106.0: nas Opções do Ajustes do bloco, o Gemini Notebook. 1.108.2 (o dono: "mandar ao gemini deixa como uma opção de
   * ligar ou desligar, que é o padrão das opções"): uma chave como a do Arquivar, sem botão; ligada (vale ao Salvar), o
   * bloco vai ao notebook e aparecem o status e o «Mandar de novo quando mudar» (desligado de início); desligada, somem e
   * nada mais vai (o que já foi fica lá). 1.109.0 (o dono: «se o mandar de novo quando mudar é filho do gemini notebook, deve
   * estar em sub opção com recuo.»): o Mandar de novo quando mudar recuado embaixo dele, sem a linha entre os dois.
   */
  _renderNotebookRows(f) {
    const st = (this._notebook.blocos || {})[f.id];
    const tom = st ? (st.estado === "erro" ? "bad" : st.estado === "fila" ? "off" : "ok") : "";
    return html`<div class="row nb-row">
        <div class="grow">
          <div class="label">${icon("send", "lbl-ic")}Gemini Notebook</div>
          <div class="hint" style="white-space:normal">Guarda o texto das folhas deste bloco no seu notebook do Google.</div>
          ${f.nb && st ? html`<div class="nb-status ${tom}" role="status"><span class="dot"></span>${st.texto}</div>` : nothing}
        </div>
        <label class="switch"><input type="checkbox" switch role="switch" .checked=${!!f.nb} @change=${(e) => this._setForm({ nb: e.target.checked })} aria-label="Gemini Notebook" /><span class="track"></span></label>
      </div>
      ${f.nb
        ? html`<div class="row sub-row">
            <div class="grow">
              <div class="label">${icon("rotate-ccw", "lbl-ic")}Mandar de novo quando mudar</div>
              <div class="hint" style="white-space:normal">Toda semana, se o bloco mudou, manda o texto de novo. Cada envio entra no notebook como uma cópia nova; as antigas ficam lá até você apagar.</div>
            </div>
            <label class="switch"><input type="checkbox" switch role="switch" .checked=${!!f.nbAuto} @change=${(e) => this._setForm({ nbAuto: e.target.checked })} aria-label="Mandar de novo quando mudar" /><span class="track"></span></label>
          </div>`
        : nothing}`;
  }

  /** 1.108.2: a opção Gemini Notebook ligada (e salva): o bloco vai ao notebook, como ia o botão; o erro, num aviso. */
  async _nbMandar(id) {
    try {
      this._notebook = await this.api.notebookMandar(id);
      this._showToast("Na fila do CorrerIA para o Gemini Notebook");
    } catch (err) {
      this._showToast(`Não consegui mandar: ${err.message}`);
    }
  }

  _renderBlockSheet() {
    const f = this._form;
    const periods = periodTimes(this._data);
    const toggle = (id) => this._setForm({ periods: f.periods.includes(id) ? f.periods.filter((p) => p !== id) : [...f.periods, id] });
    return html`
      ${this._sheetHead(f.id ? "Ajustes do bloco" : "Novo bloco")}
      <label class="field">
        <span class="flabel">${icon("pencil", "lbl-ic")}Nome</span>
        <input type="text" maxlength="60" .value=${f.name} placeholder="Ex.: Diário, Treino, Trabalho" @input=${(e) => this._setForm({ name: e.target.value })} @keydown=${(e) => enterKey(e) && this._saveBlockSheet()} />
      </label>
      ${/* 1.121.1 (o dono, no OdisseIA: "atirar esse botão da categoria daqui"): sem a Nova; as categorias nascem em Mais › Categorias */ this._catsOn() && this._cats().some((c) => !c.inactive || c.id === f.category) ? html`<div class="field">
        <span class="flabel">${icon("tag", "lbl-ic")}Categoria</span>
        <div class="chip-row grid cat-pick">
          <button class="pick ${!f.category ? "on" : ""}" @click=${() => this._setForm({ category: "" })}>${icon("x")}<span>Sem categoria</span></button>
          ${this._cats().filter((c) => !c.inactive || c.id === f.category).map(
            (c) => html`<button class="pick list ${f.category === c.id ? "on" : ""}" style=${colorVars(colorById(c.color) || colorById("grafite"), this._dark)} @click=${() => this._setForm({ category: c.id })}><span class="dot"></span><span>${c.name}</span></button>`,
          )}
        </div>
      </div>` : nothing}
      ${this._ownersOn() || f.so ? this._renderOwnerPick(f) : nothing}
      ${this._renderInvFields(f)}
      <div class="field">
        <span class="flabel">${icon("palette", "lbl-ic")}Cor da capa</span>
        ${colorPicker({ palette: PALETTE, value: f.color, rotulo: "Cor da capa", onPick: (id) => this._setForm({ color: id }) })}
      </div>
      <div class="field">
        <span class="flabel">${icon("notebook-text", "lbl-ic")}Folha</span>
        <div class="papers">
          ${PAPERS.map((p) => html`<button class="paper-opt ${f.paper === p ? "on" : ""}" @click=${() => this._setForm({ paper: p })}><span class="sw-paper ${p}"></span>${PAPER_LABEL[p]}</button>`)}
        </div>
      </div>
      <div class="field" data-vazio="Nunca">
        <span class="flabel">${icon("clock", "lbl-ic")}Quando abrir sozinho</span>
        <div class="chip-row grid periods-pick">
          ${PERIODS.map(
            (p) => html`<button class="pick ${f.periods.includes(p.id) ? "on" : ""}" aria-pressed=${f.periods.includes(p.id) ? "true" : "false"} @click=${() => toggle(p.id)}>${icon(p.icon)}<span>${p.label}</span><small class="pick-sub">${periods[p.id]}</small></button>`,
          )}
        </div>
        <div class="time-list">
          ${f.times.map(
            (t) => html`<span class="time-chip">${t}<button aria-label="Tirar ${t}" @click=${() => this._setForm({ times: f.times.filter((x) => x !== t) })}>${icon("x")}</button></span>`,
          )}
          ${f.times.length < 24 ? this._timePicker((t) => this._setForm({ times: [...new Set([...f.times, t])].sort() }), f.times.length ? "Outro horário" : "Horário exato") : nothing}
        </div>
      </div>
      ${f.periods.length || f.times.length ? this._durPick(f.dur || 0, (d) => this._setForm({ dur: d })) : nothing}
      ${'' /* 1.80.0 (o dono: "Arquivar deve ficar dentro de uma sessão de opções, igual o resolvia, com explicações da
        opção"): a chave Arquivar no campo Opções, com a frase do que faz; vale ao Salvar */}
      ${f.id
        ? html`<div class="field block-opts">
            <span class="flabel">${icon("sliders-horizontal", "lbl-ic")}Opções</span>
            <div class="opt-rows">
              <div class="row">
                <div class="grow">
                  <div class="label">${icon("archive", "lbl-ic")}Arquivar</div>
                  <div class="hint">Fica em Arquivados, no fim de Blocos, e não abre sozinho. Nada é apagado.</div>
                </div>
                <label class="switch"><input type="checkbox" switch role="switch" .checked=${!!f.archived} @change=${(e) => this._setForm({ archived: e.target.checked })} aria-label="Arquivar" /><span class="track"></span></label>
              </div>
              <div class="row">
                <div class="grow">
                  <div class="label">${icon("utensils", "lbl-ic")}Cardápio da semana</div>
                  <div class="hint">Escolha o que vai em cada dia. O Agora e a Tela cheia mostram o de hoje.</div>
                </div>
                <label class="switch"><input type="checkbox" switch role="switch" .checked=${!!f.cardapio} @change=${(e) => this._setForm({ cardapio: e.target.checked })} aria-label="Cardápio da semana" /><span class="track"></span></label>
              </div>
              ${this._nbOn() && !f.so ? this._renderNotebookRows(f) : nothing}
            </div>
          </div>`
        : nothing}
      <div class="sheet-actions">
        ${f.id ? html`<button class="btn danger" @click=${() => this._confirmDeleteBlock()} aria-label="Apagar bloco">${icon("trash")}</button>` : nothing}
        ${f.id || (this._janelaEst && this._janelaEst.depois === "folha")
          ? nothing
          : html`<button class="btn outline outro" ?disabled=${f.busy} @click=${() => this._saveBlockSheet({}, true)}>${icon("plus")}Adicionar e abrir outro</button>`}
        <button class="btn primary" ?disabled=${f.busy} @click=${() => this._saveBlockSheet()}>${icon(f.id ? "check" : "plus")}${f.id ? "Salvar" : "Adicionar"}</button>
      </div>
    `;
  }

  /**
   * 1.86.0: no Ajustes do bloco, o Cômodo (Nenhum, Todos e um botão por cômodo, como no ResolvIA) e o Equipamento (a escolha
   * com busca do ResolvIA e da CronologIA, o equip-picker.js; até 10), cada um só com a opção ligada e o InventarIA lido.
   * 1.87.0 (o dono: "no memoria faltou o recurso de dizer se é comodo, bens, enfim, igual nos outros apps"): com a área Bens
   * do InventarIA, antes deles o **Onde** (Nenhum, Casa ou Bens; o onde.js): Casa mostra os cômodos e os equipamentos da
   * casa; Bens, só os bens (o bloco fica com o cômodo da área Bens); Nenhum, nada.
   */
  _renderInvFields(f) {
    const roomsOn = this._roomsOn();
    const all = roomsOn || this._equipsOn() ? this._invRooms() : [];
    const allItems = this._equipsOn() ? this._invItems() : [];
    if (!(roomsOn && all.length) && !allItems.length) return nothing;
    const eqs = f.equips || [];
    const o = ondeDe({ rooms: all, items: allItems, sel: f.rooms || [], eqs, where: f.where || "" });
    const rooms = roomsOn ? o.rooms : [];
    const items = o.items;
    const sel = (f.rooms || []).filter((id) => id !== o.bensId);
    const opt = (id, ic, label) =>
      html`<button class=${o.now === id ? "on" : ""} aria-pressed=${o.now === id ? "true" : "false"} @click=${() => o.now !== id && this._setForm(ondeVai(id, { bensId: o.bensId, items: allItems, eqs }))}>${icon(ic)}<span>${label}</span></button>`;
    const whereField = o.bensId
      ? html`<div class="field where-field" data-chave="Onde">
          <span class="flabel">${icon("map-pin", "lbl-ic")}Onde</span>
          <div class="seg where" role="group" aria-label="Nenhum, Casa ou Bens">${opt("nenhum", "x", "Nenhum")}${opt("casa", "house", "Casa")}${opt("bens", "car", "Bens")}</div>
        </div>`
      : nothing;
    let roomField = nothing;
    if (rooms.length) {
      const toggle = (id) => this._setForm({ rooms: sel.includes(id) ? sel.filter((x) => x !== id) : [...sel, id] });
      const todos = rooms.length > 1 && rooms.every((c) => sel.includes(c.id));
      roomField = html`<div class="field" data-chave="Cômodo">
        <span class="flabel">${icon("door-open", "lbl-ic")}${sel.length > 1 ? "Cômodos" : "Cômodo"}</span>
        <div class="chip-row grid room-pick">
          <button class="pick ${!sel.length ? "on" : ""}" aria-pressed=${!sel.length ? "true" : "false"} @click=${() => this._setForm({ rooms: [] })}>${icon("x")}<span>Nenhum</span></button>
          ${rooms.length > 1
            ? html`<button class="pick all-rooms ${todos ? "on" : ""}" aria-pressed=${todos ? "true" : "false"} @click=${() => this._setForm({ rooms: todos ? [] : rooms.map((c) => c.id) })}>${icon("house")}<span>Todos</span></button>`
            : nothing}
          ${rooms.map((c) => {
            const cor = this._comodoCor(c.id); // 1.113.0: o cômodo na cor dele (a do InventarIA), com o pontinho
            return html`<button class="pick ${cor ? "list" : ""} ${sel.includes(c.id) ? "on" : ""}" style=${cor} aria-pressed=${sel.includes(c.id) ? "true" : "false"} @click=${() => toggle(c.id)}>${cor ? html`<span class="dot"></span>` : icon("door-open")}<span>${c.nome}</span></button>`;
          })}
        </div>
      </div>`;
    }
    let equipField = nothing;
    if (items.length) {
      const room = o.bens ? o.bensId : sel.find((id) => rooms.some((c) => c.id === id)) || null;
      equipField = html`<div class="field" data-chave="Equipamento" data-varios=${o.bens ? "Vários bens" : "Vários equipamentos"}>
        <span class="flabel">${icon(o.bens ? "car" : "package", "lbl-ic")}${o.bens ? (eqs.length > 1 ? "Bens" : "Bem") : eqs.length > 1 ? "Equipamentos" : "Equipamento"}</span>
        ${renderEquipPicker({
          lit: { html, nothing },
          icon: (n) => icon(n),
          items,
          bens: o.bens,
          room,
          roomName: room ? (all.find((c) => c.id === room) || {}).nome || "" : "",
          value: eqs,
          query: f.eqQ || "",
          more: !!f.eqMore,
          adding: !!f.eqAdding,
          onQuery: (q) => this._setForm({ eqQ: q, eqMore: false }),
          onMore: () => this._setForm({ eqMore: true }),
          onPick: (id) => this._setForm({ equips: [...new Set([...eqs, id])].slice(0, 10), eqQ: "", eqMore: false, eqAdding: false }),
          onRemove: (id) => this._setForm({ equips: eqs.filter((x) => x !== id) }),
          onAdd: () => this._setForm({ eqAdding: true, eqQ: "", eqMore: false }),
        })}
      </div>`;
    }
    return html`${whereField}${roomField}${equipField}`;
  }

  /**
   * De quem é: Todos (the house) or one person of the house. A block of a person opens by itself only in their Agora
   * (Blocos still shows every block). A name that is no longer a person of the house stays as a choice, so it isn't
   * lost. Without the people of Home Assistant (out of reach), the name is written.
   */
  _renderOwnerPick(f) {
    const people = this._people || [];
    const owner = ownerName(f.owner || "");
    if (!people.length || !this._ownersOn()) {
      return html`<div class="field so-campo">
        <span class="flabel">${icon("user-round", "lbl-ic")}De quem é</span>
        ${this._ownersOn() ? html`<input type="text" maxlength="80" .value=${f.owner || ""} placeholder="Todos" aria-label="De quem é" @input=${(e) => this._setForm({ owner: e.target.value, so: false })} />` : nothing}
        ${this._renderSoEu(f)}
      </div>`;
    }
    const names = owner && !people.some((n) => sameName(n, owner)) ? [...people, owner] : people;
    return html`<div class="field so-campo">
      <span class="flabel">${icon("user-round", "lbl-ic")}De quem é</span>
      <div class="chip-row grid owner-pick" role="radiogroup" aria-label="De quem é">
        ${["", ...names].map((n) => {
          const on = n ? sameName(owner, n) : !owner;
          const cor = n ? this._pessoaCor(n) : ""; // 1.113.0: a pessoa na cor dela (a da CronologIA), com o pontinho
          return html`<button class="pick ${cor ? "list" : ""} ${on ? "on" : ""}" style=${cor} role="radio" aria-checked=${on ? "true" : "false"} @click=${() => this._setForm({ owner: n, ...(sameName(n, this._me()) ? {} : { so: false }) })}>${cor ? html`<span class="dot"></span>` : icon(n ? "user-round" : "users")}<span>${n || "Todos"}</span></button>`;
        })}
      </div>
      ${this._renderSoEu(f)}
    </div>`;
  }

  /** 1.133.0 (a ideia ME-N02): a chave Só eu vejo, embaixo do De quem é. Ligar escolhe a pessoa deste login; escolher outra desliga. */
  _renderSoEu(f) {
    if (!this._user.login) return nothing; // sem o login do Home Assistant, ninguém saberia de quem é
    return html`<div class="opt-rows so-eu">
      <div class="row">
        <div class="grow">
          <div class="label">${icon("lock", "lbl-ic")}Só eu vejo</div>
          <div class="hint">O bloco some para as outras pessoas e para os outros apps. Quem administra o Home Assistant alcança os arquivos do app.</div>
        </div>
        <label class="switch"><input type="checkbox" switch role="switch" .checked=${!!f.so} @change=${(e) => this._setForm({ so: e.target.checked, ...(e.target.checked ? { owner: this._me() } : {}) })} aria-label="Só eu vejo" /><span class="track"></span></label>
      </div>
    </div>`;
  }

  /** Nova categoria / Categoria: the name and the color; delete (its blocks stay, without a category). */
  _renderCategorySheet() {
    const f = this._form;
    return html`
      ${this._sheetHead(f.id ? "Categoria" : "Nova categoria")}
      <label class="field">
        <span class="flabel">${icon("pencil", "lbl-ic")}Nome</span>
        <input type="text" maxlength="40" data-obrigatorio="name" aria-required="true" aria-invalid=${this._falta === "name" ? "true" : "false"} .value=${f.name} placeholder="Ex.: Trabalho, Casa, Estudos" @input=${(e) => this._setForm({ name: e.target.value })} @keydown=${(e) => enterKey(e) && this._saveCategorySheet()} />
        ${this._falta === "name" ? html`<span class="field-error" role="alert">Escreva o nome.</span>` : nothing}
      </label>
      <div class="field">
        <span class="flabel">${icon("palette", "lbl-ic")}Cor</span>
        ${colorPicker({ palette: PALETTE, value: f.color, rotulo: "Cor", onPick: (id) => this._setForm({ color: id }) })}
      </div>
      ${'' /* 1.100.0: a chave Inativa no campo Opções (como o Arquivar do bloco), com a frase do que faz; vale ao Salvar */}
      ${f.id
        ? html`<div class="field cat-opts">
            <span class="flabel">${icon("sliders-horizontal", "lbl-ic")}Opções</span>
            <div class="opt-rows">
              <div class="row">
                <div class="grow">
                  <div class="label">${icon("eye-off", "lbl-ic")}Inativa</div>
                  <div class="hint">Fica em Inativas e sai da escolha dos blocos novos. Os blocos continuam na categoria.</div>
                </div>
                <label class="switch"><input type="checkbox" switch role="switch" .checked=${!!f.inactive} @change=${(e) => this._setForm({ inactive: e.target.checked })} aria-label="Inativa" /><span class="track"></span></label>
              </div>
            </div>
          </div>`
        : nothing}
      <div class="sheet-actions">
        ${f.id && !(f.inactive && this._data.blocks.some((b) => b.category === f.id)) ? html`<button class="btn danger" @click=${() => this._confirmDeleteCategory()} aria-label="Apagar categoria">${icon("trash")}</button>` : nothing}
        ${f.id ? nothing : html`<button class="btn outline outro" ?disabled=${f.busy} @click=${() => this._saveCategorySheet(true)}>${icon("plus")}Adicionar e abrir outro</button>`}
        <button class="btn primary" ?disabled=${f.busy} @click=${() => this._saveCategorySheet()}>${icon(f.id ? "check" : "plus")}${f.id ? "Salvar" : "Adicionar"}</button>
      </div>
    `;
  }

  _renderPageMenu() {
    const page = this._page(this._form.page);
    if (!page) return this._sheetHead("Folha");
    const list = this._pagesOf(page.block);
    const idx = list.indexOf(page);
    const here = this._block(page.block);
    const blocks = here && here.archived ? [...this._blocks(), here] : this._blocks();
    const f = this._form;
    const times = f.times || [];
    const marcados = semMarcados(page.text).n;
    const sorted = (xs) => [...new Set(xs.map(normTime).filter(Boolean))].sort();
    // 1.67.0 (o dono: "faltou botão de salvar aqui, igual os outros padrões, e o adicionar link, copiar texto deve ficar dentro
    // de uma sessão retraível chamado Opções, igual no resolvia e o apagar deve ser um botão menor do lado esquerdo do
    // salvar, igual os outros apps"): as escolhas ficam na janela até o Salvar; o Opções (o campo .field que fecha pelo
    // título, como os outros) com o Adicionar link e o Copiar texto; embaixo, o Apagar pequeno e o Salvar
    return html`
      ${this._sheetHead(`Folha ${idx + 1} de ${list.length}`)}
      <div class="field">
        <span class="flabel">${icon("clock", "lbl-ic")}Mostrar esta folha às…</span>
        <div class="time-list">
          ${times.map((t) => html`<span class="time-chip">${t}<button aria-label="Tirar ${t}" @click=${() => this._setForm({ times: times.filter((x) => x !== t) })}>${icon("x")}</button></span>`)}
          ${this._timePicker((t) => this._setForm({ times: sorted([...times, t]) }), times.length ? "Outro horário" : "Escolher horário")}
        </div>
      </div>
      ${times.length ? this._durPick(f.dur || 0, (d) => this._setForm({ dur: d })) : nothing}
      ${blocks.length > 1
        ? html`<div class="field">
            <span class="flabel">${icon("notebook", "lbl-ic")}Bloco</span>
            <div class="chip-row grid block-pick">
              ${blocks.map((b) => html`<button class="pick list ${f.block === b.id ? "on" : ""}" style=${this._cv(b)} @click=${() => this._setForm({ block: b.id })}><span class="dot"></span><span>${b.name}</span></button>`)}
            </div>
          </div>`
        : nothing}
      <div class="field page-opts" data-vazio="Adicionar link, Copiar texto, Versões${this._temCompras(page) ? ", Lista de compras" : ""}${marcados ? ", Limpar marcados" : ""}">
        <span class="flabel">${icon("sliders-horizontal", "lbl-ic")}Opções</span>
        <div class="opt-rows">
          ${/* 1.98.0 (o dono: "breve explicação das opções, igual tem no adicionar do resolvia"): o nome e, embaixo, o que faz */ ""}
          <button class="menu-row op-dica" @click=${() => this._openLinkSheet(page.id)}>${icon("link")}<span class="op-txt"><b>Adicionar link</b><small>Põe no fim da folha um site que abre num toque.</small></span></button>
          <button class="menu-row op-dica" @click=${() => this._copyPage(page.id)}>${icon("copy")}<span class="op-txt"><b>Copiar texto</b><small>Copia a folha inteira para colar em outro lugar.</small></span></button>
          <button class="menu-row op-dica" @click=${() => this._openVersoesDaFolha(page.id)}>${icon("archive-restore")}<span class="op-txt"><b>Versões desta folha</b><small>Mostra como ela era antes e volta o texto.</small></span></button>
          ${this._temCompras(page) ? html`<button class="menu-row op-dica" @click=${() => this._openCompras(page.id)}>${icon("shopping-cart")}<span class="op-txt"><b>Pôr na lista de compras</b><small>Leva os itens da folha para a lista do EconomIA.</small></span></button>` : nothing}
          ${marcados ? html`<button class="menu-row op-dica" @click=${() => this._limpaMarcados(page.id)}>${icon("list-checks")}<span class="op-txt"><b>Limpar marcados</b><small>Tira da folha os itens já marcados.</small></span></button>` : nothing}
        </div>
      </div>
      ${/* 1.82.0 (o dono, com o print da janela da folha: "Escrita 8 nov editada Xxx pode tirar fora"): sem a linha de quando
         foi escrita e editada (a data de escrita já está no alto da folha) */ ""}
      <div class="sheet-actions">
        <button class="btn danger" @click=${() => this._confirmDeletePage(page.id)} aria-label="Apagar folha" title="Apagar folha">${icon("trash")}</button>
        <button class="btn primary" @click=${() => this._savePageMenu()}>${icon("check")}Salvar</button>
      </div>
    `;
  }

  _renderNewSheet() {
    const f = this._form;
    const ai = this._aiEff();
    const blocks = this._blocks();
    const target = this._block(f.target);
    const toPick = () => {
      if (history.state && history.state.rvStep && this._passo) return history.go(history.state.rvOver ? -2 : -1); // 1.64.2: pelo Voltar
      this._importToken = 0;
      this._setForm({ step: "pick", error: null, note: null });
    };
    const error = f.error ? html`<div class="imp-error">${icon("circle-alert")}<span>${f.error}</span></div>` : nothing;
    const thumbs = f.images && f.images.length ? html`<div class="thumbs">${f.images.map((img) => (img.pdf ? html`<span class="thumb-pdf" title=${img.nome || "PDF"}>${icon("file-text")}</span>` : html`<img src=${img.url} alt="" width="72" height="72" loading="lazy" decoding="async" />`))}</div>` : nothing;
    const writeBtn = html`<div class="new-strip">
      <button class="main" @click=${() => this._write()}>${icon("pen-line")}<span>Escrever${target && blocks.length <= 1 ? ` em ${target.name}` : ""}</span></button>
    </div>`;
    // 1.95.1 (o dono: "no memoria o botão ESCREVER do nova folha deve ficar dentro da parte retraivel 'no bloco'"): na
    // escolha da Nova folha, o Escrever vai dentro do campo dobrável No bloco (com um bloco só, não há No bloco e ele fica só)
    const targets = (extra = nothing) =>
      blocks.length > 1
        ? html`<div class="field">
            <span class="flabel">${icon("notebook", "lbl-ic")}No bloco</span>
            <div class="chip-row grid block-pick">
              ${blocks.map((b) => html`<button class="pick list ${f.target === b.id ? "on" : ""}" style=${this._cv(b)} @click=${() => this._setForm({ target: b.id })}><span class="dot"></span><span>${b.name}</span></button>`)}
            </div>
            ${extra}
          </div>`
        : extra;

    if (f.step === "text") {
      return html`
        ${this._sheetHead("Colar mensagem", toPick)}
        <label class="field">
          <span class="flabel">${icon("message-square-text", "lbl-ic")}Mensagem</span>
          <textarea rows="7" .value=${f.text} placeholder="Cole aqui a mensagem do WhatsApp, e-mail ou anotação…" @input=${(e) => this._setForm({ text: e.target.value, result: "", error: null })}></textarea>
        </label>
        ${error} ${targets()}
        ${ai.ready || ai.off ? nothing : html`<p class="sheet-note">Sem IA configurada: a mensagem vira uma folha do jeito que está.</p>`}
        <div class="sheet-actions ${ai.ready ? "tri" : ""}">
          <button class="btn outline" @click=${() => this._pasteClipboard()}>${icon("clipboard-paste")}Colar</button>
          ${ai.ready ? html`<button class="btn outline" ?disabled=${!(f.text || "").trim()} @click=${() => this._readText(false)}>${icon("notebook-text")}Como está</button>` : nothing}
          <button class="btn primary" ?disabled=${!(f.text || "").trim()} @click=${() => this._readText(true)}>${ai.ready ? html`${icon("sparkles")}Organizar` : html`${icon("plus")}Adicionar`}</button>
        </div>
      `;
    }

    if (f.step === "voice") return this._renderVoiceStep(this._sheetHead("Falar", () => (this._stopVoice(), toPick())));

    // 1.74.0: o Escrever no modo janela (no app, o Escrever abre a folha nova no caderno)
    if (f.step === "escrever") {
      return html`
        ${this._sheetHead("Escrever", toPick, "pen-line")}
        <textarea class="review-text" .value=${f.result || ""} aria-label="Texto da folha" placeholder="Escreva a folha…" @input=${(e) => this._setForm({ result: e.target.value })}></textarea>
        ${targets()}
        <div class="sheet-actions">
          <button class="btn outline outro" ?disabled=${!(f.result || "").trim() || f.busy} @click=${() => this._createFromText(f.result, true)}>${icon("plus")}Adicionar e abrir outro</button>
          <button class="btn primary" ?disabled=${!(f.result || "").trim() || f.busy} @click=${() => this._createFromText(f.result)}>${icon("plus")}Adicionar</button>
        </div>
      `;
    }

    if (f.step === "loading") {
      const oque = /^(Organizando|Transcrevendo)/.exec(f.loadingText || ""); // uma mensagem colada ou a fala; senão, as fotos
      return html`
        ${this._sheetHead(oque ? `${oque[0]}…` : "Lendo…")}
        ${thumbs}
        <div class="imp-loading"><span class="spin">${icon("loader-circle")}</span><span>${f.loadingText || "Lendo…"}</span></div>
        <div class="sheet-actions">
          <button class="btn outline" @click=${() => {
            this._importToken = 0;
            this._setForm({ step: f.prevStep || "pick" });
          }}>${icon("x")}Cancelar</button>
        </div>
      `;
    }

    if (f.step === "review") {
      const leu = f.images && f.images.length ? "Lido" : "Organizado"; // as fotos e o PDF ela lê; a mensagem e a fala, organiza
      const from = f.provider === "local" ? "Texto original." : f.provider ? `${leu} por ${f.provider}.` : "";
      return html`
        ${this._sheetHead("Revisar folha", toPick)}
        ${thumbs}
        ${from ? html`<p class="sheet-note top">${from}</p>` : nothing}
        ${f.heard ? html`<div class="heard">${icon("mic")}<span>${f.heard}</span></div>` : nothing}
        ${f.note ? html`<div class="imp-error soft">${icon("sparkles")}<span>${f.note}</span></div>` : nothing}
        <textarea class="review-text" .value=${f.result} aria-label="Texto da folha" @input=${(e) => this._setForm({ result: e.target.value })}></textarea>
        ${ai.images
          ? html`<div class="extra-row chip-row grid two">
              <button class="pick" @click=${() => this._pickFiles("photos")}>${icon("images")}<span>Mais fotos</span></button>
              <button class="pick" @click=${() => this._openCamera()}>${icon("scan-text")}<span>Digitalizar mais</span></button>
            </div>`
          : nothing}
        ${targets()}
        <div class="sheet-actions">
          <button class="btn outline outro" ?disabled=${!(f.result || "").trim()} @click=${() => this._createFromText(f.result, true)}>${icon("plus")}Adicionar e abrir outro</button>
          <button class="btn primary" ?disabled=${!(f.result || "").trim()} @click=${() => this._createFromText(f.result)}>${icon("plus")}Adicionar</button>
        </div>
      `;
    }

    // 1.127.0: quem volta à mesma folha várias vezes no dia (a lista do mercado, a reunião) não passa por Blocos
    const ultima = this._folhaDeHoje();
    const continuar = ultima
      ? html`<div class="imp-options">
          <button class="imp-opt" @click=${() => this._openPage(ultima.block, ultima.id)}>
            <span class="imp-ic">${icon("notebook-text")}</span>
            <span class="imp-tx"><b>Continuar: ${nomeDe(ultima).replace(/^[☐☑]\s*/, "")}</b><small>${this._block(ultima.block).name}</small></span>
            ${icon("chevron-right")}
          </button>
        </div>`
      : nothing;
    return html`
      ${this._sheetHead("Nova folha")}
      ${continuar}
      ${targets(writeBtn)}
      <div class="imp-options">
        ${ai.ready && this._voice && this._voice.ready
          ? html`<button class="imp-opt" @click=${() => (this._passoEntra(), this._setForm({ step: "voice", error: null, heard: "" }), this.updateComplete.then(() => this._startVoice()))}>
              <span class="imp-ic">${icon("mic")}</span>
              <span class="imp-tx"><b>Falar</b><small>Diga a anotação; a IA organiza</small></span>
              ${icon("chevron-right")}
            </button>`
          : nothing}
        <button class="imp-opt" @click=${() => (this._passoEntra(), this._setForm({ step: "text", error: null }), this._focusSheetText())}>
          <span class="imp-ic">${icon("message-square-text")}</span>
          <span class="imp-tx"><b>Colar mensagem</b><small>WhatsApp, e-mail, anotação</small></span>
          ${icon("chevron-right")}
        </button>
        ${ai.off
          ? nothing
          : html`<button class="imp-opt" ?disabled=${!ai.images} @click=${() => this._pickFiles("photos")}>
                <span class="imp-ic">${icon("images")}</span>
                <span class="imp-tx"><b>Escolher fotos ou PDF</b><small>Prints, fotos da galeria ou um PDF</small></span>
                ${icon("chevron-right")}
              </button>
              <button class="imp-opt" ?disabled=${!ai.images} @click=${() => this._openCamera()}>
                <span class="imp-ic">${icon("scan-text")}</span>
                <span class="imp-tx"><b>Digitalizar com IA</b><small>Fotografe uma anotação em papel</small></span>
                ${icon("chevron-right")}
              </button>`}
      </div>
      ${!ai.images && !ai.off
        ? html`<div class="imp-error soft">${icon("sparkles")}<span>${ai.reason || "Para ler fotos, o Home Assistant precisa de uma integração de IA com tarefa de IA que entenda imagens."}
            <button class="text-btn inline" @click=${() => this._openAiSettings()}>${icon("sparkles")}Ver IA</button></span></div>`
        : nothing}
      ${error}
    `;
  }

  /** 1.55.0 (PADROES.md: "o restaurar backup deve estar dentro de um botão de backups, igual o ver versões"). */
  async _openBackups() {
    this._openSheet("backups", {});
    await this._loadBackups();
    if (this._sheet === "backups") this.requestUpdate();
  }

  _renderBackups() {
    const b = this._backups;
    const size = (n) => (n > 1048576 ? `${(n / 1048576).toFixed(1).replace(".", ",")} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);
    return html`
      ${this._sheetHead("Backups")}
      ${!b
        ? html`<div class="imp-loading"><span class="spin">${icon("loader-circle")}</span><span>Carregando…</span></div>`
        : b.erro
        ? deNovo(b.erro, () => this._backupsDeNovo())
        : b.available === false
          ? html`<div class="imp-error">${icon("circle-alert")}<span>O app não consegue gravar na pasta do Home Assistant onde ficam os backups. Confira se há espaço livre e reinicie o MemorIA em Configurações › Aplicativos do Home Assistant.</span></div>`
          : !b.backups || !b.backups.length
            ? html`<p class="sheet-note top">Nenhum backup. Toque em Criar backup.</p>`
            : html`<div class="data-list">
                ${b.backups.slice(0, 10).map(
                  (x) => html`<div class="data-item"><div><b>${this._dateTime(x.date)}</b><span title=${x.name}>${size(x.size)} · ${x.name}</span></div>
                    <button class="btn outline sm" @click=${() => this._confirmRestoreBackup(x)}>${icon("archive-restore")}Restaurar</button></div>`,
                )}
              </div>`}
    `;
  }

  _renderVersions() {
    const f = this._form;
    const why = { "antes-de-importar": "antes de importar", "antes-de-restaurar": "antes de restaurar", "antes-de-apagar": "antes de apagar tudo" };
    return html`
      ${this._sheetHead("Versões anteriores")}
      ${f.error
        ? deNovo(f.error, () => (this._setForm({ list: null, error: null }), this._lerVersoes()))
        : f.list == null
          ? html`<div class="imp-loading"><span class="spin">${icon("loader-circle")}</span><span>Carregando…</span></div>`
          : !f.list.length
            ? html`<p class="sheet-note top">Nenhuma versão anterior. A primeira aparece depois que você mudar alguma coisa.</p>`
            : html`<div class="data-list">
                ${f.list.map(
                  (v) => html`<div class="data-item"><div><b>${this._dateTime(v.when)}</b><span>${plural(v.blocks, "bloco", "blocos")} · ${plural(v.pages, "folha", "folhas")} · ${why[v.reason] || "automática"}</span></div>
                    <button class="btn outline sm" @click=${() => this._confirmRestoreVersion(v)}>${icon("archive-restore")}Restaurar</button></div>`,
                )}
              </div>`}
    `;
  }

  _renderConfirm() {
    const f = this._form;
    const ic = f.icon || confirmIc(f.label);
    return html`
      <div class="sheet-head"><h3 class="display">${icon(ic, "sh-ic")}${f.title}</h3></div>
      <p class="confirm-text">${f.text}</p>
      <div class="sheet-actions">
        <button class="btn outline" @click=${() => this._sheetBack()}>${icon("x")}Cancelar</button>
        <button class="btn ${f.danger || /^Apagar/.test(f.label) ? "danger" : "primary"}" @click=${() => f.run()}>${icon(ic)}${f.label}</button>
      </div>
    `;
  }

  _renderCamera() {
    const c = this._cam;
    if (!c) return nothing;
    const n = c.shots.length;
    return html`
      <div class="cam" role="dialog" aria-label=${c.chat || c.folha ? "Tirar foto" : "Digitalizar com IA"}>
        <video playsinline muted autoplay></video>
        ${c.flash ? html`<div class="cam-flash" .key=${c.flash}></div>` : nothing}
        <div class="cam-top">
          <button class="cam-btn" aria-label="Fechar" @click=${() => this._closeCamera()}>${icon("x")}</button>
          <span class="cam-title">${c.chat || c.folha ? "Tirar foto" : "Digitalizar com IA"}</span>
          ${c.torchOk ? html`<button class="cam-btn ${c.torch ? "on" : ""}" aria-label="Lanterna" @click=${() => this._toggleTorch()}>${icon("zap")}</button>` : html`<span class="cam-btn ghost"></span>`}
        </div>
        ${c.status === "error"
          ? html`<div class="cam-msg">
              ${icon("camera")}
              <p>${c.error}</p>
              <button class="btn primary" @click=${() => this._cameraFallback()}>${icon("images")}Escolher foto</button>
            </div>`
          : html`<div class="cam-frame"><i></i><i></i><i></i><i></i></div>
              <p class="cam-hint">${c.status === "starting" ? "Abrindo a câmera…" : n ? `${c.folha ? plural(n, "foto", "fotos") : plural(n, "página", "páginas")}. Fotografe outra ou toque em Pronto.` : c.folha ? "Enquadre e toque no botão" : "Enquadre a anotação e toque no botão"}</p>`}
        <div class="cam-bottom">
          <div class="cam-shots">${c.shots.slice(-3).map((s) => html`<img src=${s.url} alt="" width="44" height="44" decoding="async" />`)}${n > 3 ? html`<span>+${n - 3}</span>` : nothing}</div>
          <button class="cam-shutter" aria-label="Fotografar" ?disabled=${c.status !== "live" || n >= 6} @click=${() => this._shoot()}><span></span></button>
          <button class="cam-done" ?disabled=${!n} @click=${() => this._useShots()}>${icon("check")}Pronto${n ? ` (${n})` : ""}</button>
        </div>
      </div>
    `;
  }

  _renderToast() {
    if (!this._toast) return nothing;
    const t = this._toast;
    return html`<div class="toast ${this._sheet ? "has-sheet" : ""}" role="status">
      <span>${t.text}</span>
      ${t.action
        ? html`<button @click=${() => {
            this._toast = null;
            t.action.run();
          }}>${icon(t.action.icon || (t.action.label === "Desfazer" ? "rotate-ccw" : "chevron-right"))}${t.action.label}</button>`
        : nothing}
    </div>`;
  }
}

if (!customElements.get("memoria-app")) customElements.define("memoria-app", MemoriaApp);

export { MemoriaApp };
