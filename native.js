// Mac app bridge (Dutch speech recognition, text from photos, Study mode, the ⌃⌥N look-up) and speech recognition on every device.
(()=>{
const H=window.webkit&&webkit.messageHandlers&&webkit.messageHandlers.nl,ON=!!(H&&window.NLMAC);let seq=0;const wait={},evs={};
window.NLNative={_reply(id,r){const w=wait[id];if(!w)return;delete wait[id];clearTimeout(w.t);w.ok(r||{})},
_event(n,d){(evs[n]||[]).slice().forEach(f=>{try{f(d||{})}catch(e){console.error(e)}})},
on(n,f){(evs[n]=evs[n]||[]).push(f);return()=>{evs[n]=(evs[n]||[]).filter(x=>x!==f)}}};
const call=(cmd,args,ms)=>new Promise(ok=>{if(!ON)return ok({ok:false,error:"This works in the Mac app."});const id=++seq;
wait[id]={ok,t:setTimeout(()=>{delete wait[id];ok({ok:false,error:"The Mac app did not answer."})},ms||15000)};
try{H.postMessage({id,cmd,args:args||{}})}catch(e){clearTimeout(wait[id].t);delete wait[id];ok({ok:false,error:String(e.message||e)})}});
window.MAC={on:ON,call,info:null};
if(ON){call("hello").then(r=>{MAC.info=r});
NLNative.on("nav",d=>{if(window.show&&d.v)show(d.v)});
NLNative.on("lookup",d=>{window.nlLookup?nlLookup(d.text||""):typeof toast=="function"&&toast("Update the app files to use look-up.")});
NLNative.on("study",()=>{if(window.studyPage)studyPage()})}
// ---------- speech recognition: Apple's recognizer in the Mac app, the browser's (Safari, Chrome) elsewhere ----------
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let cur=null;
const quiet=()=>{try{window.recStop&&recStop()}catch(e){}try{speechSynthesis.cancel()}catch(e){}};
async function viaMac(o){const r=await call("speech.start",{hints:o.hints||[]},180000);
if(!r.ok)return{text:"",error:r.error||"Speech recognition could not start."};
return new Promise(res=>{const s=r.s,t0=Date.now();let last="",lastT=t0,heard=false,done=false,stopping=false,iv=0,off=null;
const fin=x=>{if(done)return;done=true;off&&off();clearInterval(iv);cur=null;res(x)};
const stop=()=>{if(stopping)return;stopping=true;call("speech.stop");setTimeout(()=>fin({text:last,error:last?"":"I didn't hear anything."}),2500)};
off=NLNative.on("speech",ev=>{if(ev.s!==s)return;if(ev.lv!=null){o.onLevel&&o.onLevel(ev.lv);return}
if(ev.t!=null&&ev.t!==last){last=ev.t;lastT=Date.now();heard=heard||!!ev.t.trim();o.onPartial&&o.onPartial(ev.t)}
if(ev.f)fin({text:ev.t!=null?ev.t:last,words:ev.w||null,alt:ev.alt||[],error:ev.e||""})});
iv=setInterval(()=>{const n=Date.now();if(n-t0>(o.maxMs||15000)||(heard&&n-lastT>(o.silenceMs||1500))||(!heard&&n-t0>(o.startMs||8000)))stop()},200);
cur={stop,cancel:()=>{call("speech.cancel");fin({text:"",error:"",cancelled:true})}}})}
function viaWeb(o){return new Promise(res=>{let r;try{r=new SR()}catch(e){return res({text:"",error:"Speech recognition isn't available in this browser."})}
r.lang="nl-NL";r.interimResults=true;r.continuous=!!o.long;r.maxAlternatives=3;let fin="",mid="",done=false,err="",alts=[],last=Date.now(),heard=false;
const end=()=>{if(done)return;done=true;clearInterval(iv);cur=null;o.onLevel&&o.onLevel(0);res({text:(fin+" "+mid).replace(/\s+/g," ").trim(),alt:alts,error:err})};
r.onresult=e=>{mid="";for(let i=e.resultIndex;i<e.results.length;i++){const x=e.results[i];if(x.isFinal){fin+=" "+x[0].transcript;alts=[...x].map(a=>a.transcript)}else mid+=x[0].transcript}
last=Date.now();heard=true;o.onPartial&&o.onPartial((fin+" "+mid).replace(/\s+/g," ").trim());o.onLevel&&o.onLevel(.5+Math.random()*.4)};
r.onerror=e=>{err=e.error=="no-speech"?"I didn't hear anything.":e.error=="not-allowed"||e.error=="service-not-allowed"?"The microphone or speech recognition is blocked. On iPhone: Settings > Apps > Safari > Microphone, and turn on Dictation in Settings > General > Keyboard.":e.error=="aborted"?"":e.error=="network"?"Speech recognition needs a connection.":"Speech recognition error: "+e.error};
r.onend=end;const t0=Date.now();
const iv=setInterval(()=>{const n=Date.now();if(n-t0>(o.maxMs||15000)||(o.long&&heard&&n-last>(o.silenceMs||1800)))try{r.stop()}catch(e){}},250);
cur={stop:()=>{try{r.stop()}catch(e){}},cancel:()=>{try{r.abort()}catch(e){}}};
try{r.start();o.onLevel&&o.onLevel(.25)}catch(e){err=String(e.message||e);end()}})}
window.ASR={ok:()=>ON||!!SR,kind:()=>ON?"mac":SR?"web":"",busy:()=>!!cur,
listen(o){o=o||{};quiet();if(cur)cur.cancel();return ON?viaMac(o):SR?viaWeb(o):Promise.resolve({text:"",error:"Speech recognition isn't available here. In the Mac app or Safari on iPhone it is."})},
stop(){cur&&cur.stop()},cancel(){cur&&cur.cancel()}};
// ---------- comparing what was said with what was expected ----------
const U=["nul","een","twee","drie","vier","vijf","zes","zeven","acht","negen","tien","elf","twaalf","dertien","veertien","vijftien","zestien","zeventien","achttien","negentien"],
TN=["","","twintig","dertig","veertig","vijftig","zestig","zeventig","tachtig","negentig"];
function nlNum(n){if(n<20)return U[n];if(n<100){const t=Math.floor(n/10),u=n%10;return u?U[u]+"en"+TN[t]:TN[t]}
if(n<1000){const h=Math.floor(n/100),r=n%100;return(h>1?U[h]:"")+"honderd"+(r?nlNum(r):"")}
if(n<10000){const k=Math.floor(n/1000),r=n%1000;return(k>1?nlNum(k):"")+"duizend"+(r?nlNum(r):"")}return String(n)}
const fold=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[’']/g,"'");
// words for comparison: no accents (één = een), digits as Dutch words, no punctuation
window.sayWords=s=>fold(s).replace(/(\d+)[.,:](\d+)/g,"$1 $2").replace(/\d+/g,d=>" "+nlNum(+d)+" ").replace(/[^\p{L}' ]+/gu," ").split(/\s+/).filter(Boolean);
window.nlNum=nlNum;
// per word of the target: 0 heard, 1 close, 2 not heard. Uses the course's sentence aligner when present.
window.sayMatch=(target,heard)=>{const t=sayWords(target),h=sayWords(heard);
if(window.align){const a=align(t,h);return t.map((w,i)=>({w,s:a[i]?(a[i].s=="ok"?0:a[i].s=="close"?1:2):2}))}
return t.map(w=>({w,s:h.includes(w)?0:2}))};
// ---------- the mic button ----------
document.head.append(Object.assign(document.createElement("style"),{textContent:
".mic{flex:none;width:64px;height:64px;border-radius:50%;border:0;background:var(--ac);color:var(--on);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 0 0 calc(var(--lv,0) * 16px) color-mix(in srgb,var(--ac) 22%,transparent);transition:box-shadow .09s linear,background .15s}"+
".mic svg{width:28px;height:28px}.mic.on{background:var(--bad);color:#fff;box-shadow:0 0 0 calc(var(--lv,0) * 16px) color-mix(in srgb,var(--bad) 22%,transparent)}.mic:disabled{opacity:.45;cursor:default}"+
".mic.sm{width:48px;height:48px}.mic.sm svg{width:22px;height:22px}.microw{display:flex;align-items:center;gap:16px;margin:18px 0 6px}.microw .heard{flex:1;min-width:0;font-size:19px;line-height:1.4}.microw .heard:empty::before{content:attr(data-hint);color:var(--mut);font-size:16px}"+
".inmic{display:flex;gap:10px;align-items:center}.inmic input{flex:1;min-width:0}"}));
const MICI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
window.micBtn=(id,sm,label)=>`<button class="mic${sm?" sm":""}" id="${id}" type="button" aria-label="${label||"Speak"}">${MICI}</button>`;
// wires a mic button: tap to talk, tap again to stop. o.out shows live text, o.done(result) gets the result
window.micWire=(btn,o)=>{if(!btn)return;btn.onclick=async()=>{if(btn.classList.contains("on")){ASR.stop();return}
btn.classList.add("on");btn.setAttribute("aria-label","Stop");if(o.out)o.out.textContent="";o.start&&o.start();
const r=await ASR.listen({hints:o.hints,maxMs:o.maxMs,silenceMs:o.silenceMs,long:o.long,onPartial:t=>{if(o.out)o.out.textContent=t},onLevel:v=>btn.style.setProperty("--lv",v.toFixed(2))});
btn.classList.remove("on");btn.style.setProperty("--lv",0);btn.setAttribute("aria-label","Speak");if(!document.body.contains(btn))return;
if(r.error&&typeof toast=="function")toast(r.error);o.done&&o.done(r)}};
// "Answer out loud" in practice sessions: a mic next to the answer box (not for dictation, which trains spelling)
const MICK="nl-mic";window.micOn=()=>{try{return localStorage.getItem(MICK)!="0"}catch(e){return true}};
window.micInput=(inp,kind)=>{if(!inp||!ASR.ok()||!micOn()||kind=="dict"||!inp.parentNode)return;const w=document.createElement("div");w.className="inmic";inp.parentNode.insertBefore(w,inp);w.append(inp);
w.insertAdjacentHTML("beforeend",micBtn("inmic",1,"Say the answer"));const b=w.querySelector(".mic");
micWire(b,{maxMs:9000,silenceMs:1100,start:()=>{inp.value="";inp.placeholder="Listening…"},done:r=>{inp.placeholder="";if(r.text){inp.value=r.text.replace(/[.!?]+$/,"").trim();inp.focus()}}})};
})();
