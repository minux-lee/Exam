const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};

/* ============ data ============ */
let SONGS=[],BYID={};
const LECTITLE={13:"Bach · Fugue",14:"Classicism",15:"Serenade",16:"Beethoven",17:"Mozart Opera",18:"Lied",19:"Piano Music",20:"Program · Absolute"};
const LECNAME=l=>l?"L"+l:"–";

/* ============ answer checking: the underlined part of the KLMS list; case, accents and punctuation ignored ============ */
const ORD={first:"1st",second:"2nd",third:"3rd",fourth:"4th"};
function norm(s){return String(s).toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"")
  .replace(/\b(first|second|third|fourth)\b/g,m=>ORD[m])
  .replace(/\b([1-4])(st|nd|rd|th)\s*(movement|mov|mvt)\b\.?/g," mov$1 ")
  .replace(/\b(movement|mov|mvt)\.?\s*([1-4])\b/g," mov$2 ")
  .replace(/\b(no|number|the|of|in|for|piano|lied|opera|from|op)\b/g," ")
  .replace(/[^a-z0-9]/g,"");}
const artistOk=(inp,canon)=>{const v=norm(inp),c=norm(canon);return!!v&&(v===c||v.endsWith(c)&&v.length<c.length+30);};
const titleOk=(inp,s)=>s.titleOk.some(t=>norm(t)===norm(inp));

/* ============ progress + persistence ============ */
const PK="hss20186/final-listening:progress";
let P={v:1,items:{},hist:[],settings:{}};
const badge=$("badge");
function setBadge(){badge.textContent="💾 진행 상황은 이 브라우저에만 저장됩니다 · 기기를 옮기려면 기록 탭의 내보내기 / 가져오기";}
function save(){try{localStorage.setItem(PK,JSON.stringify(P));}catch(e){}}
async function load(){let local=null;try{local=JSON.parse(localStorage.getItem(PK));}catch(e){}
  if(local&&local.items)P=local;
  P.items=P.items||{};P.hist=P.hist||[];P.settings=P.settings||{};setBadge();}
function statusOf(id){const s=P.items[id];if(!s||!s.n)return"new";if(s.streak>=2)return"mastered";if(s.streak===0)return"weak";return"learning";}
function record(id,res){const s=P.items[id]||(P.items[id]={n:0,c:0,streak:0});
  s.n++;s.ts=Date.now();if(res==="ok"){s.c++;s.streak++;}else s.streak=0;s.last=res;
  P.hist.push({ts:s.ts,id,r:res});if(P.hist.length>1500)P.hist.splice(0,P.hist.length-1500);save();}

/* ============ setup view ============ */
const F={lecs:new Set(),arts:new Set(),status:"all"};
const STATUS=[["all","전체"],["new","안 푼 것"],["weak","약점"],["notm","외움 제외"],["mastered","외운 것"],["fav","⭐ 즐겨찾기"]];
const LEN=()=>P.settings.len||9999;
const CLIP=()=>P.settings.clip||0;
const inScope=s=>(!F.lecs.size||F.lecs.has(s.lecture))&&(!F.arts.size||F.arts.has(s.artist));
const isFav=id=>!!(P.favs&&P.favs[id]);
function toggleFav(id){P.favs=P.favs||{};if(P.favs[id])delete P.favs[id];else P.favs[id]=1;save();}
const inStatus=(s,v)=>v==="all"||(v==="fav"?isFav(s.id):v==="notm"?statusOf(s.id)!=="mastered":statusOf(s.id)===v);
const matches=()=>SONGS.filter(s=>inScope(s)&&inStatus(s,F.status));
function tally(list){const t={mastered:0,learning:0,weak:0,new:0,total:list.length,n:0,c:0};
  list.forEach(s=>{t[statusOf(s.id)]++;const p=P.items[s.id];if(p){t.n+=p.n;t.c+=p.c;}});t.done=t.total-t.new;return t;}
const progPct=t=>t.total?Math.floor(t.done/t.total*100):0;
const accText=(c,n)=>n?Math.round(c/n*100)+"%":"–";
function bar(t){const p=k=>(t.total?t[k]/t.total*100:0).toFixed(2)+"%";
  return`<span class="seg"><i class="m" style="width:${p("mastered")}"></i><i class="l" style="width:${p("learning")}"></i><i class="w" style="width:${p("weak")}"></i></span>`;}
