/* ============ item building ============ */
const CAT={student:{label:"Student quiz",ask:""},term:{label:"Term",ask:"Which term is this?"},fact:{label:"Blank",ask:""},choice:{label:"Choice",ask:""}};
const LECNAME=l=>l<100?"L"+l:({106:"S·Strings",107:"S·Classicism",108:"S·Wind",109:"S·Romanticism"})[l];
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
function parse(text){const parts=[],blanks=[];let last=0,m;const re=/\{\{(.+?)\}\}/g;
  while((m=re.exec(text))){if(m.index>last)parts.push({t:text.slice(last,m.index)});const free=m[1][0]==="~";const alts=(free?m[1].slice(1):m[1]).split("|");alts.free=free;blanks.push(alts);parts.push({b:blanks.length-1});last=re.lastIndex;}
  if(last<text.length)parts.push({t:text.slice(last)});return{parts,blanks};}

const ITEMS=[],BYID={};
function add(it){let id=it.id,k=1;while(BYID[id])id=it.id+"#"+(++k);it.id=id;BYID[id]=it;ITEMS.push(it);}
const PERSONS=[];
STUDENT.forEach(q=>{
  if(q.short){const parts=[{t:q.q+"  →  "}];
    add({id:"s|"+q.q.slice(0,70),cat:"student",lec:q.lec,kind:"fill",title:"Student quiz (short answer)",sub:LECNAME(q.lec),parts:[...parts,{b:0}],blanks:[q.short],extra:q.exp||""});}
  else add({id:"s|"+q.q.slice(0,70),cat:"student",lec:q.lec,kind:"mcq",title:"Student quiz",sub:LECNAME(q.lec),parts:[{t:q.q}],blanks:[[q.opts[q.a]]],opts:q.opts,exp:q.exp});
});
THEORY.Q.forEach(q=>{
  if(q.opts){add({id:q.cat+"|"+q.text.slice(0,90),cat:q.cat,lec:q.lec,kind:"mcq",title:"Multiple choice",parts:[{t:q.text}],blanks:[[q.opts[0]]],opts:q.opts,shuffle:true,exp:q.exp});return;}
  const {parts,blanks}=parse(q.text);const c=THEORY.CATS[q.cat];
  if(q.term){
    const alts=q.term.split("|"),base=q.cat+"|"+alts[0];
    const filled=parts.map(p=>p.b!==undefined?{t:blanks[p.b][0]}:p);
    add({id:base+"|def"+q.lec,cat:q.cat,lec:q.lec,kind:"term",title:CAT.term.ask,parts:filled,blanks:[alts],mask:alts,extra:q.extra});
    if(blanks.length)add({id:base+"|det"+q.lec,cat:q.cat,lec:q.lec,kind:"fill",title:alts[0],sub:c.label+" · fill in the details",parts,blanks,extra:q.extra});
  }else add({id:q.cat+"|"+q.text.slice(0,90),cat:q.cat,lec:q.lec,kind:"fill",title:"Fill in the blank",parts,blanks,extra:q.extra});
});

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
function setBadge(){badge.textContent="💾 진행 상황은 이 브라우저에만 저장됩니다 · 기기를 옮기려면 Dashboard의 Export / Import";}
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
const F={cat:"",lec:0,status:"all",len:20};
const $=id=>document.getElementById(id);
function matches(){return ITEMS.filter(it=>(!F.cat||it.cat===F.cat)&&(!F.lec||it.lec===F.lec)&&
  (F.status==="all"||(F.status==="notm"?statusOf(it.id)!=="mastered":statusOf(it.id)===F.status)));}
function chips(host,opts,cur,fn){host.innerHTML="";opts.forEach(([v,l])=>{const b=document.createElement("button");b.className="chip"+(v===cur?" on":"");b.textContent=l;b.onclick=()=>fn(v);host.appendChild(b);});}
function renderSetup(){
  const cnt=(f)=>ITEMS.filter(f).length;
  chips($("fCat"),[["","All ("+ITEMS.length+")"],...Object.keys(CAT).map(c=>[c,CAT[c].label+" ("+cnt(i=>i.cat===c)+")"])],F.cat,v=>{F.cat=v;renderSetup();});
  const lecs=[...new Set(ITEMS.map(i=>i.lec))].sort((a,b)=>a-b);
  chips($("fLec"),[[0,"All"],...lecs.map(l=>[l,LECNAME(l)])],F.lec,v=>{F.lec=v;renderSetup();});
  chips($("fStatus"),[["all","All"],["new","New"],["weak","Weak"],["notm","Not mastered"],["mastered","Mastered"]],F.status,v=>{F.status=v;renderSetup();});
  chips($("fLen"),[[10,"10"],[20,"20"],[50,"50"],[9999,"All"]],F.len,v=>{F.len=v;renderSetup();});
  const m=matches();$("matchInfo").textContent=`조건에 맞는 문제 ${m.length}개 → 이번 세션 ${Math.min(m.length,F.len)}개`;
  $("btnStart").disabled=!m.length;
  const w=ITEMS.filter(i=>statusOf(i.id)==="weak").length,n=ITEMS.filter(i=>statusOf(i.id)==="new").length;
  $("btnWeak").textContent=`약점 복습 (${w})`;$("btnWeak").disabled=!w;
  $("btnNew").textContent=`안 풀어본 문제 (${n})`;$("btnNew").disabled=!n;
}
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};

