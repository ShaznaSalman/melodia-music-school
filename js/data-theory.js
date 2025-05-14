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
