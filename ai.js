// AI teacher. Mac app: the local server (a model on this Mac first, the one cloud service you chose only as a last resort).
// Phone: an optional Supabase function of your own, so no API key ever sits in the app. Without AI everything still works,
// with the course's own checks and model answers. Every AI reply is checked for shape and shown as plain text, never as HTML.
(()=>{
const LOCAL=/^(localhost|127\.0\.0\.1)$/.test(location.hostname),PK="nl-ai-phone",LVK="nl-level";
const LV=["A1","A2","B1","B2","C1"];
const lsg=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}},lss=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
const pcfg=()=>{try{return JSON.parse(lsg(PK,"{}"))||{}}catch(e){return{}}};
const sb=()=>{try{return JSON.parse(lsg("nl-sb","{}"))||{}}catch(e){return{}}};
const fnUrl=()=>{const c=pcfg();if(c.url)return c.url;const s=sb();return s.url?s.url.replace(/\/+$/,"")+"/functions/v1/nl-ai":""};
let ST=null,STT=0;
async function status(force){
if(!LOCAL){const c=pcfg();ST={where:"phone",ready:!!(fnUrl()&&c.pass),label:"your Supabase function"};return ST}
if(!force&&ST&&Date.now()-STT<20000)return ST;
try{const r=await fetch("api/ai/status",{cache:"no-store"});if(!r.ok)throw 0;const j=await r.json();
const cloud=!!(j.cloud&&j.keys&&j.keys[j.cloud]),local=!!(j.local&&j.local.models&&j.local.models.length);
ST={where:"mac",j,local,cloud,ready:(j.mode!="cloud"&&local)||(j.mode!="local"&&cloud)||(j.mode=="cloud"&&local)}}
catch(e){ST={where:"mac",ready:false,err:"The Mac app's server is not answering. Reopen Nederlands."}}
STT=Date.now();return ST}
const xjson=t=>{t=String(t||"").replace(/<think>[\s\S]*?<\/think>/g,"").trim().replace(/^```(?:json)?\s*/,"").replace(/\s*```$/,"");
for(const s of[t,t.slice(t.indexOf("{"),t.lastIndexOf("}")+1)])try{if(s)return JSON.parse(s)}catch(e){}return null};
// o: {system, messages | prompt, json, max, temp, timeout}. Always resolves to {ok, text, data, via, error}
async function ask(o){const body={system:o.system||sys(),messages:o.messages||[{role:"user",content:o.prompt||""}],json:!!o.json,max:o.max||700,temp:o.temp==null?.4:o.temp};
const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),o.timeout||(LOCAL?260000:90000));
try{let r;
if(LOCAL)r=await fetch("api/ai/chat",{method:"POST",headers:{"Content-Type":"application/json","X-NL":"1"},body:JSON.stringify(body),signal:ctl.signal});
else{const c=pcfg(),u=fnUrl(),k=sb().key||"";if(!u||!c.pass)return{ok:false,error:"The AI teacher is not set up on this device. See Settings > AI teacher."};
const h={"Content-Type":"application/json","x-nl-pass":c.pass};if(k){h.apikey=k;if(/^eyJ/.test(k))h.Authorization="Bearer "+k}
r=await fetch(u,{method:"POST",headers:h,body:JSON.stringify(body),signal:ctl.signal})}
const j=await r.json().catch(()=>null);
if(!j)return{ok:false,error:"The AI teacher sent no answer (error "+r.status+")."};
if(!j.ok)return{ok:false,error:j.error||"The AI teacher could not answer.",tried:j.tried||[]};
if(o.json&&j.data==null)j.data=xjson(j.text);
if(o.json&&(j.data==null||typeof j.data!="object"))return{ok:false,error:"The answer came back in the wrong format. Try again."};
return j}
catch(e){return{ok:false,error:e.name=="AbortError"?"The AI teacher took too long. Try again, or pick a smaller model in Settings.":"The AI teacher could not be reached."}}
finally{clearTimeout(tm)}}
// ---------- what the teacher knows about the learner ----------
const lvOf=i=>{let l="A1";for(const u of window.UNITS||[]){if(u[1]>i)break;const m=u[0].match(/^(A1|A2|B1|B2|C1|C2)\b/);if(m)l=m[1]}return l};
function level(){const o=lsg(LVK,"");if(LV.includes(o))return o;let i=0;while(i<W.length&&S.c[i])i++;return i>=W.length?"C1":lvOf(i)}
const bare=w=>w.replace(/^(de|het|een) /,"").replace(/\s*\(.*?\)\s*/g,"").trim();
function knownWords(n){const ids=Object.keys(S.c).map(Number).filter(i=>W[i]&&S.c[i].b>=2).sort((a,b)=>(S.c[b].u||0)-(S.c[a].u||0)),out=[],seen=new Set();
for(const i of ids){const w=bare(W[i][0]);if(w&&!seen.has(w)){seen.add(w);out.push(w)}if(out.length>=n)break}return out}
const MK={v2:"word order (verb in place 2)",sub:"word order in clauses (verb at the end)",present:"verb endings",tobe:"zijn and hebben",dehet:"de or het",adjective:"adjective endings (-e)",plural:"plurals",spelling:"spelling",perfect:"the perfect tense",separable:"separable verbs",nietgeen:"niet or geen",pronouns:"pronouns",possessive:"possessives",modal:"modal verbs",prep:"prepositions",vocab:"word choice",questions:"questions",compare:"comparing"};
window.MKNAME=MK;
function topMistakes(n){const m=S.mk||{},t=T();return Object.keys(m).map(k=>[k,(m[k].r||[]).filter(x=>t-x[0]<=30).reduce((a,x)=>a+x[1],0)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,n)}
function prof(){const g=(typeof gG=="function"?gG():{}),gram=(typeof GT!="undefined"?GT:[]).filter(t=>g[t.id]).map(t=>t.t);
return{lv:level(),words:knownWords(LOCAL?320:220),gram,mist:topMistakes(5).map(x=>MK[x[0]]||x[0])}}
function sys(extra){const p=prof();
return`You are an experienced, warm and precise teacher of Dutch as a second language (NT2). Your student is an adult English speaker who lives in the Netherlands and wants to speak proper Dutch.
Teach standard Dutch as it is spoken in the Netherlands, the way a good professional course does.
Student level: ${p.lv} (CEFR).${p.words.length?`\nWords the student knows: ${p.words.join(", ")}.`:""}${p.gram.length?`\nGrammar the student has covered: ${p.gram.join("; ")}.`:""}${p.mist.length?`\nThe student's most frequent mistakes lately: ${p.mist.join("; ")}.`:""}
Rules:
- Every Dutch sentence you write must suit level ${p.lv}: mostly words the student knows and grammar they have covered. Keep new words few and simple.
- Explain in short, plain English. Give rules the student can reuse, with one example.
- Be correct. Never invent a rule. If something is informal, optional or regional, say so.
- Accept every correct answer, also when it differs from a model answer. Only correct real mistakes; mention style only when it matters.
- No markdown, no emoji.${extra?"\n"+extra:""}`}
// ---------- shapes the replies must have ----------
const str=(x,n)=>typeof x=="string"?x.trim().slice(0,n||600):"",arr=(x,n)=>Array.isArray(x)?x.slice(0,n||20):[];
const TYPES=["word order","verb form","de or het","adjective ending","plural","spelling","preposition","separable verb","perfect tense","negation","pronoun","word choice","other"];
const TYPEKEY={"word order":"v2","verb form":"present","de or het":"dehet","adjective ending":"adjective","plural":"plural","spelling":"spelling","preposition":"prep","separable verb":"separable","perfect tense":"perfect","negation":"nietgeen","pronoun":"pronouns","word choice":"vocab"};
function fixShape(d){d=d||{};const v=["correct","almost","wrong"].includes(d.verdict)?d.verdict:"almost";
return{verdict:v,corrected:str(d.corrected,500),natural:str(d.natural,500),praise:str(d.praise,300),tip:str(d.tip,400),
errors:arr(d.errors,8).map(e=>({type:TYPES.includes(e&&e.type)?e.type:"other",wrong:str(e&&e.wrong,120),right:str(e&&e.right,120),why:str(e&&e.why,300)})).filter(e=>e.why||e.right),
scores:d.scores&&typeof d.scores=="object"?Object.fromEntries(["task","grammar","words","flow"].map(k=>[k,Math.max(0,Math.min(4,Math.round(+d.scores[k]||0)))])):null,comment:str(d.comment,700)}}
const FIXJSON=`Reply with JSON only, in this shape:
{"verdict":"correct"|"almost"|"wrong","corrected":"the student's text with only the real mistakes fixed (same as theirs if correct)","errors":[{"type":one of ${JSON.stringify(TYPES)},"wrong":"the wrong part","right":"the fixed part","why":"the rule, in one short sentence"}],"natural":"how a Dutch speaker would naturally say it, or empty if theirs is already natural","praise":"one short sentence about what was good","tip":"one rule to remember, or empty"}
"almost" means understandable with small mistakes. Use [] when there are no mistakes.`;
// The learner's own text, checked like a teacher would. task: what they were asked to do
async function check(task,text,model,extra){const r=await ask({system:sys(extra),json:true,max:900,temp:.2,
prompt:`Task given to the student: ${task}\n${model?`A model answer (one of many possible correct answers): ${model}\n`:""}The student wrote: ${text}\n\n${FIXJSON}`});
if(!r.ok)return r;const d=fixShape(r.data);d.errors.forEach(e=>{const k=TYPEKEY[e.type];if(k&&window.mkLog)mkLog(k,e.wrong&&e.right?e.wrong+" → "+e.right:"")});return{ok:true,d,via:r.via}}
// HTML for a check result. Everything is escaped
function fixHTML(d,said){const e=esc;const lab={correct:"Correct",almost:"Almost",wrong:"Not quite"}[d.verdict],cls=d.verdict=="wrong"?"bad":"ok";
return`<div class="fb ${cls}">${lab}</div>${d.praise?`<p style="margin:10px 0 0">${e(d.praise)}</p>`:""}${d.verdict!="correct"&&d.corrected?`<div class="yw"><span class="tag">Corrected</span> ${e(d.corrected)}</div>`:""}
${d.errors.length?`<div class="aierr">${d.errors.map(x=>`<div>${x.wrong||x.right?`<b>${e(x.wrong||"…")}</b> → <b>${e(x.right||"…")}</b>`:""}<span class="mut"> · ${e(x.type)}</span>${x.why?`<p>${e(x.why)}</p>`:""}</div>`).join("")}</div>`:""}
${d.natural&&d.natural!=d.corrected?`<div class="yw"><span class="tag">Natural</span> ${e(d.natural)}</div>`:""}${d.tip?`<p class="gnote" style="margin-top:12px">${e(d.tip)}</p>`:""}`}
document.head.append(Object.assign(document.createElement("style"),{textContent:".aierr{margin-top:12px}.aierr>div{padding:10px 0;border-top:1px solid var(--line)}.aierr p{margin:4px 0 0;font-size:16px}.aibusy{display:flex;gap:10px;align-items:center;color:var(--mut);font-size:16px;margin:14px 0}.aibusy i{width:16px;height:16px;border-radius:50%;border:2px solid var(--line);border-top-color:var(--ac);animation:aisp 0.8s linear infinite}@keyframes aisp{to{transform:rotate(360deg)}}.aivia{font-size:13px;color:var(--mut);margin-top:10px}"}));
const busy=(t)=>`<div class="aibusy"><i></i><span>${t||"Your teacher is thinking…"}</span></div>`;
const via=v=>v?`<div class="aivia">Answered by ${esc(v)}</div>`:"";
const errHTML=r=>`<p class="mut" style="margin-top:12px">${esc(r.error||"The AI teacher could not answer.")}${r.tried&&r.tried.length?"<br><small>"+r.tried.map(x=>esc(x)).join("<br>")+"</small>":""}</p>`;
window.AI={status,ask,sys,prof,level,check,fixHTML,fixShape,FIXJSON,TYPES,TYPEKEY,busy,via,errHTML,xjson,str,arr,knownWords,LOCAL,ready:()=>!!(ST&&ST.ready),lvOf};
status();
// ---------- mistake profile: what goes wrong, by topic, over the last weeks ----------
window.mkLog=(k,ex)=>{if(!k)return;S.mk=S.mk||{};const t=T(),o=S.mk[k]=S.mk[k]||{r:[],ex:[]};const last=o.r[o.r.length-1];
if(last&&last[0]==t)last[1]++;else o.r.push([t,1]);o.r=o.r.filter(x=>t-x[0]<=60).slice(-40);if(ex){o.ex=[ex,...(o.ex||[]).filter(x=>x!=ex)].slice(0,4)}o.u=Date.now()};
// ---------- settings: AI teacher, your level, speaking, Study mode ----------
const E=s=>esc(s==null?"":s);
async function paintAI(){if(!$("app")||!document.querySelector("#app h2")||!/Settings/.test(document.querySelector("#app h2").textContent))return;
let box=$("aiset");if(!box){app.insertAdjacentHTML("beforeend",`<div id="aiset"></div>`);box=$("aiset")}
const lv=lsg(LVK,""),st=await status(true);if(!$("aiset"))return;
const lvh=`<h3>Your level</h3><div class="seg" id="lvseg">${["","A1","A2","B1","B2","C1"].map(x=>`<button data-lv="${x}"${x==lv?' class="on"':""}>${x||"Auto"}</button>`).join("")}</div><p class="mut" style="margin:10px 0 0">The teacher writes at this level. Auto follows the course: now ${level()}.</p>`;
const spk=`<h3>Speaking</h3>${window.ASR&&ASR.ok()?`<div class="seg" id="micseg"><button data-mic="1"${micOn()?' class="on"':""}>Answer out loud</button><button data-mic="0"${micOn()?"":' class="on"'}>Type only</button></div><p class="mut" style="margin:10px 0 0">${ASR.kind()=="mac"?"Apple's Dutch speech recognition, on this Mac when the Dutch dictation model is installed (System Settings > Keyboard > Dictation > add Nederlands).":"Your browser's Dutch speech recognition. On iPhone it needs Dictation turned on."} A mic appears next to answers in practice.</p>`:`<p class="mut">Speech recognition isn't available here. It works in the Mac app and in Safari on iPhone.</p>`}`;
let aih="";
if(st.where=="phone"){const c=pcfg();aih=`<h3>AI teacher on this device</h3><p class="mut">Optional. It uses a small function in your own Supabase project, so no API key is stored on the phone. Setup steps are in SETUP.md, part E.</p><input id="aiu" placeholder="Function URL" value="${E(c.url||fnUrl())}" autocomplete="off" autocapitalize="off" spellcheck="false"><input id="aip" placeholder="Passcode" value="${E(c.pass||"")}" type="password" autocomplete="off"><button class="ghost" id="ais">Save and test</button>${c.pass?'<button class="ghost" id="aio">Turn off</button>':""}<p class="mut" id="aim"></p>`}
else if(st.j){const j=st.j,L=j.local||{},free=j.freeMB>0?` · ${(j.freeMB/1024).toFixed(1)} GB free now`:"";
const loc=L.models&&L.models.length?`${L.pick?`Ready: <b>${E(L.pick)}</b>`:`${E(L.why||"")}`}${free}`:L.installed?`Ollama is installed but has no model. In Terminal: <code>ollama pull gemma3:4b</code> (3 GB, quick) or <code>ollama pull gemma3:12b</code> (8 GB, best Dutch on 16 GB).`:`No local model yet. Install Ollama from ollama.com, then in Terminal: <code>ollama pull gemma3:4b</code>`;
aih=`<h3>AI teacher</h3><p class="mut" style="margin:0 0 10px">On this Mac: ${loc}</p><div class="seg" id="aimode">${[["auto","This Mac first"],["local","This Mac only"],["cloud","Cloud first"]].map(([k,n])=>`<button data-am="${k}"${j.mode==k?' class="on"':""}>${n}</button>`).join("")}</div>
${L.models&&L.models.length>1?`<p class="mut" style="margin:14px 0 6px">Local model</p><select id="aimodel"><option value="">Best that fits in memory</option>${L.models.map(m=>`<option value="${E(m.name)}"${j.model==m.name?" selected":""}>${E(m.name)} · ${m.gb} GB</option>`).join("")}</select>`:""}
<p class="mut" style="margin:14px 0 6px">Cloud, only when this Mac can't answer</p><select id="aicloud"><option value="">None: nothing leaves this Mac</option>${[["claude","Claude"],["openai","ChatGPT"],["deepseek","DeepSeek"]].map(([k,n])=>`<option value="${k}"${j.cloud==k?" selected":""}>${n}${j.keys[k]?" · key "+E(j.keys[k]):""}</option>`).join("")}</select>
${j.cloud?`<input id="aikey" placeholder="${j.keys[j.cloud]?"Key saved ("+E(j.keys[j.cloud])+"). Paste a new one to replace it":"Paste your "+({claude:"Anthropic",openai:"OpenAI",deepseek:"DeepSeek"}[j.cloud])+" API key"}" type="password" autocomplete="off" spellcheck="false"><button class="ghost" id="aisave">Save key</button>${j.keys[j.cloud]?'<button class="ghost" id="aitest">Test</button><button class="ghost" id="airm">Remove key</button>':""}<p class="mut" id="aim" style="margin:10px 0 0"></p><p class="mut" style="margin:6px 0 0">The key is kept in your Mac's Keychain and is only sent to ${({claude:"Anthropic",openai:"OpenAI",deepseek:"DeepSeek"}[j.cloud])}.${j.cloud=="deepseek"?" DeepSeek's servers are in China: what you practise is processed there.":""} Only the text of an exercise is sent, never your progress.</p>`:""}
<p class="mut" style="margin:14px 0 6px">Quality</p><div class="seg" id="aiq">${[["fast","Fast"],["best","Best"]].map(([k,n])=>`<button data-aq="${k}"${j.quality==k?' class="on"':""}>${n}</button>`).join("")}</div>
${window.MAC&&MAC.on&&L.installed?`<p class="mut" style="margin:14px 0 6px">When you quit Nederlands</p><div class="seg" id="aiqo">${[["on","Quit Ollama"],["off","Leave Ollama open"]].map(([k,n])=>`<button data-qo="${k}"${(j.quitOllama||"on")==k?' class="on"':""}>${n}</button>`).join("")}</div>`:""}`}
else aih=`<h3>AI teacher</h3><p class="mut">${E(st.err||"")}</p>`;
let stu="";if(window.MAC&&MAC.on)stu=`<h3>Study mode</h3><p class="mut" style="margin:0">Quit apps you don't need while you study, so the AI teacher has more memory. They are asked to quit the normal way, and open again when you end Study mode.</p><button class="ghost" id="stg">Open Study mode</button>`;
box.innerHTML=lvh+spk+aih+stu;
box.onclick=async e=>{const b=e.target.closest("button");if(!b)return;
if(b.dataset.lv!=null){lss(LVK,b.dataset.lv||null);return paintAI()}
if(b.dataset.mic!=null){lss("nl-mic",b.dataset.mic);return paintAI()}
if(b.id=="stg")return window.studyPage&&studyPage();
if(b.dataset.am)return post("settings",{mode:b.dataset.am});
if(b.dataset.aq)return post("settings",{quality:b.dataset.aq});
if(b.dataset.qo)return post("settings",{quitOllama:b.dataset.qo});
if(b.id=="aisave"){const k=$("aikey").value.trim();if(!k)return;msg("Saving and testing…");const r=await post("key",{provider:st.j.cloud,key:k},1);msg(r.error?r.error:r.works?"Saved. The key works.":"Saved, but the test failed: "+(r.error||"no answer"),1);return}
if(b.id=="aitest"){msg("Testing…");const r=await post("test",{provider:st.j.cloud},1);msg(r.works?"The key works.":"The test failed: "+(r.error||"no answer"),1);return}
if(b.id=="airm"){await post("key",{provider:st.j.cloud,key:""});return}
if(b.id=="ais"){const u=$("aiu").value.trim(),p=$("aip").value.trim();if(!/^https:\/\/\S+$/.test(u)||p.length<6){msg("Enter the function URL and a passcode of at least 6 characters.");return}
lss(PK,JSON.stringify({url:u,pass:p}));msg("Testing…");const r=await ask({prompt:"Zeg alleen: hallo",max:20,temp:0,system:"Reply with one word."});msg(r.ok?"Works. Answered by "+(r.via||"your function")+".":"Saved, but the test failed: "+r.error);return}
if(b.id=="aio"){lss(PK,null);return paintAI()}};
box.onchange=e=>{if(e.target.id=="aicloud")post("settings",{cloud:e.target.value});if(e.target.id=="aimodel")post("settings",{model:e.target.value})};
function msg(t,keep){const m=$("aim");if(m)m.textContent=t;if(keep)setTimeout(()=>{ST=null;if($("aim")&&$("aim").textContent==t)paintAI()},2600)}
async function post(p,b,noPaint){try{const r=await fetch("api/ai/"+p,{method:"POST",headers:{"Content-Type":"application/json","X-NL":"1"},body:JSON.stringify(b)});const j=await r.json();ST=null;if(!noPaint)paintAI();return j}catch(e){return{error:"The Mac app's server is not answering."}}}}
window.paintAI=paintAI;
})();
