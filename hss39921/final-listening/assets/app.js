const $=id=>document.getElementById(id);
const WK='hss39921/final-listening:wrong';
let mode='quiz',SONGS=[],player=null,playerReady=false,order=[],idx=0,pts=0,answered=false,wrong=[],clipLen=0,stopTimer=null,state='idle';
const GENERIC=new Set(['quartet','quintet','trio','unlimited','jr','coltrane and','messengers']); // never accepted on their own

// ---------- matching ----------
const norm=s=>s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g,'')
  .replace(/&/g,' and ').replace(/[^a-z0-9 ]/g,' ').replace(/\b(the|a|an)\b/g,' ').replace(/\s+/g,' ').trim();
function lev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=[...Array(n+1).keys()];
  for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
const close=(a,b)=>a===b||lev(a,b)<=Math.floor(Math.max(a.length,b.length)*0.2);
function artistOk(inp,canon,aka){
  const a=norm(inp);if(!a)return false;
  const full=norm(canon);
  if(close(a,full))return true;
  // drop "and his ..." / "and creole jazz band" style suffixes, accept last name alone
  const toks=full.split(' ');
  const last=toks[toks.length-1];
  const cands=[full.replace(/ (jr)$/,'')];
  if(last.length>2&&!GENERIC.has(last))cands.push(last);
  if(/ trio$| quartet$/.test(full))cands.push(full.replace(/ (trio|quartet)$/,''));
  if(/ creole jazz band$| orchestra$/.test(full))cands.push(full.replace(/ (creole jazz band|orchestra)$/,''));
  if(canon.startsWith('Original Dixieland'))cands.push('odjb','dixieland jass band');
  if(canon.startsWith("King Oliver"))cands.push('king oliver','joe oliver');
  (aka||[]).forEach(x=>cands.push(norm(x)));
  return cands.some(c=>c&&close(a,c));
}
function titleOk(inp,canon,tka){const a=norm(inp);return !!a&&[canon,...(tka||[])].some(t=>close(a,norm(t)))}

// ---------- player ----------
window.onYouTubeIframeAPIReady=()=>{
  player=new YT.Player('yt',{width:200,height:200,videoId:'',
    playerVars:{controls:0,disablekb:1,fs:0,modestbranding:1,rel:0,iv_load_policy:3,playsinline:1},
    events:{onReady:()=>{playerReady=true},onStateChange:onState,onError:onErr}});
};
function setPlayIcon(playing){$('play').textContent=playing?'⏸':'▶';$('cover').classList.toggle('playing',playing)}
function onState(e){
  const S=YT.PlayerState;
  if(e.data===S.PLAYING){state='playing';setPlayIcon(true);armStop()}
  else if(e.data===S.PAUSED||e.data===S.ENDED){state='paused';setPlayIcon(false);clearTimeout(stopTimer)}
}
function onErr(){ // embedding blocked / video unavailable
  const s=SONGS[order[idx]];
  if(s&&s._ids&&s._k+1<s._ids.length){s._k++;loadSong(s,true);return;}
  $('result').className='result bad';$('result').classList.remove('hidden');
  $('result').textContent='이 영상은 임베드 재생이 불가능합니다. "모르겠어요"로 넘어가 주세요.';
}
function armStop(){clearTimeout(stopTimer);if(clipLen)stopTimer=setTimeout(()=>player.pauseVideo(),clipLen*1000)}
function loadSong(s,keep){
  clipLen=+$('clip').value;
  if(!keep){s._ids=shuffle([s.id,...(s.alt||[])]);s._k=0;}
  let start=0;
  const dur=(s.durs||{})[s._ids[s._k]]||0;
  if(clipLen&&dur>clipLen+30)start=Math.floor(15+Math.random()*(dur-clipLen-30));
  s._start=start;
  player.cueVideoById({videoId:s._ids[s._k],startSeconds:start}); // cue only: no audio until play is pressed
  state='paused';setPlayIcon(false);
}
$('play').onclick=()=>{
  if(!playerReady)return;
  if(state==='playing')player.pauseVideo();else player.playVideo();
};
$('replay').onclick=()=>{if(!playerReady)return;const s=SONGS[order[idx]];player.seekTo(s._start||0,true);player.playVideo()};

// ---------- quiz flow ----------
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function show(id){['start','quiz','end'].forEach(x=>$(x).classList.toggle('hidden',x!==id))}
function groupPool(){const g=$('group').value;return SONGS.map((s,i)=>i).filter(i=>g==='*'||SONGS[i].group===g)}
function begin(pool,n){
  mode='quiz';
  order=shuffle(pool).slice(0,n||+$('count').value||pool.length);
  idx=0;pts=0;wrong=[];show('quiz');renderQ();
}
function renderQ(){
  answered=false;const s=SONGS[order[idx]];
  $('qn').textContent=`Q ${idx+1} / ${order.length}`;$('score').textContent=`점수 ${pts}`;
  $('bar').style.width=(idx/order.length*100)+'%';
  $('artist').value='';$('title').value='';$('artist').disabled=$('title').disabled=false;
  $('submit').disabled=false;$('skip').disabled=false;
  $('result').className='result hidden';$('next').classList.add('hidden');
  if(playerReady)loadSong(s);else{const t=setInterval(()=>{if(playerReady){clearInterval(t);loadSong(s)}},200)}
  const st=mode==='study';
  $('form').classList.toggle('hidden',st);$('studyBox').classList.toggle('hidden',!st);
  if(st){$('studyAns').classList.add('hidden');$('showAns').textContent='정답 보기';$('genreTag').textContent=s.lecture?`Lecture ${s.lecture}`:'플레이리스트';
    $('prev').disabled=idx===0;$('snext').textContent=idx+1<order.length?'다음 →':'끝내기';$('score').textContent='';}
  else $('artist').focus();
}
const noteHTML=s=>s.note?`<br><span class="small">${s.note}</span>`:'';
function toggleAns(){const s=SONGS[order[idx]],a=$('studyAns');
  if(a.classList.contains('hidden')){a.innerHTML=`<span class="ans">${s.artist} — ${s.title}</span>${noteHTML(s)}`;a.classList.remove('hidden');$('showAns').textContent='가리기'}
  else{a.classList.add('hidden');$('showAns').textContent='정답 보기'}}
