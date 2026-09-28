/* =========================================================
   EXAMS — graded theory practice (ABRSM-style Grades 1–8)
   1. spelled-pitch theory engine (keys, intervals, chords)
   2. notation renderers (single stave + SATB grand stave)
   3. four-part voice-leading checker + automatic voicer
   4. question generators and practice papers
   5. views: hub, grade pages, paper runner,
      Melody Workshop, Harmony Workshop
   All questions are generated originally; not ABRSM material.
   ========================================================= */

/* ---------- 1. spelled pitches & keys ---------- */
const LET='CDEFGAB',LPC=[0,2,4,5,7,9,11];
function N(s){const m=/^([A-G])(bb|b|x|##|#)?(-?\d)$/.exec(s);return{l:LET.indexOf(m[1]),a:({bb:-2,b:-1,'#':1,'##':2,x:2})[m[2]]||0,o:+m[3]}}
const nMidi=n=>12*(n.o+1)+LPC[n.l]+n.a,nDia=n=>n.o*7+n.l,pcOf=n=>((nMidi(n)%12)+12)%12;
const ACC={'-2':'𝄫','-1':'♭','0':'♮','1':'♯','2':'𝄪'};
const nName=n=>LET[n.l]+(n.a?ACC[n.a]:'');
function mv(n,steps,semis){const d=nDia(n)+steps,l=((d%7)+7)%7,o=Math.floor(d/7);return{l,o,a:nMidi(n)+semis-(12*(o+1)+LPC[l])}}
const withO=(n,o)=>({l:n.l,a:n.a,o});
const fitRange=(n,lo,hi)=>{let o=n.o;while(nMidi({...n,o})<lo)o++;while(nMidi({...n,o})>hi&&nMidi({...n,o:o-1})>=lo)o--;return{...n,o}};
const rng=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const MAJ_BY_ACC={0:'C',1:'G',2:'D',3:'A',4:'E',5:'B',6:'F#',7:'C#','-1':'F','-2':'Bb','-3':'Eb','-4':'Ab','-5':'Db','-6':'Gb','-7':'Cb'};
function mkKey(acc,minor){let t=N(MAJ_BY_ACC[acc]+'4');if(minor)t=mv(t,-2,-3);return{acc,minor:!!minor,t:{l:t.l,a:t.a}}}
const keyName=k=>nName(k.t)+(k.minor?' minor':' major');
function sigAcc(acc,l){const L=LET[l];if(acc>0)return'FCGDAEB'.slice(0,acc).includes(L)?1:0;if(acc<0)return'BEADGCF'.slice(0,-acc).includes(L)?-1:0;return 0}
const FORMS={maj:[0,2,4,5,7,9,11],nat:[0,2,3,5,7,8,10],harm:[0,2,3,5,7,8,11],mel:[0,2,3,5,7,9,11]};
function degNote(k,deg,oct=4,form){form=form||(k.minor?'harm':'maj');const st=FORMS[form],q=Math.floor(deg/7),r=((deg%7)+7)%7;return mv({l:k.t.l,a:k.t.a,o:oct},deg,st[r]+12*q)}
const GK={1:{M:[0,1,2,-1],m:[]},2:{M:rng(-3,3),m:[0,1,-1]},3:{M:rng(-4,4),m:rng(-4,4)},4:{M:rng(-5,5),m:rng(-5,5)},5:{M:rng(-7,7),m:rng(-7,7)},6:{M:rng(-4,4),m:rng(-4,4)},7:{M:rng(-5,5),m:rng(-5,5)},8:{M:rng(-6,6),m:rng(-6,6)}};
function pickKey(g,minorOk=true){const K=GK[Math.min(8,Math.max(1,g))],minor=minorOk&&K.m.length>0&&Math.random()<.42;return mkKey(pick(minor?K.m:K.M),minor)}
const ORD=['unison','2nd','3rd','4th','5th','6th','7th','octave'];
function ivName(a,b){let lo=a,hi=b;if(nDia(b)<nDia(a))[lo,hi]=[b,a];
  const num=nDia(hi)-nDia(lo)+1,semis=nMidi(hi)-nMidi(lo),oct=num>8?Math.floor((num-2)/7):0,sn=num-7*oct,s0=semis-12*oct;
  const perf={1:0,4:5,5:7,8:12}[sn],maj={2:2,3:4,6:9,7:11}[sn];
