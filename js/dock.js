/* =========================================================
   THE PLAYING DOCK — the bar at the bottom of the screen.
   It used to be a piano only; now it is whichever instrument you play:
   piano, guitar, bass, ukulele, violin, flute or drums.
   Whatever you play on it goes to the same place as the piano did
   (noteHandler), so every practice game works with every instrument.
   ========================================================= */
const DOCK=[
  {id:'piano',name:'Piano',icon:'🎹',sound:'piano'},
  {id:'guitar',name:'Guitar',icon:'🎸',sound:'guitar',tuning:[40,45,50,55,59,64],frets:12,chords:GUITAR_CHORDS,
    picks:['C','G','D','A','E','Am','Em','Dm','F','G7']},
  {id:'bass',name:'Bass',icon:'🎸',sound:'bass',tuning:[28,33,38,43],frets:12},
  {id:'ukulele',name:'Ukulele',icon:'🪕',sound:'guitar',tuning:[67,60,64,69],frets:12,chords:UKE_CHORDS,
    picks:['C','G','F','Am','D','A','Em','Dm','G7','C7']},
  {id:'violin',name:'Violin',icon:'🎻',sound:'violin',tuning:[55,62,69,76],frets:9,fretless:true},
  {id:'flute',name:'Flute',icon:'🪈',sound:'flute'},
  {id:'drums',name:'Drums',icon:'🥁'}
];
const DRUM_PADS=[['kick','Kick','A'],['snare','Snare','S'],['hat','Hi-hat','D'],['ohat','Open hat','F'],['tom','Tom','G'],['clap','Clap','H'],['crash','Crash','J'],['ride','Ride','K'],['rim','Rim','L']];
// your instrument from the welcome screen decides where the dock starts; singing uses the piano
const dockDefault=()=>({piano:'piano',guitar:'guitar',bass:'bass',ukulele:'ukulele',violin:'violin',drums:'drums',flute:'flute',voice:'piano'})[store.profile?.inst]||'piano';
const dockNow=()=>DOCK.find(d=>d.id===(store.settings.dock||dockDefault()))||DOCK[0];
let dockForced=null;   // a screen that only works with the piano (Melody Hero) sets this

