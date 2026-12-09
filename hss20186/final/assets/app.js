/* ============ item building ============ */
const CAT={student:{label:"Student quiz",ask:""},term:{label:"Term",ask:"Which term is this?"},fact:{label:"Blank",ask:""},choice:{label:"Choice",ask:""}};
const LECNAME=l=>l<100?"L"+l:({106:"S·Strings",107:"S·Classicism",108:"S·Wind",109:"S·Romanticism",110:"S·Orchestra"})[l];
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
function parse(text){const parts=[],blanks=[];let last=0,m;const re=/\{\{(.+?)\}\}/g;
  while((m=re.exec(text))){if(m.index>last)parts.push({t:text.slice(last,m.index)});const free=m[1][0]==="~";const [ans,wr]=(free?m[1].slice(1):m[1]).split("::");const alts=ans.split("|");alts.free=free;alts.opts=wr?wr.split(";"):null;blanks.push(alts);parts.push({b:blanks.length-1});last=re.lastIndex;}
  if(last<text.length)parts.push({t:text.slice(last)});return{parts,blanks};}

const ITEMS=[],BYID={};
function add(it){let id=it.id,k=1;while(BYID[id])id=it.id+"#"+(++k);it.id=id;BYID[id]=it;ITEMS.push(it);}
const PERSONS=[];
STUDENT.forEach(q=>{
  if(q.short){const parts=[{t:q.q+"  →  "}];
    add({id:"s|"+q.q.slice(0,70),cat:"student",lec:q.lec,kind:"fill",title:"Student quiz (short answer)",sub:LECNAME(q.lec),parts:[...parts,{b:0}],blanks:[q.short],extra:q.exp||""});}
  else add({id:"s|"+q.q.slice(0,70),cat:"student",lec:q.lec,kind:"mcq",title:"Student quiz",sub:LECNAME(q.lec),parts:[{t:q.q}],blanks:[[q.opts[q.a]]],opts:q.opts,exp:q.exp});
});
// choices ("::a;b;c") are not part of a card id, so adding them keeps study progress
const bare=t=>t.replace(/::[^{}|]*(?=\}\})/g,"");
THEORY.Q.forEach(q=>{
  if(q.opts){add({id:q.cat+"|"+q.text.slice(0,90),src:q.text,cat:q.cat,lec:q.lec,kind:"mcq",title:"Multiple choice",parts:[{t:q.text}],blanks:[[q.opts[0]]],opts:q.opts,shuffle:true,exp:q.exp});return;}
  const {parts,blanks}=parse(q.text);const c=THEORY.CATS[q.cat];
  if(q.term){
    const alts=q.term.split("|"),base=q.cat+"|"+alts[0];
    const filled=parts.map(p=>p.b!==undefined?{t:blanks[p.b][0]}:p);
    add({id:base+"|def"+q.lec,termName:alts[0],cat:q.cat,lec:q.lec,kind:"term",title:CAT.term.ask,parts:filled,blanks:[alts],mask:alts,extra:q.extra});
    if(blanks.length)add({id:base+"|det"+q.lec,termName:alts[0],cat:q.cat,lec:q.lec,kind:"fill",title:alts[0],sub:c.label+" · fill in the details",parts,blanks,extra:q.extra});
  }else add({id:q.cat+"|"+bare(q.text).slice(0,90),src:q.text,cat:q.cat,lec:q.lec,kind:"fill",title:"Fill in the blank",parts,blanks,extra:q.extra});
});

const MUSTSET=new Set();
Object.entries(MUST).forEach(([lec,keys])=>keys.forEach(k=>{const hit=ITEMS.filter(i=>i.lec===+lec&&(k.startsWith("T:")?i.termName===k.slice(2):(i.src||"").includes(k)));
  if(!hit.length)console.warn("MUST key not found",lec,k);hit.forEach(i=>MUSTSET.add(i.id));}));
/* progress follows reworded cards (ALIAS in lecture-data.js) */
function migrate(){const mv=id=>ALIAS[id]||id;let changed=false;
  Object.keys(P.items).forEach(id=>{const r=mv(id);if(r!==id){if(!P.items[r])P.items[r]=P.items[id];delete P.items[id];changed=true;}});
  P.hist.forEach(x=>x.id=mv(x.id));
  if(P.settings&&P.settings.fav){const f={};Object.entries(P.settings.fav).forEach(([k,v])=>f[mv(k)]=v);P.settings.fav=f;}
  if(P.session&&Array.isArray(P.session.q)){P.session.q=P.session.q.map(mv);P.session.retried=(P.session.retried||[]).map(mv);
    const f={};Object.entries(P.session.first||{}).forEach(([k,v])=>f[mv(k)]=v);P.session.first=f;}
  if(changed)save();}

