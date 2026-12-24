// Juntar o que duas pessoas escreveram na mesma folha (1.119.0): quem mexeu em linhas diferentes não perde nada, e ninguém
// ganha uma cópia da folha; na mesma linha, o juntar não escolhe (null), e a tela guarda as duas versões. O servidor junta
// ao salvar (store.js, savePage); a tela, a resposta dele com o que foi escrito enquanto ela vinha (frontend/src/salvar.js).
import { checkOf } from "./writing.js";

/** Linhas de um lado × linhas do outro a comparar: acima disto, o pedaço do meio conta como uma mudança só. */
const TETO = 1000000;

/** O começo (o recuo e a caixa) e o texto de uma linha. */
function corpo(linha) {
  const c = checkOf(linha);
  return c ? [linha.slice(0, c.len), linha.slice(c.len)] : ["", linha];
}

/** Uma linha sem nada escrito (vazia, só a caixa ou só o traço da lista). */
const vazia = (linha) => !corpo(linha)[1].replace(/^[\s•\-–*]+/, "").trim();

/** Quanto uma linha é a outra corrigida ou aumentada (0 a 1): as letras iguais no começo e no fim, sobre a menor das duas. */
function parecida(a, b) {
  const [x, y] = [corpo(a)[1], corpo(b)[1]];
  const n = Math.min(x.length, y.length);
  if (!n) return 0;
  let i = 0;
  while (i < n && x[i] === y[i]) i++;
  let j = 0;
  while (j < n - i && x[x.length - 1 - j] === y[y.length - 1 - j]) j++;
  return (i + j) / n;
}
const eAMesma = (a, b) => parecida(a, b) > 0.5;

/**
 * O que mudou de `a` para `b` (listas de linhas), em ordem: [[de, ate, novas]], as linhas de..ate de `a` viraram `novas`
 * (de = ate: linhas novas naquele ponto). Uma mudança por linha sempre que dá: duas caixas vizinhas são duas mudanças.
 */
function mudancas(a, b) {
  const out = [];
  const poe = (de, ate, novas) => {
    const q = ate - de;
    if (!q && !novas.length) return;
    if (q && (novas.length === q || !novas.length)) {
      for (let k = 0; k < q; k++) if (a[de + k] !== novas[k]) out.push([de + k, de + k + 1, novas.slice(k, k + 1)]);
      return;
    }
    // uma linha que mudou e ganhou outras em volta: a mudança é nela, e as outras são linhas novas
    let k = -1;
    if (q === 1) novas.forEach((l, i) => eAMesma(a[de], l) && (k < 0 || parecida(a[de], l) > parecida(a[de], novas[k])) && (k = i));
    if (k < 0) return out.push([de, ate, novas]);
    if (k) out.push([de, de, novas.slice(0, k)]);
    out.push([de, ate, [novas[k]]]);
    if (k + 1 < novas.length) out.push([ate, ate, novas.slice(k + 1)]);
  };
  let ini = 0;
  let fa = a.length;
  let fb = b.length;
  while (ini < fa && ini < fb && a[ini] === b[ini]) ini++;
  while (fa > ini && fb > ini && a[fa - 1] === b[fb - 1]) (fa--, fb--);
  const n = fa - ini;
  const m = fb - ini;
  if (!n || !m || n * m > TETO) {
    poe(ini, fa, b.slice(ini, fb));
    return out;
  }
  // a maior sequência de linhas iguais dos dois lados, contada do fim para o começo
  const w = m + 1;
  const t = new Uint16Array((n + 1) * w);
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--) t[i * w + j] = a[ini + i] === b[ini + j] ? t[(i + 1) * w + j + 1] + 1 : Math.max(t[(i + 1) * w + j], t[i * w + j + 1]);
  let i = 0, j = 0, di = 0, dj = 0;
  while (i < n && j < m) {
    if (a[ini + i] === b[ini + j]) {
      if (i > di || j > dj) poe(ini + di, ini + i, b.slice(ini + dj, ini + j));
      di = ++i;
      dj = ++j;
    } else if (t[(i + 1) * w + j] >= t[i * w + j + 1]) i++;
    else j++;
  }
  poe(ini + di, fa, b.slice(ini + dj, fb));
  return out;
}

/** As linhas novas dos dois no mesmo ponto: primeiro as de quem já salvou, depois as daqui; uma linha igual nas duas, uma vez. */
function asDosDois(dele, meu) {
  const out = [];
  let minhas = [];
  let p = 0;
  const iguaisAte = (q) => {
    if (p >= q) return;
    out.push(...minhas, ...dele.slice(p, q));
    minhas = [];
    p = q;
  };
  for (const [de, ate, novas] of mudancas(dele, meu)) {
    iguaisAte(de);
    out.push(...dele.slice(de, ate));
    p = ate;
    minhas.push(...novas);
  }
  iguaisAte(dele.length);
  return [...out, ...minhas];
}

