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