/* ============ answer checking ============ */
function norm(s){return String(s).toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[’‘`´]/g,"'").replace(/'/g,"").replace(/♭/g,"b").replace(/♯/g,"#").replace(/δ/g,"maj7").replace(/ø/g,"m7b5")
  .replace(/&/g," and ").replace(/[.,;:!?"“”()\[\]→]/g," ").replace(/[-–—_]/g," ").replace(/\s+/g," ").trim();}
const strip=s=>s.replace(/^(the|a|an) /,"");
function okBlank(raw,alts){const v=strip(norm(raw));if(!v)return false;
  return alts.some(a=>{const n=strip(norm(a));if(v===n)return true;if(v.replace(/ /g,"")===n.replace(/ /g,""))return true;
    return n.length>=4&&(" "+v+" ").includes(" "+n+" ")&&v.split(" ").length<=n.split(" ").length+2;});}
function maskText(s,alts){alts.filter(a=>a.length>=4).sort((a,b)=>b.length-a.length).forEach(a=>{
  s=s.replace(new RegExp("(?<![A-Za-z])"+a.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"(?![A-Za-z])","gi"),"▢▢▢");});return s;}
const isMC=it=>it.kind==='mcq';
const CIRC="①②③④⑤⑥⑦⑧⑨⑩";

/* ============ archive ("필요없음": not on the exam) ============ */
const AK="hss20186/final:v2:archive";
let ARCH={}; // id -> {id,cat,lec,prompt,answer,ts}
function saveArch(){try{localStorage.setItem(AK,JSON.stringify(ARCH));}catch(e){}}
async function loadArch(){let local=null;try{local=JSON.parse(localStorage.getItem(AK));}catch(e){}
  ARCH=local||Object.assign({},ARCH_SEED);
  for(let i=ITEMS.length-1;i>=0;i--)if(ARCH[ITEMS[i].id])ITEMS.splice(i,1);}
function archiveIt(it){ARCH[it.id]={id:it.id,cat:it.cat,lec:it.lec,prompt:promptOf(it),answer:answerOf(it),ts:Date.now()};
  const k=ITEMS.indexOf(it);if(k>=0)ITEMS.splice(k,1);saveArch();}
function restoreIt(id){delete ARCH[id];const it=BYID[id];if(it&&!ITEMS.includes(it))ITEMS.push(it);saveArch();}

/* ============ progress + persistence ============ */
const PK="hss20186/final:v2:progress";
let P={v:1,items:{},hist:[],settings:{}};
const badge=document.getElementById("badge");
function setBadge(){badge.textContent="💾 진행 상황은 이 브라우저에만 저장됩니다 · 기기를 옮기려면 기록 탭의 내보내기 / 가져오기";}
function save(){try{localStorage.setItem(PK,JSON.stringify(P));}catch(e){}}
async function load(){let local=null;try{local=JSON.parse(localStorage.getItem(PK));}catch(e){}
  if(local&&local.items)P=local;
  P.items=P.items||{};P.hist=P.hist||[];P.settings=P.settings||{};setBadge();}
function statusOf(id){const s=P.items[id];if(!s||!s.n)return"new";if(s.streak>=2)return"mastered";if(s.streak===0)return"weak";return"learning";}
function record(id,res){ // res: ok | hint | wrong ; returns snapshot for undo
  const prev=P.items[id]?{...P.items[id]}:null;const s=P.items[id]||(P.items[id]={n:0,c:0,streak:0});
  s.n++;s.ts=Date.now();if(res==="ok"){s.c++;s.streak++;}else s.streak=0;s.last=res;
  P.hist.push({ts:s.ts,id,r:res});if(P.hist.length>1500)P.hist.splice(0,P.hist.length-1500);save();return prev;}
function undo(id,prev){if(prev)P.items[id]=prev;else delete P.items[id];P.hist.pop();save();}

/* ============ text helpers ============ */
function plain(it,fill){return it.parts.map(p=>p.t!==undefined?p.t:(fill?it.blanks[p.b][0]:"____")).join("");}
const answerOf=it=>it.blanks.map(b=>b[0]).join(" · ");
function promptOf(it){
  if(it.kind==="idmc")return"Who? — "+plain(it).slice(0,110)+"…";
  if(it.kind==="term")return CAT[it.cat].ask+" — "+maskText(plain(it),it.mask).slice(0,110)+"…";
  return it.title+": "+plain(it);}

/* ============ setup view ============ */
const LECTITLE={13:"Keyboard · Fugue",14:"Classicism",15:"Sonata Form · Minuet · Serenade",16:"Beethoven",17:"Opera · Mozart",
  18:"Romanticism · Lied",19:"Piano Music · Liszt · Chopin",20:"Program vs. Absolute Music",21:"Romantic Opera",
  106:"Strings",107:"Classicism",108:"Wind",109:"Romanticism",110:"Orchestra"};
const lecKey=l=>l<100?"L"+l:"발표";
const F={cats:new Set(),lecs:new Set(),status:"all",must:false};
const $=id=>document.getElementById(id);
const STATUS=[["all","전체"],["new","안 푼 것"],["weak","약점"],["notm","외움 제외"],["mastered","외운 것"]];
const LEN=()=>P.settings.len||9999; // default: all
const inScope=it=>(!F.must||MUSTSET.has(it.id))&&(!F.cats.size||F.cats.has(it.cat))&&(!F.lecs.size||F.lecs.has(it.lec));
const inStatus=(it,v)=>v==="all"||(v==="notm"?statusOf(it.id)!=="mastered":statusOf(it.id)===v);
const matches=()=>ITEMS.filter(it=>inScope(it)&&inStatus(it,F.status));
function tally(list){const t={mastered:0,learning:0,weak:0,new:0,total:list.length,n:0,c:0};
  list.forEach(i=>{t[statusOf(i.id)]++;const s=P.items[i.id];if(s){t.n+=s.n;t.c+=s.c;}});t.done=t.total-t.new;return t;}
const progPct=t=>t.total?Math.floor(t.done/t.total*100):0;
const accText=(c,n)=>n?Math.round(c/n*100)+"%":"–";
function bar(t){const p=k=>(t.total?t[k]/t.total*100:0).toFixed(2)+"%";
  return`<span class="seg"><i class="m" style="width:${p("mastered")}"></i><i class="l" style="width:${p("learning")}"></i><i class="w" style="width:${p("weak")}"></i></span>`;}
function chips(host,group,opts,cur,fn){host.innerHTML="";opts.forEach(([v,l])=>{const b=document.createElement("button");b.type="button";
  b.className=v===cur?"on":"";b.setAttribute("aria-pressed",v===cur);b.dataset.f=group+":"+v;b.innerHTML=l;b.onclick=()=>fn(v);host.appendChild(b);});}
function rows(host,group,head,keys,set,keyOf,nameOf,listOf){
  host.innerHTML=`<div class="lr head"><span class="hn">${head}</span><span class="hp">진행</span><span class="acc">정답률</span></div>`+
    keys.map((k,i)=>{const t=tally(listOf(k)),on=set.has(k);
      return`<button type="button" class="lr${on?" on":""}" aria-pressed="${on}" data-i="${i}" data-f="${group}:${k}"><span class="ck"></span>`+
        (keyOf?`<span class="key">${esc(keyOf(k))}</span><span class="nm">${esc(nameOf(k))}</span>`:`<span class="nm wide">${esc(nameOf(k))}</span>`)+
        `${bar(t)}<span class="num">${t.done}/${t.total}</span><span class="acc">${accText(t.c,t.n)}</span></button>`;}).join("");
  host.querySelectorAll("button").forEach(b=>b.onclick=()=>{const k=keys[+b.dataset.i];if(set.has(k))set.delete(k);else set.add(k);renderSetup();});}
function scopeLabel(){const p=[];
  if(F.must)p.push("필수 "+MUSTSET.size+"제");
  if(F.lecs.size)p.push([...F.lecs].sort((a,b)=>a-b).map(LECNAME).join(", "));
  if(F.cats.size)p.push([...F.cats].map(c=>CAT[c].label).join(", "));
  if(F.status!=="all")p.push(STATUS.find(s=>s[0]===F.status)[1]);
  return p.join(" · ")||"전체";}
function renderStats(){
  const all=tally(ITEMS),today=new Date();today.setHours(0,0,0,0);
  const th=P.hist.filter(h=>h.ts>=today.getTime()),tc=th.filter(h=>h.r==="ok").length;
  $("hStats").innerHTML=`<div class="kpis">
    <div class="kpi"><span>진행률</span><b>${progPct(all)}%</b><em>${all.done} / ${all.total}문제 풀어봄</em></div>
    <div class="kpi"><span>정답률</span><b>${accText(all.c,all.n)}</b><em>${th.length?`오늘 ${accText(tc,th.length)} (${th.length}회)`:"오늘 푼 문제 없음"}</em></div>
    <div class="kpi ok"><span>외운 문제</span><b>${all.mastered}</b><em>2회 연속 정답</em></div>
    <div class="kpi weak"><span>약점</span><b>${all.weak}</b><em>마지막에 틀림·힌트</em></div></div>
    ${bar(all)}<div class="legend"><span><i class="m"></i>외움 ${all.mastered}</span><span><i class="l"></i>익히는 중 ${all.learning}</span><span><i class="w"></i>약점 ${all.weak}</span><span><i></i>안 푼 것 ${all.new}</span></div>`;}
function renderResume(){
  const r=savedSession(),host=$("hResume");if(!r){host.innerHTML="";return;}
  const res=Object.values(r.first),done=res.length,ok=res.filter(x=>x==="ok").length;
  host.innerHTML=`<div class="resume"><div class="info"><b>풀던 문제 · ${esc(r.label)}</b><span>${done} / ${r.total}문제 · 정답률 ${accText(ok,done)}</span>
    <div class="prog"><div style="width:${done/r.total*100}%"></div></div></div>
    <div class="ra"><button class="primary" id="btnResume">▶ 이어 풀기</button><button class="link" id="btnDrop">버리기</button></div></div>`;
  $("btnResume").onclick=resumeSession;
  $("btnDrop").onclick=()=>{if(confirm("풀던 세션을 버릴까요? 문제별 기록은 남습니다.")){P.session=null;S=null;save();renderSetup();}};}
function renderSetup(){
  const focused=document.activeElement&&document.activeElement.dataset?document.activeElement.dataset.f:null;
  renderStats();renderResume();
  const scoped=ITEMS.filter(inScope);
  chips($("fStatus"),"st",STATUS.map(([v,l])=>[v,`${l}<em>${scoped.filter(i=>inStatus(i,v)).length}</em>`]),F.status,v=>{F.status=v;renderSetup();});
  const lecs=[...new Set(ITEMS.map(i=>i.lec))].sort((a,b)=>a-b);
  rows($("fLec"),"lec","강의",lecs,F.lecs,lecKey,l=>LECTITLE[l]||LECNAME(l),l=>ITEMS.filter(i=>i.lec===l));
  rows($("fCat"),"cat","종류",Object.keys(CAT).filter(c=>ITEMS.some(i=>i.cat===c)),F.cats,null,c=>CAT[c].label,c=>ITEMS.filter(i=>i.cat===c));
  $("clrLec").hidden=!F.lecs.size;$("clrCat").hidden=!F.cats.size;
  chips($("fLen"),"len",[[9999,"전부"],[10,"10"],[20,"20"],[50,"50"]],LEN(),v=>{P.settings.len=v;save();renderSetup();});
  $("optSum").textContent=`옵션 — 문제 수 ${LEN()===9999?"전부":LEN()}`;
  const m=matches(),n=Math.min(m.length,LEN());
  $("matchInfo").innerHTML=`<b>${n}문제</b><span>${esc(scopeLabel())}${n<m.length?` · ${m.length}개 중 무작위`:""}</span>`;
  $("btnStart").disabled=!n;$("btnStart").textContent=savedSession()?"새로 시작":"시작";
  if(focused){const el=document.querySelector(`[data-f="${focused}"]`);if(el)el.focus({preventScroll:true});}
}
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};

/* ============ session ============ */
let S=null,cur=null; // S={queue,i,first:{},retried:Set,total,label}
/* the running session is saved with the progress, so it survives reloads */
function persist(){if(!S)return;const skip=cur&&cur.answered&&S.queue[S.i]===cur.it?1:0;
  P.session={q:S.queue.map(x=>x.id),i:S.i+skip,first:S.first,retried:[...S.retried],total:S.total,label:S.label};save();}
function restoreSession(){const s=P.session;if(!s||!Array.isArray(s.q))return null;
  const live=new Map(ITEMS.map(x=>[x.id,x])),queue=[];let i=0;
  s.q.forEach((id,k)=>{const it=live.get(id);if(!it)return;queue.push(it);if(k<s.i)i++;});
  if(i>=queue.length)return null;
  const first={};Object.keys(s.first||{}).forEach(id=>{if(live.has(id))first[id]=s.first[id];});
  return{queue,i,first,retried:new Set(s.retried),total:new Set(queue).size,label:s.label||"전체"};}
function savedSession(){const r=restoreSession();return r&&Object.keys(r.first).length?r:null;}
function startSession(items,label){if(!items.length)return;
  if(savedSession()&&!confirm("풀던 세션이 있습니다. 버리고 새로 시작할까요?"))return;
  S={queue:shuffle(items),i:0,first:{},retried:new Set(),total:items.length,label:label||"전체"};cur=null;
  show("vSession");nextCard();}
function resumeSession(){const r=restoreSession();if(!r)return;S=r;cur=null;show("vSession");nextCard();}
function show(v){["vSetup","vSession","vSummary","vFav","vDash"].forEach(x=>$(x).hidden=x!==v);
  $("tabStudy").classList.toggle("on",v!=="vDash"&&v!=="vFav");$("tabFav").classList.toggle("on",v==="vFav");$("tabDash").classList.toggle("on",v==="vDash");
  updateFavTab();window.scrollTo(0,0);}
function goHome(){show("vSetup");renderSetup();}
function updateStat(){const r=Object.values(S.first),done=r.length,ok=r.filter(x=>x==="ok").length;
  $("sCount").textContent=`${S.label} · ${cur.no} / ${S.total}`+(S.queue.length>S.total?`  (+${S.queue.length-S.total} retry)`:"");
  $("sScore").textContent=`✓ ${ok}   ✗ ${done-ok}   정답률 ${accText(ok,done)}`;$("sBar").style.width=(done/S.total*100)+"%";}
function nextCard(){
  if(S.i>=S.queue.length)return summary();
  const it=S.queue[S.i];cur={it,answered:false,hinted:false,prev:null,res:null,choicesShown:false,no:Math.min(Object.keys(S.first).length+1,S.total)};
  persist();updateStat();
  renderCard();}
function bodyHTML(it){
  let h="";
  if(it.kind==="idmc"){h+=`<div class="def">${esc(plain(it))}</div>`;}
  else if(it.kind==="term"){h+=`<div class="def">${esc(maskText(plain(it),it.mask))}</div>`;}
  else{h+=`<div class="text">`+it.parts.map(p=>p.t!==undefined?esc(p.t):
    `<input type="text" class="blank" data-k="${p.b}" style="width:${Math.max(8,Math.min(28,it.blanks[p.b][0].length+3))}ch" placeholder="${CIRC[p.b]||"_"}" autocomplete="off" autocapitalize="off" spellcheck="false">`).join("")+`</div>`;}
  if(it.extra)h+=`<pre class="extra">${esc(it.extra)}</pre>`;
  return h;}
function renderCard(){
  const it=cur.it,st=statusOf(it.id);
  let h=`<div class="card"><div class="meta"><span>${CAT[it.cat].label.toUpperCase()}</span><span>${esc(LECNAME(it.lec))}</span><span class="pill ${st}">${st}</span><button type="button" class="star${isFav(it.id)?" on":""}" id="btnFav" title="즐겨찾기 (F)">${isFav(it.id)?"★":"☆"}</button></div>
    <div class="title">${esc(it.title)}</div>${it.sub?`<div class="sub">${esc(it.sub)}</div>`:""}${bodyHTML(it)}`;
  const mc=isMC(it);
  if(mc){cur.options=it.shuffle?shuffle(it.opts):it.opts.slice();h+=`<div class="opts" id="opts">`+cur.options.map((n,i)=>`<button class="opt" data-i="${i}">${"ABCD"[i]}. ${esc(n)}</button>`).join("")+`</div>`;}
  else if(it.kind==="idmc"||it.kind==="term")h+=`<input type="text" class="blank wide" data-k="0" placeholder="${it.kind==="idmc"?"Full name (first + last)":"용어"}" autocomplete="off" autocapitalize="off" spellcheck="false"><div class="opts" id="opts" style="margin-top:10px"></div>`;
  if(it.kind==="fill"){ // blanks with choices; order-free blanks that share one pool get a single multi-select row
    const groups=[],singles=[];
    it.blanks.forEach((b,k)=>{if(!b.opts)return;
      if(b.free){const pool=[b[0],...b.opts],key=pool.map(norm).sort().join("|");
        let g=groups.find(x=>x.key===key);if(!g)groups.push(g={key,pool,ks:[]});g.ks.push(k);}
      else singles.push(k);});
    groups.forEach(g=>{if(g.ks.length<2){singles.push(g.ks[0]);g.drop=true;}});
    const chip=o=>`<button class="chip" data-v="${esc(o).replace(/"/g,"&quot;")}">${esc(o)}</button>`;
    singles.sort((a,b)=>a-b).forEach(k=>{const b=it.blanks[k];
      h+=`<div class="row choice" data-k="${k}"><span class="lbl">보기 ${CIRC[k]}</span>`+shuffle([b[0],...b.opts]).map(chip).join("")+`</div>`;});
    groups.filter(g=>!g.drop).forEach(g=>{
      h+=`<div class="row choice multi" data-ks="${g.ks.join(",")}"><span class="lbl">보기 ${g.ks.map(k=>CIRC[k]).join("")} · ${g.ks.length}개 선택</span>`+shuffle(g.pool).map(chip).join("")+`</div>`;});}
  h+=`<div class="ctl" id="ctl"></div><div id="fbHost"></div></div>`;
  $("cardHost").innerHTML=h;
  $("btnFav").onclick=()=>toggleFavBtn(it.id);
  document.querySelectorAll("#cardHost .choice button").forEach(b=>b.onclick=()=>{if(cur.answered)return;
    const row=b.parentElement;
    if(row.classList.contains("multi")){const ks=row.dataset.ks.split(",").map(Number);
      if(b.classList.contains("on"))b.classList.remove("on");
      else{if(row.querySelectorAll("button.on").length>=ks.length)return;b.classList.add("on");}
      const on=[...row.querySelectorAll("button.on")].map(x=>x.dataset.v);
      ks.forEach((k,i)=>{const inp=inputs().find(x=>+x.dataset.k===k);if(inp)inp.value=on[i]||"";});return;}
    inputs().find(i=>i.dataset.k===row.dataset.k).value=b.dataset.v;
    row.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));});
  if(mc)document.querySelectorAll(".opt").forEach(b=>b.onclick=()=>choose(+b.dataset.i));
  setCtl();const f=document.querySelector("#cardHost input");if(f)f.focus();
  document.querySelectorAll("#cardHost input").forEach((inp,i,all)=>inp.addEventListener("keydown",e=>{
    if(e.key==="Enter"&&!cur.answered&&i<all.length-1&&!all[i+1].value){e.preventDefault();e.stopPropagation();all[i+1].focus();}}));
}
function distractors(it){
  const me=it.person;let pool=PERSONS.filter(p=>p!==me);
  const rank=p=>(p.inst===me.inst?0:2)+(p.lec===me.lec?0:1)+Math.random()*0.9;
  return pool.sort((a,b)=>rank(a)-rank(b)).slice(0,3).map(p=>p.names[0]);}