/** A linha `l` mudada pelos dois: só a caixa de um lado e só o texto do outro cabem juntos; dois textos, não (null). */
function umaLinha(l, meu, dele) {
  const [, cl] = corpo(l);
  const [pm, cm] = corpo(meu);
  const [pd, cd] = corpo(dele);
  if (cm === cl && (cd === cl || eAMesma(l, dele))) return pm + cd;
  if (cd === cl && eAMesma(l, meu)) return pd + cm;
  return null;
}

/** As duas mudanças no mesmo lugar: as linhas que ficam, ou null (a mesma linha, cada um com um texto). */
function asDuas(a, [de, ate, meu], [de2, ate2, dele]) {
  if (de !== de2 || ate !== ate2) return null;
  // linhas novas no mesmo ponto, ou a mesma linha em branco preenchida pelos dois: ficam todas
  if (de === ate || (ate - de === 1 && vazia(a[de]))) return asDosDois(dele, meu);
  if (meu.length === dele.length && meu.every((l, i) => l === dele[i])) return meu;
  if (meu.length === 1 && dele.length === 1) {
    const l = umaLinha(a[de], meu[0], dele[0]);
    return l == null ? null : [l];
  }
  // um tirou a linha e o outro só marcou a caixa dela: ela sai
  const so = !meu.length ? dele : !dele.length ? meu : [];
  return so.length === 1 && corpo(so[0])[1] === corpo(a[de])[1] ? [] : null;
}

/**
 * Os dois textos juntos: `antes` é o texto de onde os dois partiram; `meu` e `dele`, o que cada um deixou. null quando os dois
 * mudaram a mesma linha.
 */
export function juntar(antes, meu, dele) {
  if (meu === dele || antes === dele) return meu;
  if (antes === meu) return dele;
  const a = antes.split("\n");
  const X = mudancas(a, meu.split("\n"));
  const Y = mudancas(a, dele.split("\n"));
  const soNovas = (d) => d[0] === d[1];
  const out = [];
  let p = 0, i = 0, j = 0;
  const copiaAte = (q) => {
    while (p < q) out.push(a[p++]);
  };
  while (i < X.length || j < Y.length) {
    const x = X[i];
    const y = Y[j];
    if (x && y && (soNovas(x) && soNovas(y) ? x[0] === y[0] : x[0] < y[1] && y[0] < x[1])) {
      const ficam = asDuas(a, x, y);
      if (!ficam) return null;
      copiaAte(x[0]);
      out.push(...ficam);
      p = x[1];
      i++;
      j++;
      continue;
    }
    const z = !y || (x && (x[0] < y[0] || (x[0] === y[0] && x[1] < y[1]))) ? X[i++] : Y[j++];
    copiaAte(z[0]);
    out.push(...z[2]);
    p = z[1];
  }
  copiaAte(a.length);
  return out.join("\n");
}

/**
 * Onde fica em `depois` o cursor que estava na letra `pos` de `antes`: na mesma linha, que pode ter mudado de lugar, e depois da
 * mesma letra (o texto chegou de outro aparelho com a pessoa escrevendo).
 */
export function levaCursor(antes, depois, pos) {
  const a = antes.split("\n");
  const b = depois.split("\n");
  let linha = 0;
  let col = Math.max(0, Math.min(pos, antes.length));
  while (col > a[linha].length) col -= a[linha++].length + 1;
  let para = linha;
  for (const [de, ate, novas] of mudancas(a, b)) {
    if (de > linha) break;
    if (ate <= linha) {
      para += novas.length - (ate - de);
      continue;
    }
    // a linha do cursor saiu (ele vai para o começo da que ficou no lugar) ou mudou
    if (!novas.length) {
      col = 0;
      break;
    }
    const k = Math.min(linha - de, novas.length - 1);
    para += k - (linha - de);
    const depoisDoCursor = a[linha].slice(col);
    if (!novas[k].startsWith(a[linha].slice(0, col)) && novas[k].endsWith(depoisDoCursor)) col = novas[k].length - depoisDoCursor.length;
    break;
  }
  if (para >= b.length) return depois.length;
  let ini = 0;
  for (let k = 0; k < para; k++) ini += b[k].length + 1;
  return ini + Math.min(col, b[para].length);
}
