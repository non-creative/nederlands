// B1, B2 and C1 grammar. Each topic: the rule, the pattern, a common mistake, and checked practice sentences written for
// the course (no internet needed). Practice lines: "g" = choose the missing word (first option is right), "b" = build the
// sentence (*marks the words whose place matters). Format: kind sentence = English = why.
(()=>{if(typeof GT=="undefined")return;
const PLx=w=>w.toLowerCase().replace(/[^\p{L}]/gu,"");
function items(txt){return txt.trim().split("\n").map(l=>l.trim()).filter(Boolean).map(l=>{const k=l[0],[s,en,why]=l.slice(2).split(" = ").map(x=>(x||"").trim());
if(k=="g"){const m=s.match(/\[([^\]]+)\]/),opts=m[1].split("/").map(x=>x.trim()),ans=opts[0],nl=s.replace(m[0],ans);
return{nl,en,why,b:ans.split(/\s+/).map(PLx),gap:{q:s.replace(m[0],"___"),opts:shuf(opts),ans}}}
const nl=s.replace(/\*/g,""),b=s.split(/\s+/).filter(w=>w[0]=="*").map(w=>PLx(w));return{nl,en,why,b}})}
const L=(o,txt)=>Object.assign({max:16,keys:()=>[],q:k=>k,page:k=>k,mk:()=>null},o,{items:items(txt)});
GT.forEach(t=>{if(!t.lv)t.lv="A1–A2"});
const NEW=[
// ================= B1 =================
L({id:"imperf",lv:"B1",t:"The simple past",sum:"ik werkte, ik ging",wiki:"Dutch grammar",
one:"To tell a story or say how things were, Dutch uses the simple past: ik werkte, ik woonde, ik ging.",
why:"Regular verbs add -te or -de to the stem: -te after the sounds of 't kofschip (t, k, f, s, ch, p), -de after every other sound. Plural: -ten or -den. Verbs with v or z in the infinitive take -de (leven → leefde, verhuizen → verhuisde). Many common verbs change their vowel instead: gaan → ging, komen → kwam, zijn → was, hebben → had. For one finished event in conversation, the perfect (ik heb gewerkt) is more usual.",
st:[["who|*stem + te/de|the rest","Ik|*werkte|gisteren thuis.","I worked from home yesterday."],["who|*irregular past|the rest","Wij|*gingen|naar het strand.","We went to the beach."]],
note:"werken → werkte, werkten · wonen → woonde, woonden · zijn → was, waren · hebben → had, hadden · gaan → ging · komen → kwam · zien → zag · doen → deed",
no:["Ik werkde gisteren.","Ik werkte gisteren."]},`
g Gisteren [werkte/werkde/werkt] ik thuis. = Yesterday I worked from home. = werk ends in k, a 't kofschip sound, so -te.
g Vroeger [woonde/woonte/woont] zij in Rotterdam. = She used to live in Rotterdam. = woon ends in n, not a 't kofschip sound, so -de.
g Wij [fietsten/fietsden/fietsen] elke dag naar school. = We cycled to school every day. = fiets ends in s, so -te. Plural: -ten.
g Het [regende/regente/regent] de hele dag. = It rained all day. = regen ends in n, so -de.
g Vorig jaar [verhuisde/verhuiste/verhuist] ik naar Utrecht. = Last year I moved to Utrecht. = verhuizen has a z, so -de, although the stem ends in s.
g Ik [was/ben/waar] gisteren erg moe. = I was very tired yesterday. = zijn → was (ik, jij, hij), waren (wij, jullie, zij).
g Zij [hadden/hebden/hadde] geen tijd. = They had no time. = hebben → had, hadden.
g Hij [ging/gaat/gaade] om acht uur naar zijn werk. = He went to work at eight o'clock. = gaan is irregular: ging, gingen.
g We [kwamen/komden/kwam] te laat aan. = We arrived too late. = komen → kwam, kwamen. Aankomen is separable: kwamen … aan.
g Ik [zag/zie/ziede] hem gisteren in de stad. = I saw him in town yesterday. = zien → zag, zagen.
g Wat [deed/doede/doet] je gisteravond? = What did you do last night? = doen → deed, deden.
g Ik [maakte/maakde/maak] een fout. = I made a mistake. = maak ends in k, so -te.`),
L({id:"future",lv:"B1",t:"Talking about the future",sum:"ik ga koken, ik zal bellen",wiki:"Future tense",
one:"For plans, use gaan + a verb at the end: Ik ga morgen koken. Zullen is for promises, guesses and suggestions.",
why:"Gaan takes place 2 and the second verb goes to the end, just like with modal verbs. Very often Dutch simply uses the present tense with a time word: Morgen werk ik thuis. Zullen sounds more formal or makes a promise: Ik zal het doen. Zullen we …? suggests something: Zullen we gaan?",
st:[["who|*gaan|the rest|*verb (-en)","Ik|*ga|morgen|*koken.","I'm going to cook tomorrow."],["*zullen|who|the rest|*verb (-en)","*Zullen|we|een film|*kijken?","Shall we watch a film?"]],
note:"ik ga, jij gaat, hij gaat, wij gaan · ik zal, jij zult (zal), hij zal, wij zullen",
no:["Ik ga koken morgen.","Ik ga morgen koken."]},`
g Volgende week [ga/gaat/gaan] ik verhuizen. = Next week I'm going to move. = ik → ga. The other verb goes to the end.
g Morgen [gaat/ga/gaan] het regenen. = It's going to rain tomorrow. = het → gaat.
g [Zullen/Zal/Gaan] we samen eten? = Shall we eat together? = Zullen we …? makes a suggestion.
g Ik [zal/zullen/zult] je morgen bellen. = I'll call you tomorrow. = ik → zal: a promise.
b Wij *gaan dit weekend *fietsen. = We're going cycling this weekend. = gaan in place 2, fietsen at the end.
b Morgen *werk ik thuis. = Tomorrow I'm working from home. = The present tense with a time word often means the future.
g Wanneer [gaan/ga/gaat] jullie trouwen? = When are you getting married? = jullie → gaan.
b Ik *zal je *helpen. = I will help you. = zal in place 2, helpen at the end.
g Dat [zal/zullen/zult] wel duur zijn. = That will probably be expensive. = zal … wel: a guess.
b *Zullen we morgen naar de markt *gaan? = Shall we go to the market tomorrow? = Zullen we first, the verb at the end.`),
L({id:"reflexive",lv:"B1",t:"Verbs with zich",sum:"ik voel me, hij vergist zich",wiki:"Reflexive verb",
one:"Some verbs need a pronoun that points back to the subject: ik voel me goed, hij vergist zich.",
why:"The reflexive pronoun is me (ik), je (jij), zich (hij, zij, u), ons (wij), je (jullie), zich (zij). It comes right after the conjugated verb, or right after the subject when the verb comes first. Some verbs are always reflexive: zich vergissen, zich herinneren, zich schamen, zich haasten, zich vervelen.",
st:[["who|*verb|*me/je/zich|the rest","Ik|*voel|*me|niet lekker.","I don't feel well."],["who|*verb|*zich|the rest","Hij|*vergist|*zich|in de tijd.","He has the time wrong."]],
note:"ik … me · jij … je · hij, zij, u … zich · wij … ons · jullie … je · zij … zich",
no:["Ik herinner dat niet.","Ik herinner me dat niet."]},`
g Ik voel [me/zich/ons] niet lekker vandaag. = I don't feel well today. = ik → me.
g Hij vergist [zich/me/hem] in de datum. = He's got the date wrong. = hij → zich.
g Wij haasten [ons/zich/je] naar het station. = We hurry to the station. = wij → ons.
g Herinner jij [je/zich/me] die avond nog? = Do you still remember that evening? = jij → je.
g Zij schamen [zich/ons/me] voor hun fout. = They are ashamed of their mistake. = zij (plural) → zich.
b Ik *verveel *me op zondag. = I get bored on Sundays. = zich vervelen: me right after the verb.
b Morgen *scheer ik *me niet. = Tomorrow I won't shave. = After morgen: verb, then ik, then me.
g U moet [zich/ons/me] om negen uur melden. = You have to report at nine. = u → zich.
g Kun je [je/zich/ons] even voorstellen? = Can you briefly introduce yourself? = jij → je.
b Wij *interesseren *ons voor kunst. = We're interested in art. = zich interesseren voor: ons right after the verb.
g Jullie moeten [je/zich/ons] beter voorbereiden. = You have to prepare better. = jullie → je.`),
L({id:"relative",lv:"B1",t:"Who and which: die and dat",sum:"de man die, het huis dat",wiki:"Relative clause",
one:"A relative clause starts with die (de-words, plurals) or dat (het-words). Its verb goes to the end.",
why:"Die after de-words and all plurals, dat after het-words: de man die daar woont, het huis dat ik koop. With a preposition, use wie for people (de vrouw met wie ik werk) and waar + preposition for things (het mes waarmee ik snijd). After alles, iets and niets use wat: alles wat ik weet. For a place, waar: de stad waar ik woon.",
st:[["noun|*die/dat|the rest|*verb at the end","De man|*die|naast me|*woont","the man who lives next to me"],["noun|*dat|the rest|*verb","Het boek|*dat|ik|*lees","the book I'm reading"]],
note:"de-word or plural → die · het-word → dat · alles, iets, niets → wat · preposition + person → wie (met wie) · preposition + thing → waarmee, waarover · place → waar",
no:["Het huis die ik koop.","Het huis dat ik koop."]},`
g De vrouw [die/dat/wat] daar staat, is mijn zus. = The woman standing there is my sister. = de vrouw → die.
g Het boek [dat/die/wat] ik lees, is spannend. = The book I'm reading is exciting. = het boek → dat.
g De kinderen [die/dat/wie] buiten spelen, zijn van de buren. = The children playing outside are the neighbours'. = Plural → die.
g Dat is alles [wat/dat/die] ik weet. = That's all I know. = alles → wat.
g De collega met [wie/die/wat] ik werk, komt uit Leiden. = The colleague I work with comes from Leiden. = Preposition + person → wie.
g Het mes [waarmee/met die/met wat] ik snijd, is scherp. = The knife I'm cutting with is sharp. = Preposition + thing → waar + mee.
b Ik ken een man *die drie talen *spreekt. = I know a man who speaks three languages. = die, then the verb at the end.
b Het huis *dat we *kopen, is oud. = The house we're buying is old. = dat … kopen: the verb ends the relative clause.
g De film [waarover/over wat/over die] je vertelde, draait nu. = The film you told me about is on now. = vertellen over + a thing → waarover.
b Is er iets *wat je niet *begrijpt? = Is there anything you don't understand? = iets → wat, the verb at the end.
g De stad [waar/die/dat] ik woon, is klein. = The town where I live is small. = A place → waar.`),
L({id:"conj",lv:"B1",t:"When, while, although",sum:"als, toen, terwijl, hoewel",wiki:"Subordination (linguistics)",
one:"After als, toen, terwijl, nadat, voordat, hoewel, zodat and totdat the verb goes to the end.",
why:"These words start a subordinate clause, so its verb moves to the end, as after omdat and dat. If the subordinate clause comes first, the main clause starts with its verb: Als het regent, blijf ik thuis. Toen is for one moment in the past, als for now, the future and 'whenever', and wanneer mostly in questions.",
st:[["main clause|*als, toen …|who|the rest|*verb","Ik blijf thuis|*als|het|morgen|*regent.","I'll stay home if it rains tomorrow."],["*clause first,|*verb|who|the rest","*Toen ik jong was,|*woonde|ik|in India.","When I was young, I lived in India."]],
note:"als: if, when (now, future, always) · toen: when (once, in the past) · terwijl: while · nadat: after · voordat: before · hoewel: although · zodat: so that · totdat: until",
no:["Als ik heb tijd, kom ik.","Als ik tijd heb, kom ik."]},`
g [Toen/Als/Wanneer] ik in Amsterdam aankwam, regende het. = When I arrived in Amsterdam, it was raining. = One moment in the past → toen.
g [Als/Toen/Hoewel] je wilt, kunnen we morgen gaan. = If you like, we can go tomorrow. = If, now or later → als.
b Ik luister naar muziek *terwijl ik *kook. = I listen to music while I cook. = terwijl: the verb goes to the end.
b *Hoewel het koud *was, *gingen we zwemmen. = Although it was cold, we went swimming. = Clause first, so the main clause starts with its verb.
g Ik bel je [nadat/voordat/zodat] ik gegeten heb. = I'll call you after I've eaten. = after → nadat.
g Doe je jas aan [voordat/nadat/hoewel] je naar buiten gaat. = Put your coat on before you go outside. = before → voordat.
g Ik spreek langzaam, [zodat/omdat/hoewel] iedereen me begrijpt. = I speak slowly so that everyone understands me. = so that → zodat.
b *Als het morgen *regent, *blijf ik thuis. = If it rains tomorrow, I'll stay home. = After the clause, the main verb comes first.
g Wacht hier [totdat/terwijl/toen] ik terugkom. = Wait here until I come back. = until → totdat.
b Hij las de krant *terwijl hij *ontbeet. = He read the paper while he had breakfast. = terwijl … ontbeet.
g [Wanneer/Toen/Hoewel] begint de les? = When does the lesson start? = In a question → wanneer.`),
L({id:"omte",lv:"B1",t:"Om … te + verb",sum:"om brood te kopen, proberen te",wiki:"Infinitive",
one:"For a purpose, use om … te + a verb at the end. Some verbs take te + verb: proberen te, vergeten te, beginnen te.",
why:"Om … te means 'in order to': Ik ga naar de winkel om brood te kopen. Te comes right before the verb, at the end. With separable verbs, te goes between the parts: om op te staan. After proberen, vergeten, beloven, beginnen, hopen and (niet) hoeven, use te + verb. Modal verbs (kunnen, willen, moeten, mogen) never take te.",
st:[["main clause|*om|the rest|*te + verb","Ik leer Nederlands|*om|met mijn buren|*te praten.","I'm learning Dutch to talk with my neighbours."],["who|*verb|the rest|*te + verb","Ik|*probeer|elke dag|*te lezen.","I try to read every day."]],
note:"om … te kopen · om op te staan (te in the middle) · proberen, vergeten, hopen, beloven, beginnen + te · niet hoeven + te · never te after kunnen, willen, moeten, mogen",
no:["Ik wil te slapen.","Ik wil slapen."]},`
b Ik ga naar de markt *om groente *te kopen. = I'm going to the market to buy vegetables. = om first, te + verb at the end.
g Ik ben vergeten [te/om/voor] bellen. = I forgot to call. = vergeten + te + verb.
g Hij probeert elke dag [te/om/voor] rennen. = He tries to run every day. = proberen + te.
g Ik kan morgen [komen/te komen/om te komen]. = I can come tomorrow. = Modal verbs never take te.
g Het is moeilijk om vroeg [op te staan/te opstaan/opstaan te]. = It's hard to get up early. = Separable verb: te in the middle, op te staan.
b Zij spaart geld *om een auto *te kopen. = She's saving money to buy a car. = om … te kopen.
g We beloven [op tijd te komen/op tijd komen/te op tijd komen]. = We promise to come on time. = beloven + te + verb at the end.
g Het begint [te regenen/regenen/om regenen]. = It's starting to rain. = beginnen + te.
b Ik heb geen tijd *om *te koken. = I have no time to cook. = om te koken.
g Je hoeft niet [te wachten/wachten/om wachten]. = You don't have to wait. = niet hoeven + te.
b Het is leuk *om samen *te eten. = It's nice to eat together. = om … te eten.`),
L({id:"er",lv:"B1",t:"The little word er",sum:"er is, ik heb er twee",wiki:"Dutch grammar",
one:"Er has four jobs: there (a place), of them (with a number), there is/are, and a stand-in subject.",
why:"1. A place mentioned before: Ben je in Utrecht geweest? Ja, ik ben er geweest. 2. With a number or amount: Hoeveel kinderen heb je? Ik heb er twee. 3. Something exists, with een, geen, a number or iets as subject: Er is een probleem. Er staan drie fietsen buiten. 4. In a passive without a subject: Er wordt gebeld. Er comes right after the verb, or after the subject.",
st:[["*er|verb|who or what|the rest","*Er|is|een probleem|met de trein.","There's a problem with the train."],["who|verb|*er|number","Ik|heb|*er|twee.","I have two (of them)."]],
note:"Er is / Er zijn + een, geen, a number, iets · Ik heb er twee · Ik ben er geweest · Er wordt gebeld",
no:["Ik heb twee.","Ik heb er twee."]},`
g [Er/Het/Ze] is geen melk meer. = There's no milk left. = Something (not) there, with geen → er is.
g Hoeveel broers heb je? Ik heb [er/het/ze] drie. = How many brothers do you have? I have three. = With a number → er.
g Ben je al in Parijs geweest? Ja, ik ben [er/het/ze] vorig jaar geweest. = Have you been to Paris? Yes, I was there last year. = A place mentioned before → er.
g [Er/Het/Ze] staan veel fietsen voor het station. = There are lots of bikes in front of the station. = Things that are there → er staan.
g [Er/Het/Ze] wordt op de deur geklopt. = Someone's knocking at the door. = Passive with no subject → er wordt.
b Morgen *komt *er een monteur. = A mechanic is coming tomorrow. = After morgen: verb, then er.
g Wil je appels? Ik heb [er/ze/het] nog vijf. = Do you want apples? I still have five. = An amount → er.
g Is [er/het/ze] iets mis? = Is something wrong? = er + iets.
b *Er zitten twee katten in de tuin. = There are two cats in the garden. = Er first, then the verb.
b Is *er nog plek in de trein? = Is there still room on the train? = Is er …? asks if something is there.`),
L({id:"pronadv",lv:"B1",t:"erop, ervan, daarmee",sum:"ik denk erover, waarmee?",wiki:"Pronominal adverb",
one:"After a preposition, het and dat become er-, daar- or waar- for things: ik denk erover, daar ben ik blij mee, waarmee?",
why:"Dutch doesn't say op het or met dat about things. Instead: er + preposition (unstressed 'it'), daar + preposition (stressed 'that'), waar + preposition (questions and relative clauses). Met becomes mee and tot becomes toe: ermee, daarmee, waarmee, ertoe. The two parts are often split: Daar heb ik niet aan gedacht. For people, keep the pronoun: met haar, over hem.",
st:[["who|verb|*er + preposition","Ik|denk|*erover.","I'm thinking about it."],["*daar|verb|who|the rest|*preposition","*Daar|ben|ik|blij|*mee.","I'm happy with that."]],
note:"op het → erop · met dat → daarmee · met wat? → waarmee? · met → mee, tot → toe · people: met haar, over hem",
no:["Ik ben blij met het.","Ik ben er blij mee."]},`
g Ik heb een nieuwe fiets. Ik ben er heel blij [mee/met/het]. = I have a new bike. I'm very happy with it. = met becomes mee: er … mee.
g [Waarmee/Met wat/Waarmet] schrijf je? = What are you writing with? = A question with a preposition → waar + mee.
g Ik heb [erover/over het/over dit het] nagedacht. = I've thought about it. = over het → erover.
g Wacht je op de bus? Ja, ik wacht [erop/op het/ervan]. = Are you waiting for the bus? Yes, I'm waiting for it. = wachten op + it → erop.
g [Daar/Er/Het] heb ik niet aan gedacht. = I didn't think of that. = Stressed 'that' at the start → daar … aan.
g Hij praat graag over voetbal. Hij praat er altijd [over/van/om]. = He likes talking about football. He always talks about it. = praten over → er … over.
g Ik houd [ervan/van het/erop] om te koken. = I love cooking. = houden van → ervan.
g Heb je zin in een film? Nee, ik heb er geen zin [in/om/op]. = Do you feel like a film? No, I don't feel like it. = zin hebben in → er … in.
b *Waar denk je *aan? = What are you thinking about? = waar … aan, split.
g Ik ken Anna goed. Ik werk vaak met [haar/ermee/daarmee]. = I know Anna well. I often work with her. = For people, keep the pronoun: met haar.
b Daar *weet ik niets *van. = I know nothing about that. = daar … van, split.`),
L({id:"prep",lv:"B1",t:"Verbs with a fixed preposition",sum:"wachten op, denken aan",wiki:"Preposition and postposition",
one:"Many verbs come with a fixed preposition: wachten op, denken aan, houden van. Learn them as pairs.",
why:"The preposition is often not the one English uses: wait for = wachten op, think of = denken aan, look forward to = zich verheugen op, be afraid of = bang zijn voor, be proud of = trots zijn op. For 'it' or 'that', use er or daar + the preposition: erop, daaraan.",
st:[["who|*verb|*preposition + who/what","Ik|*wacht|*op de bus.","I'm waiting for the bus."],["who|*verb|the rest|*preposition + who/what","Ik|*denk|vaak|*aan mijn familie.","I often think of my family."]],
note:"wachten op · denken aan · houden van · zorgen voor · praten over · luisteren naar · kijken naar · zich verheugen op · zich interesseren voor · bang zijn voor · trots zijn op · boos zijn op",
no:["Ik wacht voor de bus.","Ik wacht op de bus."]},`
g Ik wacht al een uur [op/voor/naar] de trein. = I've been waiting for the train for an hour. = wachten op.
g Ze denkt vaak [aan/over/op] haar oma. = She often thinks of her grandmother. = denken aan.
g Wij luisteren graag [naar/aan/op] muziek. = We like listening to music. = luisteren naar.
g Ik houd [van/om/voor] koken. = I love cooking. = houden van.
g Wie zorgt [voor/om/aan] de kinderen? = Who takes care of the children? = zorgen voor.
g Ik verheug me [op/aan/naar] de vakantie. = I'm looking forward to the holiday. = zich verheugen op.
g Hij is bang [voor/van/op] honden. = He's afraid of dogs. = bang zijn voor.
g Ik ben trots [op/van/aan] mijn zoon. = I'm proud of my son. = trots zijn op.
g Zij interesseert zich [voor/in/aan] politiek. = She's interested in politics. = zich interesseren voor.
g We praten [over/van/aan] het weekend. = We're talking about the weekend. = praten over.
g Kijk eens [naar/op/aan] die lucht! = Look at that sky! = kijken naar.
g Ik ben boos [op/aan/met] mijn broer. = I'm angry with my brother. = boos zijn op.`),
L({id:"passive",lv:"B1",t:"The passive",sum:"het wordt gemaakt",wiki:"Passive voice",
one:"Passive = worden + past participle at the end. Door says who does it.",
why:"Use the passive when the action matters more than who does it. Present: Het huis wordt verkocht. Past: Het huis werd verkocht. The participle goes to the end. Who does it comes with door: De brief wordt door de directeur geschreven. With no subject at all, er starts the sentence: Er wordt gebeld.",
st:[["what|*worden|the rest|*participle","De post|*wordt|elke dag|*bezorgd.","The post is delivered every day."],["what|*werd|door + who|*participle","Het schilderij|*werd|door Rembrandt|*gemaakt.","The painting was made by Rembrandt."]],
note:"ik word, jij wordt, hij wordt, wij worden · past: werd, werden · + participle: gemaakt, gebouwd, geschreven · by someone: door",
no:["De brief wordt geschreven van de directeur.","De brief wordt door de directeur geschreven."]},`
g In Nederland [wordt/worden/werd] veel kaas gegeten. = A lot of cheese is eaten in the Netherlands. = Singular subject (veel kaas), now → wordt.
g De brieven [worden/wordt/werd] morgen verstuurd. = The letters will be sent tomorrow. = Plural → worden.
g Dit huis [werd/wordt/werden] in 1920 gebouwd. = This house was built in 1920. = In the past → werd.
g Het boek is geschreven [door/van/bij] een Nederlandse schrijver. = The book was written by a Dutch writer. = By someone → door.
b De winkel *wordt om zes uur *gesloten. = The shop is closed at six. = wordt in place 2, the participle at the end.
g Er [wordt/worden/werden] vandaag niet gewerkt. = Nobody is working today. = No subject: er wordt.
b *Er wordt *gebeld. = Someone's ringing the bell. = Er wordt + participle: someone does it, we don't say who.
g De auto [werd/wordt/werden] gisteren gestolen. = The car was stolen yesterday. = gisteren → past: werd.
b Het eten *wordt door mijn vader *gekookt. = The food is cooked by my father. = door + who, before the participle.
g Nederlands [wordt/worden/wordde] in Nederland en België gesproken. = Dutch is spoken in the Netherlands and Belgium. = One language → wordt.`),
L({id:"zou",lv:"B1",t:"Would and could: zou",sum:"ik zou graag, als ik … had",wiki:"Conditional mood",
one:"Zou + a verb at the end makes things polite, imagined or uncertain: Ik zou graag … Als ik tijd had, zou ik …",
why:"Zou (zouden for plurals) works like a modal verb: place 2, the other verb at the end. Uses: polite requests (Zou u mij kunnen helpen?), wishes (Ik zou graag naar Japan gaan), advice (Ik zou dat niet doen), something planned that didn't happen (Hij zou om acht uur komen) and imagined situations with als + simple past (Als ik rijk was, zou ik een huis kopen).",
st:[["who|*zou|the rest|*verb (-en)","Ik|*zou|graag een kamer|*reserveren.","I'd like to book a room."],["*als + past,|*zou|who|the rest|*verb","*Als ik tijd had,|*zou|ik|vaker|*sporten.","If I had time, I'd exercise more."]],
note:"ik zou, jij zou, hij zou, wij zouden · zou … willen, kunnen, moeten · als + simple past, then zou + verb",
no:["Als ik rijk ben, zou ik reizen.","Als ik rijk was, zou ik reizen."]},`
g [Zou/Zal/Wil] u de deur dicht willen doen? = Would you mind closing the door? = Polite request → zou.
g Als ik meer geld [had/heb/hebben], zou ik een auto kopen. = If I had more money, I'd buy a car. = Imagined: als + simple past.
g Wij [zouden/zou/zullen] graag een tafel voor vier reserveren. = We'd like to book a table for four. = wij → zouden.
b Ik *zou dat niet *doen. = I wouldn't do that. = Advice: zou in place 2, doen at the end.
g Als het niet [regende/regent/regenen], zouden we gaan wandelen. = If it weren't raining, we'd go for a walk. = Imagined: simple past after als.
b *Zou je me kunnen *helpen? = Could you help me? = Zou first in a question, the verbs at the end.
g Hij [zou/zal/zouden] om acht uur komen, maar hij is er nog niet. = He was supposed to come at eight, but he isn't here yet. = A plan that didn't happen → zou.
g Wat [zou/zal/zouden] jij doen? = What would you do? = jij → zou.
b Als ik jou *was, *zou ik het vragen. = If I were you, I'd ask. = After the als-clause, zou comes first.
g Ik [zou/zal/zul] graag iets vragen. = I'd like to ask something. = Polite → zou.`),
L({id:"pluperf",lv:"B1",t:"Had already: the past perfect",sum:"ik had gegeten, ik was gegaan",wiki:"Pluperfect",
one:"For something that happened before another past moment: had or was + past participle.",
why:"The past perfect works like the perfect, with the past of hebben or zijn: ik had gegeten, ik was gegaan. It shows what had already happened when something else happened: Toen ik aankwam, was de trein al vertrokken. The choice between hebben and zijn is the same as in the perfect.",
st:[["who|*had/was|the rest|*participle","Ik|*had|al|*gegeten.","I had already eaten."],["clause,|*was|who|the rest|*participle","Toen ik aankwam,|*was|de trein|al|*vertrokken.","When I arrived, the train had already left."]],
note:"hebben → had, hadden · zijn → was, waren · + participle · same choice of hebben or zijn as in the perfect",
no:["Ik heb al gegeten toen hij kwam.","Ik had al gegeten toen hij kwam."]},`
g Toen ik thuiskwam, [had/heb/was] mijn vriend al gekookt. = When I came home, my friend had already cooked. = koken goes with hebben → had.
g Ze [was/had/is] al vertrokken toen ik belde. = She had already left when I called. = vertrekken goes with zijn → was.
g Wij [hadden/had/waren] de film al gezien. = We had already seen the film. = wij → hadden.
b Ik *had nog nooit sushi *gegeten. = I had never eaten sushi before. = had in place 2, gegeten at the end.
g Hij was moe, want hij [had/was/heeft] slecht geslapen. = He was tired because he had slept badly. = slapen goes with hebben → had.
g Toen we aankwamen, [was/had/werd] het concert al begonnen. = When we arrived, the concert had already started. = beginnen goes with zijn → was.
b Ze *waren al naar huis *gegaan. = They had already gone home. = gaan goes with zijn → waren.
g Nadat ze [had/was/heeft] gegeten, ging ze slapen. = After she had eaten, she went to bed. = eten goes with hebben → had.
b Hij *had het me al *verteld. = He had already told me. = had … verteld.`),
L({id:"indirect",lv:"B1",t:"Reported questions and speech",sum:"ik weet niet of hij komt",wiki:"Indirect speech",
one:"In a reported question or statement, the verb goes to the end: Ik weet niet of hij komt. Hij zegt dat hij ziek is.",
why:"A yes/no question becomes of + clause: Komt hij? → Ik vraag me af of hij komt. A question with a question word keeps it: Waar woont ze? → Weet jij waar ze woont? A statement becomes dat + clause: 'Ik ben ziek.' → Hij zegt dat hij ziek is. In all of them the verb goes to the end. Use of, never als, for 'if' in these questions.",
st:[["main clause|*of / question word|who|the rest|*verb","Ik weet niet|*of|hij|morgen|*komt.","I don't know if he's coming tomorrow."],["main clause|*waar, wat, hoe|who|*verb","Weet jij|*waar|ze|*woont?","Do you know where she lives?"]],
note:"Komt hij? → … of hij komt · Waar is het? → … waar het is · 'Ik ben moe.' → Hij zegt dat hij moe is",
no:["Weet jij waar woont ze?","Weet jij waar ze woont?"]},`
b Ik weet niet *of de winkel open *is. = I don't know if the shop is open. = of, then the verb at the end.
b Weet jij *hoe laat het *is? = Do you know what time it is? = hoe laat … is: the verb at the end.
g Kunt u mij zeggen [waar/of/dat] het station is? = Can you tell me where the station is? = The question word waar stays.
g Ze vraagt [of/dat/wat] je morgen kunt komen. = She's asking whether you can come tomorrow. = A yes/no question → of.
g Hij zegt [dat/of/wat] hij geen tijd heeft. = He says he has no time. = A statement → dat.
b Ik vraag me af *wat hij *bedoelt. = I wonder what he means. = wat … bedoelt.
g Weet je [wanneer/of/dat] de les begint? = Do you know when the lesson starts? = The question word wanneer stays.
b Ze vertelde *dat ze naar Spanje *ging. = She said she was going to Spain. = dat … ging.
b Weet u *waar de bus *stopt? = Do you know where the bus stops? = waar … stopt.
g Hij vroeg [of/dat/als] ik hem kon helpen. = He asked if I could help him. = A yes/no question → of, never als.`),
L({id:"linking",lv:"B1",t:"Linking words: daarom, toch, want",sum:"daarom blijf ik, want ik ben",wiki:"Conjunction (grammar)",
one:"After daarom, daarna, toen, toch, bovendien and anders, the verb comes next. After en, maar, want and of, the order stays normal.",
why:"Words like daarom (that's why), daarna (after that), toen (then), toch (still, anyway), bovendien (moreover) and anders (otherwise) take the first place, so the verb follows them and the subject comes after the verb. En, maar, want and of only join two sentences: they don't take a place. Dus can go either way: dus ik ga and dus ga ik are both right.",
st:[["*daarom|*verb|who|the rest","*Daarom|*blijf|ik|thuis.","That's why I'm staying home."],["sentence,|*want|who|*verb|the rest","Ik blijf thuis,|*want|ik|*ben|ziek.","I'm staying home, because I'm ill."]],
note:"verb next: daarom, daarna, toen, toch, bovendien, anders, eerst, ook · normal order: en, maar, want, of · both: dus",
no:["Daarom ik blijf thuis.","Daarom blijf ik thuis."]},`
g Het regent. Daarom [neem ik/ik neem/neemt ik] de bus. = It's raining. That's why I'm taking the bus. = After daarom: verb, then subject.
g Ik ben moe, want ik [heb/heb ik/hebben] slecht geslapen. = I'm tired, because I slept badly. = After want: normal order.
b Eerst eten we, daarna *gaan *we naar de film. = First we eat, then we're going to the film. = daarna, then the verb.
g Het is koud. Toch [ga ik/ik ga/gaat ik] zwemmen. = It's cold. I'm going swimming anyway. = After toch: verb first.
g Ik wil komen, maar ik [heb/heb ik/hebben] geen tijd. = I want to come, but I have no time. = After maar: normal order.
b Haast je, anders *mis *je de trein. = Hurry up, or you'll miss the train. = anders, then verb, then subject.
g Het huis is groot. Bovendien [is het/het is/zijn het] goedkoop. = The house is big. Moreover, it's cheap. = After bovendien: verb first.
g Hij woont in Utrecht en hij [werkt/werkt hij/werken] in Amsterdam. = He lives in Utrecht and works in Amsterdam. = After en: normal order.
g We wachtten lang. Toen [kwam de bus/de bus kwam/kwamen de bus] eindelijk. = We waited a long time. Then the bus finally came. = toen (then), then the verb.`),
// ================= B2 =================
L({id:"ipp",lv:"B2",t:"Two verbs at the end",sum:"ik heb niet kunnen komen",wiki:"Dutch grammar",
one:"In the perfect, a modal verb with a second verb stays an infinitive: Ik heb niet kunnen komen (not gekund).",
why:"When the perfect combines kunnen, moeten, willen, mogen, laten, zien or horen with another verb, Dutch uses the infinitive instead of the participle: ik heb moeten werken, ik heb hem horen zingen. Both verbs go to the end, the modal first. Without a second verb the normal participle returns: ik heb het niet gekund.",
st:[["who|*heb|the rest|*modal|*verb","Ik|*heb|gisteren|*moeten|*werken.","I had to work yesterday."],["who|*heeft|the rest|*laten|*verb","Ze|*heeft|haar haar|*laten|*knippen.","She had her hair cut."]],
note:"heb kunnen komen · heb moeten werken · heb willen zeggen · heb laten maken · heb horen zingen · alone: ik heb het gekund, gewild, gemoeten",
no:["Ik heb niet gekund komen.","Ik heb niet kunnen komen."]},`
g Ik heb gisteren niet [kunnen/gekund/kon] komen. = I couldn't come yesterday. = With a second verb, the modal stays an infinitive.
g We hebben lang moeten [wachten/gewacht/wachtten]. = We had to wait a long time. = Both verbs stay infinitives.
g Hij heeft zijn auto laten [repareren/gerepareerd/repareert]. = He had his car repaired. = laten + infinitive.
b Ik *heb het altijd al willen *zien. = I've always wanted to see it. = heb … willen zien.
g Ze heeft het niet [gewild/willen/wil]. = She didn't want it. = Without a second verb: the participle gewild.
g Ik heb haar horen [zingen/gezongen/zingt]. = I heard her sing. = horen + infinitive.
b We *hebben het huis moeten *verkopen. = We had to sell the house. = hebben … moeten verkopen.
g Hij had het moeten [weten/geweten/wist]. = He should have known. = had moeten + infinitive.
g Dat heb ik nooit [gekund/kunnen/kan]. = I could never do that. = Alone, kunnen becomes gekund.
b Je *had me moeten *bellen. = You should have called me. = had … moeten bellen.`),
L({id:"passive2",lv:"B2",t:"The passive in the past",sum:"het is gebouwd, het was gebouwd",wiki:"Passive voice",
one:"The perfect passive uses zijn: Het huis is in 1900 gebouwd. Worden disappears: never 'is geworden gebouwd'.",
why:"Present: wordt gebouwd. Simple past: werd gebouwd. Perfect: is gebouwd. Past perfect: was gebouwd. With a modal verb: moet gedaan worden. Is gebouwd can also describe a state, the result of an action: De winkel is gesloten.",
st:[["what|*is/zijn|the rest|*participle","Het museum|*is|in 1885|*geopend.","The museum was opened in 1885."],["what|*moet|the rest|*participle + worden","De brief|*moet|vandaag|*verstuurd worden.","The letter has to be sent today."]],
note:"wordt gemaakt (is being made) · werd gemaakt (was made) · is gemaakt (has been made) · was gemaakt (had been made) · moet gemaakt worden",
no:["Het huis is geworden gebouwd.","Het huis is gebouwd."]},`
g De brug [is/wordt/heeft] vorig jaar gerenoveerd. = The bridge was renovated last year. = Perfect passive: is + participle.
g Mijn fiets [is/heeft/wordt] gisteren gestolen. = My bike was stolen yesterday. = is + participle.
g Alle kaartjes [zijn/hebben/is] al verkocht. = All the tickets have already been sold. = Plural: zijn + participle.
b Het pakket *is gisteren *bezorgd. = The parcel was delivered yesterday. = is … bezorgd.
g Dit probleem moet snel [opgelost worden/worden opgelost worden/opgelost wordt]. = This problem has to be solved quickly. = moet + participle + worden.
g Toen ik kwam, [was/werd/had] de taart al opgegeten. = When I came, the cake had already been eaten. = Past perfect passive: was + participle.
g De winkel [is/wordt/heeft] sinds maandag gesloten. = The shop has been closed since Monday. = A state: is + participle.
g Er [werd/wordt/heeft] hier vroeger veel gedanst. = People used to dance here a lot. = Impersonal passive in the past: er werd.
b De uitslag *wordt volgende week *bekendgemaakt. = The result will be announced next week. = wordt … bekendgemaakt.`),
L({id:"condperf",lv:"B2",t:"If I had known",sum:"als ik het had geweten, was ik gekomen",wiki:"Counterfactual conditional",
one:"For things that didn't happen: Als ik het had geweten, was ik gekomen.",
why:"For an imagined past, Dutch uses the past perfect in both parts: Als ik tijd had gehad, had ik je geholpen. In the main part you can also use zou + hebben/zijn + participle: … zou ik je hebben geholpen. Speech prefers the shorter had/was form. Wishes about the past: Was ik maar eerder gekomen!",
st:[["*als + had/was …,|*had/was|who|the rest|*participle","*Als ik het had geweten,|*was|ik|eerder|*gekomen.","If I had known, I'd have come earlier."],["who|*zou|the rest|*hebben/zijn + participle","Ik|*zou|het anders|*hebben gedaan.","I would have done it differently."]],
note:"Als ik … had/was + participle, had/was ik … + participle · or: zou ik … hebben/zijn + participle",
no:["Als ik het wist, was ik gekomen.","Als ik het had geweten, was ik gekomen."]},`
g Als ik de bus [had/heb/was] gehaald, was ik op tijd geweest. = If I had caught the bus, I'd have been on time. = Imagined past: had + participle.
g Als het niet had geregend, [hadden/hebben/zouden] we buiten gegeten. = If it hadn't rained, we'd have eaten outside. = Main part: hadden + participle.
g Ik [zou/zal/had] het anders hebben gedaan. = I would have done it differently. = zou + hebben + participle.
g Als je het had gevraagd, [had ik/ik had/heb ik] je geholpen. = If you had asked, I'd have helped you. = After the als-clause: verb first.
g Was je maar eerder [gekomen/komen/kwam]! = If only you had come earlier! = A wish about the past: was … maar + participle.
g Als we het hadden geweten, [waren/hadden/zijn] we niet gegaan. = If we had known, we wouldn't have gone. = gaan goes with zijn → waren … gegaan.
g Zonder jouw hulp [was/had/werd] het nooit gelukt. = Without your help it would never have worked. = lukken goes with zijn → was … gelukt.
g Als ik jou was geweest, [had/heb/was] ik ja gezegd. = If I'd been you, I'd have said yes. = zeggen goes with hebben → had … gezegd.`),
L({id:"participle",lv:"B2",t:"Participles as adjectives",sum:"de gestolen fiets, het huilende kind",wiki:"Participle",
one:"A past participle can describe a noun: de gestolen fiets. The present participle (verb + d) describes what is going on: het huilende kind.",
why:"Past participles before a noun follow the adjective rules (de gekookte eieren, een gekookt ei), but those ending in -en never take an extra -e: de gestolen fiets. The present participle is the infinitive + d: huilen → huilend. Before a noun it usually takes -e (het huilende kind); after a verb it describes how: Ze kwam lachend binnen. Al + present participle means 'while': Al fietsend zag ik …",
st:[["article|*participle|noun","de|*gestolen|fiets","the stolen bike"],["article|*verb + end(e)|noun","het|*huilende|kind","the crying child"]],
note:"gekookt → een gekookt ei, de gekookte eieren · gestolen → de gestolen fiets (no -e) · lachen → lachend → het lachende kind · al fietsend: while cycling",
no:["het huilen kind","het huilende kind"]},`
g De [gestolen/gestolene/gesteeld] fiets is teruggevonden. = The stolen bike has been found. = Participles ending in -en take no extra -e.
g Ik eet graag [gekookte/gekookt/gekookten] eieren. = I like eating boiled eggs. = de eieren → -e.
g Het [slapende/slapend/geslapen] kind wordt niet wakker. = The sleeping child doesn't wake up. = Present participle before a noun: -e.
g Ze kwam [lachend/lachende/gelachen] binnen. = She came in laughing. = Describing how: no -e.
g Achter de [gesloten/gesloot/geslotene] deur hoor ik muziek. = Behind the closed door I hear music. = sluiten → gesloten, no extra -e.
g Een [gebroken/gebrokene/gebreekt] arm doet veel pijn. = A broken arm hurts a lot. = gebroken: no extra -e.
g Dit is een [spannend/spannende/gespannen] boek. = This is an exciting book. = een + het-word: no -e.
g Alle [gemaakte/gemaakt/gemaakten] afspraken staan in de agenda. = All the appointments made are in the calendar. = de afspraken → -e.
b *Al fietsend *zag ik de zonsondergang. = While cycling, I saw the sunset. = al + present participle: while doing.
b Het *huilende kind zocht zijn moeder. = The crying child was looking for its mother. = Present participle before a noun: -e.`),
L({id:"connectors",lv:"B2",t:"Formal linking words",sum:"echter, bovendien, daarentegen",wiki:"Discourse marker",
one:"Formal texts link ideas with echter, bovendien, daarentegen, desondanks, immers, namelijk and kortom.",
why:"Echter (however) normally comes after the verb, not at the start: Dat is echter niet waar. Bovendien (moreover), desondanks (nevertheless) and kortom (in short) can start the sentence, with the verb next. Daarentegen (on the other hand) contrasts two things and usually comes after the verb. Immers (after all) and namelijk (you see, because) give a reason and come after the verb.",
st:[["what|verb|*echter|the rest","Dat|is|*echter|niet waar.","That, however, is not true."],["*connector|*verb|who|the rest","*Bovendien|*is|het|goedkoop.","Moreover, it's cheap."]],
note:"however: echter · moreover: bovendien · on the other hand: daarentegen · nevertheless: desondanks · after all: immers · you see: namelijk · in short: kortom · on the one hand … on the other: enerzijds … anderzijds",
no:["Echter, ik ben het niet eens.","Ik ben het echter niet eens."]},`
g Het plan is goed. Het is [echter/bovendien/kortom] erg duur. = The plan is good. However, it's very expensive. = Contrast → echter.
g De woning is groot. [Bovendien/Echter/Daarentegen] ligt hij vlak bij het station. = The flat is big. Moreover, it's right by the station. = Adding a point → bovendien.
g Ik kan niet komen, ik ben [namelijk/echter/kortom] ziek. = I can't come: I'm ill, you see. = Giving the reason → namelijk.
g Het regende. [Desondanks/Bovendien/Namelijk] gingen we wandelen. = It rained. Nevertheless, we went for a walk. = In spite of that → desondanks.
g Het is goedkoop, snel en veilig. [Kortom/Echter/Immers], een goede keuze. = It's cheap, fast and safe. In short, a good choice. = Summing up → kortom.
g Mijn broer is rustig. Mijn zus is [daarentegen/bovendien/kortom] erg druk. = My brother is calm. My sister, on the other hand, is very lively. = Contrasting two people → daarentegen.
g Je hoeft het niet uit te leggen: ik was er [immers/echter/kortom] zelf bij. = You don't need to explain: after all, I was there myself. = A reason both people know → immers.
b *Bovendien *is de huur veel te hoog. = Moreover, the rent is far too high. = Connector first, then the verb.
b Hij *verdient *echter weinig geld. = He earns little money, however. = echter comes after the verb.
g [Enerzijds/Echter/Kortom] wil ik verhuizen, anderzijds woon ik hier fijn. = On the one hand I want to move, on the other I like living here. = enerzijds … anderzijds.`),
L({id:"nominal",lv:"B2",t:"Verbs as nouns: het lezen",sum:"het koken, de verhuizing",wiki:"Nominalization",
one:"Any infinitive can be a het-noun: het lezen, het koken. Formal Dutch also turns verbs into nouns: de verhuizing, het besluit.",
why:"Het + infinitive names an activity: Het leren van een taal kost tijd. An infinitive alone can also be the subject: Roken is ongezond. Formal texts prefer nouns to verbs: na het eten instead of nadat we hadden gegeten. Nouns in -ing are always de-words (de verhuizing, de oplossing); many nouns are just the verb stem (het besluit, het gebruik, de start).",
st:[["*het + verb|van + what|verb|the rest","*Het leren|van een taal|kost|tijd.","Learning a language takes time."],["*verb|verb|the rest","*Roken|is|slecht voor je.","Smoking is bad for you."]],
note:"het + infinitive is always a het-word · -ing nouns are de-words: de verhuizing, de oplossing · stem nouns: het besluit, het gebruik",
no:["De koken is leuk.","Het koken is leuk."]},`
g [Het/De/Een] zwemmen in zee is gezond. = Swimming in the sea is healthy. = An infinitive as a noun → het.
g Na [het/de/een] eten gingen we wandelen. = After dinner, we went for a walk. = het eten.
g De [verhuizing/verhuizen/verhuist] kostte veel geld. = The move cost a lot of money. = -ing nouns are de-words: de verhuizing.
g We hebben een [besluit/besluiten/beslist] genomen. = We've made a decision. = een besluit nemen.
g Hij werkt aan de [ontwikkeling/ontwikkelen/ontwikkelt] van een app. = He's working on the development of an app. = ontwikkelen → de ontwikkeling.
g Het [gebruik/gebruiken/gebruikt] van telefoons is hier verboden. = The use of phones is forbidden here. = gebruiken → het gebruik.
g [Fietsen/Gefietst/Fietst] is in Nederland heel normaal. = Cycling is very normal in the Netherlands. = An infinitive can be the subject.
g Bij [aankomst/aankomen/aangekomen] krijgt u een sleutel. = On arrival you get a key. = aankomen → de aankomst.
g Er is een [oplossing/oplossen/opgelost] voor het probleem. = There's a solution to the problem. = oplossen → de oplossing.
b *Het lezen van dit boek *kost veel tijd. = Reading this book takes a lot of time. = Het lezen is the subject, kost comes next.`),
L({id:"hetdie",lv:"B2",t:"Pointing back: die, dat, het",sum:"Waar is mijn jas? Die hangt daar.",wiki:"Demonstrative",
one:"Point back to a de-word with die, to a het-word with dat: Waar is mijn fiets? Die staat buiten.",
why:"To refer to a thing just mentioned, Dutch often starts the next sentence with die or dat: Ken je die film? Die is heel goed. Die for de-words and plurals, dat for het-words. As an object, a de-word thing is hem: De koffie is koud, zal ik hem opwarmen? Het and dat also refer to a whole situation: Ik weet het niet. Wist je dat al?",
st:[["question|*die/dat|verb|the rest","Waar is mijn fiets?|*Die|staat|buiten.","Where's my bike? It's outside."],["question|*dat|verb|the rest","Ken je dat boek?|*Dat|is|spannend.","Do you know that book? It's exciting."]],
note:"de-word, plural → die (as object of a de-word thing: hem) · het-word → dat or het · a situation → dat, het",
no:["Ken je het boek? Die is goed.","Ken je het boek? Dat is goed."]},`
g Ken je die nieuwe film? [Die/Dat/Het] is echt goed. = Do you know that new film? It's really good. = de film → die.
g Waar is het station? [Dat/Die/Hij] ligt achter de kerk. = Where's the station? It's behind the church. = het station → dat.
g Heb je mijn sleutels gezien? [Die/Dat/Het] liggen op tafel. = Have you seen my keys? They're on the table. = Plural → die.
g Hoe is het weer? [Het/Die/Hij] is mooi. = How's the weather? It's lovely. = het weer → het.
g De koffie is koud. Zal ik [hem/het/ze] opwarmen? = The coffee's cold. Shall I warm it up? = A de-word thing as object → hem.
g Hij is ziek. Wist je [dat/die/hem] al? = He's ill. Did you know that? = A whole situation → dat.
g Ik heb een nieuwe tas. [Die/Dat/Het] heb ik in Utrecht gekocht. = I have a new bag. I bought it in Utrecht. = de tas → die.
g Ik zoek mijn telefoon. Heb jij [hem/het/ze] gezien? = I'm looking for my phone. Have you seen it? = de telefoon as object → hem.
g Ik begrijp [het/die/hem] niet. = I don't understand it. = A situation or idea → het.
g Mijn huis is oud, maar [het/hij/die] is mooi. = My house is old, but it's nice. = het huis → het.`),
L({id:"hunhen",lv:"B2",t:"hun, hen or ze",sum:"ik geef hun, ik zie hen",wiki:"Dutch grammar",
one:"In careful Dutch: hen as object and after prepositions (ik zie hen, met hen), hun as indirect object and possessive (ik geef hun, hun huis).",
why:"Subject: zij or ze. Direct object: hen (Ik ken hen). After a preposition: hen (met hen, voor hen). Indirect object without a preposition: hun (Ik geef hun een cadeau). Possessive: hun (hun auto). Hun as a subject (Hun hebben gelijk) is very common in speech but counts as a mistake. In speech and informal writing, ze is fine for every object.",
st:[["who|verb|*hun|what","Ik|geef|*hun|een cadeau.","I give them a present."],["who|verb|*preposition + hen|the rest","Ik|ga|*met hen|mee.","I'm going with them."]],
note:"subject: zij, ze · direct object: hen, ze · indirect object: hun, ze · after a preposition: hen · possessive: hun",
no:["Hun hebben gelijk.","Zij hebben gelijk."]},`
g Ik heb [hun/hen/zij] een mail gestuurd. = I sent them an email. = Indirect object → hun.
g Ik ken [hen/hun/zij] al lang. = I've known them for a long time. = Direct object → hen.
g Wij gaan morgen met [hen/hun/zij] eten. = We're eating with them tomorrow. = After a preposition → hen.
g Dat is [hun/hen/zij] nieuwe huis. = That's their new house. = Possessive → hun.
g [Zij/Hun/Hen] wonen in Amsterdam. = They live in Amsterdam. = Subject → zij, never hun.
g Ik heb het [hun/hen/zij] verteld. = I told them. = Told to them: indirect object → hun.
g Dit cadeau is voor [hen/hun/zij]. = This present is for them. = After a preposition → hen.`),
// ================= C1 =================
L({id:"particles",lv:"C1",t:"Small words, big effect: even, maar, toch",sum:"kom maar binnen, kun je even …",wiki:"Modal particle",
one:"Modal particles make Dutch sound natural and polite: Kom maar binnen. Kun je even helpen? Je komt toch ook?",
why:"They don't translate word for word, and leaving them out can make you sound blunt. Even makes a request short and friendly (Mag ik even langs?). Maar gives permission or encourages (Kom maar binnen). Toch asks for agreement or shows surprise (Je komt toch ook?). Wel contradicts a negative (Je hebt wél honger). Eens makes a suggestion casual (Kijk eens). Hoor reassures (Het is goed, hoor).",
st:[["verb|who|*even|the rest","Kun|je|*even|helpen?","Could you give me a hand?"],["verb|*maar|the rest","Kom|*maar|binnen.","Come on in."]],
note:"even: a quick, friendly request · maar: go ahead · toch: you agree, don't you? · wel: yes, actually · eens: casual suggestion · hoor: reassurance",
no:["Kom binnen! (sounds like an order)","Kom maar binnen."]},`
g Mag ik [even/maar/toch] langs? = Could I just get past? = A quick, polite request → even.
g Het is niet erg, [hoor/toch/even]. = It doesn't matter, really. = Reassurance at the end → hoor.
g Je komt morgen [toch/even/hoor] ook? = You're coming tomorrow too, aren't you? = Asking for agreement → toch.
g Ik heb geen honger. – Je hebt [wel/even/hoor] honger, je maag knort! = I'm not hungry. – You are hungry, your stomach's rumbling! = Contradicting a negative → wel.
g Kijk [eens/hoor/toch] wat ik heb gevonden! = Look what I've found! = A casual 'look' → eens.
g Wil je de deur [even/hoor/wel] dichtdoen? = Would you mind closing the door? = A friendly request → even.
g Doe [maar/hoor/eens] wat je wilt. = Just do what you like. = Permission → maar.
g Dat is [toch/even/eens] niet normaal! = That's just not normal! = Indignation → toch.`),
L({id:"idioms",lv:"C1",t:"Dutch idioms",sum:"met de deur in huis vallen",wiki:"Idiom",
one:"Idioms are fixed: learn them whole. Met de deur in huis vallen = to come straight to the point.",
why:"Idioms can't be translated word for word, and changing one word makes them sound wrong. Learn each one with an example and use it when you speak: it makes your Dutch sound natural. Common ones: de kat uit de boom kijken (wait and see), de spijker op de kop slaan (hit the nail on the head), een oogje in het zeil houden (keep an eye on things), uit de lucht vallen (be taken by surprise), op rolletjes lopen (run smoothly).",
st:[["the rest|*idiom","Ik val maar meteen|*met de deur in huis.","I'll come straight to the point."],["who|*idiom","Je|*slaat de spijker op de kop.","You've hit the nail on the head."]],
note:"de kat uit de boom kijken · de spijker op de kop slaan · een oogje in het zeil houden · uit de lucht vallen · op rolletjes lopen · iets onder de knie hebben · iemand een hart onder de riem steken · het hoofd boven water houden · twee linkerhanden hebben · honderduit praten",
no:["Ik val met de deur in de kamer.","Ik val met de deur in huis."]},`
g Ik val maar meteen met de deur in [huis/de kamer/het raam]: ik wil weg. = I'll come straight to the point: I want to leave. = met de deur in huis vallen.
g Je slaat de spijker op de [kop/hoofd/hamer]. = You've hit the nail on the head. = de spijker op de kop slaan.
g Hij wacht af en kijkt de kat uit de [boom/kast/tuin]. = He's waiting to see how things go. = de kat uit de boom kijken.
g Kun jij een oogje in het [zeil/water/huis] houden? = Can you keep an eye on things? = een oogje in het zeil houden.
g Ik viel uit de [lucht/boom/trein] toen ik het hoorde. = I was completely taken by surprise when I heard it. = uit de lucht vallen.
g Het project loopt op [rolletjes/wieltjes/voetjes]. = The project is running smoothly. = op rolletjes lopen.
g Na een jaar heb ik het Nederlands aardig onder de [knie/hand/arm]. = After a year I've got quite a good grip on Dutch. = iets onder de knie hebben.
g Zijn vrienden staken hem een hart onder de [riem/jas/arm]. = His friends gave him some encouragement. = iemand een hart onder de riem steken.
g Met dit salaris kan ik het hoofd net boven [water/de grond/de wolken] houden. = On this salary I can just keep my head above water. = het hoofd boven water houden.
g Ik kan niets repareren, ik heb twee [linkerhanden/rechterhanden/linkervoeten]. = I can't fix anything, I'm all thumbs. = twee linkerhanden hebben.
g Ze praat [honderduit/duizenduit/tienuit] over haar reis. = She's talking nineteen to the dozen about her trip. = honderduit praten.`),
L({id:"register",lv:"C1",t:"Formal Dutch",sum:"indien, gelieve, naar aanleiding van",wiki:"Register (sociolinguistics)",
one:"Official letters use formal words: indien (if), aangezien (since), naar aanleiding van (following), in verband met (because of).",
why:"In formal Dutch, everyday words have formal partners: als → indien, omdat → aangezien, over → met betrekking tot, vanwege → in verband met. Requests become indirect: Wij verzoeken u … te … instead of Wilt u …? Notices use gelieve + te + verb. Use u and uw, and close with Met vriendelijke groet. Modern style guides (including the government's) prefer plain language, so use these where the situation asks for it.",
st:[["*formal phrase|the rest","*Naar aanleiding van|uw brief stuur ik u de gegevens.","Following your letter, I'm sending you the details."],["who|*verzoeken|whom|*te + verb","Wij|*verzoeken|u|*het formulier in te vullen.","We ask you to fill in the form."]],
note:"als → indien · omdat → aangezien · over → met betrekking tot · vanwege → in verband met · na je mail → naar aanleiding van uw e-mail · Wilt u …? → Wij verzoeken u … te …",
no:["Hoi meneer, kunt u even …","Geachte heer, wij verzoeken u …"]},`
g [Indien/Toen/Hoewel] u vragen heeft, kunt u ons bellen. = If you have any questions, you can call us. = Formal 'if' → indien.
g [Naar aanleiding van/Volgens/Over] uw e-mail stuur ik u de gegevens. = Following your email, I'm sending you the details. = naar aanleiding van.
g [Gelieve/Graag/Alstublieft] uw fiets hier niet te plaatsen. = Please do not park your bike here. = Notices: gelieve + te + verb.
g Wij verzoeken u het formulier vóór 1 mei [in te vullen/invullen/te invullen]. = We ask you to fill in the form before 1 May. = verzoeken + te; separable: in te vullen.
g [Aangezien/Toen/Hoewel] de vergadering is verplaatst, is de zaal vrij. = Since the meeting has been moved, the room is free. = Formal 'since' → aangezien.
g [Met betrekking tot/Over wat/Wat betreft van] uw aanvraag kan ik het volgende melden. = With regard to your application, I can tell you the following. = met betrekking tot.
g De weg is afgesloten [in verband met/door middel van/ten opzichte van] werkzaamheden. = The road is closed because of roadworks. = in verband met: because of.
g Met vriendelijke [groet/groetjes/doei], Nick Kunnath = Kind regards, Nick Kunnath = Formal closing: Met vriendelijke groet.`),
L({id:"subjunctive",lv:"C1",t:"Old forms in fixed phrases",sum:"Leve de koning! Het zij zo.",wiki:"Subjunctive mood",
one:"Dutch keeps a few old subjunctive forms in fixed phrases: Leve de koning! Het zij zo. God zij dank.",
why:"The subjunctive (de aanvoegende wijs) has disappeared from normal Dutch, but it survives in set phrases: Leve …! (Long live …!), Het zij zo (So be it), God zij dank (Thank God), Moge … (May …), Ware het niet dat … (Were it not that …) and men neme (take …) in old recipes. Use them as fixed chunks; don't build new ones.",
st:[["*subjunctive|the rest","*Leve|de koning!","Long live the king!"],["what|*zij|the rest","Het|*zij|zo.","So be it."]],
note:"Leve de koning! · Het zij zo · God zij dank · Moge … · Ware het niet dat … · men neme (old recipes)",
no:["Leeft de koning!","Leve de koning!"]},`
g [Leve/Leeft/Leven] de bruid en bruidegom! = Long live the bride and groom! = Leve: a fixed wish.
g Het [zij/is/was] zo: we beginnen opnieuw. = So be it: we'll start again. = Het zij zo.
g [Moge/Mag/Mogen] dit jaar je beste jaar worden. = May this be your best year. = Moge: a formal wish.
g [Ware/Was/Waren] het niet dat ik ziek was, dan was ik gekomen. = Were it not that I was ill, I'd have come. = Ware het niet dat …
g God [zij/is/zijt] dank, iedereen is veilig. = Thank God, everyone is safe. = God zij dank.
g Men [neme/nemen/nam] twee eieren en wat bloem. = Take two eggs and some flour. = Old recipe style: men neme.`),
L({id:"emphasis",lv:"C1",t:"Putting weight on a word",sum:"Die film heb ik al gezien. Het is Jan die …",wiki:"Cleft sentence",
one:"To stress something, put it first, or use a cleft: Het is mijn broer die belde. Wat ik bedoel, is dat …",
why:"Dutch puts important new information near the end, and moves something to the front for contrast: Die film heb ik al gezien (that one, not another one). The verb still comes next. A cleft (het is … die/dat) singles out one person or thing: Het is mijn zus die in Utrecht woont, niet mijn broer. A wat-cleft introduces your main point: Wat ik niet begrijp, is waarom hij wegging.",
st:[["*front|verb|who|the rest","*Die film|heb|ik|al gezien.","That film I've already seen."],["*het is|who|*die|the rest","*Het is|mijn broer|*die|belde.","It was my brother who called."]],
note:"fronting: Dat weet ik niet. · cleft: Het is … die / dat … · wat-cleft: Wat ik wil, is …",
no:["Die film ik heb al gezien.","Die film heb ik al gezien."]},`
b *Dat *weet ik niet. = That I don't know. = A fronted object, then the verb.
g Die film [heb ik/ik heb/ik] al gezien. = That film I've already seen. = Front something, and the verb comes next.
g Het is mijn zus [die/dat/wie] in Utrecht woont, niet mijn broer. = It's my sister who lives in Utrecht, not my brother. = Het is … die.
g Wat ik niet begrijp, [is/zijn/ben] waarom hij wegging. = What I don't understand is why he left. = Wat …, is …
b *Morgen *heb ik geen tijd, vandaag wel. = Tomorrow I have no time, today I do. = A fronted time for contrast, then the verb.
g Het was in Amsterdam [dat/die/wie] ik haar ontmoette. = It was in Amsterdam that I met her. = Het was … dat.
g [Wat/Dat/Die] ik wil, is rust. = What I want is peace and quiet. = A wat-cleft.
g Jou [heb ik/ik heb/hebben ik] gisteren niet gezien. = You I didn't see yesterday. = A fronted object for contrast: the verb next.`),
L({id:"colloc",lv:"C1",t:"Words that belong together",sum:"een besluit nemen, rekening houden met",wiki:"Collocation",
one:"Fixed pairs make Dutch sound natural: een besluit nemen, een vraag stellen, rekening houden met.",
why:"English and Dutch often pair a noun with different verbs: make a decision = een besluit nemen, ask a question = een vraag stellen, take into account = rekening houden met, pay attention to = aandacht besteden aan, be eligible for = in aanmerking komen voor. Learn the noun with its verb and preposition.",
st:[["who|*verb|the rest|*noun","Wij|*nemen|morgen|*een besluit.","We'll make a decision tomorrow."],["who|*verb|*noun|*preposition + what","Je|*houdt|*rekening|*met het weer.","You take the weather into account."]],
note:"een besluit nemen · een vraag stellen · een rol spelen · rekening houden met · aandacht besteden aan · kritiek leveren op · een afspraak maken · in aanmerking komen voor · een voorstel doen · een bijdrage leveren aan",
no:["Ik maak een besluit.","Ik neem een besluit."]},`
g We moeten vandaag een besluit [nemen/maken/doen]. = We have to make a decision today. = een besluit nemen.
g Mag ik een vraag [stellen/maken/doen]? = May I ask a question? = een vraag stellen.
g Geld [speelt/doet/maakt] geen rol. = Money is no object. = een rol spelen.
g Houd [rekening/aandacht/kennis] met files op de snelweg. = Allow for traffic jams on the motorway. = rekening houden met.
g De school besteedt veel [aandacht/rekening/kennis] aan taal. = The school pays a lot of attention to language. = aandacht besteden aan.
g Hij levert vaak kritiek [op/aan/met] de regering. = He often criticises the government. = kritiek leveren op.
g Kom ik in [aanmerking/aandacht/rekening] voor huurtoeslag? = Am I eligible for rent benefit? = in aanmerking komen voor.
g Ze deed een interessant [voorstel/besluit/plan maken]. = She made an interesting proposal. = een voorstel doen.
g Iedereen kan een [bijdrage/deel/rol] leveren aan het project. = Everyone can contribute to the project. = een bijdrage leveren aan.
g Ik heb een afspraak [gemaakt/gedaan/genomen] bij de tandarts. = I've made an appointment with the dentist. = een afspraak maken.`)];
for(const t of NEW)if(!GT.some(x=>x.id==t.id))GT.push(t);
})();