function setCtl(){
  const c=$("ctl");if(!c)return;c.innerHTML="";const mk=(t,fn,cls)=>{const b=document.createElement("button");b.textContent=t;if(cls)b.className=cls;b.onclick=fn;c.appendChild(b);return b;};
  const typed=!(isMC(cur.it));
  if(!cur.answered){
    if(typed)mk("확인 (Enter)",check,"primary");
    if(typed)mk("힌트",hint);
    if(cur.it.kind==="term"&&!cur.choicesShown)mk("보기 보기",showChoices);
    mk("모르겠음",giveUp);
    mk("필요없음",archiveCur,"");
  }else{
    if(cur.res==="wrong"&&typed)mk("내가 맞았음 (오타/동의어)",override);
    mk("다음 → (Enter)",()=>{S.i++;nextCard();},"primary");
    mk("필요없음",archiveCur,"");
  }}
function archiveCur(){const it=cur.it;
  if(cur.answered){undo(it.id,cur.prev);cur.answered=false;}
  delete S.first[it.id];S.retried.delete(it.id);
  for(let i=S.queue.length-1;i>=0;i--)if(S.queue[i]===it){S.queue.splice(i,1);if(i<S.i)S.i--;}
  S.total=Math.max(0,S.total-1);archiveIt(it);
  nextCard();}
