/* ============ item building ============ */
const CAT={people:{label:"인물",ask:"Who is this?"},lineup:{label:"편성",ask:"Which band or session is this?"},genre:{label:"장르",ask:"Which genre is this?"},
  tech:{label:"기법",ask:"Which technique is this?"},term:{label:"용어",ask:"Which term is this?"},theory:{label:"음계·코드",ask:"Which scale, interval or form is this?"},
  work:{label:"곡·앨범",ask:"What is this?"}};
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
// {{answer|alias}}  ·  {{~answer}} = order-free with the other ~ blanks of the card  ·  {{answer::wrong1;wrong2;wrong3}} = show choices
function parseBlank(raw){let free=false;if(raw[0]==="~"){free=true;raw=raw.slice(1);}const[ans,opt]=raw.split("::");
  return{alts:ans.split("|"),free,opts:opt?opt.split(";"):null};}
function parse(text){const parts=[],blanks=[];let last=0,m;const re=/\{\{(.+?)\}\}/g;
  while((m=re.exec(text))){if(m.index>last)parts.push({t:text.slice(last,m.index)});blanks.push(parseBlank(m[1]));parts.push({b:blanks.length-1});last=re.lastIndex;}
  if(last<text.length)parts.push({t:text.slice(last)});return{parts,blanks};}
