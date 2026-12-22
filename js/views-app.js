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
      <div class="wp">${ring(d/ls.length,46,5,w.c,`${d}/${ls.length}`)}</div></div>
    <div class="path" style="height:${ls.length*NODE_ROW+30}px">
      <svg class="trail"></svg>
      ${ls.map((l,i)=>{const st=store.lessons[l.id]?'done':cur&&cur.id===l.id?'cur':'todo',x=50+30*Math.sin(i*.9+wi*1.3),y=48+i*NODE_ROW;
        return`<a class="node ${st}" href="#/learn/${l.id}" style="left:${x}%;top:${y}px" data-x="${x}" data-y="${y}" title="${esc(l.sum)}">${st==='cur'?`<span class="bubble">${store.lessons[l.id]?'Replay':'Start'}</span>`:''}<span class="orb">${l.icon}</span><span class="lbl">${esc(l.title)}</span></a>`}).join('')}
    </div></section>`;
}
function drawTrail(path){
  const W=path.clientWidth,nodes=$$('.node',path);if(!W||!nodes.length)return;
  const pts=nodes.map(n=>({x:+n.dataset.x/100*W,y:+n.dataset.y+(n.classList.contains('cur')?46:37),done:n.classList.contains('done')}));
  let s='';for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],dy=(b.y-a.y)/2,d=`M${a.x} ${a.y} C${a.x} ${a.y+dy} ${b.x} ${b.y-dy} ${b.x} ${b.y}`;
    s+=a.done&&b.done?`<path d="${d}" stroke="url(#gradGold)" stroke-width="9" fill="none" stroke-linecap="round" opacity=".9"/>`:`<path d="${d}" stroke="rgba(255,255,255,.13)" stroke-width="8" fill="none" stroke-linecap="round" stroke-dasharray="1 16"/>`}
  $('svg.trail',path).innerHTML=s;
}

/* ======================= LESSON STEPPER ======================= */
function splitLesson(html){
  const txt=s=>s.replace(/<[^>]+>/g,'').replace(/\$\{[^}]*\}/g,'').length;
  const parts=html.split(/(?=<h3)/),steps=[];let cur='';
  parts.forEach(p=>{if(cur&&p.trim().startsWith('<h3')&&txt(cur)+txt(p)>600){steps.push(cur);cur=''}cur+=p});
  if(cur.trim())steps.push(cur);return steps.length?steps:[html];
}
VIEWS.learn=(el,id)=>{
  const li=lessonIndex(id),L=LESSONS[li];if(!L)return go('home');
  setCrumbs([[L.title]]);usePiano(!!store.settings.lessonPiano);
  const w=WORLDS.find(x=>x.k===L.level),steps=splitLesson(L.body),nq=L.quiz.length,total=steps.length+nq+1;
  const S={i:0,ans:Array(nq).fill(null),dir:1};
  el.innerHTML=`<div class="stepper" style="--wc:${w.c}">
    <div class="st-top"><a class="iconbtn" href="#/home" title="Back to the journey map">✕</a>
      <div class="st-prog" id="stProg">${steps.map(()=>'<i></i>').join('')}${L.quiz.map(()=>'<i class="q"></i>').join('')}<i class="q"></i></div><span class="st-count" id="stCount"></span></div>
    <div id="stBody"></div>
    <div class="st-nav" id="stNav"><button class="btn" id="stBack">← Back</button><span class="hint" id="stHint"></span><button class="btn primary" id="stNext">Next →</button></div>
  </div>`;
  const correct=()=>S.ans.filter((a,k)=>a===L.quiz[k].a).length;
  const render=()=>{
    $$('#stProg i').forEach((b,k)=>{b.classList.toggle('done',k<S.i);b.classList.toggle('cur',k===S.i)});
    const B=$('#stBody'),back=S.dir<0?' back':'';stopSound();clearHl('hl');
    $('#stBack').disabled=S.i===0;$('#stNav').style.display=S.i===total-1?'none':'';
    if(S.i<steps.length){
      $('#stCount').textContent=`Step ${S.i+1} / ${steps.length}`;
      B.innerHTML=`<div class="st-card${back}">${S.i===0?`<div class="st-head"><span class="si">${L.icon}</span><div><div class="eyebrow" style="color:${w.c}">${w.n} · Lesson ${li+1} of ${LESSONS.length}</div><h1>${L.title}</h1></div></div>`:`<div class="eyebrow" style="margin-bottom:12px;color:${w.c}">${L.icon} ${esc(L.title)}</div>`}<div class="lbody">${steps[S.i]}</div></div>`;
      $('#stNext').textContent=S.i===steps.length-1?'Quiz time ✨':'Next →';$('#stNext').disabled=false;
      $('#stHint').innerHTML=S.i===0?'Press the <b style="color:#bdf7ff">▶ buttons</b> to hear examples · open the 🎹 piano to see the keys light up':'<kbd>→</kbd> next · <kbd>←</kbd> back';
    }else if(S.i<steps.length+nq){
      const k=S.i-steps.length,q=L.quiz[k],a=S.ans[k];
      $('#stCount').textContent=`Question ${k+1} / ${nq}`;
      B.innerHTML=`<div class="st-card qcard${back}"><div class="eyebrow">Quick check · ${k+1} of ${nq}</div><h2>${q.q}</h2>${q.play?`<button class="play" ${q.play}>Listen</button>`:''}
        <div class="answers">${q.o.map((o,j)=>`<button class="ans${a!=null?(j===q.a?' right':j===a?' wrong':''):''}" data-j="${j}" ${a!=null?'disabled':''}><span class="k">${a!=null&&j===q.a?'✓':a===j?'✕':j+1}</span>${o}</button>`).join('')}</div>
        <div id="qEx">${a!=null?explain(q,a):''}</div></div>`;
      $$('.ans',B).forEach(b=>b.onclick=()=>pickAns(k,+b.dataset.j));
      $('#stNext').textContent=k===nq-1?'See results 🏁':'Next →';$('#stNext').disabled=a==null;
      $('#stHint').innerHTML=a==null?`Press <kbd>1</kbd>–<kbd>${q.o.length}</kbd> or click an answer`:'';
    }else showResult(B);
  };
  const explain=(q,a)=>`<div class="explain">${a===q.a?'✅ <b>Correct!</b> ':`❌ The answer is <b>${q.o[q.a]}</b>. `}${q.ex||''}</div>`;
  const pickAns=(k,j)=>{if(S.ans[k]!=null)return;S.ans[k]=j;const q=L.quiz[k],ok=j===q.a;
    if(ok){[72,76,79].forEach((m,n)=>playNote(m,.35,n*.07,{inst:'piano',hl:false,vol:.18}))}else playNote(50,.5,0,{inst:'piano',hl:false,vol:.2});
    const S0=S.dir;S.dir=0;render();S.dir=S0;const btn=$(`.ans[data-j="${j}"]`);if(ok)fx.burstEl(btn,'#3ee69a',22)};
  const showResult=B=>{
    const c=correct(),r=c/nq,pass=r>=.66,stars=c===nq?3:pass?2:c>0?1:0,first=!store.lessons[id];
    $('#stCount').textContent='Results';
    if(pass){store.lessons[id]=Math.max(+store.lessons[id]||0,stars);persist()}
    const next=LESSONS[li+1];
    B.innerHTML=`<div class="st-card result"><div class="eyebrow">${pass?'Lesson complete':'Almost there'}</div>
      <div class="big-ring">${ring(r,170,14,pass?'url(#gradGold)':'url(#gradA)')}<b>${c}/${nq}</b></div>
      <div class="stars">${[0,1,2].map(k=>`<span data-s="${k}">⭐</span>`).join('')}</div>
      <h1 style="margin:6px 0 8px">${c===nq?'Flawless! 🎉':pass?'Nicely done!':'Give it another go'}</h1>
      <p class="muted">${pass?(first?'New lesson unlocked on your map.':'Replay complete — knowledge locked in.'):`Get at least ${Math.ceil(nq*.66)} right to complete the lesson.`}</p>
      <div class="row c" style="justify-content:center;margin-top:20px">${pass&&next?`<a class="btn primary big" href="#/learn/${next.id}">Next: ${next.icon} ${esc(next.title)} →</a>`:''}
        ${!pass?`<button class="btn primary big" id="reQuiz">↻ Retry the quiz</button>`:`<button class="btn big" id="reQuiz">↻ Retry quiz</button>`}<a class="btn big" href="#/home">🗺️ Map</a></div>
      ${L.yt?.length?`<div style="max-width:460px;margin:26px auto 0;text-align:left"><div class="eyebrow" style="margin-bottom:8px">Go deeper on YouTube</div>${ytList(L.yt)}</div>`:''}</div>`;
    $$('.stars span',B).forEach((s,k)=>later(()=>{if(k<stars){s.classList.add('on');playNote(76+k*4,.4,0,{inst:'piano',hl:false,vol:.2})}},400+k*350));
    if(pass){later(()=>fx.confetti(),300);if(first)addXP(20+(stars===3?10:0),'Lesson complete!');else addXP(5)}
    $('#reQuiz').onclick=()=>{S.ans.fill(null);S.i=steps.length;S.dir=-1;render()};
  };
  const nextStep=()=>{if(S.i>=total-1)return;if(S.i>=steps.length&&S.i<steps.length+nq&&S.ans[S.i-steps.length]==null)return;S.i++;S.dir=1;render();window.scrollTo({top:0,behavior:'smooth'})};
  const prevStep=()=>{if(S.i<=0)return;S.i--;S.dir=-1;render()};
  $('#stNext').onclick=nextStep;$('#stBack').onclick=prevStep;
  keyOverride=ch=>{if(ch==='arrowright'){nextStep();return true}if(ch==='arrowleft'){prevStep();return true}
    if(S.i>=steps.length&&S.i<steps.length+nq&&/^[1-6]$/.test(ch)){const k=S.i-steps.length;if(+ch<=L.quiz[k].o.length){pickAns(k,+ch-1);return true}}return false};
  render();
};

/* ======================= PRACTICE ARCADE ======================= */
VIEWS.practice=(el,id,arg)=>{
  const M=EAR_MODES.find(m=>m.id===id);
  if(M){setCrumbs([[M.name]]);if(id==='melody'){usePiano(true);el.innerHTML=backBar('practice','Practice')+'<div id="pv"></div>';return melodyEcho($('#pv'),M)}return earArena(el,M)}
  const sub={hero:()=>arg!=null?heroGame(el,+arg):heroPicker(el),
    playalong:()=>wrapSub(el,'Chord Play-along','Strum or play along with a band — chords scroll by in time.',songPlayalong),
    library:()=>wrapSub(el,'Song Library','Hundreds of songs worth learning, filtered by instrument and level.',songLibrary),
    notes:()=>{usePiano(true);el.innerHTML=backBar('practice','Practice')+'<div id="pv"></div>';drillNotes($('#pv'))},
    keys:()=>{el.innerHTML=backBar('practice','Practice')+'<div id="pv"></div>';drillKeys($('#pv'))}}[id];
  if(sub)return sub();
  setCrumbs([['Practice']]);
  const acc=k=>{const s=store.ear[k];return s&&s.t?Math.round(s.c/s.t*100)+'%':'New'};
  const heroDone=MELODIES.filter((_,i)=>store.songs[i]).length;
  el.innerHTML=`<div class="page-head"><div><div class="eyebrow">Practice arcade</div><h1>Train your <span class="grad-text">ears & hands</span></h1>
    <p class="sub">Short, replayable games. A few minutes a day beats an hour once a week.</p></div><div class="pill hot">🔥 ${store.streak.count||0}-day streak</div></div>
  <h2 class="section-title">🎹 Play</h2>
  <div class="games">
    <a class="game-card feature" href="#/practice/hero" style="--c:#ff4fd8"><span class="gstat">${heroDone}/${MELODIES.length} songs</span><span class="gi">🌠</span><b>Melody Hero</b><small>Notes rain down onto the piano — catch each one as it lands. ${MELODIES.length} songs from nursery rhymes to classics.</small><span class="tag">Featured</span></a>
    <a class="game-card" href="#/practice/playalong" style="--c:#ffa62b"><span class="gi">🎸</span><b>Play-along</b><small>Jam over a backing band with live chord charts</small></a>
    <a class="game-card" href="#/practice/notes" style="--c:#22d3ee"><span class="gstat">Best ${store.best.notes||0}</span><span class="gi">🎼</span><b>Note Reading</b><small>Treble & bass clef speed drill</small></a>
    <a class="game-card" href="#/practice/keys" style="--c:#c6f432"><span class="gi">♯♭</span><b>Key Signatures</b><small>Name every major & minor key</small></a>
    <a class="game-card" href="#/practice/library" style="--c:#818cf8"><span class="gi">📚</span><b>Song Library</b><small>Tutorials for every instrument</small></a>
  </div>
  <h2 class="section-title">👂 Ear training</h2>
  <div class="games">${EAR_MODES.map(m=>`<a class="game-card" href="#/practice/${m.id}" style="--c:${EAR_COLORS[m.id]}"><span class="gstat">${acc(m.id)}</span><span class="gi">${m.icon}</span><b>${m.name}</b><small>${m.d}</small></a>`).join('')}</div>
  <h2 class="section-title">📺 Learn more</h2>
  <div class="card" style="max-width:640px">${ytList([['Ear training for beginners','ear training for musicians beginners'],['How to recognise intervals by ear','how to recognize intervals by ear'],['Hearing chord progressions','how to hear chord progressions by ear'],['Transcribing songs by ear','how to transcribe music by ear']])}</div>`;
};
function wrapSub(el,title,sub,fn,back=['practice','Practice']){setCrumbs([[title]]);
  el.innerHTML=`${backBar(...back)}<div class="page-head"><div><h1>${title}</h1><p class="sub">${sub}</p></div></div><div id="pv"></div>`;fn($('#pv'))}

/* ----- ear-training arena ----- */
function earArena(el,M){
  const cfg=earCfg(M.id),sv=store.ear[M.id]||{c:0,t:0};
  const st={lvl:1,q:null,done:false,streak:0};
  if(M.id==='noteid')usePiano(true);
  el.innerHTML=`${backBar('practice','Practice')}<div class="arena" style="--c:${EAR_COLORS[M.id]}">
    <div class="eyebrow" style="color:${EAR_COLORS[M.id]}">Ear training</div><h1>${M.icon} ${M.name}</h1>
    <p class="sub" style="margin:6px auto 18px">${M.d}</p>
    <div class="segc" id="eLvl">${cfg.levels.map((l,i)=>{const[a,b]=l.split(' — ');return`<button data-l="${i+1}" class="${i?'':'on'}">${a}<small>${b||''}</small></button>`}).join('')}</div>
    ${cfg.extra?`<div class="opts-extra" style="margin-top:12px">${cfg.extra}</div>`:''}
    <div class="orb-wrap" id="eOrb"><i></i><i></i><i></i><button class="play-orb" id="ePlay" aria-label="Play the question">▶</button></div>
    <div class="hint">Tap the orb or press <kbd>Space</kbd> to hear it again</div>
    <div class="feedback" id="eFb">Tap the orb to start</div>
    <div class="opt-grid" id="eOpts"></div>
    <p class="hint" id="eHint" style="min-height:22px"></p>
    <div class="scorebar" style="margin-top:14px"><span class="pill hot" id="eS">🔥 0 <small>streak</small></span><span class="pill" id="eA">🎯 ${sv.t?Math.round(sv.c/sv.t*100)+'%':'–'} <small>accuracy</small></span><span class="pill" id="eC">✅ ${sv.c} <small>correct</small></span><button class="btn sm" id="eNext">Skip ›</button></div>
  </div>`;
  const orb=$('#eOrb');
  const play=()=>{if(!st.q)return newQ();orb.classList.remove('good','bad');orb.classList.add('playing');st.q.play();later(()=>orb.classList.remove('playing'),2200)};
  const newQ=()=>{st.q=cfg.gen(st.lvl);st.done=false;$('#eHint').textContent='';$('#eFb').textContent='Listen…';$('#eFb').className='feedback';
    $('#eOpts').innerHTML=st.q.opts.map((o,i)=>`<button class="opt" data-i="${i}" ${M.id==='noteid'?`style="--nc:${noteColor(NAMES.indexOf(o))}"`:''}>${M.id==='noteid'?'<span class="sw"></span>':''}${o}</button>`).join('');
    $$('#eOpts .opt').forEach(b=>b.onclick=()=>answer(st.q.opts[+b.dataset.i],b));orb.classList.remove('good','bad');later(play,150)};
  const answer=(o,b)=>{if(!st.q||st.done)return;const ok=o===st.q.ans,s=earStat(M.id,ok);
    if(ok){st.done=true;st.streak++;b?.classList.add('right');orb.classList.add('good');$('#eFb').textContent=pick(['Nailed it!','Great ear!','Correct!','Yes!','Spot on!'])+' — '+st.q.ans;$('#eFb').className='feedback good';
      $('#eHint').textContent=st.q.hint||'';fx.burstEl(b,EAR_COLORS[M.id],24);addXP(st.streak%5===0?10:3,st.streak%5===0?`${st.streak} in a row!`:'');later(newQ,1700)}
    else{st.streak=0;b?.classList.add('wrong');orb.classList.add('bad');$('#eFb').textContent='Not quite — listen again';$('#eFb').className='feedback bad';later(play,500)}
    $('#eS').innerHTML=`🔥 ${st.streak} <small>streak</small>`;$('#eS').classList.remove('combo-pop');void $('#eS').offsetWidth;if(ok)$('#eS').classList.add('combo-pop');
    $('#eA').innerHTML=`🎯 ${Math.round(s.c/s.t*100)}% <small>accuracy</small>`;$('#eC').innerHTML=`✅ ${s.c} <small>correct</small>`};
  $$('#eLvl button').forEach(b=>b.onclick=()=>{$$('#eLvl button').forEach(x=>x.classList.toggle('on',x===b));st.lvl=+b.dataset.l;if(st.q)newQ()});
  $('#ePlay').onclick=play;$('#eNext').onclick=newQ;spaceHandler=play;
  $$('.opts-extra select,.opts-extra input').forEach(x=>x.addEventListener('change',()=>{if(st.q)newQ()}));
  if(M.id==='noteid')noteHandler=m=>{if(st.q){const n=NAMES[m%12],i=st.q.opts.indexOf(n);answer(n,$$('#eOpts .opt')[i])}};
}

/* ======================= MELODY HERO ======================= */
function heroPicker(el){
  setCrumbs([['Melody Hero']]);
  el.innerHTML=`${backBar('practice','Practice')}<div class="page-head"><div><div class="eyebrow">Melody Hero</div><h1>Pick a <span class="grad-text">song</span></h1>
    <p class="sub">Notes fall toward the piano — play each one as it lands. <b>Learn</b> mode waits for you, <b>Perform</b> keeps the beat, <b>Listen</b> plays it for you.</p></div></div>
  ${['basic','inter','adv'].map(k=>`<h2 class="section-title"><span class="badge ${LEVELS[k].c}">${LEVELS[k].n}</span></h2>
    <div class="grid">${MELODIES.map((m,i)=>{if(m.lvl!==k)return'';const ms=parseSeq(m.n).filter(x=>x[0]!=null),s=store.best['hero'+i]||0;
      return`<a class="song-card" href="#/practice/hero/${i}" style="--c1:${noteColor(ms[0][0])};--c2:${noteColor(ms[2]?.[0]??ms[0][0])}"><span class="disc"></span><span><b>${esc(m.name)}</b><small>${ms.length} notes · ${m.tempo} BPM</small></span><span class="st">${store.songs[i]?starStr(s):''}</span></a>`}).join('')}</div>`).join('')}`;
}
function heroGame(el,idx){
  const S=MELODIES[idx];if(!S)return go('practice/hero');
  setCrumbs([[S.name]]);usePiano(true,'piano');
  const notes=[];let t=0;parseSeq(S.n).forEach(([m,d])=>{if(m!=null)notes.push({m,t,d,st:0});t+=d});const END=t;
  el.innerHTML=`<div class="hero-stage"><canvas id="hc"></canvas>
    <div class="hero-hud">
      <div class="hud-card" style="max-width:420px"><a class="backlink" href="#/practice/hero" style="margin:0 0 4px;padding-left:0">← All songs</a><h2>${esc(S.name)}</h2><div class="hint">${esc(S.info)}</div>
        <div class="segc" id="hMode" style="margin-top:12px"><button data-m="wait" class="on">🐢 Learn<small>waits for you</small></button><button data-m="play">⚡ Perform<small>keeps the beat</small></button><button data-m="listen">👂 Listen<small>plays it for you</small></button></div>
        <label class="tog" style="margin-top:10px;display:flex">Speed <input type="range" id="hSpd" min="40" max="140" value="100" style="flex:1"> <b id="hSpdV">100%</b></label></div>
      <div class="hud-card hud-score"><div class="hint">Score</div><div class="big" id="hScore">0</div><div class="hud-combo" id="hCombo">&nbsp;</div><div class="hint" id="hProg">0 / ${notes.length} notes</div></div>
    </div>
    <div class="hero-center" id="hCenter"></div><div class="hero-judge" id="hJudge"></div></div>`;
  const cv=$('#hc'),c=cv.getContext('2d'),LEAD=4;
  let mode='wait',running=false,pos=-LEAD,last=0,raf=0,score=0,combo=0,maxC=0,good=0,ptr=0,lastBeat=-99;
  const bpm=()=>S.tempo*(+$('#hSpd').value/100),WIN=()=>.2*bpm()/60;
  const overlay=html=>{$('#hCenter').innerHTML=html?`<div class="hud-card" style="padding:28px 34px">${html}</div>`:''};
  const hud=()=>{$('#hScore').textContent=score;$('#hCombo').innerHTML=combo>2?`${combo}× combo`:'&nbsp;';$('#hProg').textContent=`${ptr} / ${notes.length} notes`};
  const judge=(txt,col)=>{const j=$('#hJudge');j.textContent=txt;j.style.color=col;j.classList.remove('go');void j.offsetWidth;j.classList.add('go')};
  const hint=()=>{clearHl('next');if(mode!=='listen'&&running&&notes[ptr])keyEl[notes[ptr].m]?.classList.add('next')};
  const boom=m=>{const k=keyEl[m];if(!k)return;const r=k.getBoundingClientRect();fx.burst(r.left+r.width/2,cv.getBoundingClientRect().bottom-4,noteColor(m),16,200)};
  const hit=(n,pts,label,col)=>{n.st=1;combo++;maxC=Math.max(maxC,combo);score+=Math.round(pts*(1+Math.min(combo,30)/15));good+=n.bad?0:1;ptr++;judge(label,col);boom(n.m);hud();hint()};
  function start(){paused=false;notes.forEach(n=>{n.st=0;n.bad=false});pos=-LEAD;ptr=0;score=0;combo=0;maxC=0;good=0;lastBeat=-99;running=true;last=0;overlay('');hud();hint();ac()}
  function finish(){running=false;clearHl('next');
    if(mode==='listen'){overlay(`<h2>That’s how it goes 🎧</h2><p class="muted" style="margin:6px 0 16px">Now try playing it yourself.</p><button class="btn primary big" data-go="wait">🐢 Learn mode</button>`);return bindOv()}
    const acc=good/notes.length,stars=acc>=.95?3:acc>=.8?2:acc>=.5?1:0,first=!store.songs[idx];
    if(stars){store.songs[idx]=1;store.best['hero'+idx]=Math.max(store.best['hero'+idx]||0,stars);persist();addXP(first?25:8,first?'Song complete!':'');fx.confetti(stars>=2?180:60)}
    const nx=MELODIES[idx+1];
    overlay(`<div class="eyebrow">${mode==='play'?'Perform':'Learn'} mode</div><div class="stars">${[0,1,2].map(k=>`<span class="${k<stars?'on':''}">⭐</span>`).join('')}</div>
      <h2>${stars===3?'Perfect performance!':stars?'Song complete!':'Keep practising!'}</h2>
      <p class="muted" style="margin:6px 0 16px">Accuracy ${Math.round(acc*100)}% · Best combo ${maxC} · Score ${score}</p>
      <div class="row c" style="justify-content:center"><button class="btn primary" data-go="again">↻ Play again</button>${stars&&mode==='wait'?'<button class="btn" data-go="play">⚡ Try Perform</button>':''}${nx?`<a class="btn" href="#/practice/hero/${idx+1}">Next song →</a>`:''}</div>`);bindOv()}
  const bindOv=()=>$$('#hCenter [data-go]').forEach(b=>b.onclick=()=>{const g=b.dataset.go;if(g!=='again')setMode(g);start()});
  const setMode=m=>{mode=m;$$('#hMode button').forEach(x=>x.classList.toggle('on',x.dataset.m===m))};
  const ready=()=>{running=false;clearHl('next');overlay(`<h2 style="margin-bottom:6px">${mode==='wait'?'🐢 Learn mode':mode==='play'?'⚡ Perform mode':'👂 Listen mode'}</h2><p class="muted" style="margin-bottom:16px;max-width:340px">${mode==='wait'?'Notes stop at the line and wait until you play the glowing key.':mode==='play'?'The song keeps moving — hit each note as it touches the line. Combos multiply your score!':'Sit back and watch the melody play.'}</p><button class="btn primary big" data-go="again">▶ Start</button><p class="hint" style="margin-top:12px">Mouse, touch or computer keys · <kbd>Space</kbd> pauses</p>`);bindOv()};
  $$('#hMode button').forEach(b=>b.onclick=()=>{setMode(b.dataset.m);ready()});
  $('#hSpd').oninput=e=>$('#hSpdV').textContent=e.target.value+'%';
  let paused=false;
  spaceHandler=()=>{if(running){running=false;paused=true;clearHl('next');overlay('<h2>Paused</h2><p class="hint" style="margin-top:8px">Press <kbd>Space</kbd> to continue</p>')}else if(paused){paused=false;running=true;overlay('');hint()}};
  noteHandler=m=>{if(!running||mode==='listen')return;const n=notes[ptr];if(!n)return;
    if(mode==='wait'){if(m===n.m&&n.t-pos<=1){hit(n,100,n.bad?'Got it':'Perfect','#3ee69a');}else{n.bad=true;combo=0;markWrong(m);hud()}}
    else{const d=Math.abs(n.t-pos);if(m===n.m&&d<=WIN()){const p=d<WIN()*.4;hit(n,p?100:60,p?'Perfect!':'Good',p?'#3ee69a':'#22d3ee')}else{combo=0;markWrong(m);hud()}}};
  function step(ts){raf=requestAnimationFrame(step);const dt=last?Math.min(.05,(ts-last)/1000):0;last=ts;
    if(running){const db=dt*bpm()/60,n=notes[ptr];
      if(mode==='wait'&&n&&pos+db>=n.t)pos=n.t;else pos+=db;
      const b=Math.floor(pos);if(b!==lastBeat){lastBeat=b;if(pos<0&&mode!=='wait')drum(b===-LEAD?'accent':'click',0,.5)}
      if(mode==='listen')while(notes[ptr]&&notes[ptr].t<=pos){const x=notes[ptr];playNote(x.m,Math.max(.25,x.d*60/bpm()*.95));x.st=1;ptr++;boom(x.m);hud()}
      if(mode==='play')while(notes[ptr]&&pos-notes[ptr].t>WIN()){notes[ptr].st=2;combo=0;ptr++;judge('Miss','#ff5577');hud();hint()}
      if(ptr>=notes.length&&pos>=END+.5)finish()}
    draw()}
  function draw(){const d=Math.min(2,devicePixelRatio||1),W=cv.clientWidth,H=cv.clientHeight;if(!W)return;
    if(cv.width!==Math.round(W*d)||cv.height!==Math.round(H*d)){cv.width=Math.round(W*d);cv.height=Math.round(H*d)}c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,W,H);
    const cr=cv.getBoundingClientRect(),hitY=H-4,pxb=(H-40)/LEAD;
    // lanes
    for(let m=LOW;m<=HIGH;m++){if(isBlack(m))continue;const r=keyEl[m].getBoundingClientRect();c.fillStyle=m%12===0?'rgba(255,255,255,.07)':'rgba(255,255,255,.025)';c.fillRect(r.left-cr.left,0,1,H)}
    const g=c.createLinearGradient(0,hitY-70,0,hitY);g.addColorStop(0,'rgba(124,92,255,0)');g.addColorStop(1,'rgba(124,92,255,.3)');c.fillStyle=g;c.fillRect(0,hitY-70,W,70);
    c.fillStyle='rgba(255,255,255,.7)';c.fillRect(0,hitY,W,2);
    for(const n of notes){if(n.st===1&&pos>n.t+n.d+.3)continue;const k=keyEl[n.m];if(!k)continue;const r=k.getBoundingClientRect();
      const yb=hitY-(n.t-pos)*pxb,h=Math.max(16,n.d*pxb-6),y=yb-h;if(yb<0||y>H)continue;
      const x=r.left-cr.left+2,w=r.width-4,col=noteColor(n.m),near=n.st===0&&n.t-pos<1;
      c.save();c.globalAlpha=n.st===2?.25:n.st===1?Math.max(0,1-(pos-n.t)*2):1;
      if(near){c.shadowColor=col;c.shadowBlur=24}
      const gr=c.createLinearGradient(0,y,0,yb);gr.addColorStop(0,col+'55');gr.addColorStop(1,col);c.fillStyle=gr;
      c.beginPath();c.roundRect?c.roundRect(x,y,w,h,Math.min(9,w/2)):c.rect(x,y,w,h);c.fill();
      c.shadowBlur=0;c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=1.5;c.stroke();
      if(w>14&&h>22){c.fillStyle='rgba(10,8,24,.75)';c.font='700 11px Inter,Segoe UI,sans-serif';c.textAlign='center';c.fillText(pcName(n.m),x+w/2,yb-7)}
      c.restore()}}
  onLeave(()=>{cancelAnimationFrame(raf);clearHl('next')});
  ready();raf=requestAnimationFrame(step);
}

/* ======================= STUDIO ======================= */
const TOOL_COLORS={tuner:'#3ee69a',metronome:'#22d3ee',drums:'#ff7a45',scales:'#c6f432',chords:'#c084fc',circle:'#60a5fa',freeplay:'#ff4fd8'};
VIEWS.studio=(el,id,arg)=>{
  const T=TOOLS.find(x=>x.id===id);
  if(T){setCrumbs([[T.name]]);if(['scales','chords','circle','freeplay'].includes(id))usePiano(true);
    el.innerHTML=backBar('studio','Studio')+'<div id="pv"></div>';
    return({tuner:toolTuner,metronome:toolMetronome,drums:toolDrums,scales:toolScales,chords:toolChords,circle:toolCircle,freeplay:toolFree})[id]($('#pv'),arg)}
  setCrumbs([['Studio']]);
  el.innerHTML=`<div class="page-head"><div><div class="eyebrow">Studio</div><h1>Your music <span class="grad-text">toolbox</span></h1>
    <p class="sub">Tune up, keep time, build beats and explore harmony — everything a musician reaches for every day.</p></div></div>
  <div class="games">${TOOLS.map((t,i)=>`<a class="game-card${i===0?' feature':''}" href="#/studio/${t.id}" style="--c:${TOOL_COLORS[t.id]}"><span class="gi">${t.icon}</span><b>${t.name}</b><small>${t.d}</small></a>`).join('')}</div>`;
};
/* circular tuner dial */
function dialSVG(){
  const P=(r,deg)=>{const a=(deg-90)*Math.PI/180;return[190+r*Math.cos(a),200+r*Math.sin(a)]};let s='';
  for(let c=-50;c<=50;c+=5){const big=c%25===0,[x1,y1]=P(big?138:148,c*1.2),[x2,y2]=P(160,c*1.2);s+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${Math.abs(c)<=5?'#3ee69a':'rgba(255,255,255,.3)'}" stroke-width="${big?3:1.5}" stroke-linecap="round"/>`}
  const[a0,b0]=P(172,-60),[a1,b1]=P(172,60),[l0,l1]=P(122,-50),[r0,r1]=P(122,50);
  return`<svg class="dial" id="tDial" viewBox="0 0 380 225"><defs><linearGradient id="tg" x1="0" x2="1"><stop offset="0" stop-color="#ff5577"/><stop offset=".38" stop-color="#ffd23f"/><stop offset=".5" stop-color="#3ee69a"/><stop offset=".62" stop-color="#ffd23f"/><stop offset="1" stop-color="#ff5577"/></linearGradient>
    <filter id="tblur"><feGaussianBlur stdDeviation="6"/></filter></defs>
    <path d="M${a0} ${b0} A172 172 0 0 1 ${a1} ${b1}" stroke="url(#tg)" stroke-width="7" fill="none" stroke-linecap="round"/>${s}
    <circle class="glow" cx="190" cy="22" r="14" fill="#3ee69a" filter="url(#tblur)"/>
    <text x="${l0}" y="${l1}" fill="#a9a4c9" font-size="20" text-anchor="middle">♭</text><text x="${r0}" y="${r1}" fill="#a9a4c9" font-size="20" text-anchor="middle">♯</text>
    <g class="ndl" id="tNdl"><line x1="190" y1="200" x2="190" y2="48" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="190" cy="200" r="11" fill="#fff"/><circle cx="190" cy="200" r="5" fill="#7c5cff"/></g></svg>`;
}
function setDial(c){c=Math.max(-50,Math.min(50,c));const n=$('#tNdl');if(n)n.style.transform=`rotate(${c*1.2}deg)`;$('#tDial')?.classList.toggle('intune',Math.abs(c)<=5)}
function toolTuner(el,instId){
  const presets=[['chromatic','Chromatic (any note)',[]],...INSTRUMENTS.filter(i=>i.tuning.strings.some(s=>s[1]!=null)).map(i=>[i.id,i.icon+' '+i.name,i.tuning.strings.filter(s=>s[1]!=null)])];
  let P=presets.find(p=>p[0]===instId)||presets[0];
  el.innerHTML=`<div class="page-head"><div><div class="eyebrow">Studio</div><h1>🎚️ Tuner</h1><p class="sub">Play one note at a time, let it ring, and turn the peg until the needle sits in the green.</p></div></div>
  <div class="row"><div class="card grow" style="flex-basis:440px;text-align:center">
    <div class="row c" style="justify-content:center"><select id="tP">${presets.map(p=>`<option value="${p[0]}" ${p===P?'selected':''}>${p[1]}</option>`).join('')}</select>
      <label class="tog">A4 = <input type="number" id="tA" value="${store.settings.a4}" min="415" max="466" style="width:72px"> Hz</label></div>
    <div style="margin-top:14px">${dialSVG()}</div>
    <div class="tnote" id="tN">–</div><div class="hint" id="tC">Press start and allow the microphone</div><div class="tfreq" id="tF"></div><div class="feedback" id="tFb"></div>
    <button class="btn primary big" id="tGo">🎙️ Start tuner</button>
    <div class="strbtns" id="tS"></div><label class="tog" style="margin-top:12px"><input type="checkbox" id="tLoop"> Loop the reference tone</label>
    <p class="hint" id="tErr" style="margin-top:8px"></p></div>
   <div class="card grow lbody"><h3>🎯 Tuning tips</h3><ul>
    <li><b>Tune up to the note</b>: if sharp, go below then come back up — the string holds better.</li><li>Pluck or bow firmly, then let it <b>ring</b>; read the steady part, not the attack.</li>
    <li>Tune in a <b>quiet room</b>, one string at a time. Mute the others.</li><li>Wind instruments: <b>warm up first</b>, then tune.</li><li>New strings stretch — retune often in the first days.</li>
    <li>Green = within ±5 cents. Most ears can’t hear less than that.</li><li>Playing with others? Agree on the reference (usually A = 440 Hz).</li></ul>
    <div id="tInst"></div>${ytList([['How to tune by ear','how to tune by ear beats'],['Tuning with harmonics','tuning guitar with harmonics']])}</div></div>`;
  let loopT=null,stop=null,smooth=0;onLeave(()=>{clearInterval(loopT);stop?.()});
  const drawStrings=()=>{$('#tS').innerHTML=P[2].map(([l,m])=>`<button class="btn" data-m="${m}" style="border-color:${noteColor(m)}66">${l}</button>`).join('');
    $$('#tS .btn').forEach(b=>b.onclick=()=>{clearInterval(loopT);stopSound();const inst=INSTRUMENTS.find(i=>i.id===P[0]),f=()=>playNote(+b.dataset.m,2.5,0,{inst:inst?soundFor(inst):'piano',vol:.35,hl:false});f();if($('#tLoop').checked)loopT=setInterval(f,2700)});
    $('#tInst').innerHTML=P[0]!=='chromatic'?`<a class="btn sm" href="#/instruments/${P[0]}/tune" style="margin:12px 0">Full ${INSTRUMENTS.find(i=>i.id===P[0]).name} tuning guide →</a>`:''};
  $('#tP').onchange=e=>{P=presets.find(p=>p[0]===e.target.value);drawStrings()};
  $('#tA').onchange=e=>{store.settings.a4=Math.max(415,Math.min(466,+e.target.value||440));persist()};
  $('#tGo').onclick=async()=>{if(stop){stop();stop=null;$('#tGo').textContent='🎙️ Start tuner';return}
    try{stop=await startPitch(f=>{if(f<0){$('#tF').textContent='';return}const{m,cents}=freqToNote(f);smooth=smooth*.6+cents*.4;
      const target=P[2].length?P[2].reduce((a,s)=>Math.abs(s[1]-m)<Math.abs(a[1]-m)?s:a):null;
      const c=target?Math.round((12*Math.log2(f/store.settings.a4)+69-target[1])*100):Math.round(smooth);
      $('#tN').innerHTML=midiName(m)+(target?` <small>→ ${target[0]}</small>`:'');$('#tC').textContent=(c>0?'+':'')+c+' cents';$('#tF').textContent=f.toFixed(1)+' Hz';setDial(c);
      $('#tFb').textContent=Math.abs(c)<=5?'✅ In tune!':c>0?(Math.abs(c)>50?'⬇ Much too high (sharp)':'⬇ Sharp — loosen slightly'):(Math.abs(c)>50?'⬆ Much too low (flat)':'⬆ Flat — tighten slightly');$('#tFb').className='feedback '+(Math.abs(c)<=5?'good':'');
      $$('#tS .btn').forEach(b=>b.classList.toggle('target',!!target&&+b.dataset.m===target[1]))});$('#tGo').textContent='■ Stop tuner';$('#tErr').textContent=''}
    catch(e){$('#tErr').textContent=micError(e)}};
  drawStrings();setDial(0);$("#tDial").classList.remove("intune");
}

