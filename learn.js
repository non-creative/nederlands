// Learn tab (drills, dialogues, grammar), progress details, pacing, backup, reminder, text size
var DR="";
const shuf=a=>a.slice().sort(()=>Math.random()-.5),rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pickOne=a=>a[Math.floor(Math.random()*a.length)];
document.head.append(Object.assign(document.createElement("style"),{textContent:".grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.card{border:0;border-radius:18px;background:var(--bg);color:var(--ink);font:inherit;font-weight:500;font-size:17px;padding:18px;text-align:left;cursor:pointer}.list .card{display:flex;justify-content:space-between;align-items:center;width:100%;margin-top:10px}.card small{color:var(--mut);font-weight:400;font-size:14px}.card:active{opacity:.8}.bars{display:flex;gap:4px;align-items:flex-end;height:60px;margin:6px 0 4px}.bars div{flex:1;display:flex;align-items:flex-end}.bars i{display:block;width:100%;border-radius:4px 4px 0 0;background:var(--ac)}.chips{display:flex;flex-wrap:wrap;gap:8px}.chips span{background:var(--c2);color:var(--on2);border-radius:99px;padding:6px 14px;font-size:15px}.chips .dots{font-size:11px;letter-spacing:2px;opacity:.75;margin-left:4px}.urow{display:flex;justify-content:space-between;font-size:16px;margin:6px 0}.hint{margin:12px 0 0}details h3{margin:18px 0 8px}details .card{background:var(--c)}details .list{padding-bottom:4px}"}));
// ---------- history, pacing ----------
function hist(r,m){S.h=S.h||{};const d=T(),x=S.h[d]||[0,0];x[1]++;if(r)x[0]++;if(m){x[2]=(x[2]||0)+(r?1:0);x[3]=(x[3]||0)+1}S.h[d]=x}
function pace(){const base=NEWD();if(localStorage.getItem("nl-pace")=="0")return{limit:base,msg:""};
const od=Object.keys(S.c).filter(i=>S.c[i].d<T()).length;
if(od>=60)return{limit:0,msg:"No new words today: "+od+" reviews are overdue. Catch up first, then new words come back."};
if(od>=30)return{limit:Math.max(2,Math.round(base/3)),msg:"Fewer new words today: "+od+" reviews are overdue."};
const days=Object.keys(S.h||{}).map(Number).filter(d=>d<=T()&&S.h[d][1]>=5).sort((a,b)=>b-a).slice(0,3);
if(days.length<2)return{limit:base,msg:""};let c=0,t=0;days.forEach(d=>{c+=S.h[d][0];t+=S.h[d][1]});const acc=c/t,pc=Math.round(acc*100);
if(acc<.7)return{limit:Math.max(3,Math.round(base/2)),msg:"Fewer new words today while your accuracy recovers ("+pc+"% recently)."};
if(acc>.92&&streak()>=3)return{limit:base+3,msg:"A few extra new words today. You are doing well ("+pc+"% recently)."};
return{limit:base,msg:""}}
// ---------- number, time and price words ----------
const N1="nul één twee drie vier vijf zes zeven acht negen tien elf twaalf dertien veertien vijftien zestien zeventien achttien negentien".split(" "),TENS=["","","twintig","dertig","veertig","vijftig","zestig","zeventig","tachtig","negentig"];
function nw(n){if(n<20)return N1[n];
if(n<100){const t=TENS[Math.floor(n/10)],u=n%10;if(!u)return t;const ul=u==1?"een":N1[u];return ul+(ul.endsWith("e")?"ën":"en")+t}
if(n<1000){const h=Math.floor(n/100),r=n%100;return(h==1?"honderd":nw(h)+"honderd")+(r?(r==1?"een":nw(r)):"")}return"duizend"}
const pw=(e,c)=>nw(e)+" euro"+(c?" "+nw(c):"");
const hn=n=>{n=n%12||12;return n==1?"één":N1[n]};
function tw(h,m){const nx=hn(h+1);return{0:hn(h)+" uur",5:"vijf over "+hn(h),10:"tien over "+hn(h),15:"kwart over "+hn(h),20:"tien voor half "+nx,25:"vijf voor half "+nx,30:"half "+nx,35:"vijf over half "+nx,40:"tien over half "+nx,45:"kwart voor "+nx,50:"tien voor "+nx,55:"vijf voor "+nx}[m]}
const clk=(h,m)=>String(h).padStart(2,"0")+":"+String(m).padStart(2,"0");
const rt=()=>{const h=rnd(1,23),m=pickOne([0,5,10,15,20,25,30,35,40,45,50,55]);return{s:clk(h,m),w:tw(h,m)}};
const uniq=(good,gen,n=4)=>{const s=new Set([good]);let g=0;while(s.size<n&&g++<60)s.add(gen());return shuf([...s])};
// ---------- drills (each returns a list of questions) ----------
function dNum(){return Array.from({length:10},(_,i)=>{const n=i<4?rnd(0,20):i<7?rnd(21,99):rnd(100,999),w=nw(n);
if(i%2==0)return{k:"dq",p:{h:"Type the number you hear",say:[[w,.7]],slow:[[w,.45]],typed:true,num:true,ans:String(n),reveal:n+" = "+w}};
const o=uniq(w,()=>nw(Math.max(0,Math.min(999,n+pickOne([-10,-1,1,10,rnd(2,9),-rnd(2,9)])))));return{k:"dq",p:{h:"Choose the Dutch",big:String(n),opts:o,ans:o.indexOf(w),reveal:n+" = "+w,aftersay:[[w,.7]]}}})}
function dTime(){return Array.from({length:10},(_,i)=>{const g=rt();
if(i%2==0){const o=uniq(g.w,()=>rt().w);return{k:"dq",p:{h:"How do you say this time?",big:g.s,opts:o,ans:o.indexOf(g.w),reveal:g.s+" = "+g.w,aftersay:[[g.w,.7]]}}}
const o=uniq(g.s,()=>rt().s);return{k:"dq",p:{h:"Listen and choose the time",say:[[g.w,.7]],slow:[[g.w,.45]],opts:o,ans:o.indexOf(g.s),reveal:g.s+" = "+g.w}}})}
function dPrice(){const rp=()=>({e:rnd(1,60),c:pickOne([0,0,25,50,50,75,95,99])}),show=p=>"€ "+p.e+","+String(p.c).padStart(2,"0"),say=p=>pw(p.e,p.c);
return Array.from({length:10},(_,i)=>{const g=rp(),sh=show(g),sy=say(g);
if(i%2==0){const o=uniq(sy,()=>say(rp()));return{k:"dq",p:{h:"How do you say this price?",big:sh,opts:o,ans:o.indexOf(sy),reveal:sh+" = "+sy,aftersay:[[sy,.7]]}}}
const o=uniq(sh,()=>show(rp()));return{k:"dq",p:{h:"Listen and choose the price",say:[[sy,.7]],slow:[[sy,.45]],opts:o,ans:o.indexOf(sh),reveal:sh+" = "+sy}}})}
function dDeHet(){const nouns=W.map((w,i)=>[w,i]).filter(([w])=>/^(de|het) /.test(w[0]));let L=nouns.filter(([w,i])=>S.c[i]);if(L.length<6)L=nouns;
return shuf(L).slice(0,10).map(([w,i])=>{const[art,...r]=w[0].split(" ");return{k:"dq",p:{h:"de or het?",big:r.join(" "),sub:w[1],opts:["de","het"],ans:art=="de"?0:1,reveal:w[0],aftersay:[[w[0],.6]],after:window.guide?guide(i,0,1):""}}})}
const VERBS="werken|work|werk|werkt|werkt|werken;wonen|live|woon|woont|woont|wonen;eten|eat|eet|eet|eet|eten;drinken|drink|drink|drinkt|drinkt|drinken;spreken|speak|spreek|spreekt|spreekt|spreken;begrijpen|understand|begrijp|begrijpt|begrijpt|begrijpen;weten|know|weet|weet|weet|weten;kopen|buy|koop|koopt|koopt|kopen;betalen|pay|betaal|betaalt|betaalt|betalen;komen|come|kom|komt|komt|komen;gaan|go|ga|gaat|gaat|gaan;zijn|be|ben|bent|is|zijn;hebben|have|heb|hebt|heeft|hebben;willen|want|wil|wilt|wil|willen;kunnen|can|kan|kunt|kan|kunnen;zien|see|zie|ziet|ziet|zien;horen|hear|hoor|hoort|hoort|horen;lezen|read|lees|leest|leest|lezen;schrijven|write|schrijf|schrijft|schrijft|schrijven;leren|learn|leer|leert|leert|leren;helpen|help|help|helpt|helpt|helpen;vragen|ask|vraag|vraagt|vraagt|vragen;denken|think|denk|denkt|denkt|denken;zeggen|say|zeg|zegt|zegt|zeggen;praten|talk|praat|praat|praat|praten;bellen|call|bel|belt|belt|bellen;spelen|play|speel|speelt|speelt|spelen;geven|give|geef|geeft|geeft|geven;nemen|take|neem|neemt|neemt|nemen;vinden|find|vind|vindt|vindt|vinden;houden|hold, love|hou|houdt|houdt|houden;blijven|stay|blijf|blijft|blijft|blijven;bestellen|order|bestel|bestelt|bestelt|bestellen;koken|cook|kook|kookt|kookt|koken;kosten|cost|kost|kost|kost|kosten;rijden|drive|rijd|rijdt|rijdt|rijden;lopen|walk|loop|loopt|loopt|lopen;vliegen|fly|vlieg|vliegt|vliegt|vliegen;reizen|travel|reis|reist|reist|reizen;vertrekken|leave|vertrek|vertrekt|vertrekt|vertrekken;slapen|sleep|slaap|slaapt|slaapt|slapen;wassen|wash|was|wast|wast|wassen;zitten|sit|zit|zit|zit|zitten;studeren|study|studeer|studeert|studeert|studeren;proberen|try|probeer|probeert|probeert|proberen;beginnen|begin|begin|begint|begint|beginnen;stoppen|stop|stop|stopt|stopt|stoppen;verdienen|earn|verdien|verdient|verdient|verdienen;zwemmen|swim|zwem|zwemt|zwemt|zwemmen;wandelen|walk|wandel|wandelt|wandelt|wandelen;fietsen|cycle|fiets|fietst|fietst|fietsen;dansen|dance|dans|danst|danst|dansen;zingen|sing|zing|zingt|zingt|zingen;kijken|watch|kijk|kijkt|kijkt|kijken;luisteren|listen|luister|luistert|luistert|luisteren;dragen|wear|draag|draagt|draagt|dragen;zoeken|look for|zoek|zoekt|zoekt|zoeken;sturen|send|stuur|stuurt|stuurt|sturen;krijgen|get|krijg|krijgt|krijgt|krijgen;vergeten|forget|vergeet|vergeet|vergeet|vergeten;passen|fit|pas|past|past|passen;ruilen|exchange|ruil|ruilt|ruilt|ruilen;herhalen|repeat|herhaal|herhaalt|herhaalt|herhalen".split(";");
function dVerb(){const all=VERBS.map(l=>l.split("|"));let vs=all.filter(v=>W.some((w,i)=>(w[0]==v[0]||w[0].startsWith(v[0]+" "))&&S.c[i]));if(vs.length<4)vs=all;
return shuf(vs).slice(0,10).map(v=>{const pi=rnd(0,3),pr=["ik","jij","hij","wij"][pi],f=v.slice(2),o=shuf([...new Set(f)]);
return{k:"dq",p:{h:"Choose the right verb form",big:pr+" ___",sub:v[0]+" (to "+v[1]+")",opts:o,ans:o.indexOf(f[pi]),reveal:pr+" "+f[pi],after:'<p class="mut">ik '+f[0]+" · jij "+f[1]+" · hij "+f[2]+" · wij "+f[3]+"</p>",aftersay:[[pr+" "+f[pi],.75]]}}})}
function dOrder(){const ids=Object.keys(S.c).map(Number).filter(i=>W[i][2].replace(/[{}]/g,"").split(" ").length>=5);return ids.length<3?null:shuf(ids).slice(0,8).map(w=>({w,k:"build"}))}
function startDrill(nm){const q=({Numbers:dNum,Time:dTime,Prices:dPrice,"de or het":dDeHet,"Verb endings":dVerb,"Word order":dOrder})[nm]();
if(!q||!q.length){toast("Learn a few more words first, then try this drill.");return}
ACTIVE=false;RM=false;MISS=[];DR=nm;Q=q;qi=0;H=0;N=0;EX=true;document.body.classList.add("in");step()}
// ---------- one drill question (called from step) ----------
function dqStep(t){const p=t.p;
app.innerHTML=`<div class="top"><button class="x" id="x" aria-label="Close session">×</button><div class="bar"><i style="width:${qi/Q.length*100}%"></i></div></div><h3>${p.h}</h3>`+(p.big?`<div class="big">${p.big}</div>`:"")+(p.sub?`<div class="tr">${p.sub}</div>`:"")+(p.say?`<button class="ghost" id="pl">Play</button><button class="ghost" id="ps">Slow</button>`:"")
+(p.opts?`<div id="opts">${p.opts.map(x=>`<button class="opt">${x}</button>`).join("")}</div>`:`<input id="in" ${p.num?'inputmode="numeric" ':""}autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><button class="pri" id="ck">Check</button>`)+`<div id="fb"></div><button class="pri" id="ok" hidden>Continue</button>`;
let done=false,td=0;
const fin=r=>{if(done)return;done=true;td=Date.now();N++;H+=r;hist(r);if(!S.d.includes(T()))S.d.push(T());save();
$("fb").innerHTML=`<div class="fb ${r?"ok":"bad"}">${r?"Correct":"Not quite"}</div>`+(p.reveal?`<div class="big2">${p.reveal}</div>`:"")+(p.after||"");
if(p.aftersay)say(p.aftersay,0,150);$("ok").hidden=false;if($("ck"))$("ck").hidden=true;setTimeout(()=>$("ok").focus(),60)};
if(p.opts){$("opts").onclick=e=>{const b=e.target.closest(".opt");if(!b||done)return;const k=[...$("opts").children],i=k.indexOf(b);k.forEach((x,j)=>{x.disabled=true;if(j==p.ans)x.classList.add("good");else if(x==b)x.classList.add("miss")});fin(i==p.ans)}}
else{const chk=()=>{const v=$("in").value.replace(/\D/g,"");$("in").disabled=true;fin(v==p.ans)};$("ck").onclick=chk;$("in").onkeydown=e=>{if(e.key=="Enter")chk()};$("in").focus()}
$("ok").onclick=()=>{if(Date.now()-td<600)return;qi++;step()};
if(p.say){$("pl").onclick=()=>say(p.say);$("ps").onclick=()=>say(p.slow||p.say);say(p.say,0,DLY())}}
// ---------- Learn tab: the hub and its pages live in more.js ----------
const respLine=l=>l.split(/\s+/).map(t=>{const q=PW[PL(t)],tail=(t.match(/[^\p{L}]+$/u)||[""])[0];return(q?q[0]:window.nlResp?nlResp(PL(t))||PL(t):PL(t))+tail}).join(" ");
function dialog(i){const d=DIALOGUES[i],icon=spk(0).replace('data-w="0"','data-dline="@"');
app.innerHTML=`<div class="gtop"><button class="x" id="dbk2" aria-label="Back to Dialogues">×</button><span class="mut">Dialogue</span></div><h2>${d.t}</h2><div id="dl">${d.l.map((l,k)=>`<div class="ex say${k%2?" b":""}" style="margin-top:12px"><div><span class="who">${k%2?"Speaker B: ":"Speaker A: "}</span>${l[0]}<div class="tr dtr" hidden>${l[1]}</div><div class="resp dpr" hidden style="font-size:18px">${respLine(l[0])}</div></div>${icon.replace("@",k)}</div>`).join("")}</div>
<div class="acts tight"><button class="ghost" id="dpa">Play all</button><button class="ghost" id="dte">Show English</button><button class="ghost" id="dsp">How to say it</button><button class="ghost" id="dsh">Shadow</button></div>
<h3>Question</h3><div class="big2">${d.q}</div><div id="opts">${d.o.map(x=>`<button class="opt">${x}</button>`).join("")}</div><div id="fb"></div><button class="ghost" id="dbk">Back</button>`;
const tog=(id,cls,off)=>{$(id).onclick=()=>{const hs=document.querySelectorAll(cls),on=hs[0].hidden;hs.forEach(x=>x.hidden=!on);$(id).textContent=on?off:$(id).dataset.l};$(id).dataset.l=$(id).textContent};tog("dte",".dtr","Hide English");tog("dsp",".dpr","Hide pronunciation");
$("dpa").onclick=()=>say(d.l.map((l,k)=>[l[0],.8,550,0,k%2]),0,250);$("dbk").onclick=dialoguesPage;$("dbk2").onclick=dialoguesPage;$("dsh").onclick=()=>shadow(d.l.map((l,k)=>({t:l[0],e:l[1],b:k%2})),d.t,()=>dialog(i));
$("opts").onclick=e=>{const b=e.target.closest(".opt");if(!b||$("opts").dataset.d)return;$("opts").dataset.d=1;const k=[...$("opts").children],ok=k.indexOf(b)==d.a;k.forEach((x,j)=>{x.disabled=true;if(j==d.a)x.classList.add("good");else if(x==b)x.classList.add("miss")});$("fb").innerHTML=`<div class="fb ${ok?"ok":"bad"}">${ok?"Correct":"Not quite"}</div>`;if(ok)markDone("d:"+d.t)}}
app.addEventListener("click",e=>{if(e.target.closest("[data-fix]"))return startFix();if(e.target.closest("[data-grammar]"))return startGrammar();const a=e.target.closest("[data-dr]");if(a)return startDrill(a.dataset.dr);const b=e.target.closest("[data-dl]");if(b)return dialog(+b.dataset.dl);
const s=e.target.closest("[data-dline]");if(s){const m=app.querySelector("h2").textContent,d=DIALOGUES.find(x=>x.t==m);if(d)say([[d.l[+s.dataset.dline][0],.8,0,0,+s.dataset.dline%2]])}});
// ---------- needs attention: weak words, and a focused session that fixes them ----------
// A word is weak once it has been missed. It recovers after WREC correct recalls on separate days (one success per day counts).
const WREC=2,FIXN=5,wkS=c=>c.s!=null?c.s:(c.b>=4?WREC:0);
function recS(c,r){if(r){if(c.sd!=T()){c.s=wkS(c)+1;c.sd=T()}}else c.s=0;c.u=Date.now()}
const isWeak=c=>!!c&&((c.l||0)>0||(c.al||0)>=2)&&wkS(c)<WREC;
// honest progress: 1 just met (seen, not yet recalled), 2 learning, 3 learned (recalled on 2+ later days and not weak)
// learned also needs proof of recall (pv): typed or used from memory at least once. Levels earned by multiple choice in older versions wait for a check.
function stageOf(c){return !c?0:c.b>=3&&c.pv&&!isWeak(c)?3:c.b>=1?2:1}
const toConfirm=()=>Object.keys(S.c).map(Number).filter(i=>W[i]&&S.c[i].b>=3&&!S.c[i].pv&&!isWeak(S.c[i])).sort((a,b)=>a-b);
// a quick check, like a teacher asking: type each word from memory. Right confirms it (no level change); wrong counts as forgotten.
function startVerify(ids){ids=(ids&&ids.length?ids:toConfirm()).slice(0,15);if(!ids.length){toast("Nothing to check right now.");return}
ACTIVE=true;AD=T();RM=false;EX=false;MISS=[];DR="";Q=shuf(ids).map(w=>({w,k:"en2nl",vc:1}));qi=0;H=0;N=0;document.body.classList.add("in");step()}
function stageCounts(ids){const n=[0,0,0,0];(ids||Object.keys(S.c).map(Number)).forEach(i=>{if(W[i])n[stageOf(S.c[i])]++});return{met:n[1],learning:n[2],learned:n[3]}}
function weakIds(){const t=T();return Object.keys(S.c).map(Number).filter(i=>W[i]&&isWeak(S.c[i]))
.sort((a,b)=>{const x=S.c[a],y=S.c[b],da=x.sd==t&&x.s>0?1:0,db=y.sd==t&&y.s>0?1:0;return da-db||(y.l||0)-(x.l||0)||x.b-y.b})}
// what went wrong last time, and which word it really belongs to (teaches the contrast, not just the answer)
function fixNote(w){const c=S.c[w]||{},l=c.l||0,wa=c.wa;let x=l?"Missed "+l+" time"+(l==1?"":"s")+".":c.al?"You almost had it "+c.al+" times, but the spelling slipped.":"You missed this one today.";
if(wa&&nz(wa)&&nz(wa)!=nz(W[w][0])&&wa!=W[w][1]){const j=W.findIndex((v,k)=>k!=w&&(v[1]==wa||nz(v[0])==nz(wa)));x+=" Last time you answered “"+hx(wa)+"”"+(j>=0?", which is <b>"+hx(W[j][0])+"</b> ("+hx(W[j][1])+").":".")}
return`<p class="mut" style="margin:10px 0 0">${x} Read it and listen first, then you will practise it step by step.</p>`}
// re-teach -> recognise -> hear -> produce with a hint -> use in a sentence, interleaved across words; then a graded recall at the end
function startFix(ids){ids=[...new Set((ids&&ids.length?ids:weakIds()).filter(i=>S.c[i]))].slice(0,FIXN);if(!ids.length){toast("Nothing needs attention right now.");return}
window.DR="";DR="";MISS=[];EX=false;RM=true;
const L=[],STP=[["rv",0],["mc",2],["lw",4],["en2nl",6],["cloze",9]];
ids.forEach((w,k)=>STP.forEach(([kd,o],j)=>L.push({at:k*2+o,j,it:kd=="rv"?{w,k:"intro",rv:1}:{w,k:kd,ls:1,h:kd=="en2nl"?1:0}})));
L.sort((a,b)=>a.at-b.at||b.j-a.j);
Q=[...L.map(x=>x.it),...shuf(ids).map(w=>({w,k:"en2nl",fx:1}))];qi=0;H=0;N=0;ACTIVE=true;AD=T();document.body.classList.add("in");step()}
function finFix(){ACTIVE=false;RM=false;const t=T(),ids=[...new Set(Q.filter(x=>x.fx).map(x=>x.w))],left=weakIds().filter(i=>!ids.includes(i)),
st=i=>{const c=S.c[i];return wkS(c)>=WREC?"Fixed":c.sd==t&&c.s>0?"Check again tomorrow":"Back again soon"};
app.innerHTML=`<h2>Practice complete</h2><p class="mut">${ids.filter(i=>Q.some(x=>x.fx&&x.w==i&&x.res)).length} of ${ids.length} recalled from memory at the end.</p><h3>Your weak words</h3>${ids.map(i=>`<div class="urow"><span>${W[i][0]} · ${W[i][1]}</span><span class="mut">${st(i)}</span></div>`).join("")}
<p class="mut" style="margin-top:14px">A word you got right comes back tomorrow. Getting it right again after a night’s sleep is what makes it stick, and then it leaves Needs attention.</p>${left.length?`<button class="pri" id="fxl">Practise ${Math.min(FIXN,left.length)} more</button>`:""}<button class="${left.length?"ghost":"pri"}" id="bk" style="width:100%">Back to today</button>`;
if($("fxl"))$("fxl").onclick=()=>startFix(left);$("bk").onclick=()=>show("p")}
// ---------- progress details on the Today screen ----------
function progressHTML(){const t=T(),H0=S.h||{},ids=Object.keys(S.c).map(Number);if(!ids.length)return"";
let c=0,n=0,mo=0,mt=0;Object.values(H0).forEach(x=>{c+=x[0];n+=x[1]});for(let k=0;k<30;k++){const x=H0[t-k];if(x&&x[3]){mo+=x[2]||0;mt+=x[3]}}
const bars=Array.from({length:14},(_,k)=>{const x=H0[t-13+k],h=x&&x[1]?Math.max(6,Math.round(x[0]/x[1]*58)):4;return`<div title="${x?x[0]+" of "+x[1]+" correct":"no practice"}"><i style="height:${h}px;opacity:${x&&x[1]?1:.25}"></i></div>`}).join("");
const tomorrow=ids.filter(i=>S.c[i].d==t+1).length,strong=ids.filter(i=>S.c[i].b>=4&&S.c[i].pv).length,
shaky=weakIds(),
us=(window.UNITS||[["Basics",0]]).map((u,k,a)=>{const e=k+1<a.length?a[k+1][1]:W.length,l=stageCounts(ids.filter(i=>i>=u[1]&&i<e));return`<div class="urow"><span>${u[0]}</span><span>${l.learned} of ${e-u[1]}${l.met+l.learning?` <small class="mut">+${l.met+l.learning} in progress</small>`:""}</span></div>`}).join("");
return`<details><summary>Progress details</summary><h3>Accuracy, last 14 days${n?" · "+Math.round(c/n*100)+"% overall":""}</h3><div class="bars">${bars}</div>
<h3>Memory</h3><div class="urow"><span>Long-term recall</span><span>${mt>=5?Math.round(mo/mt*100)+"%":"not enough reviews yet"}</span></div><p style="font-size:14px;margin:0 0 8px">Words you learned over a week ago that you still got right, last 30 days.</p><div class="urow"><span>Reviews tomorrow</span><span>${tomorrow}</span></div><div class="urow"><span>Strong words</span><span>${strong}</span></div>
${shaky.length?`<h3>Needs attention · ${shaky.length}</h3><p class="mut" style="margin:0 0 10px">Words you have missed or keep misspelling. Each one leaves this list once you recall it correctly on ${WREC} different days.</p><div class="chips">${shaky.slice(0,12).map(i=>`<span>${W[i][0]} · ${W[i][1]} <small class="dots">${"●".repeat(Math.min(WREC,wkS(S.c[i])))}${"○".repeat(WREC-Math.min(WREC,wkS(S.c[i])))}</small></span>`).join("")}${shaky.length>12?`<span>+${shaky.length-12} more</span>`:""}</div><button class="pri" data-fix>Practise ${Math.min(FIXN,shaky.length)} weak word${Math.min(FIXN,shaky.length)==1?"":"s"}</button>`:""}<h3>Units</h3><p class="mut" style="margin:0 0 8px">Learned words per unit. A word counts as learned once you have recalled it correctly on two later days.</p>${us}</details>`}
// ---------- Settings extras ----------
const seg=(id,opts,cur)=>`<div class="seg" id="${id}">${opts.map(([v,l])=>`<button data-v="${v}"${v==cur?' class="on"':""}>${l}</button>`).join("")}</div>`;
function share(f){if(navigator.canShare&&navigator.canShare({files:[f]}))return navigator.share({files:[f]}).catch(()=>{});const a=document.createElement("a");a.href=URL.createObjectURL(f);a.download=f.name;document.body.append(a);a.click();a.remove()}
function remind(){const [h,m]=($("rt").value||"19:00").split(":"),d=new Date(),p=n=>String(n).padStart(2,"0"),ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Nederlands//EN","BEGIN:VEVENT","UID:nederlands-daily@"+location.host,"DTSTAMP:"+new Date().toISOString().replace(/[-:]|\.\d+/g,""),"DTSTART:"+d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+"T"+p(h)+p(m)+"00","DURATION:PT15M","RRULE:FREQ=DAILY","SUMMARY:Dutch practice","DESCRIPTION:Open the Nederlands app and do a short session.","URL:"+location.href.split("#")[0].split("?")[0],"BEGIN:VALARM","TRIGGER:PT0M","ACTION:DISPLAY","DESCRIPTION:Dutch practice","END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n");
share(new File([ics],"dutch-practice.ics",{type:"text/calendar"}))}
function paintLearnSettings(){const el=$("ls");if(!el)return;const g=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
el.innerHTML=`<h3>Text size</h3>${seg("zs",[[".92","Small"],["1","Normal"],["1.15","Large"]],g("nl-size")||"1")}<h3>Learning</h3><p class="mut" style="margin:0 0 8px">Smart pacing: fewer new words when accuracy dips, a few more when you are doing well</p>${seg("pc",[["1","On"],["0","Off"]],g("nl-pace")=="0"?"0":"1")}<p class="mut" style="margin:14px 0 8px">Hide pronunciation help for words you know well</p>${seg("fd",[["1","On"],["0","Off"]],g("nl-fade")=="0"?"0":"1")}
<h3>Daily reminder</h3><input type="time" id="rt" value="19:00" style="margin-top:0"><button class="ghost" id="rb" style="margin-top:12px">Add to calendar</button><p class="mut" style="margin-top:10px">Adds a repeating daily event with an alert. Your phone asks you to confirm it.</p>
<h3>Backup</h3><button class="ghost" id="ex" style="margin-top:0">Export progress</button><button class="ghost" id="im" style="margin-top:0">Import progress</button><input type="file" id="imf" accept="application/json,.json" hidden>`;
const bind=(id,key,after)=>$(id).querySelectorAll("button").forEach(b=>b.onclick=()=>{try{localStorage.setItem(key,b.dataset.v)}catch(e){}$(id).querySelectorAll("button").forEach(x=>x.classList.toggle("on",x==b));after&&after(b.dataset.v)});
bind("zs","nl-size",v=>document.documentElement.style.setProperty("--zoom",v));bind("pc","nl-pace");bind("fd","nl-fade");
$("rb").onclick=remind;$("ex").onclick=()=>share(new File([JSON.stringify({app:"nederlands",v:1,at:Date.now(),S})],"nederlands-progress.json",{type:"application/json"}));
$("im").onclick=()=>$("imf").click();
$("imf").onchange=async()=>{try{const o=JSON.parse(await $("imf").files[0].text());if(!o||!o.S||!o.S.c)throw 0;S=merge(S,o.S);save();toast("Imported. You now have "+Object.keys(S.c).length+" words.")}catch(e){toast("That file is not a Nederlands backup.")}$("imf").value=""}}