function chips(host,group,opts,cur,fn){host.innerHTML="";opts.forEach(([v,l])=>{const b=document.createElement("button");b.type="button";b.className="chip"+(v===cur?" on":"");
  b.setAttribute("aria-pressed",v===cur);b.dataset.f=group+":"+v;b.innerHTML=l;b.onclick=()=>fn(v);host.appendChild(b);});}
function rows(host,group,head,keys,set,keyOf,nameOf,listOf){
  host.innerHTML=`<div class="lr head"><span class="hn">${head}</span><span class="hp">진행</span><span class="acc">정답률</span></div>`+
    keys.map((k,i)=>{const t=tally(listOf(k)),on=set.has(k);
      return`<button type="button" class="lr${on?" on":""}" aria-pressed="${on}" data-i="${i}" data-f="${group}:${esc(k)}"><span class="ck"></span>`+
        (keyOf?`<span class="key">${esc(keyOf(k))}</span><span class="nm">${esc(nameOf(k))}</span>`:`<span class="nm wide">${esc(nameOf(k))}</span>`)+
        `${bar(t)}<span class="num">${t.done}/${t.total}</span><span class="acc">${accText(t.c,t.n)}</span></button>`;}).join("");
  host.querySelectorAll("button").forEach(b=>b.onclick=()=>{const k=keys[+b.dataset.i];if(set.has(k))set.delete(k);else set.add(k);renderSetup();});}
function scopeLabel(){const p=[];
  if(F.lecs.size)p.push([...F.lecs].sort((a,b)=>a-b).map(LECNAME).join(", "));
  if(F.arts.size)p.push([...F.arts].join(", "));
  if(F.status!=="all")p.push(STATUS.find(s=>s[0]===F.status)[1]);
  return p.join(" · ")||"전체";}
function renderStats(){
  const all=tally(SONGS),today=new Date();today.setHours(0,0,0,0);
  const th=P.hist.filter(h=>h.ts>=today.getTime()),tc=th.filter(h=>h.r==="ok").length;
  $("hStats").innerHTML=`<div class="kpis">
    <div class="kpi"><span>진행률</span><b>${progPct(all)}%</b><em>${all.done} / ${all.total}곡 풀어봄</em></div>
    <div class="kpi"><span>정답률</span><b>${accText(all.c,all.n)}</b><em>${th.length?`오늘 ${accText(tc,th.length)} (${th.length}회)`:"오늘 푼 곡 없음"}</em></div>
    <div class="kpi ok"><span>외운 곡</span><b>${all.mastered}</b><em>2회 연속 정답</em></div>
    <div class="kpi weak"><span>약점</span><b>${all.weak}</b><em>마지막에 틀림</em></div></div>
    ${bar(all)}<div class="legend"><span><i class="m"></i>외움 ${all.mastered}</span><span><i class="l"></i>익히는 중 ${all.learning}</span><span><i class="w"></i>약점 ${all.weak}</span><span><i></i>안 푼 것 ${all.new}</span></div>`;}
function renderResume(){
  const r=savedSession(),host=$("hResume");if(!r){host.innerHTML="";return;}
  const res=Object.values(r.first),done=res.length,ok=res.filter(x=>x==="ok").length;
  host.innerHTML=`<div class="resume"><div class="info"><b>풀던 문제 · ${esc(r.label)}</b><span>${done} / ${r.total}곡 · 정답률 ${accText(ok,done)}</span>
    <div class="prog"><div style="width:${done/r.total*100}%"></div></div></div>
    <div class="ra"><button class="primary" id="btnResume">▶ 이어 풀기</button><button class="link" id="btnDrop">버리기</button></div></div>`;
  $("btnResume").onclick=resumeSession;
  $("btnDrop").onclick=()=>{if(confirm("풀던 세션을 버릴까요? 곡별 기록은 남습니다.")){P.session=null;S=null;save();renderSetup();}};}
