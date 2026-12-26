// A tela Folhas (1.121.0; antes, no memoria-app.js; o dono aprovou: a tela mostra as folhas, e não os blocos): todas as folhas
// da casa, da que mudou por último para a mais antiga, com a primeira linha do texto, o bloco (o ícone na cor dele) e o dia.
// O Procurar, o Filtros e o Agrupar por valem para as folhas; o Selecionar dos blocos ficou em Blocos › Lista.
// A lista é inteira, sem botão de mostrar mais (o PADROES.md, «O alto das listas»), e uma casa pode ter milhares de folhas:
// as primeiras LEVA linhas são desenhadas na hora, e o resto entra sozinho quando o fim delas chega perto. A conta do alto, o
// Procurar, o Abrir tudo e as setas valem para todas.
import { guard, html, nothing, repeat, staticHtml, unsafeStatic } from "../vendor/lit-all.min.js";
import { ICONS } from "./icons.js";
import { altoFechado } from "./busca.js";
import { colorById, colorVars, local, marcas, plural, writtenAt } from "./util.js";
import { fotosDe, linksToText, semFotos } from "../../memoria/rootfs/app/lib/links.js";
import { achouEm, dobrado, ondeAchou } from "../../memoria/rootfs/app/lib/writing.js";

export const LEVA = 200; // as linhas da primeira vez, e as que entram a cada vez
const FATIA = 20; // as linhas vão em fatias, e o navegador só desenha as que estão perto da tela (o .fatia do CSS)
const POUCAS = 20; // as de um grupo aberto depois das primeiras LEVA: nunca o título sozinho
const PERTO = 1600; // os px que faltam para chegar às que ainda não entraram, para entrarem
const NOME = 150; // as letras de um nome; a primeira linha mais comprida que isso é um parágrafo
const TRECHO = 300; // as do trecho, que mostra até duas linhas da tela

// as escolhas da tela, guardadas no aparelho (o caminho e as chaves são de quando ela se chamava Buscar)
const SEARCH_WHO_KEY = "memoria.buscar.pessoa"; // De quem é: "" quem usa (as dela e as de todos), um nome ou "*"
const SEARCH_CAT_KEY = "memoria.buscar.categoria"; // "" todas, uma categoria ou "sem"
const SEARCH_ARCH_KEY = "memoria.buscar.arquivados";
const SEARCH_FOLD_KEY = "memoria.buscar.filtros"; // o Filtros fechado
const BUSCA_AGRUPAR_KEY = "memoria.buscar.agrupar"; // cat, quem, comodo, equip ou nenhum
const BUSCA_AGRUPAR_FECHADO_KEY = "memoria.buscar.agrupar.fechado";
const BUSCA_GRUPOS_KEY = "memoria.buscar.grupos"; // os grupos fechados

// cada ícone é um modelo só, usado em todas as linhas (com o unsafeSVG, o navegador lê o desenho de novo em cada uma)
const desenhos = {};
const icon = (name, cls = "") =>
  (desenhos[`${name} ${cls}`] ||= staticHtml`<svg class="i ${unsafeStatic(cls)}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${unsafeStatic(ICONS[name] || ICONS.notebook)}</svg>`);

// o que já se leu de cada folha, enquanto ela não muda (a que muda é um objeto novo): com milhares, cada letra do Procurar
// não lê tudo de novo
const lidas = new WeakMap();
function lida(p, k, faz) {
  let l = lidas.get(p);
  if (!l) lidas.set(p, (l = {}));
  return k in l ? l[k] : (l[k] = faz(p.text || ""));
}

/** Uma linha como se lê: os links pelo nome, sem os códigos do negrito e da cor e (1.132.0) sem as fotos. */
const limpa = (linha) => linksToText(semFotos(linha)).replace(/\s+/g, " ").trim();
/** Corta em até n letras, no fim de uma palavra. */
const corta = (s, n) => (s.length <= n ? s : `${s.slice(0, Math.max(s.lastIndexOf(" ", n), 0) || n)}…`);

/** A primeira linha escrita, como se lê, e onde o nome termina nela: no fim; num parágrafo comprido, no fim da primeira frase ou,
 *  sem ponto, de uma palavra. */
