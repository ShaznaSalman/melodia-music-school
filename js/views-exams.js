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
  const q=perf!=null?{0:'perfect',1:'augmented','-1':'diminished'}[s0-perf]:{0:'major','-1':'minor',1:'augmented','-2':'diminished'}[s0-maj];
  return(oct?'compound ':'')+(q||'?')+' '+ORD[sn-1]}

/* ---------- 2a. single-stave renderer ---------- */
const CLEF_REF={treble:30,bass:18,alto:24,tenor:22};
const KS_POS={treble:['F5 C5 G5 D5 A4 E5 B4','B4 E5 A4 D5 G4 C5 F4'],bass:['F3 C3 G3 D3 A2 E3 B2','B2 E3 A2 D3 G2 C3 F2'],alto:['F4 C4 G4 D4 A3 E4 B3','B3 E4 A3 D4 G3 C4 F3'],tenor:['F3 C4 G3 D4 A3 E4 B3','B3 E4 A3 D4 G3 C4 F3']};
const INK='#1e1b4b',SP=10,FONT='font-family="Segoe UI Symbol,Cambria Math,serif"';
function clefG(clef,x,base){
  if(clef==='treble')return`<text x="${x}" y="${base+10}" font-size="74" fill="${INK}" ${FONT}>𝄞</text>`;
  if(clef==='bass')return`<text x="${x+2}" y="${base-5}" font-size="52" fill="${INK}" ${FONT}>𝄢</text>`;
  const yc=base-(28-CLEF_REF[clef])*SP/2;   // middle C line
  return`<g fill="${INK}" stroke="${INK}"><rect x="${x+2}" y="${yc-20}" width="5" height="40" stroke="none"/><rect x="${x+10}" y="${yc-20}" width="1.8" height="40" stroke="none"/>
    <path d="M${x+12} ${yc-1} C${x+22} ${yc-4} ${x+27} ${yc-10} ${x+25} ${yc-15} C${x+23} ${yc-21} ${x+15} ${yc-21} ${x+15} ${yc-15}" fill="none" stroke-width="3"/>
    <path d="M${x+12} ${yc+1} C${x+22} ${yc+4} ${x+27} ${yc+10} ${x+25} ${yc+15} C${x+23} ${yc+21} ${x+15} ${yc+21} ${x+15} ${yc+15}" fill="none" stroke-width="3"/></g>`}
const accSVG=(a,x,y,col=INK)=>`<text x="${x}" y="${y+(a<0?4:7)}" font-size="${Math.abs(a)===2?17:21}" fill="${col}" text-anchor="middle" ${FONT}>${ACC[a]}</text>`;
function headSVG(x,y,d,col){if(d==='w')return`<ellipse cx="${x}" cy="${y}" rx="7.6" ry="5" fill="none" stroke="${col}" stroke-width="2.6"/>`;
  const open=d==='h';return`<ellipse cx="${x}" cy="${y}" rx="6.6" ry="4.7" transform="rotate(-20 ${x} ${y})" fill="${open?'#fff':col}" stroke="${col}" stroke-width="${open?1.9:1}"/>`}
function stemSVG(sx,y1,y2,d,col){if(d==='w')return'';let s=`<line x1="${sx}" x2="${sx}" y1="${y1}" y2="${y2}" stroke="${col}" stroke-width="1.6"/>`;const up=y2<y1,fl=d==='e'?1:d==='s'?2:0;
  for(let i=0;i<fl;i++){const fy=y2+(up?i*8:-i*8);s+=up?`<path d="M${sx} ${fy} q2 7 9 11 q-3 -1 -9 -4z" fill="${col}" stroke="${col}" stroke-width="1.3"/>`:`<path d="M${sx} ${fy} q2 -7 9 -11 q-3 1 -9 4z" fill="${col}" stroke="${col}" stroke-width="1.3"/>`}return s}
function restSVG(x,base,d,dot,col){const mid=base-2*SP;let s;
  if(d==='w')s=`<rect x="${x-7}" y="${base-3*SP}" width="14" height="5" fill="${col}"/>`;
  else if(d==='h')s=`<rect x="${x-7}" y="${mid-5}" width="14" height="5" fill="${col}"/>`;
  else if(d==='q')s=`<path d="M${x+2} ${mid-14} L${x-4} ${mid-6} L${x+2} ${mid+1} L${x-4} ${mid+7} Q${x-7} ${mid+11} ${x} ${mid+14}" fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round"/>`;
  else{const n=d==='e'?1:2;s=`<line x1="${x+4}" y1="${mid-8}" x2="${x-2}" y2="${mid+12}" stroke="${col}" stroke-width="1.6"/>`;for(let i=0;i<n;i++)s+=`<circle cx="${x-2+i*-1}" cy="${mid-5+i*8}" r="2.8" fill="${col}"/><path d="M${x-2+i*-1} ${mid-3+i*8} Q${x+2} ${mid-2+i*8} ${x+4-i*1.5} ${mid-8+i*8}" stroke="${col}" stroke-width="1.4" fill="none"/>`}
  if(dot)s+=`<circle cx="${x+11}" cy="${mid-5}" r="2" fill="${col}"/>`;return s}
const WD={w:56,h:44,q:36,e:30,s:28},DU={w:16,h:8,q:4,e:2,s:1};
/* beaming groups (in semiquavers) for a time signature */
function beatFor(ts){const sp=TSD[ts];if(!sp)return[4];if(typeof sp[0]==='string')return sp[0].split('').map(n=>n*2);return{q:[4],h:[4],e:[6],'q.':[6],'h.':[4]}[sp[1]]||[4]}
function beamSVG(gr,col){if(gr.length===1){const n=gr[0];return stemSVG(n.up?n.x+5.9:n.x-5.9,n.y,n.up?n.y-34:n.y+34,n.d,col)}
  const up=gr.reduce((a,n)=>a+n.rel,0)/gr.length<4,sx=n=>up?n.x+5.9:n.x-5.9,f=gr[0],l=gr[gr.length-1],sl=Math.max(-.12,Math.min(.12,(l.y-f.y)/(sx(l)-sx(f)||1)));
  let c=(up?f.y-32:f.y+32);gr.forEach(n=>{const by=c+sl*(sx(n)-sx(f));if(up&&n.y-by<28)c-=28-(n.y-by);if(!up&&by-n.y<28)c+=28-(by-n.y)});
  const Bx=x=>c+sl*(x-sx(f)),th=5,o2=up?8:-8;let s='';
  gr.forEach(n=>s+=`<line x1="${sx(n)}" x2="${sx(n)}" y1="${n.y}" y2="${Bx(sx(n))+(up?0:0)}" stroke="${col}" stroke-width="1.6"/>`);
  const bar=(x1,x2,off)=>`<polygon points="${x1},${Bx(x1)+off} ${x2},${Bx(x2)+off} ${x2},${Bx(x2)+off+(up?th:-th)} ${x1},${Bx(x1)+off+(up?th:-th)}" fill="${col}"/>`;
  s+=bar(sx(f),sx(l),0);
  gr.forEach((n,i)=>{if(n.d!=='s')return;const nx=gr[i+1],pv=gr[i-1];if(nx&&nx.d==='s')s+=bar(sx(n),sx(nx),o2);else if(!(pv&&pv.d==='s'))s+=nx?bar(sx(n),sx(n)+9,o2):bar(sx(n)-9,sx(n),o2)});
  return s}
/* items: {n,d,dot,rest,chord:[n],q(unknown box),bar,end,col,lab,top,acc(force accidental)} */
function scoreSVG(o){
  const clef=o.clef||'treble',base=95,ref=CLEF_REF[clef],Y=d=>base-(d-ref)*SP/2,ks=o.ks||0;let x=10,b='';
  const BT=o.beat||(o.time?beatFor(o.time):null);let pos=0,grp=[],gk=-1;const gIdx=p=>{if(!BT)return 0;let t=0,i=0;while(t+BT[i%BT.length]<=p){t+=BT[i%BT.length];i++}return i};const flush=()=>{if(grp.length)b+=beamSVG(grp,grp[0].col);grp=[]};
  b+=clefG(clef,x,base);x+=40;
  if(ks){KS_POS[clef][ks>0?0:1].split(' ').slice(0,Math.abs(ks)).forEach((p,i)=>b+=accSVG(ks>0?1:-1,x+4+i*10,Y(nDia(N(p)))));x+=Math.abs(ks)*10+6}
  if(o.time){const[t1,t2]=o.time.split('/');b+=`<text x="${x+10}" y="${base-21}" font-size="23" font-weight="800" text-anchor="middle" fill="${INK}" font-family="Georgia,serif">${t1}</text><text x="${x+10}" y="${base-1}" font-size="23" font-weight="800" text-anchor="middle" fill="${INK}" font-family="Georgia,serif">${t2}</text>`;x+=26}
  x+=16;
  for(const it of(o.items||[])){
    if(it.bar||it.end||it.q||it.rest||it.chord||!BT||!['e','s'].includes(it.d)||it.stem!=null)flush();
    if(it.bar){pos=0;b+=`<line x1="${x}" x2="${x}" y1="${base-4*SP}" y2="${base}" stroke="${INK}" stroke-width="1.4"/>`;x+=18;continue}
    if(it.end){b+=`<line x1="${x}" x2="${x}" y1="${base-4*SP}" y2="${base}" stroke="${INK}" stroke-width="1.4"/><rect x="${x+4}" y="${base-4*SP}" width="4" height="${4*SP}" fill="${INK}"/>`;x+=16;continue}
    const col=it.col||INK,w=(it.q?40:WD[it.d]||36)+(it.dot?8:0),dur=(DU[it.d]||0)*(it.dot?1.5:1);
    if(it.q){b+=`<rect x="${x-13}" y="${base-4*SP-7}" width="28" height="${4*SP+14}" rx="6" fill="rgba(124,92,255,.14)" stroke="#7c5cff" stroke-dasharray="3 3"/><text x="${x+1}" y="${base-2*SP+7}" text-anchor="middle" font-size="20" font-weight="800" fill="#7c5cff">?</text>`}
    else if(it.rest)b+=restSVG(x,base,it.d,it.dot,col);
    else{const ns=it.chord||[it.n],rels=ns.map(n=>nDia(n)-ref),mn=Math.min(...rels),mx=Math.max(...rels);
      for(let r=-2;r>=mn;r-=2)b+=`<line x1="${x-11}" x2="${x+11}" y1="${Y(r+ref)}" y2="${Y(r+ref)}" stroke="${INK}" stroke-width="1.3"/>`;
      for(let r=10;r<=mx;r+=2)b+=`<line x1="${x-11}" x2="${x+11}" y1="${Y(r+ref)}" y2="${Y(r+ref)}" stroke="${INK}" stroke-width="1.3"/>`;
      let ai=0;[...ns].sort((p,q)=>nDia(q)-nDia(p)).forEach(n=>{if(it.acc||n.a!==sigAcc(ks,n.l)){b+=accSVG(n.a,x-15-(ai%2)*11,Y(nDia(n)),col);ai++}});
      ns.forEach(n=>b+=headSVG(x,Y(nDia(n)),it.d,col));
      const up=it.stem!=null?it.stem:(mn+mx)/2<4;
      if(BT&&!it.chord&&it.stem==null&&['e','s'].includes(it.d)){const k=gIdx(pos);if(grp.length&&k!==gk)flush();gk=k;grp.push({x,y:Y(mn+ref),rel:mn,d:it.d,col,up})}
      else b+=stemSVG(up?x+5.9:x-5.9,up?Y(mn+ref):Y(mx+ref),up?Y(mx+ref)-34:Y(mn+ref)+34,it.d,col);
      if(it.dot)ns.forEach(n=>{const r=nDia(n)-ref;b+=`<circle cx="${x+12}" cy="${Y(nDia(n))-(r%2===0?SP/2:0)}" r="2.1" fill="${col}"/>`})}
    if(it.lab!=null)b+=`<text x="${x}" y="143" text-anchor="middle" font-size="12.5" font-weight="700" fill="${it.labCol||'#5b5578'}" font-family="Inter,Segoe UI,sans-serif">${it.lab}</text>`;
    if(it.top!=null)b+=`<text x="${x}" y="20" text-anchor="middle" font-size="13" font-weight="800" fill="#5b3fa8" font-family="Inter,Segoe UI,sans-serif">${it.top}</text>`;
    pos+=dur;x+=w}flush();
  const W=Math.max(o.w||0,x+12);let lines='';for(let i=0;i<5;i++)lines+=`<line x1="6" x2="${W-4}" y1="${base-i*SP}" y2="${base-i*SP}" stroke="#2e2a4f" stroke-width="1.2"/>`;
  return`<svg class="score" viewBox="0 0 ${W} 150" style="max-width:${Math.round(W*1.3)}px">${lines}${b}</svg>`}
function octFor(l,clef,lo=-2,hi=4){const ref=CLEF_REF[clef];for(let o=1;o<=7;o++){const r=o*7+l-ref;if(r>=lo&&r<=hi)return o}return 4}
const clefFor=g=>g<=3?pick(['treble','treble','bass']):g===4?pick(['treble','bass','alto']):pick(['treble','bass','alto','tenor']);

