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