function renderSetup(){
  const focused=document.activeElement&&document.activeElement.dataset?document.activeElement.dataset.f:null;
  renderStats();renderResume();
  const scoped=SONGS.filter(inScope);
  chips($("fStatus"),"st",STATUS.map(([v,l])=>[v,`${l}<em>${scoped.filter(s=>inStatus(s,v)).length}</em>`]),F.status,v=>{F.status=v;renderSetup();});
  const lecs=[...new Set(SONGS.map(s=>s.lecture))].sort((a,b)=>a-b);
  rows($("fLec"),"lec","강의",lecs,F.lecs,LECNAME,l=>LECTITLE[l]||LECNAME(l),l=>SONGS.filter(s=>s.lecture===l));
  const cnt=a=>SONGS.filter(s=>s.artist===a).length;
  const arts=[...new Set(SONGS.map(s=>s.artist))].sort((a,b)=>cnt(b)-cnt(a)||a.localeCompare(b));
  rows($("fArt"),"art","작곡가",arts,F.arts,null,a=>a,a=>SONGS.filter(s=>s.artist===a));
  $("clrLec").hidden=!F.lecs.size;$("clrArt").hidden=!F.arts.size;
  chips($("fLen"),"len",[[9999,"전부"],[10,"10"],[20,"20"],[50,"50"]],LEN(),v=>{P.settings.len=v;save();renderSetup();});
  chips($("fClip"),"clip",[[0,"지정 구간 전체"],[20,"20초 (랜덤)"],[40,"40초 (랜덤)"]],CLIP(),v=>{P.settings.clip=v;save();renderSetup();});
  $("optSum").textContent=`옵션 — 문제 수 ${LEN()===9999?"전부":LEN()} · 재생 ${CLIP()?CLIP()+"초 구간":"전체"}`;
  const m=matches(),n=Math.min(m.length,LEN());
  $("matchInfo").innerHTML=`<b>${n}곡</b><span>${esc(scopeLabel())}${n<m.length?` · ${m.length}곡 중 무작위`:""}</span>`;
  $("btnStart").disabled=!n;$("btnStudy").disabled=!m.length;$("btnStart").textContent=savedSession()?"새로 시작":"시작";
  if(focused){const el=[...document.querySelectorAll("[data-f]")].find(e=>e.dataset.f===focused);if(el)el.focus({preventScroll:true});}
}

/* ============ player ============ */
let player=null,playerReady=false,state="idle",stopTimer=null,clipLen=0;
window.onYouTubeIframeAPIReady=()=>{
  player=new YT.Player("yt",{width:200,height:200,videoId:"",
    playerVars:{controls:0,disablekb:1,fs:0,modestbranding:1,rel:0,iv_load_policy:3,playsinline:1},
    events:{onReady:()=>{playerReady=true},onStateChange:onState,onError:onErr}});
};
const pause=()=>{if(playerReady)player.pauseVideo();};
function setPlayIcon(playing){$("play").textContent=playing?"⏸":"▶";$("cover").classList.toggle("playing",playing);}
function onState(e){const Y=YT.PlayerState;
  if(e.data===Y.PLAYING){state="playing";setPlayIcon(true);armStop();}
  else if(e.data===Y.PAUSED||e.data===Y.ENDED){state="paused";setPlayIcon(false);clearTimeout(stopTimer);}}
function onErr(){const s=cur&&cur.s;
  if(s&&s._ids&&s._k+1<s._ids.length){s._k++;loadSong(s,true);return;}
  $("fbHost").innerHTML=`<div class="fb bad">이 영상은 임베드 재생이 불가능합니다. "모르겠어요"로 넘어가 주세요.</div>`;}
function armStop(){clearTimeout(stopTimer);if(clipLen)stopTimer=setTimeout(()=>player.pauseVideo(),clipLen*1000);}
function loadSong(s,keep){
  if(!playerReady){setTimeout(()=>{if(cur&&cur.s===s)loadSong(s,keep);},200);return;}
  clipLen=CLIP();
  if(!keep){s._ids=shuffle([s.id,...(s.alt||[])]);s._k=0;}
  // KLMS gives a section for some pieces; random clips are drawn from inside it (first 3 minutes when no section is given)
  const lo=s.start||0,hi=s.end||lo+180;
  const start=clipLen?Math.floor(lo+Math.random()*Math.max(0,hi-lo-clipLen)):lo;
  s._start=start;
  const q={videoId:s._ids[s._k],startSeconds:start};if(s.end)q.endSeconds=s.end;
  player.cueVideoById(q); // cue only: no audio until play is pressed
  state="paused";setPlayIcon(false);}