/* ---------- 2b. SATB grand-stave renderer ---------- */
const VO=['S','A','T','B'],VN={S:'soprano',A:'alto',T:'tenor',B:'bass'};
const GS={TB:92,BB:188,cw:78};
function gsSVG(o){
  const ks=o.ks||0,{TB,BB}=GS,cw=o.cw||GS.cw,YT=d=>TB-(d-30)*SP/2,YB=d=>BB-(d-18)*SP/2;let x=14,b='';
  b+=`<line x1="10" x2="10" y1="${TB-40}" y2="${BB}" stroke="${INK}" stroke-width="2"/>`+clefG('treble',x,TB)+clefG('bass',x,BB);x+=40;
  if(ks){[['treble',TB,YT],['bass',BB,YB]].forEach(([c,_,Yf])=>KS_POS[c][ks>0?0:1].split(' ').slice(0,Math.abs(ks)).forEach((p,i)=>b+=accSVG(ks>0?1:-1,x+4+i*10,Yf(nDia(N(p))))));x+=Math.abs(ks)*10+6}
  x+=10;const x0=x,cols=o.cols||[];let hits='';
  cols.forEach((c,i)=>{const cx=x0+i*cw+cw/2;
    if(o.sel&&o.sel.c===i)b+=`<rect x="${cx-cw/2+4}" y="34" width="${cw-8}" height="${BB-20}" rx="12" fill="rgba(124,92,255,.10)" stroke="rgba(124,92,255,.35)"/>`;
    const stv={S:[YT,30,true],A:[YT,30,false],T:[YB,18,true],B:[YB,18,false]};
    const shift={S:0,A:0,T:0,B:0};if(c.S&&c.A&&nDia(c.S)-nDia(c.A)===1)shift.S=10;if(c.T&&c.B&&nDia(c.T)-nDia(c.B)===1)shift.T=10;
    [['S','A'],['T','B']].forEach(pair=>{let ai=0;pair.forEach(v=>{const n=c[v];if(!n)return;if(n.a!==sigAcc(ks,n.l)){const[Yf]=stv[v];b+=accSVG(n.a,cx-15-ai*11,Yf(nDia(n)),noteCol(c,v,o));ai++}})});
    VO.forEach(v=>{const n=c[v];if(!n)return;const[Yf,ref,up]=stv[v],d=nDia(n),rel=d-ref,y=Yf(d),hx=cx+shift[v],col=noteCol(c,v,o);
      for(let r=-2;r>=rel;r-=2)b+=`<line x1="${hx-11}" x2="${hx+11}" y1="${Yf(r+ref)}" y2="${Yf(r+ref)}" stroke="${INK}" stroke-width="1.3"/>`;
      for(let r=10;r<=rel;r+=2)b+=`<line x1="${hx-11}" x2="${hx+11}" y1="${Yf(r+ref)}" y2="${Yf(r+ref)}" stroke="${INK}" stroke-width="1.3"/>`;
      b+=headSVG(hx,y,'h',col)+stemSVG(up?hx+5.9:hx-5.9,y,up?y-32:y+32,'h',col);
      if(o.sel&&o.sel.c===i&&o.sel.v===v)b+=`<circle cx="${hx}" cy="${y}" r="11" fill="none" stroke="#ffb020" stroke-width="2.5"/>`;
      b+=`<ellipse class="hd" data-c="${i}" data-v="${v}" cx="${hx}" cy="${y}" rx="10" ry="8" fill="transparent" style="cursor:pointer"/>`});
    if(o.sel&&o.sel.c===i&&!c[o.sel.v])b+=`<text x="${cx}" y="${o.sel.v==='S'||o.sel.v==='A'?TB+28:BB+28}" text-anchor="middle" font-size="11" font-weight="700" fill="#7c5cff" font-family="Inter,sans-serif">+${o.sel.v}</text>`;
    (c.fig||[]).forEach((f,k)=>b+=`<text x="${cx}" y="${BB+56+k*15}" text-anchor="middle" font-size="14" font-weight="700" fill="${INK}" font-family="Georgia,serif">${f}</text>`);
    if(c.lab)b+=`<text x="${cx}" y="${BB+(c.fig?.length?60+c.fig.length*15:44)}" text-anchor="middle" font-size="14" font-weight="800" fill="#5b3fa8" font-family="Inter,Segoe UI,sans-serif">${c.lab}</text>`;
    if(c.top)b+=`<text x="${cx}" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#5b5578" font-family="Inter,sans-serif">${c.top}</text>`;
    if(o.hit)hits+=`<rect class="hit" data-c="${i}" x="${cx-cw/2}" y="0" width="${cw}" height="${BB+20}" fill="transparent"/>`});
  const W=Math.max(o.w||0,x0+cols.length*cw+18);let L='';
  for(let i=0;i<5;i++)L+=`<line x1="10" x2="${W-6}" y1="${TB-i*SP}" y2="${TB-i*SP}" stroke="#2e2a4f" stroke-width="1.2"/><line x1="10" x2="${W-6}" y1="${BB-i*SP}" y2="${BB-i*SP}" stroke="#2e2a4f" stroke-width="1.2"/>`;
  L+=`<line x1="${W-6}" x2="${W-6}" y1="${TB-40}" y2="${BB}" stroke="${INK}" stroke-width="3"/>`;
  const H=BB+(o.tall?104:62);
  return`<svg class="score gstave" viewBox="0 0 ${W} ${H}" data-x0="${x0}" data-cw="${cw}" style="max-width:${Math.round(W*1.3)}px">${L}${hits}${b}</svg>`}
function noteCol(c,v,o){if(c.err&&c.err[v])return'#e11d48';if(o.given&&!o.given[v])return'#6d28d9';return INK}

/* ---------- 3. chords, figures, voice-leading checks, auto-voicing ---------- */
const VR={S:[60,81],A:[55,74],T:[48,67],B:[40,62]};
function parseRN(t){const m=/^(vii|iii|vi|iv|ii|v|i)(°|\+)?(7)?([abcd])?$/i.exec(t);return{deg:['i','ii','iii','iv','v','vi','vii'].indexOf(m[1].toLowerCase()),seven:!!m[3],inv:m[4]?'abcd'.indexOf(m[4]):0}}
function chordTones(k,ch){const form=k.minor?(ch.deg===4||ch.deg===6?'harm':'nat'):'maj';return[0,2,4,6].slice(0,ch.seven?4:3).map(i=>degNote(k,ch.deg+i,4,form))}
function rnLabel(k,ch){const t=chordTones(k,ch).map(nMidi),a=(t[1]-t[0]+12)%12,b=(t[2]-t[0]+12)%12,R=['I','II','III','IV','V','VI','VII'][ch.deg];
  const s=a===4&&b===7?R:a===3&&b===7?R.toLowerCase():a===3&&b===6?R.toLowerCase()+'°':a===4&&b===8?R+'+':R;return s+(ch.seven?'7':'')+(ch.inv?'abcd'[ch.inv]:'')}
const lnIdx=ch=>ch.deg===4?1:ch.deg===6?0:-1;
function figOf(k,ch){const F=ch.seven?[['7'],['6','5'],['4','3'],['4','2']]:[[],['6'],['6','4']];const lines=[...F[ch.inv]],t=chordTones(k,ch),bass=t[ch.inv];
  t.forEach((n,i)=>{if(i===ch.inv||n.a===sigAcc(k.acc,n.l))return;const num=((nDia(n)-nDia(bass))%7+7)%7+1,sym=ACC[n.a],j=lines.indexOf(String(num));
    if(j>=0)lines[j]=sym+num;else if(num===3)lines.push(sym);else lines.unshift(sym+num)});return lines}
function cands(k,ch,fix={}){
  const t=chordTones(k,ch),ln=lnIdx(ch),tIdx=n=>t.findIndex(x=>x.l===n.l&&x.a===n.a);
  const opts=v=>{if(fix[v])return[{n:fix[v],ti:tIdx(fix[v])}];const r=VR[v],out=[];(v==='B'?[t[ch.inv]]:t).forEach(tn=>{for(let o=1;o<=6;o++){const n=withO(tn,o),m=nMidi(n);if(m>=r[0]&&m<=r[1])out.push({n,ti:t.indexOf(tn)})}});return out};
  const S=opts('S'),A=opts('A'),T=opts('T'),B=opts('B'),res=[];
  for(const b of B)for(const tt of T){const mt=nMidi(tt.n);if(mt<nMidi(b.n))continue;for(const a of A){const ma=nMidi(a.n);if(ma<mt||ma-mt>12)continue;for(const s of S){const ms=nMidi(s.n);if(ms<ma||ms-ma>12)continue;
    const ti=[s.ti,a.ti,tt.ti,b.ti];if(ti.includes(-1)||!ti.includes(0)||!ti.includes(1)||(ch.seven&&!ti.includes(3)))continue;
    if(ln>=0&&ti.filter(x=>x===ln).length>1)continue;if(ch.seven&&ti.filter(x=>x===3).length>1)continue;
    if(!ch.seven&&ch.inv===2&&ti.filter(x=>x===2).length<2)continue;
    res.push({S:s.n,A:a.n,T:tt.n,B:b.n,ti})}}}
  return res}
function motion(p,c,k,chP,chC){const out=[],M=v=>nMidi(p[v]),C=v=>nMidi(c[v]);
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const u=VO[i],l=VO[j];if(M(u)===C(u)||M(l)===C(l))continue;
    const i1=M(u)-M(l),i2=C(u)-C(l),c1=((i1%12)+12)%12,c2=((i2%12)+12)%12;
    if(c1===7&&c2===7)out.push({v:[u,l],msg:`Consecutive 5ths between the ${VN[u]} and ${VN[l]}`,sev:'err',cost:1000});
    else if(c1===0&&c2===0)out.push({v:[u,l],msg:`Consecutive octaves between the ${VN[u]} and ${VN[l]}`,sev:'err',cost:1000})}
  const dS=C('S')-M('S'),dB=C('B')-M('B'),cSB=(((C('S')-C('B'))%12)+12)%12;
  if(dS&&dB&&Math.sign(dS)===Math.sign(dB)&&(cSB===0||cSB===7)&&Math.abs(dS)>2&&!out.some(x=>x.v.includes('S')&&x.v.includes('B')))out.push({v:['S','B'],msg:`Hidden ${cSB?'5th':'octave'} between soprano and bass (similar motion with a leap in the soprano)`,sev:'warn',cost:40});
  if((chP.deg===4||chP.deg===6)&&(chC.deg===0||chC.deg===5)){const ln=pcOf(degNote(k,6));if(pcOf(p.S)===ln&&C('S')-M('S')!==1)out.push({v:['S'],msg:'The leading note in the soprano should rise to the tonic',sev:'warn',cost:150});
    VO.slice(1).forEach(v=>{if(pcOf(p[v])===ln&&C(v)-M(v)!==1)out.push({v:[v],msg:'',sev:'none',cost:8})})}
  if(chP.seven&&chP.deg!==chC.deg){const sv=pcOf(chordTones(k,chP)[3]);VO.forEach(v=>{if(pcOf(p[v])===sv){const d=C(v)-M(v);if(d!==-1&&d!==-2)out.push({v:[v],msg:`The 7th (${nName(p[v])}) in the ${VN[v]} should fall by step`,sev:'err',cost:300})}})}
  VO.forEach(v=>{const dd=Math.abs(nDia(c[v])-nDia(p[v])),sm=Math.abs(C(v)-M(v));
    if(dd===1&&sm===3)out.push({v:[v],msg:`Augmented 2nd in the ${VN[v]} (${nName(p[v])}–${nName(c[v])})`,sev:'err',cost:500});
    else if(sm>12)out.push({v:[v],msg:`Leap of more than an octave in the ${VN[v]}`,sev:'warn',cost:60});
    else if(dd===3&&sm===6)out.push({v:[v],msg:`Augmented 4th leap in the ${VN[v]}`,sev:'warn',cost:40})});
  for(let i=0;i<3;i++){const u=VO[i],l=VO[i+1];if(C(l)>M(u)||C(u)<M(l))out.push({v:[u,l],msg:`Overlapping parts: ${VN[u]} and ${VN[l]}`,sev:'warn',cost:30})}
  return out}
function staticCost(k,ch,v,last){let c=Math.random()*3;const t=chordTones(k,ch).map(nMidi),q=(t[1]-t[0]+12)%12;
  if(!ch.seven&&ch.inv===0&&q===4&&v.ti.filter(x=>x===1).length>1)c+=25;if(!v.ti.includes(2))c+=6;
  if(last&&pcOf(v.S)!==pcOf(chordTones(k,ch)[0]))c+=14;return c}
function transCost(k,a,b,u,v){let c=0;VO.forEach(x=>{const d=Math.abs(nMidi(v[x])-nMidi(u[x]));c+=x==='B'?d*.15:x==='S'?(d<=2?d*.6:d*1.6):(d<=2?d*.5:d*1.2)});motion(u,v,k,a,b).forEach(i=>c+=i.cost);return c}
function voiceProg(k,chs,fixed=[]){const C=chs.map((ch,i)=>cands(k,ch,fixed[i]||{}));if(C.some(c=>!c.length))return null;
  const tabs=[C[0].map(v=>({cost:staticCost(k,chs[0],v,chs.length===1),back:-1}))];
  for(let i=1;i<C.length;i++)tabs.push(C[i].map(v=>{let best=1e12,bi=-1;C[i-1].forEach((u,j)=>{const c=tabs[i-1][j].cost+transCost(k,chs[i-1],chs[i],u,v);if(c<best){best=c;bi=j}});return{cost:best+staticCost(k,chs[i],v,i===chs.length-1),back:bi}}));
  const last=tabs[tabs.length-1];let bi=last.reduce((b,x,i)=>x.cost<last[b].cost?i:b,0);const res=[];
  for(let i=C.length-1;i>=0;i--){res.unshift(C[i][bi]);bi=tabs[i][bi].back}return res}