function inputs(){return[...document.querySelectorAll("#cardHost input.blank")];}
function hint(){cur.hinted=true;const ins=inputs(),it=cur.it;
  const vals=[];ins.forEach(i=>vals[+i.dataset.k]=i.value);const marks=grade(vals,it.blanks);const target=ins.find(i=>!marks[+i.dataset.k])||ins[0];if(!target)return;
  const a=it.blanks[+target.dataset.k][0];target.placeholder=a[0]+a.slice(1).replace(/[^\s]/g,"_")+"  ("+a.length+")";target.focus();}
function showChoices(){cur.hinted=true;cur.choicesShown=true;const it=cur.it;
  const pool=[...new Set(ITEMS.filter(x=>x.kind==="term"&&x.cat===it.cat&&x.id!==it.id).map(x=>x.blanks[0][0]))];
  const opts=shuffle([it.blanks[0][0],...shuffle(pool).slice(0,3)]);
  const host=$("opts");host.innerHTML=opts.map(o=>`<button class="opt" data-v="${esc(o)}">${esc(o)}</button>`).join("");
  host.querySelectorAll("button").forEach(b=>b.onclick=()=>{const i=inputs()[0];i.value=b.dataset.v;check();});setCtl();}
function choose(i){if(cur.answered)return;const it=cur.it,correct=it.blanks[0][0];const ok=cur.options[i]===correct;
  document.querySelectorAll(".opt").forEach((b,j)=>{b.disabled=true;if(cur.options[j]===correct)b.classList.add("right");else if(j===i)b.classList.add("wrong");});
  finish(ok?"ok":"wrong");}
