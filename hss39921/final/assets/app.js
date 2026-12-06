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
function setBadge(){badge.className="badge";badge.textContent="💾 진행 상황은 이 브라우저에만 저장됩니다 · 기기를 옮기려면 기록 탭의 내보내기 / 가져오기";}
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

/* ============ progress migration (card id renames, see ALIAS in cards.js) ============ */
function resolveId(id){let n=0;while(Object.prototype.hasOwnProperty.call(ALIAS,id)&&n++<50)id=ALIAS[id];return id;}
function migrate(){let changed=false;const mv=id=>{const r=resolveId(id);if(r!==id)changed=true;return r;};
  const items={};Object.keys(P.items||{}).forEach(id=>{const r=mv(id),s=P.items[id],t=items[r];
    if(!t)items[r]=s;else{const newer=(s.ts||0)>(t.ts||0)?s:t;items[r]={...newer,n:(s.n||0)+(t.n||0),c:(s.c||0)+(t.c||0)};}});
  P.items=items;P.hist=(P.hist||[]).map(h=>({...h,id:mv(h.id)}));
  if(P.session&&Array.isArray(P.session.q)){const se=P.session,q=[],first={};let i=0;
    se.q.forEach((id,k)=>{const r=mv(id);q.push(r);if(k<se.i)i++;});
    Object.keys(se.first||{}).forEach(id=>first[mv(id)]=se.first[id]);
    P.session={...se,q,i,first,retried:(se.retried||[]).map(mv)};}
  if(changed)save();}
/* ============ text helpers ============ */
function plain(it,fill){return it.parts.map(p=>p.t!==undefined?p.t:(fill?it.blanks[p.b].alts[0]:"____")).join("");}
const answerOf=it=>it.blanks.map(b=>b.alts[0]).join(" · ");
function promptOf(it){
  if(it.kind==="name")return it.title+" — "+plain(it).slice(0,130)+(plain(it).length>130?"…":"");
  return it.title+": "+plain(it);}

/* ============ setup view ============ */
const LECNAME=l=>"L"+l;
const LECTITLE={11:"Thelonious Monk",12:"Music Terms · Bebop Musicians",13:"Sarah Vaughan",14:"Billie Holiday",
  15:"Contrafact · Blues Form · Scales",16:"Cool Jazz · Jazz Slang",17:"Chet Baker",18:"Hard Bop · Montgomery · Rollins",
  19:"Miles Davis",20:"Coltrane · Avant-Garde · Free Jazz"};
const lecKey=LECNAME;
const F={cats:new Set(),lecs:new Set(),status:"all",must:false};
const MUSTSET=new Set(MUST.map(resolveId)); // the 50 must-do cards (see MUST in cards.js)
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
  {const mt=tally(ITEMS.filter(i=>MUSTSET.has(i.id))),b=document.createElement("button");b.type="button";b.dataset.f="set:must";
    b.className="chip"+(F.must?" on":"");b.setAttribute("aria-pressed",F.must);
    b.innerHTML=`⭐ 필수 ${mt.total}제<em>${mt.done}/${mt.total} 풀어봄 · 외움 ${mt.mastered}</em>`;
    b.onclick=()=>{F.must=!F.must;renderSetup();};$("fSet").innerHTML="";$("fSet").appendChild(b);}
  const scoped=ITEMS.filter(inScope);
  chips($("fStatus"),"st",STATUS.map(([v,l])=>[v,`${l}<em>${scoped.filter(i=>inStatus(i,v)).length}</em>`]),F.status,v=>{F.status=v;renderSetup();});
  const lecs=[...new Set(ITEMS.map(i=>i.lec))].sort((a,b)=>a-b);
  rows($("fLec"),"lec","강의",lecs,F.lecs,lecKey,l=>LECTITLE[l]||LECNAME(l),l=>ITEMS.filter(i=>i.lec===l));
  rows($("fCat"),"cat","종류",Object.keys(CAT).filter(c=>ITEMS.some(i=>i.cat===c)),F.cats,null,c=>CAT[c].label,c=>ITEMS.filter(i=>i.cat===c));
  $("clrLec").hidden=!F.lecs.size;$("clrCat").hidden=!F.cats.size;
  chips($("fLen"),"len",[[9999,"전부"],[10,"10"],[20,"20"],[50,"50"]],LEN(),v=>{P.settings.len=v;save();renderSetup();});
  chips($("fId"),"id",[["mc","객관식"],["type","직접 입력"]],P.settings.idMode,v=>{P.settings.idMode=v;save();renderSetup();});
  $("optSum").textContent=`옵션 — 문제 수 ${LEN()===9999?"전부":LEN()}`+` · 이름 문제 ${P.settings.idMode==="mc"?"객관식":"직접 입력"}`;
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
function show(v){["vSetup","vSession","vSummary","vDash"].forEach(x=>$(x).hidden=x!==v);
  $("tabStudy").classList.toggle("on",v!=="vDash");$("tabDash").classList.toggle("on",v==="vDash");window.scrollTo(0,0);}
