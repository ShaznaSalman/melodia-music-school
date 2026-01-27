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
    else{s.streak=0;b?.classList.add('wrong');if(m!=null)markWrong(m);$('#dFb').textContent='❌ Try again';$('#dFb').className='feedback bad'}
    $('#dS').textContent=s.score;$('#dT').textContent=s.total;$('#dSt').textContent=s.streak};
  $$('#dBtns .btn').forEach(b=>b.onclick=()=>answer(toMidi(b.dataset.n+'4')%12,null,b));
  noteHandler=m=>answer(m%12,m);
  $('#dPool').onchange=e=>{s.pool=e.target.value;nextQ()};$('#dHear').onclick=()=>playNote(s.target);$('#dSkip').onclick=()=>{s.streak=0;nextQ()};
  nextQ();
}
/* ----- Key signature drill ----- */
function keySigSVG(n,sharp){
  const base=110,sp=12,pos=sharp?[77,72,79,74,69,76,71]:[71,76,69,74,67,72,65];
  let s='';for(let i=0;i<5;i++)s+=`<line x1="14" x2="300" y1="${base-i*sp}" y2="${base-i*sp}" stroke="#2e2a4f" stroke-width="1.6"/>`;
  s+=`<text x="18" y="${base+12}" font-size="90" fill="#2e2a4f" font-family="serif">𝄞</text>`;
  for(let i=0;i<n;i++){const m=pos[i],d=(Math.floor(m/12)-1)*7+LETTER[m%12],y=base-(d-30)*sp/2;s+=`<text x="${90+i*18}" y="${y+(sharp?8:4)}" font-size="${sharp?28:30}" fill="#1e1b4b" font-family="serif">${sharp?'♯':'♭'}</text>`}
  return`<svg class="staff" viewBox="0 0 320 170" style="max-width:380px">${s}</svg>`;
}
function drillKeys(el){
  setCrumbs([['Theory','theory'],['Key Signature Drill','']]);
  const MAJ={s:['C','G','D','A','E','B','F♯','C♯'],f:['C','F','B♭','E♭','A♭','D♭','G♭','C♭']},MIN={s:['A','E','B','F♯','C♯','G♯','D♯','A♯'],f:['A','D','G','C','F','B♭','E♭','A♭']};
  const s={score:0,total:0,cur:null,locked:false};
  el.innerHTML=`<h1>♯♭ Key Signature Drill</h1><p class="sub">Look at the key signature and choose the key. Tip: sharps → one semitone above the last sharp; flats → the second-to-last flat.</p>
  <div class="card"><div class="row c"><label class="tog">Level <select id="kLv"><option value="3">Easy (0–3)</option><option value="5">Medium (0–5)</option><option value="7" selected>Hard (all)</option></select></label>
  <label class="tog">Ask for <select id="kMode"><option value="maj">Major key</option><option value="min">Relative minor key</option><option value="mix">Mixed</option></select></label></div>
  <div id="kStaff" style="margin:14px 0"></div><h3 id="kQ"></h3><div class="grid-btns" id="kBtns"></div><div class="feedback" id="kFb"></div>
  <div class="stat"><div><b id="kS">0</b>Correct</div><div><b id="kT">0</b>Attempts</div></div></div>`;
  const nextQ=()=>{const n=rand(0,+$('#kLv').value),sh=n===0||Math.random()<.5,k=sh?'s':'f',mode=$('#kMode').value==='mix'?pick(['maj','min']):$('#kMode').value;
    const ans=(mode==='maj'?MAJ:MIN)[k][n]+(mode==='maj'?' major':' minor');s.cur=ans;s.locked=false;
    $('#kStaff').innerHTML=keySigSVG(n,sh);$('#kQ').textContent=`Which ${mode==='maj'?'MAJOR':'MINOR'} key has this signature?`;
    const pool=[...new Set([...(mode==='maj'?MAJ:MIN).s,...(mode==='maj'?MAJ:MIN).f])].map(x=>x+(mode==='maj'?' major':' minor')).filter(x=>x!==ans);
    const opts=shuffle([ans,...shuffle(pool).slice(0,5)]);
    $('#kBtns').innerHTML=opts.map(o=>`<button class="btn">${o}</button>`).join('');$('#kFb').textContent='';
    $$('#kBtns .btn').forEach(b=>b.onclick=()=>{if(s.locked)return;s.total++;if(b.textContent===ans){s.score++;s.locked=true;b.classList.add('right');$('#kFb').textContent='✅ Correct!';$('#kFb').className='feedback good';addXP(3);later(nextQ,1000)}else{b.classList.add('wrong');$('#kFb').textContent='❌ Not quite';$('#kFb').className='feedback bad'}
      $('#kS').textContent=s.score;$('#kT').textContent=s.total})};
  $('#kLv').onchange=$('#kMode').onchange=nextQ;nextQ();
}

