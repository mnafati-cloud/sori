/* Cartes à l'oreille : prononciation, mots ambigus, choix des cartes. */
import test from "node:test";
import assert from "node:assert/strict";
import EAR from "../docs/ear.js";
const { soundKey, ambiguous, eligible } = EAR;

test("les mots qui se prononcent pareil ont la même clé", () => {
  for(const [a, b] of [["배","배"],["빛","빗"],["빗","빚"],["같이","가치"],["거름","걸음"],["반드시","반듯이"],
    ["부치다","붙이다"],["시키다","식히다"],["새","세"],["개","게"],["왜","외"],["낫","낮"],["다치다","닫히다"],
    ["축하","추카"],["국물","궁물"],["학교","학꾜"],["신라","실라"],["좋다","조타"],["입니다","임니다"],["괜찮아","괜차나"],
    ["희망","히망"],["시계","시게"],["없어","업써"],["읽어","일거"],["독립","동닙"]])
    assert.equal(soundKey(a), soundKey(b), `${a} / ${b}`);
});

test("les mots distincts à l'oreille gardent des clés différentes", () => {
  for(const [a, b] of [["불","풀"],["달","딸"],["방","빵"],["사다","싸다"],["자다","차다"],["물","문"],["밤","방"],
    ["어머니","아버지"],["거리","고리"],["말","발"],["아이","아이다"]])
    assert.notEqual(soundKey(a), soundKey(b), `${a} / ${b}`);
});

test("ambiguous retient toutes les cartes d'un même son, et elles seules", () => {
  const set = ambiguous([{id:"1",kr:"배"},{id:"2",kr:"배"},{id:"3",kr:"빛"},{id:"4",kr:"빗"},{id:"5",kr:"학교"}]);
  assert.deepEqual([...set].sort(), ["1","2","3","4"]);
});

test("seuls les mots bien connus passent à l'oreille, une rencontre sur quatre", () => {
  const ok = {type:"word", stage:5, itv:20, S:20, ok:7, ko:1, lp:0};
  assert.equal(eligible(ok), true);
  assert.equal(eligible({...ok, S:undefined}), true, "carte sans stabilité FSRS (mode Classique)");
  for(const change of [{type:"phrase"},{stage:4},{itv:3},{S:3.9},{lp:1},{enemy:true},{rev:true},{ok:8},{ok:9},{ok:10}])
    assert.equal(eligible({...ok, ...change}), false, JSON.stringify(change));
});