function checkHarmony(k,chs,cols){const out=[],add=(c,v,msg,sev)=>out.push({c,v,msg,sev});
  cols.forEach((col,i)=>{const ch=chs[i],rn=rnLabel(k,ch);if(VO.some(v=>!col[v])){add(i,[],`Chord ${i+1}: fill in all four parts`,'err');return}
    const t=chordTones(k,ch),tp=t.map(pcOf),ti=VO.map(v=>tp.indexOf(pcOf(col[v])));
    VO.forEach((v,j)=>{if(ti[j]<0)add(i,[v],`Chord ${i+1} (${rn}): ${nName(col[v])} in the ${VN[v]} isn’t a note of this chord (${t.map(nName).join('–')})`,'err')});
    if(pcOf(col.B)!==tp[ch.inv])add(i,['B'],`Chord ${i+1}: the bass should be ${nName(t[ch.inv])} for ${rn}`,'err');
    VO.forEach(v=>{const m=nMidi(col[v]);if(m<VR[v][0]-2||m>VR[v][1]+2)add(i,[v],`Chord ${i+1}: the ${VN[v]} is out of its normal range`,'warn')});
    for(let j=0;j<3;j++){const u=VO[j],l=VO[j+1];if(nMidi(col[u])<nMidi(col[l]))add(i,[u,l],`Chord ${i+1}: the ${VN[u]} has crossed below the ${VN[l]}`,'err')}
    if(nMidi(col.S)-nMidi(col.A)>12)add(i,['S','A'],`Chord ${i+1}: more than an octave between soprano and alto`,'err');
    if(nMidi(col.A)-nMidi(col.T)>12)add(i,['A','T'],`Chord ${i+1}: more than an octave between alto and tenor`,'err');
    if(!ti.includes(-1)){if(!ti.includes(1))add(i,[],`Chord ${i+1}: the 3rd (${nName(t[1])}) is missing`,'err');if(ch.seven&&!ti.includes(3))add(i,[],`Chord ${i+1}: the 7th (${nName(t[3])}) is missing`,'err');
      const ln=lnIdx(ch);if(ln>=0&&ti.filter(x=>x===ln).length>1)add(i,VO.filter((v,j)=>ti[j]===ln),`Chord ${i+1}: the leading note (${nName(t[ln])}) is doubled`,'err');
      if(!ch.seven&&ch.inv===2&&ti.filter(x=>x===2).length<2)add(i,[],`Chord ${i+1}: in a 6/4 chord, double the bass`,'warn');
      const q=(nMidi(t[1])-nMidi(t[0])+12)%12;if(!ch.seven&&ch.inv===0&&q===4&&ti.filter(x=>x===1).length>1)add(i,[],`Chord ${i+1}: avoid doubling the 3rd of a major chord`,'warn')}
    if(i>0&&VO.every(v=>cols[i-1][v]))motion(cols[i-1],col,k,chs[i-1],ch).forEach(m=>{if(m.sev!=='none')add(i,m.v,`Chords ${i}–${i+1}: ${m.msg}`,m.sev)})});
  return out}
const PROGS={maj:['I IV V I','I vi iib V I','I IV Ic V I','I Vb I IV V I','I iib V7 I','I IV V vi','vi iib Ic V I','I IVb V I','I V vi IV Ic V I','I ii7b V7 I','I iii IV V I'],
  min:['i iv V i','i VI iib V i','i iv ic V i','i V7 i','i ivb V VI','i VI iv V i','i iib V7 i','i ivb Ic V i'.replace('Ic','ic')]};
const progOf=s=>s.split(' ').map(parseRN);
const chordPlay=(cols,beat=.9)=>cols.forEach((c,i)=>{const ms=VO.map(v=>c[v]).filter(Boolean).map(nMidi);if(ms.length)playChord(ms,beat*.95,i*beat,{strum:0,inst:'piano',vol:.26,hl:false})});

/* ---------- 4. question generators ---------- */
function mcq(q,ans,dist,ex='',extra={}){const o=[ans,...shuffle([...new Set(dist.filter(d=>d!==ans))]).slice(0,3)];const sh=shuffle(o.map((t,i)=>({t,c:i===0})));return{q,opts:sh.map(x=>x.t),a:sh.findIndex(x=>x.c),ex,...extra}}
const TS_ALL=['2/4','3/4','4/4','2/2','3/2','4/2','3/8','6/8','9/8','12/8','6/4','5/4','7/8','5/8'];
const TS_G=g=>TS_ALL.slice(0,g<=1?3:g===2?7:g===3?10:g===4?11:14);
const TSD={'2/4':[2,'q'],'3/4':[3,'q'],'4/4':[4,'q'],'2/2':[2,'h'],'3/2':[3,'h'],'4/2':[4,'h'],'3/8':[3,'e'],'6/8':[2,'q.'],'9/8':[3,'q.'],'12/8':[4,'q.'],'6/4':[2,'h.'],'5/4':[5,'q'],'7/8':['223'],'5/8':['32']};
const tsLen=ts=>{const[a,b]=ts.split('/').map(Number);return a*4/b};
const DV={w:4,h:2,q:1,e:.5,s:.25},durV=it=>DV[it.d]*(it.dot?1.5:1);
const BEATPAT={q:[['q'],['q'],['e','e'],['e','e'],['e','s','s'],['s','s','e'],['s','s','s','s']],h:[['h'],['h'],['q','q'],['q','e','e'],['q.','e']],e:[['e'],['e'],['s','s']],
  'q.':[['q.'],['q','e'],['e','e','e'],['q.']],'h.':[['h.'],['h','q'],['q','q','q']],2:[['q'],['e','e']],3:[['q.'],['q','e'],['e','e','e']]};
const tk=s=>({d:s.replace('.',''),dot:s.endsWith('.')});
function genBar(ts){const sp=TSD[ts],groups=typeof sp[0]==='string'?sp[0].split('').map(Number):Array(sp[0]).fill(sp[1]),out=[];let i=0;
  while(i<groups.length){const u=groups[i];if(u==='q'&&i%2===0&&i+1<groups.length&&ts!=='3/4'&&Math.random()<.25){out.push(...pick([['h'],['q.','e']]).map(tk));i+=2;continue}
    const p=pick(BEATPAT[u]).map(tk);if(p.length===1&&Math.random()<.14)p[0].rest=true;out.push(...p);i++}return out}
const RNAME={w:'semibreve',h:'minim',q:'crotchet',e:'quaver',s:'semiquaver'},US={w:'whole',h:'half',q:'quarter',e:'eighth',s:'16th'};
const restName=it=>`${it.dot?'dotted ':''}${RNAME[it.d]} rest`;
function beatsText(ts){const[a,b]=ts.split('/').map(Number);if(ts==='7/8')return'7 quavers, grouped 2+2+3';if(ts==='5/8')return'5 quavers, grouped 3+2';
  if(b===8&&a%3===0&&a>3)return`${a/3} dotted-crotchet beats (${a} quavers)`;if(ts==='6/4')return'2 dotted-minim beats';return`${a} ${{2:'minim',4:'crotchet',8:'quaver'}[b]} beat${a>1?'s':''}`}