/* ============ session ============ */
let S=null,cur=null; // S={queue,i,first:{},retried:Set,total}
function startSession(items){if(!items.length)return;S={queue:shuffle(items),i:0,first:{},retried:new Set(),total:items.length};
  show("vSession");nextCard();}
function show(v){["vSetup","vSession","vSummary","vDash"].forEach(x=>$(x).hidden=x!==v);
  $("tabStudy").classList.toggle("on",v!=="vDash");$("tabDash").classList.toggle("on",v==="vDash");}
function nextCard(){
  if(S.i>=S.queue.length)return summary();
  const it=S.queue[S.i];cur={it,answered:false,hinted:false,prev:null,res:null,choicesShown:false};
  const done=Object.keys(S.first).length,ok=Object.values(S.first).filter(r=>r==="ok").length;
  $("sCount").textContent=`${Math.min(done+1,S.total)} / ${S.total}`+(S.queue.length>S.total?`  (+${S.queue.length-S.total} retry)`:"");
  $("sScore").textContent=`✓ ${ok}   ✗ ${done-ok}`;$("sBar").style.width=(done/S.total*100)+"%";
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
  let h=`<div class="card"><div class="meta"><span>${CAT[it.cat].label.toUpperCase()}</span><span>${esc(LECNAME(it.lec))}</span><span class="pill ${st}">${st}</span></div>
    <div class="title">${esc(it.title)}</div>${it.sub?`<div class="sub">${esc(it.sub)}</div>`:""}${bodyHTML(it)}`;
  const mc=isMC(it);
  if(mc){cur.options=it.shuffle?shuffle(it.opts):it.opts.slice();h+=`<div class="opts" id="opts">`+cur.options.map((n,i)=>`<button class="opt" data-i="${i}">${"ABCD"[i]}. ${esc(n)}</button>`).join("")+`</div>`;}
  else if(it.kind==="idmc"||it.kind==="term")h+=`<input type="text" class="blank wide" data-k="0" placeholder="${it.kind==="idmc"?"Full name (first + last)":"용어"}" autocomplete="off" autocapitalize="off" spellcheck="false"><div class="opts" id="opts" style="margin-top:10px"></div>`;
  h+=`<div class="ctl" id="ctl"></div><div id="fbHost"></div></div>`;
  $("cardHost").innerHTML=h;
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
  if(res==="wrong"&&!S.retried.has(it.id)){S.retried.add(it.id);S.queue.push(it);}
  let fb="";
  const ans=it.blanks.map((b,k)=>`${it.blanks.length>1?CIRC[k]+" ":""}<b>${esc(b[0])}</b>`).join("  ");
  if(res==="ok")fb=`<div class="fb ok">✓ 정답! ${it.blanks.length>1?ans:""}</div>`;
  else if(res==="hint")fb=`<div class="fb hint">△ 힌트를 써서 맞춤 — 약점으로 기록됩니다. ${ans}</div>`;
  else fb=`<div class="fb bad">✗ 정답: ${ans}${S.retried.has(it.id)&&S.queue[S.queue.length-1]===it?"<br>이 문제는 세션 끝에 한 번 더 나옵니다.":""}</div>`;
  if(it.kind==="term"||it.kind==="idmc"){}
  let recap="";
  if(it.kind==="idmc"){recap=`<div class="recap"><b>${esc(it.blanks[0][0])}</b> — remember:<ul>`+it.person.recap.map(f=>`<li>${f.parts.map(p=>p.t!==undefined?esc(p.t):"<b>"+esc(f.blanks[p.b][0])+"</b>").join("")}</li>`).join("")+`</ul></div>`;}
  else if(it.kind==="mcq"){recap=it.exp?`<div class="recap">${esc(it.exp)}</div>`:"";}
  else if(it.kind==="term"){recap=`<div class="recap"><b>${esc(it.blanks[0][0])}</b> — ${esc(plain(it))}</div>`;}
  else if(res!=="ok"){recap=`<div class="recap">${it.parts.map(p=>p.t!==undefined?esc(p.t):"<b>"+esc(it.blanks[p.b][0])+"</b>").join("")}</div>`;}
  $("fbHost").innerHTML=fb+recap;setCtl();
  const n=$("cardHost").querySelector(".ctl button.primary");if(n)n.focus();}
