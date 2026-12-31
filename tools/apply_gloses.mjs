/* Applique tools/gloses.json à docs/data.js : la SEULE voie pour corriger la traduction
   française d'une carte (docs/data.js est généré, on ne l'édite jamais à la main).
     node tools/apply_gloses.mjs            applique
     node tools/apply_gloses.mjs --check    vérifie que data.js est à jour (code 1 sinon)
   tools/build_data.py applique le même fichier : une régénération ne perd rien.

   parMot : précisions qui départagent des mots coréens à la traduction identique ; valables
            pour toutes les cartes de ce mot, et prioritaires sur parId.
   parId  : traduction corrigée d'une seule carte (accents, coquilles).
   La traduction sert d'ÉNONCÉ en production : ni hangul ni romanisation dans parMot. */
import fs from "node:fs";
import { fileURLToPath } from "node:url";

export function appliquer(items, gloses){
  const ids = new Set(items.map(it => it.id)), mots = new Set(items.map(it => it.kr));
  for(const id in gloses.parId) if(!ids.has(id)) throw Error("id inconnu : " + id);
  for(const kr in gloses.parMot){
    if(!mots.has(kr)) throw Error("mot inconnu : " + kr);
    if(/[\u1100-\u11ff\u3130-\u318f\uac00-\ud7af]/.test(gloses.parMot[kr])) throw Error("hangul dans la glose de " + kr);
  }
  let n = 0;
  for(const it of items){
    const fr = Object.hasOwn(gloses.parMot, it.kr) ? gloses.parMot[it.kr]
             : Object.hasOwn(gloses.parId, it.id) ? gloses.parId[it.id] : it.fr;
    if(fr !== it.fr){ it.fr = fr; n++; }
  }
  return n;
}

if(process.argv[1] === fileURLToPath(import.meta.url)){
  const DATA = new URL("../docs/data.js", import.meta.url);
  const src = fs.readFileSync(DATA, "utf8"), a = src.indexOf("{"), b = src.lastIndexOf(";");
  const seed = JSON.parse(src.slice(a, b));
  const gloses = JSON.parse(fs.readFileSync(new URL("./gloses.json", import.meta.url), "utf8"));
  const n = appliquer(seed.items, gloses);
  if(process.argv.includes("--check")){
    console.log(n ? `${n} traductions pas à jour : node tools/apply_gloses.mjs` : "traductions à jour");
    process.exit(n ? 1 : 0);
  }
  if(n) fs.writeFileSync(DATA, src.slice(0, a) + JSON.stringify(seed) + src.slice(b));
  console.log(`${n} traductions mises à jour`);
}
