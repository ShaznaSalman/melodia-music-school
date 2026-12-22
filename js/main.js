/* =========================================================
   Melodia — start-up
   ========================================================= */
buildPiano();
buildDock();
renderXP();

/* sound popover */
const SOUNDS=[['piano','🎹','Piano'],['guitar','🎸','Guitar'],['bass','🎸','Bass'],['violin','🎻','Strings'],['flute','🪈','Flute'],['organ','⛪','Organ'],['synth','🎛️','Synth']];
function drawSounds(){$('#instPick').innerHTML=SOUNDS.map(([k,i,n])=>`<button data-s="${k}" class="${store.settings.inst===k?'on':''}"><span>${i}</span>${n}</button>`).join('')}
drawSounds();
$('#instPick').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;store.settings.inst=b.dataset.s;persist();drawSounds();playChord([60,64,67],1)};
$('#soundBtn').onclick=e=>{e.stopPropagation();const p=$('#soundPop');p.classList.toggle('open');$('#soundBtn').setAttribute('aria-expanded',p.classList.contains('open'));if(p.classList.contains('open'))drawSounds()};
document.addEventListener('click',e=>{if(!e.target.closest('.sound'))$('#soundPop').classList.remove('open')});
$('#vol').value=store.settings.vol;
$('#vol').oninput=e=>{store.settings.vol=+e.target.value;persist();if(master)master.gain.value=store.settings.vol/100};

/* piano label preferences */
const applyLabels=()=>{const s=store.settings;$('#piano').classList.toggle('nonames',s.names===false);$('#piano').classList.toggle('nokeys',s.keys===false);document.body.classList.toggle('nocolors',s.colors===false);
  $('#showNames').checked=s.names!==false;$('#showKeys').checked=s.keys!==false;$('#showColors').checked=s.colors!==false};
[['showNames','names'],['showKeys','keys'],['showColors','colors']].forEach(([id,k])=>$('#'+id).onchange=e=>{store.settings[k]=e.target.checked;persist();applyLabels()});
applyLabels();

/* piano drawer: each screen decides; the user can override until they navigate */
/* in lessons the piano starts hidden; if you open (or close) it there, later lessons remember that */
const rememberLessonPiano=on=>{if(/^#\/learn\//.test(location.hash)){store.settings.lessonPiano=on;persist()}};
$('#pianoFab').onclick=()=>{const on=!document.body.classList.contains('piano-on');setPiano(on);rememberLessonPiano(on);ac()};
$('#pianoClose').onclick=()=>{setPiano(false);rememberLessonPiano(false)};
addEventListener('keydown',e=>{if(e.key==='`'&&!/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)){e.preventDefault();$('#pianoFab').click()}if(e.key==='Escape')$('#soundPop').classList.remove('open')});

route();
if(!store.profile)setTimeout(()=>onboarding(),350);