function override(){if(!cur.answered||cur.res!=="wrong")return;undo(cur.it.id,cur.prev);
  // remove the queued retry
  const it=cur.it;if(S.queue[S.queue.length-1]===it&&S.queue.length-1>S.i){S.queue.pop();S.retried.delete(it.id);}
  cur.prev=record(it.id,cur.hinted?"hint":"ok");S.first[it.id]=cur.hinted?"hint":"ok";cur.res="ok";
  inputs().forEach(i=>{i.classList.add("ok");i.classList.remove("bad");});
  $("fbHost").innerHTML=`<div class="fb ok">✓ 정답으로 수정했습니다.</div>`;setCtl();}

function summary(){
  show("vSummary");const res=Object.entries(S.first);const ok=res.filter(([,r])=>r==="ok").length;
  const wrong=res.filter(([,r])=>r!=="ok").map(([id])=>BYID[id]);
  $("vSummary").innerHTML=`<div class="card" style="text-align:center"><h2 style="margin-top:0">Session complete</h2>
    <div style="font-family:var(--mono);font-size:2.2rem;margin:8px 0">${ok} / ${res.length}</div>
    <div class="small">첫 시도 기준 · 힌트 사용은 오답으로 집계</div></div>
    ${wrong.length?`<h2>다시 볼 것 (${wrong.length})</h2><div class="card">`+wrong.map(it=>`<div class="weak-item">${esc(promptOf(it))}<br><span class="a">→ ${esc(answerOf(it))}</span></div>`).join("")+`</div>`:""}
    <div class="ctl"><button class="primary" id="sumRetry" ${wrong.length?"":"disabled"}>틀린 것만 다시</button><button id="sumHome">처음으로</button><button id="sumDash">Dashboard</button></div>`;
  $("sumRetry").onclick=()=>{startSession(wrong);};$("sumHome").onclick=()=>{show("vSetup");renderSetup();};$("sumDash").onclick=renderDash;
  save();}

