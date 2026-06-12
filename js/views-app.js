/* =========================================================
   Melodia — main screens
   Journey map · Lesson stepper · Practice arcade · Melody Hero
   Studio · Instruments · Me · first-visit onboarding
   ========================================================= */
const WORLDS=[
  {k:'basic',n:'Foundations',icon:'🌱',c:'#3ee69a',d:'Notes, rhythm, reading music, first scales & chords'},
  {k:'inter',n:'Harmony & Keys',icon:'🌊',c:'#22d3ee',d:'Intervals, keys, progressions, 7ths & improvising'},
  {k:'adv',n:'Mastery',icon:'🌌',c:'#ff4fd8',d:'Modes, jazz harmony, modulation, form & composing'},
  {k:'pro',n:'Exam Track',icon:'🎓',c:'#ffd23f',d:'Grades 5–8: harmony, figured bass, chromatic chords, composition & analysis'}];
const DAILY_GOAL=15;
const lessonIndex=id=>LESSONS.findIndex(l=>l.id===id);
const myInst=()=>INSTRUMENTS.find(i=>i.id===store.profile?.inst)||INSTRUMENTS[0];
function currentLesson(){const s=store.profile?.start||0;return LESSONS.slice(s).find(l=>!store.lessons[l.id])||LESSONS.find(l=>!store.lessons[l.id])||null}
const todayMin=()=>Math.round((store.time[today()]||0)/60);
const EAR_COLORS={intervals:'#22d3ee',chords:'#c084fc',scales:'#4ade80',progressions:'#ffa62b',melody:'#ff4d6d',noteid:'#60a5fa',rhythm:'#ffd23f'};
const starStr=n=>'★'.repeat(n)+'☆'.repeat(3-n);
const soundFor=I=>['piano','guitar','bass','violin','flute'].includes(I.sound)?I.sound:'piano';

/* ======================= JOURNEY (home) ======================= */
VIEWS.home=el=>{
  setCrumbs([['Journey']]);
  const cur=currentLesson(),done=LESSONS.filter(l=>store.lessons[l.id]).length,I=myInst(),mins=todayMin();
  const day=Math.floor(Date.now()/864e5),ear=EAR_MODES[day%EAR_MODES.length],si=day%MELODIES.length,song=MELODIES[si];
  const hr=new Date().getHours(),greet=hr<12?'Good morning':hr<18?'Good afternoon':'Good evening';
  const [ia,ib]=instProgress(I);
  el.innerHTML=`<div class="journey"><div>
    <section class="hero">
      <div class="hero-notes">${['♪','♫','♩','♬','𝄞','♪'].map((n,i)=>`<span style="left:${8+i*15}%;top:${12+(i%3)*26}%;color:${NOTE_COLORS[(i*3)%12]};animation-delay:${i*.6}s">${n}</span>`).join('')}</div>
      <div class="eyebrow">${greet} · ${rankOf(levelOf(store.xp))}</div>
      <h1>${!cur?'You finished every lesson! 🎓':done?'Keep the music <span class="grad-text">going</span>':'Your music journey <span class="grad-text">starts here</span>'}</h1>
      <p>${cur?`Next up: <b>${cur.icon} ${esc(cur.title)}</b> — ${esc(cur.sum)}`:'Replay any lesson below, or sharpen your skills in the Practice arcade.'}</p>
      <div class="row c">${cur?`<a class="btn primary big" href="#/learn/${cur.id}">▶ ${done?'Continue':'Start'} lesson</a>`:''}<a class="btn big" href="#/practice">🎮 Quick practice</a></div>
    </section>
    ${WORLDS.map((w,wi)=>worldHTML(w,wi,cur)).join('')}
  </div>
  <aside class="side">
    <div class="card"><div class="goal">${ring(mins/DAILY_GOAL,86,9,'url(#gradA)',mins+'′')}<div><div class="eyebrow">Daily goal · ${DAILY_GOAL} min</div>
      <h3 style="margin:4px 0">${mins>=DAILY_GOAL?'Goal smashed! 🎉':`${DAILY_GOAL-mins} min to go`}</h3><div class="hint">🔥 ${store.streak.count||0}-day streak · ${done}/${LESSONS.length} lessons</div></div></div></div>
    <div class="card"><div class="eyebrow" style="margin-bottom:8px">Today’s mix</div>
      <a class="quest" href="#/practice/${ear.id}"><span class="qi">${ear.icon}</span><span><b>Ear game: ${ear.name}</b><small>5 right answers in a row</small></span><span class="go">›</span></a>
      <a class="quest" href="#/practice/hero/${si}"><span class="qi">🎹</span><span><b>${esc(song.name)}</b><small>Melody Hero · ${LEVELS[song.lvl].n}</small></span><span class="go">›</span></a>
      <a class="quest" href="#/instruments/${I.id}/play"><span class="qi">${I.icon}</span><span><b>Play ${I.name}</b><small>Hands-on tools</small></span><span class="go">›</span></a>
      ${I.strings||I.id==='voice'?`<a class="quest" href="#/studio/tuner${I.strings?'/'+I.id:''}"><span class="qi">🎚️</span><span><b>Tune up first</b><small>Mic tuner</small></span><span class="go">›</span></a>`:''}
    </div>
    <div class="card"><div class="inst-mini" style="--c:${I.color}"><span class="io">${I.icon}</span><div style="flex:1"><div class="eyebrow">My instrument</div><b style="font-size:1.1rem">${I.name}</b>
      <div class="pathbar" style="margin-top:6px"><div class="progress"><i style="width:${ia/ib*100}%"></i></div>${ia}/${ib}</div></div></div>
      <div class="row c" style="margin-top:14px"><a class="btn sm primary" href="#/instruments/${I.id}">Open lessons</a><button class="btn sm" id="chgInst">Change</button></div></div>
  </aside></div>`;
  $('#chgInst').onclick=()=>onboarding(true);
  const draw=()=>$$('.path',el).forEach(drawTrail);draw();
  const ro=()=>draw();addEventListener('resize',ro);onLeave(()=>removeEventListener('resize',ro));
  document.fonts?.ready.then(()=>$('.path',el)&&draw());
};
const NODE_ROW=142;
function worldHTML(w,wi,cur){
  const ls=LESSONS.filter(l=>l.level===w.k),d=ls.filter(l=>store.lessons[l.id]).length;
  return`<section class="world" style="--wc:${w.c}">
    <div class="world-head"><span class="wi">${w.icon}</span><div><div class="eyebrow" style="color:${w.c}">World ${wi+1}</div><h2>${w.n}</h2><div class="hint">${w.d}</div></div>
