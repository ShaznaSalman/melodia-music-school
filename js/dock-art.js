/* =========================================================
   THE PLAYING DOCK — pictures of the real instruments.
   Strings: a headstock on the left, the neck you play in the middle
   (the fretboard, see core.js), and the body on the right, with the strings
   carried across the body to the bridge at the same heights as on the neck.
   Wood grain, gloss and metal are drawn in SVG (no images), so it stays sharp and light.
   ========================================================= */
const INSTR_ART={
  guitar:{H:220,cell:18,head:'guitar',body:'acoustic',wood:['#f6d39a','#d69a55','#8a5326'],board:'#3a2216',headWood:'#3b2216',wound:4},
  bass:{H:220,cell:22,head:'bass',body:'electric',wood:['#ffb347','#d62f2f','#3a0a0a'],board:'#2c1a10',headWood:'#e8c48c',wound:4},
  ukulele:{H:220,cell:20,head:'uke',body:'uke',wood:['#f0b47a','#b86b35','#5a2a0c'],board:'#3a2216',headWood:'#6a3612',wound:0},
  violin:{H:220,cell:22,head:'scroll',body:'violin',wood:['#f09a4a','#b4501c','#4a1504'],board:'#121010',headWood:'#9a4214',wound:0}
};
// where each string sits, top to bottom (the highest string on top, as a player looks down at it)
const stringYs=(n,A)=>{const nh=n*A.cell+8,top=(A.H-nh)/2;return Array.from({length:n},(_,k)=>top+4+A.cell/2+k*A.cell)};
const neckBox=(n,A)=>{const nh=n*A.cell+8;return[(A.H-nh)/2,nh]};

/* shared bits: grain, gloss, metal */
const grainFilter=(id,fx=.005,fy=.16,col='.22 .1 .03',seed=4)=>`<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${fx} ${fy}" numOctaves="3" seed="${seed}"/>
  <feColorMatrix values="0 0 0 0 ${col.split(' ')[0]}  0 0 0 0 ${col.split(' ')[1]}  0 0 0 0 ${col.split(' ')[2]}  0 0 0 1.1 -.42"/><feComposite in2="SourceGraphic" operator="in"/></filter>`;
const metalGrad=(id,v=true)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${v?0:1}" y2="${v?1:0}"><stop offset="0" stop-color="#fdfdff"/><stop offset=".35" stop-color="#c9ced9"/><stop offset=".6" stop-color="#8c93a3"/><stop offset="1" stop-color="#e6e9ef"/></linearGradient>`;
const glossGrad=id=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>`;
// a string: plain steel/nylon, or bronze-wound; with a soft shadow under it
const strLine=(x1,y1,x2,y2,w,wound,nylon)=>`<line x1="${x1}" y1="${y1+2.5}" x2="${x2}" y2="${y2+2.5}" stroke="#000" stroke-opacity=".28" stroke-width="${w+1}"/>
  <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${nylon?'#f4efe2':wound?'url(#wound)':'url(#steel)'}" stroke-width="${w}" ${wound?'stroke-dasharray="1.2 .6"':''}/>`;
const stringDefs=`<linearGradient id="steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#9aa1ad"/></linearGradient>
  <linearGradient id="wound" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe0a0"/><stop offset="1" stop-color="#a07a32"/></linearGradient>`;