function playItems(items,bpm=90,snd='piano'){stopSound();const q=60/bpm;let t=0;items.forEach(it=>{if(it.bar||it.end)return;if(it.n&&!it.rest)playNote(nMidi(it.n),Math.max(.15,durV(it)*q*.9),t,{inst:snd,hl:false});if(it.chord)playChord(it.chord.map(nMidi),durV(it)*q,t,{hl:false});t+=durV(it)*q})}
function playRhythm(items,bpm=96){stopSound();const q=60/bpm;let t=0;items.forEach(it=>{if(it.bar||it.end||it.q)return;if(!it.rest)drum('rim',t,.9);t+=durV(it)*q})}
const B4=N('B4');
const GEN={
  ts(g){const pool=TS_G(g),ts=pick(pool),items=[];[0,1].forEach(i=>{genBar(ts).forEach(it=>items.push(it.rest?it:{...it,n:B4}));items.push(i?{end:true}:{bar:true})});
    const len=tsLen(ts),dist=[...pool,...TS_ALL].filter(t=>Math.abs(tsLen(t)-len)>.01);
    return mcq(`<p>Which time signature belongs at the start of these bars?</p>${scoreSVG({items,beat:beatFor(ts)})}`,ts,[...new Set(dist)].slice(0,8),`Each bar adds up to ${beatsText(ts)}, so the time signature is ${ts}.`,{play:()=>playRhythm(items)})},
  rest(g){const ts=pick(TS_G(Math.min(g,4))),bar=genBar(ts),cand=bar.map((it,i)=>i).filter(i=>!bar[i].rest&&['q','h','e'].includes(bar[i].d));if(!cand.length)return GEN.rest(g);
    const i=pick(cand),ans=restName(bar[i]),items=bar.map((it,j)=>j===i?{q:true}:it.rest?it:{...it,n:B4});items.push({end:true});
    const all=['semibreve rest','minim rest','crotchet rest','quaver rest','semiquaver rest','dotted crotchet rest','dotted minim rest'];
    return mcq(`<p>Which single rest completes this bar at the <b>?</b></p>${scoreSVG({items,time:ts})}`,ans,all,`A ${ts} bar holds ${beatsText(ts)}. The missing part lasts a ${RNAME[bar[i].d]}${bar[i].dot?' (dotted)':''} — a ${US[bar[i].d]} note’s worth.`)},
  pitch(g){const clef=clefFor(g),ref=CLEF_REF[clef],[lo,hi]=g<=2?[-2,10]:[-5,13],d=ref+rand(lo,hi),l=((d%7)+7)%7,o=Math.floor(d/7);
    let a=0;if(Math.random()<(g<=1?.25:.4))a=pick(g>=4?[-1,1,1,-1,2,-2]:[-1,1]);const n={l,a,o},other=clef==='treble'?'bass':'treble',od=d-ref+CLEF_REF[other];
    const tips={treble:'Treble clef lines (bottom to top): E G B D F; spaces: F A C E.',bass:'Bass clef lines: G B D F A; spaces: A C E G.',alto:'Alto clef: middle C is on the middle line.',tenor:'Tenor clef: middle C is on the 4th line up.'};
    return mcq(`<p>Name this note in the <b>${clef}</b> clef.</p>${scoreSVG({clef,items:[{n,d:'w'}],w:190})}`,nName(n),[nName({l:(l+1)%7,a,o}),nName({l:(l+6)%7,a,o}),nName({l,a:a?0:pick([1,-1]),o}),nName({l:((od%7)+7)%7,a,o}),nName({l:(l+2)%7,a,o})],tips[clef],{play:()=>playNote(nMidi(n),1.3,0,{hl:false})})},
  keysig(g){const K=GK[g],minor=g>=2&&K.m.length&&Math.random()<.4,list=minor?K.m:K.M,acc=pick(list),k=mkKey(acc,minor),clef=clefFor(g);
    const near=list.filter(x=>x!==acc).sort((p,q)=>Math.abs(p-acc)-Math.abs(q-acc)).slice(0,4);
    return mcq(`<p>Which <b>${minor?'minor':'major'}</b> key has this key signature?</p>${scoreSVG({clef,ks:acc,items:[],w:210})}`,keyName(k),[...near.map(x=>keyName(mkKey(x,minor))),keyName(mkKey(Math.max(-7,Math.min(7,-acc||1)),minor))],
      `${acc===0?'No sharps or flats':Math.abs(acc)+(acc>0?' sharp':' flat')+(Math.abs(acc)>1?'s':'')} → ${keyName(k)}${minor?` (the relative minor of ${keyName(mkKey(acc,false))})`:''}.`)},
  scale(g){const k=pickKey(g,g>=2),form=k.minor?pick(['harm','mel']):'maj',clef=clefFor(g),o=octFor(k.t.l,clef,-3,3),ns=rng(0,7).map(i=>degNote(k,i,o,form));
    const nm=t=>nName(k.t)+' '+t,ans=nm(k.minor?(form==='harm'?'harmonic minor':'melodic minor'):'major');
    const rel=mkKey(k.acc,!k.minor),dist=k.minor?[nm(form==='harm'?'melodic minor':'harmonic minor'),nm('major'),keyName(rel),nm('natural minor')]:g>=2?[nm('harmonic minor'),nm('melodic minor'),keyName(mkKey(k.acc,true))+' (harmonic)',...GK[g].M.filter(x=>x!==k.acc).slice(0,2).map(x=>keyName(mkKey(x,false)))]:GK[1].M.filter(x=>x!==k.acc).map(x=>keyName(mkKey(x,false)));
    const items=ns.map(n=>({n,d:'q'}));items.push({end:true});
    return mcq(`<p>This scale is written with accidentals instead of a key signature. Which scale is it?</p>${scoreSVG({clef,items})}`,ans,dist,k.minor?(form==='harm'?'Raised 7th only = harmonic minor.':'Raised 6th and 7th going up = melodic minor.'):`The accidentals match the key signature of ${keyName(k)}.`,{play:()=>playItems(items,150)})},
  missing(g){const K=GK[g],clef=clefFor(g);
    if(K.m.length&&Math.random()<.5){const k=mkKey(pick(K.m),true),o=octFor(k.t.l,clef,-3,3),ns=rng(0,7).map(i=>degNote(k,i,o,'harm')),sh=ns.map((n,i)=>i===6?{...n,a:sigAcc(k.acc,n.l)}:n),items=sh.map(n=>({n,d:'q'}));items.push({end:true});
      return mcq(`<p>This should be the scale of <b>${keyName(k)}</b> (harmonic form), but one note is missing an accidental. Which note should it be?</p>${scoreSVG({clef,items})}`,nName(ns[6]),[nName({...ns[5],a:ns[5].a+1}),nName(sh[6]),nName({...ns[2],a:ns[2].a+1}),nName({...ns[1],a:ns[1].a-1})],'The harmonic minor raises the 7th degree (the leading note).')}
    const k=mkKey(pick(K.M.filter(x=>x)),false),o=octFor(k.t.l,clef,-3,3),ns=rng(0,7).map(i=>degNote(k,i,o)),idx=pick(rng(0,6).filter(i=>ns[i].a!==0)),sh=ns.map((n,i)=>i===idx||(idx===0&&i===7)?{...n,a:0}:n),items=sh.map(n=>({n,d:'q'}));items.push({end:true});
    return mcq(`<p>This should be the scale of <b>${keyName(k)}</b>, but a note is missing its accidental. Which note should it be?</p>${scoreSVG({clef,items})}`,nName(ns[idx]),[nName(sh[idx]),...ns.filter((n,i)=>i!==idx&&n.a===0).slice(0,3).map(n=>nName({...n,a:k.acc>0?1:-1}))],`${keyName(k)} has ${Math.abs(k.acc)} ${k.acc>0?'sharp':'flat'}${Math.abs(k.acc)>1?'s':''}.`)},
  degree(g){const k=pickKey(Math.max(g,2),g>=3),clef=clefFor(g),o=octFor(k.t.l,clef,-2,4),i=rand(0,6),n=degNote(k,i,o);
    const TECH=['tonic','supertonic','mediant','subdominant','dominant','submediant','leading note'],NUM=['1st','2nd','3rd','4th','5th','6th','7th'],L=g>=3?TECH:NUM;
    return mcq(`<p>In <b>${keyName(k)}</b>, this note is the…</p>${scoreSVG({clef,ks:k.acc,items:[{n,d:'w'}],w:210})}`,L[i],L.filter((_,j)=>j!==i),`Count up from the tonic ${nName(k.t)}: ${nName(n)} is degree ${i+1} (${TECH[i]}).`,{play:()=>{playNote(nMidi(degNote(k,0,o)),.8,0,{hl:false});playNote(nMidi(n),1,.9,{hl:false})}})},
  interval(g){const clef=clefFor(g);let a,b,ans,dist;
    if(g<=2){const k=pickKey(g,false),o=octFor(k.t.l,clef,-2,2);a=degNote(k,0,o);const i=rand(1,7);b=degNote(k,i,o);const L=['2nd','3rd','4th','5th','6th','7th','8ve'];ans=L[i-1];dist=L.filter(x=>x!==ans)}
    else{if(g===3){const k=pickKey(3,true),o=octFor(k.t.l,clef,-2,2);a=degNote(k,0,o);b=degNote(k,rand(1,7),o)}
      else{let ok=false;while(!ok){const ref=CLEF_REF[clef],d=ref+rand(-2,4);a={l:((d%7)+7)%7,o:Math.floor(d/7),a:pick([0,0,0,1,-1])};const steps=g>=5&&Math.random()<.35?rand(8,12):rand(1,7),sn=steps%7+1,oc=Math.floor(steps/7);
        const perf=[1,4,5].includes(sn)||steps===7,base=steps===7?12:({1:0,2:2,3:4,4:5,5:7,6:9,7:11}[sn]+12*oc),off=perf?pick([0,0,1,-1]):pick([0,-1,0,-1,1,-2]);b=mv(a,steps,base+off);ok=Math.abs(b.a)<=(g>=5?2:1)}}
      ans=ivName(a,b);const m=/^(compound )?(\w+) (.+)$/.exec(ans),cp=m[1]||'',nm=m[3],qs=['perfect','major','minor','augmented','diminished'].filter(q=>q!==m[2]),j=ORD.indexOf(nm);
      dist=[...qs.map(q=>cp+q+' '+nm),cp+m[2]+' '+(ORD[j+1]||ORD[j-1]),cp+m[2]+' '+(ORD[j-1]||ORD[j+1])].filter(x=>!/perfect (2nd|3rd|6th|7th)|(major|minor) (unison|4th|5th|octave)/.test(x))}
    const harm=Math.random()<.4&&nDia(b)-nDia(a)>1,items=harm?[{chord:[a,b],d:'w'}]:[{n:a,d:'h'},{n:b,d:'h'}];
    return mcq(`<p>Name the interval (the lower note is ${harm?'the bottom of the chord':'the first note'}).</p>${scoreSVG({clef,items,w:200})}`,ans,dist,`Count letter names from ${nName(a)} to ${nName(b)}, then the semitones (${nMidi(b)-nMidi(a)}) decide the quality.`,{play:()=>{playNote(nMidi(a),1,0,{hl:false});playNote(nMidi(b),1,harm?0:.9,{hl:false})}})},
  chord(g){const k=pickKey(g,g>=3),clef=pick(['treble','bass']);
    if(g===2){const o=octFor(k.t.l,clef,-1,3),ns=[0,2,4].map(i=>degNote(k,i,o));return mcq(`<p>This is the tonic triad of which key?</p>${scoreSVG({clef,ks:k.acc,items:[{chord:ns,d:'w'}],w:200})}`,keyName(k),[keyName(mkKey(k.acc,!k.minor)),...GK[2].M.filter(x=>x!==k.acc).slice(0,3).map(x=>keyName(mkKey(x,false)))],'The bottom note of a root-position tonic triad is the key note.',{play:()=>playChord(ns.map(nMidi),1.5,0,{hl:false})})}
    const degs=g===3?[0,3,4]:[0,1,3,4],ch={deg:pick(degs),seven:false,inv:g>=5?pick([0,0,1,2]):0},t=chordTones(k,ch),ord=[...t.slice(ch.inv),...t.slice(0,ch.inv)];
    let o=octFor(ord[0].l,clef,-2,2);const ns=[];ord.forEach(n=>{let x=withO(n,o);while(ns.length&&nDia(x)<=nDia(ns[ns.length-1]))x=withO(x,x.o+1);ns.push(x)});
    const ans=rnLabel(k,ch),dist=[...degs.filter(d=>d!==ch.deg).map(d=>rnLabel(k,{deg:d,seven:false,inv:ch.inv})),...(g>=5?[0,1,2].filter(i=>i!==ch.inv).map(i=>rnLabel(k,{...ch,inv:i})):[])];
    return mcq(`<p>In <b>${keyName(k)}</b>, which chord is this?${g>=5?' (b = first inversion, c = second inversion)':''}</p>${scoreSVG({clef,ks:k.acc,items:[{chord:ns,d:'w'}],w:200})}`,ans,dist,`Notes ${ord.map(nName).join('–')}: the root is ${nName(t[0])} (degree ${ch.deg+1}), and ${nName(ord[0])} is in the bass.`,{play:()=>playChord(ns.map(nMidi),1.5,0,{hl:false})})},
  cadence(g){const k=pickKey(Math.min(g,6),true),mm=s=>k.minor?s.replace(/^I(?=$|[bc])/,'i').replace(/^IV/,'iv').replace(/^vi$/,'VI'):s;
    const T=[['Perfect',['IV','V','I']],['Perfect',['iib','V','I']],['Imperfect',['I','IV','V']],['Imperfect',['vi','Ic','V']],['Plagal',['V','IV','I']],['Interrupted',['IV','V','vi']]],tp=pick(T),chs=tp[1].map(mm).map(s=>s==='iib'&&k.minor?'iib':s).map(parseRN);
    const v=voiceProg(k,chs);if(!v)return GEN.cadence(g);
    return mcq(`<p>In <b>${keyName(k)}</b>, which cadence ends this phrase (last two chords)?</p>${gsSVG({ks:k.acc,cols:v})}`,tp[0]+' cadence',['Perfect cadence','Imperfect cadence','Plagal cadence','Interrupted cadence'],`The last two chords are ${chs.slice(-2).map(c=>rnLabel(k,c)).join(' – ')}.`,{play:()=>chordPlay(v)})},
  term(g){const pool=TERMS.filter(t=>t[2]<=g),recent=pool.filter(t=>t[2]>=g-1),t=pick(Math.random()<.6&&recent.length?recent:pool);
    if(Math.random()<.3)return mcq(`<p>Which term means <b>“${t[1]}”</b>?</p>`,t[0],shuffle(pool.filter(x=>x[1]!==t[1])).slice(0,6).map(x=>x[0]));
    return mcq(`<p>What does <b class="term">${t[0]}</b> mean?</p>`,t[1],shuffle(pool.filter(x=>x[1]!==t[1])).slice(0,6).map(x=>x[1]))},
  context(g){const k=pickKey(Math.min(g,5),g>=2),ts=pick(TS_G(Math.min(g,3)).filter(t=>['2/4','3/4','4/4','6/8'].includes(t))),clef=g>=4&&Math.random()<.3?'bass':'treble',o=octFor(k.t.l,clef,-1,3);
    const bars=[0,1,2,3].map(()=>genBar(ts).map(x=>({...x,rest:false})));let deg=pick([0,2,4]);const all=bars.flat(),last=all.length-1;
    all.forEach((it,i)=>{if(i===last)deg=Math.random()<.5?0:7;else if(i===last-1&&k.minor)deg=pick([-1,6]);else if(i>0)deg=Math.max(-2,Math.min(9,deg+pick([-2,-1,-1,1,1,2,0])));it.deg=deg;it.n=degNote(k,deg,o)});
    const items=[];bars.forEach((b,i)=>{items.push(...b);items.push(i<3?{bar:true}:{end:true})});
    const svg=scoreSVG({clef,ks:k.acc,time:ts,items}),play=()=>playItems(items,96),hd=`<p>Look at this melody, then answer the question.</p>${svg}`;
    const V=['key','count','high'];if(g>=3&&nDia(all[0].n)!==nDia(all[1].n))V.push('iv');const v=pick(V);
    if(v==='key')return mcq(hd+`<p><b>What is the key of this melody?</b></p>`,keyName(k),[keyName(mkKey(k.acc,!k.minor)),keyName(mkKey(Math.max(-7,Math.min(7,k.acc+1)),k.minor)),keyName(mkKey(Math.max(-7,Math.min(7,k.acc-1)),k.minor))],k.minor?`The key signature fits ${keyName(mkKey(k.acc,false))} or ${keyName(k)}; the raised leading note and the final tonic show it is ${keyName(k)}.`:`The key signature and the final note (${nName(k.t)}) show ${keyName(k)}.`,{play});
    if(v==='count'){const L=pick(all).n,cnt=all.filter(x=>x.n.l===L.l&&x.n.a===L.a).length;return mcq(hd+`<p><b>How many times does the note ${nName(L)} appear?</b> (any octave)</p>`,String(cnt),[cnt+1,cnt-1,cnt+2,cnt-2].filter(x=>x>0).map(String),'',{play})}
    if(v==='high'){const mx=Math.max(...all.map(x=>nMidi(x.n))),bi=bars.findIndex(b=>b.some(x=>nMidi(x.n)===mx)),uniq=bars.filter(b=>b.some(x=>nMidi(x.n)===mx)).length===1;
      if(uniq)return mcq(hd+`<p><b>In which bar is the highest note?</b></p>`,'Bar '+(bi+1),['Bar 1','Bar 2','Bar 3','Bar 4'],'',{play})}
    if(v==='iv')return mcq(hd+`<p><b>Name the interval between the first two notes.</b></p>`,ivName(all[0].n,all[1].n),['major 2nd','minor 3rd','perfect 4th','major 3rd','perfect 5th','minor 2nd'],'',{play});
    return GEN.context(g)},
  transpose(g){if(g===4||Math.random()<.35){const from=pick(['treble','bass','alto']),to=pick(['treble','bass','alto','tenor'].filter(c=>c!==from&&(g>=5||c!=='tenor'))),d=CLEF_REF[from]+rand(-1,9),n={l:((d%7)+7)%7,o:Math.floor(d/7),a:pick([0,0,1,-1])};
      const sv=x=>scoreSVG({clef:to,items:[{n:x,d:'w'}],w:150}),same=d-CLEF_REF[from]+CLEF_REF[to],pos={l:((same%7)+7)%7,o:Math.floor(same/7),a:n.a};
      const opts=[n,withO(n,n.o+1),withO(n,n.o-1),pos,mv(n,1,2)].filter((x,i,arr)=>arr.findIndex(y=>nDia(y)===nDia(x)&&y.a===x.a)===i);
      return{...mcq(`<p>Which of these is the <b>same pitch</b> as this note, written in the <b>${to}</b> clef?</p>${scoreSVG({clef:from,items:[{n,d:'w'}],w:170})}`,sv(n),opts.slice(1).map(sv),`The note is ${nName(n)}${n.o}. Find the same letter and octave in the ${to} clef.`),svgOpts:true}}
    const I=pick([['clarinet in B♭',-1,-2],['trumpet in B♭',-1,-2],['clarinet in A',-2,-3],['horn in F',-4,-7],['alto saxophone in E♭',-5,-9]]),n={l:rand(0,6),o:4,a:pick([0,0,1,-1])},s=mv(n,I[1],I[2]);
    return mcq(`<p>This note is <b>written</b> for <b>${I[0]}</b>. Which note actually <b>sounds</b> (concert pitch)?</p>${scoreSVG({clef:'treble',items:[{n,d:'w'}],w:170})}`,nName(s),[nName(mv(n,-I[1],-I[2])),nName(n),nName(mv(n,-1,-2)),nName(mv(n,-2,-4)),nName(mv(n,-4,-7))],`A ${I[0]} sounds ${{'-2':'a major 2nd','-3':'a minor 3rd','-7':'a perfect 5th','-9':'a major 6th'}[I[2]]} lower than written.`)},
  ornament(){const f=pick(FACTS.ornaments);return mcq(`<p>${f.q}</p>`,f.o[f.a],f.o.filter((_,i)=>i!==f.a),f.ex||'')},
  instrument(){const f=pick(FACTS.instruments);return mcq(`<p>${f.q}</p>`,f.o[f.a],f.o.filter((_,i)=>i!==f.a),f.ex||'')},
  analysis(){const f=pick(FACTS.analysis);return mcq(`<p>${f.q}</p>`,f.o[f.a],f.o.filter((_,i)=>i!==f.a),f.ex||'')},
  hChord(g){const k=pickKey(g,true);let ch={deg:pick(g>=7?[0,1,2,3,4,5,6]:[0,1,3,4,5]),seven:false,inv:pick([0,0,1,1,2])};
    if(Math.random()<.3){ch={deg:pick([4,4,1]),seven:true,inv:pick([0,1,2,3])}}if(!ch.seven&&ch.inv===2&&![0,3,4].includes(ch.deg))ch.inv=1;if(ch.deg===6&&!ch.seven)ch.inv=1;
    const v=voiceProg(k,[ch]);if(!v)return GEN.hChord(g);const ans=rnLabel(k,ch);
    const dist=[...[0,1,2,3].filter(i=>i!==ch.inv&&(ch.seven||i<3)).map(i=>rnLabel(k,{...ch,inv:i})),rnLabel(k,{...ch,deg:(ch.deg+2)%7,seven:false,inv:0}),rnLabel(k,{...ch,deg:(ch.deg+5)%7,seven:false})];
    return mcq(`<p>In <b>${keyName(k)}</b>, name this chord — Roman numeral and position (b = 1st inversion, c = 2nd, d = 3rd).</p>${gsSVG({ks:k.acc,cols:v})}`,ans,dist,`Notes: ${chordTones(k,ch).map(nName).join('–')} (root ${nName(chordTones(k,ch)[0])}); bass ${nName(v[0].B)}.`,{play:()=>chordPlay(v,1.6)})},
  hFig(g){const k=pickKey(g,true);let ch={deg:pick([0,1,3,4,5]),seven:false,inv:pick([0,1,1,2])};if(Math.random()<.35)ch={deg:4,seven:true,inv:pick([0,1,2,3])};if(!ch.seven&&ch.inv===2&&![0,3,4].includes(ch.deg))ch.inv=1;
    const t=chordTones(k,ch),B=fitRange(withO(t[ch.inv],3),41,57),ans=rnLabel(k,ch);
    return mcq(`<p>In <b>${keyName(k)}</b>, which chord does this figured bass indicate?</p>${gsSVG({ks:k.acc,cols:[{B,fig:figOf(k,ch)}],tall:true})}`,ans,[...[0,1,2].filter(i=>i!==ch.inv).map(i=>rnLabel(k,{...ch,inv:i,seven:false})),rnLabel(k,{deg:(ch.deg+5)%7,seven:false,inv:(ch.inv+1)%3}),rnLabel(k,{deg:(ch.deg+2)%7,seven:false,inv:Math.max(0,ch.inv-1)})],
      `Build the intervals in the figure above ${nName(B)}: ${t.map(nName).join('–')} → ${ans}.`,{play:()=>playChord([nMidi(B),...t.map(n=>nMidi(withO(n,4)))],1.6,0,{hl:false})})},
  hErr(g){const want=pick(['5ths','8ves','hidden','none']),PAIRS=[['I','IV'],['IV','V'],['V','vi'],['I','V'],['ii','V'],['V','I'],['vi','ii'],['IV','I'],['I','vi']];let found=null;
    for(let t=0;t<400&&!found;t++){const k=pickKey(6,true),pr=pick(PAIRS).map(s=>k.minor?{I:'i',IV:'iv',vi:'VI',ii:'iib'}[s]||s:s),chs=pr.map(parseRN),A=cands(k,chs[0]),B=cands(k,chs[1]);if(!A.length||!B.length)continue;
      const u=pick(A),v=pick(B),iss=motion(u,v,k,chs[0],chs[1]).filter(x=>x.sev!=='none'),h5=iss.filter(x=>x.msg.startsWith('Consecutive 5ths')).length,h8=iss.filter(x=>x.msg.startsWith('Consecutive octaves')).length,hh=iss.filter(x=>x.msg.startsWith('Hidden')).length;
      const lab=!iss.length?'none':iss.length===h5?'5ths':iss.length===h8?'8ves':iss.length===hh?'hidden':null;if(lab===want||(t>300&&lab))found={k,chs,cols:[u,v],lab,iss}}
    const L={'5ths':'Consecutive 5ths','8ves':'Consecutive octaves',hidden:'Hidden 5th/octave (outer parts)',none:'No errors'},f=found;
    return mcq(`<p>In <b>${keyName(f.k)}</b> (${f.chs.map(c=>rnLabel(f.k,c)).join(' – ')}): what error, if any, is in this part-writing?</p>${gsSVG({ks:f.k.acc,cols:f.cols})}`,L[f.lab],Object.values(L),f.iss.map(x=>x.msg).join('. ')||'Every voice moves correctly.',{play:()=>chordPlay(f.cols,1.2)})},
  hNct(g){const k=pickKey(Math.min(g,6),true),I=k.minor?'i':'I',P=[['passing note',[2,3,4],[I,I,I]],['passing note',[4,3,2],[I,I,I]],['auxiliary note',[4,5,4],[I,I,I]],['auxiliary note',[2,1,2],[I,I,I]],['appoggiatura',[4,8,7],[I,I,I]],['échappée',[2,3,0],[I,I,I]],['anticipation',[2,1,1],[I,I,'V']],['suspension',[7,7,6],[I,'V','V']]],p=pick(P);
    const o=octFor(k.t.l,'treble',-2,2),items=p[1].map((d,i)=>({n:degNote(k,d,o),d:'q',top:p[2][i],col:i===1?'#e11d48':undefined,lab:i===1?'*':null,labCol:'#e11d48'}));items.push({end:true});
    const chm=s=>chordTones(k,parseRN(s)).map(n=>nMidi(withO(n,3)));
    return mcq(`<p>In <b>${keyName(k)}</b>, the note marked <b style="color:#e11d48">*</b> is…</p>${scoreSVG({ks:k.acc,items,w:260})}`,p[0],['passing note','auxiliary note','appoggiatura','échappée','anticipation','suspension'],{['passing note']:'It moves by step between two chord notes in the same direction.',['auxiliary note']:'It steps away and returns to the same note.',appoggiatura:'It is leapt to, clashes, and resolves by step.',['échappée']:'It steps away, then leaps in the other direction.',anticipation:'It sounds a note of the next chord early.',suspension:'It is held over from the previous chord, clashes, then falls by step.'}[p[0]],
      {play:()=>{stopSound();p[1].forEach((d,i)=>{playNote(nMidi(degNote(k,d,o)),.6,i*.7,{hl:false});playChord(chm(p[2][i]),.65,i*.7,{hl:false,vol:.15,strum:0})})}})},
  hChrom(g){const k=pickKey(Math.min(g,7),true),t={l:k.t.l,a:k.t.a,o:2};const D={'Neapolitan 6th':[[3,5],[5,8],[1,1],[3,5]],'Italian augmented 6th':[[5,8],[0,0],[3,6],[0,0]],'French augmented 6th':[[5,8],[0,0],[1,2],[3,6]],'German augmented 6th':[[5,8],[0,0],[2,3],[3,6]],'Diminished 7th':[[6,11],[1,2],[3,5],[5,8]],'Secondary dominant (V7 of V)':[[1,2],[5,9],[7,12],[3,6]]};
    const pool=Object.keys(D).filter(n=>g>=7||n.startsWith('Dim')||n.startsWith('Sec')),name=pick(pool),sp=D[name];const ns=[];
    sp.forEach(([s,sm],i)=>{let n=mv(t,s,sm);const lo=i===0?40:nMidi(ns[i-1])+(i===1?3:1);while(nMidi(n)<lo)n=withO(n,n.o+1);ns.push(n)});const col={B:ns[0],T:ns[1],A:ns[2],S:ns[3]};
    return mcq(`<p>In <b>${keyName(k)}</b>, this chromatic chord is…</p>${gsSVG({ks:k.acc,cols:[col]})}`,name,Object.keys(D),`Notes: ${ns.map(nName).join('–')}.`,{play:()=>{stopSound();playChord(ns.map(nMidi),1.4,0,{hl:false,strum:0});const V=chordTones(k,{deg:4,seven:false,inv:0}).map(n=>nMidi(withO(n,3)));playChord([nMidi(withO(degNote(k,4),2)),...V],1.4,1.5,{hl:false,strum:0})}})},
  hMod(g){const k=mkKey(pick(rng(-4,4)),false),R=[['dominant',mkKey(k.acc+1,false),nName(mv(degNote(k,3),0,1))],['subdominant',mkKey(k.acc-1,false),nName(mv(degNote(k,6),0,-1))],['relative minor',mkKey(k.acc,true),nName(mv(degNote(k,4),0,1))],['relative minor of the dominant',mkKey(k.acc+1,true),nName(mv(degNote(k,1),0,1))],['relative minor of the subdominant',mkKey(k.acc-1,true),nName(mv(degNote(k,0),0,1))]],r=pick(R),others=R.filter(x=>x!==r).map(x=>keyName(x[1]));
    if(Math.random()<.5)return mcq(`<p>A piece in <b>${keyName(k)}</b> modulates to its <b>${r[0]}</b>. What is the new key?</p>`,keyName(r[1]),others,`The ${r[0]} of ${keyName(k)} is ${keyName(r[1])}.`);
    return mcq(`<p>A passage in <b>${keyName(k)}</b> keeps using <b>${r[2]}</b> and ends with a perfect cadence. Which key has it most likely moved to?</p>`,keyName(r[1]),others,`${r[2]} is the ${r[0].includes('minor')?'leading note':r[0]==='dominant'?'raised 4th (the leading note of the dominant)':'lowered 7th'} of ${keyName(r[1])}.`)}
};
const GEN_SEC={ts:'Rhythm',rest:'Rhythm',pitch:'Pitch',keysig:'Keys & scales',scale:'Keys & scales',missing:'Keys & scales',degree:'Keys & scales',interval:'Intervals',chord:'Chords',cadence:'Chords',term:'Terms & signs',context:'Music in context',transpose:'Transposition',ornament:'Ornaments & instruments',instrument:'Ornaments & instruments',
  hChord:'Harmony',hFig:'Figured bass',hErr:'Part-writing',hNct:'Melodic decoration',hChrom:'Chromatic harmony',hMod:'Keys & modulation',analysis:'Analysis'};
