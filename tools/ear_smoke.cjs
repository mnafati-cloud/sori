/* Cartes à l'oreille : son seul → mot écrit → sens, notes, « Pas de son », repli écrit.
   Vraie PWA, état synthétique, vrais MP3. */
const fs=require("node:fs"),path=require("node:path"),http=require("node:http"),vm=require("node:vm");
const assert=require("node:assert/strict"),{chromium}=require("playwright");
const E=require("../docs/engine.js");
const root=path.resolve(__dirname,"../docs"),artifacts=path.resolve("browser-results/ear");
fs.mkdirSync(artifacts,{recursive:true});
const ctx={window:{}};vm.runInNewContext(fs.readFileSync(path.join(root,"data.js"),"utf8"),ctx);
const id=kr=>ctx.window.SEED.items.find(x=>x.kr===kr && x.type==="word").id;
const words=["학교","도서관","가족","배"],ids=words.map(id);
const day=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Seoul"}).format(new Date());
const state=set=>({v:1,freshOk:1,reverseMig:1,adapMig:1,audioCleanMig:1,
  items:Object.fromEntries(ids.map(i=>[i,{s:5,i:20,d:day,ok:8,ko:0,S:20,D:5,l:E.addDays(day,-20)}])),
  set:{...E.DEF_SET,reverse:false,typing:false,images:false,production:false,grade4:false,newPerDay:0,...set},
  sess:{d:day,q:ids,p:0,pen:0}});