function grade(values,blanks){ // which inputs are right; blanks marked free may be answered in any order
  const res=values.map((v,k)=>okBlank(v,blanks[k]));const free=blanks.map((b,k)=>b.free?k:-1).filter(k=>k>=0);
  if(free.length<2)return res;const used=new Set();
  const best=(i)=>{if(i===free.length)return{n:0,m:[]};let top=null;
    for(const t of free){if(used.has(t))continue;used.add(t);const rest=best(i+1);used.delete(t);
      const hit=okBlank(values[free[i]],blanks[t]);const c={n:rest.n+(hit?1:0),m:[hit,...rest.m]};if(!top||c.n>top.n)top=c;}
    return top;};
  best(0).m.forEach((hit,i)=>res[free[i]]=hit);return res;}
function check(){if(cur.answered)return;const it=cur.it;let allOk=true;
  const ins=inputs(),vals=[];ins.forEach(inp=>vals[+inp.dataset.k]=inp.value);const marks=grade(vals,it.blanks);
  ins.forEach(inp=>{const g=marks[+inp.dataset.k];inp.classList.toggle("ok",g);inp.classList.toggle("bad",!g);if(!g)allOk=false;inp.readOnly=true;});
  finish(allOk?(cur.hinted?"hint":"ok"):"wrong");}