$("play").onclick=()=>{if(!playerReady)return;if(state==="playing")player.pauseVideo();else player.playVideo();};
$("replay").onclick=()=>{if(!playerReady||!cur)return;player.seekTo(cur.s._start||0,true);player.playVideo();};

/* ============ session ============ */
let S=null,cur=null; // S={queue,i,first:{},retried:Set,total,label,study}
function persist(){if(!S||S.study)return;const skip=cur&&cur.answered&&S.queue[S.i]===cur.s?1:0;
  P.session={q:S.queue.map(x=>x.id),i:S.i+skip,first:S.first,retried:[...S.retried],total:S.total,label:S.label};save();}
function restoreSession(){const s=P.session;if(!s||!Array.isArray(s.q))return null;
  const queue=[];let i=0;
  s.q.forEach((id,k)=>{const x=BYID[id];if(!x)return;queue.push(x);if(k<s.i)i++;});
  if(i>=queue.length)return null;
  const first={};Object.keys(s.first||{}).forEach(id=>{if(BYID[id])first[id]=s.first[id];});
  return{queue,i,first,retried:new Set(s.retried),total:new Set(queue).size,label:s.label||"전체"};}
function savedSession(){const r=restoreSession();return r&&Object.keys(r.first).length?r:null;}
function startSession(list,label){if(!list.length)return;
  if(savedSession()&&!confirm("풀던 세션이 있습니다. 버리고 새로 시작할까요?"))return;
  S={queue:shuffle(list),i:0,first:{},retried:new Set(),total:list.length,label:label||"전체"};cur=null;show("vSession");nextCard();}
function startStudy(){const m=matches();if(!m.length)return;
  S={queue:shuffle(m),i:0,first:{},retried:new Set(),total:m.length,label:"암기 · "+scopeLabel(),study:true};cur=null;show("vSession");nextCard();}
function resumeSession(){const r=restoreSession();if(!r)return;S=r;cur=null;show("vSession");nextCard();}
function show(v){["vSetup","vSession","vSummary","vDash"].forEach(x=>$(x).hidden=x!==v);
  $("tabStudy").classList.toggle("on",v!=="vDash");$("tabDash").classList.toggle("on",v==="vDash");
  if(v!=="vSession")pause();window.scrollTo(0,0);}
function goHome(){show("vSetup");renderSetup();}
function updateStat(){
  if(S.study){$("sCount").textContent=`${S.label} · ${S.i+1} / ${S.queue.length}`;$("sScore").textContent="";$("sBar").style.width=(S.i/S.queue.length*100)+"%";return;}
  const r=Object.values(S.first),done=r.length,ok=r.filter(x=>x==="ok").length;
  $("sCount").textContent=`${S.label} · ${Math.min(done+(cur&&cur.answered?0:1),S.total)} / ${S.total}`+(S.queue.length>S.total?`  (+${S.queue.length-S.total} retry)`:"");
  $("sScore").textContent=`✓ ${ok}   ✗ ${done-ok}   정답률 ${accText(ok,done)}`;$("sBar").style.width=(done/S.total*100)+"%";}
function nextCard(){
  if(S.i>=S.queue.length)return S.study?goHome():summary();
  const s=S.queue[S.i];cur={s,answered:false,shown:false};
  persist();updateStat();
  setFavBtn();
  const st=S.study?"":statusOf(s.id);
  $("mSt").className="pill "+st;$("mSt").textContent=st;$("mSt").hidden=!st;
  $("fbHost").innerHTML="";$("next").hidden=true;
  $("form").hidden=!!S.study;$("studyBox").hidden=!S.study;
  $("artist").value=$("title").value="";$("artist").disabled=$("title").disabled=$("submit").disabled=$("skip").disabled=false;
  if(S.study){$("showAns").textContent="정답 보기";$("prev").disabled=S.i===0;$("snext").textContent=S.i+1<S.queue.length?"다음 →":"끝내기";}
  loadSong(s);
  if(!S.study)$("artist").focus();}