/* ======================= INSTRUMENTS ======================= */
function instProgress(i){const all=['basic','inter','adv'].flatMap(k=>i.levels[k].map((_,n)=>k+n));const d=store.inst[i.id]||{};return[all.filter(k=>d[k]).length,all.length]}
function instTuning(T,I){
  const snd=I.sound==='piano'?'piano':I.sound;
  T.innerHTML=`<div class="row"><div class="card grow"><h3>🔊 Reference notes</h3><p class="hint">Click to hear each target pitch. Tick “Loop” to repeat it while you tune by ear.</p>
    <div class="strbtns" style="justify-content:flex-start">${I.tuning.strings.map(([l,m],i)=>`<button class="btn" data-ref="${i}">${l}</button>`).join('')}</div>
    <label class="tog" style="margin-top:12px"><input type="checkbox" id="refLoop"> Loop reference note</label>
    ${I.tuning.alts?`<h3 style="margin-top:20px">Alternate tunings</h3><div class="chips">${I.tuning.alts.map(([n,s])=>`<button class="play" data-arp="${s}" data-inst="${snd}">${n}: ${s.replace(/\d/g,'')}</button>`).join('')}</div>`:''}
    <div class="row" style="margin-top:20px"><a class="btn primary" href="#/tools/tuner/${I.id}">🎙️ Open microphone tuner for ${I.name}</a></div></div>
   <div class="card grow lbody"><h3 style="margin-top:0">How to tune</h3>${I.tuning.html}</div></div>`;
  let loopT=null;onLeave(()=>clearInterval(loopT));
  $$('[data-ref]',T).forEach(b=>b.onclick=()=>{clearInterval(loopT);stopSound();const[l,m]=I.tuning.strings[+b.dataset.ref];
    const play=()=>m==null?playChord([60,64,67],2.5):playNote(m,2.6,0,{inst:snd,vol:.35});play();if($('#refLoop').checked)loopT=setInterval(play,2800)});
  $('#refLoop').onchange=e=>{if(!e.target.checked){clearInterval(loopT);}};
}
function instSongs(T,I){
  T.innerHTML=`<p class="sub">Songs worth learning on ${I.name}, from easy to challenging. Each link searches YouTube for a tutorial.</p>
   ${['basic','inter','adv'].map(k=>{const ss=I.songs.filter(s=>s[1]===k);return ss.length?`<h3 style="margin-top:16px">${lvBadge(k)} ${LEVELS[k].n}</h3><div class="grid sm">${ss.map(([n])=>`<a class="yt" href="${ytUrl(n+' '+(I.id==='voice'?'singing lesson':I.name+' tutorial'))}" target="_blank" rel="noopener">${esc(n)}</a>`).join('')}</div>`:''}).join('')}
   <div class="card" style="margin-top:22px"><h3>Practise inside Melodia</h3><div class="row"><a class="btn" href="#/songs/melody">🎹 Melody practice</a><a class="btn" href="#/songs/playalong">🎸 Chord play-along</a><a class="btn" href="#/songs/library">📚 Full song library</a></div></div>`}
function instVideos(T,I){T.innerHTML=`<div class="row"><div class="card grow"><h3>📺 Recommended video topics</h3>${ytList(I.yt)}</div>
  <div class="card grow"><h3>Lesson-by-lesson videos</h3>${ytList(['basic','inter','adv'].flatMap(k=>I.levels[k].map(L=>[`${LEVELS[k].n}: ${L.t}`,`${I.name} ${L.t} lesson`])))}</div></div><p class="hint" style="margin-top:10px">Links open YouTube search results in a new tab so you can choose a teacher whose style you like.</p>`}