const PLAN={1:{ts:3,rest:2,pitch:5,keysig:3,scale:2,degree:2,interval:3,term:3,context:2},2:{ts:3,rest:2,pitch:4,keysig:3,scale:2,missing:1,interval:3,chord:2,term:3,context:2},
  3:{ts:3,rest:1,pitch:4,keysig:3,scale:2,missing:1,degree:1,interval:3,chord:2,term:3,context:2},4:{ts:2,rest:1,pitch:4,keysig:2,scale:2,missing:1,interval:3,chord:2,transpose:1,ornament:1,instrument:1,term:3,context:2},
  5:{ts:2,pitch:3,keysig:2,scale:2,interval:3,chord:3,cadence:2,transpose:2,ornament:1,instrument:1,term:2,context:2},6:{hChord:4,hFig:3,hErr:3,cadence:2,hNct:3,hChrom:1,hMod:2,analysis:2},
  7:{hChord:3,hFig:3,hErr:3,cadence:1,hNct:3,hChrom:3,hMod:2,analysis:2},8:{hChord:3,hFig:3,hErr:3,hNct:3,hChrom:4,hMod:2,analysis:2}};
function makePaper(g,onlySec,count){let plan=Object.entries(PLAN[g]);if(onlySec){plan=plan.filter(([gen])=>GEN_SEC[gen]===onlySec);const tot=plan.reduce((a,p)=>a+p[1],0);plan=plan.map(([gen,c])=>[gen,Math.max(1,Math.round(c/tot*(count||10)))])}
  const qs=[],seen=new Set();plan.forEach(([gen,c])=>{for(let i=0,tries=0;i<c&&tries<40;tries++){try{const q=GEN[gen](g);if(seen.has(q.q))continue;seen.add(q.q);q.sec=GEN_SEC[gen];qs.push(q);i++}catch(e){console.warn(gen,e)}}});return qs}
const band=s=>s>=90?['Distinction','#ffd23f']:s>=80?['Merit','#c084fc']:s>=66?['Pass','#3ee69a']:['Not yet','#ff5577'];

