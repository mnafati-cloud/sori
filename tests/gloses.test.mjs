/* Traductions des cartes : docs/data.js suit tools/gloses.json, et reste lisible. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { appliquer } from "../tools/apply_gloses.mjs";

const lire = f => {
  const s = fs.readFileSync(new URL("../docs/" + f, import.meta.url), "utf8");
  return JSON.parse(s.slice(s.indexOf("{"), s.lastIndexOf(";")));
};
const items = lire("data.js").items, extra = lire("extra.js");
const gloses = JSON.parse(fs.readFileSync(new URL("../tools/gloses.json", import.meta.url), "utf8"));

test("data.js contient toutes les corrections de tools/gloses.json", () => {
  assert.equal(appliquer(structuredClone(items), gloses), 0, "lancer : node tools/apply_gloses.mjs");
});

test("une correction qui vise une carte inexistante ou contient du hangul est refusée", () => {
  const un = [{ id: "a", kr: "가", fr: "x" }];
  assert.throws(() => appliquer(un, { parMot: {}, parId: { b: "y" } }), /id inconnu/);
  assert.throws(() => appliquer(un, { parMot: { "가": "y (가)" }, parId: {} }), /hangul/);
});

test("A1-A2 : deux mots coréens différents n'ont jamais la même traduction", () => {
  const vus = new Map(), doublons = [];
  for(const it of items){
    if(it.type !== "word" || !["A1", "A2"].includes(extra[it.id]?.cefr)) continue;
    const fr = it.fr.trim().toLowerCase(), autre = vus.get(fr);
    if(autre && autre !== it.kr) doublons.push(`${autre} / ${it.kr} : ${it.fr}`);
    vus.set(fr, it.kr);
  }
  assert.deepEqual(doublons, []);
});

test("les mots français courants gardent leurs accents", () => {
  const nu = /(?<![\p{L}'-])(etre|tres|apres|meme|ecole|deja|coreen|etait|hopital|mere|pere|frere|soeur|probleme|cafe|annee|plait|telephone|medicament)(?![\p{L}-])/iu;
  const fautes = [];
  for(const it of items) if(nu.test(it.fr)) fautes.push(it.fr);
  for(const x of Object.values(extra))
    for(const s of [x.exFr, x.note, x.build, ...(x.gl || []), ...(x.words || []).map(w => w[1])])
      if(s && nu.test(s)) fautes.push(s);
  assert.deepEqual(fautes, []);
});