/* ----- interactive tab ----- */
function instPlay(T,I){
  if(I.drums)return drumKit(T);
  if(I.voice)return voiceTools(T);
  if(I.id==='piano')return pianoTools(T);
  if(I.id==='flute')return fluteTools(T);
  T.innerHTML=`<div class="card" id="gjam"></div>${I.chords?`<div class="card"><h3>Chord chart — click to strum</h3><div class="chordgrid" id="cgrid"></div></div><div class="card" id="strum"></div>`:''}
   <div class="card"><h3>${I.fretless?'Fingerboard map (no frets — positions in semitones)':'Fretboard'} — click any note to hear it</h3><div id="fsel" class="row c" style="margin-bottom:10px"></div><div id="fb"></div></div>
   ${I.id==='bass'?`<div class="card"><h3>Bass patterns</h3><p class="hint">Root–5th–octave on A: ${ps('Play','A1:.5 E2:.5 A2:.5 E2:.5 A1:.5 E2:.5 A2:.5 E2:.5',100,'data-inst="bass"')} · Walking line C–F: ${ps('Play','C2 E2 G2 B1 A1 C2 E2 E2',120,'data-inst="bass"')}</p><a class="btn" href="#/tools/drums/rock">🥁 Jam with the drum machine</a></div>`:''}`;
  if(I.chords){const dict=I.chords==='guitar'?GUITAR_CHORDS:UKE_CHORDS;
    $('#cgrid').innerHTML=Object.entries(dict).map(([n,f])=>`<div class="cbox" data-c="${esc(n)}">${chordBox(n,f)}</div>`).join('');
    $$('#cgrid .cbox').forEach(b=>b.onclick=()=>{const ms=chordMidis(dict[b.dataset.c],I.strings);ms.forEach((m,k)=>playNote(m,2,k*.03,{inst:'guitar',vol:.25,hl:false}));fbApi.mark([],-1);fbApi.markCells(dict[b.dataset.c].map((f,s)=>[s,f]).filter(([,f])=>f>=0))});
    strumPlayer($('#strum'),I)}
  const fbApi=fretboard($('#fb'),I.strings,{frets:I.fretless?12:15,inst:I.sound});
  fretSelect($('#fsel'),fbApi);
  stringJam($('#gjam'),I,fbApi);
}
function fretSelect(el,api){
  el.innerHTML=`<label class="tog">Root <select id="fsRoot">${NAMES.map((n,i)=>`<option value="${i}" ${i===9?'selected':''}>${n}</option>`).join('')}</select></label>
   <label class="tog">Show <select id="fsType"><option value="">Nothing</option><option value="all">All notes</option><optgroup label="Scales">${Object.keys(SCALES).map(s=>`<option value="s:${s}" ${s==='Minor pentatonic'?'selected':''}>${s}</option>`).join('')}</optgroup><optgroup label="Chords">${Object.entries(CHORDS).map(([k,c])=>`<option value="c:${k}">${c.n}</option>`).join('')}</optgroup></select></label>
   <span class="hint">Gold = root.</span>`;
  const upd=()=>{const r=+$('#fsRoot').value,t=$('#fsType').value;if(!t)return api.mark([],-1);if(t==='all')return api.mark([...Array(12).keys()],-1);
    const iv=t.startsWith('s:')?SCALES[t.slice(2)]:CHORDS[t.slice(2)].iv;api.mark(iv.map(i=>(r+i)%12),r)};
  $('#fsRoot').onchange=$('#fsType').onchange=upd;upd();
}
function strumPlayer(el,I){
  const dict=I.chords==='guitar'?GUITAR_CHORDS:UKE_CHORDS,def=I.chords==='guitar'?['G','Em','C','D']:['C','Am','F','G'],names=Object.keys(dict);
  el.innerHTML=`<h3>🎶 Strumming trainer</h3><p class="hint">Pick 4 chords and a pattern. D = down-strum, U = up-strum, – = miss the strings (keep your hand moving!).</p>
  <div class="row c">${def.map((c,i)=>`<select data-sc="${i}">${names.map(n=>`<option ${n===c?'selected':''}>${n}</option>`).join('')}</select>`).join('')}
   <select id="spat">${STRUM_PATTERNS.map(([n,p],i)=>`<option value="${i}">${n} (${p})</option>`).join('')}</select>
   <label class="tog">Tempo <input type="range" id="sbpm" min="50" max="140" value="80"><b id="sbv">80</b></label><button class="btn primary" id="sgo">▶ Play</button></div>
  <div class="bars" id="sbars"></div><div class="chips" id="sslots" style="font-size:1.3rem;font-weight:800"></div>`;
  const chords=()=>$$('[data-sc]',el).map(s=>s.value);let pat=STRUM_PATTERNS[0][1];
  const draw=(bar=-1,slot=-1)=>{$('#sbars').innerHTML=chords().map((c,i)=>`<div class="bar${i===bar?' cur':''}">${c}</div>`).join('');$('#sslots').innerHTML=pat.split('').map((p,i)=>`<span class="chip${i===slot?' next':''}">${p}</span>`).join('')};
  $('#spat').onchange=e=>{pat=STRUM_PATTERNS[+e.target.value][1];draw()};$$('[data-sc]',el).forEach(s=>s.onchange=()=>draw());
  $('#sbpm').oninput=e=>$('#sbv').textContent=e.target.value;
  const L=looper(()=>60/+$('#sbpm').value/2,(i,w)=>{const len=pat.length,slot=i%len,bar=Math.floor(i/len)%4,p=pat[slot];
    const ms=chordMidis(dict[chords()[bar]],I.strings);
    if(p==='D')ms.forEach((m,k)=>playNote(m,.9,w+k*.012,{inst:'guitar',vol:.22,hl:false}));
    if(p==='U')ms.slice(-4).reverse().forEach((m,k)=>playNote(m,.6,w+k*.012,{inst:'guitar',vol:.14,hl:false}));
    if(slot%2===0)drum(slot===0?'accent':'click',w,.4);
    later(()=>draw(bar,slot),w*1000)});
  $('#sgo').onclick=()=>{if(L.running){L.stop();$('#sgo').textContent='▶ Play';draw()}else{L.start();$('#sgo').textContent='■ Stop'}};
  onLeave(()=>L.stop());draw();
}
function pianoTools(T){
  T.innerHTML=`<div class="row"><div class="card grow"><h3>Hand positions</h3><p class="hint" style="margin-bottom:10px">Highlights appear on the piano below.</p>
    <div class="row"><button class="btn" id="pp5">RH five-finger C position</button><button class="btn" id="ppL">LH five-finger C position</button><button class="btn" id="ppC">Chords: C – F – G (LH)</button><button class="btn" id="ppX">Clear</button></div>
    <h3 style="margin-top:18px">Scale fingering (C, G, D, A, E major)</h3><table class="simple"><tr><th>Hand</th><th>Fingering (1 octave)</th></tr><tr><td>Right</td><td>1 2 3 · 1 2 3 4 · 5</td></tr><tr><td>Left</td><td>5 4 3 2 1 · 3 2 1</td></tr></table>
    <p class="hint" style="margin-top:8px">F major RH: 1 2 3 4 · 1 2 3 4. Thumb passes under smoothly — keep the wrist level.</p></div>
   <div class="card grow"><h3>Practise with these tools</h3><div class="grid sm">
    <a class="tile" href="#/songs/melody"><span class="ic">⭐</span><b>Melody practice</b><small>Follow the glowing keys</small></a><a class="tile" href="#/theory/drill"><span class="ic">🎼</span><b>Note reading</b><small>Sight-reading speed</small></a>
    <a class="tile" href="#/tools/chords"><span class="ic">🎶</span><b>Chord finder</b><small>Any chord + inversions</small></a><a class="tile" href="#/tools/scales"><span class="ic">🪜</span><b>Scale explorer</b><small>All scales & modes</small></a>
    <a class="tile" href="#/songs/playalong"><span class="ic">🎸</span><b>Play-along</b><small>Accompany chord progressions</small></a><a class="tile" href="#/tools/freeplay"><span class="ic">🎙️</span><b>Record yourself</b><small>Free play & playback</small></a></div></div></div>`;
  $('#pp5').onclick=()=>{clearHl('hl');hl([60,62,64,65,67]);ps&&playSeq(parseSeq('C4:.5 D4:.5 E4:.5 F4:.5 G4:1'),.5)};
  $('#ppL').onclick=()=>{clearHl('hl');hl([48,50,52,53,55]);playSeq(parseSeq('C3:.5 D3:.5 E3:.5 F3:.5 G3:1'),.5)};
  $('#ppC').onclick=()=>{clearHl('hl');let t=0;[[48,52,55],[48,53,57],[47,50,55],[48,52,55]].forEach(c=>{later(()=>{clearHl('hl');hl(c)},t*1000);playChord(c,1,t);t+=1.1})};
  $('#ppX').onclick=()=>clearHl('hl');
}
function fluteTools(T){
  T.innerHTML=`<div class="row"><div class="card grow"><h3>First notes (left hand)</h3><table class="simple"><tr><th>Note</th><th>Fingers down</th><th>Hear</th></tr>
    <tr><td>B4</td><td>Left thumb (B key) + left index · right pinky on E♭ key</td><td>${ps('Play','B4:3',100,'data-inst="flute"')}</td></tr>
    <tr><td>A4</td><td>Left thumb + left index + middle · right pinky</td><td>${ps('Play','A4:3',100,'data-inst="flute"')}</td></tr>
    <tr><td>G4</td><td>Left thumb + left index + middle + ring · right pinky</td><td>${ps('Play','G4:3',100,'data-inst="flute"')}</td></tr>
    <tr><td>C5</td><td>Left index only · right pinky</td><td>${ps('Play','C5:3',100,'data-inst="flute"')}</td></tr></table>
    <p class="hint" style="margin-top:8px">Check a fingering chart video for the full range — see the Videos tab.</p>
    <h3 style="margin-top:16px">First tune: ${ps('B A G','B4 A4 G4:2 B4 A4 G4:2 G4:.5 G4:.5 G4:.5 G4:.5 A4:.5 A4:.5 A4:.5 A4:.5 B4 A4 G4:2',100,'data-inst="flute"')}</h3></div>
   <div class="card grow"><h3>🎯 Long-tone challenge</h3><p class="hint">Play one steady note into your microphone. We time how long you hold it in tune (±30 cents).</p>
    <div class="tuner"><div class="tnote" id="ltNote">–</div><div class="gauge" id="ltG"><div class="mid"></div><div class="needle"></div></div><h2 id="ltTime">0.0 s</h2><div class="hint">Best: <b id="ltBest">${(store.best.longtone||0).toFixed(1)}</b> s</div></div>
    <button class="btn primary" id="ltGo">🎙️ Start listening</button><p class="hint" id="ltErr"></p>
    <h3 style="margin-top:16px">Drone</h3><p class="hint">Hold a reference note to practise intonation against.</p><div class="chips">${['F4','G4','A4','Bb4','C5'].map(n=>`<button class="btn sm" data-drone="${n}">${n}</button>`).join('')}<button class="btn sm" id="dStop">■ Stop</button></div></div></div>`;
  $$('[data-drone]',T).forEach(b=>b.onclick=()=>{stopSound();playNote(toMidi(b.dataset.drone),30,0,{inst:'organ',vol:.25})});$('#dStop').onclick=stopSound;
  let stop=null,start=0,cur=null;onLeave(()=>stop?.());
  $('#ltGo').onclick=async()=>{if(stop){stop();stop=null;$('#ltGo').textContent='🎙️ Start listening';return}
    try{stop=await startPitch(f=>{if(f<0){cur=null;start=0;$('#ltNote').textContent='–';return}const{m,cents}=freqToNote(f);$('#ltNote').innerHTML=midiName(m)+` <small>${cents>0?'+':''}${cents}¢</small>`;setGauge($('#ltG'),cents);
      if(Math.abs(cents)<=30&&m===cur){const t=(performance.now()-start)/1000;$('#ltTime').textContent=t.toFixed(1)+' s';if(t>(store.best.longtone||0)){store.best.longtone=t;$('#ltBest').textContent=t.toFixed(1);persist()}}else{cur=m;start=performance.now()}});$('#ltGo').textContent='■ Stop';$('#ltErr').textContent=''}
    catch(e){$('#ltErr').textContent=micError(e)}};
}
function setGauge(g,c){c=Math.max(-50,Math.min(50,c));$('.needle',g).style.left=`calc(${50+c}% - 2px)`;g.classList.toggle('intune',Math.abs(c)<=5)}
function micError(e){return'⚠️ Microphone not available ('+(e.name||e.message)+'). Allow microphone access in your browser (click the 🔒/🎤 icon in the address bar). Chrome or Edge work best. If opened as a file and blocked, try another browser.'}