/* ---------- 5. views ---------- */
VIEWS.exams=(el,a,b,c)=>{
  if(a==='g'&&GRADE_INFO[b])return gradePage(el,+b);
  if(a==='paper'&&GRADE_INFO[b])return paperRunner(el,+b,{instant:c==='practice'});
  if(a==='section'&&GRADE_INFO[b])return paperRunner(el,+b,{instant:true,sec:decodeURIComponent(c)});
  if(a==='compose')return melodyWorkshop(el);
  if(a==='harmony')return harmonyWorkshop(el,b||'parts');
  setCrumbs([['Exams']]);store.exams=store.exams||{};
  el.innerHTML=`<div class="page-head"><div><div class="eyebrow">Exam prep · Grades 1–8</div><h1>Theory <span class="grad-text">exams</span></h1>
    <p class="sub">Unlimited practice papers in the style of the graded theory exams (ABRSM-style marking: <b>66 pass · 80 merit · 90 distinction</b>), plus composition and four-part harmony workshops that check your work.</p></div></div>
  <div class="games grades">${rng(1,8).map(g=>{const G=GRADE_INFO[g],r=store.exams[g],bd=r?band(r.best):null;return`<a class="game-card grade-card" href="#/exams/g/${g}" style="--c:${G.c}">${r?`<span class="gstat" style="color:${bd[1]}">${r.best}% · ${bd[0]}</span>`:''}<span class="gnum">${g}</span><b>Grade ${g}</b><small>${G.t}</small></a>`}).join('')}</div>
  <h2 class="section-title">✍️ Composition & harmony workshops</h2>
  <div class="games">
    <a class="game-card feature" href="#/exams/harmony" style="--c:#c084fc"><span class="gi">🎼</span><b>Harmony Workshop</b><small>Write SATB parts on a real grand stave: complete the inner parts, realise a figured bass, or choose chords for a melody. Every consecutive 5th, bad doubling and unresolved note is caught.</small><span class="tag">Grades 6–8</span></a>
    <a class="game-card" href="#/exams/compose" style="--c:#ff7a45"><span class="gi">✍️</span><b>Melody Workshop</b><small>Compose an 8-bar melody for an instrument from a given opening, then get an examiner-style checklist.</small><span class="tag">Grades 5–6</span></a>
  </div>
  <h2 class="section-title">🎓 Exam Track lessons</h2>
  <div class="grid sm">${LESSONS.filter(l=>l.level==='pro').map(l=>`<a class="tile" href="#/learn/${l.id}">${store.lessons[l.id]?'<span class="done">✓</span>':''}<span class="ic">${l.icon}</span><b>${l.title}</b><small>${l.sum}</small></a>`).join('')}</div>
  <div class="card" style="margin-top:26px"><h3>📄 Official papers</h3><p class="hint">These practice papers are original material written in the style of the syllabus — Melodia is not affiliated with ABRSM. For real past papers and the official syllabus, see <a href="https://www.abrsm.org/" target="_blank" rel="noopener">abrsm.org</a> (past papers are sold as books and downloads), and practise with your teacher.</p></div>`;
};
function gradePage(el,g){const G=GRADE_INFO[g],r=(store.exams||{})[g],secs=[...new Set(Object.keys(PLAN[g]).map(x=>GEN_SEC[x]))],terms=TERMS.filter(t=>t[2]===g);
  setCrumbs([['Grade '+g]]);
  el.innerHTML=`${backBar('exams','Exams')}<div class="inst-hero" style="--c:${G.c}"><div class="big-orb" style="font:800 3.6rem var(--display)">${g}</div><div class="info"><div class="eyebrow" style="color:${G.c}">Grade ${g} theory</div><h1>${G.t}</h1>
      <ul class="lbody" style="margin:8px 0 0 20px">${G.pts.map(p=>`<li>${p}</li>`).join('')}</ul>
      <div class="row c" style="margin-top:16px"><a class="btn primary big" href="#/exams/paper/${g}">📝 Full practice paper</a><a class="btn big" href="#/exams/paper/${g}/practice">💡 Paper with instant feedback</a></div></div>
    <div style="text-align:center">${ring(r?r.best/100:0,110,10,G.c,r?r.best+'%':'–')}<div class="hint" style="margin-top:4px">${r?`Best · ${r.n} attempt${r.n>1?'s':''}`:'Not attempted'}</div></div></div>
  <h2 class="section-title">🎯 Practise one section</h2><div class="chips">${secs.map(s=>`<a class="btn" href="#/exams/section/${g}/${encodeURIComponent(s)}">${s}</a>`).join('')}${g>=5?`<a class="btn" href="#/exams/compose">✍️ Composition</a>`:''}${g>=6?`<a class="btn" href="#/exams/harmony">🎼 Harmony workshop</a>`:''}</div>
  <div class="row" style="margin-top:22px"><div class="card grow"><h3>📚 Lessons for this grade</h3><div class="ytlist">${G.lessons.map(id=>LESSONS.find(l=>l.id===id)).filter(Boolean).map(l=>`<a class="quest" href="#/learn/${l.id}"><span class="qi">${l.icon}</span><span><b>${l.title}</b><small>${store.lessons[l.id]?'✓ completed':l.sum}</small></span><span class="go">›</span></a>`).join('')}</div></div>
    <div class="card grow"><h3>📺 Video help</h3>${ytList([[`Grade ${g} music theory — full course`,`grade ${g} music theory abrsm`],[`Grade ${g} theory exam tips`,`grade ${g} music theory exam tips`],[`Grade ${g} theory past paper walkthrough`,`grade ${g} music theory past paper walkthrough`]])}
      ${r?.hist?.length?`<h3 style="margin-top:18px">Recent attempts</h3><table class="simple">${r.hist.slice(-5).reverse().map(h=>`<tr><td class="hint">${h.d}</td><td><b>${h.s}%</b></td><td style="color:${band(h.s)[1]}">${band(h.s)[0]}</td></tr>`).join('')}</table>`:''}</div></div>
  ${terms.length?`<h2 class="section-title">📖 Terms & signs new at Grade ${g}</h2><div class="card"><table class="simple">${terms.map(t=>`<tr><td style="width:40%"><b>${t[0]}</b></td><td>${t[1]}</td></tr>`).join('')}</table><p class="hint" style="margin-top:10px">Papers also test terms from earlier grades.</p></div>`:''}`;
}
function paperRunner(el,g,opt){
  const qs=makePaper(g,opt.sec,opt.sec?10:0),S={i:0,ans:Array(qs.length).fill(null),start:Date.now(),done:false};
  setCrumbs([[opt.sec?opt.sec:'Grade '+g+' paper']]);
  el.innerHTML=`<div class="stepper" style="max-width:940px"><div class="st-top"><a class="iconbtn" href="#/exams/g/${g}" title="Leave the paper">✕</a>
      <div><div class="eyebrow">Grade ${g} · ${opt.sec?esc(opt.sec)+' practice':opt.instant?'Practice paper (instant feedback)':'Practice paper'}</div></div><span class="st-count" id="xTime" style="margin-left:auto">0:00</span></div>
    <div class="qnav" id="xNav"></div><div id="xBody"></div>
    <div class="st-nav" id="xFoot"><button class="btn" id="xPrev">← Back</button><span class="hint" id="xHint"></span><button class="btn primary" id="xNext">Next →</button></div></div>`;
  const tmr=setInterval(()=>{const s=Math.floor((Date.now()-S.start)/1000);$('#xTime')&&($('#xTime').textContent=`⏱ ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`)},1000);onLeave(()=>clearInterval(tmr));
  const nav=()=>{$('#xNav').innerHTML=qs.map((q,i)=>`<button class="qn${i===S.i?' cur':''}${S.ans[i]!=null?(opt.instant||S.done?(S.ans[i]===q.a?' ok':' bad'):' done'):''}" data-i="${i}" title="${esc(q.sec)}">${i+1}</button>`).join('');$$('#xNav .qn').forEach(b=>b.onclick=()=>{S.i=+b.dataset.i;render()})};
  const render=()=>{if(S.i>=qs.length)return result();nav();const q=qs[S.i],a=S.ans[S.i],reveal=opt.instant&&a!=null;
    $('#xBody').innerHTML=`<div class="st-card qcard xcard"><div class="eyebrow">${esc(q.sec)} · Question ${S.i+1} of ${qs.length}</div><div class="xq">${q.q}</div>
      ${q.play?`<button class="btn sm" id="xPlay" style="margin:6px 0 12px">🔊 Listen</button>`:''}
      <div class="answers${q.svgOpts?' svgopts':''}">${q.opts.map((o,j)=>`<button class="ans${reveal?(j===q.a?' right':j===a?' wrong':''):a===j?' chosen':''}" data-j="${j}" ${reveal?'disabled':''}><span class="k">${j+1}</span><span class="ot">${o}</span></button>`).join('')}</div>
      <div>${reveal?`<div class="explain">${a===q.a?'✅ <b>Correct!</b> ':'❌ <b>Not quite.</b> '}${q.ex||''}</div>`:''}</div></div>`;
    $('#xPlay')&&($('#xPlay').onclick=()=>q.play());$$('.ans',$('#xBody')).forEach(b=>b.onclick=()=>choose(+b.dataset.j));
    $('#xPrev').disabled=S.i===0;$('#xNext').textContent=S.i===qs.length-1?'Finish paper 🏁':'Next →';
    $('#xHint').innerHTML=`Answered ${S.ans.filter(x=>x!=null).length}/${qs.length} · keys <kbd>1</kbd>–<kbd>4</kbd>, <kbd>←</kbd> <kbd>→</kbd>`};
  const choose=j=>{if(opt.instant&&S.ans[S.i]!=null)return;S.ans[S.i]=j;if(opt.instant){const ok=j===qs[S.i].a;ok?[72,76,79].forEach((m,n)=>playNote(m,.3,n*.07,{inst:'piano',hl:false,vol:.16})):playNote(50,.4,0,{inst:'piano',hl:false,vol:.18});render();if(ok)fx.burstEl($(`.ans[data-j="${j}"]`),'#3ee69a',18)}else{render();const at=S.i;if(S.i<qs.length-1)later(()=>{if(S.i===at&&!S.done){S.i++;render()}},260)}};
  const next=()=>{if(S.i===qs.length-1){const left=S.ans.filter(x=>x==null).length;if(left&&!confirm(`${left} question${left>1?'s are':' is'} unanswered. Finish anyway?`))return;S.i=qs.length;render()}else{S.i++;render()}};
  $('#xNext').onclick=next;$('#xPrev').onclick=()=>{if(S.i>0){S.i--;render()}};
  keyOverride=ch=>{if(S.done)return false;if(ch==='arrowright'){next();return true}if(ch==='arrowleft'){$('#xPrev').click();return true}if(/^[1-4]$/.test(ch)&&+ch<=qs[S.i]?.opts.length){choose(+ch-1);return true}return false};
  spaceHandler=()=>qs[S.i]?.play?.();
  const result=()=>{S.done=true;clearInterval(tmr);$('#xFoot').style.display='none';$('#xNav').style.display='none';
    const right=qs.filter((q,i)=>S.ans[i]===q.a).length,score=Math.round(right/qs.length*100),[bn,bc]=band(score),mins=Math.round((Date.now()-S.start)/60000);
    const secs=[...new Set(qs.map(q=>q.sec))].map(s=>{const L=qs.map((q,i)=>[q,i]).filter(([q])=>q.sec===s);return[s,L.filter(([q,i])=>S.ans[i]===q.a).length,L.length]});
    if(!opt.sec){store.exams=store.exams||{};const r=store.exams[g]=store.exams[g]||{best:0,n:0,hist:[]};const first=score>r.best;r.best=Math.max(r.best,score);r.n++;r.hist=[...(r.hist||[]),{d:today(),s:score}].slice(-20);persist();
      addXP(Math.round(score/5)+(score>=66?15:0)+(score>=90?20:0),score>=66?`Grade ${g}: ${bn}!`:'Paper complete');if(score>=66)later(()=>fx.confetti(score>=90?220:120),300)}else addXP(right,'Section practice');
    $('#xBody').innerHTML=`<div class="st-card result"><div class="eyebrow">Grade ${g} · ${opt.sec?esc(opt.sec):'practice paper'} · ${mins} min</div>
      <div class="big-ring">${ring(score/100,170,14,bc)}<b>${score}%</b></div><h1 style="color:${bc}">${bn}</h1>
      <p class="muted">${right} of ${qs.length} correct · Pass 66 · Merit 80 · Distinction 90</p>
      <div class="secbars">${secs.map(([s,a,t])=>`<div class="pathbar"><span style="width:180px;text-align:left">${esc(s)}</span><div class="progress"><i style="width:${a/t*100}%"></i></div>${a}/${t}</div>`).join('')}</div>
      <div class="row c" style="justify-content:center;margin-top:20px"><button class="btn primary big" id="xAgain">↻ New ${opt.sec?'set':'paper'}</button><a class="btn big" href="#/exams/g/${g}">Grade ${g} page</a></div></div>
    <h2 class="section-title">🔎 Review your answers</h2><div class="review">${qs.map((q,i)=>{const ok=S.ans[i]===q.a;return`<details class="rv ${ok?'ok':'bad'}" ${ok?'':'open'}><summary><span class="rvn">${i+1}</span>${ok?'✅':'❌'} <span class="hint">${esc(q.sec)}</span></summary>
      <div class="xq">${q.q}</div><p><b>Your answer:</b> <span class="${q.svgOpts?'svgin':''}">${S.ans[i]!=null?q.opts[S.ans[i]]:'— (no answer)'}</span></p>${ok?'':`<p><b>Correct answer:</b> <span class="${q.svgOpts?'svgin':''}">${q.opts[q.a]}</span></p>`}${q.ex?`<div class="explain">💡 ${q.ex}</div>`:''}</details>`}).join('')}</div>`;
    $('#xAgain').onclick=()=>route();window.scrollTo({top:0,behavior:'smooth'})};
  if(!qs.length){el.innerHTML='<p>Could not build a paper.</p>';return}render();
}