function headArt(kind,n,A){
  const ys=stringYs(n,A),[nt,nh]=neckBox(n,A),W=kind==='scroll'?112:100,H=A.H,c=H/2,w=A.headWood,id='h'+kind;
  let defs=`<defs>${stringDefs}${metalGrad(id+'m')}${glossGrad(id+'g')}${grainFilter(id+'gr',.006,.2,kind==='bass'?'.45 .3 .1':'.15 .07 .02',7)}
    <radialGradient id="${id}b" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#fff9e8"/><stop offset="1" stop-color="#cfc6ad"/></radialGradient></defs>`,s='',shape='';
  const wound=k=>A.wound&&k>=n-A.wound;
  if(kind==='scroll'){
    shape=`M${W} ${nt+6}L54 ${c-26}Q44 ${c-29} 40 ${c-20}L40 ${c+20}Q44 ${c+29} 54 ${c+26}L${W} ${nt+nh-6}Z`;
    s+=`<path d="${shape}" fill="${w}"/><path d="${shape}" filter="url(#${id}gr)"/><path d="M${W} ${nt+10}L54 ${c-20}L54 ${c+20}L${W} ${nt+nh-10}Z" fill="#2a0c02" opacity=".55"/>`;
    s+=`<g transform="translate(26 ${c})"><circle r="27" fill="${w}"/><circle r="27" filter="url(#${id}gr)"/><circle r="27" fill="url(#${id}g)"/>
      <path d="M0-27A27 27 0 1 0 23 14A17 17 0 1 1 0-15A10 10 0 1 0 8 6" fill="none" stroke="#3a1204" stroke-width="3.5"/><circle r="5" fill="#3a1204"/></g>`;
    [[62,-1],[80,-1],[68,1],[86,1]].forEach(([x,d])=>{const y=d<0?c-60:c+60;s+=`<rect x="${x-4}" y="${d<0?c-56:c+28}" width="8" height="28" rx="3" fill="#1a1010"/><path d="M${x-11} ${y}Q${x} ${y-12*d} ${x+11} ${y}Q${x} ${y+8*d} ${x-11} ${y}Z" fill="#1a1010"/><circle cx="${x}" cy="${y}" r="3" fill="#e8dfc8"/>`});
    ys.forEach((y,k)=>s+=strLine([62,80,68,86][k],c+(k<2?-14:14),W,y,1.2,false,false));
  } else if(kind==='bass'){
    shape=`M${W} ${nt}L${W-8} ${nt-4}Q44 ${c-58} 16 ${c-46}Q4 ${c-40} 8 ${c-26}L${W-22} ${nt+nh}L${W} ${nt+nh}Z`;
    s+=`<path d="${shape}" fill="${w}"/><path d="${shape}" filter="url(#${id}gr)"/><path d="${shape}" fill="url(#${id}g)"/><path d="${shape}" fill="none" stroke="#a87a3e" stroke-width="1.5"/>`;
    s+=`<text x="58" y="${c-14}" font-size="11" font-style="italic" font-weight="800" fill="#7a4a1a" text-anchor="middle" font-family="Georgia,serif" transform="rotate(-14 58 ${c-14})">Melodia</text>`;
    ys.forEach((y,k)=>{const x=22+k*20;s+=`<rect x="${x-2.5}" y="${c-64}" width="5" height="14" fill="#8c93a3"/><rect x="${x-9}" y="${c-74}" width="18" height="11" rx="3" fill="url(#${id}m)" stroke="#6b7280" stroke-width=".8"/><circle cx="${x}" cy="${c-50}" r="5.5" fill="url(#${id}m)" stroke="#6b7280" stroke-width=".8"/>`+strLine(x,c-50,W,y,1.6+(n-1-k)*.5,true,false)});
  } else {
    const nar=kind==='uke'?10:0,top=Math.ceil(n/2);
    shape=`M${W} ${nt+2}L22 ${c-50+nar}Q6 ${c-52+nar} 6 ${c-34+nar}Q14 ${c} 6 ${c+34-nar}Q6 ${c+52-nar} 22 ${c+50-nar}L${W} ${nt+nh-2}Z`;
    s+=`<path d="${shape}" fill="${w}"/><path d="${shape}" filter="url(#${id}gr)"/><path d="${shape}" fill="url(#${id}g)"/><path d="${shape}" fill="none" stroke="rgba(255,240,210,.35)" stroke-width="2"/>`;
    s+=`<text x="${W/2-10}" y="${c+4}" font-size="${kind==='uke'?12:13}" font-style="italic" font-weight="700" fill="#f3d9a0" text-anchor="middle" font-family="Georgia,serif" opacity=".9">${kind==='uke'?'Uke':'Melodia'}</text>`;
    ys.forEach((y,k)=>{const up=k<top,j=up?k:k-top,x=28+j*(kind==='uke'?26:22),py=up?c-38+nar:c+38-nar,by=up?py-30:py+30;
      s+=`<rect x="${x-3}" y="${Math.min(py,by)}" width="6" height="30" fill="url(#${id}m)"/><ellipse cx="${x}" cy="${by}" rx="10" ry="7" fill="url(#${id}b)" stroke="#9a9078"/><circle cx="${x}" cy="${py}" r="4.5" fill="url(#${id}m)"/>`+
        strLine(x,py,W,y,kind==='uke'?1.6:1+(wound(k)?.9:.3),wound(k),kind==='uke')});
  }
  return`<svg class="head" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">${defs}${s}</svg>`;
}