function setFavBtn(){const f=cur&&isFav(cur.s.id);$("fav").classList.toggle("on",!!f);$("fav").textContent=f?"★":"☆";$("fav").setAttribute("aria-pressed",!!f);}
$("fav").onclick=()=>{if(!cur)return;toggleFav(cur.s.id);setFavBtn();};
const noteHTML=s=>s.note?`<br><span class="small">${esc(s.note)}</span>`:"";
function toggleAns(){const s=cur.s;
  if(!cur.shown){$("fbHost").innerHTML=`<div class="fb ok"><span class="ans">${esc(s.artist)} — ${esc(s.title)}</span>${noteHTML(s)}</div>`;cur.shown=true;$("showAns").textContent="가리기";}
  else{$("fbHost").innerHTML="";cur.shown=false;$("showAns").textContent="정답 보기";}}
$("showAns").onclick=toggleAns;
$("prev").onclick=()=>{if(S.i>0){S.i--;nextCard();}};
$("snext").onclick=()=>{S.i++;nextCard();};
function reveal(a,t,skipped){
  if(cur.answered)return;cur.answered=true;
  const s=cur.s,aOk=!skipped&&artistOk(a,s.artist),tOk=!skipped&&titleOk(t,s),full=aOk&&tOk,res=full?"ok":"wrong";
  cur.prev=P.items[s.id]?JSON.parse(JSON.stringify(P.items[s.id])):null;cur.firstSet=!(s.id in S.first);cur.inserted=false;
  record(s.id,res);
  if(cur.firstSet)S.first[s.id]=res;
  if(!full&&!S.retried.has(s.id)){cur.inserted=true;S.retried.add(s.id);S.queue.splice(S.total+Math.floor(Math.random()*(S.queue.length-S.total+1)),0,s);} // retries land in random order after the first pass
  $("fbHost").innerHTML=`<div class="fb ${full?"ok":"bad"}">${full?"✓ 정답!":(aOk||tOk)?"△ 절반 정답":skipped?"⏭ 건너뜀":"✗ 오답"}
    <span class="small">&nbsp;Composer ${aOk?"✓":"✗"} · Title ${tOk?"✓":"✗"}</span><br><span class="ans">${esc(s.artist)} — ${esc(s.title)}</span>${noteHTML(s)}
    ${!full&&S.retried.has(s.id)&&S.queue.indexOf(s,S.i+1)>0?'<br><span class="small" id="retryNote">이 곡은 세션 끝에 한 번 더 나옵니다.</span>':""}</div>
    ${full?"":'<div class="ctl"><button type="button" id="iWasRight">내가 맞았음 (오타/동의어)</button></div>'}`;
  if(!full)$("iWasRight").onclick=markRight;
  pause();
  $("artist").disabled=$("title").disabled=$("submit").disabled=$("skip").disabled=true;
  $("next").hidden=false;$("next").focus();persist();updateStat();}
function markRight(){ // undo the wrong result and count it as correct (typo / alternate spelling)
  const s=cur.s;if(!cur.answered||cur.overridden)return;cur.overridden=true;
  if(cur.prev)P.items[s.id]=cur.prev;else delete P.items[s.id];
  P.hist.pop();record(s.id,"ok");
  if(cur.firstSet)S.first[s.id]="ok";
  if(cur.inserted){const k=S.queue.lastIndexOf(s);if(k>S.i)S.queue.splice(k,1);S.retried.delete(s.id);}
  $("fbHost").innerHTML=`<div class="fb ok">✓ 정답으로 처리했습니다<br><span class="ans">${esc(s.artist)} — ${esc(s.title)}</span>${noteHTML(s)}</div>`;
  $("next").focus();persist();updateStat();}
$("form").onsubmit=e=>{e.preventDefault();reveal($("artist").value,$("title").value,false);};
$("skip").onclick=()=>reveal("","",true);
$("next").onclick=()=>{S.i++;nextCard();};
$("btnHome").onclick=goHome;
$("btnQuit").onclick=()=>{if(S.study){S=null;goHome();}else if(Object.keys(S.first).length)summary();else{P.session=null;S=null;save();goHome();}};
document.addEventListener("keydown",e=>{
  if($("vSession").hidden||!cur)return;
  if(S.study){if(e.key==="ArrowRight")$("snext").click();else if(e.key==="ArrowLeft")$("prev").click();else if(e.key==="Enter"){e.preventDefault();toggleAns();}return;}
  if(e.key==="Enter"&&cur.answered){e.preventDefault();S.i++;nextCard();}});