/* ----- Melody Workshop ----- */
const COMP_INST=[{n:'Violin',snd:'violin',clef:'treble',lo:55,hi:88},{n:'Flute',snd:'flute',clef:'treble',lo:60,hi:91},{n:'Oboe',snd:'flute',clef:'treble',lo:58,hi:89},{n:'Cello',snd:'violin',clef:'bass',lo:36,hi:69},{n:'Recorder',snd:'flute',clef:'treble',lo:60,hi:86}];
const MOTIFS={'4/4':[[[0,2],[2,2],[4,3],[2,1]],[[4,2],[2,1],[3,1],[4,4]],[[0,3],[1,1],[2,2],[4,2]]],'3/4':[[[0,2],[2,2],[4,2]],[[4,3],[2,1],[0,2]],[[2,2],[3,1],[2,1],[1,2]]],'2/4':[[[0,1],[2,1],[4,2]],[[4,3],[2,1]],[[0,2],[4,2]]],'6/8':[[[0,2],[2,1],[4,3]],[[4,3],[2,3]],[[0,1],[1,1],[2,1],[4,3]]]};
const LEN_TOK={1:'e',2:'q',3:'q.',4:'h',6:'h.',8:'w'};
function melodyWorkshop(el){
  setCrumbs([['Melody Workshop']]);let W;const TEMPI=[['','Tempo…'],['66','Adagio'],['80','Andante'],['104','Moderato'],['132','Allegro']],DYN=['','pp','p','mp','mf','f'];
  const newTask=()=>{const inst=pick(COMP_INST),k=pickKey(6,true),ts=pick(Object.keys(MOTIFS)),slots={'2/4':4,'3/4':6,'4/4':8,'6/8':6}[ts];let o=1;while(nMidi(degNote(k,0,o))<inst.lo+3)o++;
    const rows=rng(-3,11).filter(d=>{const m=nMidi(degNote(k,d,o));return m>=inst.lo&&m<=inst.hi}).reverse();let s=0;
    const bars=Array.from({length:8},()=>[]);pick(MOTIFS[ts]).forEach(([deg,len])=>{bars[0].push({s,len,deg,lock:true});s+=len});
    W={inst,k,ts,slots,o,rows,bars,tool:2,rest:false,tempo:'',dyn:''}};
  const midiOf=d=>nMidi(degNote(W.k,d,W.o));
  const render=()=>{const lens=[1,2,3,4,6,8].filter(l=>l<=W.slots&&(W.ts!=='6/8'||[1,2,3,6].includes(l)));
    el.innerHTML=`${backBar('exams','Exams')}<div class="page-head"><div><div class="eyebrow">Melody Workshop · Grades 5–6</div><h1>Compose for <span class="grad-text">${W.inst.n}</span></h1>
      <p class="sub">Continue the opening (bar 1) to make an <b>8-bar melody</b> in <b>${keyName(W.k)}</b>, <b>${W.ts}</b> time. Pick a note length, then click the grid. Click a note to delete it. Add a tempo and dynamic, then press <b>Check</b>.</p></div></div>
    <div class="card"><div class="row c mw-tools"><span class="hint">Note length</span><div class="segc">${lens.map(l=>`<button data-len="${l}" class="${W.tool===l&&!W.rest?'on':''}">${{1:'♪ quaver',2:'♩ crotchet',3:'♩. dotted',4:'𝅗𝅥 minim',6:'𝅗𝅥. dotted',8:'𝅝 semibreve'}[l]}</button>`).join('')}<button data-rest="1" class="${W.rest?'on':''}">𝄽 rest</button></div>
      <select id="mwT">${TEMPI.map(([v,n])=>`<option value="${v}" ${W.tempo===v?'selected':''}>${n}</option>`).join('')}</select><select id="mwD">${DYN.map(d=>`<option ${W.dyn===d?'selected':''} value="${d}">${d||'Dynamic…'}</option>`).join('')}</select>
      <button class="btn primary" id="mwPlay">▶ Play</button><button class="btn" id="mwCheck">✅ Check</button><button class="btn" id="mwClear">Clear</button><button class="btn" id="mwNew">🎲 New task</button></div>
      <div class="fbwrap" style="margin-top:14px"><div class="mw"><div class="mw-labels">${W.rows.map(d=>`<span style="color:${noteColor(midiOf(d))}">${nName(degNote(W.k,d,W.o))}${degNote(W.k,d,W.o).o}</span>`).join('')}</div>
        ${W.bars.map((bar,bi)=>`<div class="mw-bar" data-b="${bi}" style="grid-template-columns:repeat(${W.slots},1fr);grid-template-rows:repeat(${W.rows.length},22px)">
          ${W.rows.map((d,ri)=>rng(0,W.slots-1).map(s=>`<i class="mc${s%(W.ts==='6/8'?3:2)===0?' mb':''}${d%7===0?' mt':''}" data-b="${bi}" data-s="${s}" data-r="${ri}" style="grid-row:${ri+1};grid-column:${s+1}"></i>`).join('')).join('')}
          ${bar.map((e,ei)=>{const ri=e.rest?Math.floor(W.rows.length/2):W.rows.indexOf(e.deg);return`<b class="mev${e.lock?' lock':''}${e.rest?' rest':''}" data-b="${bi}" data-e="${ei}" style="grid-row:${ri+1};grid-column:${e.s+1} / span ${e.len};--nc:${e.rest?'#6f6a92':noteColor(midiOf(e.deg))}">${e.rest?'rest':nName(degNote(W.k,e.deg,W.o))}</b>`}).join('')}
          <span class="mw-num">${bi+1}</span></div>`).join('')}</div></div>
      <div class="mw-score">${[0,4].map(st=>scoreSVG({clef:W.inst.clef,ks:W.k.acc,time:st===0?W.ts:null,beat:beatFor(W.ts),items:toItems(st,st+4),w:900})).join('')}</div></div>
    <div class="card" id="mwRes"><h3>Examiner checklist</h3><p class="hint">Press <b>Check</b> when you’ve written all 8 bars.</p></div>`;
    $$('[data-len]',el).forEach(b=>b.onclick=()=>{W.tool=+b.dataset.len;W.rest=false;render()});$('[data-rest]',el).onclick=()=>{W.rest=!W.rest;render()};
    $('#mwT').onchange=e=>W.tempo=e.target.value;$('#mwD').onchange=e=>W.dyn=e.target.value;
    $$('.mc',el).forEach(c=>c.onclick=()=>place(+c.dataset.b,+c.dataset.s,W.rows[+c.dataset.r]));
    $$('.mev',el).forEach(m=>m.onclick=()=>{const bar=W.bars[+m.dataset.b],e=bar[+m.dataset.e];if(e.lock)return toast('The opening is given — keep it','🔒');bar.splice(+m.dataset.e,1);render()});
    $('#mwPlay').onclick=play;$('#mwCheck').onclick=check;$('#mwClear').onclick=()=>{W.bars.forEach((b,i)=>{if(i)b.length=0});render()};$('#mwNew').onclick=()=>{newTask();render()}};
  const place=(bi,s,deg)=>{const len=W.rest?Math.min(W.tool,2*Math.ceil(W.tool/2)):W.tool;if(s+len>W.slots)return toast('Not enough room in this bar — choose a shorter note','📏');
    const bar=W.bars[bi];if(bar.some(e=>e.lock&&e.s<s+len&&s<e.s+e.len))return toast('The opening is given — keep it','🔒');
    for(let i=bar.length-1;i>=0;i--){const e=bar[i];if(e.s<s+len&&s<e.s+e.len)bar.splice(i,1)}bar.push(W.rest?{s,len,rest:true}:{s,len,deg});bar.sort((a,b)=>a.s-b.s);
    if(!W.rest)playNote(midiOf(deg),.5,0,{inst:W.inst.snd,hl:false});render()};
  const toItems=(b0,b1)=>{const items=[];for(let bi=b0;bi<b1;bi++){let s=0;const bar=W.bars[bi];const fill=gap=>{while(gap>0){const l=[8,6,4,3,2,1].find(x=>x<=gap&&LEN_TOK[x]&&(W.ts!=='6/8'||[1,2,3,6].includes(x)));const t=tk(LEN_TOK[l]);items.push({...t,rest:true});gap-=l}};
      bar.forEach(e=>{if(e.s>s)fill(e.s-s);const t=tk(LEN_TOK[e.len]);items.push(e.rest?{...t,rest:true}:{...t,n:degNote(W.k,e.deg,W.o)});s=e.s+e.len});if(s<W.slots)fill(W.slots-s);items.push(bi===7?{end:true}:{bar:true})}return items};
  const flat=()=>W.bars.flatMap((b,bi)=>b.filter(e=>!e.rest).map(e=>({...e,bi,t:bi*W.slots+e.s})));
  const play=()=>{stopSound();const q=30/(+W.tempo||96)*(W.ts==='6/8'?.7:1);flat().forEach(e=>{playNote(midiOf(e.deg),e.len*q*.95,e.t*q,{inst:W.inst.snd,hl:false,vol:.3});
    later(()=>{const m=$(`.mev[data-b="${e.bi}"][data-e="${W.bars[e.bi].indexOf(W.bars[e.bi].find(x=>x.s===e.s))}"]`);m?.classList.add('lit');later(()=>m?.classList.remove('lit'),e.len*q*900)},e.t*q*1000)})};
  const check=()=>{const F=flat(),C=[],beat=W.ts==='6/8'?3:2;const add=(ok,t,d)=>C.push([ok,t,d]);
    const empty=W.bars.map((b,i)=>b.some(e=>!e.rest)?-1:i).filter(i=>i>=0);add(!empty.length,'Every bar has notes',empty.length?`Bar${empty.length>1?'s':''} ${empty.map(i=>i+1).join(', ')} ${empty.length>1?'are':'is'} empty.`:'All 8 bars are written.');
    if(F.length<6){add(false,'Write more of the melody','You need at least a few notes in each bar before the checklist means much.');return showRes(C)}
    const L=F[F.length-1],P=F[F.length-2],lastBar=W.bars[7].filter(e=>!e.rest);
    add(L.bi===7&&((L.deg%7)+7)%7===0&&L.len>=beat&&L.s%beat===0,'Ends on the tonic, on a strong beat, with a long note',`Finish on ${nName(W.k.t)} in bar 8, on a beat, at least a ${beat===3?'dotted crotchet':'crotchet'} long.`);
    const pd=((P.deg%7)+7)%7;add([1,6,4].includes(pd),'Strong approach to the final note','The second-to-last note is best the 2nd, 7th or 5th degree — it makes a perfect-cadence feel.');
    const b4=W.bars[3].filter(e=>!e.rest).pop();add(b4&&[1,4,6].includes(((b4.deg%7)+7)%7),'Bar 4 ends with an open “question” (2nd, 5th or 7th)','Make the half-way point sound unfinished — an imperfect-cadence feel.');
    const iv=F.slice(1).map((e,i)=>e.deg-F[i].deg),steps=iv.filter(d=>Math.abs(d)<=1).length/iv.length;add(steps>=.5,'Mostly stepwise movement',`${Math.round(steps*100)}% of moves are steps or repeats (aim for at least half).`);
    const big=[];F.forEach((e,i)=>{if(i===0)return;const sm=Math.abs(midiOf(e.deg)-midiOf(F[i-1].deg));if(sm>12||sm===6||Math.abs(e.deg-F[i-1].deg)===6)big.push(i)});add(!big.length,'No awkward leaps (7ths, tritones or over an octave)',big.length?`Check the leap into note ${big[0]+1}.`:'All leaps are singable.');
    const rec=[];iv.forEach((d,i)=>{if(Math.abs(d)>=4&&iv[i+1]!=null&&!(Math.sign(iv[i+1])===-Math.sign(d)&&Math.abs(iv[i+1])<=2))rec.push(i)});add(!rec.length,'Big leaps are followed by a step back',rec.length?'After a leap of a 5th or more, move by step in the opposite direction.':'Leaps are balanced well.');
    const ms=F.map(e=>midiOf(e.deg)),mx=Math.max(...ms),mxI=F.filter(e=>midiOf(e.deg)===mx);add(mxI.length<=2&&mxI[0].bi>=3,'One clear climax in the second half',`The highest note (${nName(degNote(W.k,mxI[0].deg,W.o))}) ${mxI.length>2?'appears too often':mxI[0].bi<3?'comes too early':'is well placed'}.`);
    add(Math.max(...ms)-Math.min(...ms)<=19&&ms.every(m=>m>=W.inst.lo&&m<=W.inst.hi),`Suits the ${W.inst.n}’s range`,`Range used: ${Math.max(...ms)-Math.min(...ms)} semitones.`);
    const lnBad=F.filter((e,i)=>((e.deg%7)+7)%7===6&&F[i+1]&&!(F[i+1].deg-e.deg===1||F[i+1].deg-e.deg===-1)).length;add(!lnBad,'The leading note resolves',lnBad?'The 7th degree should usually rise to the tonic (or fall by step in a scale).':'Leading notes move correctly.');
    const a2=F.filter((e,i)=>i&&Math.abs(e.deg-F[i-1].deg)===1&&Math.abs(midiOf(e.deg)-midiOf(F[i-1].deg))===3).length;add(!a2,'No augmented 2nds',a2?'In minor keys, avoid moving directly between the 6th and raised 7th.':'No augmented 2nds.');
    const r1=W.bars[0].map(e=>e.len).join(),reuse=W.bars.slice(1).some(b=>b.filter(e=>!e.rest).length>1&&b.map(e=>e.len).join()===r1);add(reuse,'The opening rhythm (motif) returns later','Re-use bar 1’s rhythm at least once — it gives the melody unity.');
    const kinds=new Set(F.map(e=>e.len)).size;add(kinds>=3,'Rhythmic variety',`${kinds} different note lengths used.`);
    add(!!W.tempo&&!!W.dyn,'Performance directions (tempo & dynamic)','Examiners expect a tempo, dynamics and phrasing.');
    showRes(C)};
  const showRes=C=>{const ok=C.filter(c=>c[0]).length,p=ok/C.length,lab=p>=.9?['Distinction standard','#ffd23f']:p>=.75?['Merit standard','#c084fc']:p>=.6?['Pass standard','#3ee69a']:['Keep working','#ff5577'];
    $('#mwRes').innerHTML=`<div class="row c" style="justify-content:space-between"><h3 style="margin:0">Examiner checklist</h3><span class="pill" style="color:${lab[1]}">${ok}/${C.length} · ${lab[0]}</span></div>
      <div class="checks">${C.map(([o,t,d])=>`<div class="chk ${o?'ok':'no'}"><span>${o?'✓':'✕'}</span><div><b>${t}</b><small>${d}</small></div></div>`).join('')}</div>`;
    if(p>=.9){fx.confetti(120);addXP(20,'Great composition!')}$('#mwRes').scrollIntoView({behavior:'smooth',block:'start'})};
  newTask();render();
}

