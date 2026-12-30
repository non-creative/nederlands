const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function merge(a,b){const o={c:{},n:{},d:[]},A=a.c||{},B=b.c||{};
for(const i of new Set([...Object.keys(A),...Object.keys(B)])){const x=A[i],y=B[i];o.c[i]=!x?y:!y?x:(y.u||0)>(x.u||0)?y:x;if(x&&y&&(x.pv||y.pv)&&!o.c[i].pv)o.c[i]=Object.assign({},o.c[i],{pv:1})}
const An=a.n||{},Bn=b.n||{};for(const k of new Set([...Object.keys(An),...Object.keys(Bn)]))o.n[k]=Math.max(An[k]||0,Bn[k]||0);
o.d=[...new Set([...(a.d||[]),...(b.d||[])])].sort((p,q)=>p-q);
const Ah=a.h||{},Bh=b.h||{};o.h={};for(const k of new Set([...Object.keys(Ah),...Object.keys(Bh)])){const x=Ah[k],y=Bh[k];o.h[k]=!x?y:!y?x:(y[1]>x[1]?y:x)}
const Ak=a.k||{},Bk=b.k||{};o.k={};for(const k of new Set([...Object.keys(Ak),...Object.keys(Bk)])){const x=Ak[k],y=Bk[k];o.k[k]=!x?y:!y?x:(y.u||0)>(x.u||0)?y:x}
const Ag=a.g||{},Bg=b.g||{};o.g={};for(const k of new Set([...Object.keys(Ag),...Object.keys(Bg)])){const x=Ag[k],y=Bg[k];o.g[k]=!x?y:!y?x:(y.u||0)>(x.u||0)?y:x}
const Ad=a.dy,Bd=b.dy;o.dy=!Ad?Bd:!Bd?Ad:(Bd.n>Ad.n||Bd.n==Ad.n&&Bd.at<Ad.at)?Bd:Ad;if(!o.dy)delete o.dy;
// newer parts, each entry newest-wins: own words (with deletions), mistakes, memory tricks, reports, placement
for(const f of["cw","mk","hk","rp"]){const X=a[f]||{},Y=b[f]||{},r={};for(const k of new Set([...Object.keys(X),...Object.keys(Y)])){const x=X[k],y=Y[k];r[k]=!x?y:!y?x:((y.u||0)>(x.u||0)?y:x)}if(Object.keys(r).length)o[f]=r}
const Al=a.ls,Bl=b.ls;o.ls=!Al?Bl:!Bl?Al:Al.day!=Bl.day?(Al.day>Bl.day?Al:Bl):{day:Al.day,done:Object.assign({},Al.done,Bl.done),u:Math.max(Al.u||0,Bl.u||0)};if(!o.ls)delete o.ls;
return o}
function lev(a,b){const d=Array.from({length:a.length+1},(_,i)=>[i,...Array(b.length).fill(0)]);for(let j=1;j<=b.length;j++)d[0][j]=j;
for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]!=b[j-1]));return d[a.length][b.length]}
const sc=(a,b)=>a==b?0:lev(a,b)<=Math.max(1,Math.round(Math.max(a.length,b.length)*.3))?.5:1;
function align(t,h){const n=t.length,m=h.length,C=Array.from({length:n+1},()=>Array(m+1).fill(0));
for(let i=1;i<=n;i++)C[i][0]=i;for(let j=1;j<=m;j++)C[0][j]=j;
for(let i=1;i<=n;i++)for(let j=1;j<=m;j++)C[i][j]=Math.min(C[i-1][j]+1,C[i][j-1]+1,C[i-1][j-1]+sc(t[i-1],h[j-1]));
const R=Array(n);let i=n,j=m;
while(i>0||j>0){if(i>0&&j>0&&C[i][j]==C[i-1][j-1]+sc(t[i-1],h[j-1])){const c=sc(t[i-1],h[j-1]);R[i-1]={s:c==0?"ok":c<1?"close":"bad",j:j-1};i--;j--}
else if(i>0&&C[i][j]==C[i-1][j]+1){R[i-1]={s:"miss"};i--}else j--}
return R}
//--ui
document.head.append(Object.assign(document.createElement("style"),{textContent:"h2~h2{margin-top:28px}.w{font-weight:600}.w.ok{color:var(--ok)}.w.close,.w.bad,.w.miss{color:var(--bad)}.w.miss{text-decoration:line-through}.w.u{border-bottom:2px dotted var(--mut)}input+input{margin-top:10px}"}));
// ---- Supabase sync: no login. Same project URL, key and sync code on every device. ----
let cfg={},msg="",bad=false,tm,busy=false;
try{cfg=JSON.parse(localStorage.getItem("nl-sb")||"{}")}catch(e){}
const persist=()=>{try{localStorage.setItem("nl-sb",JSON.stringify(cfg))}catch(e){}};
async function sha(s){if(!window.crypto||!crypto.subtle)throw new Error("Sync needs a secure page (https or localhost).");
return [...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode("nl-dutch:"+s.trim())))].map(b=>b.toString(16).padStart(2,"0")).join("")}
async function rpc(fn,args){let r;
try{r=await fetch(cfg.url+"/rest/v1/rpc/"+fn,{method:"POST",headers:{apikey:cfg.key,"Content-Type":"application/json",...(/^eyJ/.test(cfg.key)?{Authorization:"Bearer "+cfg.key}:{})},body:JSON.stringify(args)})}
catch(e){throw new Error("Could not reach Supabase. Check the project URL and your connection.")}
const t=await r.text();let j=null;try{j=t?JSON.parse(t):null}catch(e){}
if(!r.ok){const m=(j&&(j.message||j.msg))||"";
throw new Error(r.status==404||(j&&j.code=="PGRST202")?"Sync function not found. Run supabase.sql in the Supabase SQL editor first.":r.status==401||/api key/i.test(m)?"Supabase rejected the key. Copy the anon or publishable key again.":m||"Supabase error "+r.status)}
return j}
async function doSync(){const h=await sha(cfg.code),rem=await rpc("dutch_get",{p_code:h});
S=merge(S,rem&&typeof rem=="object"?rem:{});try{window.cwApply&&cwApply()}catch(e){}try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}
await rpc("dutch_put",{p_code:h,p_data:S})}
const stamp=()=>"Last sync "+new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"});
async function sync(){if(!cfg.on||busy)return;busy=true;
try{await doSync();bad=false;msg=stamp()}catch(e){bad=true;msg=e.message}
busy=false;paintSync();if($("go"))home()}
window.onSave=()=>{clearTimeout(tm);tm=setTimeout(sync,2500)};
document.addEventListener("visibilitychange",()=>{if(!document.hidden)sync()});
const FA='autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"';
function paintSync(){const e=$("sync");if(!e)return;
if(cfg.on){e.innerHTML=`<div class="fb ${bad?"bad":"ok"}" style="margin-top:0">${bad?"Sync failed":"Synced"}</div><p class="mut">${esc(msg)}</p><button class="ghost" id="sn" style="margin-top:6px">Sync now</button><button class="ghost" id="so" style="margin-top:6px">Turn off</button>`;
$("sn").onclick=sync;$("so").onclick=()=>{cfg.on=false;persist();paintSync()};
e.insertAdjacentHTML("beforeend",`<button class="ghost" id="sl" style="margin-top:6px">Copy setup code</button><p class="mut" id="slm" style="margin:10px 0 0"></p>`);
$("sl").onclick=async()=>{const c=setupCode();let ok=false;try{await navigator.clipboard.writeText(c);ok=true}catch(x){}
$("slm").innerHTML=(ok?"Copied. On the other device: Settings > Sync > Paste setup code.":"Copy this code:")+`<textarea class="txt" style="min-height:70px;margin-top:8px" readonly>${esc(c)}</textarea>Anyone with this code can read your progress, so only paste it on your own devices.`};return}
e.innerHTML=`<p class="mut">Use the same project URL, key and sync code on every device. No account or password needed.</p><input id="su" placeholder="Project URL" value="${esc(cfg.url||"")}" ${FA}><input id="sk" placeholder="Anon or publishable key" value="${esc(cfg.key||"")}" ${FA}><input id="sc" placeholder="Sync code (any long phrase)" value="${esc(cfg.code||"")}" ${FA}><button class="pri" id="si">Connect and sync</button><p class="mut" id="er"></p><p class="mut" style="margin:18px 0 6px">Or paste a setup code from a device that already syncs (its Settings > Sync > Copy setup code):</p><input id="sp2" placeholder="Paste setup code" ${FA}><button class="ghost" id="spb">Use setup code</button>`;
$("si").onclick=connect;$("spb").onclick=()=>{const c=readCode($("sp2").value);if(!c){$("er").textContent="That setup code isn't complete. Copy it again.";return}$("su").value=c.u;$("sk").value=c.k;$("sc").value=c.c;connect()}}
const setupCode=()=>"NL1:"+btoa(unescape(encodeURIComponent(JSON.stringify({u:cfg.url,k:cfg.key,c:cfg.code}))));
function readCode(t){try{const m=String(t||"").trim().match(/^NL1:([A-Za-z0-9+/=]+)$/);if(!m)return null;const o=JSON.parse(decodeURIComponent(escape(atob(m[1]))));return o&&/^https:\/\//.test(o.u)&&o.k&&o.c?o:null}catch(e){return null}}
async function connect(){const url=$("su").value.trim().replace(/\/+$/,""),key=$("sk").value.trim(),code=$("sc").value.trim(),er=$("er"),b=$("si");
if(!/^https:\/\/\S+$/.test(url)||!key||code.length<6){er.textContent="Enter the project URL, the key, and a sync code of at least 6 characters.";return}
cfg={url,key,code,on:false};persist();b.disabled=true;er.textContent="Connecting…";
try{await doSync();cfg.on=true;persist();bad=false;msg=stamp();paintSync();if($("go"))home()}
catch(e){const x=$("er"),y=$("si");if(x)x.textContent=e.message;if(y)y.disabled=false}}
if(cfg.on)sync();
// ---- Mac app: the local server speaks any sentence without a recording in the same natural voice ----
const IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform=="MacIntel"&&navigator.maxTouchPoints>1);
try{["nl-asr","nl-asr-busy"].forEach(k=>localStorage.removeItem(k));caches.keys().then(ks=>ks.filter(k=>/transformers/i.test(k)).forEach(k=>caches.delete(k)))}catch(x){}
if(/^(localhost|127\.0\.0\.1)$/.test(location.hostname))fetch("api/health").then(r=>r.ok?r.json():null).then(j=>{if(!j)return;window.LIVETTS=!!j.tts;window.paintRec&&paintRec();setInterval(()=>{if(!document.hidden)fetch("api/health").catch(()=>{})},3e5)}).catch(()=>{});
