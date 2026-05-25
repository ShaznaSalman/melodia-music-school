/* =========================================================
   Melodia — main screens
   Journey map · Lesson stepper · Practice arcade · Melody Hero
   Studio · Instruments · Me · first-visit onboarding
   ========================================================= */
const WORLDS=[
  {k:'basic',n:'Foundations',icon:'🌱',c:'#3ee69a',d:'Notes, rhythm, reading music, first scales & chords'},
  {k:'inter',n:'Harmony & Keys',icon:'🌊',c:'#22d3ee',d:'Intervals, keys, progressions, 7ths & improvising'},
  {k:'adv',n:'Mastery',icon:'🌌',c:'#ff4fd8',d:'Modes, jazz harmony, modulation, form & composing'},
  {k:'pro',n:'Exam Track',icon:'🎓',c:'#ffd23f',d:'Grades 5–8: harmony, figured bass, chromatic chords, composition & analysis'}];
const DAILY_GOAL=15;
const lessonIndex=id=>LESSONS.findIndex(l=>l.id===id);
const myInst=()=>INSTRUMENTS.find(i=>i.id===store.profile?.inst)||INSTRUMENTS[0];
function currentLesson(){const s=store.profile?.start||0;return LESSONS.slice(s).find(l=>!store.lessons[l.id])||LESSONS.find(l=>!store.lessons[l.id])||null}
const todayMin=()=>Math.round((store.time[today()]||0)/60);
const EAR_COLORS={intervals:'#22d3ee',chords:'#c084fc',scales:'#4ade80',progressions:'#ffa62b',melody:'#ff4d6d',noteid:'#60a5fa',rhythm:'#ffd23f'};
const starStr=n=>'★'.repeat(n)+'☆'.repeat(3-n);
const soundFor=I=>['piano','guitar','bass','violin','flute'].includes(I.sound)?I.sound:'piano';

/* ======================= JOURNEY (home) ======================= */
VIEWS.home=el=>{
  setCrumbs([['Journey']]);