/* ======================= INSTRUMENTS ======================= */
VIEWS.instruments=(el,id,tab)=>{
  if(id)return instrumentPage(el,id,tab);
  setCrumbs([['Instruments']]);
  el.innerHTML=`<div class="page-head"><div><div class="eyebrow">Instruments</div><h1>Pick your <span class="grad-text">sound</span></h1>
    <p class="sub">Step-by-step lessons from first notes to advanced technique, tuning guides, hands-on tools and songs for each instrument.</p></div></div>
  <div class="inst-grid">${INSTRUMENTS.map(i=>{const[a,b]=instProgress(i);return`<a class="inst-card" href="#/instruments/${i.id}" style="--c:${i.color}">${store.profile?.inst===i.id?'<span class="mine">Mine</span>':''}<span class="io">${i.icon}</span><b>${i.name}</b><p>${i.desc}</p>
    <div class="pathbar"><div class="progress"><i style="width:${a/b*100}%"></i></div>${a}/${b}</div></a>`}).join('')}</div>`;
};
function instrumentPage(el,id,tab){
  const I=INSTRUMENTS.find(x=>x.id===id);if(!I)return go('instruments');
  tab={overview:'learn',lessons:'learn',tuning:'tune',videos:'songs'}[tab]||tab||'learn';
  const TABS=[['learn','📚 Learn'],['tune','🎚️ Tune'],['play',I.drums?'🥁 Drum kit':I.voice?'🎤 Warm-ups':I.chords?'🎵 Chords & fretboard':I.strings?'🎵 Fretboard':'🎵 Play'],['songs','⭐ Songs & videos']];
  if(!TABS.some(t=>t[0]===tab))tab='learn';
  setCrumbs([[I.name]]);if(tab==='play'&&I.id==='piano')usePiano(true);
  const[a,b]=instProgress(I),mine=store.profile?.inst===I.id;
  el.innerHTML=`${backBar('instruments','Instruments')}<div class="inst-hero" style="--c:${I.color}"><div class="big-orb">${I.icon}</div>
    <div class="info"><div class="eyebrow" style="color:${I.color}">${I.family}</div><h1>${I.name}</h1><p>${I.desc}</p>
      <div class="row c" style="margin-top:14px">${mine?'<span class="pill">⭐ My instrument</span>':`<button class="btn primary" id="mkMine">Make it my instrument</button>`}<a class="btn" href="#/studio/tuner${I.strings?'/'+I.id:''}">🎙️ Mic tuner</a></div></div>
    <div style="text-align:center">${ring(a/b,110,10,I.color,`${Math.round(a/b*100)}%`)}<div class="hint" style="margin-top:4px">${a}/${b} lessons</div></div></div>
  <div class="tabs">${TABS.map(([k,l])=>`<a class="${k===tab?'on':''}" href="#/instruments/${id}/${k}">${l}</a>`).join('')}</div><div id="itab"></div>`;
  $('#mkMine')&&($('#mkMine').onclick=()=>{store.profile={...(store.profile||{start:0,level:'new'}),inst:I.id};store.settings.inst=soundFor(I);persist();toast(`${I.name} is now your instrument`,I.icon);route()});
  const T=$('#itab');
  if(tab==='learn')instLearn(T,I);
  else if(tab==='tune')instTuning(T,I);
  else if(tab==='play')instPlay(T,I);
  else{T.innerHTML='<div id="iS"></div><div id="iV" style="margin-top:22px"></div>';instSongs($('#iS'),I);instVideos($('#iV'),I)}
}
function instLearn(T,I){
  const d=store.inst[I.id]=store.inst[I.id]||{};
  T.innerHTML=`<div class="row"><div class="card grow"><h3>💡 Top tips</h3><ul class="lbody" style="margin-left:20px">${I.tips.map(t=>`<li>${t}</li>`).join('')}</ul>
      <h3 style="margin-top:16px">⚠️ Common mistakes</h3><ul class="lbody" style="margin-left:20px">${I.mistakes.map(t=>`<li>${t}</li>`).join('')}</ul></div>
    <div class="card grow"><h3>⏱️ Daily routine · ${I.routine.reduce((a,r)=>a+r[0],0)} min</h3><table class="simple">${I.routine.map(([m,a])=>`<tr><td style="width:72px"><b>${m} min</b></td><td>${a}</td></tr>`).join('')}</table></div></div>
  ${['basic','inter','adv'].map(k=>`<h2 class="section-title"><span class="badge ${LEVELS[k].c}">${LEVELS[k].n}</span></h2><div class="lesson-list">${I.levels[k].map((L,n)=>`
    <div class="lesson-item${d[k+n]?' done':''}"><button class="check" data-k="${k+n}" title="Mark as practised">✓</button><div class="lt"><b>${n+1}. ${L.t}</b><p>${L.d}</p></div>
    <a class="btn sm" href="${ytUrl(I.name+' '+L.t+' lesson')}" target="_blank" rel="noopener">▶ Video</a></div>`).join('')}</div>`).join('')}`;
  $$('.check',T).forEach(c=>c.onclick=()=>{const k=c.dataset.k,first=!d[k];d[k]=!d[k];persist();c.closest('.lesson-item').classList.toggle('done',d[k]);if(d[k]){fx.burstEl(c,'#3ee69a',16);if(first)addXP(5,'Practised!')}});
}