/* ============ dashboard ============ */
function tally(list){const t={mastered:0,learning:0,weak:0,new:0,total:list.length};list.forEach(i=>t[statusOf(i.id)]++);return t;}
function bar(t){const p=k=>(t[k]/t.total*100).toFixed(1)+"%";return`<div class="seg"><i class="m" style="width:${p("mastered")}"></i><i class="l" style="width:${p("learning")}"></i><i class="w" style="width:${p("weak")}"></i></div>`;}
function renderDash(){
  show("vDash");const all=tally(ITEMS);
  const today=new Date();today.setHours(0,0,0,0);const th=P.hist.filter(h=>h.ts>=today.getTime());
  let h=`<div class="card"><div class="stat"><span>전체 ${all.total}문제</span><span>mastered ${all.mastered} · learning ${all.learning} · weak ${all.weak} · new ${all.new}</span></div><div style="margin-top:8px">${bar(all)}</div>
   <div class="small" style="margin-top:8px">오늘: ${th.length}회 풀이, 정답률 ${th.length?Math.round(th.filter(x=>x.r==="ok").length/th.length*100):0}%  ·  mastered = 연속 2회 정답 (힌트·오답이면 초기화)</div></div>`;
  h+=`<h2>Category (클릭 → 해당 범위 학습)</h2><div class="card">`+Object.keys(CAT).map(c=>{const t=tally(ITEMS.filter(i=>i.cat===c));
    return`<div class="brow click" data-cat="${c}"><span>${CAT[c].label}</span>${bar(t)}<span>${t.mastered}/${t.total}${t.weak?` · ✗${t.weak}`:""}</span></div>`;}).join("")+`</div>`;
  const lecs=[...new Set(ITEMS.map(i=>i.lec))].sort((a,b)=>a-b);
  h+=`<h2>Lecture</h2><div class="card">`+lecs.map(l=>{const t=tally(ITEMS.filter(i=>i.lec===l));
    return`<div class="brow click" data-lec="${l}"><span>${LECNAME(l)}</span>${bar(t)}<span>${t.mastered}/${t.total}${t.weak?` · ✗${t.weak}`:""}</span></div>`;}).join("")+`</div>`;
  const weak=ITEMS.filter(i=>statusOf(i.id)==="weak").sort((a,b)=>(P.items[b.id].ts)-(P.items[a.id].ts));
  h+=`<h2>약점 목록 (${weak.length})</h2><div class="card">`+(weak.length?weak.map(it=>{const s=P.items[it.id];
    return`<div class="weak-item">${esc(promptOf(it))}<br><span class="a">→ ${esc(answerOf(it))}</span> <span class="s">${CAT[it.cat].label} · ${LECNAME(it.lec)} · ${s.c}/${s.n} 정답</span></div>`;}).join(""):`<div class="small">아직 약점이 없습니다. 문제를 풀어보세요!</div>`)+`</div>`;
  h+=`<div class="ctl"><button class="primary" id="dWeak" ${weak.length?"":"disabled"}>약점 복습 시작</button>
   <button id="dExp">Export JSON</button><button id="dImp">Import JSON</button><button id="dReset">Reset all</button></div><div class="small" id="dMsg" style="margin-top:8px"></div>`;
  const ar=Object.values(ARCH).sort((a,b)=>b.ts-a.ts);
  h+=`<h2>Archive — 필요없음 (${ar.length})</h2><div class="card">`+(ar.length?ar.map(e=>`<div class="weak-item">${esc(e.prompt)}<br><span class="a">→ ${esc(e.answer)}</span> <span class="s">${esc(CAT[e.cat]?CAT[e.cat].label:e.cat)} · ${esc(LECNAME(e.lec))}</span> <button class="chip" data-restore="${esc(e.id)}">복원</button></div>`).join(""):`<div class="small">비어 있음</div>`)+`</div>`;
  $("vDash").innerHTML=h;
  document.querySelectorAll("[data-restore]").forEach(b=>b.onclick=()=>{restoreIt(b.dataset.restore);renderDash();});
  document.querySelectorAll("[data-cat]").forEach(e=>e.onclick=()=>{F.cat=e.dataset.cat;F.lec=0;F.status="all";show("vSetup");renderSetup();});
  document.querySelectorAll("[data-lec]").forEach(e=>e.onclick=()=>{F.lec=+e.dataset.lec;F.cat="";F.status="all";show("vSetup");renderSetup();});
  $("dWeak").onclick=()=>startSession(weak.slice(0,F.len));
  $("dExp").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(P,null,1)],{type:"application/json"}));a.download="classic-final-progress.json";a.click();};
  $("dImp").onclick=()=>{const i=document.createElement("input");i.type="file";i.accept=".json";i.onchange=async()=>{try{const j=JSON.parse(await i.files[0].text());if(!j.items)throw 0;P=j;save();renderDash();}catch(e){$("dMsg").textContent="올바른 파일이 아닙니다.";}};i.click();};
  $("dReset").onclick=()=>{if(confirm("모든 기록을 지울까요?")){P={v:1,items:{},hist:[],settings:P.settings};save();renderDash();}};
}

/* ============ wiring ============ */
$("tabStudy").onclick=()=>{if(S&&cur&&S.i<S.queue.length)show("vSession");else{show("vSetup");renderSetup();}};
$("tabDash").onclick=renderDash;
$("btnStart").onclick=()=>startSession(matches().slice(0,0).concat(shuffle(matches()).slice(0,F.len)));
$("btnWeak").onclick=()=>startSession(shuffle(ITEMS.filter(i=>statusOf(i.id)==="weak")).slice(0,F.len));
$("btnNew").onclick=()=>startSession(shuffle(ITEMS.filter(i=>statusOf(i.id)==="new")).slice(0,F.len));
$("btnQuit").onclick=()=>{if(Object.keys(S.first).length)summary();else{show("vSetup");renderSetup();}};
document.addEventListener("keydown",e=>{
  if($("vSession").hidden||!cur)return;
  if(e.key==="Enter"){e.preventDefault();if(cur.answered){S.i++;nextCard();}else if(!(isMC(cur.it)))check();}
  else if(/^[1-4]$/.test(e.key)&&!cur.answered&&cur.options&&document.activeElement.tagName!=="INPUT")choose(+e.key-1);
});
Promise.all([load(),loadArch()]).then(renderSetup);