const mime={".html":"text/html",".js":"text/javascript",".css":"text/css",".woff2":"font/woff2",".json":"application/json",".png":"image/png",".webp":"image/webp",".mp3":"audio/mpeg"};
const server=http.createServer((req,res)=>{
  let file=path.resolve(root,"."+decodeURIComponent(new URL(req.url,"http://localhost").pathname));
  if(file===root) file=path.join(root,"index.html");
  if(!file.startsWith(root+path.sep)){res.writeHead(403);res.end();return;}
  fs.readFile(file,(err,bytes)=>{if(err){res.writeHead(404);res.end();return;}res.writeHead(200,{"Content-Type":mime[path.extname(file)]||"application/octet-stream"});res.end(bytes);});
});
let browser;const errors=[];
async function open(set={},before){
  const context=await browser.newContext({viewport:{width:412,height:915},isMobile:true,hasTouch:true,timezoneId:"Asia/Seoul",serviceWorkers:"block"});
  if(before) await before(context);
  await context.addInitScript(d=>{if(!localStorage.getItem("sori-state-v1"))localStorage.setItem("sori-state-v1",JSON.stringify(d));},state(set));
  const page=await context.newPage();page.on("pageerror",e=>errors.push(e.message));
  await page.goto("http://127.0.0.1:"+server.address().port+"/");
  await page.locator('#tabs [data-tab="review"]').click();
  await page.locator("#screen .card.center").waitFor();
  return page;
}
const card=page=>page.locator("#screen .card.center");
const settled=page=>page.waitForFunction(()=>!document.body.classList.contains("cooldown"));
const tapCard=async page=>{await settled(page);await card(page).tap({position:{x:20,y:12}});};
const hangul=async page=>/[가-힣]/.test(await page.locator("#screen").innerText());
async function grade(page,name){
  await settled(page);await page.waitForTimeout(220);
  await card(page).evaluate(c=>{c.dataset.old="1";});        // l'ancienne carte reste un instant à l'écran
  await page.getByRole("button",{name}).tap();
  await page.locator("#screen .card.center:not([data-old])").waitFor();
}
(async()=>{
  await new Promise(r=>server.listen(0,"127.0.0.1",r));
  browser=await chromium.launch({headless:true});
  const page=await open();
  // Le son seul : rien d'écrit en coréen, et le bon fichier audio.
  assert.equal(await page.locator(".ear-card").count(),1);
  assert.equal(await hangul(page),false,"the word is not written before the first tap");
  await page.locator(".ear-play").tap();
  await page.waitForFunction(i=>CURAUDIO?.src.endsWith("/audio/"+i+".mp3") && CURAUDIO.currentTime>0,ids[0]);
  assert.equal(await hangul(page),false,"listening again does not reveal the word");
  assert.equal(await page.evaluate(()=>reportCtx().oreille),true);
  for(const width of [320,412]){
    await page.setViewportSize({width,height:740});
    for(const theme of await page.evaluate(()=>SORI_THEMES.list.map(t=>t.id))){
      await page.evaluate(t=>SORI_THEMES.set(t),theme);
      // Mesurer la carte posée : l'entrée animée d'un thème déforme les boîtes.
      await page.evaluate(()=>Promise.all(document.getAnimations().filter(a=>a.effect.getTiming().iterations!==Infinity).map(a=>a.finished.catch(()=>{}))));
      const box=await page.evaluate(()=>{const v=e=>{const r=document.querySelector(e).getBoundingClientRect();return r.width>=44&&r.height>=40&&r.left>=0&&r.right<=innerWidth&&r.bottom<=innerHeight;};
        return [v(".ear-play"),v(".ear-off"),document.documentElement.scrollWidth<=innerWidth];});
      assert.deepEqual(box,[true,true,true],theme+" "+width);
      if(width===412) await page.screenshot({path:path.join(artifacts,"sound-"+theme+".png")});
    }
  }
  const theme=await page.evaluate(()=>{const t=SORI_THEMES.list[0].id;SORI_THEMES.set(t);return t;});
  await page.setViewportSize({width:412,height:915});
  await tapCard(page);
  assert.equal(await page.locator(".ear-word").innerText(),words[0]);
  assert.equal(await page.locator(".btn.g4").count(),0,"no grade before the meaning");
  await page.screenshot({path:path.join(artifacts,"word.png")});
  await tapCard(page);
  await page.locator(".btn.g4").first().waitFor();
  assert.deepEqual(await page.locator(".btn.g4 b").allInnerTexts(),["Encore","Difficile","Bien"],"three grades even with two-button grading");
  await page.screenshot({path:path.join(artifacts,"meaning.png")});
  await grade(page,/^Difficile/);
  const first=await page.evaluate(i=>({log:ST.rlog.at(-1),k:ST.log[todayStr()].k.ear,listen:ST.log[todayStr()].listen,it:ST.items[i]}),ids[0]);
  assert.equal(first.log[4],"ear");assert.equal(first.log[2],2);assert.equal(first.log[7],2);
  assert.equal(first.k.o,1);assert.equal(first.listen,1);assert.equal(first.it.ok,9);assert.ok(first.it.d>day);
  // Annuler rend la carte et son état ; « Bien » espace plus que « Difficile ».
  await page.locator("#undorev").tap();await page.locator(".ear-card").waitFor();
  assert.equal(await page.evaluate(i=>ST.items[i].ok,ids[0]),8);
  await settled(page);await tapCard(page);await tapCard(page);await page.locator(".btn.g4").first().waitFor();
  await grade(page,/^Bien/);
  const good=await page.evaluate(i=>({it:ST.items[i],log:ST.rlog.at(-1)}),ids[0]);
  assert.equal(good.log[2],3);assert.ok(good.it.i>first.it.i);
  // Raté : la carte revient dans la session, à l'écrit ou en production, jamais au son seul.
  await page.locator(".ear-card").waitFor();
  await tapCard(page);await tapCard(page);await page.locator(".btn.g4").first().waitFor();
  await grade(page,/^Encore/);
  assert.equal(await page.evaluate(i=>ST.items[i].ko,ids[1]),1);
  assert.equal(await page.evaluate(i=>earCard(eff(i)),ids[1]),false,"a failed word is not asked by sound again today");
  // Pas de son : la carte devient écrite, en silence, pour toute la session, même rechargée.
  await page.locator(".ear-card").waitFor();
  await page.locator(".ear-off").tap();
  assert.equal(await page.locator(".ear-card").count(),0);
  assert.equal(await page.locator(".big-kr").innerText(),words[2]);
  assert.equal(await page.evaluate(()=>CURAUDIO.paused),true);
  await page.reload();await page.locator('#tabs [data-tab="review"]').click();await card(page).waitFor();
  assert.equal(await page.locator(".big-kr").innerText(),words[2]);
  assert.equal(await page.evaluate(()=>{Q=null;ST.sess=null;render();return EAR_OFF;}),false,"a new session restores listening");
  await page.context().close();
  // Homonyme, son coupé, réglage décoché : toujours à l'écrit.
  const plain=await open();
  assert.equal(await plain.evaluate(i=>earCard(eff(i)),ids[3]),false,"homonyms stay written");
  await plain.locator("#setrev").click();await plain.locator("#earchk").uncheck();await plain.locator("#setclose").click();
  assert.equal(await plain.evaluate(i=>earCard(eff(i)),ids[0]),false);
  assert.equal(await plain.evaluate(()=>JSON.parse(localStorage.getItem("sori-state-v1"))?.set.ear ?? ST.set.ear),false);
  await plain.context().close();
  const muted=await open({mute:true});
  assert.equal(await muted.locator(".ear-card").count(),0);assert.equal(await muted.locator(".big-kr").innerText(),words[0]);
  await muted.context().close();
  // Audio introuvable (hors connexion) : la carte redevient écrite au lieu de bloquer.
  const lost=await open({},c=>c.route("**/audio/*.mp3",r=>r.abort()));
  await lost.locator(".ear-play").tap({timeout:3000}).catch(()=>{});
  await lost.locator(".big-kr").waitFor();
  assert.equal(await lost.locator(".ear-card").count(),0);
  await lost.context().close();
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify({browser:browser.version(),soundOnly:true,themes:6,widths:[320,412],grades:3,undo:true,noSoundSession:true,homonyms:true,muted:true,missingAudio:true,theme,pageErrors:errors}));
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(async()=>{await browser?.close();server.close();});