$('showAns').onclick=toggleAns;
$('prev').onclick=()=>{if(idx>0){idx--;renderQ()}};
$('snext').onclick=()=>{if(idx+1<order.length){idx++;renderQ()}else{player.pauseVideo();show('start')}};
$('exit').onclick=()=>{if(player)player.pauseVideo();show('start')};
function reveal(a,t,skipped){
  if(answered)return;answered=true;
  const s=SONGS[order[idx]];
  const aOk=!skipped&&artistOk(a,s.artist,s.aka),tOk=!skipped&&titleOk(t,s.title,s.tka);
  const full=aOk&&tOk;
  if(full)pts++;else wrong.push(order[idx]);
  const r=$('result');r.className='result '+(full?'ok':'bad');
  r.innerHTML=`${full?'✅ 정답!':(aOk||tOk)?'△ 절반 정답':skipped?'⏭ 건너뜀':'❌ 오답'}<br>
   <span class="small">Artist ${aOk?'✓':'✗'} · Title ${tOk?'✓':'✗'}</span><br>
   <span class="ans">${s.artist} — ${s.title}</span>${noteHTML(s)}`;
  player.pauseVideo();
  $('artist').disabled=$('title').disabled=$('submit').disabled=$('skip').disabled=true;
  $('score').textContent=`점수 ${pts}`;
  $('next').textContent=idx+1<order.length?'다음 →':'결과 보기';
  $('next').classList.remove('hidden');$('next').focus();
}
$('form').onsubmit=e=>{e.preventDefault();reveal($('artist').value,$('title').value,false)};
$('skip').onclick=()=>reveal('','',true);
$('next').onclick=()=>{
  if(idx+1<order.length){idx++;renderQ()}else finish();
};
function finish(){
  player.pauseVideo();
  localStorage.setItem(WK,JSON.stringify(wrong.map(i=>SONGS[i].id)));
  show('end');
  $('final').textContent=`${pts} / ${order.length} 정답`;
  $('wrongList').innerHTML=wrong.length?wrong.map(i=>`<li><b>${SONGS[i].artist}</b> — ${SONGS[i].title}</li>`).join(''):'<li>전부 맞혔어요! 🎉</li>';
  $('retryWrong2').classList.toggle('hidden',!wrong.length);
}
document.addEventListener('keydown',e=>{
  if(mode==='study'&&!$('quiz').classList.contains('hidden')){
    if(e.key==='ArrowRight')$('snext').click();else if(e.key==='ArrowLeft')$('prev').click();else if(e.key==='Enter'){e.preventDefault();toggleAns()}
    return}
  if(e.key==='Enter'&&answered&&!$('next').classList.contains('hidden')&&!$('quiz').classList.contains('hidden')){e.preventDefault();$('next').click()}
});
$('go').onclick=()=>begin(groupPool());
$('study').onclick=()=>{mode='study';const p=groupPool();order=$('studyShuffle').checked?shuffle(p):p;idx=0;show('quiz');renderQ()};
function fillCount(){const n=groupPool().length,opts=[...new Set([5,10,20,n])].filter(v=>v<=n).sort((a,b)=>a-b);
  $('count').innerHTML=opts.map(v=>`<option value="${v}">${v===n?`전체 (${n})`:v}</option>`).join('');$('count').value=n}
$('group').onchange=fillCount;
$('again').onclick=()=>{refreshStart();show('start')};
function retry(){const ids=JSON.parse(localStorage.getItem(WK)||'[]');
  const pool=SONGS.map((s,i)=>ids.includes(s.id)?i:-1).filter(i=>i>=0);if(pool.length)begin(pool,pool.length)}
$('retryWrong').onclick=retry;$('retryWrong2').onclick=retry;
function refreshStart(){
  try{const ids=JSON.parse(localStorage.getItem(WK)||'[]');$('retryWrong').classList.toggle('hidden',!ids.length)}catch(e){}
}

// ---------- init ----------
fetch('data/songs.json').then(r=>r.json()).then(d=>{
  SONGS=d;
  const gs=[...new Set(SONGS.map(s=>s.group))].sort();
  $('group').innerHTML=`<option value="*">🔀 전체 셔플 (${SONGS.length})</option>`+gs.map(g=>`<option value="${g}">${g} (${SONGS.filter(s=>s.group===g).length})</option>`).join('');
  fillCount();refreshStart();
});
