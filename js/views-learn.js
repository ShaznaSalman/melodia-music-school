/* =========================================================
   VIEWS: Home, Theory (lessons + drills), Instruments,
   Progress
   ========================================================= */
const lvBadge=l=>`<span class="badge ${LEVELS[l].c}">${LEVELS[l].n}</span>`;
function weekMinutes(){let s=0;for(let i=0;i<7;i++){const d=new Date(Date.now()-i*864e5).toISOString().slice(0,10);s+=store.time[d]||0}return Math.round(s/60)}

/* ----- Note reading drill ----- */
function drillNotes(el){
  setCrumbs([['Theory','theory'],['Note Reading Drill','']]);
  const W=(a,b)=>{const r=[];for(let m=a;m<=b;m++)if(!isBlack(m))r.push(m);return r};
  const POOLS={treble:W(60,81),bass:W(40,60),both:[...W(40,59),...W(60,81)],ledger:[...W(55,60),...W(79,86)]};
  const s={pool:'treble',target:null,score:0,total:0,streak:0,locked:false};
  el.innerHTML=`<h1>🎼 Note Reading Drill</h1><p class="sub">Name the note with the letter buttons, or play it on the piano. Build speed: aim for an answer in under 2 seconds.</p>
  <div class="row"><div class="card grow">
    <div class="row c" style="margin-bottom:12px"><label class="tog">Clef <select id="dPool"><option value="treble">Treble clef</option><option value="bass">Bass clef</option><option value="both">Both (grand staff)</option><option value="ledger">Ledger lines challenge</option></select></label>
      <label class="tog"><input type="checkbox" id="dStrict"> Exact octave on piano</label><button class="btn sm" id="dHear">🔊 Hear it</button><button class="btn sm" id="dSkip">Skip</button></div>
    <div id="dStaff"></div><div class="feedback" id="dFb">Which note is this?</div>
    <div class="grid-btns" id="dBtns">${'CDEFGAB'.split('').map(n=>`<button class="btn" data-n="${n}">${n}</button>`).join('')}</div>
    <div class="stat"><div><b id="dS">0</b>Correct</div><div><b id="dT">0</b>Attempts</div><div><b id="dSt">0</b>Streak</div><div><b>${store.best.notes||0}</b>Best streak</div></div>
  </div><div class="card grow"><h3>Memory tricks</h3><p class="hint" style="font-size:.95rem">
    <b>Treble lines</b>: E G B D F — Every Good Boy Does Fine<br><b>Treble spaces</b>: F A C E<br><br><b>Bass lines</b>: G B D F A — Good Boys Do Fine Always<br><b>Bass spaces</b>: A C E G — All Cows Eat Grass<br><br>Landmarks: Middle C (ledger line), Treble G (2nd line), Bass F (4th line).</p></div></div>`;
  const nextQ=()=>{let t;do{t=pick(POOLS[s.pool])}while(t===s.target);s.target=t;s.locked=false;
    $('#dStaff').innerHTML=staffSVG([t],t<60||(s.pool==='bass'&&t===60)?'bass':'treble',{noStem:false});$('#dFb').textContent='Which note is this?';$('#dFb').className='feedback';$$('#dBtns .btn').forEach(b=>b.className='btn')};
  const answer=(pcv,m,b)=>{if(s.locked)return;const strict=$('#dStrict').checked&&m!=null,ok=strict?m===s.target:pcv===s.target%12;s.total++;
    if(ok){s.score++;s.streak++;s.locked=true;if(s.streak>(store.best.notes||0)){store.best.notes=s.streak;persist()}b?.classList.add('right');playNote(s.target,1,0,{hl:true});
      $('#dFb').textContent='✅ '+midiName(s.target);$('#dFb').className='feedback good';addXP(s.streak%10===0?10:2,s.streak%10===0?`🔥 ${s.streak} in a row!`:'');later(nextQ,900)}
