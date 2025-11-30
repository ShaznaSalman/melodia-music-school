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
