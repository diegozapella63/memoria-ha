// 1.128.0: Importar arquivos de texto (.txt e .md), no servidor e na tela (que mostra antes o que vai entrar): cada arquivo
// vira um bloco e cada título ##, uma folha. O arquivo de texto que o app exporta (data.js toMarkdown) volta com a
// categoria, de quem é, os horários e a data de cada folha. Sem nada do Node: a tela também usa.
import { normTime } from "./schedule.js";
import { linksToText } from "./links.js";
import { CHECK_DONE, CHECK_TODO, dividirTexto, dobrado } from "./writing.js";

const FOLHA_RE = /^## Folha \d+ · (\d{2})\/(\d{2})\/(\d{4}) (\d{2}):(\d{2})(?: · às (.+))?$/;
const DIA_RE = /^(\d{2})\/(\d{2})\/(\d{4})/;
const PERIODOS = { manhã: "manha", tarde: "tarde", noite: "noite" };
const MAX_NOME = 60;

/** O texto de um arquivo (os bytes dele): UTF-8, UTF-16 ou a letra antiga do Windows. null: não é um arquivo de texto. */
export function textoDe(bytes) {
  const b = new Uint8Array(bytes);
  const le = (letra, fatal = false) => new TextDecoder(letra, { fatal }).decode(b);
  let texto;
  if (b[0] === 0xff && b[1] === 0xfe) texto = le("utf-16le");
  else if (b[0] === 0xfe && b[1] === 0xff) texto = le("utf-16be");
  else {
    try {
      texto = le("utf-8", true);
    } catch (e) {
      texto = le("windows-1252");
    }
  }
  return texto.includes("\u0000") ? null : texto;
}

const horas = (s) => [...new Set(String(s || "").split(",").map((t) => normTime(t.trim())).filter(Boolean))].sort();
const data = (dia, mes, ano, h = 0, min = 0) => new Date(+ano, +mes - 1, +dia, +h, +min).getTime() || 0;

/** O começo do arquivo do app: a categoria, de quem é, quando foi arquivado e quando o bloco abre sozinho. */
function cabecalho(linhas) {
  const out = { categoria: "", dono: "", arquivado: 0, periodos: [], horarios: [] };
  for (const l of linhas) {
    const [, campo, valor] = /^(Categoria: |De quem é: |Arquivado em |Abre sozinho: )(.+)$/.exec(l) || [];
    if (campo === "Categoria: ") out.categoria = valor.trim();
    else if (campo === "De quem é: ") out.dono = valor.trim();
    else if (campo === "Arquivado em ") out.arquivado = data(...(DIA_RE.exec(valor) || []).slice(1));
    else if (campo) {
      const partes = valor.split(",").map((x) => x.trim());
      out.periodos = partes.map((x) => PERIODOS[x.replace(/ \(.*$/, "")]).filter(Boolean);
      out.horarios = horas(valor);
    }
  }
  return out;
}

/** As linhas em folhas: antes do primeiro título e uma para cada um. `titulo(linha)` dá o que é a folha dali (ou nada). */
function repartir(linhas, titulo) {
  const out = [{ de: null, linhas: [] }];
  let codigo = false; // entre ```, um ## é parte do texto
  for (const l of linhas) {
    if (/^\s*(```|~~~)/.test(l)) codigo = !codigo;
    const de = codigo ? null : titulo(l);
    if (de) out.push({ de, linhas: [] });
    else out.at(-1).linhas.push(l);
  }
  return out;
}

const semBordas = (linhas) => linhas.join("\n").replace(/^(?:[ \t]*\n)+/, "").trimEnd();

/** Um arquivo: {nome, categoria, dono, arquivado, periodos, horarios, folhas: [{texto, criada, horarios}]}; null: em branco. */
export function lerTexto(arquivo, texto) {
  // 1.132.0: a foto do .md de um backup volta a ser a marca da folha
  const linhas = String(texto || "").replace(/\r\n?/g, "\n").replace(/!\[Foto\]\(\.\.\/fotos\/([a-z0-9]{7}[hvq])\.jpg\)/g, "[Foto $1]").split("\n");
  const primeira = linhas.findIndex((l) => l.trim());
  const nome = primeira < 0 ? null : /^#\s+(.+?)(?:\s+#+)?\s*$/.exec(linhas[primeira]);
  const resto = nome ? linhas.slice(primeira + 1) : linhas;
  let folhas;
  let cab = cabecalho([]);
  if (nome && resto.some((l) => FOLHA_RE.test(l))) {
    const [antes, ...partes] = repartir(resto, (l) => FOLHA_RE.exec(l));
    cab = cabecalho(antes.linhas);
    folhas = partes.map(({ de, linhas: ls }, i) => {
      // entre uma folha e a outra, o app escreve uma linha com ---
      const t = semBordas(ls);
      return { texto: i < partes.length - 1 ? t.replace(/(?:^|\n)---$/, "").trimEnd() : t, criada: data(...de.slice(1, 6)), horarios: horas(de[6]) };
    });
  } else {
    folhas = repartir(resto, (l) => /^##\s+(.+?)(?:\s+#+)?\s*$/.exec(l)).map(({ de, linhas: ls }) => {
      const t = semBordas(ls).replace(/^([ \t]*)[-*+][ \t]+\[([ xX])\][ \t]?/gm, (_, vao, x) => `${vao}${x === " " ? CHECK_TODO : CHECK_DONE} `);
      return { texto: [de ? de[1] : "", t].filter(Boolean).join("\n"), criada: 0, horarios: [] };
    });
  }
  folhas = folhas.filter((f) => f.texto.trim() || f.horarios.length).flatMap((f) => dividirTexto(f.texto).map((p, i) => ({ ...f, texto: p.texto, horarios: i ? [] : f.horarios })));
  if (!folhas.length) return null;
  const doArquivo = String(arquivo || "").replace(/^.*[\\/]/, "").replace(/\.[^.]*$/, "");
  return { nome: linksToText((nome && nome[1].trim()) || doArquivo).replace(/\s+/g, " ").trim().slice(0, MAX_NOME) || "Sem nome", ...cab, folhas };
}

/** Os arquivos ([{nome, texto}]) como vão entrar na casa. Um nome que ela já tem ganha um número: «Mercado 2». */
export function lerTextos(textos, casa) {
  const usados = new Set(casa.blocks.map((b) => dobrado(b.name)));
  const out = [];
  for (const t of textos) {
    const b = t && lerTexto(t.nome, t.texto);
    if (!b) continue;
    const base = b.nome;
    for (let n = 2; usados.has(dobrado(b.nome)); n++) b.nome = `${base.slice(0, MAX_NOME - 1 - String(n).length)} ${n}`;
    usados.add(dobrado(b.nome));
    out.push(b);
  }
  return out;
}