/* ----- Harmony Workshop ----- */
function harmonyWorkshop(el,mode){
  if(!['parts','figured','harmonise'].includes(mode))mode='parts';setCrumbs([['Harmony Workshop']]);let H;
  const OPTS={maj:['I','Ib','Ic','ii','iib','iii','IV','IVb','V','Vb','V7','vi','viib'],min:['i','ib','ic','iib','III','iv','ivb','V','Vb','V7','VI','viib']};
  const fresh=()=>{let k,chs,model;do{k=pickKey(6,true);chs=progOf(pick(PROGS[k.minor?'min':'maj']));model=voiceProg(k,chs)}while(!model);
    const given=mode==='parts'?{S:1,B:1}:mode==='figured'?{B:1}:{S:1};
    H={k,chs,model,given,cols:model.map(m=>({S:given.S?m.S:null,A:null,T:null,B:given.B?m.B:null})),sel:{c:0,v:mode==='figured'?'S':'A'},issues:null,pick:Array(chs.length).fill('')}};
  const render=()=>{const M={parts:['Complete the alto & tenor','The soprano and bass are given. Add the alto and tenor so every chord is complete and the parts move smoothly.'],figured:['Realise the figured bass','Only the bass and figures are given. Add soprano, alto and tenor.'],harmonise:['Harmonise the melody','Choose a chord for each melody note — Melodia writes the other parts so you can hear and check your choices.']}[mode];
    const errBy={};(H.issues||[]).forEach(x=>{if(x.sev==='err'||x.sev==='warn')x.v.forEach(v=>{(errBy[x.c]=errBy[x.c]||{})[v]=1})});
    const cols=H.cols.map((c,i)=>({...c,err:errBy[i],lab:mode==='parts'?rnLabel(H.k,H.chs[i]):mode==='harmonise'?H.pick[i]:'',fig:mode==='figured'?figOf(H.k,H.chs[i]):null}));
    el.innerHTML=`${backBar('exams','Exams')}<div class="page-head"><div><div class="eyebrow">Harmony Workshop · Grades 6–8</div><h1>${M[0]}</h1><p class="sub">${M[1]} Key: <b>${keyName(H.k)}</b>.</p></div></div>
    <div class="tabs">${[['parts','🎼 Alto & tenor'],['figured','🔢 Figured bass'],['harmonise','🎵 Harmonise a melody']].map(([m,l])=>`<a class="${m===mode?'on':''}" href="#/exams/harmony/${m}">${l}</a>`).join('')}</div>
    <div class="card"><div class="row c hw-tools">${mode!=='harmonise'?`<span class="hint">Writing:</span><div class="segc">${VO.map((v,i)=>`<button data-v="${v}" class="${H.sel.v===v?'on':''}" ${H.given[v]?'disabled':''}>${VN[v]} <small>key ${i+1}</small></button>`).join('')}</div>
      <div class="segc">${[-1,0,1].map(a=>`<button data-acc="${a}" title="Accidental">${ACC[a]}</button>`).join('')}</div>`:''}
      <button class="btn primary" id="hwPlay">▶ Play</button>${mode!=='harmonise'?'<button class="btn" id="hwCheck">✅ Check</button>':''}<button class="btn" id="hwAns">💡 Show answer</button><button class="btn" id="hwNew">🎲 New exercise</button></div>
      <div class="hw-stave fbwrap">${gsSVG({ks:H.k.acc,cols,sel:mode==='harmonise'?null:H.sel,given:H.given,hit:mode!=='harmonise',tall:mode==='figured'})}</div>
      ${mode==='harmonise'?`<div class="hw-picks" style="--n:${H.chs.length}">${H.chs.map((_,i)=>`<select data-i="${i}"><option value="">Chord ${i+1}…</option>${OPTS[H.k.minor?'min':'maj'].map(o=>{const l=rnLabel(H.k,parseRN(o));return`<option value="${o}" ${H.pick[i]===o?'selected':''}>${l}</option>`}).join('')}</select>`).join('')}</div>`
      :`<p class="hint" style="margin-top:8px">Click the stave to place the selected part in the highlighted chord · <kbd>↑</kbd><kbd>↓</kbd> move the note by step · <kbd>←</kbd><kbd>→</kbd> change chord · <kbd>1</kbd>–<kbd>4</kbd> choose the part · <kbd>Delete</kbd> removes it.</p>`}</div>
    <div class="card" id="hwRes">${resHTML()}</div>`;
    $$('.hw-tools [data-v]',el).forEach(b=>b.onclick=()=>{H.sel.v=b.dataset.v;render()});
    $$('[data-acc]',el).forEach(b=>b.onclick=()=>{const n=H.cols[H.sel.c][H.sel.v];if(!n||H.given[H.sel.v])return;n.a=+b.dataset.acc;H.issues=null;playNote(nMidi(n),.6,0,{hl:false});render()});
    $('#hwPlay').onclick=()=>chordPlay(H.cols,1.1);$('#hwCheck')&&($('#hwCheck').onclick=check);$('#hwNew').onclick=()=>{fresh();render()};
    $('#hwAns').onclick=()=>{if(mode==='harmonise'){H.pick=H.chs.map(c=>OPTS[H.k.minor?'min':'maj'].find(o=>rnLabel(H.k,parseRN(o))===rnLabel(H.k,c))||'');H.cols=H.model.map(m=>({...m}));H.issues=[]}else{H.cols=H.model.map(m=>({...m}));check(true)}render()};
    const svg=$('.hw-stave svg',el);if(svg&&mode!=='harmonise'){svg.addEventListener('click',e=>{const hd=e.target.closest('.hd');if(hd){H.sel={c:+hd.dataset.c,v:hd.dataset.v};if(H.given[H.sel.v])H.sel.v=VO.find(v=>!H.given[v]);render();return}
      const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const p=pt.matrixTransform(svg.getScreenCTM().inverse()),x0=+svg.dataset.x0,cw=+svg.dataset.cw,c=Math.floor((p.x-x0)/cw);if(c<0||c>=H.cols.length)return;
      const v=H.sel.v,treb=v==='S'||v==='A',d=treb?30+Math.round((GS.TB-p.y)/5):18+Math.round((GS.BB-p.y)/5);H.sel.c=c;setNote(c,v,d)})}
    if(mode==='harmonise')$$('.hw-picks select',el).forEach(s=>s.onchange=()=>{H.pick[+s.dataset.i]=s.value;harmonise();render()})};
  const smart=(c,d)=>{const l=((d%7)+7)%7,t=chordTones(H.k,H.chs[c]).find(n=>n.l===l);return{l,o:Math.floor(d/7),a:t?t.a:sigAcc(H.k.acc,l)}};
  const setNote=(c,v,d)=>{if(H.given[v])return toast(`The ${VN[v]} is given`,'🔒');const n=smart(c,d);H.cols[c][v]=n;H.issues=null;playNote(nMidi(n),.6,0,{hl:false,inst:'piano'});
    if(H.sel.c<H.cols.length-1&&!H.cols[H.sel.c+1][v])H.sel.c++;render()};
  const check=(silent)=>{H.issues=checkHarmony(H.k,H.chs,H.cols);if(silent===true)return;const e=H.issues.filter(x=>x.sev==='err').length;
    if(!e&&!H.issues.some(x=>x.msg.includes('fill in'))){fx.confetti(H.issues.length?60:160);addXP(H.issues.length?8:15,H.issues.length?'Harmony correct!':'Flawless harmony!')}render()};
  const harmonise=()=>{H.issues=[];const chs=H.pick.map(p=>p?parseRN(p):null);if(chs.some(c=>!c)){H.cols=H.model.map(m=>({S:m.S,A:null,T:null,B:null}));return}
    const fixed=H.model.map(m=>({S:m.S})),bad=chs.map((ch,i)=>chordTones(H.k,ch).some(n=>pcOf(n)===pcOf(fixed[i].S))?-1:i).filter(i=>i>=0);
    if(bad.length){bad.forEach(i=>H.issues.push({c:i,v:['S'],msg:`Chord ${i+1}: the melody note ${nName(fixed[i].S)} isn’t in ${rnLabel(H.k,chs[i])}`,sev:'err'}));H.cols=H.model.map(m=>({S:m.S,A:null,T:null,B:null}));return}
    const v=voiceProg(H.k,chs,fixed);if(!v){H.issues.push({c:0,v:[],msg:'These chords can’t be voiced with this melody — try different positions.',sev:'err'});return}
    H.cols=v.map(x=>({...x}));const userChs=chs;H.chs=userChs;H.issues=checkHarmony(H.k,userChs,H.cols);
    const lab=i=>rnLabel(H.k,userChs[i]).replace(/[bcd]$/,''),n=userChs.length,a=lab(n-2).toUpperCase(),b=lab(n-1).toUpperCase();
    H.issues.push(a.startsWith('V')&&b==='I'&&!userChs[n-1].inv?{c:n-1,v:[],msg:'Ends with a perfect cadence (V–I) ✓',sev:'good'}:a==='IV'&&b==='I'?{c:n-1,v:[],msg:'Ends with a plagal cadence (IV–I) ✓',sev:'good'}:b==='V'?{c:n-1,v:[],msg:'Ends on V (imperfect cadence) — a final phrase usually needs a perfect cadence',sev:'warn'}:{c:n-1,v:[],msg:'The ending is weak — finish with V–I',sev:'warn'});
    userChs.forEach((c,i)=>{if(i&&lab(i-1).toUpperCase().startsWith('V')&&lab(i).toUpperCase()==='IV')H.issues.push({c:i,v:[],msg:`Chords ${i}–${i+1}: V to IV is a weak (backwards) progression`,sev:'warn'});
      if(!c.seven&&c.inv===2&&!(userChs[i+1]&&userChs[i+1].deg===4))H.issues.push({c:i,v:[],msg:`Chord ${i+1}: a second inversion (c) should normally go to V`,sev:'warn'})});
    if(H.issues.every(x=>x.sev==='good')){fx.confetti(120);addXP(12,'Lovely harmonisation!')}};
  const resHTML=()=>{if(H.issues==null)return`<h3>Feedback</h3><p class="hint">${mode==='harmonise'?'Choose a chord for every melody note.':'Write all the missing parts, then press <b>Check</b>.'}</p>`;
    const e=H.issues.filter(x=>x.sev==='err'),w=H.issues.filter(x=>x.sev==='warn'),g=H.issues.filter(x=>x.sev==='good'),score=Math.max(0,10-e.length*2-w.length);
    return`<div class="row c" style="justify-content:space-between"><h3 style="margin:0">Feedback</h3><span class="pill" style="color:${!e.length?'#3ee69a':'#ff5577'}">${!e.length&&!w.length?'Perfect! ':''}${score}/10</span></div>
      <div class="checks">${[...e.map(x=>['no',x.msg]),...w.map(x=>['warn',x.msg]),...g.map(x=>['ok',x.msg])].map(([c,m])=>`<div class="chk ${c}"><span>${c==='no'?'✕':c==='warn'?'!':'✓'}</span><div><b>${m}</b></div></div>`).join('')||'<div class="chk ok"><span>✓</span><div><b>No errors — every chord is complete and the parts move correctly.</b></div></div>'}</div>`};
  keyOverride=ch=>{if(mode==='harmonise')return false;const c=H.sel.c,v=H.sel.v,n=H.cols[c][v];
    if(/^[1-4]$/.test(ch)){const nv=VO[+ch-1];if(!H.given[nv]){H.sel.v=nv;render()}return true}
    if(ch==='arrowleft'||ch==='arrowright'){H.sel.c=Math.max(0,Math.min(H.cols.length-1,c+(ch==='arrowleft'?-1:1)));render();return true}
    if((ch==='arrowup'||ch==='arrowdown')&&!H.given[v]){const base=n?nDia(n):(v==='S'?35:v==='A'?32:v==='T'?27:22);H.sel.c=c;const keep=H.sel.c;setNote(c,v,base+(n?(ch==='arrowup'?1:-1):0));H.sel.c=keep;render();return true}
    if((ch==='delete'||ch==='backspace')&&!H.given[v]){H.cols[c][v]=null;H.issues=null;render();return true}return false};
  fresh();render();
}
