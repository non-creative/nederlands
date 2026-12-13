// Explains each example sentence the way a teacher annotates one on the board:
// what the grammar is doing and why, plus a word-by-word gloss.
// Uses the grammar lessons in grammar.js (GT) and adds rules for things no lesson covers.
(()=>{
document.head.append(Object.assign(document.createElement("style"),{textContent:
"details.why{margin-top:16px;border-radius:16px;background:var(--bg);padding:2px 16px}details.why>summary{padding:12px 0;font-weight:500;cursor:pointer;color:var(--ac)}"+
".whyn{padding:10px 0 12px;border-top:1px solid var(--line)}.whyn .wt{display:block;font-size:12.5px;color:var(--mut);margin-bottom:3px}.whyn p{margin:0;font-size:16px;line-height:1.55}"+
".whyn .wr{margin-top:4px!important;color:var(--mut);font-size:14.5px!important}.wbw{display:flex;flex-wrap:wrap;gap:8px 14px;padding:10px 0 14px;border-top:1px solid var(--line)}"+
".wbw span{display:flex;flex-direction:column;font-size:17px;line-height:1.25}.wbw small{font-size:12.5px;color:var(--mut)}"}));

const low=x=>x.toLowerCase().replace(/[’']/g,"'").replace(/[^\p{L}']/gu,"");
const SUBJ="ik jij je u hij zij ze het wij we jullie".split(" ");
const PRON={ik:"I",jij:"you",je:"you",u:"you (polite)",hij:"he",zij:"she, they",ze:"she, they",het:"it, the",wij:"we",we:"we",jullie:"you (all)",
mij:"me",me:"me",mijn:"my",jouw:"your",uw:"your (polite)",zijn:"his; are",haar:"her",ons:"us",onze:"our",hun:"their",hem:"him",zich:"himself, herself",
de:"the",een:"a, an",en:"and",of:"or",maar:"but",want:"because",niet:"not",geen:"no, not a",in:"in",op:"on",met:"with",naar:"to",van:"of, from",voor:"for",
bij:"at, near",aan:"on, at",uit:"out of, from",om:"at, around",te:"to; too",is:"is",ben:"am",bent:"are",heb:"have",hebt:"have",heeft:"has",hebben:"have",
er:"there",dat:"that",dit:"this",die:"that, those",deze:"this, these",wat:"what",waar:"where",hoe:"how",wie:"who",wanneer:"when",waarom:"why",
ook:"also",nog:"still, more",al:"already",heel:"very",erg:"very",zo:"so",veel:"a lot",graag:"gladly",hier:"here",daar:"there",nu:"now",dan:"then; than",
vandaag:"today",morgen:"tomorrow",gisteren:"yesterday",elke:"every",elk:"every",alle:"all",per:"per",over:"about; in",tot:"until",na:"after",zonder:"without",
door:"through, by",even:"a moment",was:"was",waren:"were",had:"had",wil:"want",kan:"can",moet:"must",mag:"may",ga:"go",gaat:"goes",gaan:"go",
omdat:"because",als:"if, when",toen:"when (past)",dus:"so",nooit:"never",altijd:"always",vaak:"often",soms:"sometimes",meer:"more",weer:"again",
alstublieft:"please (polite)",alsjeblieft:"please",bedankt:"thanks",ja:"yes",nee:"no",hoeveel:"how much",welke:"which",laat:"late",vroeg:"early"};
let GL=null;
function gloss(){if(GL)return GL;GL={};
try{((typeof VERBS<"u"?VERBS:null)||[]).forEach(v=>{const p=v.split("|");p.slice(2).concat(p[0]).forEach(f=>{if(f&&!GL[f])GL[f]=p[1]})})}catch(e){}
W.forEach(w=>{const h=w[0].replace(/^(de|het) /,""),m=w[1].replace(/^to /,"").split(/[,;(]/)[0].trim();if(!/\s/.test(h)&&!GL[low(h)])GL[low(h)]=m;
const tg=(w[2].match(/\{(.+?)\}/)||[])[1];if(tg&&!/\s/.test(tg)&&!GL[low(tg)])GL[low(tg)]=m});
try{((typeof GPL<"u"?GPL:null)||[]).forEach(x=>{const [a,b]=x.split("|");if(GL[a]&&!GL[low(b)])GL[low(b)]=GL[a]+" (more than one)"})}catch(e){}
try{((typeof GDIM<"u"?GDIM:null)||[]).forEach(x=>{const [a,b]=x.split("|");if(GL[a]&&!GL[low(b)])GL[low(b)]="little "+GL[a]})}catch(e){}
Object.assign(GL,PRON);return GL}

const INF=()=>{const s=new Set(["zijn","hebben","gaan","komen","doen","zien","maken","werken","eten","drinken","slapen","lezen","schrijven","kopen","betalen","leren","spelen","koken","bellen","wonen","helpen","zeggen","vragen","praten","lopen","fietsen","rijden","nemen","geven","halen","brengen","wachten","beginnen","stoppen","blijven","worden","weten","kennen","denken","vinden","horen","zitten","staan","liggen","zwemmen","dansen","zingen","reizen","studeren","winkelen","sporten","rusten","douchen","opstaan","opruimen","afspreken","meenemen","terugkomen","schoonmaken","invullen","uitgaan","opbellen","boodschappen"]);
try{((typeof VERBS<"u"?VERBS:null)||[]).forEach(v=>s.add(v.split("|")[0]))}catch(e){}try{((typeof GSEP<"u"?GSEP:null)||[]).forEach(v=>{const[f,p]=v.split("|");s.add(p+f.split(" ")[2])})}catch(e){}
W.forEach(w=>{if(/^to /.test(w[1])&&/en$/.test(w[0]))s.add(w[0])});return s};
let INFS=null;const isInf=w=>(INFS||(INFS=INF())).has(low(w));

// ---- rules no lesson covers ----
const R=[
{t:"Polite you",f:(s,w)=>w.includes("u")&&!/^u$/i.test(w[0]||"")?"u is the polite way to say you, for strangers, older people and in shops. The verb takes the same form as with hij: u werkt, u bent, u heeft.":
 w[0]=="u"?"u is the polite way to say you. It takes the hij form of the verb: u werkt, u bent, u heeft.":null},
{t:"Commands",f:(s,w)=>{const v=w[0];if(!v||SUBJ.includes(v)||/\?$/.test(s))return null;const st=stemSet();if(!st.has(v)||SUBJ.includes(w[1]||"")||isInf(v))return null;
 return "This is a command, so there is no subject. Use the stem of the verb on its own: "+w[0]+"."}},
{t:"Yes or no question",f:(s,w)=>{if(!/\?$/.test(s)||!SUBJ.includes(w[1]||"")||QW.includes(w[0])||!(forms().has(w[0])||stemSet().has(w[0])))return null;
 const drop=(w[1]=="je"||w[1]=="jij")&&stemSet().has(w[0])&&!/t$/.test(w[0])&&ksT().has(w[0]+"t");
 return "There is no question word, so the verb comes first and the subject second."+(drop?" With je or jij after the verb, the -t drops: je "+w[0]+"t becomes "+w[0]+" je?":"")}},
{t:"There is, there are",f:(s,w)=>{const i=w.indexOf("er");return i>=0&&/^(is|zijn|was|waren)$/.test(w[i+1]||w[i-1]||"")?"Er is means there is, er zijn means there are. Dutch needs er where English says there.":null}},
{t:"Going to",f:(s,w)=>{const i=w.findIndex(x=>/^(ga|gaat|gaan)$/.test(x));if(i<0||i>2)return null;const l=w[w.length-1];
 return l!=w[i]&&isInf(l)&&l!="gaan"?"gaan + a verb at the end talks about the future, like going to in English: "+w[i]+" … "+l+".":null}},
{t:"Will, would",f:(s,w)=>{const i=w.findIndex(x=>/^(zal|zult|zullen|zou|zouden)$/.test(x));const l=w[w.length-1];
 return i>=0&&i<=2&&isInf(l)?w[i]+" takes place 2 and the other verb goes to the end in its -en form, just like wil, kan and moet.":null}},
{t:"graag",f:(s,w)=>w.includes("graag")?"Put graag after the verb to say you like doing something: ik drink graag koffie means I like drinking coffee. Ik wil graag … is a polite I would like.":null},
{t:"Liking something",f:(s,w)=>w.some(x=>/^vind|^vindt|^vinden$/.test(x))&&w.some(x=>/^(leuk|lekker|mooi|fijn|goed|vervelend|moeilijk|makkelijk|interessant|saai)$/.test(x))?"iets leuk vinden means to like something (literally to find it nice). The describing word goes to the end: Ik vind het leuk.":null},
{t:"te + verb",f:(s,w)=>{const i=w.lastIndexOf("te");return i>=0&&i<w.length-1&&isInf(w[i+1])?(w.includes("om")?"om … te + verb means in order to. The verb goes to the end, with te in front of it.":w.some(x=>/^(probeer|probeert|proberen|vergeet|vergeten|begin|begint|beginnen|hoop|hoopt|hopen)$/.test(x))?"After verbs like proberen, vergeten, beginnen and hopen, the next verb comes at the end with te in front: te "+w[i+1]+".":"te + verb works like to + verb in English, and it goes at the end: te "+w[i+1]+(gloss()[w[i+1]]?" means to "+gloss()[w[i+1]].replace(/^to /,""):"")+"."):null}},
{t:"Telling the time",f:(s,w)=>{const i=w.indexOf("half");return i>=0&&NUM.includes(w[i+1]||"")?"Dutch counts toward the next hour: half "+w[i+1]+" means half an hour before "+w[i+1]+", so "+((NUM.indexOf(w[i+1])+10)%12+1)+":30.":null}},
{t:"Hungry, thirsty",f:(s,w)=>w.some(x=>/^(heb|hebt|heeft|hebben|had)$/.test(x))&&w.some(x=>/^(honger|dorst|haast|gelijk)$/.test(x))&&!w.includes("is")?"Dutch uses hebben (to have) here, where English uses to be: ik heb honger is I am hungry, literally I have hunger.":null},
{t:"Myself, yourself",f:(s,w)=>/(voel|was|haast|vergis|herinner|verveel|kleed|scheer|ontspan|schaam|concentreer)\p{L}* (me|je|zich|ons)\b/iu.test(s)?"This verb needs me, je or zich, like voelen in ik voel me goed (I feel good). English often leaves it out.":null},
{t:"Comparing",f:(s,w)=>{const i=w.indexOf("dan");return i>0&&/\p{L}{2,}er$/u.test(w[i-1])?"To compare, add -er to the describing word and use dan for than: "+w[i-1]+" dan.":null}},
{t:"Simple past",f:(s,w)=>{const i=w.findIndex(v=>/^(was|waren|had|hadden)$/.test(v)),x=w[i];if(x=="was"&&/^(ik|jij|je|u)$/.test(w[i-1]||"")&&/^(mijn|je|jouw|uw|zijn|haar|ons|onze|hun|de|een)$/.test(w[i+1]||""))return null;return x?x+" is the simple past of "+(/^w/.test(x)?"zijn":"hebben")+". People use it a lot, even in speech: ik was moe, ik had tijd.":null}},
{t:"Verb in second place",f:(s,w)=>{if(/\?$/.test(s)||SUBJ.includes(w[0]))return null;const p=w.findIndex((x,i)=>i>=2&&SUBJ.includes(x));if(p<2||p>6)return null;
 const v=w[p-1];if(NOTV.includes(v)||!forms().has(v)||/,/.test(s.split(/\s+/).slice(0,p).join(" ")))return null;if(w.slice(0,p-1).some(x=>forms().has(x)&&!NOTV.includes(x)))return null;
 const first=s.split(/\s+/).slice(0,p-1).join(" ").replace(/[,]$/,"");
 return "The sentence starts with “"+first+"”, so that is place 1. The verb “"+v+"” stays in place 2, and the subject “"+w[p]+"” moves behind it."}},
{t:"Time, manner, place",f:(s,w)=>{const t=w.findIndex((x,i)=>i>0&&TIME.includes(x)),p=w.findIndex((x,i)=>i>t&&(/^(naar|in|bij)$/.test(x)&&i<w.length-1||x=="thuis"));
 return t>0&&p>t&&w.slice(t,p).length<6?"After the verb, Dutch usually puts time first, then how, then place: "+w[t]+" comes before "+w[p]+".":null}}
];
const QW="waar wat hoe waarom wanneer wie welke welk hoeveel hoelang".split(" ");
const NUM="nul een twee drie vier vijf zes zeven acht negen tien elf twaalf".split(" ");
const TIME="vandaag morgen gisteren vanavond vanmiddag vanochtend straks nu altijd vaak soms nooit om elke".split(" ");
let STS=null,KST=null;let FS=null;const NOTV="de het een in op met naar van voor bij aan uit om te en of maar niet geen ook nog al heel erg zo veel graag hier daar nu dan vandaag morgen gisteren elke elk dit dat die deze mijn je jouw zijn haar onze hun".split(" ");
function forms(){if(FS)return FS;FS=new Set("ben bent is zijn heb hebt heeft hebben ga gaat gaan kom komt komen wil wilt willen kan kunt kun kunnen moet moeten mag mogen zal zult zullen zou zouden doe doet doen was waren had hadden regent sneeuwt".split(" "));try{(typeof VERBS<"u"?VERBS:[]).forEach(v=>v.split("|").slice(2).forEach(f=>FS.add(f)))}catch(e){}return FS}

function stemSet(){if(STS)return STS;STS=new Set();try{((typeof VERBS<"u"?VERBS:null)||[]).forEach(v=>STS.add(v.split("|")[2]))}catch(e){}"kom ga doe zie maak wacht kijk luister lees schrijf neem geef help bel loop zeg vraag pak zet stop eet drink kook koop betaal blijf zit sta ga".split(" ").forEach(x=>STS.add(x));return STS}
function ksT(){if(KST)return KST;KST=new Set();try{((typeof VERBS<"u"?VERBS:null)||[]).forEach(v=>KST.add(v.split("|")[3]))}catch(e){}return KST}

// ---- notes for one sentence ----
const C=new Map();
function notes(raw,wi){const key=raw+"|"+(wi==null?"":wi);if(C.has(key))return C.get(key);
const s=raw.replace(/[{}]/g,"").trim(),w=s.split(/\s+/).map(low),out=[],seen=new Set(),add=(t,x,rule)=>{if(!x||seen.has(t))return;seen.add(t);out.push({t,x,rule})};
// the word being learned
if(wi!=null&&W[wi]){const [nl,en]=W[wi],tg=(raw.match(/\{(.+?)\}/)||[])[1]||"",art=(nl.match(/^(de|het) (.+)$/)||[]);
 if(art.length){const n=art[2],ltg=low(tg),d=(typeof GDIM<"u"?GDIM:null)&&GDIM.find(x=>x.split("|")[1]==ltg),pl=(typeof GPL<"u"?GPL:null)&&GPL.find(x=>x.split("|")[1]==ltg);
  if(pl&&low(n)!=ltg)add("Plural",tg+" is the plural of "+n+". "+((typeof gPlWhy<"u"?gPlWhy:null)?gPlWhy(...pl.split("|")):"")+" Plurals always take de.");
  else if(d&&low(n)!=ltg)add("Small words (-je)",tg+" is the small form of "+n+". Words ending in -je are always het-words.");
  else add("de or het",n+" is a "+art[1]+"-word: "+art[1]+" "+n+(art[1]=="het"?". In the plural every noun takes de.":"."),GTr("dehet"))}
 else if(tg&&low(tg)==low(nl)&&/^(be|ver|ge|her|ont)\p{L}+en$/u.test(nl)&&/^to /.test(en)&&w[w.length-1]==low(tg)&&w.some(x=>/^(heb|hebt|heeft|hebben|ben|bent|is|zijn)$/.test(x)))add("Past form",tg+" is also the past form of "+nl+": it looks the same, because verbs starting with "+nl.match(/^(be|ver|ge|her|ont)/)[1]+"- get no ge-. It goes to the end, after heb or ben.",GTr("perfect"));
 else if(tg&&low(tg)!=low(nl)&&/en$/.test(nl)&&!/\s/.test(nl)){const v=((typeof VERBS<"u"?VERBS:null)||[]).map(x=>x.split("|")).find(x=>x[0]==nl);
  const subj=w.slice(0,w.indexOf(low(tg.split(" ")[0]))+2).find(x=>SUBJ.includes(x));
  if(v&&v.slice(2).includes(low(tg)))add("Verb form",tg+" is "+nl+" for "+(subj||"this subject")+". The forms: ik "+v[2]+", jij "+v[3]+", hij "+v[4]+", wij "+v[5]+".",GTr("present"));
  else if(/^ge/.test(low(tg))||w.some(x=>/^(heb|hebt|heeft|hebben|ben|bent|is|zijn)$/.test(x))&&/(d|t|en)$/.test(low(tg))&&!(v&&v.slice(2).includes(low(tg)))){const pre=(nl.match(/^(be|ver|ge|her|ont|er)/)||[])[1];
  add("Past form",tg+" is the past form of "+nl+". It goes to the end, after heb or ben."+(pre&&!/^ge/.test(low(tg))?" No ge- here, because "+nl+" starts with "+pre+"-.":""),GTr("perfect"))}
  else add("Verb form",tg+" is a form of "+nl+", changed to fit "+(subj||"the subject")+".")}}
// grammar lessons
const SS=s.split(/(?<=[.!?])\s+/).filter(Boolean);
if((typeof GT<"u"?GT:null))for(const T of GT){if(seen.has(T.t))continue;let hit=null;
 try{outer:for(const z of SS)for(const k of T.keys()){const ls=z.toLowerCase().replace(/’/g,"'");if(T.pre&&!T.pre(ls,k))continue;const r=T.mk(z,k);if(r&&r.why){hit=r;break outer}}}catch(e){}
 if(hit){if(T.id=="dehet"&&seen.has("de or het"))continue;if((T.id=="present"||T.id=="tobe")&&seen.has("Verb form"))continue;add(T.t,hit.why,T.one)}}
// extra rules
for(const r of R)for(const z of SS){try{const x=r.f(z,z.split(/\s+/).map(low));if(x){add(r.t,x,null);break}}catch(e){}}
C.set(key,out);return out}
const GTr=id=>{try{const t=GT.find(x=>x.id==id);return t?t.one:null}catch(e){return null}};

function words(raw){const g=gloss();return raw.replace(/[{}]/g,"").split(/\s+/).map(t=>{const k=low(t);return k&&g[k]?[t.replace(/[.,!?;:]+$/,""),g[k]]:null}).filter(Boolean)}
function panel(raw,wi,open,lead){let n=notes(raw,wi);const ws=words(raw);if(lead&&lead.x)n=[lead,...n.filter(x=>x.x!=lead.x&&x.t!=lead.t)];if(!n.length&&ws.length<2)return"";
return`<details class="why"${open?" open":""}><summary>Why is it like this?</summary>${n.map(x=>`<div class="whyn"><span class="wt">${esc(x.t)}</span><p>${esc(x.x)}</p>${x.rule&&x.rule!=x.x?`<p class="wr">Rule: ${esc(x.rule)}</p>`:""}</div>`).join("")}${ws.length?`<div class="wbw">${ws.map(([a,b])=>`<span>${esc(a)}<small>${esc(b)}</small></span>`).join("")}</div>`:""}</details>`}
window.whyHTML=(wi,open)=>{try{return panel(W[wi][2],wi,open)}catch(e){return""}};
window.whyText=(s,open,lead)=>{try{return panel(s,null,open,lead)}catch(e){return""}};
// "Sounds like" line under a sentence (CAPS = the stressed part)
document.head.append(Object.assign(document.createElement("style"),{textContent:".slk{margin:12px 0 0;font-size:17px;line-height:1.45}.slk .wt{display:block;font-size:12.5px;color:var(--mut);margin-bottom:2px}"}));
window.sayHTML=s=>{try{const r=typeof sayLike=="function"?sayLike(s):"";return r?`<p class="slk"><span class="wt">Sounds like · CAPS = stress</span>${esc(r)}</p>`:""}catch(e){return""}};
window.whyNotes=notes;
})();