const primeiraDe = (p) =>
  lida(p, "primeira", (texto) => {
    const linha = texto.split("\n").reduce((achada, l) => achada || limpa(l), "") || (fotosDe(texto).length ? "Foto" : "");
    if (linha.length <= NOME) return [linha, linha.length];
    const frase = linha.slice(0, NOME + 1).match(/^.{40,}?[.!?…](?=\s)/);
    return [linha, frase ? frase[0].length : Math.max(linha.lastIndexOf(" ", NOME), 0) || NOME];
  });

/** O nome da folha na lista, sempre inteiro ("": em branco). */
export function nomeDe(p) {
  const [linha, fim] = primeiraDe(p);
  return linha.slice(0, fim);
}

/** O que vem depois do nome, numa linha só, com as linhas separadas por « · ». */
const restoDe = (p) =>
  lida(p, "resto", (texto) => {
    const [linha, fim] = primeiraDe(p);
    return [linha.slice(fim).trim(), ...texto.split("\n").map(limpa).filter(Boolean).slice(1)].filter(Boolean).join(" · ");
  });

/** Embaixo do nome: o resto de um parágrafo comprido; procurando, o pedaço da folha com o que se procura (se isso só está no nome
 *  dela ou do bloco, o que vem depois do nome). */
export function trechoDe(p, q) {
  const [linha, fim] = primeiraDe(p);
  if (!q) return corta(linha.slice(fim).trim(), TRECHO);
  const resto = restoDe(p);
  const at = ondeAchou(resto, q, nomeDe(p));
  if (at <= 60) return corta(resto, TRECHO);
  // a partir de uma palavra inteira, perto de 40 letras antes
  return `…${corta(resto.slice(Math.min(at, resto.indexOf(" ", at - 40) + 1)), TRECHO)}`;
}

/** As folhas dos blocos, da que mudou por último para a mais antiga, e as dos arquivados no fim: [{b, p}]. */
export const folhasDe = (blocos, paginas) =>
  blocos
    .flatMap((b) => paginas(b).map((p) => ({ b, p })))
    .sort((x, y) => Number(!!x.b.archived) - Number(!!y.b.archived) || y.p.updated - x.p.updated || y.p.created - x.p.created);

/** O texto da folha como o Procurar o vê. */
const textoDe = (p) => lida(p, "dobrado", dobrado);

/**
 * As folhas com o que se procura: todas as palavras, em qualquer ordem. Antes as que têm a frase como foi escrita, depois as
 * que têm as palavras no texto e, por último, as que só têm com o nome do bloco («mercado leite» acha o leite nas folhas do
 * Mercado); em cada parte, na ordem em que vieram, com as dos arquivados no fim.
 */
export function procura(folhas, q) {
  const frase = dobrado(q);
  if (!frase) return folhas;
  const palavras = frase.split(" ");
  const faltam = new Map(); // de cada bloco, as palavras que o nome dele não tem
  const montes = [[], [], [], [], [], []];
  for (const f of folhas) {
    if (!faltam.has(f.b)) {
      const nome = dobrado(f.b.name);
      faltam.set(f.b, palavras.filter((w) => !nome.includes(w)));
    }
    const texto = textoDe(f.p);
    const falta = faltam.get(f.b);
    const nota = achouEm(texto, frase) || (falta.length < palavras.length && falta.every((w) => texto.includes(w)) ? 0 : -1);
    if (nota >= 0) montes[(f.b.archived ? 3 : 0) + 2 - nota].push(f);
  }
  return montes.flat();
}

/**
 * As linhas de cada grupo aberto que são desenhadas, [ate, de]: do começo até `ate` e de `de` até o fim. De início, as primeiras
 * LEVA da tela; depois, as que a pessoa alcançou (alcance, por grupo). As duas pontas juntas: o grupo inteiro.
 */
export function linhasAVista(grupos, alcance = {}) {
  let resta = LEVA;
  return grupos.map((g) => {
    const n = g.fechado ? 0 : g.folhas.length;
    const [ate = 0, de = n] = alcance[g.id] || [];
    const vai = Math.min(n, Math.max(ate, resta, POUCAS));
    resta = Math.max(0, resta - vai);
    return vai >= de ? [n, n] : [vai, Math.min(de, n)];
  });
}

/** As linhas de [de, ate) em fatias de lugar fixo (de FATIA em FATIA desde o começo da lista): uma que entra não mexe nas outras. */
function fatias(folhas, de, ate) {
  const out = [];
  for (let i = de; i < ate; ) {
    const n = Math.floor(i / FATIA);
    const fim = Math.min(ate, (n + 1) * FATIA);
    out.push({ n, folhas: folhas.slice(i, fim) });
    i = fim;
  }
  return out;
}