function giveUp(){if(cur.answered)return;inputs().forEach(i=>{i.classList.add("bad");i.readOnly=true;});
  document.querySelectorAll(".opt").forEach(b=>b.disabled=true);
  if(isMC(cur.it))document.querySelectorAll(".opt").forEach((b,j)=>{if(cur.options[j]===cur.it.blanks[0][0])b.classList.add("right");});
  finish("wrong");}
function finish(res){cur.answered=true;cur.res=res;const it=cur.it;cur.prev=record(it.id,res);
  if(!(it.id in S.first))S.first[it.id]=res;
  if(res==="wrong"&&!S.retried.has(it.id)){S.retried.add(it.id);const from=Math.max(S.i+1,S.total);S.queue.splice(from+Math.floor(Math.random()*(Math.max(0,S.queue.length-from)+1)),0,it);}
  let fb="";
  const ans=it.blanks.map((b,k)=>`${it.blanks.length>1?CIRC[k]+" ":""}<b>${esc(b[0])}</b>`).join("  ");
  if(res==="ok")fb=`<div class="fb ok">✓ 정답! ${it.blanks.length>1?ans:""}</div>`;
  else if(res==="hint")fb=`<div class="fb hint">△ 힌트를 써서 맞춤 — 약점으로 기록됩니다. ${ans}</div>`;
  else fb=`<div class="fb bad">✗ 정답: ${ans}${S.retried.has(it.id)&&S.queue.lastIndexOf(it)>S.i?"<br>이 문제는 세션 끝에 한 번 더 나옵니다.":""}</div>`;
  if(it.kind==="term"||it.kind==="idmc"){}
  let recap="";
  if(it.kind==="idmc"){recap=`<div class="recap"><b>${esc(it.blanks[0][0])}</b> — remember:<ul>`+it.person.recap.map(f=>`<li>${f.parts.map(p=>p.t!==undefined?esc(p.t):"<b>"+esc(f.blanks[p.b][0])+"</b>").join("")}</li>`).join("")+`</ul></div>`;}
  else if(it.kind==="mcq"){recap=it.exp?`<div class="recap">${esc(it.exp)}</div>`:"";}
  else if(it.kind==="term"){recap=`<div class="recap"><b>${esc(it.blanks[0][0])}</b> — ${esc(plain(it))}</div>`;}
  else if(res!=="ok"){recap=`<div class="recap">${it.parts.map(p=>p.t!==undefined?esc(p.t):"<b>"+esc(it.blanks[p.b][0])+"</b>").join("")}</div>`;}
  $("fbHost").innerHTML=fb+recap;setCtl();persist();updateStat();
  const n=$("cardHost").querySelector(".ctl button.primary");if(n)n.focus();}
