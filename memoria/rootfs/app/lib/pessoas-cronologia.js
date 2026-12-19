// 1.113.0 (o dono: "igual fizemos nas cores dos comodos, também termos cores para as pessoas e pets e os botões se entenderem
// nessas cores em todos os apps"): as pessoas e os pets da CronologIA com a cor de cada um (Mais › Família de lá), lidos do
// `pessoas` do share/cronologia/integracao.json (CronologIA 1.213.0+) e limpos pelo lib/cor-pessoas.js (o mesmo arquivo da
// CronologIA e do ResolvIA). Sem a CronologIA, ou com uma antiga, ninguém: os botões de pessoa ficam neutros.
import fs from "node:fs";
import path from "node:path";
import { pessoasDaCronologia } from "./cor-pessoas.js";

const GUARDA_MS = 15000; // a CronologIA grava o arquivo quando a Família muda e a cada 15 minutos

export class PessoasCronologia {
  constructor({ shareRoot, now = () => Date.now() }) {
    this.file = path.join(shareRoot, "cronologia", "integracao.json");
    this.now = now;
    this.cache = null;
  }

  /** [{nome, pet, cor}]: as pessoas e os pets de lá, ou [] (lido de novo depois de 15 s). */
  lista() {
    const at = this.now();
    if (this.cache && at - this.cache.at < GUARDA_MS) return this.cache.value;
    let value = [];
    try {
      const j = JSON.parse(fs.readFileSync(this.file, "utf8"));
      if (j && (j.app === "cronologia" || j.app === "CronologIA")) value = pessoasDaCronologia(j);
    } catch (err) {
      /* sem a CronologIA aqui */
    }
    this.cache = { at, value };
    return value;
  }
}
