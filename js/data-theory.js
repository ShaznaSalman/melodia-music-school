/* =========================================================
   THEORY CURRICULUM — Basic → Intermediate → Advanced
   Play-button helpers: chord / sequence / progression / rhythm
   ========================================================= */
const pc=(l,n,x='')=>`<button class="play" data-chord="${n}" ${x}>${l}</button>`;
const ps=(l,n,t=120,x='')=>`<button class="play" data-seq="${n}" data-tempo="${t}" ${x}>${l}</button>`;
const pp=(l,n,t=100)=>`<button class="play" data-prog="${n}" data-tempo="${t}">${l}</button>`;
const pr=(l,n,t=100)=>`<button class="play" data-rhythm="${n}" data-tempo="${t}">${l}</button>`;
const pd=(l,n,t=100)=>`<button class="play" data-drums="${n}" data-tempo="${t}">${l}</button>`;
const V={C:'C4 E4 G4',Dm:'D4 F4 A4',Em:'B3 E4 G4',F:'C4 F4 A4',G:'B3 D4 G4',Am:'C4 E4 A4',Bdim:'B3 D4 F4',G7:'B3 D4 F4 G4',E7:'B3 E4 G#4 D4',D7:'C4 D4 F#4 A4',Fm:'C4 F4 Ab4',Ab:'C4 Eb4 Ab4',Bb:'D4 F4 Bb4',Eb:'Eb4 G4 Bb4',A7:'C#4 E4 G4 A4'};

const LEVELS={basic:{n:'Basic',c:'b-basic',d:'Start here. Notes, rhythm, reading music and your first scales and chords.'},
  inter:{n:'Intermediate',c:'b-inter',d:'Keys, intervals, chord progressions, sevenths and improvisation.'},
  adv:{n:'Advanced',c:'b-adv',d:'Modes, jazz harmony, modulation, voice leading, form and composition.'}};

const LESSONS=[
/* ======================= BASIC ======================= */
{id:'music-basics',level:'basic',icon:'🎵',title:'What is Music? The 7 Building Blocks',sum:'Pitch, rhythm, melody, harmony, timbre, dynamics and texture.',
body:`<p>Every piece of music — from a lullaby to a symphony — is made from the same few ingredients. Learn to hear them and you'll understand any song better.</p>
<h3>1. Pitch — how high or low</h3><p>Pitch depends on how fast something vibrates (its <b>frequency</b>, measured in Hertz). Faster = higher.</p>
<p>${ps('Low C (C3)','C3:2')} ${ps('Middle C (C4)','C4:2')} ${ps('High C (C6)','C6:2')}</p>
<h3>2. Rhythm — when sounds happen</h3><p>The pattern of long and short sounds in time. The steady pulse underneath is the <b>beat</b>.</p><p>${pr('Steady beat','1 1 1 1 1 1 1 1')} ${pr('A rhythm','1 .5 .5 1 1 .5 .5 .5 .5 2')}</p>
<h3>3. Melody — a tune</h3><p>A series of pitches in rhythm that we hear as one idea — the part you sing along to.</p><p>${ps('A short melody','C4 C4 G4 G4 A4 A4 G4:2',140)}</p>
