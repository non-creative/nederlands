// Grammar: one-line rules with sentence structures, live examples, practice, and spaced review of topics.
// Example sources, in order: Tatoeba (api.tatoeba.org), Wiktionary usage examples, then the course's own sentences when offline.
document.head.append(Object.assign(document.createElement("style"),{textContent:".rule{background:var(--bg);border-radius:20px;padding:18px 20px}.one{font-size:19px;font-weight:500;margin:0;line-height:1.4}.st,.no,.gnote{margin-top:14px;padding-top:14px;border-top:2px solid var(--c)}.slots{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.slot{background:var(--c);color:var(--mut);border-radius:8px;padding:3px 9px;font-size:14px}.pl{display:inline-flex;gap:6px;align-items:center;white-space:nowrap}.slot.k{background:var(--c2);color:var(--on2);font-weight:500}.stx{margin-top:8px;font-size:20px}.stx b{color:var(--ac);font-weight:500}.sten,.gnote{color:var(--mut);font-size:15px}.no{font-size:17px}.w0{color:var(--bad);text-decoration:line-through}.w1{color:var(--ok);font-weight:500}#app a{color:var(--ac)}.gtop{display:flex;align-items:center;gap:8px;margin-bottom:10px}.one{font-size:21px;font-weight:500;line-height:1.35;margin:0 0 12px}.why{margin:0;color:var(--mut);font-size:17px;line-height:1.6}.pat{margin-top:14px;padding:18px 18px 16px;border-radius:20px;background:var(--bg)}.cols{display:flex;flex-wrap:wrap;gap:14px 10px;align-items:flex-end}.col{display:flex;flex-direction:column;gap:5px;min-width:0}.col .lab{font-size:12.5px;line-height:1.25;color:var(--mut);max-width:11em}.col.key .lab{color:var(--ink);font-weight:500}.col .wd{font-size:21px;line-height:1.3;padding:2px 3px 4px;border-bottom:3px solid var(--k)}.col.key .wd{font-weight:600;padding:2px 9px 4px;border-radius:9px 9px 0 0;background:color-mix(in srgb,var(--k) 16%,transparent)}.c0{--k:var(--k0)}.c1{--k:var(--k1)}.c2{--k:var(--k2)}.c3{--k:var(--k3)}.c4{--k:var(--k4)}.sten{margin-top:12px;font-size:15px;color:var(--mut)}.gnote{margin:12px 0 0;color:var(--mut);font-size:15px}.nos{display:grid;gap:8px}.nos>div{display:flex;align-items:baseline;gap:12px;padding:14px 18px;border-radius:16px;background:var(--bg);font-size:19px}.nos .tag{display:inline-block;min-width:4.6em;font-size:12.5px;color:var(--mut)}.list .card small{display:block;margin-top:2px}.list .card em{font-style:normal;font-size:13px;font-weight:500;color:var(--on2);background:var(--c2);border-radius:99px;padding:3px 10px;margin-left:12px;white-space:nowrap}:root{--k0:#0b57d0;--k1:#0b7a75;--k2:#a8620a;--k3:#a8266f;--k4:#6a41b5}@media(prefers-color-scheme:dark){:root:not([data-theme='light']){--k0:#8ab4f8;--k1:#5fd0c8;--k2:#f1b268;--k3:#f08cbf;--k4:#c3a8ff}}:root[data-theme='dark']{--k0:#8ab4f8;--k1:#5fd0c8;--k2:#f1b268;--k3:#f08cbf;--k4:#c3a8ff}"}));
const gWre=w=>new RegExp("(^|[^\\p{L}])("+w+")(?![\\p{L}])","iu"),gCap=w=>w[0]!=w[0].toLowerCase(),gUp=x=>x[0].toUpperCase()+x.slice(1);
const gNouns=()=>W.map(w=>w[0]).filter(h=>/^(de|het) \p{L}+$/u.test(h)&&!/ (ouders|buren|mensen|kleren)$/.test(h));
const GPRO={ik:0,jij:1,je:1,hij:2,wij:3,we:3};
const GSEP=["bel belt bellen|op","sta staat staan|op","neem neemt nemen|mee","kom komt komen|terug","ga gaat gaan|weg","maak maakt maken|schoon","doe doet doen|mee","denk denkt denken|na","ruim ruimt ruimen|op","vul vult vullen|in","kom komt komen|binnen","kijk kijkt kijken|uit"];
const GPH="gegeten gewerkt gekocht gehad gelezen geslapen gedronken gespeeld gewoond geleerd gekookt gebeld".split(" "),GPZ="geweest gegaan gekomen gebleven begonnen gevallen".split(" ");
const GAUX={heb:"ben",hebt:"bent",heeft:"is",hebben:"zijn",ben:"heb",bent:"hebt",is:"heeft",zijn:"hebben"};
const GPL="huis|huizen man|mannen vrouw|vrouwen kind|kinderen dag|dagen week|weken maand|maanden jaar|jaren stoel|stoelen tafel|tafels kamer|kamers auto|auto's foto|foto's appel|appels broer|broers zus|zussen vriend|vrienden stad|steden brief|brieven boom|bomen hond|honden kat|katten winkel|winkels sleutel|sleutels meisje|meisjes jongen|jongens ei|eieren deur|deuren raam|ramen trein|treinen bus|bussen les|lessen glas|glazen straat|straten schoen|schoenen collega|collega's oma|oma's taxi|taxi's kopje|kopjes dochter|dochters moeder|moeders vader|vaders dokter|dokters student|studenten vogel|vogels bloem|bloemen hand|handen voet|voeten oog|ogen woord|woorden mens|mensen probleem|problemen minuut|minuten dier|dieren paard|paarden".split(" ");
const GDIM="huis|huisje kop|kopje boek|boekje hond|hondje kat|katje kind|kindje brood|broodje bier|biertje kaart|kaartje brief|briefje tafel|tafeltje stoel|stoeltje bloem|bloemetje man|mannetje dorp|dorpje straat|straatje feest|feestje verhaal|verhaaltje lied|liedje spel|spelletje uur|uurtje stuk|stukje glas|glaasje fles|flesje zak|zakje tas|tasje kamer|kamertje tuin|tuintje auto|autootje fiets|fietsje trein|treintje ijs|ijsje koek|koekje zus|zusje broer|broertje vriend|vriendje vogel|vogeltje vis|visje ei|eitje boom|boompje raam|raampje bal|balletje ding|dingetje deur|deurtje".split(" ");
const GADJ="groot|grote klein|kleine nieuw|nieuwe oud|oude mooi|mooie goed|goede lang|lange kort|korte duur|dure goedkoop|goedkope lekker|lekkere warm|warme koud|koude rood|rode wit|witte zwart|zwarte groen|groene blauw|blauwe geel|gele jong|jonge snel|snelle leuk|leuke aardig|aardige lief|lieve vies|vieze schoon|schone zwaar|zware licht|lichte druk|drukke rustig|rustige belangrijk|belangrijke moeilijk|moeilijke makkelijk|makkelijke gezellig|gezellige vers|verse laat|late vroeg|vroege hoog|hoge laag|lage vol|volle leeg|lege sterk|sterke ziek|zieke gezond|gezonde blij|blije boos|boze".split(" ");
const GHET=new Set(W.map(w=>w[0]).filter(h=>/^het \p{L}+$/u.test(h)).map(h=>h.slice(4)).concat("ding idee verhaal moment restaurant gebouw museum nieuws gevoel leven gesprek plan spel lied dier paard land glas stuk meisje jongetje kopje huisje cadeautje verschil begin einde eten woord antwoord gezin lichaam gezicht haar hart water licht geluid programma systeem nummer".split(" ")));
const gPlWhy=(sg,pl)=>["stad","kind","ei"].includes(sg)?"This one is irregular, so learn it by heart.":pl==sg+"en"?"Most nouns just add -en.":pl==sg+"s"?"Nouns ending in -el, -er, -en or -je add -s.":/'s$/.test(pl)?"After a, i, o, u or y, add ’s.":"Add -en. The spelling changes so the vowel keeps its sound.";
function gNotVerb(x){x=String(x||"").toLowerCase();if(!gNotVerb.S){const S=new Set("oud laat lang vaak veel ver duur groot klein ver voor kleur maat sport dag tijd soort".split(" "));
try{W.forEach(w=>{if(/^(de|het) /.test(w[0]))S.add(w[0].replace(/^(de|het) /,"").toLowerCase())})}catch(e){}try{GADJ.forEach(a=>a.split("|").forEach(f=>S.add(f)))}catch(e){}
const V=new Set("ben bent is zijn was waren heb hebt heeft hebben had wil wilt kan kunt moet mag ga gaat kom komt doe doet zal zult zou".split(" "));try{VERBS.forEach(v=>v.split("|").slice(2).forEach(f=>V.add(f)))}catch(e){}
gNotVerb.S=S;gNotVerb.V=V}return !gNotVerb.V.has(x)&&gNotVerb.S.has(x)}
// noun type for the pronoun and this/that lessons: "de", "het" or "pl" (plural), from the course word list
function gNG(x){x=String(x||"").toLowerCase();if(!gNG.M){const M=new Map();try{W.forEach(w=>{const m=w[0].match(/^(de|het) (\p{L}+)$/u);if(m)M.set(m[2].toLowerCase(),/en$|s$/.test(m[2])&&/^(ouders|mensen|buren|kleren)$/.test(m[2])?"pl":m[1])})}catch(e){}
try{GPL.forEach(p=>{const [a,b]=p.split("|");M.set(b,"pl")})}catch(e){}try{GDIM.forEach(p=>M.set(p.split("|")[1],"het"))}catch(e){}gNG.M=M}return gNG.M.get(x)||null}
// describing words in any form (groot, grote) from the course list
function gAdj(x){if(!gAdj.S){gAdj.S=new Set();try{GADJ.forEach(p=>p.split("|").forEach(f=>gAdj.S.add(f)))}catch(e){}}return gAdj.S.has(String(x||"").toLowerCase())}
// comparing: [base, comparative, superlative] from the describing-word list (groot, groter, grootst)
function gComp(){if(gComp.L)return gComp.L;const L=[],IR={goed:["beter","best"]};
try{GADJ.forEach(p=>{const [b,e]=p.split("|");if(/^(laat|vroeg|lief)$/.test(b))return;if(IR[b])return L.push([b,...IR[b]]);
const c=/r$/.test(b)?b+"der":e+"r",u=/s$/.test(b)?b+"t":b+"st";L.push([b,c,u])})}catch(e){}return gComp.L=L}
const GT=[
{id:"pronouns",t:"Me, you, him",sum:"Hij helpt mij",wiki:"Dutch personal pronouns",max:8,
one:"When someone receives the action, use the object form: mij, jou, hem, haar, ons, hen.",
why:"ik, jij, hij and the others do the action. When a person receives it, the word changes: Hij helpt mij (he helps me), Ik bel hem (I call him). After small words like met, voor, bij and van you also use the object form: met mij, voor jou. Me and je are the short, unstressed forms you hear most in speech.",
st:[["he helps|*me: mij, me", "Hij helpt|*mij.", "He helps me."], ["I see|*you: jou, je", "Ik zie|*jou.", "I see you."], ["I call|*him: hem", "Ik bel|*hem.", "I call him."], ["with|*her: haar", "Ik werk met|*haar.", "I work with her."], ["for|*us: ons", "Dit is voor|*ons.", "This is for us."], ["I know|*them: hen, ze", "Ik ken|*ze.", "I know them."]],no:["Hij helpt ik.","Hij helpt mij."],
note:"Doing it: ik, jij/je, u, hij, zij/ze, het, wij/we, jullie, zij/ze. Receiving it: mij/me, jou/je, u, hem, haar, het, ons, jullie, hen/ze. Ze can mean she or they: the verb tells you which (ze werkt, ze werken).",
ex:[["Hij belt mij elke dag.","He calls me every day."],["Ik help jou morgen.","I will help you tomorrow."],["Wij zien hem op vrijdag.","We are seeing him on Friday."],["Kun je ons helpen?","Can you help us?"],["Dit cadeau is voor hem.","This present is for him."],["Ik ga met jou naar de markt.","I am going to the market with you."],["Mijn moeder belt ons vaak.","My mother often calls us."],["Zij woont bij mij in de straat.","She lives in my street."]],
keys:()=>"mij me jou hem ons".split(" "),q:k=>k,page:k=>k,
mk(s,k){const m=s.match(new RegExp("(^|[^\\p{L}])("+k+")(?![\\p{L}])([^\\p{L}]*)(\\p{L}*)","iu"));if(!m||m.index==0&&!m[1])return null;
if(m[4]&&(gNG(m[4])||gAdj(m[4])))return null;
const sb={mij:"ik",me:"ik",jou:"jij",hem:"hij",ons:"wij"}[k],ps={mij:"mijn",me:"mijn",jou:"jouw",hem:"zijn",ons:"onze"}[k],en={mij:"me",me:"me",jou:"you",hem:"him",ons:"us"}[k];
return{b:[k],gap:{q:s.replace(m[0],m[1]+"___"+m[3]+m[4]),ans:m[2],opts:shuf([m[2],sb,ps]),hint:"Means “"+en+"” here"},why:"“"+m[2]+"” is the object form of "+sb+": the action goes to "+en+", so not "+sb+"."}}},

{id:"possessive",t:"My, your, his",sum:"mijn fiets, ons huis",wiki:"Possessive determiner",max:8,
one:"mijn, jouw, zijn, haar, onze, hun go before the noun. Ons or onze depends on de or het.",
why:"These words show whose something is: mijn fiets (my bike), jouw huis (your house). They stay the same for every noun, with one exception: ons. With a het-word it is ons (ons huis). With a de-word or a plural it is onze (onze fiets, onze kinderen). Je is the short form of jouw.",
st:[["*mijn|noun", "*Mijn|fiets", "my bike"], ["*jouw, je|noun", "*Jouw|huis", "your house"], ["*zijn, haar|noun", "*Haar|broer", "her brother"], ["*onze|de-word or plural", "*Onze|kinderen", "our children"], ["*ons|het-word", "*Ons|huis", "our house"], ["*hun|noun", "*Hun|ouders", "their parents"]],no:["onze huis","ons huis"],
note:"Zijn means his, and also to be: zijn fiets (his bike), wij zijn (we are). Haar means her, and also hair. Uw is the polite your: uw paspoort.",
ex:[["Mijn broer woont in Leiden.","My brother lives in Leiden."],["Is dit jouw jas?","Is this your coat?"],["Zijn auto is nieuw.","His car is new."],["Haar dochter speelt buiten.","Her daughter is playing outside."],["Ons appartement is klein.","Our apartment is small."],["Onze buren zijn aardig.","Our neighbours are nice."],["Hun kinderen gaan naar school.","Their children go to school."],["Mag ik uw paspoort zien?","May I see your passport?"]],
keys:()=>"mijn jouw zijn haar onze ons hun uw".split(" "),q:k=>k,page:k=>k,
mk(s,k){const m=s.match(new RegExp("(^|[^\\p{L}])("+k+")(?![\\p{L}]) (\\p{L}+)","iu"));if(!m)return null;let n=m[3].toLowerCase(),g=gNG(n);
if(!g&&gAdj(n)){const a=s.slice(m.index+m[0].length).match(/^ (\p{L}+)/u);if(a&&gNG(a[1])){g=gNG(a[1]);n=a[1].toLowerCase()}}if(!g)return null;
if(k=="ons"&&g!="het"||k=="onze"&&g=="het")return null;
const ds={mijn:["mij","ik"],jouw:["jou","jij"],zijn:["hem","hij"],haar:["zij","hen"],onze:["ons","wij"],ons:["onze","wij"],hun:["hen","zij"],uw:["u","jouw"]}[k],cap=gCap(m[2]),f=x=>cap?gUp(x):x;
const en={mijn:"my",jouw:"your",zijn:"his",haar:"her",onze:"our",ons:"our",hun:"their",uw:"your (polite)"}[k];
return{b:[k],gap:{q:s.replace(m[0],m[1]+"___ "+m[3]),ans:m[2],opts:shuf([k,...ds]).map(f),hint:"Means “"+en+"”"},
why:k=="ons"||k=="onze"?"“"+n+"” is "+(g=="pl"?"a plural":g=="het"?"a het-word":"a de-word")+", so "+k+": ons with a het-word, onze with a de-word or a plural.":"“"+m[2]+"” means "+en+". It goes before the noun and stays the same for every noun."}}},

{id:"demonstr",t:"This and that",sum:"deze, dit, die, dat",wiki:"Dutch grammar",max:8,
one:"De-word: deze (this), die (that). Het-word: dit (this), dat (that). Plurals: deze and die.",
why:"Just like de and het, the noun decides. For something close, use deze or dit. For something further away, use die or dat. Plurals are always de-words, so they take deze or die: deze schoenen (these shoes).",
st:[["*deze|de-word, close", "*Deze|trui", "this sweater"], ["*die|de-word, further", "*Die|vrouw", "that woman"], ["*dit|het-word, close", "*Dit|boek", "this book"], ["*dat|het-word, further", "*Dat|huis", "that house"], ["*deze, die|plural", "*Deze|schoenen", "these shoes"]],no:["dit trui","deze trui"],
note:"On their own, dit and dat point at a thing or a situation: Wat is dit? Dat klopt. Later you will also meet die meaning who or which: de man die hier woont.",
ex:[["Deze stoel is vrij.","This chair is free."],["Dit brood is vers.","This bread is fresh."],["Die fiets is van mij.","That bike is mine."],["Dat huis is te duur.","That house is too expensive."],["Deze schoenen zijn nieuw.","These shoes are new."],["Die mensen wonen naast ons.","Those people live next to us."],["Ik neem dit boek.","I will take this book."],["Wie is die man?","Who is that man?"]],
keys:()=>"deze die dit dat".split(" "),q:k=>k,page:k=>k,
mk(s,k){const m=s.match(new RegExp("(^|[^\\p{L}])("+k+")(?![\\p{L}]) (\\p{L}+)","iu"));if(!m)return null;let n=m[3].toLowerCase(),g=gNG(n);
if(!g&&gAdj(n)){const a=s.slice(m.index+m[0].length).match(/^ (\p{L}+)/u);if(a&&gNG(a[1])){g=gNG(a[1]);n=a[1].toLowerCase()}}if(!g)return null;
const de=g!="het",near=/^(deze|dit)$/i.test(k),ok=de?(near?"deze":"die"):(near?"dit":"dat");if(ok!=k.toLowerCase())return null;
const other=near?(de?"dit":"deze"):(de?"dat":"die"),cap=gCap(m[2]),f=x=>cap?gUp(x):x;
return{b:[k],gap:{q:s.replace(m[0],m[1]+"___ "+m[3]),ans:m[2],opts:shuf([k,other]).map(f),hint:near?"this / these":"that / those"},
why:"“"+n+"” is "+(g=="pl"?"a plural, and plurals take de":g=="het"?"a het-word":"a de-word")+", so "+(near?"this":"that")+" is "+k+"."}}},

{id:"compare",t:"Bigger, biggest",sum:"groter dan, het grootst",wiki:"Comparison (grammar)",max:9,
one:"Add -er and use dan to compare: groter dan. Add -st for the most: het grootst.",
why:"To compare two things, add -er to the describing word and say dan for than: Utrecht is kleiner dan Amsterdam. For the most, use het and add -st: Dit huis is het grootst. The usual spelling rules apply (groot → groter), and a word ending in -r adds -der: duur → duurder. A few are irregular: goed, beter, best and veel, meer, meest.",
st:[["the start|*describing word + er|dan …", "Hij is|*ouder|dan ik.", "He is older than me."], ["the start|*het + describing word + st", "Dit is|*het mooist.", "This is the nicest."], ["the start|*beter (better)", "Dit is|*beter.", "goed → beter → best"], ["the start|*meer (more)|noun", "Ik heb|*meer|tijd.", "veel → meer → meest"]],no:["Hij is meer oud dan ik.","Hij is ouder dan ik."],
note:"Before a noun the -e rule still applies: de grotere stad, een groter huis. Never use meer with a short describing word: ouder, not meer oud.",
ex:[["Amsterdam is groter dan Utrecht.","Amsterdam is bigger than Utrecht."],["Mijn broer is ouder dan ik.","My brother is older than me."],["De trein is sneller dan de bus.","The train is faster than the bus."],["Thee is goedkoper dan koffie.","Tea is cheaper than coffee."],["Deze jas is warmer dan die trui.","This coat is warmer than that sweater."],["Het hotel is duurder dan het appartement.","The hotel is more expensive than the apartment."],["Vandaag is het kouder dan gisteren.","Today it is colder than yesterday."],["In de zomer is het strand het mooist.","In summer the beach is at its most beautiful."],["Deze tas is het goedkoopst.","This bag is the cheapest."],["Zijn Nederlands is beter dan mijn Nederlands.","His Dutch is better than my Dutch."]],
keys:()=>gComp().map(x=>x.join("|")),q:k=>k.split("|")[1],page:k=>k.split("|")[0],pre:(s,k)=>{const[,c,u]=k.split("|");return s.includes(c)||s.includes(u)},
mk(s,k){const [b,c,u]=k.split("|");for(const [w,kind] of [[c,"c"],[u,"s"]]){const m=s.match(new RegExp("(^|[^\\p{L}])("+w+")(e?)(?![\\p{L}])","iu"));if(!m)continue;const after=s.slice(m.index+m[0].length),before=s.slice(0,m.index+m[1].length);if(m[3])continue;
if(kind=="c"&&!/^ dan /i.test(after))continue;if(kind=="s"&&(!/(^|\s)het\s$/i.test(before)||!/^[.!?]?$/.test(after.trim())))continue;
const opts=kind=="c"?[c,b,"meer "+b]:[u,c,b],cap=gCap(m[2]),f=x=>(cap?gUp(x):x)+m[3];
return{b:[(w+m[3]).toLowerCase()],gap:{q:s.replace(m[0],m[1]+"___"),ans:f(w),opts:shuf(opts).map(f),hint:kind=="c"?"Compare: "+b:"The most: "+b},
why:b=="goed"?(kind=="c"?"goed → beter: this one is irregular. Use dan for than.":"goed → best: irregular. Het best means the best."):kind=="c"?b+" → "+c+": add -er to compare, and use dan for than.":b+" → "+u+": het + -st means the most."}}return null}},
{id:"tobe",t:"To be and to have",sum:"ik ben, ik heb",wiki:"Dutch grammar",max:7,
one:"Zijn (to be) and hebben (to have) are the two most useful verbs. Learn the forms by heart.",
why:"Both verbs are irregular, so the stem rule does not work. Hij uses is and heeft. With jij the verb ends in -t: bent and hebt. Wij and jullie use the full form: zijn and hebben.",
st:[["ik|*zijn","Ik|*ben|moe.","I am tired."],["jij|*zijn","Jij|*bent|hier.","You are here."],["hij|*zijn","Hij|*is|thuis.","He is at home."],["wij, jullie|*zijn","Wij|*zijn|blij.","We are happy."],["ik|*hebben","Ik|*heb|een fiets.","I have a bike."],["jij|*hebben","Jij|*hebt|tijd.","You have time."],["hij|*hebben","Hij|*heeft|honger.","He is hungry. (He has hunger.)"],["wij, jullie|*hebben","Wij|*hebben|geld.","We have money."]],
note:"Questions: Ben je moe? Heb je tijd? When jij comes after the verb, the t drops.",no:["Ik heb moe.","Ik ben moe."],
keys:()=>"ben bent is zijn heb hebt heeft hebben".split(" "),q:k=>k,page:k=>/^(ben|bent|is|zijn)$/.test(k)?"zijn":"hebben",
mk(s,k){const m=s.match(/^(Ik|Jij|Je|Hij|Wij|We|Jullie) (ben|bent|is|zijn|heb|hebt|heeft|hebben)(?![\p{L}])/u);if(!m||m[2]!=k||/ge\p{L}{3,}[.!?]$/u.test(s))return null;
const Z=["ben","bent","is","zijn"],H=["heb","hebt","heeft","hebben"],i={ik:0,jij:1,je:1,hij:2,wij:3,we:3,jullie:3}[m[1].toLowerCase()];if((Z[i]!=k)&&(H[i]!=k))return null;const L=Z.includes(k)?Z:H;
return{b:[m[1].toLowerCase(),k],gap:{q:s.replace(m[0],m[1]+" ___"),ans:k,opts:shuf(L.slice())},why:(L==Z?"zijn: ik ben, jij bent, hij is, wij zijn.":"hebben: ik heb, jij hebt, hij heeft, wij hebben.")}}},
{id:"dehet",t:"de or het",sum:"Which word for “the”",wiki:"Gender in Dutch grammar",max:8,
one:"Every noun is a de-word or a het-word. Learn the two together.",
why:"English has one word for “the”. Dutch has two, and the noun decides which. Most nouns are de-words, so de is the safer guess. Small words ending in -je are always het, and plurals are always de.",
st:[["*the word “the”|the noun", "*de|fiets", "the bike"], ["*the word “the”|the noun", "*het|huis", "the house"], ["*always het|small word in -je", "*het|huisje", "the little house"], ["*always de|more than one", "*de|huizen", "the houses"]],no:["de huis","het huis"],
keys:gNouns,q:k=>k.split(" ")[1],page:k=>k.split(" ")[1],pre:(s,k)=>s.includes(k.split(" ")[1]),
mk(s,k){const [a,n]=k.split(" "),m=s.match(new RegExp("(^|[^\\p{L}])("+a+")((?: \\p{L}+e)? )("+n+")(?![\\p{L}])","iu"));if(!m)return null;
return{b:[a,n],gap:{q:s.replace(m[0],m[1]+"___"+m[3]+m[4]),ans:m[2],opts:gCap(m[2])?["De","Het"]:["de","het"]},why:"It is “"+k+"”. Learn the article together with the noun."}}},
{id:"present",t:"Verbs in the present",sum:"ik werk, hij werkt, wij werken",wiki:"Dutch conjugation",max:8,
one:"Take -en off the verb to get the stem. Then add nothing, -t or -en.",
why:"The dictionary form of a verb ends in -en: werken. Remove -en and you get the stem: werk. With ik you use the stem as it is. With jij, hij and zij (she) you add -t. With wij, jullie and zij (they) you add -en again.",
st:[["ik|*stem", "Ik|*werk.", "I work."], ["jij, hij, zij (she)|*stem + t", "Hij|*werkt.", "He works."], ["wij, jullie, zij (they)|*stem + en", "Wij|*werken.", "We work."], ["*stem, no t|jij", "*Werk|jij?", "Do you work? When jij comes after the verb, the t drops."], ["ik|*wonen → woon", "Ik|*woon|hier.", "I live here. Keep the long sound: one o becomes oo."], ["ik|*bellen → bel", "Ik|*bel|je.", "I'll call you. A double letter becomes one."], ["ik|*geven → geef", "Ik|*geef|het.", "I give it. v becomes f, and z becomes s: lezen → lees."], ["hij|*praten → praat", "Hij|*praat|veel.", "He talks a lot. The stem already ends in t, so no extra t."]],no:["Ik werkt.","Ik werk."],
note:"Spelling the stem: write it so it still sounds like the verb. wonen → woon, slapen → slaap (long vowel written twice). bellen → bel, zitten → zit (double letter becomes one). geven → geef, lezen → lees (a stem never ends in v or z).",
keys:()=>VERBS.slice(),q:k=>pickOne(k.split("|").slice(2,5)),page:k=>k.split("|")[0],
mk(s,k){const v=k.split("|"),m=s.match(/^(Ik|Jij|Je|Hij|Wij|We) (\p{L}+)(?![\p{L}])/u);if(!m)return null;const f=v[2+GPRO[m[1].toLowerCase()]];if(m[2]!=f||f=="was")return null;
return{b:[m[1].toLowerCase(),f],gap:{q:s.replace(m[0],m[1]+" ___"),ans:f,opts:shuf([...new Set(v.slice(2))])},why:v[0]+": ik "+v[2]+", jij "+v[3]+", hij "+v[4]+", wij "+v[5]+"."}}},
{id:"v2",ex:[["Vandaag werk ik thuis.", "Today I am working from home."], ["Morgen gaan we naar het strand.", "Tomorrow we are going to the beach."], ["Gisteren was ik erg moe.", "Yesterday I was very tired."], ["Vanavond kook ik pasta.", "Tonight I am cooking pasta."], ["Soms fiets ik naar mijn werk.", "Sometimes I cycle to work."], ["Straks bel ik mijn moeder.", "I will call my mother in a bit."], ["Nu heb ik geen tijd.", "I do not have time now."], ["Daarom blijf ik vandaag thuis.", "That is why I am staying home today."], ["Misschien komt hij later.", "Maybe he is coming later."], ["Hier woon ik al drie jaar.", "I have lived here for three years."]],t:"Verb in second place",sum:"Word order in a sentence",wiki:"V2 word order",max:8,
one:"The verb always takes the second place in the sentence.",
why:"Count pieces, not words. In “Morgen werk ik thuis”, Morgen is piece one and werk is piece two. You can start a sentence with the subject, a time or a place, but the verb stays second. That is why “Tomorrow I work” becomes Morgen werk ik: the subject moves behind the verb.",
st:[["who|*verb (always 2nd)|the rest", "Ik|*werk|morgen.", "I work tomorrow."], ["time or place|*verb (still 2nd)|who|the rest", "Morgen|*werk|ik|thuis.", "Tomorrow I work at home."]],no:["Morgen ik werk thuis.","Morgen werk ik thuis."],
keys:()=>"vandaag morgen nu daarna soms misschien gisteren dan hier straks daarom vanavond".split(" "),q:k=>k,page:k=>k,
mk(s,k){const m=s.match(new RegExp("^("+k+") (\\p{L}+) (ik|jij|je|hij|zij|ze|wij|we|het|u|jullie)(?![\\p{L}])","iu"));return m?{b:[m[1].toLowerCase(),m[2].toLowerCase()],why:"“"+m[1]+"” takes place 1, so the verb “"+m[2]+"” comes next and the subject follows it."}:null}},
{id:"questions",t:"Questions",sum:"Waar woon je? Woon je hier?",wiki:"Interrogative word",max:7,
one:"Question word first, then the verb, then who. No question word? Start with the verb.",
why:"For a yes or no question, swap the verb and the subject: Je woont hier becomes Woon je hier? With a question word like waar (where) or wat (what), put it first. The verb follows straight after, in second place as always.",
st:[["question word|*verb|who", "Waar|*woon|je?", "Where do you live?"], ["*verb first|who|the rest", "*Woon|je|hier?", "Do you live here? A yes or no question."]],no:["Waar je woont?","Waar woon je?"],
keys:()=>"waar wat hoe waarom wanneer wie welke".split(" "),q:k=>k,page:k=>k,
mk(s,k){if(!/\?$/.test(s))return null;const w=s.replace(/[?!.,]/g,"").split(/\s+/);if(w[0].toLowerCase()!=k||w.length<2)return null;
const nv=x=>gNotVerb(x);let i=1;if(/^(hoe|welke|welk|wat)$/.test(k)&&nv(w[1]))i=2;const v=w[i];if(!v||nv(v))return null;
const qp=w.slice(0,i).join(" ");return{b:[...w.slice(0,i).map(x=>x.toLowerCase()),v.toLowerCase()],why:i>1?"“"+qp+"” is the question, so it takes place 1. The verb “"+v+"” comes straight after, then the rest.":"Question word “"+qp+"”, then the verb “"+v+"”, then the rest."}}},
{id:"nietgeen",t:"niet or geen",sum:"How to say no",wiki:"Dutch grammar",max:8,
one:"Use geen before a noun. Use niet for everything else.",
why:"Both mean “not”. Geen replaces een or no article: een fiets becomes geen fiets, never niet een fiets. Niet is for the rest: a describing word, a verb, or a noun with de or het. Niet usually goes near the end of the sentence.",
st:[["the start|*geen|noun", "Ik heb|*geen|fiets.", "I have no bike. (een fiets → geen fiets)"], ["the start|*niet|describing word", "Dat is|*niet|duur.", "That is not expensive."], ["who|verb|*niet", "Ik|werk|*niet.", "I do not work."], ["the start|de or het + noun|*niet", "Ik zie|de fiets|*niet.", "I do not see the bike."]],no:["Ik heb niet een fiets.","Ik heb geen fiets."],
keys:()=>["geen","niet"],q:k=>k,page:k=>k,
mk(s){const all=s.match(/(^|[^\p{L}])(niet|geen)(?![\p{L}])/giu)||[];if(all.length!=1)return null;const m=s.match(/(^|[^\p{L}])(niet|geen)(?![\p{L}])/iu),a=m[2].toLowerCase();
return{b:[a],gap:{q:s.replace(m[0],m[1]+"___"),ans:m[2],opts:gCap(m[2])?["Niet","Geen"]:["niet","geen"]},why:a=="geen"?"geen goes before a noun that has no de or het. It means “no” or “not a”.":"niet is used here because it does not negate a noun with een or no article."}}},
{id:"separable",ex:[["Ik sta elke dag om zeven uur op.", "I get up at seven every day."], ["Hij belt zijn moeder op.", "He calls his mother."], ["Neem je een jas mee?", "Are you taking a coat?"], ["Wij komen morgen terug.", "We are coming back tomorrow."], ["Ik ruim mijn kamer op.", "I am tidying my room."], ["Zij vult het formulier in.", "She is filling in the form."], ["Kom maar binnen!", "Come on in!"], ["We gaan straks weg.", "We are leaving soon."], ["Ik maak de keuken schoon.", "I am cleaning the kitchen."], ["Denk er even over na.", "Think about it for a moment."]],t:"Verbs that split",sum:"opstaan: ik sta op",wiki:"Separable verb",max:8,
one:"Some verbs split in two. The verb goes to place 2, the small word goes to the end.",
why:"A verb like opstaan (to get up) starts with a small word: op. In a normal sentence the main part, sta, goes to second place and op jumps to the very end: Ik sta om zes uur op. After wil, kan or moet the verb stays in one piece: Ik wil vroeg opstaan.",
st:[["*small word|rest of the verb", "*op|staan", "opstaan = to get up"], ["who|*verb|the rest|*small word at the end", "Ik|*sta|om zes uur|*op.", "I get up at six o’clock."], ["who|wil, kan, moet|the rest|*whole verb", "Ik|wil|vroeg|*opstaan.", "I want to get up early. After wil, kan or moet it stays in one piece."]],no:["Ik opsta om zes uur.","Ik sta om zes uur op."],
keys:()=>GSEP.slice(),q:k=>pickOne(k.split("|")[0].split(" ").slice(0,2))+" "+k.split("|")[1],page:k=>k.split("|")[1]+k.split("|")[0].split(" ")[2],
mk(s,k){const [fs,p]=k.split("|"),f=fs.split(" ").find(x=>gWre(x).test(s));if(!f||!new RegExp("(^|[^\\p{L}])"+p+"[.!?]$","iu").test(s))return null;
return{b:[f,p],why:p+fs.split(" ")[2]+": the verb “"+f+"” stays in place 2 and “"+p+"” goes to the end."}}},
{id:"sub",ex:[["Ik blijf thuis, omdat ik ziek ben.", "I am staying home because I am ill."], ["Hij leest een boek, terwijl zij kookt.", "He reads a book while she cooks."], ["Ik eet iets, voordat ik naar mijn werk ga.", "I eat something before I go to work."], ["Ik ga naar buiten, hoewel het regent.", "I am going outside, although it is raining."], ["Ik spreek langzaam, zodat je me begrijpt.", "I speak slowly so that you understand me."], ["Ik leer Nederlands, omdat ik in Amsterdam woon.", "I am learning Dutch because I live in Amsterdam."], ["Bel me, voordat je vertrekt.", "Call me before you leave."], ["Ze luistert muziek, terwijl ze fietst.", "She listens to music while she cycles."], ["Hij is moe, omdat hij slecht geslapen heeft.", "He is tired because he slept badly."], ["Nadat we gegeten hebben, gaan we wandelen.", "After we have eaten, we go for a walk."]],t:"Words like omdat",sum:"The verb goes last",wiki:"Dependent clause",max:10,
one:"After omdat, dat, als, terwijl or voordat, the verb goes to the end.",
why:"These words join two parts of a sentence. The first part is normal. In the second part, which starts with the joining word, the verb moves to the very end: omdat ik moe ben (because I am tired).",
st:[["first part|joining word|who|the rest|*verb at the end", "Ik blijf thuis|omdat|ik|moe|*ben.", "I stay home because I am tired."], ["first part|joining word|who|the rest|*verb at the end", "Hij zegt|dat|hij|morgen|*komt.", "He says that he is coming tomorrow."]],no:["… omdat ik ben moe.","… omdat ik moe ben."],
note:"Want also means because, but it does not move the verb: Ik blijf thuis, want ik ben moe. Ik blijf thuis, omdat ik moe ben. Same meaning, different order. En, maar, of and want never move the verb.",
keys:()=>"omdat terwijl voordat nadat hoewel zodat".split(" "),q:k=>k,page:k=>k,
mk(s,k){return gWre(k).test(s)?{b:[k],why:"After “"+k+"”, the conjugated verb moves to the end of that part."}:null}},
{id:"modal",ex:[["Ik wil een kaartje kopen.", "I want to buy a ticket."], ["Hij kan heel goed koken.", "He can cook very well."], ["We moeten om acht uur beginnen.", "We have to start at eight o’clock."], ["Je mag hier niet roken.", "You are not allowed to smoke here."], ["Ik moet morgen vroeg opstaan.", "I have to get up early tomorrow."], ["Zij wil volgend jaar Nederlands leren.", "She wants to learn Dutch next year."], ["Wij kunnen samen eten.", "We can eat together."], ["U mag hier parkeren.", "You may park here."], ["Jullie moeten de deur dichtdoen.", "You have to close the door."], ["Ik kan je morgen bellen.", "I can call you tomorrow."]],t:"Can, want, must",sum:"wil, kan, moet, mag",wiki:"Modal verb",max:8,
one:"wil, kan, moet and mag go in place 2. The other verb goes to the end, in its -en form.",
why:"Want, can, must and may always come with a second verb. They take place 2. The second verb goes to the end and keeps its dictionary form, which ends in -en: Ik wil Nederlands leren.",
st:[["who|*wil, kan, moet, mag|the rest|*second verb (-en)", "Ik|*wil|Nederlands|*leren.", "I want to learn Dutch."], ["who|*wil, kan, moet, mag|the rest|*second verb (-en)", "Hij|*kan|goed|*koken.", "He can cook well."]],note:"ik wil, kan, moet, mag · wij willen, kunnen, moeten, mogen",no:["Ik wil leren Nederlands.","Ik wil Nederlands leren."],
keys:()=>"wil kan moet mag willen kunnen moeten mogen".split(" "),q:k=>k,page:k=>({wil:"willen",kan:"kunnen",moet:"moeten",mag:"mogen"}[k]||k),
mk(s,k){const m=s.match(new RegExp("^(Ik|Jij|Je|Hij|Zij|Ze|Wij|We|U|Jullie) ("+k+")(?![\\p{L}])","u")),l=s.match(/(\p{L}+n)[.!?]$/u);return m&&l&&l[1].toLowerCase()!=k?{b:[k,l[1].toLowerCase()],why:"“"+k+"” takes place 2 and the other verb “"+l[1]+"” goes to the end."}:null}},
{id:"perfect",ex:[["Ik heb gisteren pizza gegeten.", "I ate pizza yesterday."], ["Hij heeft de hele dag gewerkt.", "He worked all day."], ["Wij hebben een nieuwe fiets gekocht.", "We bought a new bike."], ["Ik heb het boek gelezen.", "I have read the book."], ["Jij hebt veel koffie gedronken.", "You drank a lot of coffee."], ["Ik heb mijn moeder gebeld.", "I called my mother."], ["Ik ben naar de markt gegaan.", "I went to the market."], ["Hij is gisteren thuis gebleven.", "He stayed home yesterday."], ["We zijn in Utrecht geweest.", "We have been to Utrecht."], ["Ik ben om negen uur begonnen.", "I started at nine o’clock."], ["Hij is van de trap gevallen.", "He fell down the stairs."], ["We hebben samen gekookt.", "We cooked together."]],t:"Talking about the past",sum:"ik heb gegeten, ik ben gegaan",wiki:"Dutch conjugation",max:8,
one:"For the past: heb or ben in place 2, and a ge- word at the end.",
why:"Everyday Dutch talks about the past in two parts. First a helper verb in place 2: heb (or ben). Then the past form of the main verb at the end, usually starting with ge-: gegeten. Most verbs use heb. Verbs of movement or change, like gaan and komen, use ben.",
st:[["who|*heb, heeft|the rest|*ge- word at the end", "Ik|*heb|brood|*gegeten.", "I ate bread."], ["who|*ben, is|the rest|*ge- word at the end", "Ik|*ben|naar huis|*gegaan.", "I went home. Movement or change uses ben."], ["*start: ge-|verb stem|*ending: t or d", "*ge|werk|*t", "werken → gewerkt. If the stem ends in t, k, f, s, ch or p (’t kofschip), add t. Otherwise add d: horen → gehoord."]],no:["Ik heb naar huis gegaan.","Ik ben naar huis gegaan."],
note:"Check the -en form for t or d: reizen → gereisd, leven → geleefd (z and v are not in ’t kofschip). If the stem already ends in t or d, add nothing: praten → gepraat. Verbs starting with be-, ver-, ge-, her- or ont- get no ge-: betalen → betaald, vergeten → vergeten. Many everyday verbs have their own past form. Learn these by heart: gegeten, gedronken, gegaan, gekomen, gezien, gedaan, geweest, gehad, geslapen, gelezen, geschreven.",
keys:()=>GPH.concat(GPZ),q:k=>k,page:k=>k,
mk(s,k){const m=s.match(/^(Ik|Jij|Je|Hij|Wij|We) (heb|hebt|heeft|hebben|ben|bent|is|zijn) /u);if(!m||!new RegExp("(^|[^\\p{L}])"+k+"[.!?]$","iu").test(s))return null;
const z=GPZ.includes(k),isZ=/^(ben|bent|is|zijn)$/.test(m[2]);if(z!=isZ)return null;
return{b:[m[2],k],gap:{q:s.replace(m[0],m[1]+" ___ "),ans:m[2],opts:isZ?[GAUX[m[2]],m[2]]:[m[2],GAUX[m[2]]]},why:z?"“"+k+"” uses zijn: it is about movement or a change of state.":"“"+k+"” uses hebben, like most verbs."}}},
{id:"plural",t:"Plurals",sum:"boek → boeken, tafel → tafels",wiki:"Dutch grammar",max:9,
one:"Most nouns add -en. Some add -s.",
why:"To talk about more than one thing, most nouns add -en. Nouns ending in -el, -er, -en or -je add -s. The spelling shifts so the sound stays the same: one vowel keeps a sound long (bomen), a double letter keeps it short (mannen).",
st:[["most nouns|*add -en", "boek →|*boeken", "books"], ["short vowel|*double the last letter", "man →|*mannen", "men: this keeps the vowel short"], ["long vowel aa, ee, oo, uu|*write one vowel", "boom →|*bomen", "trees"], ["ends in -el, -er, -en, -je|*add -s", "tafel →|*tafels", "tables"], ["ends in a, i, o, u, y|*add ’s", "auto →|*auto’s", "cars"]],note:"s becomes z and f becomes v: huis → huizen, brief → brieven. A few are irregular: kind → kinderen, stad → steden.",no:["twee boeks","twee boeken"],
keys:()=>GPL.slice(),q:k=>k.split("|")[1],page:k=>k.split("|")[0],pre:(s,k)=>s.includes(k.split("|")[1]),
mk(s,k){const [sg,pl]=k.split("|"),m=s.match(new RegExp("(^|[^\\p{L}])("+pl.replace("'","['’]")+")(?![\\p{L}'’])","iu"));if(!m)return null;
const cap=gCap(m[2]),f=x=>cap?gUp(x):x,c=[sg+"en",/s$/.test(sg)?"":sg+"s",/[aeiouy]$/.test(sg)?sg+"'s":"",sg+"es"].filter(x=>x&&x!=pl).slice(0,2);
return{b:[PL(pl)],gap:{q:s.replace(m[0],m[1]+"___"),ans:f(pl),opts:shuf([pl,...c]).map(f),hint:"Plural of “"+sg+"”"},why:sg+" → "+pl+". "+gPlWhy(sg,pl)}}},
{id:"adjective",t:"Describing words",sum:"het grote huis, een groot huis",wiki:"Dutch grammar",max:9,
one:"Before a noun, a describing word (adjective) gets -e. One exception: een with a het-word.",
why:"When the describing word sits before the noun, add -e: de grote stad, het grote huis, een nieuwe fiets. The exception is een plus a het-word: een groot huis, no -e. After is there is never an -e: Het huis is groot.",
st:[["de or het|*describing word + e|noun", "het|*grote|huis", "the big house"], ["een|*describing word + e|de-word", "een|*nieuwe|fiets", "a new bike"], ["een|*describing word, no -e|het-word", "een|*groot|huis", "a big house"], ["noun|is|*describing word, no -e", "Het huis|is|*groot.", "The house is big."]],no:["een grote huis","een groot huis"],
note:"No article before a het-word? Then no -e either: koud water, vers brood, lekker bier. With a de-word you still add -e: warme soep. Plurals always take -e: grote huizen.",
keys:()=>GADJ.slice(),q:k=>pickOne(k.split("|")),page:k=>k.split("|")[0],pre:(s,k)=>k.split("|").some(f=>s.includes(f)),
mk(s,k){const [a,e]=k.split("|"),R=(x)=>s.match(new RegExp(x,"iu"));let m,ans,why,q;
if((m=R("(^|[^\\p{L}])(de|het|deze|die|dit|dat|mijn|jouw|zijn|haar|onze|hun|uw) ("+e+") (\\p{L}+)"))){ans=m[3];why="Before a noun the adjective gets -e. The only exception is een + het-word."}
else if((m=R("(^|[^\\p{L}])(een|geen) ("+e+") (\\p{L}+)"))&&!/^(en|of|maar)$/i.test(m[4])){ans=m[3];why="“"+m[4]+"” is a de-word, so after een the adjective still gets -e."}
else if((m=R("(^|[^\\p{L}])(een|geen) ("+a+") (\\p{L}+)"))&&GHET.has(m[4].toLowerCase())){ans=m[3];why="“"+m[4]+"” is a het-word. After een, a het-word takes no -e."}
else if((m=R("(^|[^\\p{L}])(is|zijn|was|waren|ben|bent|wordt|lijkt|blijft) ((?:erg|heel|zo|te|zeer|niet|echt|nogal|ook) )?("+a+")[.!?]$"))){ans=m[4];why="After is or zijn the adjective stands alone, so no -e.";const at=m.index+m[0].length-1-ans.length;q=s.slice(0,at)+"___"+s.slice(at+ans.length)}
else return null;
if(!q)q=s.replace(m[0],m[1]+m[2]+" ___ "+m[4]);const cap=gCap(ans);
return{b:[PL(ans)],gap:{q,ans,opts:cap?[gUp(a),gUp(e)]:[a,e]},why}}},
{id:"diminutive",ex:[["Mag ik een kopje koffie?", "Can I have a cup of coffee?"], ["Ik neem een broodje kaas.", "I will have a cheese roll."], ["Wil je een biertje?", "Do you want a beer?"], ["Ze woont in een klein huisje.", "She lives in a little house."], ["Het kindje slaapt.", "The little child is sleeping."], ["Ik heb een kaartje voor de trein.", "I have a ticket for the train."], ["We drinken een glaasje wijn.", "We are having a glass of wine."], ["Mijn zusje is tien jaar.", "My little sister is ten."], ["Ik eet een koekje bij de thee.", "I eat a biscuit with my tea."], ["Hij koopt een bloemetje voor zijn moeder.", "He buys some flowers for his mother."]],t:"Small words (-je)",sum:"huis → huisje",wiki:"Diminutive",max:9,
one:"Add -je to make something small or cute. It is always a het-word.",
why:"The ending -je makes a thing little or sweet. The new word is always het. Which spelling you need depends on the last sound, so use the table.",
st:[["most nouns|*add -je", "huis →|*het huisje", "little house"], ["long vowel, or ends in -el, -er, -en|*add -tje", "stoel →|*het stoeltje", "little chair"], ["ends in m|*add -pje", "boom →|*het boompje", "little tree"], ["short vowel + l, m, n, r, ng|*add -etje", "man →|*het mannetje", "little man"], ["more than one|*add -s", "het huisje →|*de huisjes", "little houses"]],no:["de huisje","het huisje"],
keys:()=>GDIM.slice(),q:k=>k.split("|")[1],page:k=>k.split("|")[1],pre:(s,k)=>s.includes(k.split("|")[1]),
mk(s,k){const [b,d]=k.split("|"),m=s.match(new RegExp("(^|[^\\p{L}])("+d+")(s?)(?![\\p{L}])","iu"));if(!m)return null;
const cap=gCap(m[2]),f=x=>(cap?gUp(x):x)+m[3],c=shuf([b+"je",b+"tje",b+"etje",b+"pje"].filter(x=>x!=d)).slice(0,2);
return{b:[PL(d+m[3])],gap:{q:s.replace(m[0],m[1]+"___"),ans:f(d),opts:shuf([d,...c]).map(f),hint:"Small form of “"+b+"”"},why:b+" → "+d+". Words in -je are always het-words"+(m[3]?", and their plural adds -s.":".")}}}];
const GORD="tobe present dehet questions pronouns possessive v2 nietgeen plural demonstr modal adjective compare perfect separable sub diminutive".split(" ");GT.sort((a,b)=>GORD.indexOf(a.id)-GORD.indexOf(b.id));
// ---------- spaced review of topics ----------
const GIV=[1,2,4,7,14,30],gG=()=>S.g||(S.g={});
const gDueIds=()=>GT.filter(t=>gG()[t.id]&&gG()[t.id].d<=T()).sort((a,b)=>gG()[a.id].d-gG()[b.id].d);
const gNext=()=>{const g=gG();return GT.find(t=>g[t.id]&&g[t.id].p<60&&g[t.id].d>T())||GT.find(t=>!g[t.id])||null};
const gWhen=d=>d<=0?"today":d==1?"tomorrow":"in "+d+" days";
const gStat=id=>{const o=gG()[id];return o?(o.d<=T()?"Review due now":"Next review "+gWhen(o.d-T()))+" · last score "+o.p+"%":"Not practised yet."};
function gRecord(items){const by={},g=gG(),out=[];items.forEach(x=>{if(x.ok==null)return;const o=by[x.t.id]=by[x.t.id]||[0,0,x.t];o[1]++;if(x.ok)o[0]++});
for(const id in by){const [ok,n,t]=by[id],pc=ok/n,o=g[id]||{b:0};if(pc>=.8)o.b=Math.min(5,o.b+1);else if(pc<.5)o.b=Math.max(0,o.b-1);
o.d=T()+(pc>=.8?GIV[o.b]:1);o.u=Date.now();o.n=(o.n||0)+1;o.p=Math.round(pc*100);g[id]=o;out.push([t.t,ok,n,o.d-T()])}return out}
function gramRow(){return Object.keys(gG()).length?`<div><dt>Grammar to review</dt><dd>${gDueIds().length}</dd></div>`:""}
function gramBtn(){const n=gNext();return gDueIds().length?'<button class="ghost" id="gr" style="margin:14px 0 0">Review grammar</button>':n?`<button class="ghost" id="gr" style="margin:14px 0 0">Grammar: ${n.t}${gG()[n.id]?" again":""}</button>`:""}
function gramGo(){const d=gDueIds();if(d.length)return gramPractice("",d.slice(0,4));const n=gNext();if(n){document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("on",b.dataset.v=="g"));gramTopic(n.id)}}
// ---------- fetching ----------
const GSEEN=new Set();let GERR="",GDOWN=0;
async function gJ(u,ms=9000){const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);
try{const r=await fetch(u,{signal:c.signal});if(!r.ok)throw new Error("HTTP "+r.status);return await r.json()}catch(e){throw new Error(e.name=="AbortError"?"timed out":e.message||"failed")}finally{clearTimeout(t)}}
async function gTato(q,max){const b="https://api.tatoeba.org/v1/sentences?lang=nld&trans%3Alang=eng&sort=random&limit=40&q="+encodeURIComponent(q);let j;
try{j=await gJ(b+"&word_count=3-"+max+"&is_unapproved=no")}catch(e){if(!/^HTTP 4/.test(e.message))throw e;j=await gJ(b)}
return(j.data||[]).map(s=>{const tr=(s.translations||[]).flat().filter(x=>x&&x.lang=="eng"&&x.text).sort((a,b)=>(b.is_direct?1:0)-(a.is_direct?1:0));return tr[0]&&s.text?[s.text,tr[0].text,"t"+s.id]:null}).filter(Boolean)}
async function gWikt(page){const j=await gJ("https://en.wiktionary.org/w/api.php?action=parse&format=json&formatversion=2&origin=*&prop=text&redirects=1&page="+encodeURIComponent(page)),h=j.parse&&j.parse.text;
const d=new DOMParser().parseFromString(typeof h=="string"?h:(h&&h["*"])||"","text/html");
return[...d.querySelectorAll(".h-usage-example")].map(x=>{const a=x.querySelector('.e-example[lang="nl"]'),b=x.querySelector(".e-translation");return a&&b?[a.textContent.trim(),b.textContent.trim(),"w"+page+"|"+a.textContent.trim()]:null}).filter(Boolean)}
const gLocal=()=>W.map((w,i)=>[w[2].replace(/[{}]/g,""),w[3],"l"+i]).concat(DIALOGUES.flatMap((d,i)=>d.l.map((l,k)=>[l[0],l[1],"d"+i+"_"+k])));
const gClean=s=>s.length<=90&&!/[\d"“”„«»:;()\[\]<>]/.test(s);
async function gLoad(t,n){if(t.items){let left=t.items.filter(x=>!GSEEN.has(t.id+"|"+x.nl));if(left.length<Math.min(n,t.items.length)){t.items.forEach(x=>GSEEN.delete(t.id+"|"+x.nl));left=t.items.slice()}
return shuf(left).slice(0,n).map(x=>{GSEEN.add(t.id+"|"+x.nl);return{...x,src:"course",t}})}
const out=[],keys=shuf(t.keys());
const take=(rows,key,src,re)=>{for(const [nl,en,id] of rows){if(out.length>=n)return;if(t.pre&&!t.pre(nl.toLowerCase().replace(/’/g,"'"),key))continue;if((!re&&GSEEN.has(id))||out.some(o=>o.nl==nl)||!gClean(nl))continue;const wc=nl.split(/\s+/).length;if(wc<3||wc>t.max)continue;
const x=t.mk(nl,key);if(!x)continue;GSEEN.add(id);out.push({nl,en,src,t,...x})}};
if(Date.now()-GDOWN>12e4){try{for(const k of keys.slice(0,4)){if(out.length>=n)break;take(shuf(await gTato(t.q(k),t.max)),k,"Tatoeba")}GERR=""}catch(e){GERR=e.message;GDOWN=Date.now()}}
if(out.length<n){const ks=keys.slice(0,6),rs=await Promise.allSettled(ks.map(k=>gWikt(t.page(k))));rs.forEach((r,i)=>{if(r.status=="fulfilled")take(shuf(r.value),ks[i],"Wiktionary")})}
if(out.length<Math.min(n,3)){const L=shuf(gLocal().concat((t.ex||[]).map((x,i)=>[x[0],x[1],t.id+"x"+i])));for(const k of keys){if(out.length>=n)break;take(L,k,"course")}if(out.length<Math.min(n,4))for(const k of keys){if(out.length>=n)break;take(L,k,"course",1)}}
return out}
function gSrc(items){const s=[...new Set(items.map(x=>x.src))],L={Tatoeba:'<a href="https://tatoeba.org" target="_blank" rel="noopener">Tatoeba</a> (CC BY 2.0 FR)',Wiktionary:'<a href="https://en.wiktionary.org" target="_blank" rel="noopener">Wiktionary</a> (CC BY-SA 4.0)',course:"your course (offline)"};
return(s.length?"Examples from "+s.map(x=>L[x]).join(" and ")+".":"")+(GERR?" Tatoeba could not be reached ("+esc(GERR)+").":"")}
// ---------- screens ----------
let GS=[],GCUR="",GP=null;
// under every sentence: how it sounds, then why it is built this way (the topic's reason first, then other notes and a word-by-word gloss)
const gExplain=(it,open)=>(window.sayHTML?sayHTML(it.nl):"")+(window.whyText?whyText(it.nl,open,it.why?{t:it.t.t,x:it.why,rule:it.t.one}:null):(it.why?`<p class="mut" style="margin-top:12px">${esc(it.why)}</p>`:""));
const gIcon=k=>spk(0).replace('data-w="0"','data-gs="'+k+'"');
const gBold=(s,b)=>s.split(" ").map(t=>b&&b.includes(PL(t))?"<b>"+esc(t)+"</b>":esc(t)).join(" ");
const gParts=(x,cls)=>x.split("|").map(p=>p[0]=="*"?`<${cls?'span class="slot k"':"b"}>${p.slice(1)}</${cls?"span":"b"}>`:cls?`<span class="slot">${p}</span>`:p);
const GLOSS=[["Subject","who or what does the action: ik, jij, de man"],["Verb","the action word: werken, zijn, gaan"],["Noun","a thing, person or place: fiets, vrouw, stad"],["Adjective","a describing word, like groot or mooi"],["Stem","the verb without -en: werk, woon"],["Place 2","the second piece of the sentence, not the second word"]];
const gCols=(l,x)=>{const L=l.split("|");return x.split("|").map((p,i)=>{const k=L[i]||"",key=p[0]=="*"||k[0]=="*";return`<div class="col c${i%5}${key?" key":""}"><span class="lab">${esc(k[0]=="*"?k.slice(1):k)}</span><span class="wd">${esc(p[0]=="*"?p.slice(1):p)}</span></div>`}).join("")};
function gRule(t){return`<p class="one">${t.one}</p><p class="why">${t.why}</p><h3>The pattern</h3>${t.st.map(([l,x,en])=>`<div class="pat"><div class="cols">${gCols(l,x)}</div><div class="sten">${en}</div></div>`).join("")}${t.note?`<p class="gnote">${t.note}</p>`:""}<h3>A common mistake</h3><div class="nos"><div><span class="tag">Not this</span><span class="w0">${t.no[0]}</span></div><div><span class="tag">Say this</span><span class="w1">${t.no[1]}</span></div></div>`}
function gramPage(){const g=gG(),nx=GT.find(t=>!g[t.id]);document.body.classList.remove("in");
app.innerHTML=`<div class="gtop"><button class="x" id="pb" aria-label="Back to Learn">×</button><span class="mut">Learn</span></div><h2>Grammar</h2><p class="mut" style="margin:-8px 0 20px">Taught in the order a course teaches it. Nothing is locked: do one topic a day, and reviews come back on their own.</p><div class="list">${GT.map((t,k)=>{const lvh=t.lv&&(k==0||GT[k-1].lv!=t.lv)?`</div><h3>${t.lv}</h3><div class="list">`:"";const o=g[t.id],tag=o&&o.d<=T()?"Review":o&&o.b>=3?"✓":!o&&nx&&nx.id==t.id?"Next":"";return lvh+`<button class="card" data-gt="${t.id}"><span>${t.t}<small>${t.sum}</small></span>${tag?`<em>${tag}</em>`:""}</button>`}).join("")}</div><div class="acts"><button class="ghost" data-gt="mix">Mixed practice</button><button class="ghost" data-grammar>Quick quiz (offline)</button></div><h3>Quick notes</h3><details><summary>Short grammar notes</summary>${G.map(([a,b])=>`<p><b>${a}.</b> ${b}</p>`).join("")}</details>`;
$("pb").onclick=learn}
async function gAdd(t){const box=$("gex");if(!box)return;const btn=$("gmore");if(btn)btn.disabled=true;
const items=await gLoad(t,6);if(GCUR!=t.id||!$("gex"))return;
if(box.dataset.n==null){box.innerHTML="";box.dataset.n=0}
if(!items.length){if(+box.dataset.n==0)box.innerHTML='<p class="mut">No examples could be loaded right now. This topic needs an internet connection. Check it and tap More examples.</p>';else toast("No new examples right now. Try again in a moment.")}
items.forEach(it=>{const k=GS.push(it.nl)-1;box.insertAdjacentHTML("beforeend",`<div class="ex" style="margin-top:12px"><div>${gBold(it.nl,it.b)}<br><i>${esc(it.en)}</i></div>${gIcon(k)}</div>${gExplain(it,false)}`)});
box.dataset.n=+box.dataset.n+items.length;GT.all=(GT.all||[]).concat(items);$("gsrc").innerHTML=gSrc(GT.all);if(btn)btn.disabled=false}
function gramTopic(id){const t=GT.find(x=>x.id==id);GCUR=id;GS=[];GT.all=[];document.body.classList.remove("in");
app.innerHTML=`<div class="gtop"><button class="x" id="gback" aria-label="Back to Grammar">×</button><span class="mut">Grammar</span></div><h2>${t.t}</h2>${gRule(t)}<p class="mut" style="margin-top:20px">${gStat(id)}</p><button class="pri" id="gprac" style="margin-top:14px">Practice</button><h3>Examples</h3><div id="gex"><p class="mut">Loading examples…</p></div><button class="ghost" id="gmore">More examples</button><p class="mut" id="gsrc" style="margin-top:16px"></p><details id="gwiki" style="margin-top:8px"><summary>Background from Wikipedia</summary><p id="gwt">Loading…</p></details><details style="margin-top:8px"><summary>Words used on this page</summary>${GLOSS.map(([a,b])=>`<p><b>${a}:</b> ${b}</p>`).join("")}</details>`;
$("gback").onclick=()=>{GCUR="";gramPage()};$("gprac").onclick=()=>gramPractice(id);$("gmore").onclick=()=>gAdd(t);
$("gwiki").ontoggle=async()=>{const d=$("gwiki");if(!d.open||d.dataset.l)return;d.dataset.l=1;let h;
try{const j=await gJ("https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&prop=extracts&exintro=1&explaintext=1&redirects=1&titles="+encodeURIComponent(t.wiki)),p=Object.values(j.query.pages)[0];let x=(p.extract||"").trim();if(!x)throw 0;
if(x.length>700)x=x.slice(0,700).replace(/[^.]*$/,"");h=esc(x)+` <a href="https://en.wikipedia.org/wiki/${encodeURIComponent(p.title.replace(/ /g,"_"))}" target="_blank" rel="noopener">Read more on Wikipedia</a> (CC BY-SA 4.0)`}
catch(e){h="Could not load this right now. Check your connection."}if($("gwt")&&GCUR==id)$("gwt").innerHTML=h};
gAdd(t)}
async function gramPractice(id,rev){GCUR="p"+Math.random();const mine=GCUR;document.body.classList.add("in");
app.innerHTML=`<div class="top"><button class="x" id="gx" aria-label="Close">×</button><div class="bar"><i style="width:0"></i></div></div><p class="mut">Finding fresh sentences…</p>`;
const out=()=>{document.body.classList.remove("in");GCUR="";rev?show("p"):id?gramTopic(id):gramPage()};$("gx").onclick=out;
const started=GT.filter(t=>gG()[t.id]),ts=rev||shuf(started.length>=3?started:GT.slice(0,6)).slice(0,3);
const items=id?await gLoad(GT.find(x=>x.id==id),8):shuf((await Promise.all(ts.map(t=>gLoad(t,3)))).flat());
if(GCUR!=mine)return;if(!items.length){app.querySelector("p").textContent="No sentences could be loaded right now. Check your connection and try again.";return}
GP={id,items,i:0,ok:0,out,rev:!!rev};gStep()}
function gStep(){const P=GP;if(P.i>=P.items.length)return gDone();const it=P.items[P.i],t=it.t;GS=[it.nl];let done=false,td=0;
const head=`<div class="top"><button class="x" id="gx" aria-label="Close">×</button><div class="bar"><i style="width:${P.i/P.items.length*100}%"></i></div></div>`;
const fin=ok=>{done=true;td=Date.now();it.ok=ok;if(ok)P.ok++;else if(window.mkLog){try{mkLog(t.id,it.gap?it.gap.q.replace(/_{2,}/,it.gap.ans):it.nl);save()}catch(e){}}$("fb").innerHTML=`<div class="fb ${ok?"ok":"bad"}">${ok?"Correct":"Not quite"}</div><div class="ex"><div>${gBold(it.nl,it.b)}<br><i>${esc(it.en)}</i></div>${gIcon(0)}</div>${gExplain(it,true)}`;
say(it.nl,.8,150);const o=$("ok");o.hidden=false;o.disabled=false;o.textContent="Continue";setTimeout(()=>o.focus(),60)};
const next=()=>{if(Date.now()-td<500)return;P.i++;gStep()};
if(it.gap){const g=it.gap;
app.innerHTML=head+`<h3>${t.t} · choose the missing word</h3><div class="big2">${esc(g.q)}</div>${g.hint?`<div class="mut">${esc(g.hint)}</div>`:""}<div class="tr">${esc(it.en)}</div><div id="opts">${g.opts.map(x=>`<button class="opt">${esc(x)}</button>`).join("")}</div><div id="fb"></div><button class="pri" id="ok" hidden>Continue</button>`;
$("opts").onclick=e=>{const b=e.target.closest(".opt");if(!b||done)return;[...$("opts").children].forEach(x=>{x.disabled=true;if(x.textContent==g.ans)x.classList.add("good");else if(x==b)x.classList.add("miss")});fin(b.textContent==g.ans)};$("ok").onclick=next}
else{const tk=it.nl.replace(/[.!?]+$/,"").split(/\s+/),end=(it.nl.match(/[.!?]+$/)||[""])[0];let ord=shuf(tk.map((_,i)=>i)),pick=[];if(ord.every((v,i)=>v==i))ord.reverse();
app.innerHTML=head+`<h3>${t.t} · put the words in order</h3><div class="big2">${esc(it.en)}</div><div class="tiles" id="bd"></div><div class="tiles" id="pl2"></div><div id="fb"></div><button class="pri" id="ok" disabled>Check</button>`;
const draw=()=>{$("bd").innerHTML=pick.map(i=>`<button class="tile on" data-i="${i}">${esc(tk[i])}</button>`).join("")+(end&&pick.length==tk.length?`<span class="mut" style="align-self:center;font-size:20px">${esc(end)}</span>`:"");
$("pl2").innerHTML=ord.filter(i=>!pick.includes(i)).map(i=>`<button class="tile" data-i="${i}">${esc(tk[i])}</button>`).join("");if(!done)$("ok").disabled=pick.length!=tk.length};
const tap=e=>{const b=e.target.closest(".tile");if(!b||done)return;const i=+b.dataset.i;pick=pick.includes(i)?pick.filter(x=>x!=i):[...pick,i];draw()};
$("bd").onclick=tap;$("pl2").onclick=tap;draw();
$("ok").onclick=()=>{if(done)return next();const pos=tk.map((w,j)=>tk[pick[j]]==w?0:2);let fi=tk.map((w,j)=>it.b&&it.b.includes(PL(w))?j:-1).filter(j=>j>=0);if(!fi.length)fi=tk.map((_,j)=>j);
const v=sentVerdict(fi.map(j=>pos[j]),pos,false);fin(v.r);if(!v.ex)$("fb").insertAdjacentHTML("afterbegin",`<div class="fb ${v.cls}">${v.lab}</div>${v.note?`<p class="mut" style="margin:12px 0 0">${v.note}</p>`:""}<div class="yw"><span class="tag">You built</span> ${markW(pick.map(i=>tk[i]),pos)}</div>`),$("fb").querySelectorAll(".fb")[1].remove()}}
$("gx").onclick=P.out}
function gDone(){const P=GP,pc=Math.round(P.ok/P.items.length*100),rows=gRecord(P.items);document.body.classList.remove("in");try{window.onGramDone&&onGramDone()}catch(e){}
if(!S.d.includes(T()))S.d.push(T());save();
app.innerHTML=`<h2>${pc>=80?"Well done":"Keep going"}</h2><p class="mut">${P.ok} of ${P.items.length} correct.</p><h3>Next review</h3>${rows.map(([n,ok,tot,d])=>`<div class="urow"><span>${n} · ${ok}/${tot}</span><span>${gWhen(d)}</span></div>`).join("")}<p class="mut" style="margin-top:14px">Strong topics come back later, weak ones tomorrow. ${gSrc(P.items)}</p><button class="pri" id="gag">${P.rev?"Done":"More practice"}</button>${P.rev?"":'<button class="ghost" id="gbk" style="margin-top:14px">Back</button>'}${window.lessonBtn?lessonBtn():""}`;
$("gag").onclick=()=>P.rev?P.out():gramPractice(P.id);if($("gbk"))$("gbk").onclick=P.out}
app.addEventListener("click",e=>{const a=e.target.closest("[data-gt]");if(a)return a.dataset.gt=="mix"?gramPractice(""):gramTopic(a.dataset.gt);
const s=e.target.closest("[data-gs]");if(s&&GS[+s.dataset.gs])say(GS[+s.dataset.gs],.8)});
if($("go")&&!document.body.classList.contains("in"))home();
