/* =========================================================
   Melodia — start-up
   ========================================================= */
buildPiano();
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
