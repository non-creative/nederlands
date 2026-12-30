// The teacher's tools: today's lesson, your mistakes, the weekly report, placement tests, reading real Dutch (paste or photo),
// look-up with ⌃⌥N on the Mac, your own words, memory hooks and "Ask the teacher". All of it works without AI; AI adds to it.
(()=>{
const E=s=>esc(s==null?"":s),lsg=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}},lss=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
const fold=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[’`]/g,"'").trim();
const bare=w=>String(w).replace(/^(de|het|een) /,"").replace(/\s*\(.*?\)\s*/g,"").trim();
const HUB={};window.HUB=HUB;
document.head.append(Object.assign(document.createElement("style"),{textContent:
".steps{margin:8px 0 0}.steps .card em{font-style:normal}.steps .card.dn span{opacity:.6}.txt{width:100%;min-height:140px;box-sizing:border-box;font:inherit;font-size:18px;line-height:1.5;padding:14px 16px;border-radius:16px;border:2px solid var(--line);background:var(--bg);color:var(--ink);resize:vertical}"+
".txt:focus{outline:none;border-color:var(--ac)}.rd{font-size:20px;line-height:1.9}.rd .tw{cursor:pointer;border-radius:6px;padding:1px 2px}.rd .tw.nw{border-bottom:2px dotted var(--ac)}.rd .tw.on{background:var(--c2);color:var(--on2)}"+
".wbox{background:var(--bg);border-radius:18px;padding:14px 18px;margin:14px 0}.wbox b{font-size:19px}.lnk{background:none;border:0;padding:0;color:var(--ac);font:inherit;cursor:pointer;text-decoration:underline}"+
".ban{background:var(--bg);border-radius:20px;padding:16px 18px;margin:18px 0 0}.ban p{margin:4px 0 0}.ban .ghost{margin-top:12px}.hook{margin:12px 0 0;font-size:16px;color:var(--mut)}.hook b{color:var(--ink);font-weight:500}"}));
const page=(label,back,h)=>{plain();document.body.classList.remove("in");app.innerHTML=sub(label)+h;$("sb").onclick=back};
// ---------- your own words (from texts and look-ups). Stored in S.cw by a negative id, so they never clash with course words ----------
// Own words are shown by the same code as course words, which inserts them as HTML, so they are cleaned on the way in (also when they arrive by sync).
const cwT=(x,n)=>String(x==null?"":x).replace(/[<>"`{}\u0000-\u001f]/g," ").replace(/\s+/g," ").trim().slice(0,n||120);
function cwFix(w){const nl=cwT(w[0],80),en=cwT(w[1],160);let sen=String(w[2]==null?"":w[2]).replace(/[<>"`\u0000-\u001f]/g," ").replace(/\s+/g," ").trim().slice(0,300),tr=cwT(w[3],300);
const m=sen.match(/\{[^{}]+\}/g);if(!m||m.length!=1||/[{}]/.test(sen.replace(m[0],""))){sen="{"+(bare(nl)||nl)+"}";tr=en}return[nl,en,sen,tr]}
function cwApply(){const cw=S.cw||{};for(const k in cw){const o=cw[k];if(o&&Array.isArray(o.w)&&!o.del&&+k<0){o.w=cwFix(o.w);if(o.w[0]&&o.w[1])W[k]=o.w;else delete W[k]}else delete W[k]}
for(const k in S.c)if(+k<0&&!W[k])delete S.c[k]}
window.cwApply=cwApply;try{cwApply()}catch(e){}
function findWord(nl){const f=fold(bare(nl));if(!f)return null;for(let i=0;i<W.length;i++)if(fold(bare(W[i][0]))==f)return i;for(const k in S.cw||{})if(W[k]&&fold(bare(W[k][0]))==f)return+k;return null}
window.findWord=findWord;
function addWord(nl,en,s,tr,src){nl=cwT(nl,80);en=cwT(en,160);s=String(s||"").replace(/[<>"`\u0000-\u001f]/g," ").replace(/\s+/g," ").trim().slice(0,300);tr=cwT(tr,300);if(!nl||!en)return{err:"Add the word and its meaning."};
const have=findWord(nl);if(have!=null){if(!S.c[have]){S.c[have]={b:0,d:T(),u:Date.now()};save()}return{id:have,had:true}}
let sen=String(s||"").trim();const b=bare(nl),re=new RegExp("(^|[^\\p{L}])("+b.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")(?![\\p{L}])","iu");
if(sen&&re.test(sen))sen=sen.replace(/[{}]/g,"").replace(re,"$1{$2}");else{sen="{"+b+"}";tr=en}
const id=-(Math.floor(Math.random()*2e9)+1);S.cw=S.cw||{};S.cw[id]={w:cwFix([nl,en,sen,tr]),u:Date.now(),src:cwT(src,40)};W[id]=S.cw[id].w;
S.c[id]={b:0,d:T(),u:Date.now()};save();return{id}}
window.addWord=addWord;
// ---------- memory hooks ----------
const SH=[["cht","ght"],["sch","sh"],["ij","i"],["oe","oo"],["ui","ou"],["aa","a"],["ee","e"],["oo","o"],["uu","u"],["v","f"],["z","s"],["w","w"]];
const lev=(a,b)=>{const d=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]!=b[j-1]));return d[a.length][b.length]};
function cognate(i){const w=W[i];if(!w)return"";const nl=fold(bare(w[0])).split(" ")[0];if(nl.length<3)return"";let d=nl;SH.forEach(([a,b])=>d=d.split(a).join(b));
const ens=w[1].toLowerCase().replace(/\(.*?\)/g,"").split(/[,;/]| or /).map(x=>x.trim().replace(/^(the|a|an|to) /,"")).filter(Boolean);
for(const en of ens){if(en.includes(" ")||en.length<3)continue;for(const v of[d,d.replace(/^d/,"th"),d.replace(/^g/,"y"),d.replace(/^k/,"c")]){if(v==en)return"";const r=1-lev(v,en)/Math.max(v.length,en.length);if(r>=.6&&en[0]==v[0])return en}}return""}
window.hookHTML=i=>{const hk=(S.hk||{})[i],c=cognate(i);return(c?`<p class="hook">Looks like English <b>${E(c)}</b>.</p>`:"")+(hk&&hk.t?`<p class="hook">Memory trick: <b>${E(hk.t)}</b></p>`:AI.ready()?`<p class="hook"><button class="lnk" data-hook="${i}">Give me a memory trick</button></p>`:"")};
async function makeHook(i,btn){const w=W[i];if(!w)return;btn.disabled=true;btn.textContent="Thinking…";
const r=await AI.ask({json:true,max:200,temp:.7,prompt:`Give one short memory trick (mnemonic) in English to remember the Dutch ${/^(de|het) /.test(w[0])?"noun":"word"} “${w[0]}” = “${w[1]}”. Use a sound-alike English word or image, or a real English/German cognate if there is one. Max 20 words. Reply with JSON only: {"hook":"..."}`});
const t=r.ok&&AI.str(r.data.hook,160);if(!t){btn.disabled=false;btn.textContent="Couldn't make one. Try again";return}
S.hk=S.hk||{};S.hk[i]={t,u:Date.now()};save();btn.parentNode.outerHTML=`<p class="hook">Memory trick: <b>${E(t)}</b></p>`}
// ---------- Ask the teacher (on any sentence) ----------
window.askBtn=s=>AI.ready()&&s?`<p style="margin:10px 0 0"><button class="lnk" data-ask="${E(String(s).slice(0,300))}">Ask the teacher about this</button></p>`:"";
const _wh=window.whyHTML,_wt=window.whyText;
if(_wh)window.whyHTML=(wi,open)=>_wh(wi,open)+(W[wi]?askBtn(W[wi][2].replace(/[{}]/g,"")):"");
if(_wt)window.whyText=(s,open,lead)=>_wt(s,open,lead)+askBtn(s);
function askPanel(ctx,host){const id="ask"+Date.now();host.insertAdjacentHTML("afterend",`<div class="wbox" id="${id}"><p class="mut" style="margin:0 0 8px">About: ${E(ctx)}</p><textarea class="txt" style="min-height:80px" placeholder="Your question, in English or Dutch">${E("Why is it like this here?")}</textarea><button class="ghost" data-aska>Ask</button><div class="out"></div></div>`);
const box=$(id),ta=box.querySelector("textarea");ta.focus();ta.select();box.querySelector("[data-aska]").onclick=async e=>{const q=ta.value.trim();if(!q)return;e.target.disabled=true;const out=box.querySelector(".out");out.innerHTML=AI.busy();
const r=await AI.ask({max:500,temp:.3,prompt:`The student asks about this Dutch sentence: “${ctx}”\nQuestion: ${q}\nAnswer like a good teacher in at most 120 words of plain English. Give the rule and one more example. Plain text, no lists of more than 3 points.`});
e.target.disabled=false;out.innerHTML=r.ok?`<p style="white-space:pre-wrap;margin:12px 0 0">${E(r.text)}</p>${AI.via(r.via)}`:AI.errHTML(r)}}
// ---------- today's lesson: review and new words, grammar, speak, write, recap ----------
const LS=()=>{const t=T();if(!S.ls||S.ls.day!=t)S.ls={day:t,done:{},u:Date.now()};return S.ls};
const STEPS=[["w","Words","Reviews first, then today's new words"],["g","Grammar","",""],["s","Speak","Say five sentences out loud"],["o","Write","Make two sentences of your own"],["r","Recap","What you learned today"]];
let LESSON=false;
function lessonSteps(){const n=(typeof gNext=="function"?gNext():null),due=(typeof gDueIds=="function"?gDueIds():[]);return STEPS.map(s=>s[0]=="g"?["g","Grammar",due.length?"Review: "+due.slice(0,2).map(t=>t.t).join(", "):n?n.t:"Mixed practice"]:s).filter(s=>s[0]!="s"||(window.ASR&&ASR.ok()))}
function lessonPage(){LESSON=true;const l=LS(),st=lessonSteps(),nx=st.find(s=>!l.done[s[0]]);
page("Practice",()=>{LESSON=false;show("p")},`<h2>Today's lesson</h2><p class="mut" style="margin:-8px 0 16px">Like a class: first what you know, then something new, then you use it yourself. About 15 minutes.</p><div class="list steps">${st.map((s,k)=>`<button class="card${l.done[s[0]]?" dn":""}" data-ls="${s[0]}"><span>${k+1}. ${s[1]}<small>${E(s[2])}</small></span><em>${l.done[s[0]]?"✓":nx&&nx[0]==s[0]?"Next":""}</em></button>`).join("")}</div>${nx?`<button class="pri" data-ls="${nx[0]}">${Object.keys(l.done).length?"Continue":"Start"}: ${nx[1]}</button>`:`<p class="mut" style="margin-top:18px">Today's lesson is done. Goed gedaan!</p>`}`)}
function lessonStep(k){const l=LS();LESSON=true;
if(k=="w"){const n=dueIds().length+batch();if(!n){l.done.w=1;save();return lessonPage()}show("p");return start()}
if(k=="g"){const d=(typeof gDueIds=="function"?gDueIds():[]);if(d.length)return gramPractice("",d.slice(0,3));const n=(typeof gNext=="function"?gNext():null);return n?gramPractice(n.id):gramPractice("")}
if(k=="s")return window.speakSentences?speakSentences(5,()=>{markStep("s")}):markStep("s");
if(k=="o")return window.ownPage?ownPage(2,()=>{markStep("o")}):markStep("o");
if(k=="r")return recap()}
function markStep(k){const l=LS();l.done[k]=1;l.u=Date.now();save();lessonPage()}
window.lessonBtn=()=>LESSON?`<button class="pri" data-lsn>Back to today's lesson</button>`:"";
window.onSessionEnd=()=>{if(LESSON&&!dueIds().length){const l=LS();if(!batch()||(S.n[T()]||0)>=5){l.done.w=1;save()}}};
window.onGramDone=()=>{if(LESSON){LS().done.g=1;save()}};
function recap(){const t=T(),h=(S.h||{})[t]||[0,0],mk=Object.entries(S.mk||{}).map(([k,o])=>[k,((o.r||[]).find(x=>x[0]==t)||[0,0])[1],o]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);
const nw=Object.keys(S.c).map(Number).filter(i=>W[i]&&S.c[i].u&&Date.now()-S.c[i].u<20*36e5&&S.c[i].b<=2).slice(0,12);
page("Today's lesson",lessonPage,`<h2>Recap</h2><dl><div><dt>Answers today</dt><dd>${h[1]?h[0]+" of "+h[1]+" right":"—"}</dd></div><div><dt>New words today</dt><dd>${S.n[t]||0}</dd></div></dl>
${nw.length?`<h3>Words to keep in mind</h3><div class="chips">${nw.map(i=>`<span>${E(W[i][0])} · ${E(W[i][1])}</span>`).join("")}</div>`:""}
${mk.length?`<h3>What went wrong today</h3>${mk.slice(0,4).map(([k,n,o])=>`<div class="urow"><span>${E(MKNAME[k]||k)}</span><span>${n}×</span></div>${o.ex&&o.ex[0]?`<p class="mut" style="margin:0 0 8px">${E(o.ex[0])}</p>`:""}`).join("")}<p class="mut">These come back in your reviews. Your mistakes page has a short lesson for each.</p>`:`<p class="mut" style="margin-top:16px">No repeated mistakes today.</p>`}
<button class="pri" id="rcd">Finish today's lesson</button>`);$("rcd").onclick=()=>{LS().done.r=1;save();if(!S.d.includes(T()))S.d.push(T());LESSON=false;show("p")}}
// ---------- your mistakes ----------
const PRACT={v2:"v2",sub:"sub",present:"present",tobe:"tobe",dehet:"dehet",adjective:"adjective",plural:"plural",perfect:"perfect",separable:"separable",nietgeen:"nietgeen",pronouns:"pronouns",possessive:"possessive",modal:"modal",questions:"questions",compare:"compare",prep:"prep"};
function mistakesPage(){const t=T(),rows=Object.entries(S.mk||{}).map(([k,o])=>[k,(o.r||[]).filter(x=>t-x[0]<=30).reduce((a,x)=>a+x[1],0),o]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);
page("Learn",learn,`<h2>Your mistakes</h2><p class="mut" style="margin:-8px 0 16px">What went wrong in the last 30 days, most frequent first. A teacher would start with the top one.</p>
${rows.length?rows.map(([k,n,o])=>`<div class="wbox"><div class="urow" style="padding:0"><span><b>${E(MKNAME[k]||k)}</b></span><span>${n}×</span></div>${(o.ex||[]).slice(0,2).map(x=>`<p class="mut" style="margin:6px 0 0">${E(x)}</p>`).join("")}<button class="ghost" data-mkp="${E(k)}">Practise this</button>${AI.ready()&&k!="spelling"?`<button class="ghost" data-mkl="${E(k)}">Short lesson</button>`:""}<div class="out"></div></div>`).join("")
:`<p>No mistakes recorded yet. They are collected from practice sessions, grammar exercises and the AI teacher's checks.</p>`}`)}
function practiseMistake(k){const g=PRACT[k];if(g&&(typeof GT!="undefined"?GT:[]).some(t=>t.id==g))return gramPractice(g);if(k=="spelling"||k=="vocab"){const w=window.weakIds?weakIds():[];return w.length&&window.startFix?startFix(w.slice(0,10)):start(true)}return start(true)}
async function miniLesson(k,box){const o=(S.mk||{})[k]||{},out=box.querySelector(".out");out.innerHTML=AI.busy("Preparing a short lesson…");
const r=await AI.ask({json:true,max:1400,temp:.3,prompt:`The student keeps making mistakes with: ${MKNAME[k]||k}.${o.ex&&o.ex.length?` Recent mistakes (wrong → right): ${o.ex.join("; ")}.`:""}
Write a short targeted lesson: explain the rule simply (max 80 words), then 5 practice sentences at the student's level, each with one gap.
JSON only: {"explain":"...","items":[{"q":"sentence with ___ for the gap","options":["...","...","..."],"answer":0,"why":"one sentence"}]}`});
if(!r.ok){out.innerHTML=AI.errHTML(r);return}const d=r.data,items=AI.arr(d.items,6).filter(x=>x&&typeof x.q=="string"&&x.q.includes("___")&&Array.isArray(x.options)&&x.options.length>=2&&x.options[x.answer]!=null);
if(!items.length){out.innerHTML=AI.errHTML({error:"The lesson came back incomplete. Try again."});return}
let i=0,ok=0;const draw=()=>{if(i>=items.length){out.innerHTML=`<p style="margin-top:14px"><b>${ok} of ${items.length}</b> right.</p>${AI.via(r.via)}`;return}const it=items[i];
out.innerHTML=`${i==0?`<p style="white-space:pre-wrap;margin:14px 0">${E(AI.str(d.explain,800))}</p>`:""}<div class="big2" style="margin-top:12px">${E(it.q)}</div><div>${it.options.map((x,j)=>`<button class="opt" data-j="${j}">${E(x)}</button>`).join("")}</div><div class="fbx"></div>`;
out.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{out.querySelectorAll(".opt").forEach(x=>{x.disabled=true;if(+x.dataset.j==it.answer)x.classList.add("good");else if(x==b)x.classList.add("miss")});const g=+b.dataset.j==it.answer;if(g)ok++;
out.querySelector(".fbx").innerHTML=`<div class="fb ${g?"ok":"bad"}">${g?"Correct":"Not quite"}</div>${it.why?`<p class="mut" style="margin:8px 0 0">${E(AI.str(it.why,300))}</p>`:""}<button class="ghost" data-nx>Next</button>`;out.querySelector("[data-nx]").onclick=()=>{i++;draw()}})};draw()}
// ---------- weekly teacher report ----------
const WK=()=>Math.floor(T()/7);
function weekData(){const t=T(),H0=S.h||{};let c=0,n=0,days=0;for(let k=0;k<7;k++){const x=H0[t-k];if(x&&x[1]){c+=x[0];n+=x[1]}if((S.d||[]).includes(t-k))days++}
let nw=0;for(let k=0;k<7;k++)nw+=(S.n||{})[t-k]||0;const learned=window.stageCounts?stageCounts().learned:0,rp=S.rp||{},prev=rp[WK()-1];
const gram=(typeof GT!="undefined"?GT:[]).filter(g=>{const o=((typeof gG=="function"?gG():{}))[g.id];return o&&o.u&&Date.now()-o.u<7*864e5}).map(g=>g.t);
const mist=Object.entries(S.mk||{}).map(([k,o])=>[k,(o.r||[]).filter(x=>t-x[0]<7).reduce((a,x)=>a+x[1],0)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);
return{days,acc:n?Math.round(c/n*100):null,ans:n,nw,learned,gain:prev&&prev.learned!=null?learned-prev.learned:null,gram,mist}}
function reportPage(){const d=weekData(),rp=S.rp=S.rp||{},cur=rp[WK()]=rp[WK()]||{};cur.learned=d.learned;cur.seen=1;cur.u=Date.now();Object.keys(rp).map(Number).filter(k=>k<WK()-8).forEach(k=>delete rp[k]);save();
const advice=[];if(d.days<4)advice.push("Practise on more days: four short days beat one long one.");if(d.acc!=null&&d.acc<75)advice.push("Many answers were wrong: slow down on new words (Settings > New words per day: 5) and finish your reviews first.");
if(d.acc!=null&&d.acc>=92&&d.days>=5)advice.push("You're doing very well: you could take 15 new words a day.");if(d.mist[0])advice.push("Work on "+(MKNAME[d.mist[0][0]]||d.mist[0][0])+" first: it's your most frequent mistake.");if(!d.gram.length)advice.push("Do one grammar topic this week.");
page("Learn",learn,`<h2>Your week</h2><dl><div><dt>Days practised</dt><dd>${d.days} of 7</dd></div><div><dt>Answers right</dt><dd>${d.acc==null?"—":d.acc+"%"}</dd></div><div><dt>New words met</dt><dd>${d.nw}</dd></div><div><dt>Words learned</dt><dd>${d.learned}${d.gain!=null?` <small class="mut">(${d.gain>=0?"+":""}${d.gain})</small>`:""}</dd></div></dl>
${d.gram.length?`<h3>Grammar this week</h3><p>${E(d.gram.join(", "))}</p>`:""}${d.mist.length?`<h3>Most frequent mistakes</h3>${d.mist.slice(0,3).map(([k,n])=>`<div class="urow"><span>${E(MKNAME[k]||k)}</span><span>${n}×</span></div>`).join("")}`:""}
<h3>Next week</h3>${advice.length?advice.map(a=>`<p style="margin:6px 0">${E(a)}</p>`).join(""):`<p>Keep the same rhythm.</p>`}
<div id="rpn">${cur.note?noteHTML(cur.note):AI.ready()?`<button class="ghost" id="rpb">Ask your teacher for a note</button>`:""}</div>`);
if($("rpb"))$("rpb").onclick=async()=>{$("rpn").innerHTML=AI.busy();const r=await AI.ask({json:true,max:900,temp:.4,prompt:`Write the student's weekly report like a teacher who knows them. This week: practised ${d.days} of 7 days; ${d.ans} answers, ${d.acc==null?"no":d.acc+"%"} right; ${d.nw} new words; ${d.learned} words learned in total; grammar practised: ${d.gram.join(", ")||"none"}; mistakes: ${d.mist.map(([k,n])=>(MKNAME[k]||k)+" "+n+"x").join(", ")||"none recorded"}.
JSON only: {"summary":"2-3 sentences, honest and encouraging","strengths":["..."],"focus":["max 3 concrete things"],"plan":["a plan for next week, max 4 short steps"],"dutch":"one short Dutch sentence of encouragement at their level"}`});
if(!r.ok){$("rpn").innerHTML=AI.errHTML(r);return}const n={s:AI.str(r.data.summary,600),st:AI.arr(r.data.strengths,4).map(x=>AI.str(x,200)).filter(Boolean),f:AI.arr(r.data.focus,3).map(x=>AI.str(x,200)).filter(Boolean),p:AI.arr(r.data.plan,4).map(x=>AI.str(x,200)).filter(Boolean),nl:AI.str(r.data.dutch,200)};
cur.note=n;cur.u=Date.now();save();$("rpn").innerHTML=noteHTML(n)+AI.via(r.via)}}
const noteHTML=n=>`<div class="wbox"><h3 style="margin-top:0">Your teacher's note</h3><p>${E(n.s)}</p>${n.st.length?`<p class="mut" style="margin:10px 0 2px">Going well</p>${n.st.map(x=>`<p style="margin:2px 0">${E(x)}</p>`).join("")}`:""}${n.f.length?`<p class="mut" style="margin:10px 0 2px">Focus on</p>${n.f.map(x=>`<p style="margin:2px 0">${E(x)}</p>`).join("")}`:""}${n.p.length?`<p class="mut" style="margin:10px 0 2px">Plan</p>${n.p.map((x,k)=>`<p style="margin:2px 0">${k+1}. ${E(x)}</p>`).join("")}`:""}${n.nl?`<p style="margin-top:12px"><b>${E(n.nl)}</b></p>`:""}</div>`;
// ---------- placement test: show what you already know in a unit, and skip ahead ----------
const unitRange=k=>{const U=window.UNITS||[];return[U[k][1],k+1<U.length?U[k+1][1]:W.length]};
function placePage(){const U=window.UNITS||[];
page("Learn",learn,`<h2>Placement test</h2><p class="mut" style="margin:-8px 0 16px">Already know some of this? Test a unit: 12 words from memory. Score 10 or more and the unit is marked as known. The words still come back in reviews, so nothing is skipped by accident.</p><div class="list">${U.map((u,k)=>{const[a,b]=unitRange(k),un=[];for(let i=a;i<b;i++)if(!S.c[i])un.push(i);return un.length>=6?row(`data-pt="${k}"`,E(u[0]),un.length+" words not met yet","Test"):""}).join("")||'<p class="mut">Every unit has been started already.</p>'}</div>`)}
function placeTest(k){const[a,b]=unitRange(k),un=[];for(let i=a;i<b;i++)if(!S.c[i])un.push(i);const qs=shuf(un).slice(0,12);let qi2=0;const res=[];
const next=()=>{if(qi2>=qs.length)return done();const i=qs[qi2],w=W[i],art=/^(de|het) /.test(w[0]);
plain();document.body.classList.add("in");app.innerHTML=`<div class="top"><button class="x" id="ptx" aria-label="Close">×</button><div class="bar"><i style="width:${qi2/qs.length*100}%"></i></div></div><h3>In Dutch, from memory</h3><div class="big">${E(w[1])}</div>${art?'<div class="mut">Include de or het.</div>':""}<input id="ptin" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><div id="fb"></div><button class="pri" id="ptok">Check</button><button class="ghost" id="ptdk">I don't know</button>`;
$("ptx").onclick=()=>{document.body.classList.remove("in");placePage()};const inp=$("ptin");inp.focus();let fin=false;
const check=dk=>{if(fin){qi2++;return next()}fin=true;const u=fold(inp.value).replace(/[.!?]+$/,""),t=fold(w[0]),g=!dk&&(u==t||(typeof near1=="function"&&t.length>=5&&near1(u,t)));res.push([i,g]);
$("fb").innerHTML=`<div class="fb ${g?"ok":"bad"}">${g?"Known":"New for you"}</div><div class="big2">${E(w[0])}</div>`;$("ptok").textContent="Continue";$("ptdk").hidden=true;inp.disabled=true;$("ptok").focus()};
$("ptok").onclick=()=>check(false);$("ptdk").onclick=()=>check(true);inp.onkeydown=e=>{if(e.key=="Enter")check(false)}};
const done=()=>{document.body.classList.remove("in");const ok=res.filter(x=>x[1]).length,pass=ok>=Math.ceil(qs.length*.8),now=Date.now();
res.forEach(([i,g])=>{if(g)S.c[i]={b:pass?4:3,d:T()+IV[pass?4:3],u:now,pv:1}});
let placed=0;if(pass)for(let i=a;i<b;i++)if(!S.c[i]){S.c[i]={b:2,d:T()+1+Math.floor(Math.random()*4),u:now};placed++}
if(!S.d.includes(T()))S.d.push(T());save();
page("Placement test",placePage,`<h2>${pass?"You know this unit":"Learn this unit"}</h2><p>${ok} of ${qs.length} from memory.</p><p class="mut">${pass?`The words you knew are marked as learned. The other ${placed} words of the unit will come up in reviews over the next days, to check them.`:`The ${ok} words you knew are marked as learned. The rest of the unit will be taught normally.`}</p><button class="pri" id="ptd">Done</button>`);$("ptd").onclick=placePage};
next()}
// ---------- reading real Dutch: paste a text, a photo (Mac), or a look-up from anywhere (⌃⌥N) ----------
const tokens=s=>String(s).split(/(\p{L}[\p{L}'’-]*)/u);
function knownIdx(w){const f=fold(w);if(!f)return null;if(!knownIdx.m){knownIdx.m=new Map();const put=(k,i)=>{if(k&&!knownIdx.m.has(k))knownIdx.m.set(k,i)};
for(const i of Object.keys(W).map(Number).filter(n=>!isNaN(n)&&W[n])){const b=fold(bare(W[i][0]));put(b,i);const t=(W[i][2].match(/\{(.+?)\}/)||[])[1];if(t)put(fold(t),i);
if(/en$/.test(b)&&b.length>4){const st=b.slice(0,-2);put(st,i);put(st+"t",i);put(b.replace(/(.)\1en$/,"$1"),i)}}}
return knownIdx.m.has(f)?knownIdx.m.get(f):null}
let RD={text:"",ai:null};
function readPage(text,auto){RD={text:text||RD.text||"",ai:null};knownIdx.m=null;
page("Learn",learn,`<h2>Read real Dutch</h2><p class="mut" style="margin:-8px 0 14px">Paste a letter, an email, a sign or a message.${MAC.on?" Or read a photo or screenshot: the text is read on this Mac.":" On iPhone you can copy text from a photo with Live Text, then paste it here."}</p>
<textarea class="txt" id="rdt" placeholder="Plak hier een Nederlandse tekst…">${E(RD.text)}</textarea><div class="acts"><button class="ghost" id="rdw">Show my words</button>${AI.ready()?'<button class="ghost" id="rdx">Explain it</button>':""}${MAC.on?'<button class="ghost" id="rdp">Read a photo</button><input type="file" id="rdf" accept="image/*" hidden>':""}</div><div id="rdo"></div>`);
const ta=$("rdt");ta.addEventListener("paste",e=>{const f=[...(e.clipboardData||{}).files||[]].find(x=>/^image\//.test(x.type));if(f&&MAC.on){e.preventDefault();ocr(f)}});
$("rdw").onclick=()=>{RD.text=ta.value.trim();showText()};if($("rdx"))$("rdx").onclick=()=>{RD.text=ta.value.trim();explain()};
if($("rdp")){$("rdp").onclick=()=>$("rdf").click();$("rdf").onchange=e=>{const f=e.target.files[0];if(f)ocr(f)}}
if(RD.text&&auto){if(AI.ready())explain();else showText()}}
async function ocr(file){const out=$("rdo");out.innerHTML=AI.busy("Reading the text in the picture…");
try{const b64=await shrink(file),r=await MAC.call("ocr",{image:b64},60000);if(!r.ok)throw new Error(r.error||"");const t=(r.text||"").trim();
if(!t){out.innerHTML='<p class="mut">No text was found in that picture.</p>';return}$("rdt").value=t;RD.text=t;showText()}catch(e){out.innerHTML=`<p class="mut">The picture could not be read. ${E(e.message||"")}</p>`}}
function shrink(file){return new Promise((ok,no)=>{const img=new Image(),u=URL.createObjectURL(file);img.onload=()=>{const m=2600,k=Math.min(1,m/Math.max(img.width,img.height)),c=document.createElement("canvas");c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);
c.getContext("2d").drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL("image/jpeg",.9).split(",")[1])};img.onerror=()=>{URL.revokeObjectURL(u);no(new Error("Not a picture."))};img.src=u})}
function showText(){const out=$("rdo");if(!RD.text){out.innerHTML="";return}const lines=RD.text.split(/\n+/).filter(l=>l.trim()).slice(0,80);let unk=new Set();
out.innerHTML=`<div class="rd">${lines.map((l,li)=>`<p>${tokens(l).map((x,k)=>k%2?(()=>{const i=knownIdx(x);if(i==null&&x.length>2)unk.add(fold(x));return`<span class="tw${i==null&&x.length>2?" nw":""}" data-tw="${E(x)}" data-li="${li}">${E(x)}</span>`})():E(x)).join("")}</p>`).join("")}</div><p class="mut">Underlined: not in your course yet. Tap any word.</p><div id="rdi"></div>`;
const u=[...unk];out.insertAdjacentHTML("afterbegin",`<p class="mut" style="margin:16px 0 4px">${u.length?u.length+" word"+(u.length==1?"":"s")+" you haven't met yet.":"You know every word in this text."}</p>`)}
async function explain(){const out=$("rdo");if(!RD.text){out.innerHTML="";return}if(RD.text.length>3500){out.innerHTML='<p class="mut">That text is long. Paste up to about half a page at a time.</p>';return}
out.innerHTML=AI.busy("Reading the text with you…");
const r=await AI.ask({json:true,max:2200,temp:.2,prompt:`The student found this Dutch text in daily life and wants to understand it:\n"""\n${RD.text}\n"""\nExplain it like a teacher. JSON only:
{"summary":"what the text is and what it asks of the reader, in 1-2 English sentences","lines":[{"nl":"each sentence of the text, exactly as written","en":"natural English translation"}],"words":[{"nl":"useful word in dictionary form, nouns with de or het","en":"meaning","example":"the sentence from the text where it appears"}],"grammar":[{"point":"a grammar point in the text worth knowing, in plain English","example":"the words from the text"}],"action":"if the text asks the reader to do something (pay, reply, come, bring), say exactly what and by when; else empty"}
Words: up to 12, the most useful ones the student probably doesn't know yet. Grammar: up to 3.`});
if(!r.ok){out.innerHTML=AI.errHTML(r);return}const d=r.data;RD.ai=d;
const lines=AI.arr(d.lines,80).filter(x=>x&&typeof x.nl=="string"),words=AI.arr(d.words,14).filter(x=>x&&typeof x.nl=="string"&&typeof x.en=="string"),gr=AI.arr(d.grammar,3).filter(x=>x&&typeof x.point=="string");
out.innerHTML=`${d.summary?`<div class="wbox"><p style="margin:0">${E(AI.str(d.summary,500))}</p>${d.action?`<p style="margin:8px 0 0"><b>${E(AI.str(d.action,400))}</b></p>`:""}</div>`:""}
${lines.length?`<h3>Sentence by sentence</h3><p class="story">${lines.map((l,k)=>`<span class="sn" data-rsl="${k}">${E(l.nl)}</span> `).join("")}</p><div id="rdtr" class="tr"></div>`:""}
${words.length?`<h3>Words worth learning</h3>${words.map((w,k)=>{const f=findWord(w.nl),have=f!=null&&!!S.c[f];return`<div class="urow"><span><b>${E(w.nl)}</b> · ${E(w.en)}</span><span>${have?'<span class="mut">in your words</span>':`<button class="lnk" data-rda="${k}">${f!=null?"Learn it":"Add"}</button>`}</span></div>`}).join("")}`:""}
${gr.length?`<h3>Grammar in this text</h3>${gr.map(g=>`<p style="margin:6px 0">${E(g.point)}${g.example?` <span class="mut">· ${E(g.example)}</span>`:""}</p>`).join("")}`:""}${AI.via(r.via)}`;
out.onclick=e=>{const s=e.target.closest("[data-rsl]");if(s){out.querySelectorAll(".sn").forEach(x=>x.classList.toggle("on",x==s));const l=lines[+s.dataset.rsl];$("rdtr").textContent=l.en||"";say(l.nl,.85);return}
const a=e.target.closest("[data-rda]");if(a){const w=words[+a.dataset.rda],ln=lines.find(l=>fold(l.nl).includes(fold(bare(w.nl))));const res=addWord(w.nl,w.en,w.example||(ln&&ln.nl),ln&&ln.en,"text");a.outerHTML=`<span class="mut">${res.err?E(res.err):res.had?"added from the course":"added"}</span>`}}}
// a tapped word in the text
async function wordInfo(w,li){const box=$("rdi");if(!box)return;const i=knownIdx(w),line=(RD.text.split(/\n+/).filter(l=>l.trim())[li]||"").trim();
if(i!=null){box.innerHTML=`<div class="wbox"><b>${E(W[i][0])}</b> · ${E(W[i][1])}<p class="mut" style="margin:6px 0 0">${S.c[i]?"In your words.":"In the course, not met yet."}</p>${!S.c[i]?`<button class="ghost" data-rdl="${i}">Learn it now</button>`:""}</div>`;say(W[i][0].replace(/^(de|het) /,""),.8);return}
box.innerHTML=`<div class="wbox"><b>${E(w)}</b>${AI.ready()?AI.busy("Looking it up…"):`<p class="mut" style="margin:6px 0 0">Not in the course. Add it with its meaning:</p><input id="rdm" placeholder="Meaning in English"><button class="ghost" id="rdma">Add to my words</button>`}</div>`;
if(!AI.ready()){$("rdma").onclick=()=>{const r=addWord(w.toLowerCase(),$("rdm").value,line,"","text");box.innerHTML=`<p class="mut">${r.err?E(r.err):"Added. It comes up in your next session."}</p>`};return}
const r=await lookupAI(w,line);if(!$("rdi"))return;box.innerHTML=r.html}
async function lookupAI(w,ctx){const r=await AI.ask({json:true,max:600,temp:.1,prompt:`Dictionary entry for the Dutch word “${w}”${ctx?` as used in: “${ctx}”`:""}. JSON only:
{"nl":"dictionary form (nouns with de or het, verbs as infinitive)","en":"meaning in this context, then other common meanings","type":"noun|verb|adjective|adverb|preposition|phrase|other","forms":"plural for nouns, or past forms for verbs (e.g. werkte, gewerkt), or empty","example":"a short example sentence at the student's level","example_en":"its translation","note":"a short usage note, or empty"}`});
if(!r.ok)return{html:AI.errHTML(r)};const d=r.data,nl=AI.str(d.nl,80)||w,en=AI.str(d.en,200);if(!en)return{html:AI.errHTML({error:"No meaning came back. Try again."})};
LOOK={nl,en,ex:AI.str(d.example,200),exen:AI.str(d.example_en,200),ctx};const fw=findWord(nl),have=fw!=null&&!!S.c[fw];
return{html:`<div class="wbox"><b>${E(nl)}</b> · ${E(en)}${d.forms?`<p class="mut" style="margin:6px 0 0">${E(AI.str(d.forms,120))}</p>`:""}${LOOK.ex?`<p style="margin:8px 0 0">${E(LOOK.ex)}<br><i class="mut">${E(LOOK.exen)}</i></p>`:""}${d.note?`<p class="mut" style="margin:6px 0 0">${E(AI.str(d.note,300))}</p>`:""}${have?'<p class="mut">In your words.</p>':'<button class="ghost" data-lka>Add to my words</button>'}${AI.via(r.via)}</div>`}}
let LOOK=null;
// ⌃⌥N from any app: the copied text, explained
window.nlLookup=async t=>{t=String(t||"").trim();if(!t){readPage("",false);toast("Copy some Dutch text first, then press ⌃⌥N.");return}
if(t.split(/\s+/).length<=3&&t.length<40){const i=findWord(t)!=null?findWord(t):knownIdx(t.replace(/[.,!?]/g,""));
page("Look up",()=>show("p"),`<h2>${E(t)}</h2><div id="lko">${i!=null?`<div class="wbox"><b>${E(W[i][0])}</b> · ${E(W[i][1])}<p style="margin:8px 0 0">${E(W[i][2].replace(/[{}]/g,""))}<br><i class="mut">${E(W[i][3])}</i></p><p class="mut">${S.c[i]?"In your words.":"In the course, not met yet."}</p></div>`:AI.ready()?AI.busy("Looking it up…"):'<p class="mut">Not in the course. The AI teacher can look up any word: Settings > AI teacher.</p>'}</div><button class="ghost" id="lkr">Read it as a text</button>`);
$("lkr").onclick=()=>readPage(t,true);if(i==null&&AI.ready()){const r=await lookupAI(t,"");if($("lko"))$("lko").innerHTML=r.html}return}
readPage(t,true)};
// ---------- home: today's lesson, the Mac's first start, the weekly report ----------
window.homeExtra=()=>{let h="";try{const l=LS(),st=lessonSteps(),dn=st.filter(s=>l.done[s[0]]).length;
if(cnt()>=3)h+=`<div class="ban"><b>Today's lesson</b><p class="mut">${dn>=st.length?"Done for today. Goed gedaan!":dn?dn+" of "+st.length+" steps done.":"Words, grammar, speaking and writing, step by step."}</p>${dn<st.length?`<button class="ghost" data-c="lesson">${dn?"Continue":"Start"} today's lesson</button>`:""}</div>`;
let sbc={};try{sbc=JSON.parse(localStorage.getItem("nl-sb")||"{}")}catch(e){}
if(MAC.on&&!sbc.on&&cnt()<5)h+=`<div class="ban"><b>Bring your progress to this Mac</b><p class="mut">On your phone: Settings > Sync > Copy setup code. Then here: Settings > Sync > Paste setup code.</p><button class="ghost" data-c="sync">Open Sync</button></div>`;
const rp=(S.rp||{})[WK()];if(!(rp&&rp.seen)&&weekData().days>=3&&T()%7>=5)h+=`<div class="ban"><b>Your weekly report is ready</b><p class="mut">How this week went, and what to do next.</p><button class="ghost" data-c="report">See the report</button></div>`}catch(e){console.error(e)}return h};
// ---------- stories written for you: at your level, with mostly words you know ----------
const AIST="nl-aist",TOPICS=["a day at work","a rainy Saturday","shopping at the market","a visit to the doctor","cooking dinner for friends","a birthday party","a train trip to the sea","a new neighbour","looking for a flat","a day off","a bike that breaks down","a phone call with family","a first day at a new job","a picnic in the park","a trip to the cinema","a lost key","the weekend market","learning to swim","a visit to the town hall","a holiday plan"];
const aiStories=()=>{try{return JSON.parse(lsg(AIST,"[]")).filter(x=>x&&x.id&&Array.isArray(x.s))}catch(e){return[]}};
function syncStories(){const mine=aiStories();for(let k=STORIES.length-1;k>=0;k--)if(String(STORIES[k].id).startsWith("ai"))STORIES.splice(k,1);STORIES.push(...mine)}
try{syncStories()}catch(e){}
async function newStory(btn){btn.disabled=true;const box=$("aist");box.innerHTML=AI.busy("Writing a story for you…");const lv=AI.level(),topic=TOPICS[Math.floor(Math.random()*TOPICS.length)];
const r=await AI.ask({json:true,max:1800,temp:.8,prompt:`Write a short story for the student about ${topic}. Level ${lv}: 8 to 10 short sentences, mostly words the student knows, at most 4 new useful words. ${lv=="A1"?"Present tense only.":"Mix present and past tense."} Natural Dutch as people in the Netherlands speak it.
Then 3 multiple-choice questions in simple Dutch about the story, 3 options each.
JSON only: {"title":"...","lines":[{"nl":"...","en":"..."}],"questions":[{"q":"...","options":["...","...","..."],"answer":0}]}`});
btn.disabled=false;if(!r.ok){box.innerHTML=AI.errHTML(r);return}const d=r.data,lines=AI.arr(d.lines,14).filter(x=>x&&AI.str(x.nl)&&AI.str(x.en)),qs=AI.arr(d.questions,4).filter(q=>q&&AI.str(q.q)&&Array.isArray(q.options)&&q.options.length>=2&&q.options[q.answer]!=null);
if(lines.length<4){box.innerHTML=AI.errHTML({error:"The story came back incomplete. Try again."});return}
const st={id:"ai"+Date.now(),lv:"Written for you · "+lv,t:AI.str(d.title,80)||"Een verhaal",s:lines.map(l=>[AI.str(l.nl,200),AI.str(l.en,200)]),q:qs.map(q=>{const o=q.options.map(x=>AI.str(String(x),120));const c=o.splice(+q.answer,1)[0];return{q:AI.str(q.q,200),o:[c,...o]}}),via:r.via};
const all=[st,...aiStories()].slice(0,12);lss(AIST,JSON.stringify(all));syncStories();story(st.id)}
const _sp=window.storiesPage;
if(_sp)window.storiesPage=function(){_sp();const mine=aiStories();app.insertAdjacentHTML("beforeend",`<h3>Written for you</h3>${AI.ready()?`<p class="mut" style="margin:0 0 10px">A new story at your level (${E(AI.level())}), with mostly words you know.</p><button class="ghost" id="aisb" style="margin:0 0 12px">Write a new story for me</button><div id="aist"></div>`:`<p class="mut" style="margin:0 0 10px">With the AI teacher (Settings), you get new stories at your level, made from the words you know.</p>`}${mine.length?`<div class="list">${mine.map(s=>row('data-st="'+s.id+'"',E(s.t),s.s.length+" sentences",KD("s:"+s.id)?"✓":"")).join("")}</div>`:""}`);if($("aisb"))$("aisb").onclick=e=>newStory(e.target)};
// ---------- Study mode (Mac app): quit the apps you picked while you study, open them again afterwards ----------
const SEL=()=>{try{return new Set(JSON.parse(lsg("nl-study","[]")))}catch(e){return new Set()}};
async function studyPage(){if(!MAC.on)return show("m");
page("Settings",()=>show("m"),`<h2>Study mode</h2><p class="mut" style="margin:-8px 0 16px">Pick the apps to quit while you study, so the AI teacher has more memory. They are asked to quit the normal way, so they can save your work first. System processes and Finder are never touched.</p><div id="stm">${AI.busy("Looking at your open apps…")}</div>`);
const [r,sy]=await Promise.all([MAC.call("study.apps"),fetch("api/sys",{cache:"no-store"}).then(x=>x.json()).catch(()=>({}))]);if(!$("stm"))return;
if(!r.ok){$("stm").innerHTML=`<p class="mut">${E(r.error||"Study mode isn't available.")}</p>`;return}const sel=SEL(),apps=r.apps||[];
$("stm").innerHTML=`${sy.freeMB>0?`<p>Free memory now: <b>${(sy.freeMB/1024).toFixed(1)} GB</b> of ${Math.round(sy.memMB/1024)} GB.</p>`:""}${r.on?`<div class="fb ok">Study mode is on</div><p class="mut">Quit for now: ${E((r.closed||[]).join(", ")||"nothing")}.</p><button class="pri" id="stend">End Study mode and open them again</button>`:""}
<h3>Open apps</h3><div class="list">${apps.map(a=>`<label class="card" style="cursor:pointer"><span>${E(a.name)}<small>${a.mb?"about "+a.mb+" MB":""}</small></span><input type="checkbox" data-sa="${E(a.id)}"${sel.has(a.id)?" checked":""} style="width:22px;height:22px;margin:0"></label>`).join("")||'<p class="mut">No other apps are open.</p>'}</div>
${apps.length?`<button class="pri" id="stgo">${r.on?"Quit these too":"Start Study mode"}</button>`:""}<div class="seg" style="margin-top:18px"><button id="stauto" class="${lsg("nl-study-auto","0")=="1"?"on":""}">Start Study mode whenever Nederlands opens</button></div><p class="mut" style="margin:10px 0 0">Apps you quit open again when you end Study mode or quit Nederlands.</p>`;
$("stm").onchange=e=>{const c=e.target.closest("[data-sa]");if(!c)return;const s2=SEL();c.checked?s2.add(c.dataset.sa):s2.delete(c.dataset.sa);lss("nl-study",JSON.stringify([...s2]))};
if($("stgo"))$("stgo").onclick=async()=>{const ids=[...SEL()].filter(id=>apps.some(a=>a.id==id));if(!ids.length)return toast("Tick the apps to quit first.");$("stgo").disabled=true;const x=await MAC.call("study.start",{ids,reopen:true});
toast(x.ok?(x.closed&&x.closed.length?"Asked to quit: "+x.closed.join(", ")+". Apps with unsaved work may ask you first.":"Nothing was quit."):x.error||"Study mode failed.");setTimeout(studyPage,1800)};
if($("stend"))$("stend").onclick=async()=>{const x=await MAC.call("study.end",{reopen:true});toast(x.reopened&&x.reopened.length?"Opening again: "+x.reopened.join(", "):"Study mode is off.");setTimeout(studyPage,800)};
$("stauto").onclick=()=>{const on=lsg("nl-study-auto","0")!="1";lss("nl-study-auto",on?"1":"0");$("stauto").classList.toggle("on",on)}}
window.studyPage=studyPage;
if(MAC.on&&lsg("nl-study-auto","0")=="1"){let first=true;try{first=!sessionStorage.getItem("nl-study-run");sessionStorage.setItem("nl-study-run","1")}catch(e){}
const ids=[...SEL()];if(first&&ids.length)setTimeout(()=>MAC.call("study.start",{ids,reopen:true}).then(x=>{if(x.ok&&x.closed&&x.closed.length)toast("Study mode: asked "+x.closed.join(", ")+" to quit.")}),1500)}
// ---------- progress by level (the course runs A1 to C1, so "of 2,000 words" would say little) ----------
const lvTag=n=>(n.match(/^(A2|B1|B2|C1)\b/)||["A1"])[0];
window.levelProg=()=>{const U=window.UNITS||[];if(!U.length)return null;let i=0;while(i<W.length&&S.c[i])i++;
const cur=i>=W.length?"C1":lvTag((U.filter(u=>u[1]<=i).pop()||U[0])[0]),ids=[];
U.forEach((u,k)=>{if(lvTag(u[0])!=cur)return;const e=k+1<U.length?U[k+1][1]:W.length;for(let j=u[1];j<e;j++)ids.push(j)});
const l=window.stageCounts?stageCounts(ids.filter(j=>S.c[j])).learned:0;return{lv:cur,learned:l,total:ids.length}};
// ---------- hub rows ----------
window.learnRows=()=>row('data-h="read"',"Read real Dutch","Paste a letter or a message"+(MAC.on?", or read a photo":""))+row('data-h="mistakes"',"Your mistakes","What goes wrong most, and short lessons")+row('data-h="report"',"Your week","A teacher's report and what to do next")+row('data-h="place"',"Placement test","Already know a unit? Test out of it");
Object.assign(HUB,{read:()=>readPage("",false),mistakes:mistakesPage,report:reportPage,place:placePage,lesson:lessonPage});
window.lessonStep=lessonStep;window.practiseMistake=practiseMistake;window.placeTest=placeTest;
// ---------- clicks ----------
document.querySelectorAll("nav button").forEach(b=>b.addEventListener("click",()=>{LESSON=false}));
addEventListener("click",e=>{const g=s=>e.target.closest(s);let a;
if(a=g("[data-c]")){const c=a.dataset.c;if(c=="lesson")return lessonPage();if(c=="report")return reportPage();if(c=="sync"){show("m");setTimeout(()=>{const s=$("sync");s&&s.scrollIntoView({behavior:"smooth"})},80)}return}
if(a=g("[data-ls]"))return lessonStep(a.dataset.ls);if(g("[data-lsn]"))return lessonPage();
if(a=g("[data-hook]"))return makeHook(+a.dataset.hook,a);
if(a=g("[data-ask]")){if(a.dataset.open)return;a.dataset.open=1;return askPanel(a.dataset.ask,a.parentNode)}
if(a=g("[data-mkp]"))return practiseMistake(a.dataset.mkp);if(a=g("[data-mkl]")){a.disabled=true;return miniLesson(a.dataset.mkl,a.closest(".wbox"))}
if(a=g("[data-pt]"))return placeTest(+a.dataset.pt);
if(a=g("[data-tw]")){document.querySelectorAll(".rd .tw.on").forEach(x=>x.classList.remove("on"));a.classList.add("on");return wordInfo(a.dataset.tw,+a.dataset.li)}
if(a=g("[data-rdl]")){const i=+a.dataset.rdl;if(!S.c[i]){S.c[i]={b:0,d:T(),u:Date.now()};save()}a.outerHTML='<p class="mut">Added. It comes up in your next session.</p>';return}
if(g("[data-lka]")&&LOOK){const inCtx=LOOK.ctx&&fold(LOOK.ctx).includes(fold(bare(LOOK.nl).split(" ")[0])),r=addWord(LOOK.nl,LOOK.en,inCtx?LOOK.ctx:LOOK.ex,inCtx?"":LOOK.exen,"lookup");g("[data-lka]").outerHTML=`<p class="mut">${r.err?E(r.err):r.had?"Already in your words.":"Added. It comes up in your next session."}</p>`}});
})();