function buildDock(){
  const bar=$('#pianoWrap .pbar');
  bar.insertAdjacentHTML('afterbegin',`<div class="docktabs" id="dockTabs" role="tablist" aria-label="Instrument to play"></div>`);
  $('#pianoWrap').insertAdjacentHTML('beforeend','<div class="dockalt" id="dockAlt" hidden></div>');
  $('#dockTabs').onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;
    if(dockForced&&b.dataset.d!==dockForced){toast('This game is played on the piano','🎹');return}
    store.settings.dock=b.dataset.d;const D=dockNow();if(D.sound){store.settings.inst=D.sound;typeof drawSounds==='function'&&drawSounds()}persist();drawDock();ac()};
  drawDock();
}
function drawDock(){
  const D=dockForced?DOCK[0]:dockNow();
  $('#dockTabs').innerHTML=DOCK.map(d=>`<button role="tab" data-d="${d.id}" aria-selected="${d.id===D.id}" class="${d.id===D.id?'on':''}${dockForced&&d.id!==dockForced?' off':''}" title="${d.name}"><span>${d.icon}</span><b>${d.name}</b></button>`).join('');
  $('#pianoWrap .ptitle').textContent=D.icon+' '+D.name;
  $$('#pianoWrap .pbar .oct').forEach(o=>o.hidden=D.id!=='piano');
  $('#pianoFab span').textContent=D.icon;$('#pianoFab').title=`Show / hide the ${D.name.toLowerCase()} (shortcut: \` key)`;
  $('#pianoClose').title='Hide the '+D.name.toLowerCase();
  const alt=$('#dockAlt'),piano=$('#piano');
  document.body.dataset.dock=D.id;
  if(D.id==='piano'){piano.hidden=false;alt.hidden=true;alt.innerHTML='';alt.dataset.d='';return}
  piano.hidden=true;alt.hidden=false;
  if(alt.dataset.d!==D.id||!alt.innerHTML){alt.dataset.d=D.id;if(D.tuning)drawStrings(alt,D);else if(D.id==='flute')drawFlute(alt,D);else drawPads(alt)}
  // show what the screen has marked on the piano (a scale, a chord, the next note) on this instrument too
  const marks=['hl','root','next'];
  $$('#dockAlt .hl,#dockAlt .root,#dockAlt .next').forEach(x=>x.classList.remove(...marks));
  $$('.key.hl,.key.root,.key.next').forEach(k=>marks.forEach(c=>k.classList.contains(c)&&$$(`#dockAlt [data-m="${k.dataset.m}"]`).forEach(x=>x.classList.add(c))));
}
/* guitar, bass, ukulele, violin: a fretboard you can tap, and chords you can strum */
function drawStrings(alt,D){
  alt.onpointerdown=null;
  const A=INSTR_ART[D.id],n=D.tuning.length,[nt,nh]=neckBox(n,A);
  alt.innerHTML=`${D.chords?`<div class="strum" id="dStrum"><span class="hint">Strum</span>${D.picks.map((c,i)=>`<button class="chordbtn" data-c="${c}"><b>${c}</b><kbd>${i+1<10?i+1:0}</kbd></button>`).join('')}</div>`:''}
    <div class="instrwrap"><div class="instr instr-${D.id}" style="--H:${A.H}px;--cell:${A.cell}px;--board:${A.board}">
      ${headArt(A.head,n,A)}<div class="neck" style="margin-top:${nt}px;height:${nh}px"><div class="dockfb ${D.fretless?'fretless':''}" id="dFb"></div></div>${bodyArt(A.body,n,A)}</div></div>`;
  const fb=fretboard($('#dFb'),D.tuning,{frets:D.frets,inst:D.sound,open:D.fretless?16:22,onNote:m=>noteHandler?.(m)});
  // the dots on the neck at frets 3, 5, 7, 9 and two at 12
  if(!D.fretless){const rows=$$('#dFb .fstring'),mid=Math.floor(n/2)-1;
    [3,5,7,9].forEach(f=>rows[mid]?.children[f]?.classList.add('inlay'));[1,n-3].forEach(r=>rows[Math.max(0,r)]?.children[12]?.classList.add('inlay'))}
  if(D.chords)$('#dStrum').onclick=e=>{const b=e.target.closest('[data-c]');if(b)strum(D,b.dataset.c,b)};
}
function strum(D,name,btn){
  const f=D.chords[name];if(!f)return;const ms=chordMidis(f,D.tuning);
  playChord(ms,1.8,0,{inst:D.sound,strum:D.id==='ukulele'?.025:.035});
  ms.forEach((m,i)=>later(()=>hitCell(m),i*35));
  $$('#dFb .fstring').forEach((r,i,a)=>later(()=>ringString(r),(a.length-1-i)*35));
  btn=btn||$(`#dStrum [data-c="${name}"]`);if(btn){btn.classList.add('hit');setTimeout(()=>btn.classList.remove('hit'),300)}
  noteHandler?.(ms[0]);
}
/* flute: two octaves of keys along the body of the flute; sharps above */
function drawFlute(alt,D){
  const notes=[];for(let m=60;m<=84;m++)notes.push(m);
  alt.innerHTML=`<div class="instrwrap"><div class="flute">${fluteHead}<div class="flutebody">${notes.filter(m=>!isBlack(m)).map(m=>`<button class="hole" data-m="${m}" style="--nc:${noteColor(m)}"><i></i><b>${pcName(m)}${m%12===0?`<small>${Math.floor(m/12)-1}</small>`:''}</b>
      ${!isBlack(m+1)||m+1>84?'':`<span class="sharp" data-m="${m+1}" style="--nc:${noteColor(m+1)}" title="${pcName(m+1)}">${pcName(m+1)}</span>`}</button>`).join('')}</div>${fluteFoot}</div></div>`;
  alt.onpointerdown=e=>{const b=e.target.closest('[data-m]');if(!b)return;e.preventDefault();const m=+b.dataset.m;playNote(m,1,0,{inst:'flute',hl:true});hitCell(m);noteHandler?.(m)};
}
/* drums: pads, also played with the keys A to L */
function drawPads(alt){
  alt.innerHTML=`<div class="instrwrap"><div class="kitwrap">${kitArt()}</div></div>`;
  alt.onpointerdown=e=>{const b=e.target.closest('[data-t]');if(!b)return;e.preventDefault();hitPad(b.dataset.t)};
  alt.onkeydown=e=>{const b=e.target.closest?.('[data-t]');if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();hitPad(b.dataset.t)}};
}
function hitPad(t){drum(t);$$(`#dockAlt [data-t="${t}"]`).forEach(b=>{b.classList.toggle('hit',false);void b.getBoundingClientRect();b.classList.add('hit')})}
// light up whatever plays a note, wherever it is on the dock
function hitCell(m){$$(`#dockAlt [data-m="${m}"]`).forEach(c=>{c.classList.add('hit');setTimeout(()=>c.classList.remove('hit'),300)})}
// a played string shakes for a moment
function ringString(row){if(!row)return;row.classList.toggle('ring',false);void row.getBoundingClientRect();row.classList.add('ring');clearTimeout(row._r);row._r=setTimeout(()=>row.classList.toggle('ring',false),700)}
addEventListener('pointerdown',e=>{const c=e.target.closest?.('#dockAlt .fcell');if(c)ringString(c.parentElement)},true);

/* the computer keys: strum chords with 1–0 on guitar and ukulele, play the drum pads with A–L */
addEventListener('keydown',e=>{
  if(!document.body.classList.contains('piano-on')||e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;
  const tg=e.target.tagName;if((tg==='INPUT'&&!['checkbox','range','radio'].includes(e.target.type))||tg==='SELECT'||tg==='TEXTAREA')return;
  const D=dockForced?DOCK[0]:dockNow(),ch=e.key.toLowerCase();
  if(D.id==='drums'){const p=DRUM_PADS.find(x=>x[2].toLowerCase()===ch);if(p){e.preventDefault();e.stopImmediatePropagation();hitPad(p[0])}return}
  if(D.chords&&/^[0-9]$/.test(ch)){const c=D.picks[ch==='0'?9:+ch-1];if(c){e.preventDefault();e.stopImmediatePropagation();strum(D,c)}}
},true);