const ITEMS=[],BYID={};
function add(it){let id=it.id,k=1;while(BYID[id])id=it.id+"#"+(++k);it.id=id;BYID[id]=it;ITEMS.push(it);}
CARDS.forEach(c=>{
  if(c.type==="name"){const alts=c.answer.split("|");
    add({id:c.cat+"|name|"+alts[0]+"|"+c.lines[0].slice(0,50),cat:c.cat,lec:c.lec,kind:"name",title:CAT[c.cat].ask,
      parts:[{t:c.lines.length>1?c.lines.map(l=>"• "+l).join("\n"):c.lines[0]}],blanks:[{alts}],extra:c.extra});
  }else{const{parts,blanks}=parse(c.text);
    add({id:c.cat+"|"+c.title+"|"+c.text.slice(0,80),cat:c.cat,lec:c.lec,kind:"fill",title:c.title,sub:CAT[c.cat].label,parts,blanks,extra:c.extra});}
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
const CIRC="①②③④⑤⑥⑦⑧⑨⑩";
const permute=a=>a.length<2?[a]:a.flatMap((x,i)=>permute([...a.slice(0,i),...a.slice(i+1)]).map(r=>[x,...r]));
function grade(it,values){ // one boolean per blank; "~" blanks may be filled in any order
  const res=it.blanks.map((b,k)=>b.free?false:okBlank(values[k],b.alts));
  const free=it.blanks.map((b,k)=>b.free?k:-1).filter(k=>k>=0);let best=null,n=-1;
  permute(free).forEach(p=>{const r=free.map((k,i)=>okBlank(values[k],it.blanks[p[i]].alts));const c=r.filter(Boolean).length;if(c>n){n=c;best=r;}});
  free.forEach((k,i)=>res[k]=best[i]);return res;}

/* ============ progress + persistence ============ */
const PK="hss39921/final:progress";
let P={v:1,items:{},hist:[],settings:{idMode:"type"}};
const badge=document.getElementById("badge");
function setBadge(){badge.className="badge";badge.textContent="💾 진행 상황은 이 브라우저에만 저장됩니다 · 기기를 옮기려면 Dashboard의 Export / Import";}
function save(){try{localStorage.setItem(PK,JSON.stringify(P));}catch(e){}}
async function load(){let local=null;try{local=JSON.parse(localStorage.getItem(PK));}catch(e){}
  if(local&&local.items)P=local;
  P.items=P.items||{};P.hist=P.hist||[];P.settings=Object.assign({idMode:"type"},P.settings||{});setBadge();}
function statusOf(id){const s=P.items[id];if(!s||!s.n)return"new";if(s.streak>=2)return"mastered";if(s.streak===0)return"weak";return"learning";}
function record(id,res){ // res: ok | hint | wrong ; returns snapshot for undo
  const prev=P.items[id]?{...P.items[id]}:null;const s=P.items[id]||(P.items[id]={n:0,c:0,streak:0});
  s.n++;s.ts=Date.now();if(res==="ok"){s.c++;s.streak++;}else s.streak=0;s.last=res;
  P.hist.push({ts:s.ts,id,r:res});if(P.hist.length>1500)P.hist.splice(0,P.hist.length-1500);save();return prev;}
function undo(id,prev){if(prev)P.items[id]=prev;else delete P.items[id];P.hist.pop();save();}

/* ============ text helpers ============ */
function plain(it,fill){return it.parts.map(p=>p.t!==undefined?p.t:(fill?it.blanks[p.b].alts[0]:"____")).join("");}
const answerOf=it=>it.blanks.map(b=>b.alts[0]).join(" · ");
function promptOf(it){
  if(it.kind==="name")return it.title+" — "+plain(it).slice(0,130)+(plain(it).length>130?"…":"");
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
  chips($("fLec"),[[0,"All"],...lecs.map(l=>[l,"L"+l])],F.lec,v=>{F.lec=v;renderSetup();});
  chips($("fStatus"),[["all","All"],["new","New"],["weak","Weak"],["notm","Not mastered"],["mastered","Mastered"]],F.status,v=>{F.status=v;renderSetup();});
  chips($("fLen"),[[10,"10"],[20,"20"],[50,"50"],[9999,"All"]],F.len,v=>{F.len=v;renderSetup();});
  chips($("fId"),[["mc","객관식"],["type","직접 입력"]],P.settings.idMode,v=>{P.settings.idMode=v;save();renderSetup();});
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
const isMC=it=>it.kind==="name"&&P.settings.idMode==="mc";
function bodyHTML(it){
  let h="";
  if(it.kind==="name")h+=`<div class="def">${esc(plain(it))}</div>`;
  else h+=`<div class="text">`+it.parts.map(p=>p.t!==undefined?esc(p.t):
    `<input type="text" class="blank" data-k="${p.b}" style="width:${Math.max(8,Math.min(28,it.blanks[p.b].alts[0].length+3))}ch" placeholder="${CIRC[p.b]}" autocomplete="off" autocapitalize="off" spellcheck="false">`).join("")+`</div>`;
  if(it.extra)h+=`<pre class="extra">${esc(it.extra)}</pre>`;
  return h;}
function renderCard(){
  const it=cur.it,st=statusOf(it.id);
  let h=`<div class="card"><div class="meta"><span>${CAT[it.cat].label}</span><span>LECTURE ${it.lec}</span><span class="pill ${st}">${st}</span></div>
    <div class="title">${esc(it.title)}</div>${bodyHTML(it)}`;
  if(isMC(it)){cur.options=shuffle([it.blanks[0].alts[0],...distractors(it)]);
    h+=`<div class="opts" id="opts">`+cur.options.map((n,i)=>`<button class="opt" data-i="${i}">${i+1}. ${esc(n)}</button>`).join("")+`</div>`;}
  else if(it.kind==="name")h+=`<input type="text" class="blank wide" data-k="0" placeholder="이름 / 용어" autocomplete="off" autocapitalize="off" spellcheck="false"><div class="opts" id="opts" style="margin-top:10px"></div>`;
  else it.blanks.forEach((b,k)=>{if(!b.opts)return;
    h+=`<div class="row choice" data-k="${k}"><span class="lbl">보기 ${CIRC[k]}</span>`+shuffle([b.alts[0],...b.opts]).map(o=>`<button class="chip" data-v="${esc(o)}">${esc(o)}</button>`).join("")+`</div>`;});
  h+=`<div class="ctl" id="ctl"></div><div id="fbHost"></div></div>`;
  $("cardHost").innerHTML=h;
  if(isMC(it))document.querySelectorAll(".opt").forEach(b=>b.onclick=()=>choose(+b.dataset.i));
  document.querySelectorAll("#cardHost .choice button").forEach(b=>b.onclick=()=>{if(cur.answered)return;
    const row=b.parentElement,inp=inputs().find(i=>i.dataset.k===row.dataset.k);inp.value=b.dataset.v;
    row.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));});
  setCtl();const f=document.querySelector("#cardHost input");if(f)f.focus();
  document.querySelectorAll("#cardHost input").forEach((inp,i,all)=>inp.addEventListener("keydown",e=>{
    if(e.key==="Enter"&&!cur.answered&&i<all.length-1&&!all[i+1].value){e.preventDefault();e.stopPropagation();all[i+1].focus();}}));
}
function otherNames(it){ // wrong choices for a name card: same category first, never an alias of the answer
  const mine=it.blanks[0].alts.map(norm);
  const pool=f=>[...new Set(ITEMS.filter(x=>x.kind==="name"&&f(x)&&!x.blanks[0].alts.some(a=>mine.includes(norm(a)))).map(x=>x.blanks[0].alts[0]))];
  const same=shuffle(pool(x=>x.cat===it.cat));
  return same.length>=3?same:[...same,...shuffle(pool(x=>x.cat!==it.cat)).filter(n=>!same.includes(n))];}
const distractors=it=>otherNames(it).slice(0,3);
function setCtl(){
  const c=$("ctl");if(!c)return;c.innerHTML="";const mk=(t,fn,cls)=>{const b=document.createElement("button");b.textContent=t;if(cls)b.className=cls;b.onclick=fn;c.appendChild(b);return b;};
  const typed=!isMC(cur.it);
  if(!cur.answered){
    if(typed)mk("확인 (Enter)",check,"primary");
    if(typed)mk("힌트",hint);
    if(cur.it.kind==="name"&&typed&&!cur.choicesShown)mk("보기 보기",showChoices);
    mk("모르겠음",giveUp);
  }else{
    if(cur.res==="wrong"&&typed)mk("내가 맞았음 (오타/동의어)",override);
    mk("다음 → (Enter)",()=>{S.i++;nextCard();},"primary");
  }}
function inputs(){return[...document.querySelectorAll("#cardHost input.blank")];}
function hint(){cur.hinted=true;const ins=inputs(),it=cur.it;const ok=grade(it,ins.map(i=>i.value));
  const k=Math.max(0,ok.indexOf(false)),target=ins[k];if(!target)return;
  const a=it.blanks[k].alts[0];target.value="";target.placeholder=a[0]+a.slice(1).replace(/[^\s]/g,"_")+"  ("+a.length+")";target.focus();}
function showChoices(){cur.hinted=true;cur.choicesShown=true;const it=cur.it;
  const opts=shuffle([it.blanks[0].alts[0],...distractors(it)]);
  const host=$("opts");host.innerHTML=opts.map(o=>`<button class="opt" data-v="${esc(o)}">${esc(o)}</button>`).join("");
  host.querySelectorAll("button").forEach(b=>b.onclick=()=>{const i=inputs()[0];i.value=b.dataset.v;check();});setCtl();}
function choose(i){if(cur.answered)return;const it=cur.it,correct=it.blanks[0].alts[0];const ok=cur.options[i]===correct;
  document.querySelectorAll(".opt").forEach((b,j)=>{b.disabled=true;if(cur.options[j]===correct)b.classList.add("right");else if(j===i)b.classList.add("wrong");});
  finish(ok?"ok":"wrong");}
function check(){if(cur.answered)return;const it=cur.it,ins=inputs(),ok=grade(it,ins.map(i=>i.value));
  ins.forEach((inp,k)=>{inp.classList.toggle("ok",ok[k]);inp.classList.toggle("bad",!ok[k]);inp.readOnly=true;});
  finish(ok.every(Boolean)?(cur.hinted?"hint":"ok"):"wrong");}
function giveUp(){if(cur.answered)return;inputs().forEach(i=>{i.classList.add("bad");i.readOnly=true;});
  document.querySelectorAll(".opt").forEach(b=>b.disabled=true);
  if(isMC(cur.it))document.querySelectorAll(".opt").forEach((b,j)=>{if(cur.options[j]===cur.it.blanks[0].alts[0])b.classList.add("right");});
  finish("wrong");}
function finish(res){cur.answered=true;cur.res=res;const it=cur.it;cur.prev=record(it.id,res);
  if(!(it.id in S.first))S.first[it.id]=res;
  if(res==="wrong"&&!S.retried.has(it.id)){S.retried.add(it.id);S.queue.push(it);}
  let fb="";
  const free=it.blanks.filter(b=>b.free).length>1?" (순서 무관)":"";
  const ans=it.blanks.map((b,k)=>`${it.blanks.length>1?CIRC[k]+" ":""}<b>${esc(b.alts[0])}</b>`).join("  ")+free;
  if(res==="ok")fb=`<div class="fb ok">✓ 정답! ${it.blanks.length>1?ans:""}</div>`;
  else if(res==="hint")fb=`<div class="fb hint">△ 힌트를 써서 맞춤 — 약점으로 기록됩니다. ${ans}</div>`;
  else fb=`<div class="fb bad">✗ 정답: ${ans}${S.retried.has(it.id)&&S.queue[S.queue.length-1]===it?"<br>이 문제는 세션 끝에 한 번 더 나옵니다.":""}</div>`;
  let recap="";
  if(it.kind==="name")recap=`<div class="recap"><b>${esc(it.blanks[0].alts[0])}</b></div>`;
  else if(res!=="ok")recap=`<div class="recap" style="white-space:pre-line">${it.parts.map(p=>p.t!==undefined?esc(p.t):"<b>"+esc(it.blanks[p.b].alts[0])+"</b>").join("")}</div>`;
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
    return`<div class="brow click" data-lec="${l}"><span>Lecture ${l}</span>${bar(t)}<span>${t.mastered}/${t.total}${t.weak?` · ✗${t.weak}`:""}</span></div>`;}).join("")+`</div>`;
  const weak=ITEMS.filter(i=>statusOf(i.id)==="weak").sort((a,b)=>(P.items[b.id].ts)-(P.items[a.id].ts));
  h+=`<h2>약점 목록 (${weak.length})</h2><div class="card">`+(weak.length?weak.map(it=>{const s=P.items[it.id];
    return`<div class="weak-item">${esc(promptOf(it))}<br><span class="a">→ ${esc(answerOf(it))}</span> <span class="s">${CAT[it.cat].label} · L${it.lec} · ${s.c}/${s.n} 정답</span></div>`;}).join(""):`<div class="small">아직 약점이 없습니다. 문제를 풀어보세요!</div>`)+`</div>`;
  h+=`<div class="ctl"><button class="primary" id="dWeak" ${weak.length?"":"disabled"}>약점 복습 시작</button>
   <button id="dExp">Export JSON</button><button id="dImp">Import JSON</button><button id="dReset">Reset all</button></div><div class="small" id="dMsg" style="margin-top:8px"></div>`;
  $("vDash").innerHTML=h;
  document.querySelectorAll("[data-cat]").forEach(e=>e.onclick=()=>{F.cat=e.dataset.cat;F.lec=0;F.status="all";show("vSetup");renderSetup();});
  document.querySelectorAll("[data-lec]").forEach(e=>e.onclick=()=>{F.lec=+e.dataset.lec;F.cat="";F.status="all";show("vSetup");renderSetup();});
  $("dWeak").onclick=()=>startSession(weak.slice(0,F.len));
  $("dExp").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(P,null,1)],{type:"application/json"}));a.download="jazz-final-progress.json";a.click();};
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
  if(e.key==="Enter"){e.preventDefault();if(cur.answered){S.i++;nextCard();}else if(!isMC(cur.it))check();}
  else if(/^[1-4]$/.test(e.key)&&!cur.answered&&cur.options&&document.activeElement.tagName!=="INPUT")choose(+e.key-1);
});
load().then(renderSetup);
