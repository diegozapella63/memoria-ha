// 1.132.0 (a ideia ME-N03, "Foto dentro da folha"): as fotos das folhas, um JPEG por arquivo em /data/fotos. No texto da folha fica
// só a marca «[Foto ab12cd3h]» (lib/links.js), no lugar em que a foto aparece; a tela reduz cada uma antes de mandar. A letra do
// fim diz a forma (h deitada, v em pé, q quadrada): a folha guarda o espaço da foto antes de ela chegar.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fotosDe, FOTO_ID } from "./links.js";

export const MAX_FOTO = 6 * 1024 * 1024; // a tela manda uns 500 KB
const ESPERA = 86400000; // uma foto que nenhuma folha usa sai um dia depois de chegar (o Desfazer, uma folha ainda sem salvar)
const ARQ = /^([a-z0-9]{8})\.jpg$/;

/** {w, h, cores} de um JPEG, pelo cabeçalho; null no que não é um JPEG que a tela e o PDF abrem. */
export function medidaDoJpeg(d) {
  if (!Buffer.isBuffer(d) || d.length < 24 || d[0] !== 0xff || d[1] !== 0xd8) return null;
  let p = 2;
  while (p + 9 < d.length && d[p] === 0xff) {
    const m = d[p + 1];
    if (m >= 0xc0 && m <= 0xc2) {
      const [h, w, cores] = [d.readUInt16BE(p + 5), d.readUInt16BE(p + 7), d[p + 9]];
      return w && h && (cores === 1 || cores === 3) ? { w, h, cores } : null;
    }
    p += m === 0xff ? 1 : 2 + d.readUInt16BE(p + 2);
  }
  return null;
}

const formaDe = ({ w, h }) => (w > h * 1.12 ? "h" : h > w * 1.12 ? "v" : "q");

export class Fotos {
  /** dir: a pasta das fotos; agora: o relógio (os testes trocam). */
  constructor(dir, log, { agora = () => Date.now() } = {}) {
    this.dir = dir;
    this.log = log;
    this.agora = agora;
  }

  caminho(id) {
    return path.join(this.dir, `${id}.jpg`);
  }

  /** Guarda uma foto (os bytes de um JPEG) e devolve o id dela. */
  guardar(d) {
    const t = medidaDoJpeg(d);
    if (!t) throw Object.assign(new Error("O app não abre esse arquivo como foto. Escolha uma foto JPG ou PNG."), { code: "invalid_format" });
    fs.mkdirSync(this.dir, { recursive: true });
    let id;
    do id = `${crypto.randomBytes(4).toString("hex").slice(0, 7)}${formaDe(t)}`;
    while (fs.existsSync(this.caminho(id)));
    this._grava(id, d);
    return id;
  }

  _grava(id, d) {
    const tmp = `${this.caminho(id)}.tmp`;
    try {
      fs.writeFileSync(tmp, d, { mode: 0o600 });
      fs.renameSync(tmp, this.caminho(id));
    } catch (err) {
      fs.rmSync(tmp, { force: true });
      throw err;
    }
  }

  /** Os bytes da foto; null: não está mais guardada. */
  ler(id) {
    try {
      return FOTO_ID.test(id) ? fs.readFileSync(this.caminho(id)) : null;
    } catch (err) {
      return null;
    }
  }

  /** Para o PDF: {w, h, cores, data}, ou null. */
  paraPdf(id) {
    const data = this.ler(id);
    const t = medidaDoJpeg(data);
    return t && { ...t, data };
  }

  /** As fotos das folhas da casa, para o .zip (lib/zip.js): cada uma só é lida na vez dela. */
  doZip(data) {
    const out = [];
    for (const id of new Set(data.pages.flatMap((p) => fotosDe(p.text)))) {
      const st = fs.statSync(this.caminho(id), { throwIfNoEntry: false });
      if (st) out.push({ name: `fotos/${id}.jpg`, path: this.caminho(id), size: st.size });
    }
    return out;
  }

  /** As que vieram num .zip (parseImport): cada uma volta para a pasta, sem trocar as que já estão nela. */
  trazer(fotos = []) {
    for (const { id, ler } of fotos) {
      if (fs.existsSync(this.caminho(id))) continue;
      const d = ler();
      if (!medidaDoJpeg(d)) continue;
      fs.mkdirSync(this.dir, { recursive: true });
      this._grava(id, d);
    }
  }

  /** Tira da pasta as que nenhum destes textos usa (as folhas, os apagados, as versões), se já têm um dia. */
  limpa(textos) {
    try {
      const nomes = fs.existsSync(this.dir) ? fs.readdirSync(this.dir) : [];
      if (!nomes.length) return;
      const usadas = new Set(textos().flatMap(fotosDe));
      for (const nome of nomes) {
        const m = ARQ.exec(nome);
        if ((m && usadas.has(m[1])) || this.agora() - fs.statSync(path.join(this.dir, nome)).mtimeMs < ESPERA) continue;
        fs.rmSync(path.join(this.dir, nome), { force: true });
      }
    } catch (err) {
      this.log.warn(`Fotos: ${err.message}`);
    }
  }
}