/* ----- drums ----- */
function drumKit(T){
  const PADS=[['Kick','kick','a'],['Snare','snare','s'],['Hi-hat','hat','d'],['Open hat','ohat','f'],['Clap','clap','g'],['Tom','tom','h'],['Crash','crash','j'],['Ride','ride','k']];
  T.innerHTML=`<div class="card"><h3>🥁 Virtual drum kit</h3><p class="hint">Click the pads or use keys <b>A S D F G H J K</b>.</p>
   <div class="grid sm" style="margin-top:12px">${PADS.map(([n,t,k])=>`<button class="tile" data-pad="${t}" style="text-align:center;padding:26px 10px"><b style="font-size:1.2rem">${n}</b><small>key ${k.toUpperCase()}</small></button>`).join('')}</div></div>
   <div class="card"><h3>Rudiments — the alphabet of drumming</h3><table class="simple"><tr><th>Rudiment</th><th>Sticking</th><th>Tip</th><th></th></tr>${RUDIMENTS.map(([n,s,d],i)=>`<tr><td><b>${n}</b></td><td><code>${s}</code></td><td class="hint">${d}</td><td><button class="btn sm" data-rud="${i}">▶</button></td></tr>`).join('')}</table>
   <p class="hint" style="margin-top:8px">Capital = main stroke, small letter = quiet grace note. Practise at 60 BPM, then speed up gradually.</p></div>
   <div class="card"><h3>Grooves to learn</h3><div class="chips">${Object.entries(DRUM_PRESETS).map(([k,p])=>`<a class="btn sm" href="#/tools/drums/${k}">${p.name}</a>`).join('')}</div></div>`;
  const hit=t=>{drum(t);const b=$(`[data-pad="${t}"]`,T);b.style.borderColor='var(--accent2)';later(()=>b.style.borderColor='',120)};
  $$('[data-pad]',T).forEach(b=>b.addEventListener('pointerdown',()=>hit(b.dataset.pad)));
  keyOverride=ch=>{const p=PADS.find(x=>x[2]===ch);if(p){hit(p[1]);return true}return false};
  $$('[data-rud]',T).forEach(b=>b.onclick=()=>{const toks=RUDIMENTS[+b.dataset.rud][1].split(/\s+/);let t=0;const step=60/90/2;
    toks.forEach(k=>{const graces=k.length-1;for(let g=0;g<graces;g++)drum('snare',t-(graces-g)*.035,.25);drum('snare',t,1);t+=step})});
}
/* ----- voice ----- */
function voiceTools(T){
  const PAT={'5-note scale':[0,2,4,5,7,5,4,2,0],'Arpeggio 1-3-5-8':[0,4,7,12,7,4,0],'Octave scale':[0,2,4,5,7,9,11,12,11,9,7,5,4,2,0],'Thirds (1-3-2-4-3-5…)':[0,4,2,5,4,7,5,4,2,0],'Siren 1-5-8':[0,7,12,7,0]};
  T.innerHTML=`<div class="row"><div class="card grow"><h3>🔥 Warm-up player</h3><p class="hint">Sing along on "ma", "nee", a lip trill or a hum. Each repetition moves up (or down) a semitone.</p>
    <div class="row c" style="margin:12px 0"><select id="vPat">${Object.keys(PAT).map(p=>`<option>${p}</option>`).join('')}</select>
    <label class="tog">Start <select id="vStart">${[48,50,52,53,55,57,59,60,62,64,65,67].map(m=>`<option value="${m}" ${m===55?'selected':''}>${midiName(m)}</option>`).join('')}</select></label>
    <label class="tog">Steps <input type="number" id="vReps" value="5" min="1" max="12" style="width:60px"></label><select id="vDir"><option value="1">Going up</option><option value="-1">Going down</option></select>
    <button class="btn primary" id="vGo">▶ Start</button><button class="btn" onclick="stopSound()">■</button></div>
    <h3 style="margin-top:14px">Voice types</h3><table class="simple">${VOICE_TYPES.map(v=>`<tr><td><b>${v[0]}</b></td><td>${v[1]}</td><td class="hint">${v[2]}</td></tr>`).join('')}</table></div>
   <div class="card grow"><h3>🎯 Pitch match</h3><p class="hint">Press "Play target", hum/sing it back. Hold within ±25 cents for 1 second to score.</p>
    <div class="row c" style="margin:10px 0"><label class="tog">Range <select id="pmR"><option value="48,64">Low (C3–E4)</option><option value="55,72" selected>Middle (G3–C5)</option><option value="60,79">High (C4–G5)</option></select></label><button class="btn" id="pmPlay">🔊 Play target</button><button class="btn primary" id="pmGo">🎙️ Start listening</button></div>
    <div class="tuner"><div class="hint">Target: <b id="pmT" style="font-size:1.3rem;color:var(--gold)">–</b></div><div class="tnote" id="pmN">–</div><div class="gauge" id="pmG"><div class="mid"></div><div class="needle"></div></div><div class="feedback" id="pmFb"></div><div class="hint">Matched: <b id="pmS">0</b></div></div>
    <h3>📏 Range finder</h3><p class="hint">While listening, sing your lowest and highest comfortable notes.</p><p>Lowest: <b id="rLo">–</b> · Highest: <b id="rHi">–</b> <button class="btn sm" id="rReset">Reset</button></p><p class="hint" id="rType"></p><p class="hint" id="pmErr"></p></div></div>`;
  $('#vGo').onclick=()=>{stopSound();const pat=PAT[$('#vPat').value],st=+$('#vStart').value,reps=+$('#vReps').value,dir=+$('#vDir').value;let t=0;
    for(let r=0;r<reps;r++){const root=st+r*dir;playChord([root,root+4,root+7],.8,t,{inst:'piano',vol:.2});t+=1;pat.forEach(i=>{playNote(root+i,.42,t,{inst:'piano'});t+=.42});t+=.6}};
  let target=null,stop=null,okSince=0,score=0,lo=null,hi=null,stab=[];onLeave(()=>stop?.());
  const newT=()=>{const[a,b]=$('#pmR').value.split(',').map(Number);target=rand(a,b);$('#pmT').textContent=midiName(target);playNote(target,1.6,0,{inst:'piano'})};
  $('#pmPlay').onclick=()=>{if(target==null)newT();else playNote(target,1.6,0,{inst:'piano'})};
  $('#rReset').onclick=()=>{lo=hi=null;$('#rLo').textContent=$('#rHi').textContent='–';$('#rType').textContent=''};
  $('#pmGo').onclick=async()=>{if(stop){stop();stop=null;$('#pmGo').textContent='🎙️ Start listening';return}if(target==null)newT();
    try{stop=await startPitch(f=>{if(f<0){okSince=0;$('#pmN').textContent='–';stab=[];return}
      const n=12*Math.log2(f/store.settings.a4)+69,m=Math.round(n);$('#pmN').innerHTML=midiName(m)+` <small>${Math.round(f)} Hz</small>`;
      const diff=(n-target)*100;setGauge($('#pmG'),diff);
      if(Math.abs(diff)<=25){if(!okSince)okSince=performance.now();if(performance.now()-okSince>1000){score++;$('#pmS').textContent=score;$('#pmFb').textContent='✅ Matched '+midiName(target)+'!';$('#pmFb').className='feedback good';addXP(3);okSince=0;later(newT,700)}}
      else{okSince=0;$('#pmFb').textContent=diff>0?'⬇ A little lower':'⬆ A little higher';$('#pmFb').className='feedback'}
      stab.push(m);if(stab.length>6)stab.shift();if(stab.length===6&&stab.every(x=>x===m)){if(lo==null||m<lo)lo=m;if(hi==null||m>hi)hi=m;$('#rLo').textContent=midiName(lo);$('#rHi').textContent=midiName(hi);
        const mid=(lo+hi)/2;$('#rType').textContent=hi-lo<7?'Keep singing to measure more of your range…':`Your middle is around ${midiName(Math.round(mid))}. ${mid<52?'Likely bass/baritone.':mid<57?'Likely baritone/tenor.':mid<62?'Likely tenor/alto.':mid<66?'Likely alto/mezzo-soprano.':'Likely soprano.'} (A teacher can confirm by tone and comfort, not just range.)`}});
      $('#pmGo').textContent='■ Stop';$('#pmErr').textContent=''}catch(e){$('#pmErr').textContent=micError(e)}};
}