/** O texto com o que se procura marcado. */
function grifo(texto, q) {
  const out = [];
  let de = 0;
  for (const [a, b] of q ? marcas(texto, q) : []) {
    if (a > de) out.push(texto.slice(de, a));
    out.push(html`<mark>${texto.slice(a, b)}</mark>`);
    de = b;
  }
  if (de < texto.length) out.push(texto.slice(de));
  return out;
}

export const FolhasMixin = (Base) =>
  class extends Base {
    connectedCallback() {
      super.connectedCallback();
      // antes do teclas.js, que leva o End à última linha desenhada
      this._folhasTecla = this._folhasTecla || ((e) => this._folhasFim(e));
      window.addEventListener("keydown", this._folhasTecla, true);
    }

    disconnectedCallback() {
      clearTimeout(this._folhasLendo);
      window.removeEventListener("keydown", this._folhasTecla, true);
      super.disconnectedCallback();
    }

    _renderSearch() {
      const blocos = this._allBlocks();
      // a casa sem nenhum bloco ou sem nenhuma folha: nada para procurar nem para filtrar
      const vazia = (texto, primeiro) => html`<section class="page">${this._renderHead("Folhas", null)}${this._vazia("file-text", "Nenhuma folha", html`<p>${texto}</p>`, primeiro, true)}</section>`;
      if (!blocos.length) return vazia("Cada folha fica dentro de um bloco. Crie o primeiro.", true);
      if (!this._data.pages.length) return vazia("Toque em Adicionar para escrever a primeira.", false);
      const q = this._query.trim();
      const quem = this._shelfWho(SEARCH_WHO_KEY);
      const comArq = this._comArquivados();
      const cat = this._searchCat();
      const vistos = this._vistos(quem, comArq);
      const daTela = vistos.filter((b) => !cat || (cat === "sem" ? !this._cat(b.category) : b.category === cat));
      const folhas = this._folhasDaTela(daTela, q);
      const ags = this._buscaAgrupar();
      const como = this._buscaComo(ags);
      return html`
        <section class="page">
          ${this._renderHead("Folhas", null)}
          <div class="busca-linha">
            <label class="search-box">
              ${icon("search")}
              <input type="search" placeholder="Procurar" .value=${this._query} @input=${(e) => (this._query = e.target.value)} enterkeyhint="search" aria-label="Procurar nas folhas" /><kbd aria-hidden="true">/</kbd>
              ${this._query ? html`<button class="icon-btn" @click=${() => (this._query = "")} aria-label="Limpar">${icon("x")}</button>` : nothing}
            </label>
            <button type="button" class="dobrar-tudo" data-cabecas=".shelf-grp > .grp-h" data-escopo=".page" data-min="1" hidden></button>
          </div>
          ${this._renderSearchFilters(quem, this._catsFiltro(vistos), cat, comArq, folhas.length ? this._renderBuscaAgrupar(ags, como) : nothing)}
          ${folhas.length
            ? this._renderFolhas(this._folhasGrupos(daTela, folhas, como), folhas.length, q, [como, quem, cat, comArq])
            : q
              ? this._buscaNada("", "", () => (this._query = ""))
              : this._data.pages.every((p) => (this._block(p.block) || { archived: true }).archived)
                ? this._semBlocos("Todas as folhas estão em blocos arquivados.", "Incluir arquivados", "archive", { [SEARCH_ARCH_KEY]: true })
                : this._semBlocos("Nenhuma folha com esses filtros.", "Limpar filtros", "x", { [SEARCH_WHO_KEY]: "*", [SEARCH_CAT_KEY]: "" })}
        </section>
      `;
    }

    /** As folhas dos blocos da tela, na ordem; a mesma lista enquanto nada muda (a tela é desenhada a toda hora). */
    _folhasDaTela(blocos, q) {
      const m = this._folhasMemo;
      const iguais = m && m.data === this._data && m.blocos.length === blocos.length && m.blocos.every((b, i) => b === blocos[i]);
      const todas = iguais ? m.todas : folhasDe(blocos, (b) => this._pagesOf(b.id));
      if (!iguais) this._folhasLe(todas);
      const folhas = iguais && m.q === q ? m.folhas : procura(todas, q);
      this._folhasMemo = { data: this._data, blocos, todas, q, folhas };
      return folhas;
    }

    /** Lê o texto das folhas aos poucos, com a tela livre: a primeira letra do Procurar não espera por milhares. */
    _folhasLe(folhas, de = 0) {
      clearTimeout(this._folhasLendo);
      if (de >= folhas.length) return;
      this._folhasLendo = setTimeout(() => {
        for (const f of folhas.slice(de, de + 300)) textoDe(f.p);
        this._folhasLe(folhas, de + 300);
      }, 20);
    }

    /** As folhas nos grupos do Agrupar por (os de Blocos, na ordem deles), só os que têm alguma; com o Nenhum, um grupo só. */
    _folhasGrupos(blocos, folhas, como) {
      const fechados = new Set(local.get(BUSCA_GRUPOS_KEY, []) || []);
      const grupo = (g) => ({ ...g, id: `${como}:${g.k || "-"}`, fechado: fechados.has(`${como}:${g.k || "-"}`) });
      if (!como) return [{ ...grupo({ k: "", nome: "Folhas", ic: "file-text" }), folhas }];
      const grupos = this._shelfGroups(blocos, como).map((g) => ({ ...grupo(g), folhas: [] }));
      const de = new Map(grupos.flatMap((g) => g.blocks.map((b) => [b.id, g])));
      for (const f of folhas) de.get(f.b.id).folhas.push(f);
      return grupos.filter((g) => g.folhas.length);
    }

    /** A contagem de todas e os grupos, cada um num cartão que fecha pelo título. escolhas: mudou uma, a lista recomeça. */
    _renderFolhas(grupos, total, q, escolhas) {
      const chave = JSON.stringify([q, ...escolhas]);
      if (!this._folhasAlcance || this._folhasAlcance.chave !== chave) this._folhasAlcance = { chave, linhas: {} };
      const vista = linhasAVista(grupos, this._folhasAlcance.linhas);
      const hoje = new Date(this._now);
      // uma fatia só é montada de novo quando uma folha dela, o bloco, a busca, o dia ou o tema mudou
      const fatia = (l) => html`<div class="fatia">${guard([q, this._dark, hoje.toDateString(), ...l.folhas.flatMap((f) => [f.p, f.b])], () => repeat(l.folhas, (f) => f.p.id, (f) => this._linhaFolha(f, q, hoje)))}</div>`;
      return html`<div class="sel-head"><span class="sel-n">${q ? plural(total, "folha encontrada", "folhas encontradas") : plural(total, "folha", "folhas")}</span></div>
        ${repeat(
          grupos,
          (g) => g.id,
          (g, i) => {
            const [ate, de] = vista[i];
            const cv = g.cor ? colorVars(colorById(g.cor) || colorById("grafite"), this._dark) : "";
            return html`<section class="shelf-grp ${g.fechado ? "shut" : ""}" data-grupo=${g.id}>
              <button type="button" class="grp-h" style=${cv} tabindex="-1" aria-expanded=${g.fechado ? "false" : "true"} @click=${(e) => this._dobraGrupo(BUSCA_GRUPOS_KEY, g.id, e.currentTarget)}>
                <span class="tile">${icon(g.ic)}</span><span class="grp-t"><b>${g.nome}</b><span class="grp-n">${plural(g.folhas.length, "folha", "folhas")}</span></span>${icon("chevron-down", "seta")}
              </button>
              ${g.fechado
                ? nothing
                : html`<div class="panel shelf-list" data-resultados>
                    ${repeat(fatias(g.folhas, 0, ate), (l) => l.n, fatia)}
                    ${ate < de ? html`<div class="faltam" data-ate=${ate} data-de=${de}></div>` : nothing}
                    ${repeat(fatias(g.folhas, de, g.folhas.length), (l) => l.n, fatia)}
                  </div>`}
            </section>`;
          },
        )}`;
    }

    _linhaFolha({ b, p }, q, hoje) {
      const nome = nomeDe(p);
      const trecho = trechoDe(p, q);
      return html`<button class="row block-row folha" data-resultado data-folha=${p.id} @click=${(e) => this._abreFolha(b, p, q, e.currentTarget)}>
        <span class="tile" style=${this._cv(b)}>${icon("notebook")}</span>
        <span class="grow">
          <span class="label">${nome ? grifo(nome, q) : "Folha em branco"}</span>
          ${trecho ? html`<span class="hint trecho">${grifo(trecho, q)}</span>` : nothing}
          <span class="hint onde"><span>${grifo(b.name, q)}</span><span> · ${writtenAt(p.updated, hoje)}${b.archived ? " · arquivado" : ""}</span></span>
        </span>
        ${icon("chevron-right", "chev")}
      </button>`;
    }

    /** Abre a folha tocada; achada pela busca, o que se procurou continua marcado nela (o _realcarDepois). */
    _abreFolha(b, p, q, linha) {
      this._achada = q ? p.id : "";
      this._folhasDeixou = { id: p.id, y: linha.getBoundingClientRect().top };
      this._openPage(b.id, p.id);
    }

    /** O Voltar da folha: a linha dela no mesmo lugar da tela (antes, a lista voltava ao começo). */
    async _folhasNoLugar() {
      const antes = this._folhasDeixou;
      this._folhasDeixou = null;
      await this.updateComplete;
      const linha = antes && this.renderRoot.querySelector(`.folha[data-folha="${antes.id}"]`);
      if (!linha) return;
      const poe = () => this.renderRoot.querySelector("main")?.scrollBy({ top: linha.getBoundingClientRect().top - antes.y, behavior: "instant" });
      poe();
      // as fatias perto dela só têm a altura de verdade depois de desenhadas: acerta de novo
      requestAnimationFrame(() => requestAnimationFrame(poe));
    }

    // ---------- o resto da lista entra sozinho (a .faltam marca o lugar das folhas que ainda não entraram)

    /** Depois de cada desenho: vigia as listas que ainda têm folhas por entrar. */
    _folhasVigia() {
      if (this._folhasOlho) this._folhasOlho.disconnect();
      this._folhasOlho = null;
      const faltam = this.renderRoot.querySelectorAll(".faltam");
      if (!faltam.length) return;
      this._folhasOlho = new IntersectionObserver((vistos) => this._folhasPerto(vistos.filter((v) => v.isIntersecting).map((v) => v.target)), {
        root: this.renderRoot.querySelector("main"),
        rootMargin: `${PERTO}px 0px`,
      });
      for (const f of faltam) this._folhasOlho.observe(f);
    }

    /** O lugar das que faltam chegou perto: entram mais LEVA ali. Para quem desce, as seguintes; para quem vem de baixo (o lugar está
     *  acima da tela), as de antes das que já se veem. */
    _folhasPerto(faltam) {
      if (!faltam.length || !this._folhasAlcance) return;
      const main = this.renderRoot.querySelector("main");
      const topo = (el) => el.getBoundingClientRect().top;
      let fica = null;
      for (const f of faltam) {
        const acima = topo(f) < topo(main);
        if (acima) fica = f.nextElementSibling ? f.nextElementSibling.firstElementChild : f.closest(".shelf-grp").nextElementSibling;
        this._folhasEntram(f, acima);
      }
      // o que entra acima da tela não a mexe: o Chrome e o Firefox seguram a rolagem sozinhos; o Safari, não
      if (!fica || CSS.supports("overflow-anchor", "auto")) return;
      const antes = topo(fica);
      this.updateComplete.then(() => main.scrollBy({ top: topo(fica) - antes, behavior: "instant" }));
    }

    /** Mais uma leva de um grupo: no fim do que já entrou do começo ou, com noFim, antes do que já entrou do fim. */
    _folhasEntram(f, noFim) {
      const { ate, de } = f.dataset;
      this._folhasAlcance.linhas[f.closest(".shelf-grp").dataset.grupo] = noFim ? [Number(ate), (Math.ceil(de / LEVA) - 1) * LEVA] : [(Math.floor(ate / LEVA) + 1) * LEVA, Number(de)];
      this.requestUpdate();
    }

    /** O End numa folha da lista vai à última de todas, também com parte da lista por entrar. */
    async _folhasFim(e) {
      const foco = e.key === "End" ? this.renderRoot && this.renderRoot.activeElement : null;
      if (!foco || !foco.matches(".folha")) return;
      const listas = this.renderRoot.querySelectorAll(".shelf-grp:not(.shut)");
      const falta = listas[listas.length - 1].querySelector(".faltam");
      if (!falta) return; // a última lista está inteira: o teclas.js
      e.preventDefault();
      e.stopImmediatePropagation();
      if (!falta.nextElementSibling) this._folhasEntram(falta, true);
      await this.updateComplete;
      const linhas = this.renderRoot.querySelectorAll(".folha");
      linhas[linhas.length - 1].focus();
    }

    // ---------- o Filtros e o Agrupar por

    /** A categoria escolhida em Folhas (guardada à parte da de Blocos). */
    _searchCat() {
      return this._catEscolhida(SEARCH_CAT_KEY, this._vistos(this._shelfWho(SEARCH_WHO_KEY), this._comArquivados()));
    }

    /** O Incluir arquivados, com algum bloco arquivado. */
    _comArquivados() {
      return local.get(SEARCH_ARCH_KEY, false) === true && this._allBlocks().some((b) => b.archived);
    }

    /** O Filtros (De quem é, Categoria e Incluir arquivados, só o que houver para filtrar) e o Agrupar por, num cartão. */
    _renderSearchFilters(quem, cats, cat, comArq, agrupar = nothing) {
      const temArq = this._allBlocks().some((b) => b.archived);
      const filtra = this._whoOn() || cats.length || temArq;
      if (!filtra && agrupar === nothing) return nothing;
      const vale = [this._filtrosVal(quem, cat), comArq ? "Com arquivados" : ""].filter(Boolean).join(", ") || "Todas as folhas";
      return html`<div class="panel alto-lista">${!filtra
        ? nothing
        : this._renderFiltros(
            "filtros",
            SEARCH_FOLD_KEY,
            vale,
            html`${this._renderWhoChips(quem, SEARCH_WHO_KEY)}
              ${this._renderCatChips(cats, cat, SEARCH_CAT_KEY)}
              ${temArq
                ? this._renderArquivados(comArq, () => {
                    this._haptic("light");
                    local.set(SEARCH_ARCH_KEY, !comArq);
                    this.requestUpdate();
                  })
                : nothing}`,
          )}${agrupar}</div>`;
    }

    /** 1.66.0 (o dono, com o print do Buscar: "opção de agrupar por nenhum, categoria ou pessoa, e claro a opção de abrir
     *  tudo/fechar tudo"): a Categoria (com categorias), De quem é (com o Controle por pessoa), o Cômodo e o Equipamento
     *  (com o InventarIA) e, por último, o Nenhum. */
    _buscaAgrupar() {
      return [
        ...(this._catsOn() && this._cats().length ? [["cat", "Categoria", "tag"]] : []),
        ...(this._whoOn() ? [["quem", "De quem é", "user-round"]] : []),
        ...this._invAgrupar(),
        ["nenhum", "Nenhum", "layout-grid"],
      ];
    }

    /** O agrupamento de agora ("": Nenhum): o que o aparelho guardou; de início, o Nenhum, com as mais novas da casa em cima. */
    _buscaComo(ags = this._buscaAgrupar()) {
      const v = local.get(BUSCA_AGRUPAR_KEY, "") || "";
      return v !== "nenhum" && ags.some(([k]) => k === v) ? v : "";
    }

    /** O Agrupar por, com duas escolhas ou mais. */
    _renderBuscaAgrupar(ags, como) {
      if (ags.length < 2) return nothing;
      const shut = altoFechado(local.get(BUSCA_AGRUPAR_FECHADO_KEY));
      const cur = como || "nenhum";
      const nome = ags.find(([k]) => k === cur)[1];
      return html`<div class="agrupar ${shut ? "fechado" : ""}">
        <button type="button" class="agrupar-l" id="buscar-agrupar" tabindex="-1" aria-expanded=${shut ? "false" : "true"} @click=${() => (local.set(BUSCA_AGRUPAR_FECHADO_KEY, !shut), this.requestUpdate())}>${icon("layers", "lbl-ic")}<span>Agrupar por</span>${shut ? html`<span class="agrupar-val">· ${nome}</span>` : nothing}${icon("chevron-down", "seta")}</button>
        ${shut
          ? nothing
          : html`<div class="seg agrupar-seg" role="radiogroup" aria-labelledby="buscar-agrupar" style="--n:${ags.length}">
              ${ags.map(([k, n, ic]) => html`<button type="button" class=${cur === k ? "on" : ""} role="radio" aria-checked=${cur === k ? "true" : "false"} @click=${() => {
                this._haptic("light");
                local.set(BUSCA_AGRUPAR_KEY, k);
                this.requestUpdate();
              }}>${icon(ic)}<span>${n}</span></button>`)}
            </div>`}
      </div>`;
    }
  };
