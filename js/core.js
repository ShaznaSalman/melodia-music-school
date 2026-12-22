/* =========================================================
   Melodia core: helpers, storage, audio engine, piano,
   router, shared UI components (quiz, staff, chord boxes,
   fretboard, mic pitch detection)
   ========================================================= */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const NAMES=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
const FLATNAMES=['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'];
const isBlack=m=>[1,3,6,8,10].includes(((m%12)+12)%12);
const pcName=(pc,flat)=>(flat?FLATNAMES:NAMES)[((pc%12)+12)%12];
const midiName=(m,flat)=>pcName(m,flat)+(Math.floor(m/12)-1);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function toMidi(n){if(typeof n==='number')return n;if(/^-?\d+(\.\d+)?$/.test(n.trim()))return parseFloat(n);const m=/^([A-Ga-g])([#b]?)(-?\d)$/.exec(n.trim());if(!m)return null;
  return 12*(+m[3]+1)+{C:0,D:2,E:4,F:5,G:7,A:9,B:11}[m[1].toUpperCase()]+(m[2]==='#'?1:m[2]==='b'?-1:0)}
const freqOf=m=>(store?.settings?.a4||440)*Math.pow(2,(m-69)/12);
const today=()=>new Date().toISOString().slice(0,10);
const ytUrl=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
function ytList(items){return`<div class="ytlist">${items.map(i=>{const[l,q]=Array.isArray(i)?i:[i,i];return`<a class="yt" href="${ytUrl(q)}" target="_blank" rel="noopener">${esc(l)}</a>`}).join('')}</div>`}

/* ---------------- storage / XP ---------------- */
const store=Object.assign({xp:0,lessons:{},ear:{},songs:{},inst:{},log:[],time:{},streak:{last:null,count:0},best:{},
  settings:{inst:'piano',vol:70,a4:440,pianoCollapsed:false}},JSON.parse(localStorage.getItem('melodia2')||'{}'));
(function migrate(){const old=JSON.parse(localStorage.getItem('melodia')||'null');if(old&&!store.migrated){store.xp+=old.xp||0;store.migrated=1}})();
const persist=()=>localStorage.setItem('melodia2',JSON.stringify(store));
/* one colour per pitch class — used on keys, fretboards, staff, effects */
const NOTE_COLORS=['#ff4d6d','#ff7a45','#ffa62b','#ffd23f','#c6f432','#4ade80','#2dd4bf','#22d3ee','#60a5fa','#818cf8','#c084fc','#f472b6'];
const noteColor=m=>NOTE_COLORS[((Math.round(m)%12)+12)%12];
const LEVEL_XP=150,levelOf=xp=>Math.floor(xp/LEVEL_XP)+1;
const RANKS=['Listener','Hummer','Busker','Garage Star','Session Player','Band Leader','Studio Pro','Virtuoso','Maestro','Legend'];
const rankOf=lv=>RANKS[Math.min(RANKS.length-1,Math.floor((lv-1)/2))];
function toast(msg,icon='✨'){const t=document.createElement('div');t.className='toast';t.innerHTML=`<span>${icon}</span>${esc(msg)}`;document.body.appendChild(t);setTimeout(()=>t.remove(),2300)}
function renderXP(){const lv=levelOf(store.xp),p=(store.xp%LEVEL_XP)/LEVEL_XP;
  const r=$('#xpRing');if(r)r.style.strokeDashoffset=String(113*(1-p));
  $('#lvlNum')&&($('#lvlNum').textContent=lv);$('#streakN')&&($('#streakN').textContent=store.streak.count||0);
  $('#xpLabel')&&($('#xpLabel').textContent=`${store.xp%LEVEL_XP}/${LEVEL_XP} XP`);$('#rankLabel')&&($('#rankLabel').textContent=rankOf(lv))}
function touchStreak(){const t=today();if(store.streak.last===t)return;const y=new Date(Date.now()-864e5).toISOString().slice(0,10);
  store.streak.count=store.streak.last===y?store.streak.count+1:1;store.streak.last=t}
function addXP(n,msg){const before=levelOf(store.xp);store.xp+=n;touchStreak();persist();renderXP();
  const pop=$('#xpPop');if(pop){pop.textContent='+'+n;pop.classList.remove('go');void pop.offsetWidth;pop.classList.add('go')}
  if(msg)toast(msg,'⭐');
  if(levelOf(store.xp)>before)setTimeout(()=>levelUp(levelOf(store.xp)),400)}
function levelUp(lv){modal(`<div class="lvlup"><div class="lvlup-badge">${lv}</div><div class="eyebrow">Level up!</div><h2>You’re now a ${rankOf(lv)}</h2><p class="muted">Keep the streak going — every session makes you better.</p><button class="btn primary big" data-close>Let’s go ✨</button></div>`);fx.confetti()}
function modal(html,opts={}){const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="modal-box ${opts.cls||''}">${html}</div>`;document.body.appendChild(m);
  requestAnimationFrame(()=>m.classList.add('open'));const close=()=>{m.classList.remove('open');setTimeout(()=>m.remove(),300)};
  m.addEventListener('click',e=>{if(e.target===m&&!opts.sticky||e.target.closest('[data-close]'))close()});return{el:m,close}}
/* active practice time tracking */
let lastInteract=0;['pointerdown','keydown'].forEach(e=>addEventListener(e,()=>lastInteract=Date.now(),{passive:true}));
setInterval(()=>{if(document.visibilityState==='visible'&&Date.now()-lastInteract<60000){const t=today();store.time[t]=(store.time[t]||0)+30;touchStreak();persist();renderXP()}},30000);

/* ---------------- audio engine ---------------- */
let ctx,master,comp,noiseBuf;let audioTimers=[];
function ac(){
  if(!ctx){ctx=new (window.AudioContext||window.webkitAudioContext)();comp=ctx.createDynamicsCompressor();comp.threshold.value=-14;comp.connect(ctx.destination);newMaster();
    noiseBuf=ctx.createBuffer(1,ctx.sampleRate*1.5,ctx.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  if(ctx.state==='suspended')ctx.resume();return ctx}
function newMaster(){master=ctx.createGain();master.gain.value=store.settings.vol/100;master.connect(comp)}
function stopSound(){audioTimers.forEach(clearTimeout);audioTimers=[];if(!ctx)return;const old=master;old.gain.setTargetAtTime(0,ctx.currentTime,.02);setTimeout(()=>old.disconnect(),300);newMaster();clearHl('on')}
function later(fn,ms){const t=setTimeout(fn,ms);audioTimers.push(t);return t}
const ksCache={};
function ksBuffer(m,kind){
  const key=kind+m+'_'+(store.settings.a4);if(ksCache[key])return ksCache[key];
  const sr=ctx.sampleRate,f=freqOf(m),N=Math.max(2,Math.round(sr/f-.5)),dur=kind==='bass'?3:2.4,len=Math.floor(sr*dur);
  const buf=ctx.createBuffer(1,len,sr),d=buf.getChannelData(0);
  const decay=kind==='bass'?.9985:m<52?.998:m>76?.993:.996;
  let prev=0;for(let i=0;i<N;i++){const r=Math.random()*2-1;prev=kind==='bass'?prev*.6+r*.4:prev*.25+r*.75;d[i]=prev}
  for(let i=N;i<len;i++)d[i]=decay*.5*(d[i-N]+(i-N-1>=0?d[i-N-1]:0));
  return ksCache[key]=buf;
}
function env(g,t,a,peak,dec,sus,end){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(Math.max(.0002,peak*sus),t+a+dec);g.gain.setValueAtTime(Math.max(.0002,peak*sus),end-.08);g.gain.exponentialRampToValueAtTime(.0001,end)}
function osc(type,f,t,end,dest,detune=0){const o=ctx.createOscillator();o.type=type;o.frequency.value=f;o.detune.value=detune;o.connect(dest);o.start(t);o.stop(end+.05);return o}
function vibrato(o,t,depth,rate=5.5,delay=.25){const l=ctx.createOscillator(),lg=ctx.createGain();l.frequency.value=rate;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(depth,t+delay+.3);l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+8);}
function playNote(m,dur=1,when=0,opt={}){
  if(m==null)return;const c=ac(),inst=opt.inst||store.settings.inst,t=c.currentTime+Math.max(0,when),vol=opt.vol??.3,f=freqOf(m);
  const g=c.createGain();g.connect(master);const end=t+dur;
  switch(inst){
    case'guitar':case'bass':{const s=c.createBufferSource();s.buffer=ksBuffer(m,inst);const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=inst==='bass'?1400:5200;
      s.connect(lp);lp.connect(g);g.gain.setValueAtTime(vol*(inst==='bass'?2.2:1.6),t);g.gain.setValueAtTime(vol*1.4,Math.max(t+.01,end-.05));g.gain.exponentialRampToValueAtTime(.0001,end+.25);s.start(t);s.stop(end+.3);break}
    case'violin':{const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=3200;lp.Q.value=1.5;lp.connect(g);env(g,t,.09,vol*.55,.2,.85,end+.15);
      const o=osc('sawtooth',f,t,end+.2,lp);const o2=osc('sawtooth',f,t,end+.2,lp,7);vibrato(o,t,f*.006);vibrato(o2,t,f*.006);break}
    case'flute':{env(g,t,.06,vol*.8,.15,.8,end+.1);const o=osc('sine',f,t,end+.15,g);const tg=c.createGain();tg.gain.value=.12;tg.connect(g);osc('triangle',f*2,t,end+.15,tg);vibrato(o,t,f*.005,5);
      const n=c.createBufferSource();n.buffer=noiseBuf;const bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=f*2;bp.Q.value=2;const ng=c.createGain();ng.gain.setValueAtTime(.05,t);ng.gain.exponentialRampToValueAtTime(.008,t+.2);n.connect(bp);bp.connect(ng);ng.connect(g);n.start(t);n.stop(end);break}
    case'organ':{env(g,t,.02,vol*.45,.05,.95,end+.05);[[1,.5],[2,.3],[3,.15],[4,.1],[6,.05]].forEach(([h,a])=>{const hg=c.createGain();hg.gain.value=a;hg.connect(g);osc('sine',f*h,t,end+.1,hg)});break}
    case'synth':{const lp=c.createBiquadFilter();lp.type='lowpass';lp.Q.value=6;lp.frequency.setValueAtTime(400,t);lp.frequency.exponentialRampToValueAtTime(3500,t+.05);lp.frequency.exponentialRampToValueAtTime(900,t+.6);lp.connect(g);
      env(g,t,.01,vol*.35,.3,.6,end+.1);osc('sawtooth',f,t,end+.1,lp,-6);osc('square',f,t,end+.1,lp,6);break}
    default:{const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(Math.min(9000,f*10),t);lp.frequency.exponentialRampToValueAtTime(Math.max(400,f*2.5),t+1.2);lp.connect(g);
      const decay=m<55?2.4:m>75?.9:1.5;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.006);g.gain.exponentialRampToValueAtTime(vol*.35,t+.25);
      g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(dur,.3)+decay*.4);
      osc('triangle',f,t,t+dur+decay,lp);const h=c.createGain();h.gain.value=.2;h.connect(lp);osc('sine',f*2,t,t+dur+decay,h,2);const h3=c.createGain();h3.gain.value=.06;h3.connect(lp);osc('sine',f*3,t,t+dur+decay,h3,-3)}
  }
  if(opt.hl!==false)later(()=>flash(m,Math.min(dur*800,600)),Math.max(0,when)*1000);
}
function playChord(ms,dur=1.6,when=0,opt={}){const strum=opt.strum??((opt.inst||store.settings.inst)==='guitar'?.035:.012);ms.forEach((m,i)=>playNote(toMidi(m),dur,when+i*strum,{...opt,vol:(opt.vol??.3)*(ms.length>3?.75:.9)}))}
function playSeq(seq,beat=.45,when=0,opt={}){let t=when;seq.forEach(([m,d])=>{if(m!=null)playNote(toMidi(m),Math.max(.25,d*beat*.95),t,opt);t+=d*beat});return t}
function drum(type,when=0,vol=1){
  const c=ac(),t=c.currentTime+Math.max(0,when),g=c.createGain();g.connect(master);
  const noise=(hp,lp)=>{const n=c.createBufferSource();n.buffer=noiseBuf;let node=n;if(hp){const f=c.createBiquadFilter();f.type='highpass';f.frequency.value=hp;node.connect(f);node=f}if(lp){const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=lp;node.connect(f);node=f}node.connect(g);n.start(t);n.stop(t+1.4)};
  const ex=(a,d)=>{g.gain.setValueAtTime(a*vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+d)};
  switch(type){
    case'kick':{const o=c.createOscillator();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(42,t+.13);o.connect(g);ex(1,.45);o.start(t);o.stop(t+.5);break}
    case'snare':{noise(1200);ex(.5,.2);const g2=c.createGain();g2.connect(master);const o=c.createOscillator();o.type='triangle';o.frequency.value=190;o.connect(g2);g2.gain.setValueAtTime(.35*vol,t);g2.gain.exponentialRampToValueAtTime(.0001,t+.1);o.start(t);o.stop(t+.12);break}
    case'hat':noise(7500);ex(.22,.05);break;
    case'ohat':noise(7000);ex(.2,.32);break;
    case'clap':noise(0,1500);g.gain.setValueAtTime(0,t);[0,.012,.024].forEach(d=>{g.gain.setValueAtTime(.6*vol,t+d);g.gain.exponentialRampToValueAtTime(.05,t+d+.01)});g.gain.exponentialRampToValueAtTime(.0001,t+.2);break;
    case'tom':{const o=c.createOscillator();o.frequency.setValueAtTime(210,t);o.frequency.exponentialRampToValueAtTime(110,t+.3);o.connect(g);ex(.6,.35);o.start(t);o.stop(t+.4);break}
    case'crash':noise(4500);ex(.25,1.3);break;
    case'ride':noise(9000);ex(.12,.5);{const g2=c.createGain();g2.connect(master);const o=c.createOscillator();o.type='square';o.frequency.value=5200;o.connect(g2);g2.gain.setValueAtTime(.015,t);g2.gain.exponentialRampToValueAtTime(.0001,t+.4);o.start(t);o.stop(t+.45)}break;
    case'rim':{const o=c.createOscillator();o.type='square';o.frequency.value=1700;o.connect(g);ex(.3,.03);o.start(t);o.stop(t+.05);break}
    case'click':case'accent':{const o=c.createOscillator();o.type='square';o.frequency.value=type==='accent'?1700:1050;o.connect(g);ex(.25,.05);o.start(t);o.stop(t+.06);break}
  }
}

/* ---------------- piano ---------------- */
const LOW=48,HIGH=84,keyEl={};
const KEYMAP={a:0,w:1,s:2,e:3,d:4,f:5,t:6,g:7,y:8,h:9,u:10,j:11,k:12,o:13,l:14,p:15,';':16,"'":17};
let kbBase=60;
function buildPiano(){
  const piano=$('#piano');piano.innerHTML='';
  const whites=[];for(let m=LOW;m<=HIGH;m++)if(!isBlack(m))whites.push(m);
  const W=100/whites.length;let wi=0;
  for(let m=LOW;m<=HIGH;m++){const k=document.createElement('div');k.className='key '+(isBlack(m)?'black':'white');k.dataset.m=m;k.style.setProperty('--nc',noteColor(m));
    if(isBlack(m)){k.style.left=`calc(${wi*W}% - ${W*.3}%)`;k.style.width=W*.6+'%'}else{k.style.left=wi*W+'%';k.style.width=W+'%';wi++}keyEl[m]=k;piano.appendChild(k)}
  labelKeys();
  piano.addEventListener('pointerdown',e=>{const k=e.target.closest('.key');if(k){e.preventDefault();userNote(+k.dataset.m)}});
}
function labelKeys(){const inv={};for(const[ch,o]of Object.entries(KEYMAP))inv[kbBase+o]=ch.toUpperCase();
  for(const m in keyEl)keyEl[m].innerHTML=`<span class="kb">${inv[m]||''}</span><span class="nm">${pcName(+m)}${+m%12===0?`<i>${Math.floor(m/12)-1}</i>`:''}</span>`;
  $('#octInfo')&&($('#octInfo').textContent='Computer keys start at '+midiName(kbBase))}
function flash(m,ms=250){typeof hitCell==='function'&&hitCell(Math.round(m));const k=keyEl[Math.round(m)];if(!k)return;k.classList.add('on');clearTimeout(k._t);k._t=setTimeout(()=>k.classList.remove('on'),ms);fx.note(Math.round(m))}
function markWrong(m){const k=keyEl[m];if(!k)return;k.classList.add('wrong');setTimeout(()=>k.classList.remove('wrong'),350)}
function hl(ms,cls='hl'){ms.forEach(m=>{keyEl[toMidi(m)]?.classList.add(cls);$$(`#dockAlt [data-m="${toMidi(m)}"]`).forEach(c=>c.classList.add(cls))})}
function clearHl(cls){$$('.key.'+cls+', #dockAlt .'+cls).forEach(k=>k.classList.remove(cls))}
let noteHandler=null;
function userNote(m){playNote(m,1);noteHandler?.(m)}
addEventListener('keydown',e=>{
  const tg=e.target.tagName;if((tg==='INPUT'&&!['checkbox','range','radio'].includes(e.target.type))||tg==='SELECT'||tg==='TEXTAREA')return;
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  const ch=e.key.toLowerCase();
  if(ch===' '&&spaceHandler){e.preventDefault();spaceHandler();return}
  if(keyOverride&&!e.repeat&&keyOverride(ch)){e.preventDefault();return}
  if(e.repeat)return;
  if(ch==='z'){kbBase=48;labelKeys();return}if(ch==='x'){kbBase=60;labelKeys();return}if(ch==='c'){kbBase=72;labelKeys();return}
  if(ch in KEYMAP){const m=kbBase+KEYMAP[ch];if(m<=HIGH){e.preventDefault();userNote(m)}}
});
let spaceHandler=null,keyOverride=null;
/* sample-accurate step scheduler: stepSec() returns length of each step; onStep(i, whenOffset) */
function looper(stepSec,onStep){let timer=null,next=0,i=0;
  return{start(){ac();next=ctx.currentTime+.1;i=0;clearInterval(timer);timer=setInterval(()=>{while(next<ctx.currentTime+.15){onStep(i,next-ctx.currentTime);next+=stepSec(i);i++}},25)},
    stop(){clearInterval(timer);timer=null},get running(){return!!timer}}}

/* ---------------- router ---------------- */
const VIEWS={};let cleanups=[];
function onLeave(fn){cleanups.push(fn)}
function go(path){location.hash='#/'+path}
/* old links → new structure */
const ALIASES=[[/^theory\/drill$/,'practice/notes'],[/^theory\/keysig$/,'practice/keys'],[/^theory\/(.+)$/,'learn/$1'],[/^theory$/,'home'],[/^ear\/(.+)$/,'practice/$1'],[/^ear$/,'practice'],
  [/^songs\/melody\/(\d+)$/,'practice/hero/$1'],[/^songs\/melody$/,'practice/hero'],[/^songs\/playalong$/,'practice/playalong'],[/^songs\/library$/,'practice/library'],[/^songs$/,'practice'],
  [/^tools\/(.+)$/,'studio/$1'],[/^tools$/,'studio'],[/^progress$/,'me']];
let pianoWanted=false;
// force: 'piano' for a screen that only works on the piano keys (Melody Hero)
function usePiano(on=true,force=null){pianoWanted=on;if(typeof dockForced!=='undefined')dockForced=force}
function route(){
  let h=location.hash.replace(/^#\/?/,'')||'home';
  for(const[re,to]of ALIASES)if(re.test(h)){location.replace('#/'+h.replace(re,to));return}
  cleanups.forEach(f=>{try{f()}catch(e){}});cleanups=[];noteHandler=null;spaceHandler=null;keyOverride=null;stopSound();clearHl('hl');clearHl('root');clearHl('next');
  const parts=h.split('/').map(decodeURIComponent);
  const name=parts[0],view=VIEWS[name]||VIEWS.home;const main=$('#main');main.innerHTML='';window.scrollTo(0,0);
  const el=document.createElement('div');el.className='view';main.appendChild(el);
  $$('#nav a').forEach(a=>a.classList.toggle('active',a.dataset.v===name||(name==='learn'&&a.dataset.v==='home')));
  pianoWanted=false;if(typeof dockForced!=='undefined')dockForced=null;view(el,...parts.slice(1));setPiano(pianoWanted);typeof drawDock==='function'&&$('#dockTabs')&&drawDock();
}
addEventListener('hashchange',route);

/* ---------------- play buttons (delegated) ---------------- */
function parseSeq(s){return s.trim().split(/\s+/).map(t=>{const[n,d]=t.split(':');return[n==='r'?null:toMidi(n),d?parseFloat(d):1]})}
document.addEventListener('click',e=>{
  const b=e.target.closest('.play');if(!b)return;e.preventDefault();stopSound();
  const inst=b.dataset.inst?{inst:b.dataset.inst}:{},beat=60/(+b.dataset.tempo||120);
  if(b.dataset.chord){const ms=b.dataset.chord.split(/\s+/).map(toMidi);clearHl('hl');hl(ms);playChord(ms,1.8,0,inst);later(()=>clearHl('hl'),2500)}
  else if(b.dataset.arp){const ms=b.dataset.arp.split(/\s+/).map(toMidi);ms.forEach((m,i)=>playNote(m,.9,i*.3,inst))}
  else if(b.dataset.seq){playSeq(parseSeq(b.dataset.seq),beat,0,inst)}
  else if(b.dataset.prog){let t=0;b.dataset.prog.split('|').forEach(c=>{const ms=c.trim().split(/\s+/).map(toMidi);playChord(ms,beat*3.6,t,inst);t+=beat*4})}
  else if(b.dataset.rhythm){let t=0;b.dataset.rhythm.trim().split(/\s+/).forEach(x=>{const rest=x.startsWith('r');const d=parseFloat(rest?x.slice(1):x);if(!rest)drum(t===0?'accent':'rim',t);t+=d*beat})}
  else if(b.dataset.drums){/* "k h s h" 8th notes */let t=0;b.dataset.drums.trim().split(/\s+/).forEach(x=>{x.split('+').forEach(d=>{const map={k:'kick',s:'snare',h:'hat',o:'ohat',c:'crash',t:'tom',r:'ride'};if(map[d])drum(map[d],t)});t+=beat/2})}
});

/* ---------------- quiz component ---------------- */
function quizHTML(qs){return`<div class="quiz">${qs.map((q,i)=>`<div class="q"><b>${i+1}. ${q.q}</b>${q.play?`<button class="play" ${q.play}>Listen</button>`:''}<div class="qopts">${q.o.map((o,j)=>`<button class="qopt" data-i="${i}" data-j="${j}">${o}</button>`).join('')}</div><div class="qex" id="qex${i}"></div></div>`).join('')}<div class="feedback" id="qres"></div></div>`}
function bindQuiz(root,qs,onDone){let answered=0,correct=0;
  $$('.qopt',root).forEach(b=>b.onclick=()=>{const i=+b.dataset.i,q=qs[i],grp=$$(`.qopt[data-i="${i}"]`,root);if(grp[0].disabled)return;grp.forEach(x=>x.disabled=true);
    grp[q.a].classList.add('right');if(+b.dataset.j===q.a)correct++;else b.classList.add('wrong');if(q.ex)$('#qex'+i,root).textContent='💡 '+q.ex;
    if(++answered===qs.length){const r=$('#qres',root);r.textContent=correct===qs.length?`🎉 Perfect! ${correct}/${qs.length}`:`You scored ${correct}/${qs.length}. ${correct/qs.length>=.66?'Passed! ':'Review and try again.'}`;r.className='feedback '+(correct/qs.length>=.66?'good':'bad');onDone?.(correct,qs.length)}})}

/* ---------------- staff ---------------- */
const LETTER=[0,0,1,1,2,3,3,4,4,5,5,6];
function staffSVG(notes,clef='treble',opt={}){
  const base=opt.base||120,sp=12,W=opt.w||420,ref=clef==='treble'?30:18;
  let s='';for(let i=0;i<5;i++)s+=`<line x1="14" x2="${W-14}" y1="${base-i*sp}" y2="${base-i*sp}" stroke="#2e2a4f" stroke-width="1.6"/>`;
  s+=clef==='treble'?`<text x="18" y="${base+12}" font-size="90" fill="#2e2a4f" font-family="serif">𝄞</text>`:`<text x="20" y="${base-6}" font-size="62" fill="#2e2a4f" font-family="serif">𝄢</text>`;
  if(opt.time)s+=`<text x="84" y="${base-26}" font-size="26" font-weight="700" fill="#2e2a4f" font-family="serif">${opt.time[0]}</text><text x="84" y="${base+2}" font-size="26" font-weight="700" fill="#2e2a4f" font-family="serif">${opt.time[1]}</text>`;
  const startX=opt.time?140:120,step=notes.length>1&&!opt.chord?Math.min(60,(W-startX-30)/Math.max(1,notes.length-1)):0;
  notes.forEach((n,i)=>{const m=typeof n==='object'&&n!==null?n.m:n;if(m==null)return;const col=n?.color||(opt.mono?'#1e1b4b':noteColor(m));
    const pc=((m%12)+12)%12,d=(Math.floor(m/12)-1)*7+LETTER[pc],rel=d-ref,y=base-rel*sp/2,x=startX+(opt.chord?0:i*step)+(notes.length===1?60:0);
    for(let r=-2;r>=rel;r-=2)s+=`<line x1="${x-18}" x2="${x+18}" y1="${base-r*sp/2}" y2="${base-r*sp/2}" stroke="#2e2a4f" stroke-width="1.6"/>`;
    for(let r=10;r<=rel;r+=2)s+=`<line x1="${x-18}" x2="${x+18}" y1="${base-r*sp/2}" y2="${base-r*sp/2}" stroke="#2e2a4f" stroke-width="1.6"/>`;
    if(isBlack(m))s+=`<text x="${x-26}" y="${y+6}" font-size="20" fill="${col}" font-family="serif">♯</text>`;
    s+=`<ellipse cx="${x}" cy="${y}" rx="8.5" ry="6.5" transform="rotate(-20 ${x} ${y})" fill="${col}" stroke="#1e1b4b" stroke-width="1.4"/>`;
    if(!opt.chord&&!opt.noStem)s+=rel<4?`<line x1="${x+7.6}" x2="${x+7.6}" y1="${y-2}" y2="${y-38}" stroke="#1e1b4b" stroke-width="2"/>`:`<line x1="${x-7.6}" x2="${x-7.6}" y1="${y+2}" y2="${y+38}" stroke="#1e1b4b" stroke-width="2"/>`;
    if(opt.labels)s+=`<text x="${x}" y="${base+50}" text-anchor="middle" font-size="13" font-weight="700" fill="#1e1b4b" font-family="Segoe UI,sans-serif">${pcName(m)}</text>`;
  });
  return`<svg class="staff" viewBox="0 0 ${W} ${base+60}">${s}</svg>`;
}

/* ---------------- chord diagrams ---------------- */
function chordBox(name,frets,opt={}){
  const n=frets.length,w=110,h=138,left=18,right=w-14,top=42,fh=18,sx=(right-left)/(n-1);
  const pos=frets.filter(f=>f>0),max=Math.max(0,...pos),min=pos.length?Math.min(...pos):1,base=max>4?min:1;
  let s=`<text x="${w/2}" y="3" text-anchor="middle" font-weight="800" font-size="15" fill="#1e1b4b" dominant-baseline="hanging" font-family="Segoe UI,sans-serif">${esc(name)}</text>`;
  if(base>1)s+=`<text x="${left-12}" y="${top+fh*.7}" font-size="10" fill="#555" text-anchor="middle">${base}</text>`;
  s+=`<rect x="${left}" y="${top-(base===1?4:0)}" width="${right-left}" height="${base===1?4:1}" fill="#1e1b4b"/>`;
  for(let i=0;i<=5;i++)s+=`<line x1="${left}" x2="${right}" y1="${top+i*fh}" y2="${top+i*fh}" stroke="#888"/>`;
  for(let i=0;i<n;i++)s+=`<line x1="${left+i*sx}" x2="${left+i*sx}" y1="${top}" y2="${top+5*fh}" stroke="#555"/>`;
  frets.forEach((f,i)=>{const x=left+i*sx;
    if(f<0)s+=`<text x="${x}" y="${top-8}" text-anchor="middle" font-size="11" fill="#c0392b">✕</text>`;
    else if(f===0)s+=`<circle cx="${x}" cy="${top-11}" r="4" fill="none" stroke="#1e1b4b" stroke-width="1.5"/>`;
    else s+=`<circle cx="${x}" cy="${top+(f-base+.5)*fh}" r="6.5" fill="#6d28d9"/>`});
  return`<svg viewBox="0 0 ${w} ${h}">${s}</svg>`;
}
function chordMidis(frets,tuning){return frets.map((f,i)=>f<0?null:tuning[i]+f).filter(m=>m!=null)}

/* ---------------- fretboard ---------------- */
function fretboard(el,tuning,opt={}){
  const frets=opt.frets||15,cols=`${opt.open||50}px repeat(${frets},1fr)`,inst=opt.inst||'guitar',strings=[...tuning].map((m,i)=>({m,i})).reverse();
  let h=`<div class="fbwrap"><div class="fretboard" style="--open:${opt.open||50}px">`;
  strings.forEach(({m,i},k)=>{h+=`<div class="fstring" style="grid-template-columns:${cols}">`;
    for(let f=0;f<=frets;f++)h+=`<div class="fcell${f===0?' open':''}" data-m="${m+f}" style="--sw:${1+(strings.length-1-k)*.5}px;--nc:${noteColor(m+f)}"><span>${pcName(m+f)}</span></div>`;h+='</div>'});
  h+=`<div class="fnums" style="grid-template-columns:${cols}">${Array.from({length:frets+1},(_,f)=>`<span>${f===0?'open':f}${[3,5,7,9,15].includes(f)?' •':f===12?' ••':''}</span>`).join('')}</div></div></div>`;
  el.innerHTML=h;
  $$('.fcell',el).forEach(c=>c.addEventListener('pointerdown',()=>{const m=+c.dataset.m;playNote(m,1.2,0,{inst,hl:true});c.classList.add('hit');setTimeout(()=>c.classList.remove('hit'),300);opt.onNote?.(m)}));
  return{
    mark(pcs,root){$$('.fcell',el).forEach(c=>{const pc=+c.dataset.m%12;c.classList.toggle('show',pcs.includes(pc));c.classList.toggle('root',pc===root)})},
    markCells(ms){$$('.fcell',el).forEach(c=>c.classList.toggle('show',false));ms.forEach(([s,f])=>{const row=$$('.fstring',el)[strings.length-1-s];row&&row.children[f]?.classList.add('show')})},
    clear(){$$('.fcell',el).forEach(c=>c.classList.remove('show','root'))}
  };
}

/* ---------------- microphone pitch detection ---------------- */
function autoCorrelate(buf,sr){
  let SIZE=buf.length,rms=0;for(let i=0;i<SIZE;i++)rms+=buf[i]*buf[i];rms=Math.sqrt(rms/SIZE);if(rms<.012)return-1;
  let r1=0,r2=SIZE-1;const th=.2;for(let i=0;i<SIZE/2;i++)if(Math.abs(buf[i])<th){r1=i;break}for(let i=1;i<SIZE/2;i++)if(Math.abs(buf[SIZE-i])<th){r2=SIZE-i;break}
  buf=buf.slice(r1,r2);SIZE=buf.length;const c=new Float32Array(SIZE);
  for(let i=0;i<SIZE;i++){let s=0;for(let j=0;j<SIZE-i;j++)s+=buf[j]*buf[j+i];c[i]=s}
  let d=0;while(d<SIZE-1&&c[d]>c[d+1])d++;let mv=-1,mp=-1;for(let i=d;i<SIZE;i++)if(c[i]>mv){mv=c[i];mp=i}
  let T0=mp;const x1=c[T0-1],x2=c[T0],x3=c[T0+1],a=(x1+x3-2*x2)/2,b=(x3-x1)/2;if(a)T0-=b/(2*a);return sr/T0;
}
async function startPitch(cb){
  const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
  const c=ac(),src=c.createMediaStreamSource(stream),an=c.createAnalyser();an.fftSize=4096;src.connect(an);
  const buf=new Float32Array(an.fftSize);const smooth=[];
  const iv=setInterval(()=>{an.getFloatTimeDomainData(buf);let f=autoCorrelate(buf,c.sampleRate);
    if(f>30&&f<2500){smooth.push(f);if(smooth.length>4)smooth.shift();const s=[...smooth].sort((a,b)=>a-b);f=s[Math.floor(s.length/2)]}else smooth.length=0;cb(f)},70);
  return()=>{clearInterval(iv);stream.getTracks().forEach(t=>t.stop());src.disconnect()};
}
function freqToNote(f){const n=12*Math.log2(f/(store.settings.a4||440))+69,m=Math.round(n);return{m,cents:Math.round((n-m)*100)}}

/* ---------------- theory helpers ---------------- */
const SCALES={
  'Major (Ionian)':[0,2,4,5,7,9,11],'Natural minor (Aeolian)':[0,2,3,5,7,8,10],'Harmonic minor':[0,2,3,5,7,8,11],'Melodic minor':[0,2,3,5,7,9,11],
  'Major pentatonic':[0,2,4,7,9],'Minor pentatonic':[0,3,5,7,10],'Blues':[0,3,5,6,7,10],'Dorian':[0,2,3,5,7,9,10],'Phrygian':[0,1,3,5,7,8,10],
  'Lydian':[0,2,4,6,7,9,11],'Mixolydian':[0,2,4,5,7,9,10],'Locrian':[0,1,3,5,6,8,10],'Chromatic':[0,1,2,3,4,5,6,7,8,9,10,11],'Whole tone':[0,2,4,6,8,10],
  'Diminished (half-whole)':[0,1,3,4,6,7,9,10],'Phrygian dominant':[0,1,4,5,7,8,10]
};
const CHORDS={
  '':{n:'major',iv:[0,4,7]},'m':{n:'minor',iv:[0,3,7]},'dim':{n:'diminished',iv:[0,3,6]},'aug':{n:'augmented',iv:[0,4,8]},
  'sus2':{n:'suspended 2nd',iv:[0,2,7]},'sus4':{n:'suspended 4th',iv:[0,5,7]},'5':{n:'power chord',iv:[0,7,12]},'6':{n:'major 6th',iv:[0,4,7,9]},'m6':{n:'minor 6th',iv:[0,3,7,9]},
  'maj7':{n:'major 7th',iv:[0,4,7,11]},'7':{n:'dominant 7th',iv:[0,4,7,10]},'m7':{n:'minor 7th',iv:[0,3,7,10]},'m7b5':{n:'half-diminished',iv:[0,3,6,10]},
  'dim7':{n:'diminished 7th',iv:[0,3,6,9]},'mMaj7':{n:'minor-major 7th',iv:[0,3,7,11]},'add9':{n:'add 9',iv:[0,4,7,14]},'9':{n:'dominant 9th',iv:[0,4,7,10,14]},
  'maj9':{n:'major 9th',iv:[0,4,7,11,14]},'m9':{n:'minor 9th',iv:[0,3,7,10,14]},'11':{n:'dominant 11th',iv:[0,4,7,10,14,17]},'13':{n:'dominant 13th',iv:[0,4,10,14,21]},'7#9':{n:'7♯9 (Hendrix)',iv:[0,4,7,10,15]}
};

/* ---------------- piano drawer + misc UI ---------------- */
function setPiano(on){on=!!on;document.body.classList.toggle('piano-on',on);$('#pianoFab')?.classList.toggle('on',on);$('#pianoFab')?.setAttribute('aria-pressed',on)}
function setCrumbs(list){const l=list[list.length-1];document.title=(l&&l[0]?l[0]+' · ':'')+'Melodia'}
/* a small header strip used by sub-pages: back link + eyebrow */
function backBar(href,label){return`<a class="backlink" href="#/${href}">← ${label}</a>`}
/* progress ring svg: p in 0..1 */
function ring(p,size=64,stroke=7,col='url(#gradA)',inner=''){const r=(size-stroke)/2,c=2*Math.PI*r;
  return`<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="${stroke}"/>
  <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${col}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-Math.max(0,Math.min(1,p)))}" transform="rotate(-90 ${size/2} ${size/2})"/>
  ${inner?`<text x="50%" y="50%" text-anchor="middle" dominant-baseline="central" fill="#fff" font-weight="800" font-size="${size/4.2}">${inner}</text>`:''}</svg>`}

/* ---------------- visual effects (one shared canvas) ---------------- */
const fx=(()=>{
  let cv,c,parts=[],raf=0,last=0,W=0,H=0;const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const size=()=>{const d=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0)};
  const ready=()=>{if(reduce)return false;if(!cv){cv=document.getElementById('fx');if(!cv)return false;c=cv.getContext('2d');size();addEventListener('resize',size)}return true};
  function tick(t){const dt=last?Math.min(.05,(t-last)/1000):.016;last=t;c.clearRect(0,0,W,H);
    for(const p of parts){p.age+=dt;if(p.drag){p.vx*=Math.pow(p.drag,dt*60);p.vy*=Math.pow(p.drag,dt*60)}p.vy+=(p.g||0)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.spin)p.rot+=p.spin*dt}
    parts=parts.filter(p=>p.age<p.life&&p.y<H+60);
    for(const p of parts){const a=1-p.age/p.life;
      if(p.k==='beam'){c.globalCompositeOperation='lighter';const h=p.h*Math.min(1,.3+p.age*5),g=c.createLinearGradient(0,p.y-h,0,p.y);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,p.col);c.globalAlpha=a*.6;c.fillStyle=g;c.fillRect(p.x-p.w/2,p.y-h,p.w,h)}
      else if(p.k==='spark'){c.globalCompositeOperation='lighter';c.globalAlpha=a;c.fillStyle=p.col;c.beginPath();c.arc(p.x,p.y,p.r*(.4+a*.6),0,6.283);c.fill()}
      else if(p.k==='ring'){c.globalCompositeOperation='lighter';c.globalAlpha=a*.8;c.strokeStyle=p.col;c.lineWidth=3*a+.5;c.beginPath();c.arc(p.x,p.y,p.r+p.age*p.grow,0,6.283);c.stroke()}
      else{c.globalCompositeOperation='source-over';c.globalAlpha=Math.min(1,a*2.5);c.save();c.translate(p.x,p.y);c.rotate(p.rot);c.fillStyle=p.col;c.fillRect(-p.r,-p.r*.45,p.r*2,p.r*.9);c.restore()}}
    c.globalAlpha=1;c.globalCompositeOperation='source-over';
    if(parts.length)raf=requestAnimationFrame(tick);else{raf=0;last=0;c.clearRect(0,0,W,H)}}
  const add=ps=>{parts.push(...ps);if(parts.length>900)parts.splice(0,parts.length-900);if(!raf)raf=requestAnimationFrame(tick)};
  const sparks=(x,y,col,n,spd,up=60)=>Array.from({length:n},()=>{const a=Math.random()*6.283,s=spd*(.35+Math.random()*.8);return{k:'spark',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-up,g:420,drag:.96,r:1.8+Math.random()*2.6,col:col||pick(NOTE_COLORS),age:0,life:.5+Math.random()*.55}});
  return{
    burst(x,y,col,n=18,spd=240){if(!ready())return;add([...sparks(x,y,col,n,spd),{k:'ring',x,y,r:6,grow:160,col:col||'#fff',age:0,life:.45}])},
    burstEl(el,col,n){if(!el)return;const r=el.getBoundingClientRect();this.burst(r.left+r.width/2,r.top+r.height/2,col,n)},
    note(m){if(!document.body.classList.contains('piano-on')||!ready())return;const k=keyEl[m];if(!k)return;const r=k.getBoundingClientRect();if(!r.width||r.top>H)return;
      const col=noteColor(m),x=r.left+r.width/2;add([{k:'beam',x,y:r.top+2,w:r.width*.85,h:150+Math.random()*60,vx:0,vy:-30,col,age:0,life:.75},...sparks(x,r.top,col,5,90,160)])},
    confetti(n=160){if(!ready())return;add(Array.from({length:n},()=>({k:'conf',x:Math.random()*W,y:-20-Math.random()*H*.3,vx:(Math.random()-.5)*160,vy:80+Math.random()*220,g:260,drag:.99,r:4+Math.random()*4,rot:Math.random()*6,spin:(Math.random()-.5)*12,col:pick(NOTE_COLORS),age:0,life:3.5+Math.random()*1.5})))}
  };
})();