function override(){if(!cur.answered||cur.res!=="wrong")return;undo(cur.it.id,cur.prev);
  // remove the queued retry
  const it=cur.it;const at=S.queue.lastIndexOf(it);if(at>S.i){S.queue.splice(at,1);S.retried.delete(it.id);}
  cur.prev=record(it.id,cur.hinted?"hint":"ok");S.first[it.id]=cur.hinted?"hint":"ok";cur.res="ok";
  inputs().forEach(i=>{i.classList.add("ok");i.classList.remove("bad");});
  $("fbHost").innerHTML=`<div class="fb ok">✓ 정답으로 수정했습니다.</div>`;setCtl();persist();updateStat();}

function summary(){
  P.session=null;show("vSummary");const res=Object.entries(S.first);const ok=res.filter(([,r])=>r==="ok").length;
  const wrong=res.filter(([,r])=>r!=="ok").map(([id])=>BYID[id]);
  $("vSummary").innerHTML=`<div class="card" style="text-align:center"><h2 style="margin-top:0">Session complete</h2>
    <div style="font-family:var(--mono);font-size:2.2rem;margin:8px 0">${ok} / ${res.length}</div>
    <div class="small">정답률 ${accText(ok,res.length)} · 첫 시도 기준 · 힌트 사용은 오답으로 집계</div></div>
    ${wrong.length?`<h2>다시 볼 것 (${wrong.length})</h2><div class="card">`+wrong.map(it=>`<div class="weak-item">${esc(promptOf(it))}<br><span class="a">→ ${esc(answerOf(it))}</span></div>`).join("")+`</div>`:""}
    <div class="ctl"><button class="primary" id="sumRetry" ${wrong.length?"":"disabled"}>틀린 것만 다시</button><button id="sumHome">메인으로</button><button id="sumDash">기록</button></div>`;
  $("sumRetry").onclick=()=>{startSession(wrong,"틀린 것 다시");};$("sumHome").onclick=goHome;$("sumDash").onclick=renderDash;
  save();}

/* ============ favorites (★) ============ */
const favMap=()=>P.settings.fav||(P.settings.fav={});
const isFav=id=>!!favMap()[id];
function favItems(){return Object.entries(favMap()).sort((a,b)=>a[1]-b[1]).map(([id])=>BYID[id]).filter(it=>it&&ITEMS.includes(it));}
function updateFavTab(){$("tabFav").textContent="★ 즐겨찾기"+(favItems().length?` (${favItems().length})`:"");}
function setFav(id,on){if(on)favMap()[id]=Date.now();else delete favMap()[id];save();updateFavTab();}
function toggleFavBtn(id){setFav(id,!isFav(id));const b=$("btnFav");if(b){b.classList.toggle("on",isFav(id));b.textContent=isFav(id)?"★":"☆";}}
function favPair(it){ // content / answer pair for the favorites page
  const ans=it.blanks.map((b,k)=>`${it.blanks.length>1?CIRC[k]+" ":""}${b[0]}`).join("  ");
  if(it.kind==="term")return{tag:"Term",q:maskText(plain(it),it.mask),a:it.blanks[0][0],note:""};
  if(it.kind==="mcq")return{tag:CAT[it.cat].label,q:plain(it),a:it.blanks[0][0],note:it.exp||""};
  const lead=it.kind==="fill"&&it.sub&&/details/.test(it.sub)?it.title+" — ":"";
  return{tag:CAT[it.cat].label,q:lead+plain(it),a:ans,note:it.extra||""};}
