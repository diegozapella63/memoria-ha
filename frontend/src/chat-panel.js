// Conversa in the MemorIA (like the ResolvIA and the CronologIA): the button beside the microphone, the chat sheet,
// what goes to the AI (the screen, the notebooks and their sheets) and what its cards do (create a sheet in a block,
// add to a sheet), only after a tap. The chat itself is frontend/src/chat.js, the same file as the other apps.
// Mixed into <memoria-app>.
import { html, nothing, unsafeSVG } from "../vendor/lit-all.min.js";
import { ICONS } from "./icons.js";
import { renderChat, chatFiles, chatColados, chatFresh, CHAT_MAX_FILES } from "./chat.js";
import { Recorder, micError, VOICE_RATE, VOICE_MAX_S } from "./voice.js";
import { fold, clip, firstLine, newId } from "./util.js";
import { linksToText } from "../../memoria/rootfs/app/lib/links.js";
import { appendText } from "../../memoria/rootfs/app/lib/writing.js";
import { periodAt, periodTimes, PERIODS } from "../../memoria/rootfs/app/lib/schedule.js";

const icon = (name, cls = "") =>
  html`<svg class="i ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${unsafeSVG(ICONS[name] || ICONS.notebook)}</svg>`;
const SAVE_KEY = "memoria-conversa";
const pad = (n) => String(n).padStart(2, "0");
const ymd = (ms) => {
  const d = new Date(ms);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

export const ChatMixin = (Base) =>
  class extends Base {
    /** {messages, draft, busy, error}: kept while the app is open (and in this tab, across reloads). */
    _chatState() {
      if (!this._chat) {
        let messages = [];
        try {
          messages = JSON.parse(sessionStorage.getItem(SAVE_KEY) || "[]");
        } catch (e) {
          /* private mode */
        }
        this._chat = { messages: Array.isArray(messages) ? messages : [], draft: "", busy: false, error: "", rec: null, files: [] };
      }
      return this._chat;
    }

    _setChat(changes) {
      this._chat = { ...this._chatState(), ...changes };
      if ("messages" in changes) {
        try {
          sessionStorage.setItem(SAVE_KEY, JSON.stringify(this._chat.messages.slice(-30)));
        } catch (e) {
          /* private mode */
        }
      }
      this.requestUpdate();
    }

    /** Beside the microphone (with Usar IA on). */
    _renderChatBtn() {
      if (!this._aiOn() || !this.api || !this.api.chat) return nothing;
      return html`<button class="mic-top chat-top" aria-label="Conversar com a IA" title="Conversar com a IA" @click=${() => this._openChat()}>${icon("message-circle")}<span class="top-lbl">Conversar</span></button>`;
    }

    _openChat() {
      this._haptic("light");
      chatFresh();
      // o Ctrl+V com uma foto ou um PDF na área de transferência anexa como o clipe (o chatColados, do chat.js)
      if (!this._colar) {
        this._colar = (ev) => {
          const c = this._chatState();
          if (this._sheet !== "chat" || c.busy || c.rec) return;
          const l = chatColados(ev);
          if (l) this._chatAddFiles(l);
        };
        document.addEventListener?.("paste", this._colar);
      }
      // o F3 de novo fecha a Conversa (o dono: "quando aperto f3 de novo ele não fecha a conversa, ajustar, para todos os
      // apps"): o teclas.js (igual em todos os apps) abre pelo Conversar e, com uma janela aberta, deixa a tecla passar;
      // aqui, com a Conversa aberta, o mesmo caminho do X dela
      if (!this._f3) {
        this._f3 = (ev) => {
          if (ev.key !== "F3" || ev.shiftKey || ev.ctrlKey || ev.altKey || ev.metaKey || ev.repeat || ev.defaultPrevented || this._sheet !== "chat") return;
          ev.preventDefault();
          ev.stopPropagation();
          this._closeSheet();
        };
        document.addEventListener?.("keydown", this._f3);
      }
      this._openSheet("chat", {});
      this._chatScroll = true;
      this.updateComplete.then(() => {
        const ta = this.renderRoot.querySelector(".chat-input textarea");
        if (ta && window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches) ta.focus();
      });
    }

    _renderChatSheet() {
      const c = this._chatState();
      const v = this._voice || {};
      return renderChat({
        lit: { html, nothing },
        icon,
        app: "memoria", // as perguntas prontas, guardadas no aparelho
        onRedraw: () => this.requestUpdate(),
        messages: c.messages,
        draft: c.draft,
        busy: c.busy,
        error: c.error,
        voice: { ready: !!v.ready && this._micOk(), on: c.rec === "on", starting: c.rec === "starting" },
        examples: this._chatExamples(),
        models: this._chatModels(),
        onDraft: (t) => this._setChat({ draft: t }),
        onSend: (t) => this._chatSend(t),
        onMic: () => this._chatMic(),
        onMicCancel: () => this._chatMicCancel(),
        onAction: (k, j) => this._chatDo(k, j),
        onAll: (k) => this._chatDoAll(k),
        onClear: () => this._setChat({ messages: [], error: "" }),
        onClose: () => this._closeSheet(),
        // 1.26.0: the clip (Tirar foto, Escolher fotos, Escolher arquivo)
        files: c.files || [],
        onAttach: (kind) => this._chatAttach(kind),
        onFileRemove: (i) => this._setChat({ files: (c.files || []).filter((_, j) => j !== i) }),
      });
    }

    /** The clip of the Conversa: the camera of the app (Digitalizar com IA), the gallery or a file (photo or PDF). */
    _chatAttach(kind) {
      if (kind === "camera") return this._openCamera({ chat: true });
      const input = document.createElement("input");
      input.type = "file";
      input.accept = kind === "fotos" ? "image/*" : "image/*,application/pdf";
      // the Home Assistant app on Android drops selections made with multiple: one at a time there
      // 1.100.0 do CorrerIA (o dono: "pode enviar vários arquivos de uma vez e não só um por um"): as fotos e os arquivos
      input.multiple = !this._isHaAndroid();
      input.style.display = "none";
      input.addEventListener("change", () => {
        const list = Array.from(input.files || []);
        input.remove();
        if (list.length) this._chatAddFiles(list);
      });
      document.body.appendChild(input);
      input.click();
    }

    async _chatAddFiles(list) {
      const { files, error } = await chatFiles(list, this._chatState().files || []);
      this._setChat({ files, error });
      this._chatScroll = true;
    }

    /** The photos of the camera (Pronto): already JPG, ready for the AI. */
    _chatAddShots(shots) {
      const cur = this._chatState().files || [];
      const todas = [...cur, ...shots.map((s, i) => ({ nome: `Foto ${cur.length + i + 1}.jpg`, pdf: false, mime: s.mime || "image/jpeg", data: s.data, url: s.url }))];
      this._setChat({ files: todas.slice(0, CHAT_MAX_FILES), error: todas.length > CHAT_MAX_FILES ? `Até ${CHAT_MAX_FILES} arquivos por mensagem.` : "" });
      if (this._sheet !== "chat") this._openChat();
    }

    /** Microphone available (https or the app; not plain http). */
    _micOk() {
      return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
    }

    /** 1.37.0: the questions of the app: the 6 at hand come first, the others are the models of Editar perguntas. */
    _chatPool() {
      // 1.49.1 (o dono: "tem algumas muito específicas"): só perguntas que valem em qualquer casa, sem assuntos inventados
      return [
        "O que abre agora?",
        "O que eu anotei esta semana?",
        "Quais blocos são meus?",
        "Qual foi a última coisa que eu anotei?",
        "O que abre amanhã de manhã?",
        "Procura um telefone nas minhas anotações",
        "O que eu anotei ontem?",
        "Quais folhas têm horário hoje?",
        "Quais blocos abrem à noite?",
        "Lista os blocos por categoria",
        "Quantas folhas tem cada bloco?",
        "Quais blocos estão arquivados?",
        "Escreve um resumo da semana",
        "O que ficou sem marcar nas minhas listas?",
        "Transforma a última folha numa lista de tarefas",
        "Junta as listas das minhas anotações numa só",
        "Quais assuntos aparecem mais nas minhas anotações?",
        "O que eu anotei este mês?",
        "Quais anotações viram tarefas?",
        "Cria uma folha com as ideias desta conversa",
        "O que abre no fim de semana?",
        "Quais blocos são da casa toda?",
        "Resume cada bloco em uma frase",
        "Quais são as anotações mais antigas?",
        "Quais blocos estão parados há mais tempo?",
        "Organiza as anotações desta semana",
      ];
    }

    _chatExamples() {
      const b = this._chatOpenBlock();
      const at = b ? [`Resuma o bloco ${clip(b.name, 24)}`, "O que eu anotei de mais importante?"] : [];
      return [...new Set([...at, ...this._chatPool()])].slice(0, 6);
    }

    /** The 20 models of Editar perguntas: the others of the app, beyond the 6 at hand. */
    _chatModels() {
      const at = this._chatExamples();
      return this._chatPool().filter((t) => !at.includes(t)).slice(0, 20);
    }

    /** The block on screen (its own screen, or the one open in Agora). */
    _chatOpenBlock() {
      const v = this._view();
      if (v.name === "block") return this._block(v.id);
      if (v.name === "now" && this._pad) return this._block(this._pad.block);
      return null;
    }

    /** Where the person is, in words for the AI. */
    _chatScreen() {
      const v = this._view();
      const pagePart = () => {
        if (!this._pad) return "";
        const list = this._pagesOf(this._pad.block);
        const page = this._pad.page !== "new" ? this._page(this._pad.page) : null;
        return page ? `, na folha ${list.indexOf(page) + 1} de ${list.length}` : ", numa folha nova";
      };
      if (v.name === "block") {
        const b = this._block(v.id);
        return b ? `o bloco "${b.name}"${pagePart()}` : "um bloco";
      }
      if (v.name === "now") {
        const b = this._pad && this._block(this._pad.block);
        return b ? `Agora, com o bloco "${b.name}" aberto${pagePart()}` : "Agora (nenhum bloco)";
      }
      if (v.name === "shelf") return "Blocos (a estante com todos os blocos e o Seu dia)";
      if (v.name === "search") return this._query ? `Folhas, procurando "${this._query}"` : "Folhas (a busca nos blocos e nas folhas)";
      if (v.name === "more") return "Mais (o menu: Categorias, Relatório de anotações, Configurações e Sobre)";
      if (v.name === "categorias") return "Mais › Categorias (as categorias dos blocos)";
      if (v.name === "config") return "Mais › Configurações (integrações, dados, aparência e opções)";
      if (v.name === "sobre") return "Mais › Sobre (CorrerIA Code, quem faz o app, os outros apps da família e o GitHub)";
      return "o MemorIA";
    }

    /** The notebooks for the AI: the block on screen first, each sheet with its title and text (links as names), and whose. */
    _chatContext() {
      const open = this._chatOpenBlock();
      const periods = periodTimes(this._data);
      const now = new Date(this._now);
      const min = now.getHours() * 60 + now.getMinutes();
      const per = PERIODS.find((p) => p.id === periodAt(min, periods));
      const { cur } = this._slot();
      const curBlock = cur && cur.entries[0] ? this._block(cur.entries[0].block) : null;
      // 1.37.0: all the blocks, the archived ones too, after the others (before, an archived one only when open)
      const blocks = this._allBlocks().slice();
      blocks.sort((a, b) => Number(b === open) - Number(a === open) || Number(!!a.archived) - Number(!!b.archived));
      return {
        tela: this._chatScreen(),
        // 1.37.0: who uses the app now ("você")
        eu: this._me ? this._me() : "",
        agora: `${per ? per.label.toLowerCase() : ""}${curBlock ? `; o bloco do momento é "${curBlock.name}"` : ""}`,
        blocos: blocks.map((b) => {
          const pages = this._pagesOf(b.id);
          // 1.105.0: com Usar categorias desligado, a Conversa não manda a categoria
          const cat = this._catsOn() ? this._cat(b.category) : null;
          return {
            id: b.id,
            nome: b.name,
            categoria: cat ? cat.name : "",
            dono: b.owner || "",
            abre: this._whenParts(b, false)
              .map((p) => (p.icon === "clock" ? `às ${p.label}` : `${p.label.toLowerCase()} (${p.time})`))
              .join(", ")
              .replace(/^(.)/, (x) => (x ? `abre ${x}` : x)),
            aberto: b === open,
            arquivado: !!b.archived,
            total: pages.length,
            // 1.37.0: more sheets of each block (30; the open one 60; an archived one 10)
            folhas: pages.slice(-(b === open ? 60 : b.archived ? 10 : 30)).map((p) => ({
              n: pages.indexOf(p) + 1,
              titulo: firstLine(linksToText(p.text)),
              texto: linksToText(p.text, { domain: true }),
              escrita: ymd(p.created),
              horarios: (p.times || []).join(", "),
            })),
          };
        }),
      };
    }

    async _chatSend(text) {
      const c = this._chatState();
      if (c.busy) return;
      const files = c.files || [];
      const mine = files.length ? { role: "user", text, anexos: files.map((f) => f.nome) } : { role: "user", text };
      const messages = [...c.messages, mine];
      this._setChat({ messages, draft: "", busy: true, error: "", files: [] });
      this._chatScroll = true;
      try {
        // the names of the files stay in the conversation; the files go only with this message
        const out = await this.api.chat(
          messages.map((m) => ({ role: m.role, text: m.text || (m.actions || []).map((a) => a.label).join("; "), ...(m.anexos ? { anexos: m.anexos } : {}) })),
          this._chatContext(),
          files.map((f) => ({ data: f.data, mime: f.mime, nome: f.nome })),
        );
        for (const f of files) if (f.url) URL.revokeObjectURL(f.url);
        const actions = (out.actions || []).map((a) => ({ ...a, label: this._chatLabel(a), icon: a.tipo === "acrescentar" ? "list-plus" : "notebook-pen", state: "todo" }));
        this._setChat({ messages: [...this._chatState().messages, { role: "ia", text: out.reply || "", actions }], busy: false });
      } catch (err) {
        // the files come back, to send again
        this._setChat({ busy: false, error: err.message || "A IA não respondeu. Tente de novo.", ...(files.length ? { files, messages: this._chatState().messages.filter((m) => m !== mine) } : {}) });
      }
      this._chatScroll = true;
    }

    _chatLabel(a) {
      const what = clip(firstLine(linksToText(a.texto)) || "", 50);
      if (a.tipo === "acrescentar") return `Acrescentar "${what}" na folha ${a.folha} de ${clip(a.nome, 24)}`;
      return `Criar folha "${what}" em ${clip(a.nome, 24)}`;
    }

    _setAction(k, j, changes) {
      const messages = this._chatState().messages.map((m, n) => (n === k ? { ...m, actions: m.actions.map((a, i) => (i === j ? { ...a, ...changes } : a)) } : m));
      this._setChat({ messages });
    }

    /** One card's button: creates the sheet or adds to it, as writing on the screen would. */
    async _chatDo(k, j) {
      const a = ((this._chatState().messages[k] || {}).actions || [])[j];
      if (!a || a.state === "done" || a.state === "doing") return;
      this._setAction(k, j, { state: "doing", note: "" });
      const b = this._block(a.bloco);
      let ok = false;
      let note = "";
      if (!b) note = "Esse bloco não existe mais.";
      else if (a.tipo === "criar") {
        const now = Date.now();
        const page = { id: newId(), block: b.id, text: a.texto, times: [], created: now, updated: now };
        this._putPage(page);
        this._queueSave(page.id, 0);
        ok = true;
      } else {
        const page = this._pagesOf(b.id)[a.folha - 1];
        if (!page || fold(firstLine(linksToText(page.text))) !== fold(a.titulo)) note = "Essa folha mudou. Peça de novo.";
        else {
          this._putPage({ ...page, text: appendText(page.text, a.texto) });
          this._queueSave(page.id, 0);
          ok = true;
        }
      }
      this._setAction(k, j, { state: ok ? "done" : "failed", note: ok ? "" : note || "Não deu certo." });
      if (ok) this._haptic("success");
    }

    async _chatDoAll(k) {
      const acts = (this._chatState().messages[k] || {}).actions || [];
      for (let j = 0; j < acts.length; j++) if (acts[j].state !== "done") await this._chatDo(k, j);
    }

    /** The microphone of the chat: talk, then what was understood is sent. */
    async _chatMic() {
      const c = this._chatState();
      if (c.rec === "on") {
        const rec = this._chatRec;
        this._chatRec = null;
        clearTimeout(this._chatRecTimer);
        if (!rec) return this._setChat({ rec: null });
        const pcm = rec.stop();
        this._setChat({ rec: null });
        if (pcm.length < VOICE_RATE * 0.4) return this._setChat({ error: "Não ouvi nada. Toque no microfone e fale." });
        this._setChat({ busy: true, error: "" });
        try {
          const r = await this.api.voiceText(pcm);
          this._setChat({ busy: false });
          if (r && r.text) this._chatSend(r.text);
        } catch (err) {
          this._setChat({ busy: false, error: err.message || "Não consegui transcrever." });
        }
        return;
      }
      if (c.rec) return;
      const rec = new Recorder(() => {});
      this._chatRec = rec;
      this._setChat({ rec: "starting", error: "" });
      try {
        await rec.start();
      } catch (err) {
        rec.cancel();
        this._chatRec = null;
        return this._setChat({ rec: null, error: micError(err) });
      }
      if (this._chatRec !== rec) return rec.cancel();
      this._setChat({ rec: "on" });
      this._chatRecTimer = setTimeout(() => this._chatState().rec === "on" && this._chatMic(), VOICE_MAX_S * 1000);
    }

    /** Cancelar while listening: the microphone stops and nothing is transcribed or sent. */
    _chatMicCancel() {
      clearTimeout(this._chatRecTimer);
      if (this._chatRec) this._chatRec.cancel();
      this._chatRec = null;
      this._setChat({ rec: null, error: "" });
    }

    /** Leaving the chat stops the microphone. */
    _chatStop() {
      clearTimeout(this._chatRecTimer);
      if (this._chatRec) this._chatRec.cancel();
      this._chatRec = null;
      if (this._chat && this._chat.rec) this._chat = { ...this._chat, rec: null };
    }

    /** After each render: the chat scrolls to the newest message. */
    _chatAfterRender() {
      if (!this._chatScroll || this._sheet !== "chat") return;
      this._chatScroll = false;
      const log = this.renderRoot.querySelector(".chat-log");
      if (log) log.scrollTop = log.scrollHeight;
    }
  };