function bodyArt(kind,n,A){
  const ys=stringYs(n,A),H=A.H,c=H/2,[l,m,d]=A.wood,id='b'+kind;let W=300,P='',s='',bridge=228,strEnd=228,over='';
  const wound=k=>A.wound&&k>=n-A.wound;
  if(kind==='acoustic')P=`M0 ${c-62}C30 26 80 22 112 36C132 45 150 46 168 32C196 8 276 2 294 66C302 94 302 126 294 154C276 218 196 212 168 188C150 174 132 175 112 184C80 198 30 194 0 ${c+62}Z`;
  else if(kind==='electric')P=`M0 ${c-48}C40 ${c-60} 90 ${c-52} 120 ${c-62}C160 ${c-74} 170 6 210 8C250 10 240 40 262 50C300 68 300 150 262 168C240 180 250 210 210 212C170 214 160 ${c+76} 120 ${c+64}C90 ${c+56} 40 ${c+62} 0 ${c+48}Z`;
  else if(kind==='uke'){W=232;P=`M0 ${c-50}C30 40 70 36 96 50C112 58 124 58 138 48C164 26 222 30 226 ${c}C222 190 164 194 138 172C124 162 112 162 96 170C70 184 30 180 0 ${c+50}Z`}
  else P=`M0 ${c-48}C30 26 90 30 108 52C114 60 124 56 128 50C132 40 150 36 160 46C168 54 176 54 180 50C200 14 292 16 296 ${c}C292 204 200 206 180 170C176 166 168 166 160 174C150 184 132 180 128 170C124 164 114 160 108 168C90 190 30 194 0 ${c+48}Z`;
  const defs=`<defs>${stringDefs}${metalGrad(id+'m')}${metalGrad(id+'mh',false)}${glossGrad(id+'g')}
    <radialGradient id="${id}w" cx="${kind==='electric'?'60%':'58%'}" cy="45%" r="${kind==='electric'?'62%':'72%'}"><stop offset="0" stop-color="${l}"/><stop offset=".62" stop-color="${m}"/><stop offset="1" stop-color="${d}"/></radialGradient>
    <clipPath id="${id}c"><path d="${P}"/></clipPath>
    ${grainFilter(id+'gr',kind==='violin'?.012:.004,kind==='violin'?.05:.2,kind==='electric'?'.3 .02 .02':'.25 .11 .03',kind.length)}
    <radialGradient id="${id}h" cx="50%" cy="50%" r="50%"><stop offset=".55" stop-color="#000"/><stop offset=".8" stop-color="#1a0d05"/><stop offset="1" stop-color="#3a2010"/></radialGradient>
    <linearGradient id="${id}ab" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5ee7df"/><stop offset=".3" stop-color="#b490ca"/><stop offset=".6" stop-color="#5ee7df"/><stop offset=".8" stop-color="#f9d976"/><stop offset="1" stop-color="#64b5f6"/></linearGradient>
    <radialGradient id="${id}t" cx="40%" cy="40%" r="70%"><stop offset="0" stop-color="#7a3a12"/><stop offset=".5" stop-color="#3b1a08"/><stop offset="1" stop-color="#1a0a02"/></radialGradient></defs>`;
  // the body: wood, its grain, a glossy highlight, and the binding round the edge
  s+=`<path d="${P}" fill="url(#${id}w)"/><g clip-path="url(#${id}c)"><rect width="${W}" height="${H}" filter="url(#${id}gr)"/>
    <ellipse cx="${W*.55}" cy="${c-60}" rx="${W*.5}" ry="70" fill="url(#${id}g)"/></g>
    <path d="${P}" fill="none" stroke="${kind==='electric'?'#2a0505':'#f3e6c8'}" stroke-width="${kind==='violin'?2:4}"/><path d="${P}" fill="none" stroke="${d}" stroke-width="1.5"/>`;
  if(kind==='violin')s+=`<path d="${P}" fill="none" stroke="#1a0802" stroke-width="1.2" transform="translate(${W*.03} ${H*.03}) scale(.94)" opacity=".8"/>`;
  if(kind==='acoustic'){
    s+=`<path d="M64 150Q56 182 92 186Q124 188 134 160Q112 170 64 150Z" fill="url(#${id}t)" opacity=".9"/>`;
    s+=`<circle cx="112" cy="${c}" r="46" fill="none" stroke="#1a0d05" stroke-width="2"/><circle cx="112" cy="${c}" r="42" fill="none" stroke="url(#${id}ab)" stroke-width="5"/><circle cx="112" cy="${c}" r="37" fill="none" stroke="#1a0d05" stroke-width="1.5"/><circle cx="112" cy="${c}" r="34" fill="url(#${id}h)"/>`;
    s+=`<path d="M206 ${c-50}Q214 ${c-58} 220 ${c-44}L220 ${c+44}Q214 ${c+58} 206 ${c+50}Q212 ${c} 206 ${c-50}Z" fill="#2a160c"/><rect x="218" y="${c-46}" width="24" height="92" rx="7" fill="#2a160c"/><rect x="223" y="${c-40}" width="3" height="80" rx="1" fill="#f5efe0"/>`;
    over=ys.map(y=>`<circle cx="234" cy="${y}" r="3.4" fill="#f5efe0" stroke="#8a7a5a"/>`).join('');bridge=224;strEnd=234;
  } else if(kind==='electric'){
    s+=`<path d="M10 ${c-40}C60 ${c-48} 120 ${c-50} 150 ${c-30}L150 ${c+40}C120 ${c+56} 60 ${c+50} 10 ${c+40}Z" fill="#fbf6ea"/><path d="M10 ${c-40}C60 ${c-48} 120 ${c-50} 150 ${c-30}L150 ${c+40}C120 ${c+56} 60 ${c+50} 10 ${c+40}Z" fill="none" stroke="#1a1a1a" stroke-width="1.5"/>`;
    [[96,24],[162,24]].forEach(([x,w])=>s+=`<rect x="${x}" y="${c-46}" width="${w}" height="92" rx="9" fill="#111"/><rect x="${x+2}" y="${c-44}" width="${w-4}" height="10" rx="5" fill="#2a2a2a"/>${ys.map(y=>`<circle cx="${x+w/2}" cy="${y}" r="3.2" fill="url(#${id}m)"/>`).join('')}`);
    s+=`<path d="M206 ${c+50}h52l12 40h-52z" fill="url(#${id}mh)"/>${[[224,c+64],[246,c+64],[236,c+80]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#111" stroke="url(#${id}m)" stroke-width="2"/>`).join('')}`;
    s+=`<rect x="222" y="${c-48}" width="30" height="96" rx="4" fill="url(#${id}mh)"/>${ys.map(y=>`<rect x="226" y="${y-3}" width="14" height="6" rx="2" fill="#8c93a3"/>`).join('')}`;
    bridge=strEnd=232;
  } else if(kind==='uke'){
    s+=`<circle cx="96" cy="${c}" r="34" fill="none" stroke="#f5efe0" stroke-width="2"/><circle cx="96" cy="${c}" r="31" fill="none" stroke="url(#${id}ab)" stroke-width="3"/><circle cx="96" cy="${c}" r="27" fill="url(#${id}h)"/>`;
    s+=`<path d="M170 ${c-40}Q176 ${c-46} 182 ${c-34}L182 ${c+34}Q176 ${c+46} 170 ${c+40}Q176 ${c} 170 ${c-40}Z" fill="#2a160c"/><rect x="180" y="${c-34}" width="12" height="68" rx="4" fill="#2a160c"/><rect x="182" y="${c-28}" width="2.5" height="56" fill="#f5efe0"/>`;
    bridge=183;strEnd=190;
  } else {   // violin
    [-1,1].forEach(sg=>s+=`<path d="M170 ${c+sg*58}C160 ${c+sg*58} 158 ${c+sg*40} 172 ${c+sg*40}C186 ${c+sg*40} 186 ${c+sg*22} 176 ${c+sg*22}" fill="none" stroke="#1a0601" stroke-width="3.5" stroke-linecap="round"/><circle cx="170" cy="${c+sg*58}" r="3.2" fill="#1a0601"/><circle cx="176" cy="${c+sg*22}" r="3.2" fill="#1a0601"/><path d="M166 ${c+sg*42}l10 0" stroke="#1a0601" stroke-width="2"/>`);
    {const[t,h]=neckBox(n,A);s+=`<path d="M0 ${t}L126 ${t-5}Q138 ${c} 126 ${t+h+5}L0 ${t+h}Z" fill="#0c0a0a"/><path d="M0 ${t}L126 ${t-5}" stroke="#4a4040" stroke-width="1.5"/>`}
    s+=`<path d="M190 ${c-42}L197 ${c-42}Q200 ${c} 197 ${c+42}L188 ${c+42}Q186 ${c} 190 ${c-42}Z" fill="#ecd2a0" stroke="#b08a50"/>`;
    s+=`<path d="M222 ${c-24}L282 ${c-13}Q291 ${c} 282 ${c+13}L222 ${c+24}Q216 ${c} 222 ${c-24}Z" fill="#141010"/><path d="M222 ${c-24}L282 ${c-13}" stroke="#4a4040" stroke-width="1.2"/>${ys.map(y=>`<circle cx="232" cy="${c+(y-c)*.45}" r="2.6" fill="url(#${id}m)"/>`).join('')}`;
    s+=`<ellipse cx="268" cy="${c+46}" rx="24" ry="15" fill="#141010"/><ellipse cx="266" cy="${c+42}" rx="16" ry="6" fill="#fff" opacity=".08"/>`;
    bridge=193;strEnd=232;
  }
  ys.forEach((y,k)=>{const w=kind==='electric'?1.6+(n-1-k)*.5:kind==='uke'?1.6:1+(wound(k)?.9:.3);
    if(kind==='violin'){const yb=c+(y-c)*.62,ye=c+(y-c)*.45;s+=strLine(0,y,bridge,yb,1.3,false,false)+strLine(bridge,yb,strEnd,ye,1.1,false,false)}
    else s+=strLine(0,y,strEnd,y,w,wound(k),kind==='uke')});
  return`<svg class="body" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">${defs}${s}${over}</svg>`;
}