function renderFav(){
  show("vFav");const list=favItems(),hide=!!P.settings.favHide;
  let h=`<div class="h-head"><h2>즐겨찾기 (${list.length})<small>문제 내용 ↔ 정답</small></h2></div>`;
  if(!list.length){h+=`<div class="card"><div class="small">아직 없습니다. 문제 카드 오른쪽 위의 ☆를 눌러 담아 두세요 (키보드: F).</div></div>`;$("vFav").innerHTML=h;return;}
  h+=`<div class="ctl" style="margin:0 0 12px"><button class="primary" id="fvQuiz">즐겨찾기만 풀기</button><button id="fvHide">${hide?"정답 보이기":"정답 가리기"}</button></div><div class="rows">`;
  let lec=null;
  list.slice().sort((a,b)=>a.lec-b.lec||list.indexOf(a)-list.indexOf(b)).forEach(it=>{
    if(it.lec!==lec){lec=it.lec;h+=`<div class="fav-lec">${esc(LECNAME(lec))} · ${esc(LECTITLE[lec]||"")}</div>`;}
    const p=favPair(it);
    h+=`<div class="fav-item"><div class="q"><small>${esc(p.tag)}</small>${esc(p.q)}</div><div class="a${hide?" hid":""}"><span>${esc(p.a)}</span>${p.note?`<small>${esc(p.note)}</small>`:""}</div><button type="button" class="star on" data-unfav="${esc(it.id)}" title="즐겨찾기 해제">★</button></div>`;});
  h+=`</div>`;$("vFav").innerHTML=h;
  $("fvHide").onclick=()=>{P.settings.favHide=!hide;save();renderFav();};
  $("fvQuiz").onclick=()=>startSession(shuffle(list),"즐겨찾기");
  document.querySelectorAll("#vFav .a.hid").forEach(e=>e.onclick=()=>e.classList.remove("hid"));
  document.querySelectorAll("[data-unfav]").forEach(b=>b.onclick=()=>{setFav(b.dataset.unfav,false);renderFav();});}

/* ============ record view ============ */
function renderDash(){
  show("vDash");
  const weak=ITEMS.filter(i=>statusOf(i.id)==="weak").sort((a,b)=>(P.items[b.id].ts)-(P.items[a.id].ts));
  let h=`<div class="h-head"><h2>약점 목록 (${weak.length})</h2><button class="primary" id="dWeak" ${weak.length?"":"disabled"}>약점 복습 시작</button></div>
   <div class="card">`+(weak.length?weak.map(it=>{const s=P.items[it.id];
    return`<div class="weak-item">${esc(promptOf(it))}<br><span class="a">→ ${esc(answerOf(it))}</span> <span class="s">${CAT[it.cat].label} · ${LECNAME(it.lec)} · ${s.c}/${s.n} 정답</span></div>`;}).join(""):`<div class="small">아직 약점이 없습니다.</div>`)+`</div>`;
  const ar=Object.values(ARCH).sort((a,b)=>b.ts-a.ts);
  h+=`<h2>Archive — 필요없음 (${ar.length})</h2><div class="card">`+(ar.length?ar.map(e=>`<div class="weak-item">${esc(e.prompt)}<br><span class="a">→ ${esc(e.answer)}</span> <span class="s">${esc(CAT[e.cat]?CAT[e.cat].label:e.cat)} · ${esc(LECNAME(e.lec))}</span> <button data-restore="${esc(e.id)}">복원</button></div>`).join(""):`<div class="small">비어 있음</div>`)+`</div>`;
  h+=`<h2>데이터</h2><div class="ctl">
   <button id="dExp">내보내기 (JSON)</button><button id="dImp">가져오기</button><button id="dReset">전체 초기화</button></div><div class="small" id="dMsg" style="margin-top:8px"></div>`;
  $("vDash").innerHTML=h;
  document.querySelectorAll("[data-restore]").forEach(b=>b.onclick=()=>{restoreIt(b.dataset.restore);renderDash();});
  $("dWeak").onclick=()=>startSession(shuffle(weak).slice(0,LEN()),"약점");
  $("dExp").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(P,null,1)],{type:"application/json"}));a.download="classic-final-progress.json";a.click();};
  $("dImp").onclick=()=>{const i=document.createElement("input");i.type="file";i.accept=".json";i.onchange=async()=>{try{const j=JSON.parse(await i.files[0].text());if(!j.items)throw 0;P=j;P.hist=P.hist||[];P.settings=P.settings||{};S=null;save();renderDash();}catch(e){$("dMsg").textContent="올바른 파일이 아닙니다.";}};i.click();};
  $("dReset").onclick=()=>{if(confirm("모든 기록을 지울까요?")){P={v:1,items:{},hist:[],settings:P.settings};S=null;save();renderDash();}};
}

/* ============ wiring ============ */
$("tabStudy").onclick=goHome;
$("tabFav").onclick=renderFav;
$("tabDash").onclick=renderDash;
$("btnStart").onclick=()=>startSession(shuffle(matches()).slice(0,LEN()),scopeLabel());
$("clrLec").onclick=()=>{F.lecs.clear();renderSetup();};
$("clrCat").onclick=()=>{F.cats.clear();renderSetup();};
$("btnHome").onclick=goHome;
$("btnQuit").onclick=()=>{if(Object.keys(S.first).length)summary();else{P.session=null;S=null;save();goHome();}};
document.addEventListener("keydown",e=>{
  if($("vSession").hidden||!cur)return;
  if((e.key==="f"||e.key==="F")&&document.activeElement.tagName!=="INPUT"){toggleFavBtn(cur.it.id);return;}
  if(e.key==="Enter"){e.preventDefault();if(cur.answered){S.i++;nextCard();}else if(!(isMC(cur.it)))check();}
  else if(/^[1-4]$/.test(e.key)&&!cur.answered&&cur.options&&document.activeElement.tagName!=="INPUT")choose(+e.key-1);
});
Promise.all([load(),loadArch()]).then(()=>{migrate();renderSetup();});