/* ======================= PROGRESS ======================= */
VIEWS.progress=el=>{
  setCrumbs([['My Progress','progress']]);
  const days=[...Array(14)].map((_,i)=>{const d=new Date(Date.now()-(13-i)*864e5).toISOString().slice(0,10);return[d,Math.round((store.time[d]||0)/60)]});
  const max=Math.max(10,...days.map(d=>d[1]));
  const ear=EAR_MODES.map(m=>{const s=store.ear[m.id]||{c:0,t:0};return[m,s]});
  el.innerHTML=`<h1>📈 My Progress</h1><p class="sub">Level ${Math.floor(store.xp/150)+1} · ${store.xp} XP · 🔥 ${store.streak.count||0}-day streak</p>
  <div class="row"><div class="card grow"><h3>Practice minutes — last 14 days</h3>
    <div style="display:flex;align-items:flex-end;gap:6px;height:160px;margin-top:14px">${days.map(([d,m])=>`<div style="flex:1;text-align:center"><div title="${d}: ${m} min" style="height:${m/max*130}px;min-height:2px;background:linear-gradient(var(--accent2),var(--accent));border-radius:6px 6px 0 0"></div><small class="hint">${d.slice(8)}</small></div>`).join('')}</div>
    <p class="hint" style="margin-top:8px">Time is counted automatically while you’re actively using Melodia.</p></div>
   <div class="card grow"><h3>Theory</h3>${['basic','inter','adv'].map(k=>{const ls=LESSONS.filter(l=>l.level===k),d=ls.filter(l=>store.lessons[l.id]).length;return`<div style="margin:10px 0">${lvBadge(k)} <div class="pathbar"><div class="progress"><i style="width:${d/ls.length*100}%"></i></div>${d}/${ls.length}</div></div>`}).join('')}
    <h3 style="margin-top:16px">Instruments</h3>${INSTRUMENTS.map(i=>{const[a,b]=instProgress(i);return`<div class="pathbar" style="margin:6px 0"><span style="width:130px">${i.icon} ${i.name}</span><div class="progress"><i style="width:${a/b*100}%"></i></div>${a}/${b}</div>`}).join('')}</div></div>
  <div class="row" style="margin-top:18px"><div class="card grow"><h3>Ear training accuracy</h3><table class="simple">${ear.map(([m,s])=>`<tr><td>${m.icon} ${m.name}</td><td>${s.c}/${s.t}</td><td>${s.t?Math.round(s.c/s.t*100)+'%':'–'}</td></tr>`).join('')}</table></div>
   <div class="card grow"><h3>Songs completed</h3><div class="chips">${MELODIES.map((m,i)=>store.songs[i]?`<span class="chip done">✓ ${esc(m.name)}</span>`:'').join('')||'<span class="hint">None yet — try Songs → Melody practice.</span>'}</div>
    <h3 style="margin-top:18px">📝 Practice journal</h3><div class="row c"><select id="jI">${INSTRUMENTS.map(i=>`<option>${i.name}</option>`).join('')}</select><input type="number" id="jM" value="20" min="1" style="width:70px"> min<input type="text" id="jN" placeholder="What did you work on?" style="flex:1;min-width:160px"><button class="btn primary" id="jAdd">Log</button></div>
    <table class="simple" style="margin-top:10px">${store.log.slice(-8).reverse().map(l=>`<tr><td class="hint">${l.d}</td><td>${esc(l.i)}</td><td>${l.m} min</td><td>${esc(l.n)}</td></tr>`).join('')}</table></div></div>
  <div style="margin-top:24px"><button class="btn" id="resetAll">⚠️ Reset all progress</button></div>`;
  $('#jAdd').onclick=()=>{store.log.push({d:today(),i:$('#jI').value,m:+$('#jM').value||0,n:$('#jN').value});const t=today();store.time[t]=(store.time[t]||0)+(+$('#jM').value||0)*60;addXP(5,'Session logged');route()};
  $('#resetAll').onclick=()=>{if(confirm('Reset ALL progress, XP and settings? This cannot be undone.')){localStorage.removeItem('melodia2');localStorage.removeItem('melodia');location.reload()}};
};