/* the drum kit: tap a drum or a cymbal */
const cymbal=(cx,cy,rx,ry)=>`<ellipse cx="${cx}" cy="${cy+3}" rx="${rx}" ry="${ry}" fill="#000" opacity=".25"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#cym)" stroke="#8a6410" stroke-width="1.5"/>
  ${[.8,.6,.4].map(f=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx*f}" ry="${ry*f}" fill="none" stroke="#8a6410" stroke-opacity=".35" stroke-width="1"/>`).join('')}
  <path d="M${cx-rx*.7} ${cy-ry*.35}Q${cx} ${cy-ry*1.05} ${cx+rx*.5} ${cy-ry*.55}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="${cx}" cy="${cy-1}" rx="${rx*.12}" ry="${ry*.4}" fill="#c9971e" stroke="#8a6410"/>`;
const lugs=(x,y,w,h,n)=>Array.from({length:n},(_,i)=>`<rect x="${x+w*(i+.5)/n-3}" y="${y+h*.25}" width="6" height="${h*.5}" rx="3" fill="url(#chromeV)"/>`).join('');
const drumShell=(cx,top,rx,ry,h,head='#f6f2e8')=>`<ellipse cx="${cx}" cy="${top+h+4}" rx="${rx}" ry="${ry}" fill="#000" opacity=".3"/>
  <path d="M${cx-rx} ${top}V${top+h}A${rx} ${ry} 0 0 0 ${cx+rx} ${top+h}V${top}Z" fill="url(#shell)"/><path d="M${cx-rx} ${top+h*.5}A${rx} ${ry} 0 0 0 ${cx+rx} ${top+h*.5}" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="${h*.3}"/>
  ${lugs(cx-rx,top,rx*2,h,5)}<path d="M${cx-rx} ${top+h}A${rx} ${ry} 0 0 0 ${cx+rx} ${top+h}" fill="none" stroke="url(#chromeH)" stroke-width="4"/>
  <ellipse cx="${cx}" cy="${top}" rx="${rx}" ry="${ry}" fill="${head}"/><ellipse cx="${cx}" cy="${top}" rx="${rx*.85}" ry="${ry*.7}" fill="#fff" opacity=".35"/><ellipse cx="${cx}" cy="${top}" rx="${rx}" ry="${ry}" fill="none" stroke="url(#chromeH)" stroke-width="4"/>`;
