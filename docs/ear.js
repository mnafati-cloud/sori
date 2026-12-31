/* Cartes à l'oreille : quels mots peuvent être demandés par le son seul.
   Logique pure, sans DOM ni stockage ; l'écran vit dans app.js (exoEar).
   soundKey() rapproche deux mots qui se PRONONCENT pareil (빛/빗/빚, 같이/가치, 새/세) : le son
   seul ne permet pas de les départager. En cas de doute elle confond trop plutôt que pas assez,
   ce qui retire seulement une carte de l'exercice. */
(function(root){
  "use strict";
  const L="ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ", V="ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ";
  const T=["","ㄱ","ㄲ","ㄳ","ㄴ","ㄵ","ㄶ","ㄷ","ㄹ","ㄺ","ㄻ","ㄼ","ㄽ","ㄾ","ㄿ","ㅀ","ㅁ","ㅂ","ㅄ","ㅅ","ㅆ","ㅇ","ㅈ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ"];
  const SPLIT={"ㄳ":"ㄱㅅ","ㄵ":"ㄴㅈ","ㄶ":"ㄴㅎ","ㄺ":"ㄹㄱ","ㄻ":"ㄹㅁ","ㄼ":"ㄹㅂ","ㄽ":"ㄹㅅ","ㄾ":"ㄹㅌ","ㄿ":"ㄹㅍ","ㅀ":"ㄹㅎ","ㅄ":"ㅂㅅ"};
  const VOWEL={"ㅔ":"ㅐ","ㅖ":"ㅒ","ㅚ":"ㅙ","ㅞ":"ㅙ"};
  const ASPIRE={"ㄱ":"ㅋ","ㄷ":"ㅌ","ㅂ":"ㅍ","ㅈ":"ㅊ"}, TENSE={"ㄱ":"ㄲ","ㄷ":"ㄸ","ㅂ":"ㅃ","ㅅ":"ㅆ","ㅈ":"ㅉ"};
  const CODA={"ㄲ":"ㄱ","ㅋ":"ㄱ","ㄳ":"ㄱ","ㄺ":"ㄱ","ㅅ":"ㄷ","ㅆ":"ㄷ","ㅈ":"ㄷ","ㅊ":"ㄷ","ㅌ":"ㄷ","ㅎ":"ㄷ",
    "ㅍ":"ㅂ","ㅄ":"ㅂ","ㄿ":"ㅂ","ㄼ":"ㄹ","ㄽ":"ㄹ","ㄾ":"ㄹ","ㅀ":"ㄹ","ㄵ":"ㄴ","ㄶ":"ㄴ","ㄻ":"ㅁ"};
  const NASAL={"ㄱ":"ㅇ","ㄷ":"ㄴ","ㅂ":"ㅁ"};
  function soundKey(kr){
    const s=[];
    for(const ch of String(kr).normalize("NFC")){
      const c=ch.charCodeAt(0)-0xac00;
      if(c>=0 && c<11172) s.push([L[Math.floor(c/588)],V[Math.floor(c%588/28)],T[c%28]]);
    }
    s.forEach((x,i)=>{                                   // voyelles confondues à l'oral
      if(x[1]==="ㅢ" && (i>0 || x[0]!=="ㅇ")) x[1]="ㅣ";
      if(x[1]==="ㅖ" && x[0]!=="ㅇ" && x[0]!=="ㄹ") x[1]="ㅔ";
      x[1]=VOWEL[x[1]]||x[1];
    });
    for(let i=0;i<s.length;i++){
      const a=s[i], b=s[i+1];
      if(!b){ a[2]=CODA[a[2]]||a[2]; continue; }
      const parts=SPLIT[a[2]]||a[2], last=parts.slice(-1), first=parts.slice(0,-1);
      if(b[0]==="ㅇ" && last && last!=="ㅇ"){             // liaison
        a[2]=first;
        if(last!=="ㅎ") b[0]=b[1]==="ㅣ" && last==="ㄷ" ? "ㅈ" : b[1]==="ㅣ" && last==="ㅌ" ? "ㅊ"
          : first && last==="ㅅ" ? "ㅆ" : last;
        else if(first){ a[2]=""; b[0]=first; }
        a[2]=CODA[a[2]]||a[2];
        continue;
      }
      if(last==="ㅎ" && ASPIRE[b[0]]){ a[2]=first; b[0]=ASPIRE[b[0]]; continue; }
      if(last==="ㅎ" && b[0]==="ㅅ"){ a[2]=first; b[0]="ㅆ"; continue; }
      if(b[0]==="ㅎ" && last){
        const stop=ASPIRE[last] ? last : CODA[last];
        if(ASPIRE[stop]){                                // 축하 → 추카, 닫히다 → 다치다
          a[2]=CODA[first]||first; b[0]=b[1]==="ㅣ" && last==="ㄷ" ? "ㅊ" : ASPIRE[stop]; continue;
        }
      }
      let coda=CODA[a[2]]||a[2];
      if(NASAL[coda] && b[0]==="ㄹ") b[0]="ㄴ";
      if(NASAL[coda] && (b[0]==="ㄴ" || b[0]==="ㅁ")) coda=NASAL[coda];
      else if(NASAL[coda] && TENSE[b[0]]) b[0]=TENSE[b[0]];
      else if((coda==="ㅁ" || coda==="ㅇ") && b[0]==="ㄹ") b[0]="ㄴ";
      else if((coda==="ㄴ" && b[0]==="ㄹ") || (coda==="ㄹ" && b[0]==="ㄴ")){ coda="ㄹ"; b[0]="ㄹ"; }
      a[2]=coda;
    }
    return s.map(x=>x.join("")).join(".");
  }
  /* ids des cartes dont le son désigne plusieurs cartes du deck */
  function ambiguous(items){
    const by=new Map(), out=new Set();
    for(const it of items){
      const k=soundKey(it.kr);
      if(by.has(k)) by.get(k).push(it.id); else by.set(k,[it.id]);
    }
    for(const ids of by.values()) if(ids.length>1) ids.forEach(id=>out.add(id));
    return out;
  }
  /* Mot bien installé : dernier stade, retenu au moins 4 jours (90 % de réussite en coréen → sens
     sur les sauvegardes, autant qu'à 8-14 jours). Et une rencontre « coréen → sens » sur deux (elles tombent sur les
     compteurs pairs) : stable si l'on quitte et rouvre l'app. */
  function eligible(it){
    return it.type==="word" && !it.rev && !it.enemy && it.stage===5 && !(it.lp>0) &&
      (it.itv||0)>=4 && !(it.S<4) && ((it.ok|0)+(it.ko|0))%4===0;
  }
  const api={soundKey,ambiguous,eligible};
  if(typeof module!=="undefined" && module.exports) module.exports=api;
  else root.SORI_EAR=api;
})(typeof window!=="undefined"?window:globalThis);