// ---------- grammar practice ----------
const GQ=[
{q:"___ huis is groot.",o:["De","Het"],a:1,why:"Huis is a het-word: het huis."},
{q:"Ik ___ in Amsterdam.",o:["woon","woont","wonen"],a:0,why:"With ik, use the stem: ik woon."},
{q:"Morgen ___ ik naar mijn werk.",o:["ga","ik ga","gaat"],a:0,why:"In a main sentence, the verb stays in second position: Morgen ga ik…"},
{q:"___ je Nederlands?",o:["Spreek","Spreekt","Jij spreekt"],a:0,why:"Yes/no questions start with the verb. The -t drops from spreek when je follows it."},
{q:"Ik heb ___ fiets.",o:["niet een","geen","niet"],a:1,why:"Use geen to negate a noun with an indefinite or no article: geen fiets."},
{q:"Ik bel mijn broer ___.",o:["op","aan","uit"],a:0,why:"A separable verb sends its prefix to the end: opbellen → Ik bel … op."},
{q:"Ik blijf thuis omdat ik moe ___.",o:["ben","is","zijn"],a:0,why:"After omdat, the conjugated verb goes at the end: omdat ik moe ben."},
{q:"Dat is ___ duur.",o:["geen","niet","nee"],a:1,why:"Use niet to negate an adjective: niet duur."},
{q:"Ik wil Nederlands ___.",o:["leer","leert","leren"],a:2,why:"After a modal verb like wil, use the infinitive at the end: wil … leren."},
{q:"Hij helpt ___ morgen.",o:["ik","mij","mijn"],a:1,why:"The help goes to me, so use the object form: mij. Ik does the action, mijn means my."},
{q:"Dit is ___ huis.",o:["ons","onze","wij"],a:0,why:"Huis is a het-word, so ons. Onze is for de-words and plurals: onze fiets."},
{q:"___ boek is goed.",o:["Deze","Dit","Die"],a:1,why:"Boek is a het-word, so dit (this) or dat (that). Deze and die are for de-words and plurals."},
{q:"Utrecht is ___ dan Amsterdam.",o:["kleiner","meer klein","kleinst"],a:0,why:"To compare two things, add -er and use dan: kleiner dan. Kleinst means the smallest."}
];
const GQEN={"___ huis is groot.":"The house is big.","Ik ___ in Amsterdam.":"I live in Amsterdam.","Morgen ___ ik naar mijn werk.":"Tomorrow I am going to work.","___ je Nederlands?":"Do you speak Dutch?","Ik heb ___ fiets.":"I don\u2019t have a bike.","Ik bel mijn broer ___.":"I am calling my brother.","Ik blijf thuis omdat ik moe ___.":"I am staying home because I am tired.","Dat is ___ duur.":"That is not expensive.","Ik wil Nederlands ___.":"I want to learn Dutch.","Hij helpt ___ morgen.":"He is helping me tomorrow.","Dit is ___ huis.":"This is our house.","___ boek is goed.":"This book is good.","Utrecht is ___ dan Amsterdam.":"Utrecht is smaller than Amsterdam."};
let GROUND=[];let gqi=0,gok=0;
function startGrammar(){GROUND=shuf(GQ);gqi=0;gok=0;grammarStep()}
function grammarStep(){
if(gqi>=GROUND.length){
app.innerHTML=`<h2>Grammar complete</h2><p class="mut">${gok} of ${GROUND.length} correct.</p><button class="pri" id="gragain">Practice again</button><button class="ghost" id="grback" style="margin-top:14px">Back to Grammar</button>`;
$("gragain").onclick=startGrammar;$("grback").onclick=gramPage;return}
const q=GROUND[gqi];
app.innerHTML=`<div class="top"><button class="x" id="grclose" aria-label="Back to Grammar">×</button><div class="bar"><i style="width:${gqi/GROUND.length*100}%"></i></div></div><h3>Grammar · ${gqi+1} of ${GROUND.length}</h3><div class="big2">${q.q}</div>${GQEN[q.q]?`<div class="tr">${GQEN[q.q]}</div>`:""}<div id="opts">${shuf(q.o.map((x,i)=>({x,i}))).map(({x,i})=>`<button class="opt" data-gi="${i}">${x}</button>`).join("")}</div><div id="fb"></div><button class="pri" id="grnext" hidden>Continue</button>`;
$("grclose").onclick=gramPage;
$("opts").onclick=e=>{const b=e.target.closest("[data-gi]");if(!b||$("opts").dataset.done)return;$("opts").dataset.done=1;const ok=+b.dataset.gi===q.a;if(ok)gok++;[...$("opts").children].forEach(x=>{x.disabled=true;if(+x.dataset.gi===q.a)x.classList.add("good");else if(x===b)x.classList.add("miss")});const full=q.q.replace("___",q.o[q.a]);if(typeof GS!="undefined")GS=[full];
$("fb").innerHTML=`<div class="fb ${ok?"ok":"bad"}">${ok?"Correct":"Not quite"}</div><div class="ex"><div>${hx(full)}${GQEN[q.q]?`<br><i>${GQEN[q.q]}</i>`:""}</div>${window.gIcon?gIcon(0):""}</div>${window.sayHTML?sayHTML(full):""}${window.whyText?whyText(full,true,{t:"The rule",x:q.why}):`<p class="mut">${q.why}</p>`}`;say(full,.8,150);$("grnext").hidden=false};
$("grnext").onclick=()=>{gqi++;grammarStep()}}
