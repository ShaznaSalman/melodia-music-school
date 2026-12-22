/* =========================================================
   VIEWS: Ear training, Songs, Tools
   ========================================================= */

/* ======================= EAR TRAINING ======================= */
const EAR_MODES=[
 {id:'intervals',icon:'↕️',name:'Intervals',d:'Hear two notes and name the distance between them.'},
 {id:'chords',icon:'🎶',name:'Chord qualities',d:'Major, minor, diminished, augmented, 7ths and suspended chords.'},
 {id:'scales',icon:'🪜',name:'Scales & modes',d:'Recognise major, minor, pentatonic, blues and the modes.'},
 {id:'progressions',icon:'🔁',name:'Chord progressions',d:'Identify common progressions by ear in any key.'},
 {id:'melody',icon:'🎹',name:'Melody echo',d:'Listen to a short melody and play it back on the piano.'},
 {id:'noteid',icon:'🎯',name:'Note identification',d:'Name single notes — relative pitch with a reference, or absolute.'},
 {id:'rhythm',icon:'🥁',name:'Rhythm dictation',d:'Hear a one-bar rhythm and pick the matching notation.'}
];
const INTERVALS=[
 {n:'Minor 2nd',s:1,l:3,h:'Jaws theme'},{n:'Major 2nd',s:2,l:2,h:'Happy Birthday (“Hap-py”)'},{n:'Minor 3rd',s:3,l:2,h:'Greensleeves (opening)'},{n:'Major 3rd',s:4,l:1,h:'When the Saints Go Marching In'},
 {n:'Perfect 4th',s:5,l:1,h:'Here Comes the Bride'},{n:'Tritone',s:6,l:3,h:'The Simpsons theme'},{n:'Perfect 5th',s:7,l:1,h:'Twinkle Twinkle (“twin-kle”)'},{n:'Minor 6th',s:8,l:3,h:'The Entertainer (opening leap)'},
 {n:'Major 6th',s:9,l:2,h:'My Bonnie Lies Over the Ocean'},{n:'Minor 7th',s:10,l:2,h:'Original Star Trek theme'},{n:'Major 7th',s:11,l:3,h:'Take On Me (chorus leap)'},{n:'Octave',s:12,l:1,h:'Somewhere Over the Rainbow'}];
const EAR_CHORDS=[['Major','',1],['Minor','m',1],['Diminished','dim',2],['Augmented','aug',2],['Major 7th','maj7',3],['Dominant 7th','7',3],['Minor 7th','m7',3],['Half-diminished','m7b5',4],['Diminished 7th','dim7',4],['Sus2','sus2',4],['Sus4','sus4',4]];
const EAR_SCALES=[['Major','Major (Ionian)',1],['Natural minor','Natural minor (Aeolian)',1],['Harmonic minor','Harmonic minor',2],['Major pentatonic','Major pentatonic',2],['Minor pentatonic','Minor pentatonic',2],['Blues','Blues',2],
 ['Dorian','Dorian',3],['Phrygian','Phrygian',3],['Lydian','Lydian',3],['Mixolydian','Mixolydian',3],['Melodic minor','Melodic minor',3],['Locrian','Locrian',3]];
const EAR_PROGS=[['I – IV – V – I',['C','F','G','C'],1],['I – V – vi – IV',['C','G','Am','F'],1],['vi – IV – I – V',['Am','F','C','G'],2],['I – vi – IV – V',['C','Am','F','G'],2],['I – IV – I – V',['C','F','C','G'],2],
 ['ii7 – V7 – Imaj7',['Dm7','G7','Cmaj7','Cmaj7'],3],['I – ♭VII – IV – I',['C','Bb','F','C'],3],['i – ♭VII – ♭VI – V',['Am','G','F','E'],3],['I – iii – IV – V',['C','Em','F','G'],3]];