/* ======================= ME ======================= */
VIEWS.me=el=>{
  setCrumbs([['Me']]);
  const lv=levelOf(store.xp),I=myInst(),done=LESSONS.filter(l=>store.lessons[l.id]).length,songs=MELODIES.filter((_,i)=>store.songs[i]).length;
  el.innerHTML=`<div class="hero"><div class="profile"><div class="avatar">${I.icon}</div><div style="flex:1"><div class="eyebrow">Level ${lv}</div><h1>${rankOf(lv)}</h1>
      <div class="pathbar" style="max-width:420px;margin-top:10px"><div class="progress"><i style="width:${store.xp%LEVEL_XP/LEVEL_XP*100}%"></i></div>${store.xp%LEVEL_XP}/${LEVEL_XP} XP to level ${lv+1}</div></div>
      <button class="btn" id="redo">🎛️ Change instrument / level</button></div></div>
  <div class="kpis">
    <div class="kpi"><small>Total XP</small><b>${store.xp}</b></div><div class="kpi"><small>Streak</small><b>🔥 ${store.streak.count||0}</b></div>
    <div class="kpi"><small>Lessons</small><b>${done}/${LESSONS.length}</b></div><div class="kpi"><small>Songs mastered</small><b>${songs}</b></div>
    <div class="kpi"><small>This week</small><b>${weekMinutes()} min</b></div></div><div class="card installcard" id="installCard" hidden></div><div id="pv"></div>`;
  VIEWS.progress($('#pv'));$('#pv h1')?.remove();$('#pv p.sub')?.remove();setCrumbs([['Me']]);
  $('#redo').onclick=()=>onboarding(true);
  drawInstall();
};
/* install Melodia as an app (it works offline once opened) */
function drawInstall(){const c=$('#installCard');if(!c||typeof Pwa==='undefined')return;
  if(Pwa.installed||(!Pwa.canInstall&&!Pwa.ios)){c.hidden=true;return}c.hidden=false;
  c.innerHTML=`<div><b>📲 Install Melodia</b><p class="muted">Practise in its own window, even with no internet.</p></div>
    ${Pwa.canInstall?'<button class="btn primary" id="inst">Install</button>':'<p class="muted">On iPhone or iPad: tap <b>Share</b> in Safari, then <b>Add to Home Screen</b>.</p>'}`;
  const b=$('#inst',c);if(b)b.onclick=()=>Pwa.install()}