const KIT=[
  ['crash','Crash','J',`<line x1="170" y1="44" x2="196" y2="232" stroke="url(#chromeH)" stroke-width="5"/>${cymbal(170,40,98,16)}`,170,18],
  ['ride','Ride','K',`<line x1="752" y1="50" x2="726" y2="232" stroke="url(#chromeH)" stroke-width="5"/>${cymbal(752,46,106,18)}`,752,22],
  ['hat','Hi-hat','D',`<line x1="64" y1="104" x2="64" y2="216" stroke="url(#chromeH)" stroke-width="5"/>${cymbal(64,113,60,9)}${cymbal(64,101,60,9)}`,64,84],
  ['ohat','Open hat','F',`<path d="M38 222L64 206L90 222Z" fill="#3a3f4c"/><rect x="36" y="220" width="56" height="9" rx="4" fill="url(#chromeH)"/>`,64,198],
  ['tom','Tom','G',`${drumShell(390,84,48,12,44)}${drumShell(510,84,48,12,44)}<line x1="606" y1="200" x2="598" y2="236" stroke="url(#chromeH)" stroke-width="4"/><line x1="700" y1="200" x2="708" y2="236" stroke="url(#chromeH)" stroke-width="4"/>${drumShell(652,132,62,15,76)}`,450,64],
  ['snare','Snare','S',`<line x1="244" y1="190" x2="228" y2="236" stroke="url(#chromeH)" stroke-width="4"/><line x1="244" y1="190" x2="262" y2="236" stroke="url(#chromeH)" stroke-width="4"/>
    <ellipse cx="244" cy="192" rx="66" ry="14" fill="#000" opacity=".3"/><path d="M178 146V186A66 15 0 0 0 310 186V146Z" fill="url(#chromeH)"/>${lugs(178,146,132,40,6)}
    <ellipse cx="244" cy="146" rx="66" ry="15" fill="#f6f2e8"/><ellipse cx="244" cy="146" rx="52" ry="10" fill="#fff" opacity=".45"/>`,244,124],
  ['rim','Rim','L',`<ellipse cx="244" cy="146" rx="66" ry="15" fill="none" stroke="url(#chromeH)" stroke-width="7"/>`,334,140],
  ['kick','Kick','A',`<ellipse cx="450" cy="230" rx="78" ry="10" fill="#000" opacity=".4"/><circle cx="450" cy="160" r="70" fill="url(#shell)"/><circle cx="450" cy="160" r="70" fill="none" stroke="url(#chromeH)" stroke-width="5"/>
    ${Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return`<circle cx="${450+66*Math.cos(a)}" cy="${160+66*Math.sin(a)}" r="4" fill="url(#chromeV)"/>`}).join('')}
    <circle cx="450" cy="160" r="58" fill="#f6f2e8"/><circle cx="450" cy="160" r="58" fill="url(#headShine)"/><circle cx="450" cy="160" r="40" fill="none" stroke="#7c5cff" stroke-width="2.5"/>
    <text x="450" y="167" text-anchor="middle" font-size="16" font-style="italic" font-weight="800" fill="#7c5cff" font-family="Georgia,serif">Melodia</text>`,450,240],
  ['clap','Clap','H',`<rect x="806" y="166" width="86" height="52" rx="16" fill="url(#clapG)" stroke="#ff4fd8" stroke-width="2"/><text x="849" y="199" text-anchor="middle" font-size="20" font-family="sans-serif">👏</text>`,849,156]
];
function kitArt(){
  return`<svg class="kit" viewBox="0 0 900 252" aria-label="Drum kit"><defs>
    <radialGradient id="cym" cx="45%" cy="35%" r="65%"><stop offset="0" stop-color="#fff1b8"/><stop offset=".45" stop-color="#e8b83a"/><stop offset="1" stop-color="#9a6e10"/></radialGradient>
    <linearGradient id="shell" x1="0" x2="1"><stop offset="0" stop-color="#3a0610"/><stop offset=".25" stop-color="#b3172e"/><stop offset=".45" stop-color="#ff5e72"/><stop offset=".6" stop-color="#c81f38"/><stop offset="1" stop-color="#3a0610"/></linearGradient>
    <linearGradient id="chromeH" x1="0" x2="1"><stop offset="0" stop-color="#6b7280"/><stop offset=".4" stop-color="#fdfdff"/><stop offset=".7" stop-color="#9aa1ad"/><stop offset="1" stop-color="#5c6270"/></linearGradient>
    <linearGradient id="chromeV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdfdff"/><stop offset="1" stop-color="#6b7280"/></linearGradient>
    <radialGradient id="headShine" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></radialGradient>
    <linearGradient id="clapG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a2a6a"/><stop offset="1" stop-color="#1a1236"/></linearGradient>
    <radialGradient id="rug" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#5a1e3a"/><stop offset=".8" stop-color="#3a1028"/><stop offset="1" stop-color="#3a1028" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="450" cy="232" rx="440" ry="22" fill="url(#rug)"/>
    ${KIT.map(([t,n,k,art,lx,ly])=>`<g class="kp" data-t="${t}" role="button" tabindex="0" aria-label="${n} (key ${k})">${art}<g class="klab"><rect x="${lx-32}" y="${ly-11}" width="64" height="20" rx="10"/><text x="${lx}" y="${ly+3}" text-anchor="middle">${n} · ${k}</text></g></g>`).join('')}</svg>`;
}
/* the flute: head joint with the lip plate, the keys along the body, the foot joint */
const fluteHead=`<svg class="fhead" viewBox="0 0 120 90" aria-hidden="true"><defs><linearGradient id="silv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".22" stop-color="#eef1f7"/><stop offset=".5" stop-color="#b9c0cd"/><stop offset=".8" stop-color="#7d8597"/><stop offset="1" stop-color="#a9b0be"/></linearGradient>
  <radialGradient id="lip" cx="45%" cy="35%" r="70%"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#c3c9d6"/><stop offset="1" stop-color="#7d8597"/></radialGradient></defs>
  <rect x="0" y="29" width="16" height="32" rx="6" fill="url(#silv)" stroke="#7d8597"/><rect x="12" y="27" width="108" height="36" fill="url(#silv)"/><path d="M40 27h4v36h-4z" fill="#8c93a3" opacity=".6"/>
  <ellipse cx="70" cy="37" rx="32" ry="15" fill="url(#lip)" stroke="#7d8597"/><ellipse cx="70" cy="37" rx="10" ry="5.5" fill="#1b1f2a"/><path d="M48 32q22-10 44 0" fill="none" stroke="#fff" stroke-width="2" opacity=".8"/>
  <path d="M104 27h3v36h-3z" fill="#8c93a3" opacity=".6"/></svg>`;
const fluteFoot=`<svg class="ffoot" viewBox="0 0 80 90" aria-hidden="true"><rect x="0" y="27" width="68" height="36" fill="url(#silv)"/><path d="M6 27h3v36h-3z" fill="#8c93a3" opacity=".6"/><rect x="64" y="25" width="16" height="40" rx="5" fill="url(#silv)" stroke="#7d8597"/>
  <circle cx="32" cy="45" r="11" fill="url(#lip)" stroke="#7d8597"/><circle cx="32" cy="45" r="5" fill="#3a3f4c"/><path d="M20 20q20-8 40 6" fill="none" stroke="#9aa1ad" stroke-width="3"/></svg>`;