function summary(){
  P.session=null;show("vSummary");const res=Object.entries(S.first),ok=res.filter(([,r])=>r==="ok").length;
  const wrong=res.filter(([,r])=>r!=="ok").map(([id])=>BYID[id]);
  $("vSummary").innerHTML=`<div class="card" style="text-align:center"><h2 style="margin-top:0">Session complete</h2>
    <div style="font-family:var(--mono);font-size:2.2rem;margin:8px 0">${ok} / ${res.length}</div>
    <div class="small">정답률 ${accText(ok,res.length)} · 첫 시도 기준 · 작곡가와 곡을 모두 맞혀야 정답</div></div>
    ${wrong.length?`<h2>다시 볼 것 (${wrong.length})</h2><div class="card">`+wrong.map(s=>`<div class="weak-item"><b>${esc(s.artist)}</b> — ${esc(s.title)}</div>`).join("")+`</div>`:""}
    <div class="ctl"><button class="primary" id="sumRetry" ${wrong.length?"":"disabled"}>틀린 곡만 다시</button><button id="sumHome">메인으로</button><button id="sumDash">기록</button></div>`;
  $("sumRetry").onclick=()=>startSession(wrong,"틀린 곡 다시");$("sumHome").onclick=goHome;$("sumDash").onclick=renderDash;
  save();}

/* ============ record view ============ */
function renderDash(){
  show("vDash");
  const weak=SONGS.filter(s=>statusOf(s.id)==="weak").sort((a,b)=>P.items[b.id].ts-P.items[a.id].ts);
  let h=`<div class="h-head"><h2>약점 목록 (${weak.length})</h2><button class="primary" id="dWeak" ${weak.length?"":"disabled"}>약점 복습 시작</button></div>
   <div class="card">`+(weak.length?weak.map(s=>{const p=P.items[s.id];
    return`<div class="weak-item"><b>${esc(s.artist)}</b> — ${esc(s.title)}<br><span class="s">${LECNAME(s.lecture)} · ${p.c}/${p.n} 정답</span></div>`;}).join(""):`<div class="small">아직 약점이 없습니다.</div>`)+`</div>`;
  h+=`<h2>데이터</h2><div class="ctl" style="margin-top:0"><button id="dExp">내보내기 (JSON)</button><button id="dImp">가져오기</button><button id="dReset">전체 초기화</button></div><div class="small" id="dMsg" style="margin-top:8px"></div>`;
  $("vDash").innerHTML=h;
  $("dWeak").onclick=()=>startSession(shuffle(weak).slice(0,LEN()),"약점");
  $("dExp").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(P,null,1)],{type:"application/json"}));a.download="jazz-final-listening-progress.json";a.click();};
  $("dImp").onclick=()=>{const i=document.createElement("input");i.type="file";i.accept=".json";i.onchange=async()=>{try{const j=JSON.parse(await i.files[0].text());if(!j.items)throw 0;P=j;P.hist=P.hist||[];P.settings=P.settings||{};S=null;save();renderDash();}catch(e){$("dMsg").textContent="올바른 파일이 아닙니다.";}};i.click();};
  $("dReset").onclick=()=>{if(confirm("모든 기록을 지울까요?")){P={v:1,items:{},hist:[],settings:P.settings,favs:P.favs||{}};S=null;save();renderDash();}};
}

/* ============ wiring ============ */
$("tabStudy").onclick=goHome;
$("tabDash").onclick=renderDash;
$("btnStart").onclick=()=>startSession(shuffle(matches()).slice(0,LEN()),scopeLabel());
$("btnStudy").onclick=startStudy;
$("clrLec").onclick=()=>{F.lecs.clear();renderSetup();};
$("clrArt").onclick=()=>{F.arts.clear();renderSetup();};
fetch("data/songs.json").then(r=>r.json()).then(async d=>{SONGS=d;SONGS.forEach(s=>BYID[s.id]=s);await load();renderSetup();});