addEventListener('pwa',drawInstall);

/* ======================= ONBOARDING ======================= */
function onboarding(force){
  if(store.profile&&!force)return;
  const pick={inst:store.profile?.inst||null,level:null};
  const LV=[['new','🌱','Brand new','I’m starting from zero',0],['some','🎶','I know some basics','I can read a little / play a few songs',10],['exp','🚀','Experienced','I know chords, keys and scales',21]];
  const m=modal('<div class="ob" id="ob"></div>',{sticky:!force,cls:'wide'});
  const dots=n=>`<div class="ob-dots">${[0,1].map(i=>`<i class="${i===n?'on':''}"></i>`).join('')}</div>`;
  const step1=()=>{$('#ob').innerHTML=`<div class="eyebrow">Welcome to Melodia</div><h2>What do you want to <span class="grad-text">play</span>?</h2><p class="muted">Pick your main instrument — you can explore all of them any time.</p>
    <div class="ob-grid">${INSTRUMENTS.map(i=>`<button class="ob-card${pick.inst===i.id?' on':''}" data-i="${i.id}" style="--c:${i.color}"><span>${i.icon}</span>${i.name}</button>`).join('')}</div>${dots(0)}`;
    $$('#ob [data-i]').forEach(b=>b.onclick=()=>{pick.inst=b.dataset.i;const I=INSTRUMENTS.find(x=>x.id===pick.inst);
      if(I.drums){drum('kick');drum('crash',.25)}else playChord(I.id==='bass'?[40,47]:[60,64,67],1.2,0,{inst:soundFor(I)});fx.burstEl(b,I.color,20);setTimeout(step2,450)})};
  const step2=()=>{$('#ob').innerHTML=`<div class="eyebrow">Almost there</div><h2>How much music do you <span class="grad-text">know</span>?</h2><p class="muted">We’ll start your journey map at the right place.</p>
    <div class="ob-grid three">${LV.map(([k,ic,t,d])=>`<button class="ob-card" data-l="${k}"><span>${ic}</span>${t}<small>${d}</small></button>`).join('')}</div>
    <div class="row c" style="justify-content:space-between"><button class="btn sm" id="obBack">← Back</button>${dots(1)}<span></span></div>`;
    $('#obBack').onclick=step1;
    $$('#ob [data-l]').forEach(b=>b.onclick=()=>{const L=LV.find(x=>x[0]===b.dataset.l),I=INSTRUMENTS.find(x=>x.id===pick.inst);
      store.profile={inst:I.id,level:L[0],start:L[4]};store.settings.inst=soundFor(I);persist();m.close();
      [60,64,67,72].forEach((n,k)=>playNote(n,.8,k*.09,{inst:'piano',hl:false,vol:.2}));fx.confetti();toast(`Let’s go! Your ${I.name} journey begins`,I.icon);if(/^#\/?(home)?$/.test(location.hash))route();else go('home')})};
  step1();
}

/* ======================= PLAYABLE STRINGS (guitar, ukulele, bass, violin) ======================= */
function stringJam(el,I,fbApi){
  const dict=I.chords==='guitar'?GUITAR_CHORDS:I.chords==='ukulele'?UKE_CHORDS:null,tun=I.strings,N=tun.length,snd=soundFor(I);
  const PADS=dict?(I.chords==='guitar'?['G','C','D','Em','Am','E','A','F']:['C','G','Am','F','D','Em','A','E7']):[];
  let frets=Array(N).fill(0),cur=null;
  el.innerHTML=`<div class="row c" style="justify-content:space-between;margin-bottom:12px"><div><h3 style="margin:0">${I.icon} Play the ${I.name.toLowerCase()}</h3>
      <p class="hint" style="margin:4px 0 0"><b>Drag</b> across the strings to ${I.fretless?'bow':'strum'} · <b>click</b> one string to pluck it${dict?' · keys <kbd>1</kbd>–<kbd>8</kbd> change chord':''} · <kbd>Space</kbd>/<kbd>↓</kbd> strum down, <kbd>↑</kbd> up</p></div>
    <button class="btn sm" id="gjOpen">Open strings</button></div>
    <div class="gjam"><div><div class="gstrings" id="gjS">${[...tun.keys()].reverse().map(s=>`<div class="gs" data-s="${s}" style="--w:${1.2+(N-1-s)*(N>4?.55:.8)}px"><span class="gn"></span><span class="line"></span><span class="gf"></span></div>`).join('')}</div>
      ${dict?`<div class="pads">${PADS.map((c,i)=>`<button class="pad" data-c="${c}"><b>${c}</b><small>${i+1}</small></button>`).join('')}</div>`:''}</div>
      <div class="gjside"><div id="gjBox"></div><p class="hint" style="margin-top:8px;text-align:center">${dict?'Or click frets on the fretboard below to make your own shape.':'Click notes on the fingerboard below to choose what each string plays.'}</p></div></div>`;
  const rows=$$('.gs',el),rowOf=s=>rows.find(r=>+r.dataset.s===s);
  const draw=()=>{if(!el.isConnected)return;rows.forEach(r=>{const s=+r.dataset.s,f=frets[s],m=tun[s]+f;r.classList.toggle('mute',f<0);r.style.setProperty('--nc',f<0?'#ff5577':noteColor(m));
      $('.gn',r).textContent=f<0?'✕':midiName(m);$('.gf',r).textContent=f<0?'muted':f===0?'open':'fret '+f});
    $$('.pad',el).forEach(p=>p.classList.toggle('on',p.dataset.c===cur));
    $('#gjBox',el).innerHTML=dict?`<div class="cbox">${chordBox(cur||'Custom',frets)}</div>`:'';
    if(fbApi){fbApi.mark([],-1);fbApi.markCells(frets.map((f,s)=>[s,f]).filter(([,f])=>f>=0))}};
  const pluck=(s,when=0,vol=.28)=>{const f=frets[s],r=rowOf(s);
    if(f<0)drum('rim',when,.25);else playNote(tun[s]+f,I.fretless?1.2:2.2,when,{inst:snd,vol,hl:false});
    later(()=>{r.classList.remove('vib');void r.offsetWidth;r.classList.add('vib');const b=r.getBoundingClientRect();if(f>=0)fx.burst(b.left+70,b.top+b.height/2,noteColor(tun[s]+f),5,90)},when*1000)};
  const strum=down=>{const order=[...tun.keys()];(down?order:order.reverse().slice(0,Math.min(4,N))).forEach((s,k)=>pluck(s,k*.014,down?.26:.18))};
  const setChord=c=>{cur=c;frets=[...dict[c]];draw();strum(true)};
  $$('.pad',el).forEach(p=>p.onclick=()=>setChord(p.dataset.c));
  $('#gjOpen').onclick=()=>{cur=null;frets=Array(N).fill(0);draw();strum(true)};
  /* drag across the strings to strum; every string crossed gets plucked */
  let down=false,last=null;const S=$('#gjS');
  const rowAt=y=>rows.find(r=>{const b=r.getBoundingClientRect();return y>=b.top&&y<b.bottom});
  S.addEventListener('pointerdown',e=>{ac();down=true;try{S.setPointerCapture(e.pointerId)}catch(_){}const r=rowAt(e.clientY);last=r?rows.indexOf(r):null;if(r)pluck(+r.dataset.s)});
  S.addEventListener('pointermove',e=>{if(!down)return;const r=rowAt(e.clientY);if(!r)return;const i=rows.indexOf(r);if(last==null){last=i;pluck(+r.dataset.s);return}
    if(i!==last){const st=i>last?1:-1;for(let k=last+st;k!==i+st;k+=st)pluck(+rows[k].dataset.s);last=i}});
  ['pointerup','pointercancel'].forEach(ev=>S.addEventListener(ev,()=>{down=false;last=null}));
  /* clicking a fretboard cell frets that string (click the same fret again to release it) */
  const fbEl=$('#fb');if(fbEl)fbEl.addEventListener('pointerdown',e=>{const c=e.target.closest('.fcell');if(!c)return;const rs=$$('.fstring',fbEl),s=N-1-rs.indexOf(c.parentElement),f=[...c.parentElement.children].indexOf(c);
    if(s<0||s>=N)return;frets[s]=frets[s]===f&&f>0?0:f;cur=null;setTimeout(draw,0)});
  keyOverride=ch=>{if(ch==='arrowdown'){strum(true);return true}if(ch==='arrowup'){strum(false);return true}
    if(dict&&/^[1-8]$/.test(ch)){setChord(PADS[+ch-1]);return true}return false};
  spaceHandler=()=>strum(true);
  if(dict){cur=PADS[0];frets=[...dict[cur]]}draw();
}