function transposeChord(n,k){const m=/^([A-G][b#]?)(.*)$/.exec(n);return NAMES[(toMidi(m[1]+'4')+k)%12]+m[2]}
function earStat(id,ok){const s=store.ear[id]=store.ear[id]||{c:0,t:0};s.t++;if(ok)s.c++;persist();return s}

function earCfg(id){
  return{
    intervals:{levels:['Easy — 4 intervals','Medium — 8 intervals','Hard — all 12'],extra:`<label class="tog">Style <select id="eDir"><option value="up">Ascending</option><option value="down">Descending</option><option value="harm">Harmonic (together)</option><option value="mix">Mixed</option></select></label>`,
      gen(l){const pool=INTERVALS.filter(i=>i.l<=l),iv=pick(pool),root=rand(55,70);let dir=$('#eDir').value;if(dir==='mix')dir=pick(['up','down','harm']);
        return{opts:pool.map(i=>i.n),ans:iv.n,hint:'🎵 Reference song: '+iv.h,play(){dir==='harm'?(playNote(root,1.4),playNote(root+iv.s,1.4)):dir==='up'?(playNote(root,1),playNote(root+iv.s,1.1,.7)):(playNote(root+iv.s,1),playNote(root,1.1,.7))}}}},
    chords:{levels:['Easy — major / minor','Medium — + dim / aug','Hard — + 7th chords','Expert — + ø7, °7, sus'],extra:`<label class="tog"><input type="checkbox" id="eArp" checked> Also arpeggiate</label>`,
      gen(l){const pool=EAR_CHORDS.filter(c=>c[2]<=l),c=pick(pool),root=rand(50,62),ms=[root-12,...CHORDS[c[1]].iv.map(i=>root+i)];
        return{opts:pool.map(c=>c[0]),ans:c[0],hint:`${NAMES[root%12]}${c[1]} — ${CHORDS[c[1]].iv.join('-')} semitones from root`,play(){playChord(ms,1.6,0,{strum:.01});if($('#eArp')?.checked)ms.slice(1).forEach((m,i)=>playNote(m,.6,1.7+i*.3))}}}},
    scales:{levels:['Easy — major / minor','Medium — + pentatonic, blues, harmonic','Hard — modes'],extra:'',
      gen(l){const pool=EAR_SCALES.filter(s=>s[2]<=l),s=pick(pool),root=rand(55,62),iv=SCALES[s[1]],seq=[...iv,12,...[...iv].reverse()];
        return{opts:pool.map(s=>s[0]),ans:s[0],hint:'Formula: '+iv.join(' '),play(){seq.forEach((i,k)=>playNote(root+i,.35,k*.28))}}}},
    progressions:{levels:['Easy — 2 progressions','Medium — 5 progressions','Hard — all 9'],extra:`<label class="tog"><input type="checkbox" id="eCkey" checked> Always in C</label>`,
      gen(l){const pool=EAR_PROGS.filter(p=>p[2]<=l),p=pick(pool),k=$('#eCkey').checked?0:rand(0,11),ch=p[1].map(c=>transposeChord(c,k));
        return{opts:pool.map(p=>p[0]),ans:p[0],hint:'Chords: '+ch.join(' – '),play(){ch.forEach((c,i)=>playChord(chordToMidis(c),1.05,i*1.15,{strum:.01}))}}}},
    noteid:{levels:['Easy — white keys, C reference','Medium — all 12, C reference','Hard — no reference (absolute pitch)'],extra:'',
      gen(l){const pool=l===1?[0,2,4,5,7,9,11]:[...Array(12).keys()],pc=pick(pool),m=60+pc+(l===3?pick([-12,0,12]):0);
        return{opts:pool.map(p=>NAMES[p]),ans:NAMES[pc],hint:'It was '+midiName(m),play(){if(l<3){playNote(60,.8,0,{hl:false});playNote(m,1.2,1,{hl:false})}else playNote(m,1.3,0,{hl:false})},pc}}},
    rhythm:{levels:['Easy — quarters, halves, eighths','Medium — + dotted & rests','Hard — + 16ths & triplets'],extra:'',gen:genRhythm}
  }[id];
}
/* rhythm dictation */
const RCELLS=[[[1],'♩',1],[[2],'𝅗𝅥',1],[[.5,.5],'♫',1],[[1.5,.5],'♩.♪',2],[['r1'],'𝄽',2],[[.25,.25,.25,.25],'𝅘𝅥𝅯𝅘𝅥𝅯𝅘𝅥𝅯𝅘𝅥𝅯',3],[[.75,.25],'♪.𝅘𝅥𝅯',3],[[1/3,1/3,1/3],'³♪♪♪',3],[[.5,'r.5'],'♪𝄾',2]];
const cellLen=c=>c[0].reduce((a,x)=>a+(typeof x==='string'?parseFloat(x.slice(1)):x),0);
function makeBar(l){const pool=RCELLS.filter(c=>c[2]<=l);let left=4,bar=[];while(left>0){const ok=pool.filter(c=>cellLen(c)<=left+1e-6);const c=pick(ok);bar.push(c);left-=cellLen(c)}return bar}
function genRhythm(l){
  const bar=makeBar(l),label=b=>b.map(c=>c[1]).join('  '),ans=label(bar),opts=new Set([ans]);let guard=0;while(opts.size<3&&guard++<50)opts.add(label(makeBar(l)));
  return{opts:shuffle([...opts]),ans,hint:'Count: '+bar.map(c=>c[1]).join(' | '),play(){const b=60/80;for(let i=0;i<4;i++)drum(i?'click':'accent',i*b,.6);let t=4*b;
    bar.forEach(c=>c[0].forEach(x=>{if(typeof x==='string'){t+=parseFloat(x.slice(1))*b;return}playNote(72,.15,t,{inst:'synth',vol:.25,hl:false});t+=x*b}));for(let i=0;i<4;i++)drum('hat',4*b+i*b,.5)}};
}
/* melody echo */
function melodyEcho(el,M){
  const st={len:3,seq:[],idx:0,ready:false,streak:0};const sv=store.ear.melody||{c:0,t:0};
  el.innerHTML=`<h1>${M.icon} ${M.name}</h1><p class="sub">Listen, then play the melody back on the piano (mouse or keyboard). It always starts on the highlighted note.</p><div class="card">
   <div class="row c"><label class="tog">Length <select id="mLen"><option>3</option><option selected>4</option><option>5</option><option>6</option><option>8</option></select></label>
   <label class="tog">Notes <select id="mPool"><option value="5">C D E F G (5-finger)</option><option value="8">C major scale</option><option value="pent">Pentatonic</option><option value="chrom">Chromatic (hard)</option></select></label>
   <button class="btn primary" id="mNew">▶ New melody</button><button class="btn" id="mRep">🔁 Replay</button></div>
   <div class="chips" id="mChips" style="margin:18px 0;font-size:1.2rem"></div><div class="feedback" id="mFb">Press “New melody”.</div>
   <div class="stat"><div><b id="mC">${sv.c}</b>Melodies correct</div><div><b id="mT">${sv.t}</b>Attempts</div><div><b id="mS">0</b>Streak</div></div></div>`;
  const pools={'5':[60,62,64,65,67],'8':[60,62,64,65,67,69,71,72],pent:[60,62,64,67,69,72],chrom:[...Array(13)].map((_,i)=>60+i)};
  const play=()=>{st.ready=false;clearHl('root');hl([st.seq[0]],'root');st.seq.forEach((m,i)=>playNote(m,.5,i*.55));later(()=>{st.ready=true;$('#mFb').textContent='Your turn — play it back!';$('#mFb').className='feedback'},st.seq.length*550)};
  const chips=()=>$('#mChips').innerHTML=st.seq.map((m,i)=>`<span class="chip${i<st.idx?' done':''}">${i<st.idx?pcName(m):'?'}</span>`).join('');
  const nw=()=>{const pool=pools[$('#mPool').value],len=+$('#mLen').value;let cur=pick(pool);st.seq=[cur];
    for(let i=1;i<len;i++){const ix=pool.indexOf(cur),j=Math.max(0,Math.min(pool.length-1,ix+pick([-2,-1,-1,1,1,2,3,-3])));cur=pool[j];st.seq.push(cur)}st.idx=0;chips();play()};
  $('#mNew').onclick=nw;$('#mRep').onclick=()=>{if(st.seq.length){st.idx=0;chips();play()}};spaceHandler=()=>$('#mRep').click();
  noteHandler=m=>{if(!st.ready||!st.seq.length)return;if(m===st.seq[st.idx]){st.idx++;chips();if(st.idx===st.seq.length){st.ready=false;st.streak++;const s=earStat('melody',true);
      $('#mFb').textContent='✅ Perfect!';$('#mFb').className='feedback good';addXP(4+st.seq.length);$('#mC').textContent=s.c;$('#mT').textContent=s.t;$('#mS').textContent=st.streak;later(nw,1500)}}
    else{markWrong(m);st.streak=0;const s=earStat('melody',false);$('#mT').textContent=s.t;$('#mS').textContent=0;$('#mFb').textContent='❌ Wrong note — listen again';$('#mFb').className='feedback bad';st.idx=0;chips();later(play,800)}};
  onLeave(()=>clearHl('root'));
}

function songPlayalong(T){
  T.innerHTML=`<div class="row"><div class="card grow" style="max-width:380px"><h3>Choose a progression</h3><div class="chips" id="paList" style="flex-direction:column;align-items:stretch">${PLAYALONGS.map((p,i)=>`<button class="chip" data-pa="${i}" style="text-align:left">${esc(p.name)} <span class="hint">· ${p.key}</span></button>`).join('')}</div></div>
   <div class="card grow"><div class="row c"><label class="tog">Chord charts for <select id="paI"><option value="guitar">Guitar</option><option value="ukulele">Ukulele</option><option value="piano">Piano</option></select></label>
     <label class="tog">Tempo <input type="range" id="paT" min="50" max="160" value="90"><b id="paTv">90</b></label><label class="tog"><input type="checkbox" id="paD" checked> Drums</label><label class="tog"><input type="checkbox" id="paC" checked> Play chords</label>
     <button class="btn primary" id="paGo">▶ Play</button></div>
     <h2 id="paName" style="margin-top:12px"></h2><p class="hint" id="paNote"></p><div class="bars" id="paBars"></div>
     <div class="row c"><div style="text-align:center"><div class="hint">NOW</div><div id="paNow" style="width:170px"></div></div><div style="text-align:center;opacity:.6"><div class="hint">NEXT</div><div id="paNext" style="width:130px"></div></div><div class="grow hint" id="paTip">Strum on each beat, or try the patterns from the guitar/ukulele pages. Solo over it using the scales in the Scale Explorer.</div></div></div></div>`;
  let P=PLAYALONGS[0];const L=looper(()=>60/+$('#paT').value,(i,w)=>{const bar=Math.floor(i/P.beats)%P.bars.length,beat=i%P.beats,inst=$('#paI').value;
      if($('#paD').checked){if(P.beats===3){drum(beat===0?'kick':'hat',w);if(beat)drum('snare',w,.3)}else{drum('hat',w,.6);if(beat%2===0)drum('kick',w);else drum('snare',w,.8)}}
      if($('#paC').checked&&beat===0){const ms=chordVoicing(P.bars[bar],inst==='piano'?'piano':inst);playChord(ms,P.beats*60/+$('#paT').value*.95,w,{inst:inst==='piano'?'piano':'guitar',vol:.22,hl:false,strum:inst==='piano'?.01:.025})}
      if(beat===0)later(()=>show(bar),w*1000)});
  const diag=(name,inst)=>{const d=inst==='guitar'?GUITAR_CHORDS:inst==='ukulele'?UKE_CHORDS:null;return d&&d[name]?`<div class="cbox">${chordBox(name,d[name])}</div>`:`<div class="cbox" style="padding:20px 6px"><b style="font-size:1.6rem">${esc(name)}</b><div style="font-size:.8rem;margin-top:6px">${chordToMidis(name).slice(1).map(m=>pcName(m)).join(' ')}</div></div>`};
  const show=bar=>{const inst=$('#paI').value;$$('#paBars .bar').forEach((b,i)=>b.classList.toggle('cur',i===bar));$('#paNow').innerHTML=diag(P.bars[Math.max(0,bar)],inst);$('#paNext').innerHTML=diag(P.bars[(Math.max(0,bar)+1)%P.bars.length],inst);
    if(inst==='piano'){clearHl('hl');hl(chordToMidis(P.bars[Math.max(0,bar)]).slice(1))}};
  const sel=i=>{P=PLAYALONGS[i];$$('#paList .chip').forEach((c,j)=>c.classList.toggle('on',j===i));$('#paName').textContent=P.name;$('#paNote').textContent=(P.note||'')+` · ${P.beats}/4 time`;
    $('#paT').value=P.bpm;$('#paTv').textContent=P.bpm;$('#paBars').innerHTML=P.bars.map(b=>`<div class="bar">${b}</div>`).join('');show(0)};
  $$('[data-pa]').forEach(b=>b.onclick=()=>sel(+b.dataset.pa));$('#paI').onchange=()=>show(0);$('#paT').oninput=e=>$('#paTv').textContent=e.target.value;
  $('#paGo').onclick=()=>{if(L.running){L.stop();$('#paGo').textContent='▶ Play'}else{L.start();$('#paGo').textContent='■ Stop'}};
  onLeave(()=>{L.stop();clearHl('hl')});sel(0);
}
function songLibrary(T){
  T.innerHTML=`<div class="row c" style="margin-bottom:14px"><input type="text" id="lbQ" placeholder="🔍 Search songs…" style="flex:1;min-width:200px"><select id="lbI"><option value="">All instruments</option>${INSTRUMENTS.map(i=>`<option value="${i.id}">${i.icon} ${i.name}</option>`).join('')}</select><select id="lbL"><option value="">All levels</option><option value="basic">Basic</option><option value="inter">Intermediate</option><option value="adv">Advanced</option></select></div>
   <div id="lbOut"></div><p class="hint" style="margin-top:12px">Links search YouTube for tutorials. Melodia teaches the theory & technique; the videos show song-specific parts.</p>`;
  const draw=()=>{const q=$('#lbQ').value.toLowerCase(),fi=$('#lbI').value,fl=$('#lbL').value;
    $('#lbOut').innerHTML=INSTRUMENTS.filter(i=>!fi||i.id===fi).map(i=>{const ss=i.songs.filter(s=>(!fl||s[1]===fl)&&(!q||s[0].toLowerCase().includes(q)));return ss.length?`<h3 style="margin:16px 0 8px">${i.icon} ${i.name}</h3><div class="grid sm">${ss.map(([n,l])=>`<a class="yt" href="${ytUrl(n+' '+(i.id==='voice'?'singing lesson':i.name+' tutorial'))}" target="_blank" rel="noopener">${esc(n)} <span class="badge ${LEVELS[l].c}" style="margin-left:auto">${LEVELS[l].n}</span></a>`).join('')}</div>`:''}).join('')||'<p class="hint">No songs match.</p>'};
  $('#lbQ').oninput=$('#lbI').onchange=$('#lbL').onchange=draw;draw();
}

/* ======================= TOOLS ======================= */
const TOOLS=[
 {id:'tuner',icon:'🎚️',name:'Tuner',d:'Microphone tuner + reference tones for every instrument'},
 {id:'metronome',icon:'⏱️',name:'Metronome',d:'Subdivisions, tap tempo, speed trainer & rhythm scoring'},
 {id:'drums',icon:'🥁',name:'Drum Machine',d:'16-step sequencer with groove presets'},
 {id:'scales',icon:'🪜',name:'Scale Explorer',d:'Every scale & mode on piano and fretboard'},
 {id:'chords',icon:'🎶',name:'Chord Finder',d:'Build any chord — or identify one you play'},
 {id:'circle',icon:'⭕',name:'Circle of Fifths',d:'Keys, signatures and diatonic chords'},
 {id:'freeplay',icon:'🎙️',name:'Free Play & Record',d:'Record yourself and play it back'}
];
/* ----- metronome ----- */
function toolMetronome(el){
  const S={bpm:90,beats:4,sub:1,times:[],p:0,g:0,m:0,sum:0,n:0,bars:0};
  el.innerHTML=`<h1>⏱️ Metronome & Rhythm Trainer</h1><p class="sub">Keep steady time. Tap along with <kbd>Space</kbd>, the pad or any piano key — you’ll get scored on accuracy.</p>
  <div class="card"><div class="row c"><button class="btn primary" id="mGo" style="font-size:1.1rem;padding:12px 22px">▶ Start</button>
    <button class="btn" id="mMinus">−</button><input type="range" id="mBpm" min="30" max="240" value="90" style="width:220px"><button class="btn" id="mPlus">+</button><b style="font-size:1.6rem" id="mBv">90</b> BPM <span class="hint" id="mTerm"></span><button class="btn" id="mTap">👆 Tap tempo</button></div>
   <div class="row c" style="margin-top:14px"><label class="tog">Time <select id="mSig"><option value="2">2/4</option><option value="3">3/4</option><option value="4" selected>4/4</option><option value="5">5/4</option><option value="6">6/8</option><option value="7">7/8</option></select></label>
    <label class="tog">Subdivide <select id="mSub"><option value="1">None</option><option value="2">8th notes</option><option value="3">Triplets</option><option value="4">16th notes</option></select></label>
    <label class="tog">Sound <select id="mSnd"><option value="click">Click</option><option value="wood">Woodblock</option><option value="drum">Drums</option></select></label></div>
   <div class="row c" style="margin-top:14px"><label class="tog"><input type="checkbox" id="mTr"> Speed trainer: +<input type="number" id="mInc" value="5" min="1" max="20" style="width:55px"> BPM every <input type="number" id="mEv" value="4" min="1" max="16" style="width:55px"> bars, up to <input type="number" id="mMax" value="140" style="width:65px"></label></div>
   <div class="beats" id="mBeats"></div><div class="tapzone" id="mPad">TAP HERE (or Space)</div><div class="feedback" id="mFb"></div>
   <div class="stat"><div><b id="mP">0</b>Perfect (±40ms)</div><div><b id="mG">0</b>Good (±90ms)</div><div><b id="mM">0</b>Off</div><div><b id="mA">–</b>Avg. offset</div></div></div>`;
  const term=b=>b<60?'Largo':b<76?'Adagio':b<108?'Andante':b<120?'Moderato':b<156?'Allegro':b<176?'Vivace':'Presto';
  const setBpm=b=>{S.bpm=Math.max(30,Math.min(240,Math.round(b)));$('#mBpm').value=S.bpm;$('#mBv').textContent=S.bpm;$('#mTerm').textContent=term(S.bpm)};
  const accents=()=>({6:[0,3],7:[0,2,4],5:[0,3]}[S.beats]||[0]);
  const drawBeats=()=>$('#mBeats').innerHTML=Array.from({length:S.beats},(_,i)=>`<div class="beat${accents().includes(i)?' first':''}"></div>`).join('');
  const L=looper(i=>60/S.bpm/S.sub,(i,w)=>{const sub=i%S.sub,beat=Math.floor(i/S.sub)%S.beats,snd=$('#mSnd').value;
    if(sub===0){const acc=beat===0,sec=accents().includes(beat);S.times.push(ctx.currentTime+w);if(S.times.length>8)S.times.shift();
      if(snd==='drum'){drum(acc?'kick':sec?'kick':'hat',w);if(!acc&&beat%2===1)drum('snare',w,.6)}else if(snd==='wood')drum('rim',w,acc?1.3:sec?1:.7);else drum(acc?'accent':'click',w,sec&&!acc?.9:acc?1:.7);
      later(()=>$$('#mBeats .beat').forEach((b,j)=>b.classList.toggle('on',j===beat)),w*1000);
      if(beat===0&&i>0&&$('#mTr').checked){S.bars++;if(S.bars%(+$('#mEv').value||4)===0&&S.bpm<(+$('#mMax').value||140))later(()=>setBpm(S.bpm+(+$('#mInc').value||5)),w*1000)}}
    else drum(snd==='drum'?'hat':'click',w,.3)});
  const tap=()=>{const z=$('#mPad');z.classList.add('hit');later(()=>z.classList.remove('hit'),90);if(!L.running){$('#mFb').textContent='Start the metronome first!';return}
    const now=ctx.currentTime;let best=Infinity;S.times.forEach(t=>{const d=(now-t)*1000;if(Math.abs(d)<Math.abs(best))best=d});if(Math.abs(best)>60000/S.bpm/2)return;
    S.sum+=best;S.n++;const ab=Math.abs(best),fb=$('#mFb');
    if(ab<40){S.p++;fb.textContent='🎯 Perfect!';fb.className='feedback good';if(S.p%16===0)addXP(8,'Rock-solid timing!')}else if(ab<90){S.g++;fb.textContent=best<0?'👍 Good — slightly early':'👍 Good — slightly late';fb.className='feedback'}else{S.m++;fb.textContent=best<0?'⏪ Early':'⏩ Late';fb.className='feedback bad'}
    $('#mP').textContent=S.p;$('#mG').textContent=S.g;$('#mM').textContent=S.m;const a=Math.round(S.sum/S.n);$('#mA').textContent=(a>0?'+':'')+a+' ms'};
  let taps=[];$('#mTap').onclick=()=>{const t=performance.now();taps=taps.filter(x=>t-x<3000);taps.push(t);if(taps.length>1){const iv=(taps[taps.length-1]-taps[0])/(taps.length-1);setBpm(60000/iv)}};
  $('#mBpm').oninput=e=>setBpm(+e.target.value);$('#mMinus').onclick=()=>setBpm(S.bpm-1);$('#mPlus').onclick=()=>setBpm(S.bpm+1);
  $('#mSig').onchange=e=>{S.beats=+e.target.value;drawBeats()};$('#mSub').onchange=e=>S.sub=+e.target.value;
  $('#mGo').onclick=()=>{if(L.running){L.stop();$('#mGo').textContent='▶ Start';$$('.beat').forEach(b=>b.classList.remove('on'))}else{S.bars=0;S.times=[];L.start();$('#mGo').textContent='■ Stop'}};
  $('#mPad').addEventListener('pointerdown',tap);spaceHandler=tap;noteHandler=tap;onLeave(()=>L.stop());setBpm(90);drawBeats();
}

/* ----- drum machine ----- */
const DM_ROWS=[['crash','Crash'],['ride','Ride'],['ohat','Open hat'],['hat','Hi-hat'],['clap','Clap'],['snare','Snare'],['rim','Rimshot'],['tom','Tom'],['kick','Kick']];
const ev=(n)=>[...Array(16)].map((_,i)=>i).filter(i=>i%n===0);
const DRUM_PRESETS={
  rock:{name:'Basic rock',bpm:100,p:{hat:ev(2),snare:[4,12],kick:[0,8,10],crash:[0]}},
  four:{name:'Four on the floor',bpm:124,p:{kick:[0,4,8,12],clap:[4,12],ohat:[2,6,10,14],hat:[0,4,8,12]}},
  boombap:{name:'Hip-hop boom bap',bpm:90,p:{kick:[0,7,10],snare:[4,12],hat:ev(2)}},
  funk:{name:'Funk 16ths',bpm:100,p:{hat:ev(1),kick:[0,3,10],snare:[4,12],rim:[7,9]}},
  halftime:{name:'Half-time',bpm:140,p:{kick:[0,10],snare:[8],hat:ev(2)}},
  onedrop:{name:'Reggae one drop',bpm:76,p:{kick:[8],rim:[8],hat:[2,6,10,14]}},
  bossa:{name:'Bossa nova',bpm:130,p:{kick:[0,3,4,7,8,11,12,15],rim:[0,3,6,10,13],hat:ev(2)}},
  disco:{name:'Disco',bpm:118,p:{kick:[0,4,8,12],snare:[4,12],ohat:[2,6,10,14]}},
  trap:{name:'Trap',bpm:140,p:{hat:ev(1),kick:[0,7,11],snare:[8],ohat:[14]}},
  metal:{name:'Metal double-kick',bpm:120,p:{kick:ev(1),snare:[4,12],crash:[0,8]}},
  ride:{name:'Jazz-style ride',bpm:120,p:{ride:[0,4,6,8,12,14],hat:[4,12],kick:[0]}}
};
function toolDrums(el,presetId){
  let pat=store.drum&&!presetId?JSON.parse(JSON.stringify(store.drum)):JSON.parse(JSON.stringify(DRUM_PRESETS[presetId]||DRUM_PRESETS.rock));
  el.innerHTML=`<h1>🥁 Drum Machine</h1><p class="sub">Click squares to program a beat. Each column is a 16th note; bright columns are the beats. Practise along with any instrument.</p>
  <div class="card"><div class="row c"><button class="btn primary" id="dGo">▶ Play</button><label class="tog">Tempo <input type="range" id="dBpm" min="50" max="200" value="${pat.bpm}"><b id="dBv">${pat.bpm}</b></label>
   <label class="tog">Swing <input type="range" id="dSw" min="0" max="50" value="0"></label><select id="dPre"><option value="">Load preset…</option>${Object.entries(DRUM_PRESETS).map(([k,p])=>`<option value="${k}">${p.name}</option>`).join('')}</select>
   <button class="btn" id="dClr">Clear</button><button class="btn" id="dSave">💾 Save</button></div>
   <div class="fbwrap" style="margin-top:16px"><div class="dm" id="dm"></div></div></div>
  <div class="card"><h3>Groove tips</h3><ul class="lbody" style="margin-left:20px"><li>Most pop/rock: kick on 1 & 3, snare on 2 & 4 (backbeat).</li><li>Add swing (≈20–35%) for hip-hop, shuffle and jazz feels.</li><li>Bass players: play a note every time the kick plays.</li><li>Drummers: learn each preset on a real kit or pad, limb by limb.</li></ul></div>`;
  const draw=()=>{$('#dm').innerHTML=DM_ROWS.map(([k,l])=>`<div class="lab">${l}</div>`+[...Array(16)].map((_,s)=>`<button class="step${s%4===0?' beat':''}${(pat.p[k]||[]).includes(s)?' on':''}" data-r="${k}" data-s="${s}"></button>`).join('')).join('');
    $$('#dm .step').forEach(b=>b.onclick=()=>{const r=b.dataset.r,s=+b.dataset.s,a=pat.p[r]=pat.p[r]||[];const i=a.indexOf(s);i<0?(a.push(s),drum(r)):a.splice(i,1);b.classList.toggle('on')})};
  const L=looper(i=>{const base=60/pat.bpm/4,sw=+$('#dSw').value/100;return i%2===0?base*(1+sw):base*(1-sw)},(i,w)=>{const s=i%16;DM_ROWS.forEach(([k])=>{if((pat.p[k]||[]).includes(s))drum(k,w)});
    later(()=>$$('#dm .step').forEach(b=>b.classList.toggle('playing',+b.dataset.s===s)),w*1000)});
  $('#dGo').onclick=()=>{if(L.running){L.stop();$('#dGo').textContent='▶ Play';$$('#dm .step').forEach(b=>b.classList.remove('playing'))}else{L.start();$('#dGo').textContent='■ Stop'}};
  $('#dBpm').oninput=e=>{pat.bpm=+e.target.value;$('#dBv').textContent=pat.bpm};
  $('#dPre').onchange=e=>{if(!e.target.value)return;pat=JSON.parse(JSON.stringify(DRUM_PRESETS[e.target.value]));$('#dBpm').value=pat.bpm;$('#dBv').textContent=pat.bpm;draw()};
  $('#dClr').onclick=()=>{pat.p={};draw()};$('#dSave').onclick=()=>{store.drum=pat;persist();toast('💾 Beat saved')};
  onLeave(()=>L.stop());draw();
}

/* ----- scale explorer ----- */
function toolScales(el){
  el.innerHTML=`<h1>🪜 Scale Explorer</h1><p class="sub">Pick a root and scale. It lights up on the piano and on a fretboard; diatonic chords appear below.</p>
  <div class="card"><div class="row c"><label class="tog">Root <select id="xR">${NAMES.map((n,i)=>`<option value="${i}">${n}</option>`).join('')}</select></label>
   <label class="tog">Scale <select id="xS">${Object.keys(SCALES).map(s=>`<option>${s}</option>`).join('')}</select></label><button class="btn primary" id="xP">▶ Play up & down</button>
   <label class="tog">Fretboard <select id="xI"><option value="">None</option>${INSTRUMENTS.filter(i=>i.strings).map(i=>`<option value="${i.id}" ${i.id==='guitar'?'selected':''}>${i.name}</option>`).join('')}</select></label></div>
   <div class="chips" id="xN" style="margin:16px 0;font-size:1.05rem"></div><p class="hint" id="xF"></p></div>
  <div class="card" id="xChords"></div><div class="card"><div id="xFb"></div></div>`;
  let fb=null;
  const upd=()=>{const r=+$('#xR').value,name=$('#xS').value,iv=SCALES[name],root=60+r-(r>=8?12:0),notes=iv.map(i=>root+i);
    clearHl('hl');clearHl('root');for(let m=LOW;m<=HIGH;m++)if(iv.includes(((m-r)%12+12)%12))keyEl[m].classList.add(m%12===r?'root':'hl');
    const deg=['1','♭2','2','♭3','3','4','♭5','5','♭6','6','♭7','7'];
    $('#xN').innerHTML=notes.map((m,i)=>`<span class="chip"><b>${pcName(m,[5,10,3,8,1,6].includes(r)&&!name.includes('Lydian'))}</b> <span class="hint">${deg[iv[i]]}</span></span>`).join('');
    $('#xF').textContent='Steps: '+iv.map((x,i)=>i?{1:'H',2:'W',3:'W+H',4:'2W'}[x-iv[i-1]]||'':'').filter(Boolean).join(' – ')+' – '+({1:'H',2:'W',3:'W+H',4:'2W'}[12-iv[iv.length-1]]||'');
    if(iv.length===7){const ROM=['I','II','III','IV','V','VI','VII'];
      const ch=iv.map((_,d)=>{const t=[0,2,4].map(k=>iv[(d+k)%7]+(d+k>=7?12:0)),a=t[1]-t[0],b=t[2]-t[0],q=a===4&&b===7?'':a===3&&b===7?'m':a===3&&b===6?'dim':a===4&&b===8?'aug':'?';
        const rn=(q==='m'||q==='dim')?ROM[d].toLowerCase():ROM[d];return{name:pcName(root+iv[d])+q,rn:rn+(q==='dim'?'°':q==='aug'?'+':''),ms:t.map(x=>root+x)}});
      $('#xChords').innerHTML=`<h3>Chords in ${NAMES[r]} ${name}</h3><div class="chips">${ch.map((c,i)=>`<button class="chip" data-ci="${i}"><b>${c.rn}</b> · ${c.name}</button>`).join('')}</div>`;
      $$('[data-ci]').forEach(b=>b.onclick=()=>{const c=ch[+b.dataset.ci];playChord(c.ms,1.5)})}else $('#xChords').innerHTML='<h3>Chords</h3><p class="hint">Diatonic chords are shown for 7-note scales.</p>';
    const inst=INSTRUMENTS.find(i=>i.id===$('#xI').value);if(inst){fb=fretboard($('#xFb'),inst.strings,{frets:inst.fretless?12:15,inst:inst.sound});fb.mark(iv.map(i=>(r+i)%12),r)}else $('#xFb').innerHTML='<p class="hint">Choose a fretboard instrument above.</p>';
    $('#xP').onclick=()=>{stopSound();[...notes,root+12,...[...notes].reverse()].forEach((m,i)=>playNote(m,.4,i*.3))}};
  $('#xR').onchange=$('#xS').onchange=$('#xI').onchange=upd;onLeave(()=>{clearHl('hl');clearHl('root')});upd();
}

/* ----- chord finder ----- */
function toolChords(el){
  el.innerHTML=`<h1>🎶 Chord Finder</h1><p class="sub">Build any chord and see it on piano, guitar and ukulele — or switch to “Identify” and click piano keys to find out what chord you’re playing.</p>
  <div class="tabs"><button class="on" id="cfB">🔨 Build a chord</button><button id="cfI">🔍 Identify a chord</button></div>
  <div id="cfBuild"><div class="card"><div class="row c"><label class="tog">Root <select id="cR">${NAMES.map((n,i)=>`<option value="${i}">${n}/${FLATNAMES[i]}</option>`).join('')}</select></label>
   <label class="tog">Type <select id="cT">${Object.entries(CHORDS).map(([k,c])=>`<option value="${k}">${c.n}${k?' ('+k+')':''}</option>`).join('')}</select></label>
   <label class="tog">Inversion <select id="cV"><option value="0">Root position</option><option value="1">1st inversion</option><option value="2">2nd inversion</option><option value="3">3rd inversion</option></select></label>
   <button class="btn primary" id="cPl">▶ Play</button><button class="btn" id="cAr">Arpeggio</button></div>
   <h2 id="cName" style="margin-top:14px"></h2><div class="chips" id="cNotes"></div><p class="hint" id="cForm" style="margin-top:8px"></p></div>
   <div class="row"><div class="card grow"><h3>Guitar</h3><div id="cG"></div></div><div class="card grow"><h3>Ukulele</h3><div id="cU"></div></div></div></div>
  <div id="cfId" style="display:none"><div class="card"><p class="hint">Click keys on the piano (or type on your keyboard) to select notes. Click again to remove.</p><div class="chips" id="iSel" style="margin:12px 0"></div><button class="btn" id="iClr">Clear</button><h2 id="iRes" style="margin-top:14px"></h2><div class="chips" id="iAlt"></div></div></div>`;
  const ivName=['R','♭2','2','♭3','3','4','♭5','5','♯5','6','♭7','7','8','♭9','9','♯9','10','11','♯11','12','♭13','13'];
  let cur=[];
  const build=()=>{const r=+$('#cR').value,t=$('#cT').value,c=CHORDS[t],root=48+r+(r<5?12:0);let ms=c.iv.map(i=>root+i);const inv=Math.min(+$('#cV').value,ms.length-1);for(let k=0;k<inv;k++)ms.push(ms.shift()+12);cur=ms;
    const nm=NAMES[r]+t,fn=FLATNAMES[r]+t;$('#cName').textContent=`${nm}${fn!==nm?' / '+fn:''} — ${c.n}${inv?` (${['','1st','2nd','3rd'][inv]} inversion: ${pcName(ms[0])} in the bass)`:''}`;
    $('#cNotes').innerHTML=ms.map(m=>`<span class="chip">${midiName(m)}</span>`).join('');$('#cForm').textContent='Formula: '+c.iv.map(i=>ivName[i]).join(' – ');
    clearHl('hl');hl(ms);const g=GUITAR_CHORDS[nm]||GUITAR_CHORDS[fn],u=UKE_CHORDS[nm]||UKE_CHORDS[fn];
    $('#cG').innerHTML=g?`<div class="cbox" style="max-width:160px" id="cgb">${chordBox(nm,g)}</div>`:`<p class="hint">No open-position chart for this one — try a barre shape or see the fretboard on the Guitar page.</p>`;
    $('#cU').innerHTML=u?`<div class="cbox" style="max-width:160px" id="cub">${chordBox(nm,u)}</div>`:`<p class="hint">No chart for this chord.</p>`;
    $('#cgb')&&($('#cgb').onclick=()=>chordMidis(g,[40,45,50,55,59,64]).forEach((m,k)=>playNote(m,2,k*.03,{inst:'guitar',vol:.25,hl:false})));
    $('#cub')&&($('#cub').onclick=()=>chordMidis(u,[67,60,64,69]).forEach((m,k)=>playNote(m,2,k*.03,{inst:'guitar',vol:.25,hl:false})))};
  $('#cR').onchange=$('#cT').onchange=$('#cV').onchange=()=>{build();playChord(cur,1.4)};$('#cPl').onclick=()=>playChord(cur,1.6);$('#cAr').onclick=()=>cur.forEach((m,i)=>playNote(m,.7,i*.28));
  let sel=new Set();
  const ident=()=>{clearHl('hl');hl([...sel]);const ms=[...sel].sort((a,b)=>a-b);$('#iSel').innerHTML=ms.map(m=>`<span class="chip">${midiName(m)}</span>`).join('')||'<span class="hint">No notes selected</span>';
    const pcs=[...new Set(ms.map(m=>m%12))];if(pcs.length<2){$('#iRes').textContent='';$('#iAlt').innerHTML='';return}
    const exact=[],partial=[];for(let r=0;r<12;r++)for(const[k,c]of Object.entries(CHORDS)){const cp=[...new Set(c.iv.map(i=>(r+i)%12))];
      if(cp.length===pcs.length&&cp.every(p=>pcs.includes(p)))exact.push({n:NAMES[r]+k+(ms[0]%12!==r?'/'+pcName(ms[0]):''),q:c.n,root:ms[0]%12===r});else if(pcs.every(p=>cp.includes(p))&&cp.length-pcs.length===1)partial.push(NAMES[r]+k)}
    exact.sort((a,b)=>b.root-a.root);$('#iRes').textContent=exact.length?`🎯 ${exact[0].n} (${exact[0].q})`:'No exact match';
    $('#iAlt').innerHTML=(exact.slice(1).map(e=>`<span class="chip">also: ${e.n}</span>`).join(''))+(partial.slice(0,8).map(p=>`<span class="chip">add 1 note → ${p}</span>`).join(''))};
  $('#cfB').onclick=()=>{$('#cfB').classList.add('on');$('#cfI').classList.remove('on');$('#cfBuild').style.display='';$('#cfId').style.display='none';noteHandler=null;build()};
  $('#cfI').onclick=()=>{$('#cfI').classList.add('on');$('#cfB').classList.remove('on');$('#cfBuild').style.display='none';$('#cfId').style.display='';noteHandler=m=>{sel.has(m)?sel.delete(m):sel.add(m);ident()};ident()};
  $('#iClr').onclick=()=>{sel.clear();ident()};onLeave(()=>clearHl('hl'));build();
}

/* ----- circle of fifths ----- */
function toolCircle(el){
  const MAJ=['C','G','D','A','E','B','F♯/G♭','D♭','A♭','E♭','B♭','F'],MIN=['Am','Em','Bm','F♯m','C♯m','G♯m','D♯m/E♭m','B♭m','Fm','Cm','Gm','Dm'],ACC=[0,1,2,3,4,5,6,-5,-4,-3,-2,-1];
  const SH='F♯ C♯ G♯ D♯ A♯ E♯ B♯'.split(' '),FL='B♭ E♭ A♭ D♭ G♭ C♭ F♭'.split(' ');
  el.innerHTML=`<h1>⭕ Circle of Fifths</h1><p class="sub">Click a key. Clockwise = up a 5th (+1 sharp). Anticlockwise = up a 4th (+1 flat). Neighbours are closely related keys.</p>
  <div class="row"><div class="card circle" style="flex:0 0 500px;max-width:100%"><svg viewBox="0 0 460 460" id="cof"></svg></div><div class="card grow" id="cofInfo"></div></div>`;
  const cx=230,cy=230,arc=(r1,r2,a0,a1)=>{const p=(r,a)=>[cx+r*Math.cos(a),cy+r*Math.sin(a)];const[x1,y1]=p(r2,a0),[x2,y2]=p(r2,a1),[x3,y3]=p(r1,a1),[x4,y4]=p(r1,a0);return`M${x1} ${y1}A${r2} ${r2} 0 0 1 ${x2} ${y2}L${x3} ${y3}A${r1} ${r1} 0 0 0 ${x4} ${y4}Z`};
  const draw=sel=>{let s='';for(let i=0;i<12;i++){const a0=(i*30-105)*Math.PI/180,a1=a0+30*Math.PI/180,am=(a0+a1)/2,rel=[sel,(sel+1)%12,(sel+11)%12];
      const col=i===sel?'#8b5cf6':rel.includes(i)?'#5b3fa8':'#241d42';
      s+=`<path class="seg" data-i="${i}" d="${arc(145,205,a0,a1)}" fill="${col}" stroke="#0f0c1d" stroke-width="2"/><path class="seg" data-i="${i}" d="${arc(93,145,a0,a1)}" fill="${i===sel?'#22d3ee55':rel.includes(i)?'#22d3ee22':'#1a1530'}" stroke="#0f0c1d" stroke-width="2"/>`;
      s+=`<text x="${cx+175*Math.cos(am)}" y="${cy+175*Math.sin(am)+6}" text-anchor="middle" fill="#fff" font-weight="800" font-size="${MAJ[i].length>3?12:18}" pointer-events="none">${MAJ[i]}</text><text x="${cx+119*Math.cos(am)}" y="${cy+119*Math.sin(am)+5}" text-anchor="middle" fill="#cfc8ee" font-size="${MIN[i].length>4?10:13}" pointer-events="none">${MIN[i]}</text>`;
      s+=`<text x="${cx+220*Math.cos(am)}" y="${cy+220*Math.sin(am)+4}" text-anchor="middle" fill="#a59cc9" font-size="11" pointer-events="none">${ACC[i]>0?ACC[i]+'♯':ACC[i]<0?-ACC[i]+'♭':'0'}</text>`}
    s+=`<circle cx="${cx}" cy="${cy}" r="93" fill="#0f0c1d"/><text x="${cx}" y="${cy-4}" text-anchor="middle" fill="#fff" font-size="26" font-weight="800">${MAJ[sel].split('/')[0]}</text><text x="${cx}" y="${cy+22}" text-anchor="middle" fill="#a59cc9" font-size="13">${MIN[sel].split('/')[0]}</text>`;
    $('#cof').innerHTML=s;$$('#cof .seg').forEach(p=>p.onclick=()=>{draw(+p.dataset.i);info(+p.dataset.i)})};
  const info=i=>{const n=ACC[i],root=(i*7)%12,flat=n<0||i===6&&false,acc=n>0?SH.slice(0,n):FL.slice(0,-n),sc=SCALES['Major (Ionian)'],r4=60+root-(root>=8?12:0);
    const nm=m=>pcName(m,n<0),Q=['','m','m','','','m','dim'],RN=['I','ii','iii','IV','V','vi','vii°'];
    const chords=sc.map((x,d)=>{const t=[0,2,4].map(k=>r4+sc[(d+k)%7]+(d+k>=7?12:0));return{n:nm(r4+x)+Q[d],rn:RN[d],t}});
    $('#cofInfo').innerHTML=`<h2>${MAJ[i]} major · relative minor ${MIN[i]}</h2><p class="hint">${n===0?'No sharps or flats':Math.abs(n)+(n>0?' sharp':' flat')+(Math.abs(n)>1?'s':'')+': '+acc.join(' ')}</p>
     <div style="margin:10px 0">${keySigSVG(Math.abs(n),n>=0)}</div>
     <h3>Scale</h3><div class="chips">${sc.map(x=>`<span class="chip">${nm(r4+x)}</span>`).join('')}<button class="btn sm" id="cofS">▶ Play</button></div>
     <h3 style="margin-top:14px">Diatonic chords</h3><div class="chips">${chords.map((c,k)=>`<button class="chip" data-k="${k}"><b>${c.rn}</b> ${c.n}</button>`).join('')}</div>
     <p style="margin-top:10px">${pp('I – IV – V – I','x',1).replace('data-prog="x"','id="cofP"')}</p>
     <h3 style="margin-top:14px">Closely related keys</h3><p class="hint">Dominant: <b>${MAJ[(i+1)%12]}</b> · Subdominant: <b>${MAJ[(i+11)%12]}</b> · Relative minor: <b>${MIN[i]}</b> · Parallel minor: <b>${MAJ[i].split('/')[0]}m</b></p>`;
    $$('#cofInfo [data-k]').forEach(b=>b.onclick=()=>playChord(chords[+b.dataset.k].t,1.5));
    $('#cofS').onclick=()=>{stopSound();[...sc,12].forEach((x,k)=>playNote(r4+x,.4,k*.3))};
    $('#cofP').onclick=e=>{e.stopPropagation();stopSound();[0,3,4,0].forEach((d,k)=>playChord(chords[d].t,1.1,k*1.2))};
    clearHl('hl');clearHl('root');sc.forEach(x=>{for(let m=LOW;m<=HIGH;m++)if((m-root-x)%12===0)keyEl[m].classList.add(x===0?'root':'hl')})};
  onLeave(()=>{clearHl('hl');clearHl('root')});draw(0);info(0);
}

/* ----- free play ----- */
function toolFree(el){
  const S={hist:[],rec:false,notes:[],start:0};
  el.innerHTML=`<h1>🎙️ Free Play & Record</h1><p class="sub">Play anything on the instrument at the bottom of the screen: piano, guitar, bass, ukulele, violin, flute or drums. Switch with the tabs above it. Record a take and play it back.</p>
  <div class="row"><div class="card grow"><h3>Notes you played</h3><div class="chips" id="fH"><span class="hint">Press any key…</span></div>
   <div class="row" style="margin-top:16px"><button class="btn" id="fR">⏺ Record</button><button class="btn" id="fP" disabled>▶ Play back</button><button class="btn" id="fC">Clear</button></div><p class="hint" id="fI"></p></div>
   <div class="card grow"><h3>Ideas</h3><ul class="lbody" style="margin-left:20px"><li>Improvise using only black keys — that’s the F♯ major pentatonic, it always sounds good!</li><li>Make up a 4-note motif, then repeat it starting on different notes.</li><li>Record a chord loop, then play it back and improvise over it.</li><li>Try the same melody with Piano, Violin and Flute sounds.</li></ul></div></div>`;
  noteHandler=m=>{S.hist.push(m);if(S.hist.length>32)S.hist.shift();$('#fH').innerHTML=S.hist.map(n=>`<span class="chip">${midiName(n)}</span>`).join('');if(S.rec)S.notes.push({m,t:performance.now()-S.start})};
  $('#fR').onclick=()=>{if(!S.rec){S.rec=true;S.notes=[];S.start=performance.now();$('#fR').textContent='⏹ Stop';$('#fR').classList.add('on');$('#fI').textContent='Recording…'}
    else{S.rec=false;$('#fR').textContent='⏺ Record';$('#fR').classList.remove('on');$('#fI').textContent=`Recorded ${S.notes.length} notes (${((S.notes.at(-1)?.t||0)/1000).toFixed(1)} s).`;$('#fP').disabled=!S.notes.length;if(S.notes.length>=8)addXP(5,'Nice take!')}};
  $('#fP').onclick=()=>{stopSound();S.notes.forEach(n=>playNote(n.m,.9,n.t/1000))};$('#fC').onclick=()=>{S.hist=[];$('#fH').innerHTML='<span class="hint">Press any key…</span>'};
}