function goHome(){show("vSetup");renderSetup();}
function updateStat(){const r=Object.values(S.first),done=r.length,ok=r.filter(x=>x==="ok").length;
  $("sCount").textContent=`${S.label} · ${cur.no} / ${S.total}`+(S.queue.length>S.total?`  (+${S.queue.length-S.total} retry)`:"");
  $("sScore").textContent=`✓ ${ok}   ✗ ${done-ok}   정답률 ${accText(ok,done)}`;$("sBar").style.width=(done/S.total*100)+"%";}
function nextCard(){
  if(S.i>=S.queue.length)return summary();
  const it=S.queue[S.i];cur={it,answered:false,hinted:false,prev:null,res:null,choicesShown:false,no:Math.min(Object.keys(S.first).length+1,S.total)};
  persist();updateStat();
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
  else{ // blanks with choices; order-free blanks that share one pool get a single multi-select row
    const groups=[],singles=[];
    it.blanks.forEach((b,k)=>{if(!b.opts)return;
      if(b.free){const pool=[b.alts[0],...b.opts],key=pool.map(norm).sort().join("|");
        let g=groups.find(x=>x.key===key);if(!g)groups.push(g={key,pool,ks:[]});g.ks.push(k);}
      else singles.push(k);});
    groups.forEach(g=>{if(g.ks.length<2){singles.push(g.ks[0]);g.drop=true;}});
    const chip=o=>`<button class="chip" data-v="${esc(o)}">${esc(o)}</button>`;
    singles.sort((a,b)=>a-b).forEach(k=>{const b=it.blanks[k];
      h+=`<div class="row choice" data-k="${k}"><span class="lbl">보기 ${CIRC[k]}</span>`+shuffle([b.alts[0],...b.opts]).map(chip).join("")+`</div>`;});
    groups.filter(g=>!g.drop).forEach(g=>{
      h+=`<div class="row choice multi" data-ks="${g.ks.join(",")}"><span class="lbl">보기 ${g.ks.map(k=>CIRC[k]).join("")} · ${g.ks.length}개 선택</span>`+shuffle(g.pool).map(chip).join("")+`</div>`;});}
  h+=`<div class="ctl" id="ctl"></div><div id="fbHost"></div></div>`;
  $("cardHost").innerHTML=h;
  if(isMC(it))document.querySelectorAll(".opt").forEach(b=>b.onclick=()=>choose(+b.dataset.i));
  document.querySelectorAll("#cardHost .choice button").forEach(b=>b.onclick=()=>{if(cur.answered)return;
    const row=b.parentElement;
    if(row.classList.contains("multi")){ // pick several from one shared pool; they fill the group's blanks in turn
      const ks=row.dataset.ks.split(",").map(Number);
      if(b.classList.contains("on"))b.classList.remove("on");
      else{if(row.querySelectorAll("button.on").length>=ks.length)return;b.classList.add("on");}
      const on=[...row.querySelectorAll("button.on")].map(x=>x.dataset.v);
      ks.forEach((k,i)=>{const inp=inputs().find(x=>+x.dataset.k===k);if(inp)inp.value=on[i]||"";});return;}
    const inp=inputs().find(i=>i.dataset.k===row.dataset.k);inp.value=b.dataset.v;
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
  $("fbHost").innerHTML=fb+recap;setCtl();persist();updateStat();
  const n=$("cardHost").querySelector(".ctl button.primary");if(n)n.focus();}
function override(){if(!cur.answered||cur.res!=="wrong")return;undo(cur.it.id,cur.prev);
  // remove the queued retry
  const it=cur.it;if(S.queue[S.queue.length-1]===it&&S.queue.length-1>S.i){S.queue.pop();S.retried.delete(it.id);}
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

/* ============ record view ============ */
function renderDash(){
  show("vDash");
  const weak=ITEMS.filter(i=>statusOf(i.id)==="weak").sort((a,b)=>(P.items[b.id].ts)-(P.items[a.id].ts));
  let h=`<div class="h-head"><h2>약점 목록 (${weak.length})</h2><button class="primary" id="dWeak" ${weak.length?"":"disabled"}>약점 복습 시작</button></div>
   <div class="card">`+(weak.length?weak.map(it=>{const s=P.items[it.id];
    return`<div class="weak-item">${esc(promptOf(it))}<br><span class="a">→ ${esc(answerOf(it))}</span> <span class="s">${CAT[it.cat].label} · L${it.lec} · ${s.c}/${s.n} 정답</span></div>`;}).join(""):`<div class="small">아직 약점이 없습니다.</div>`)+`</div>`;
  h+=`<h2>데이터</h2><div class="ctl">
   <button id="dExp">내보내기 (JSON)</button><button id="dImp">가져오기</button><button id="dReset">전체 초기화</button></div><div class="small" id="dMsg" style="margin-top:8px"></div>`;
  $("vDash").innerHTML=h;
  $("dWeak").onclick=()=>startSession(shuffle(weak).slice(0,LEN()),"약점");
  $("dExp").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(P,null,1)],{type:"application/json"}));a.download="jazz-final-progress.json";a.click();};
  $("dImp").onclick=()=>{const i=document.createElement("input");i.type="file";i.accept=".json";i.onchange=async()=>{try{const j=JSON.parse(await i.files[0].text());if(!j.items)throw 0;P=j;P.hist=P.hist||[];P.settings=P.settings||{};migrate();S=null;save();renderDash();}catch(e){$("dMsg").textContent="올바른 파일이 아닙니다.";}};i.click();};
  $("dReset").onclick=()=>{if(confirm("모든 기록을 지울까요?")){P={v:1,items:{},hist:[],settings:P.settings};S=null;save();renderDash();}};
}

/* ============ wiring ============ */
$("tabStudy").onclick=goHome;
$("tabDash").onclick=renderDash;
$("btnStart").onclick=()=>startSession(shuffle(matches()).slice(0,LEN()),scopeLabel());
$("clrLec").onclick=()=>{F.lecs.clear();renderSetup();};
$("clrCat").onclick=()=>{F.cats.clear();renderSetup();};
$("btnHome").onclick=goHome;
$("btnQuit").onclick=()=>{if(Object.keys(S.first).length)summary();else{P.session=null;S=null;save();goHome();}};
document.addEventListener("keydown",e=>{
  if($("vSession").hidden||!cur)return;
  if(e.key==="Enter"){e.preventDefault();if(cur.answered){S.i++;nextCard();}else if(!isMC(cur.it))check();}
  else if(/^[1-4]$/.test(e.key)&&!cur.answered&&cur.options&&document.activeElement.tagName!=="INPUT")choose(+e.key-1);
});
load().then(()=>{migrate();renderSetup();});
