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
<h3>4. Harmony — notes together</h3><p>Two or more notes sounding at the same time. Three or more is a <b>chord</b>.</p><p>${pc('Major chord (happy)',V.C)} ${pc('Minor chord (sad)','C4 Eb4 G4')}</p>
<h3>5. Timbre — the tone colour</h3><p>Why a piano and a violin playing the same note sound different. Try the same A:</p>
<p>${ps('Piano','A4:3',120,'data-inst="piano"')} ${ps('Guitar','A3:3',120,'data-inst="guitar"')} ${ps('Violin','A4:3',120,'data-inst="violin"')} ${ps('Flute','A4:3',120,'data-inst="flute"')} ${ps('Organ','A4:3',120,'data-inst="organ"')}</p>
<h3>6. Dynamics — loud or soft</h3><p>Volume and how it changes. Shown with Italian words like <i>piano</i> (soft) and <i>forte</i> (loud).</p>
<h3>7. Texture — how layers combine</h3><ul><li><b>Monophonic</b> — one melody alone (someone singing solo).</li><li><b>Homophonic</b> — melody + chords (singer with guitar). Most pop music.</li><li><b>Polyphonic</b> — several independent melodies at once (a Bach fugue, a round like "Row, Row, Row Your Boat").</li></ul>
<div class="tip">💡 Next time you listen to a song, try to focus on one building block at a time: first just the drums (rhythm), then the bass, then the chords, then the vocal melody.</div>`,
quiz:[{q:'What makes a pitch higher?',o:['Louder volume','Faster vibration (higher frequency)','Longer notes'],a:1,ex:'Pitch = frequency. A4 vibrates 440 times per second.'},
 {q:'A piano and flute play the same note but sound different. This is…',o:['Dynamics','Timbre','Tempo'],a:1},
 {q:'A singer with guitar chords is an example of which texture?',o:['Monophonic','Homophonic','Polyphonic'],a:1}],
yt:[['Elements of music explained','elements of music explained for beginners'],['What is timbre?','what is timbre music explained']]},

{id:'keyboard',level:'basic',icon:'🎹',title:'The Musical Alphabet & the Keyboard',sum:'Seven letters, black-key groups, octaves and Middle C.',
body:`<p>Music uses only <b>seven letter names</b>: <b>A B C D E F G</b>. After G, it starts again at A.</p>
<h3>Finding notes on a keyboard</h3><ul><li>Black keys come in groups of <b>2</b> and <b>3</b>.</li><li><b>C</b> is the white key just left of every group of <b>two</b> black keys.</li><li><b>F</b> is the white key just left of every group of <b>three</b> black keys.</li><li>From C, the white keys go C D E F G A B, then C again.</li></ul>
<p>Use the piano below: ${ps('Play all white keys C → C','C4:.5 D4:.5 E4:.5 F4:.5 G4:.5 A4:.5 B4:.5 C5:1')}</p>
<h3>Octaves</h3><p>From one C to the next C is an <b>octave</b> — the notes sound "the same, but higher". An octave spans <b>12 keys</b> (white + black). The higher C vibrates exactly twice as fast.</p>
<p>${ps('C3 → C4 → C5 → C6','C3 C4 C5 C6')} ${pc('C octave together','C3 C4 C5')}</p>
<h3>Scientific pitch names</h3><p>We add a number to show which octave: <b>C4 = Middle C</b> (near the centre of a piano). The A above it, <b>A4</b>, is the tuning note at 440 Hz. A full piano has 88 keys from A0 to C8.</p>
<div class="tip">💡 Press <b>Note names</b> on/off under the piano to test yourself. Can you find every F without labels?</div>`,
quiz:[{q:'Which white key sits just left of a group of TWO black keys?',o:['F','C','A'],a:1},{q:'How many keys (white + black) are in one octave?',o:['7','8','12'],a:2},{q:'What is Middle C called in scientific pitch?',o:['C3','C4','C5'],a:1}],
yt:[['Learn the piano keyboard notes','piano keyboard note names beginners'],['Musical alphabet explained','musical alphabet explained']]},

{id:'staff',level:'basic',icon:'🎼',title:'Reading Music: Staff, Clefs & Ledger Lines',sum:'Treble and bass clef, the grand staff and memory tricks.',
body:`<p>Music is written on a <b>staff</b> of <b>5 lines and 4 spaces</b>. Higher on the staff = higher pitch.</p>
<h3>Treble clef 𝄞 (G clef)</h3><p>Used for higher sounds: right hand of piano, violin, flute, guitar, voice. Its curl wraps around the G line.</p>
${staffSVG([64,67,71,74,77],'treble',{noStem:true})}<p>Lines (bottom→top): <b>E G B D F</b> — "<i>Every Good Boy Does Fine</i>". ${ps('Play lines','E4 G4 B4 D5 F5')}</p>
${staffSVG([65,69,72,76],'treble',{noStem:true})}<p>Spaces: <b>F A C E</b> — spells "<i>FACE</i>". ${ps('Play spaces','F4 A4 C5 E5')}</p>
<h3>Bass clef 𝄢 (F clef)</h3><p>Used for lower sounds: left hand of piano, bass guitar, cello, tuba. The two dots surround the F line.</p>
${staffSVG([43,47,50,53,57],'bass',{noStem:true})}<p>Lines: <b>G B D F A</b> — "<i>Good Boys Do Fine Always</i>". ${ps('Play','G2 B2 D3 F3 A3')} Spaces: <b>A C E G</b> — "<i>All Cows Eat Grass</i>". ${ps('Play','A2 C3 E3 G3')}</p>
<h3>Ledger lines & the grand staff</h3><p>Short extra lines above or below the staff are <b>ledger lines</b>. Piano music uses the <b>grand staff</b> — treble and bass joined. <b>Middle C</b> sits on one ledger line between them.</p>${staffSVG([60],'treble',{noStem:true})}
<div class="tip">💡 Practise daily with the <a href="#/theory/drill">Note Reading Drill</a> — 5 minutes a day makes reading automatic within weeks. Learn "landmark notes" (Middle C, treble G, bass F) and read others by step from them.</div>`,
quiz:[{q:'Treble clef LINES from bottom to top spell…',o:['F A C E','E G B D F','G B D F A'],a:1},{q:'Bass clef SPACES are…',o:['A C E G','F A C E','E G B D'],a:0},{q:'Middle C on the grand staff sits…',o:['On the top line','On a ledger line between the staves','In the bottom space'],a:1}],
yt:[['How to read sheet music','how to read sheet music beginners'],['Treble clef notes tricks','treble clef notes memorize'],['Bass clef notes made easy','bass clef notes easy']]},

{id:'note-values',level:'basic',icon:'⏱️',title:'Note Values, Rests & Counting',sum:'Whole, half, quarter, eighth and sixteenth notes; dots and ties.',
body:`<p>A note's <b>shape</b> tells you how long to hold it. Values are counted in <b>beats</b> (in 4/4 time, a quarter note = 1 beat).</p>
<table><tr><th>Note</th><th>Name (US / UK)</th><th>Beats</th><th>Rest</th></tr>
<tr><td>𝅝</td><td>Whole / Semibreve</td><td>4</td><td>𝄻</td></tr><tr><td>𝅗𝅥</td><td>Half / Minim</td><td>2</td><td>𝄼</td></tr>
<tr><td>♩</td><td>Quarter / Crotchet</td><td>1</td><td>𝄽</td></tr><tr><td>♪</td><td>Eighth / Quaver</td><td>½</td><td>𝄾</td></tr><tr><td>𝅘𝅥𝅯</td><td>Sixteenth / Semiquaver</td><td>¼</td><td>𝄿</td></tr></table>
<p>${pr('Whole notes','4 4')} ${pr('Half notes','2 2 2 2')} ${pr('Quarters','1 1 1 1 1 1 1 1')} ${pr('Eighths','.5 .5 .5 .5 .5 .5 .5 .5')} ${pr('Sixteenths','.25 .25 .25 .25 .25 .25 .25 .25 .25 .25 .25 .25 .25 .25 .25 .25')}</p>
<h3>Counting out loud</h3><ul><li>Quarters: "<b>1 2 3 4</b>"</li><li>Eighths: "<b>1 & 2 & 3 & 4 &</b>"</li><li>Sixteenths: "<b>1 e & a 2 e & a</b>…"</li></ul>
<h3>Rests</h3><p>Rests are silences — just as important as notes. ${pr('Note, rest, note, rest','1 r1 1 r1 1 r1 1 r1')}</p>
<h3>Dots and ties</h3><p>A <b>dot</b> adds half the note's value: dotted half = 3 beats, dotted quarter = 1½. A <b>tie</b> joins two notes of the same pitch into one longer sound.</p><p>${pr('Dotted quarter + eighth','1.5 .5 1.5 .5 1.5 .5 2')}</p>
<div class="tip">💡 Always count out loud when learning rhythms, and tap your foot on the beat. Use the <a href="#/tools/metronome">metronome</a>.</div>`,
quiz:[{q:'How many beats is a half note in 4/4?',o:['1','2','4'],a:1},{q:'A dotted quarter note lasts…',o:['1 beat','1½ beats','2 beats'],a:1},{q:'How do you count sixteenth notes?',o:['1 & 2 &','1 e & a','1 2 3 4'],a:1}],
yt:[['Note values explained','note values and rests explained'],['How to count rhythms','how to count rhythm music']]},

{id:'time-sig',level:'basic',icon:'📏',title:'Beat, Tempo & Time Signatures',sum:'Bars, 4/4, 3/4, 6/8, BPM and Italian tempo words.',
body:`<p>Music is divided into <b>bars</b> (measures) by bar lines. The <b>time signature</b> at the start tells you how to count.</p>
<ul><li><b>Top number</b> = how many beats in each bar.</li><li><b>Bottom number</b> = which note gets one beat (4 = quarter, 8 = eighth, 2 = half).</li></ul>
<h3>Common time signatures</h3>
<table><tr><th>Time</th><th>Feel</th><th>Count</th><th>Hear it</th></tr>
<tr><td>4/4 (common time, 𝄴)</td><td>Most pop, rock, hip-hop</td><td>1 2 3 4</td><td>${pd('4/4 beat','k+h h s+h h k+h k+h s+h h')}</td></tr>
<tr><td>3/4</td><td>Waltz, ballads</td><td>1 2 3</td><td>${pd('Waltz','k+h h s+h h s+h h',140)}</td></tr>
<tr><td>2/4</td><td>Marches, polka</td><td>1 2</td><td>${pd('March','k+h h s+h h k+h h s+h h',120)}</td></tr>
<tr><td>6/8</td><td>Lilting, "rocking" — 2 big beats each split in 3</td><td>1 2 3 4 5 6</td><td>${pd('6/8','k+h h h s+h h h k+h h h s+h h h',200)}</td></tr></table>
<p>Beat 1 is the strongest (the <b>downbeat</b>). In 4/4, beat 3 is medium-strong and 2 & 4 are weak — but rock and pop put the snare on 2 and 4 (the <b>backbeat</b>).</p>
<h3>Tempo</h3><p>Tempo is speed, measured in <b>BPM</b> (beats per minute). Classical music uses Italian words:</p>
<table><tr><th>Term</th><th>Meaning</th><th>≈ BPM</th></tr><tr><td>Largo</td><td>Very slow, broad</td><td>40–60</td></tr><tr><td>Adagio</td><td>Slow</td><td>66–76</td></tr><tr><td>Andante</td><td>Walking pace</td><td>76–108</td></tr><tr><td>Moderato</td><td>Moderate</td><td>108–120</td></tr><tr><td>Allegro</td><td>Fast, lively</td><td>120–156</td></tr><tr><td>Presto</td><td>Very fast</td><td>168–200</td></tr></table>
<p>Changes: <i>accelerando</i> (speed up), <i>ritardando / rit.</i> (slow down), <i>a tempo</i> (back to the original speed), <i>rubato</i> (flexible).</p>`,
quiz:[{q:'In 3/4, how many beats are in a bar?',o:['3','4','6'],a:0},{q:'"Allegro" means…',o:['Slow','Fast and lively','Getting louder'],a:1},{q:'In 4/4 rock, the snare usually plays on beats…',o:['1 and 3','2 and 4','Only 1'],a:1}],
yt:[['Time signatures explained','time signatures explained simply'],['What is tempo and BPM','tempo bpm explained music']]},

{id:'accidentals',level:'basic',icon:'♯',title:'Sharps, Flats, Tones & Semitones',sum:'Accidentals, enharmonic notes, half steps and whole steps.',
body:`<h3>Semitones and tones</h3><p>A <b>semitone</b> (half step) is the smallest distance on a keyboard — from one key to the very next, black or white. A <b>tone</b> (whole step) = 2 semitones.</p>
<p>${ps('Semitone C → C#','C4:2 C#4:2')} ${ps('Tone C → D','C4:2 D4:2')}</p>
<div class="warnbox">⚠️ <b>E–F</b> and <b>B–C</b> are semitones even though both are white keys — there's no black key between them.</div>
<h3>Accidentals</h3><ul><li><b>♯ Sharp</b> raises a note by a semitone (F → F♯).</li><li><b>♭ Flat</b> lowers a note by a semitone (B → B♭).</li><li><b>♮ Natural</b> cancels a sharp or flat.</li><li><b>𝄪 Double sharp</b> / <b>𝄫 double flat</b> move it by two semitones.</li></ul>
<p>An accidental lasts until the end of the bar, then resets.</p>
<h3>Enharmonic notes</h3><p>Same key, different names: <b>C♯ = D♭</b>, <b>F♯ = G♭</b>, even <b>E♯ = F</b>. Which name you use depends on the key you're in.</p><p>${ps('C# / Db','C#4:2')}</p>
<div class="tip">💡 The chromatic scale plays every semitone in order: ${ps('Chromatic scale','C4:.5 C#4:.5 D4:.5 D#4:.5 E4:.5 F4:.5 F#4:.5 G4:.5 G#4:.5 A4:.5 A#4:.5 B4:.5 C5:1')}</div>`,
quiz:[{q:'How many semitones make one tone?',o:['1','2','3'],a:1},{q:'Which pair of white keys is only a semitone apart?',o:['C–D','E–F','G–A'],a:1},{q:'C♯ and D♭ are…',o:['Enharmonic (same pitch)','An octave apart','A tone apart'],a:0}],
yt:[['Sharps and flats explained','sharps flats naturals explained'],['Whole steps and half steps','whole steps half steps music theory']]},

{id:'major-scale',level:'basic',icon:'🪜',title:'The Major Scale',sum:'The W-W-H-W-W-W-H formula, scale degrees and solfège.',
body:`<p>A <b>scale</b> is a set of notes in order. The <b>major scale</b> is the foundation of Western music — the "Do Re Mi" sound.</p>
<h3>The formula</h3><p style="font-size:1.2rem"><b>W – W – H – W – W – W – H</b></p><p>(W = whole step/tone, H = half step/semitone). Start on any note, follow the pattern and you get that major scale.</p>
<p>${ps('C major (all white keys)','C4:.5 D4:.5 E4:.5 F4:.5 G4:.5 A4:.5 B4:.5 C5:1')} ${ps('G major (F♯)','G4:.5 A4:.5 B4:.5 C5:.5 D5:.5 E5:.5 F#5:.5 G5:1')} ${ps('D major (F♯ C♯)','D4:.5 E4:.5 F#4:.5 G4:.5 A4:.5 B4:.5 C#5:.5 D5:1')} ${ps('F major (B♭)','F4:.5 G4:.5 A4:.5 Bb4:.5 C5:.5 D5:.5 E5:.5 F5:1')}</p>
<h3>Scale degrees</h3><table><tr><th>#</th><th>Name</th><th>Solfège</th><th>In C</th></tr>
<tr><td>1</td><td>Tonic (home)</td><td>Do</td><td>C</td></tr><tr><td>2</td><td>Supertonic</td><td>Re</td><td>D</td></tr><tr><td>3</td><td>Mediant</td><td>Mi</td><td>E</td></tr><tr><td>4</td><td>Subdominant</td><td>Fa</td><td>F</td></tr><tr><td>5</td><td>Dominant</td><td>Sol</td><td>G</td></tr><tr><td>6</td><td>Submediant</td><td>La</td><td>A</td></tr><tr><td>7</td><td>Leading tone</td><td>Ti</td><td>B</td></tr></table>
<p>The <b>leading tone</b> (7) is a semitone below the tonic and strongly "wants" to go up to it: ${ps('Ti → Do','B4:2 C5:2')}</p>
<div class="tip">💡 Explore every major scale on piano <i>and</i> guitar in the <a href="#/tools/scales">Scale Explorer</a>.</div>`,
quiz:[{q:'The major scale pattern is…',o:['W W H W W W H','W H W W H W W','H W W W H W W'],a:0},{q:'Which degree is the "dominant"?',o:['4th','5th','7th'],a:1},{q:'Which note is sharp in G major?',o:['C♯','F♯','B♭'],a:1}],
yt:[['Major scale explained','major scale formula explained'],['Solfège do re mi','solfege do re mi singing beginners']]},

{id:'dynamics',level:'basic',icon:'📢',title:'Dynamics, Articulation & Road-Map Symbols',sum:'pp to ff, crescendo, staccato, legato, repeats and codas.',
body:`<h3>Dynamics (volume)</h3><table><tr><th>Symbol</th><th>Italian</th><th>Meaning</th></tr>
<tr><td><b><i>pp</i></b></td><td>pianissimo</td><td>very soft</td></tr><tr><td><b><i>p</i></b></td><td>piano</td><td>soft</td></tr><tr><td><b><i>mp</i></b></td><td>mezzo-piano</td><td>moderately soft</td></tr><tr><td><b><i>mf</i></b></td><td>mezzo-forte</td><td>moderately loud</td></tr><tr><td><b><i>f</i></b></td><td>forte</td><td>loud</td></tr><tr><td><b><i>ff</i></b></td><td>fortissimo</td><td>very loud</td></tr></table>
<p><b>Crescendo</b> (cresc. or &lt;) = gradually louder. <b>Diminuendo / decrescendo</b> (&gt;) = gradually softer. <b>sfz</b> = sudden strong accent.</p>
<h3>Articulation (how a note starts and ends)</h3><ul><li><b>Staccato</b> (dot above note) — short and detached. ${ps('Staccato','C4:.25 r:.25 E4:.25 r:.25 G4:.25 r:.25 C5:.25 r:.25')}</li><li><b>Legato</b> (slur/curved line) — smooth and connected. ${ps('Legato','C4 E4 G4 C5')}</li><li><b>Accent</b> (&gt;) — emphasise the note.</li><li><b>Tenuto</b> (line) — hold for full value.</li><li><b>Fermata</b> (𝄐) — hold as long as you like.</li></ul>
<h3>Road-map symbols</h3><ul><li><b>Repeat signs</b> 𝄆 … 𝄇 — play the section again.</li><li><b>1st / 2nd endings</b> — different last bars on each repeat.</li><li><b>D.C.</b> (Da Capo) — go back to the beginning. <b>D.S.</b> (Dal Segno) — go back to the 𝄋 sign.</li><li><b>al Fine</b> — stop at "Fine". <b>al Coda</b> — jump to the coda 𝄌.</li></ul>`,
quiz:[{q:'"mf" means…',o:['Very loud','Moderately loud','Moderately soft'],a:1},{q:'A dot above a note means…',o:['Staccato — short','Hold it longer','Play louder'],a:0},{q:'"D.C. al Fine" tells you to…',o:['Go back to the start and stop at Fine','Skip to the coda','Repeat the last bar'],a:0}],
yt:[['Dynamics in music','dynamics in music explained'],['Music symbols road map D.C. D.S. coda','music road map symbols da capo dal segno coda']]},

{id:'chords-intro',level:'basic',icon:'🎶',title:'Your First Chords: Triads',sum:'Stacking thirds, major vs minor, chords from the C major scale.',
body:`<p>A <b>chord</b> is 3 or more notes played together. The most common is the <b>triad</b>: a <b>root</b>, a <b>3rd</b> and a <b>5th</b> — built by stacking every other note of a scale.</p>
<p>C – (D) – <b>E</b> – (F) – <b>G</b> → C E G = ${pc('C major',V.C)}</p>
<h3>Major vs minor</h3><ul><li><b>Major</b> = root + 4 semitones + 3 semitones. Bright, happy. ${pc('C major','C4 E4 G4')}</li><li><b>Minor</b> = root + 3 semitones + 4 semitones. Darker, sadder. ${pc('C minor','C4 Eb4 G4')}</li></ul>
<p>The only difference is the middle note (the 3rd)! Listen: ${pp('Major → Minor → Major','C4 E4 G4|C4 Eb4 G4|C4 E4 G4',70)}</p>
<h3>Chords in C major</h3><p>Build a triad on every note of the C major scale (white keys only):</p>
<p>${pc('C','C4 E4 G4')} ${pc('Dm','D4 F4 A4')} ${pc('Em','E4 G4 B4')} ${pc('F','F4 A4 C5')} ${pc('G','G4 B4 D5')} ${pc('Am','A4 C5 E5')} ${pc('B°','B4 D5 F5')}</p>
<p>Pattern: <b>Major, minor, minor, Major, Major, minor, diminished</b> — the same in every major key.</p>
<h3>Broken chords (arpeggios)</h3><p>Play the notes one after another: ${ps('C arpeggio','C4:.5 E4:.5 G4:.5 C5:.5 G4:.5 E4:.5 C4:1')}</p>
<div class="tip">💡 You now know enough to play thousands of songs! Try <a href="#/songs/playalong">Chord Play-Along</a> and the <a href="#/tools/chords">Chord Finder</a>.</div>`,
quiz:[{q:'A triad is built from…',o:['Root, 2nd, 4th','Root, 3rd, 5th','Root, 4th, 6th'],a:1},{q:'Major vs minor triads differ in the…',o:['Root','3rd','5th'],a:1},{q:'Which chord in C major is diminished?',o:['B°','D','Am'],a:0}],
yt:[['How chords work','how chords work music theory beginners'],['Major vs minor chords','major vs minor chords explained']]},

{id:'practice',level:'basic',icon:'🧠',title:'How to Practise Effectively',sum:'Slow practice, chunking, metronome, recording and daily habits.',
body:`<p>Talent matters less than <b>how</b> you practise. These habits are used by professional musicians everywhere.</p>
<h3>The golden rules</h3><ol><li><b>Little and often</b> — 20 minutes daily beats 2 hours once a week. Your brain consolidates skills during sleep.</li><li><b>Slow is fast</b> — practise slowly enough to play it <i>perfectly</i>. Mistakes repeated become habits.</li><li><b>Chunk it</b> — work on 2–4 bars at a time, not the whole piece. Fix the hardest bit first.</li><li><b>Use a metronome</b> — start at a comfortable tempo; raise by 4–5 BPM only after 3 clean repetitions.</li><li><b>Record yourself</b> — you hear far more when listening back.</li><li><b>Set a goal</b> for each session: "bars 5–8 at 80 BPM with no mistakes".</li><li><b>Rest & stretch</b> — stop if anything hurts. Pain is not progress.</li></ol>
<h3>A balanced 30-minute session</h3><table><tr><th>Time</th><th>Activity</th></tr><tr><td>5 min</td><td>Warm-up: scales, long tones, finger exercises</td></tr><tr><td>5 min</td><td>Technique: one specific skill</td></tr><tr><td>12 min</td><td>Repertoire: the piece/song you're learning</td></tr><tr><td>5 min</td><td>Ear training or theory</td></tr><tr><td>3 min</td><td>Fun: play something you already love or improvise</td></tr></table>
<div class="tip">💡 Track your sessions in <a href="#/progress">My Progress</a> — your streak 🔥 grows each day you practise.</div>`,
quiz:[{q:'Which is better for learning?',o:['2 hours once a week','20 minutes every day'],a:1},{q:'When should you increase metronome speed?',o:['After every attempt','After several clean repetitions','Never'],a:1},{q:'"Chunking" means…',o:['Practising small sections','Playing everything loudly','Skipping hard parts'],a:0}],
yt:[['How to practise music effectively','how to practice music effectively deliberate practice'],['Slow practice technique','slow practice musicians']]},

/* ======================= INTERMEDIATE ======================= */
{id:'minor-scales',level:'inter',icon:'🌙',title:'Minor Scales: Natural, Harmonic & Melodic',sum:'Three kinds of minor, relative and parallel keys.',
body:`<h3>Natural minor</h3><p>Formula: <b>W – H – W – W – H – W – W</b>. A natural minor uses the same notes as C major, starting on A.</p><p>${ps('A natural minor','A3:.5 B3:.5 C4:.5 D4:.5 E4:.5 F4:.5 G4:.5 A4:1')}</p>
<h3>Harmonic minor</h3><p>Raise the <b>7th</b> by a semitone (G → G♯). This creates a strong leading tone and an exotic gap (augmented 2nd) between 6 and 7.</p><p>${ps('A harmonic minor','A3:.5 B3:.5 C4:.5 D4:.5 E4:.5 F4:.5 G#4:.5 A4:1')}</p>
<h3>Melodic minor</h3><p>Raise the <b>6th and 7th</b> going up; in classical music, use natural minor coming down. (In jazz it's the same both ways.)</p><p>${ps('A melodic minor (up & down)','A3:.5 B3:.5 C4:.5 D4:.5 E4:.5 F#4:.5 G#4:.5 A4:.5 G4:.5 F4:.5 E4:.5 D4:.5 C4:.5 B3:.5 A3:1')}</p>
<h3>Relative vs parallel</h3><ul><li><b>Relative</b> keys share a key signature: C major ↔ A minor. The relative minor starts on the <b>6th degree</b> of the major (or 3 semitones below the tonic).</li><li><b>Parallel</b> keys share a tonic: C major ↔ C minor (3 flats).</li></ul>
<p>${ps('C major','C4:.5 D4:.5 E4:.5 F4:.5 G4:.5 A4:.5 B4:.5 C5:1')} vs ${ps('C natural minor','C4:.5 D4:.5 Eb4:.5 F4:.5 G4:.5 Ab4:.5 Bb4:.5 C5:1')}</p>`,
quiz:[{q:'Harmonic minor raises which degree?',o:['3rd','6th','7th'],a:2},{q:'The relative minor of C major is…',o:['C minor','A minor','E minor'],a:1},{q:'Parallel keys share the same…',o:['Key signature','Tonic note','Number of notes'],a:1}],
yt:[['3 types of minor scales','natural harmonic melodic minor scales explained'],['Relative minor explained','relative minor and parallel minor']]},

{id:'circle',level:'inter',icon:'⭕',title:'Key Signatures & the Circle of Fifths',sum:'Order of sharps and flats, and the map of all keys.',
body:`<p>A <b>key signature</b> lists the sharps or flats used throughout a piece, so you don't need to write them every time.</p>
<h3>The Circle of Fifths</h3><p>Arrange the 12 keys so each is a <b>perfect 5th</b> (7 semitones) apart. Going clockwise adds one sharp; anticlockwise adds one flat.</p>
<table><tr><th>Key</th><th>#</th><th>Sharps</th><th>Key</th><th>♭</th><th>Flats</th></tr>
<tr><td>C / Am</td><td>0</td><td>—</td><td>F / Dm</td><td>1</td><td>B♭</td></tr><tr><td>G / Em</td><td>1</td><td>F♯</td><td>B♭ / Gm</td><td>2</td><td>B♭ E♭</td></tr>
<tr><td>D / Bm</td><td>2</td><td>F♯ C♯</td><td>E♭ / Cm</td><td>3</td><td>+ A♭</td></tr><tr><td>A / F♯m</td><td>3</td><td>+ G♯</td><td>A♭ / Fm</td><td>4</td><td>+ D♭</td></tr>
<tr><td>E / C♯m</td><td>4</td><td>+ D♯</td><td>D♭ / B♭m</td><td>5</td><td>+ G♭</td></tr><tr><td>B / G♯m</td><td>5</td><td>+ A♯</td><td>G♭ / E♭m</td><td>6</td><td>+ C♭</td></tr><tr><td>F♯ / D♯m</td><td>6</td><td>+ E♯</td><td>C♭ / A♭m</td><td>7</td><td>+ F♭</td></tr></table>
<h3>Memory tricks</h3><ul><li>Order of sharps: <b>F C G D A E B</b> — "<i>Father Charles Goes Down And Ends Battle</i>".</li><li>Order of flats: <b>B E A D G C F</b> — the reverse ("<i>Battle Ends And Down Goes Charles' Father</i>").</li><li>Sharp keys: the key is <b>one semitone above the last sharp</b> (last sharp C♯ → D major).</li><li>Flat keys: the key is the <b>second-to-last flat</b> (B♭ E♭ A♭ → E♭ major). F major (1 flat) you just memorise.</li></ul>
<h3>Why it matters</h3><p>Neighbouring keys on the circle share the most notes, so they sound related. The chords I, IV and V of any key sit side-by-side on the circle. Many progressions move around it: ${pp('Circle progression (vi–ii–V–I)','C4 E4 A4|D4 F4 A4|B3 D4 G4|C4 E4 G4',90)}</p>
<div class="tip">💡 Play with the interactive <a href="#/tools/circle">Circle of Fifths</a> tool.</div>`,
quiz:[{q:'Going clockwise on the circle adds one…',o:['Flat','Sharp','Octave'],a:1},{q:'A key with 3 sharps (F♯ C♯ G♯) is…',o:['A major','E major','D major'],a:0},{q:'The order of flats begins…',o:['F C G','B E A','C G D'],a:1}],
yt:[['Circle of fifths explained','circle of fifths explained'],['How to memorize key signatures','memorize key signatures trick']]},

{id:'intervals',level:'inter',icon:'↕️',title:'Intervals: Names, Qualities & Inversions',sum:'Perfect, major, minor, augmented and diminished distances.',
body:`<p>An <b>interval</b> is the distance between two notes. It has a <b>number</b> (count the letter names, including both ends) and a <b>quality</b>.</p>
<table><tr><th>Semitones</th><th>Interval</th><th>From C</th><th>Hear</th></tr>
<tr><td>0</td><td>Perfect unison</td><td>C–C</td><td>${ps('Play','C4:1 C4:1')}</td></tr><tr><td>1</td><td>Minor 2nd</td><td>C–D♭</td><td>${ps('Play','C4 Db4')}</td></tr><tr><td>2</td><td>Major 2nd</td><td>C–D</td><td>${ps('Play','C4 D4')}</td></tr>
<tr><td>3</td><td>Minor 3rd</td><td>C–E♭</td><td>${ps('Play','C4 Eb4')}</td></tr><tr><td>4</td><td>Major 3rd</td><td>C–E</td><td>${ps('Play','C4 E4')}</td></tr><tr><td>5</td><td>Perfect 4th</td><td>C–F</td><td>${ps('Play','C4 F4')}</td></tr>
<tr><td>6</td><td>Tritone (aug 4th / dim 5th)</td><td>C–F♯</td><td>${ps('Play','C4 F#4')}</td></tr><tr><td>7</td><td>Perfect 5th</td><td>C–G</td><td>${ps('Play','C4 G4')}</td></tr><tr><td>8</td><td>Minor 6th</td><td>C–A♭</td><td>${ps('Play','C4 Ab4')}</td></tr>
<tr><td>9</td><td>Major 6th</td><td>C–A</td><td>${ps('Play','C4 A4')}</td></tr><tr><td>10</td><td>Minor 7th</td><td>C–B♭</td><td>${ps('Play','C4 Bb4')}</td></tr><tr><td>11</td><td>Major 7th</td><td>C–B</td><td>${ps('Play','C4 B4')}</td></tr><tr><td>12</td><td>Perfect octave</td><td>C–C</td><td>${ps('Play','C4 C5')}</td></tr></table>
<h3>Quality rules</h3><ul><li>Unisons, 4ths, 5ths, octaves are <b>perfect</b>.</li><li>2nds, 3rds, 6ths, 7ths are <b>major</b> or <b>minor</b> (minor = 1 semitone smaller).</li><li>One semitone bigger than perfect/major = <b>augmented</b>; smaller than perfect/minor = <b>diminished</b>.</li></ul>
<h3>Inversions</h3><p>Flip an interval (put the bottom note up an octave): the numbers add up to <b>9</b>, major ↔ minor, augmented ↔ diminished, perfect stays perfect. E.g. a major 3rd (C–E) inverts to a minor 6th (E–C).</p>
<h3>Consonance & dissonance</h3><p><b>Consonant</b> (stable): unison, octave, 5th, 3rds, 6ths. <b>Dissonant</b> (tense): 2nds, 7ths, tritone. Dissonance isn't bad — it creates tension that wants to resolve.</p>
<div class="tip">💡 Train your ear with <a href="#/ear/intervals">Interval Ear Training</a>.</div>`,
quiz:[{q:'C up to G is a…',o:['Perfect 4th','Perfect 5th','Major 6th'],a:1},{q:'A major 3rd inverts to a…',o:['Minor 6th','Major 6th','Perfect 5th'],a:0},{q:'How many semitones in a tritone?',o:['5','6','7'],a:1}],
yt:[['Intervals explained','music intervals explained major minor perfect'],['Interval ear training songs','interval reference songs ear training']]},

{id:'triads',level:'inter',icon:'🔺',title:'Triad Qualities, Inversions & Voicings',sum:'Major, minor, diminished, augmented, slash chords.',
body:`<h3>The four triads</h3><table><tr><th>Quality</th><th>Formula</th><th>Semitones</th><th>On C</th><th>Hear</th></tr>
<tr><td>Major</td><td>1 3 5</td><td>4 + 3</td><td>C E G</td><td>${pc('Play','C4 E4 G4')}</td></tr><tr><td>Minor</td><td>1 ♭3 5</td><td>3 + 4</td><td>C E♭ G</td><td>${pc('Play','C4 Eb4 G4')}</td></tr>
<tr><td>Diminished</td><td>1 ♭3 ♭5</td><td>3 + 3</td><td>C E♭ G♭</td><td>${pc('Play','C4 Eb4 Gb4')}</td></tr><tr><td>Augmented</td><td>1 3 ♯5</td><td>4 + 4</td><td>C E G♯</td><td>${pc('Play','C4 E4 G#4')}</td></tr></table>
<h3>Inversions</h3><p>Same notes, different bass note:</p><ul><li><b>Root position</b> — root in the bass: ${pc('C E G','C4 E4 G4')}</li><li><b>1st inversion</b> — 3rd in the bass (C/E, figured "6"): ${pc('E G C','E4 G4 C5')}</li><li><b>2nd inversion</b> — 5th in the bass (C/G, figured "6/4"): ${pc('G C E','G3 C4 E4')}</li></ul>
<p><b>Slash chords</b> like <code>C/E</code> mean "C chord with E in the bass".</p>
<h3>Why inversions?</h3><p>They let chords connect smoothly with little hand movement — called good <b>voice leading</b>. Compare:</p><p>${pp('Jumping (root positions)','C4 E4 G4|F4 A4 C5|G4 B4 D5|C4 E4 G4',80)} ${pp('Smooth (inversions)','C4 E4 G4|C4 F4 A4|B3 D4 G4|C4 E4 G4',80)}</p>
<h3>Close vs open voicing</h3><p><b>Close</b>: notes within an octave. <b>Open</b>: spread over more than an octave — fuller, more orchestral. ${pc('Close C','C4 E4 G4')} ${pc('Open C','C3 G3 E4 C5')}</p>`,
quiz:[{q:'A diminished triad is built from…',o:['Two major 3rds','Two minor 3rds','Major then minor 3rd'],a:1},{q:'C/E is which inversion?',o:['Root position','1st inversion','2nd inversion'],a:1},{q:'Why use inversions?',o:['Smoother voice leading','To make chords louder','They change the chord quality'],a:0}],
yt:[['Chord inversions explained','chord inversions explained piano'],['Augmented and diminished chords','augmented diminished chords explained']]},

{id:'diatonic',level:'inter',icon:'🔢',title:'Diatonic Chords & Roman Numerals',sum:'I ii iii IV V vi vii°, chord functions, minor keys.',
body:`<p>Chords built only from the notes of a key are <b>diatonic</b>. We label them with Roman numerals so we can talk about any key at once: <b>UPPERCASE = major</b>, lowercase = minor, ° = diminished.</p>
<h3>Major keys</h3><table><tr><th></th><th>I</th><th>ii</th><th>iii</th><th>IV</th><th>V</th><th>vi</th><th>vii°</th></tr>
<tr><td>C</td><td>C</td><td>Dm</td><td>Em</td><td>F</td><td>G</td><td>Am</td><td>B°</td></tr><tr><td>G</td><td>G</td><td>Am</td><td>Bm</td><td>C</td><td>D</td><td>Em</td><td>F♯°</td></tr>
<tr><td>D</td><td>D</td><td>Em</td><td>F♯m</td><td>G</td><td>A</td><td>Bm</td><td>C♯°</td></tr><tr><td>F</td><td>F</td><td>Gm</td><td>Am</td><td>B♭</td><td>C</td><td>Dm</td><td>E°</td></tr></table>
<h3>Minor keys</h3><p>Natural minor: <b>i ii° III iv v VI VII</b> (A minor: Am B° C Dm Em F G). In practice, minor keys borrow the raised 7th from harmonic minor, making <b>V major</b> (E instead of Em) for a stronger pull home: ${pp('Am – Dm – E – Am','C4 E4 A4|D4 F4 A4|B3 E4 G#4|C4 E4 A4',80)}</p>
<h3>Chord functions</h3><ul><li><b>Tonic</b> (home, rest): I, vi, (iii)</li><li><b>Pre-dominant / Subdominant</b> (moving away): IV, ii</li><li><b>Dominant</b> (tension, wants home): V, vii°</li></ul><p>Most music follows <b>Tonic → Pre-dominant → Dominant → Tonic</b>: ${pp('I – IV – V – I','C4 E4 G4|C4 F4 A4|B3 D4 G4|C4 E4 G4',80)} ${pp('I – ii – V – I','C4 E4 G4|D4 F4 A4|B3 D4 G4|C4 E4 G4',80)}</p>
<div class="tip">💡 Session musicians in Nashville use numbers (1 4 5) instead of Roman numerals — the <b>Nashville Number System</b>. Same idea, easy to transpose on the fly.</div>`,
quiz:[{q:'In G major, the V chord is…',o:['C','D','Em'],a:1},{q:'Which chord has DOMINANT function?',o:['IV','vi','V'],a:2},{q:'In a minor key the V chord is often made major by…',o:['Raising the 7th degree','Lowering the 3rd','Adding a 9th'],a:0}],
yt:[['Roman numeral analysis','roman numeral analysis chords explained'],['Chord functions tonic subdominant dominant','tonic subdominant dominant function explained']]},

{id:'progressions',level:'inter',icon:'🔁',title:'Common Chord Progressions',sum:'The progressions behind thousands of songs.',
body:`<p>Learn these progressions and you'll recognise them everywhere. All shown in C major — use Roman numerals to move them to any key.</p>
<table><tr><th>Name</th><th>Numerals</th><th>In C</th><th>Hear</th></tr>
<tr><td>Classic cadence</td><td>I – IV – V – I</td><td>C F G C</td><td>${pp('Play','C4 E4 G4|C4 F4 A4|B3 D4 G4|C4 E4 G4')}</td></tr>
<tr><td>Pop "Axis"</td><td>I – V – vi – IV</td><td>C G Am F</td><td>${pp('Play','C4 E4 G4|B3 D4 G4|C4 E4 A4|C4 F4 A4')}</td></tr>
<tr><td>Sensitive / emotional</td><td>vi – IV – I – V</td><td>Am F C G</td><td>${pp('Play','C4 E4 A4|C4 F4 A4|C4 E4 G4|B3 D4 G4')}</td></tr>
<tr><td>50s doo-wop</td><td>I – vi – IV – V</td><td>C Am F G</td><td>${pp('Play','C4 E4 G4|C4 E4 A4|C4 F4 A4|B3 D4 G4')}</td></tr>
<tr><td>Jazz ii–V–I</td><td>ii7 – V7 – Imaj7</td><td>Dm7 G7 Cmaj7</td><td>${pp('Play','D4 F4 A4 C5|B3 D4 F4 G4|C4 E4 G4 B4')}</td></tr>
<tr><td>Pachelbel's Canon</td><td>I V vi iii IV I IV V</td><td>C G Am Em F C F G</td><td>${pp('Play','C4 E4 G4|B3 D4 G4|C4 E4 A4|B3 E4 G4|C4 F4 A4|C4 E4 G4|C4 F4 A4|B3 D4 G4',110)}</td></tr>
<tr><td>Andalusian cadence</td><td>i – ♭VII – ♭VI – V</td><td>Am G F E</td><td>${pp('Play','C4 E4 A4|B3 D4 G4|A3 C4 F4|G#3 B3 E4')}</td></tr>
<tr><td>Rock Mixolydian</td><td>I – ♭VII – IV – I</td><td>C B♭ F C</td><td>${pp('Play','C4 E4 G4|Bb3 D4 F4|C4 F4 A4|C4 E4 G4')}</td></tr></table>
<h3>12-bar blues</h3><p>The foundation of blues, rock 'n' roll and jazz: <b>I I I I | IV IV I I | V IV I V</b> (often all dominant 7ths). ${pp('12-bar in C','C4 E4 G4 Bb4|C4 E4 G4 Bb4|C4 E4 G4 Bb4|C4 E4 G4 Bb4|C4 F4 A4 Eb4|C4 F4 A4 Eb4|C4 E4 G4 Bb4|C4 E4 G4 Bb4|B3 D4 F4 G4|C4 F4 A4 Eb4|C4 E4 G4 Bb4|B3 D4 F4 G4',150)}</p>
<div class="tip">💡 Play these along with a beat in <a href="#/songs/playalong">Chord Play-Along</a>, and train recognising them in <a href="#/ear/progressions">Progression Ear Training</a>.</div>`,
quiz:[{q:'The "Axis" pop progression is…',o:['I–IV–V–I','I–V–vi–IV','ii–V–I'],a:1},{q:'In the key of G, I–V–vi–IV is…',o:['G D Em C','G C D G','C G Am F'],a:0},{q:'The 12-bar blues starts with how many bars of I?',o:['2','4','8'],a:1}],
yt:[['The 4 chord song progression','four chord progression songs I V vi IV'],['12 bar blues explained','12 bar blues explained beginners'],['Most common chord progressions','most common chord progressions music theory']]},

{id:'sevenths',level:'inter',icon:'7️⃣',title:'Seventh Chords',sum:'maj7, dominant 7, m7, half-diminished and diminished 7.',
body:`<p>Add one more 3rd on top of a triad and you get a <b>seventh chord</b> — richer and more colourful, essential for jazz, R&B, soul and neo-soul.</p>
<table><tr><th>Type</th><th>Symbol</th><th>Formula</th><th>On C</th><th>Sound</th><th>Hear</th></tr>
<tr><td>Major 7</td><td>Cmaj7</td><td>1 3 5 7</td><td>C E G B</td><td>Dreamy, warm</td><td>${pc('Play','C4 E4 G4 B4')}</td></tr>
<tr><td>Dominant 7</td><td>C7</td><td>1 3 5 ♭7</td><td>C E G B♭</td><td>Bluesy, restless</td><td>${pc('Play','C4 E4 G4 Bb4')}</td></tr>
<tr><td>Minor 7</td><td>Cm7</td><td>1 ♭3 5 ♭7</td><td>C E♭ G B♭</td><td>Mellow, soulful</td><td>${pc('Play','C4 Eb4 G4 Bb4')}</td></tr>
<tr><td>Half-diminished</td><td>Cm7♭5 / Cø7</td><td>1 ♭3 ♭5 ♭7</td><td>C E♭ G♭ B♭</td><td>Dark, unresolved</td><td>${pc('Play','C4 Eb4 Gb4 Bb4')}</td></tr>
<tr><td>Diminished 7</td><td>C°7</td><td>1 ♭3 ♭5 𝄫7</td><td>C E♭ G♭ A</td><td>Dramatic, spooky</td><td>${pc('Play','C4 Eb4 Gb4 A4')}</td></tr></table>
<h3>Diatonic sevenths in a major key</h3><p><b>Imaj7 – ii7 – iii7 – IVmaj7 – V7 – vi7 – viiø7</b>. In C: Cmaj7 Dm7 Em7 Fmaj7 G7 Am7 Bø7.</p>
<h3>Why the dominant 7th pulls so hard</h3><p>G7 contains a <b>tritone</b> between B and F. B wants to rise to C, F wants to fall to E — together they resolve onto the C chord: ${pp('G7 → C','B3 D4 F4 G4|C4 E4 G4 C5',60)}</p>`,
quiz:[{q:'Which chord has a ♭7 and a major 3rd?',o:['Cmaj7','C7','Cm7'],a:1},{q:'Diatonic V7 in C is…',o:['G7','Gmaj7','Gm7'],a:0},{q:'The tension in a dominant 7th comes from a…',o:['Perfect 5th','Tritone','Octave'],a:1}],
yt:[['Seventh chords explained','seventh chords explained maj7 dominant minor 7'],['Half diminished chord explained','half diminished chord explained']]},

{id:'rhythm2',level:'inter',icon:'🥁',title:'Compound Time, Syncopation, Triplets & Swing',sum:'Rhythm beyond the basics.',
body:`<h3>Simple vs compound time</h3><p>In <b>simple</b> time (2/4, 3/4, 4/4) each beat splits into <b>two</b>. In <b>compound</b> time (6/8, 9/8, 12/8) each beat splits into <b>three</b> — a dotted quarter is the beat.</p><p>Count 6/8 as "<b>1</b>-la-li <b>2</b>-la-li": ${pr('6/8 feel','1 .5 .5 1 .5 .5 1 .5 .5 1 .5 .5',240)}</p>
<h3>Triplets</h3><p>Three notes in the time of two: ${pr('Quarter-note pulse','1 1 1 1')} → ${pr('Eighth-note triplets','.333 .333 .334 .333 .333 .334 .333 .333 .334 .333 .333 .334')}</p>
<h3>Syncopation</h3><p>Accenting the <b>off-beats</b> (the "&s") or weak beats — makes music groove and feel surprising. ${pr('On the beat','1 1 1 1')} vs ${pr('Syncopated','.5 1 1 1 .5',100)}</p>
<h3>Ties across the beat</h3><p>Notes tied over the beat create anticipation — the classic pop rhythm "1 & (2) & (3) & 4 &": ${pr('Pop push','1.5 1.5 1',100)}</p>
<h3>Swing</h3><p>In jazz and blues, pairs of eighth notes are played <b>long-short</b> (about 2:1, like triplets with the middle note tied). ${pr('Straight eighths','.5 .5 .5 .5 .5 .5 .5 .5')} vs ${pr('Swung eighths','.667 .333 .667 .333 .667 .333 .667 .333')}</p>
<h3>Pickup / anacrusis</h3><p>Notes before the first full bar — "Happy Birthday" starts on a pickup ("Hap-py <b>birth</b>-day").</p>`,
quiz:[{q:'In compound time each beat divides into…',o:['2','3','4'],a:1},{q:'Syncopation means…',o:['Accenting off-beats','Playing faster','Playing in 3/4'],a:0},{q:'Swing eighths are played…',o:['Equal length','Long-short','Short-long'],a:1}],
yt:[['Compound time 6/8 explained','compound time signature 6/8 explained'],['Syncopation explained','syncopation explained music'],['How to swing eighth notes','how to play swing eighth notes']]},

{id:'pentatonic',level:'inter',icon:'🎸',title:'Pentatonic & Blues Scales + Improvisation',sum:'The 5-note scales behind most solos — and how to improvise.',
body:`<h3>Major pentatonic</h3><p>Major scale minus 4 and 7: <b>1 2 3 5 6</b>. No semitones = no "wrong" notes. ${ps('C major pentatonic','C4:.5 D4:.5 E4:.5 G4:.5 A4:.5 C5:1')}</p>
<h3>Minor pentatonic</h3><p><b>1 ♭3 4 5 ♭7</b>. The #1 scale for rock and blues guitar solos. ${ps('A minor pentatonic','A3:.5 C4:.5 D4:.5 E4:.5 G4:.5 A4:1')}</p><p>C major pentatonic and A minor pentatonic share the same notes (relative scales).</p>
<h3>Blues scale</h3><p>Minor pentatonic + the <b>♭5 "blue note"</b>: <b>1 ♭3 4 ♭5 5 ♭7</b>. ${ps('A blues scale','A3:.5 C4:.5 D4:.5 Eb4:.5 E4:.5 G4:.5 A4:1')}</p>
<h3>How to start improvising</h3><ol><li>Pick a backing (e.g. 12-bar blues in A, or Am–G–F–E) in <a href="#/songs/playalong">Play-Along</a>.</li><li>Use just <b>3 notes</b> of the scale at first. Focus on <b>rhythm</b> — interesting rhythm beats many notes.</li><li><b>Call and response</b>: play a short phrase, then answer it.</li><li><b>Leave space</b> — rests let ideas breathe.</li><li><b>Repeat and vary</b> a motif rather than always playing something new.</li><li>Land on <b>chord tones</b> (root, 3rd, 5th of the current chord) on strong beats.</li><li>Steal licks you love from records, then change them.</li></ol>
<div class="tip">💡 See these scales on the piano and guitar fretboard in the <a href="#/tools/scales">Scale Explorer</a>.</div>`,
quiz:[{q:'How many notes in a pentatonic scale?',o:['5','6','7'],a:0},{q:'The blues scale adds which note to minor pentatonic?',o:['♭5','♮7','♭2'],a:0},{q:'C major pentatonic has the same notes as…',o:['A minor pentatonic','E minor pentatonic','C minor pentatonic'],a:0}],
yt:[['Pentatonic scale explained','pentatonic scale explained'],['How to improvise for beginners','how to improvise music beginners'],['Blues scale lesson','blues scale lesson']]},

{id:'cadences',level:'inter',icon:'🏁',title:'Cadences & Phrases',sum:'How musical sentences end — authentic, plagal, half, deceptive.',
body:`<p>A <b>cadence</b> is the chord progression at the end of a phrase — musical punctuation.</p>
<table><tr><th>Cadence</th><th>Chords</th><th>Feels like</th><th>Hear</th></tr>
<tr><td>Perfect / Authentic</td><td>V → I</td><td>Full stop.</td><td>${pp('Play','B3 D4 F4 G4|C4 E4 G4 C5',60)}</td></tr>
<tr><td>Plagal ("Amen")</td><td>IV → I</td><td>Gentle full stop.</td><td>${pp('Play','C4 F4 A4|C4 E4 G4',60)}</td></tr>
<tr><td>Imperfect / Half</td><td>? → V</td><td>Comma — a question.</td><td>${pp('Play','C4 E4 G4|D4 F4 A4|B3 D4 G4',60)}</td></tr>
<tr><td>Interrupted / Deceptive</td><td>V → vi</td><td>Surprise! Not home yet.</td><td>${pp('Play','B3 D4 F4 G4|C4 E4 A4',60)}</td></tr></table>
<h3>Phrases & periods</h3><p>Music is built like language. A <b>phrase</b> is a musical sentence, often 4 bars. Two phrases often pair up as <b>question (antecedent)</b> ending on a half cadence and <b>answer (consequent)</b> ending on a perfect cadence — together called a <b>period</b>.</p>
<p>${ps('Question (ends on V)','E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4:1.5 D4:.5 D4:2',150)} ${ps('Answer (ends on I)','E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4:1.5 C4:.5 C4:2',150)} — that's "Ode to Joy"!</p>`,
quiz:[{q:'V → I is a…',o:['Plagal cadence','Perfect/authentic cadence','Deceptive cadence'],a:1},{q:'A phrase ending on V feels like…',o:['A full stop','A question / comma','A surprise'],a:1},{q:'V → vi is called…',o:['Interrupted / deceptive','Plagal','Half'],a:0}],
yt:[['Cadences explained','cadences explained perfect plagal imperfect interrupted'],['Musical phrases antecedent consequent','antecedent consequent phrase music']]},

{id:'melody',level:'inter',icon:'✍️',title:'Writing Melodies',sum:'Motifs, contour, steps & leaps, and writing over chords.',
body:`<h3>Start with a motif</h3><p>A <b>motif</b> is a short, memorable idea (2–5 notes). Great melodies repeat and develop motifs. ${ps('Motif','G4:.5 G4:.5 G4:.5 Eb4:2',100)} — four notes, a whole symphony!</p>
<h3>Develop it</h3><ul><li><b>Repetition</b> — makes it memorable.</li><li><b>Sequence</b> — repeat it higher or lower: ${ps('Motif + sequence','C4:.5 D4:.5 E4:1 D4:.5 E4:.5 F4:1 E4:.5 F4:.5 G4:2')}</li><li><b>Variation</b> — change rhythm, add a note, invert the direction.</li></ul>
<h3>Shape (contour)</h3><ul><li>Mostly <b>steps</b> with some <b>leaps</b> for interest.</li><li>After a big leap, move back by step in the <b>opposite direction</b>.</li><li>Have one <b>climax</b> (highest note) — usually around two-thirds through.</li><li>End on the <b>tonic</b> (or 3rd) for a finished feel.</li></ul>
<h3>Writing over chords</h3><p>Put <b>chord tones</b> on strong beats. Between them, use <b>passing tones</b> (step between two chord tones) and <b>neighbour tones</b> (step away and back).</p>
<div class="tip">💡 Exercise: record a C–Am–F–G loop in Play-Along, then hum 10 different melodies over it. Keep the best one and play it on the piano.</div>`,
quiz:[{q:'A motif is…',o:['A short, memorable musical idea','A type of chord','A tempo marking'],a:0},{q:'After a big leap, a melody usually…',o:['Leaps again the same way','Moves by step in the opposite direction','Stops'],a:1},{q:'On strong beats it is best to use…',o:['Chord tones','Random notes','Only rests'],a:0}],
yt:[['How to write a melody','how to write a good melody music theory'],['Motif development','motif development composition']]},

/* ======================= ADVANCED ======================= */
{id:'modes',level:'adv',icon:'🌈',title:'The Modes',sum:'Ionian to Locrian — seven moods from one scale.',
body:`<p>Play the C major scale starting on each of its notes and you get the seven <b>modes</b>. Each has its own mood thanks to a <b>characteristic note</b>.</p>
<table><tr><th>Mode</th><th>White keys</th><th>Formula (vs major)</th><th>Character</th><th>Hear (from C)</th></tr>
<tr><td>Ionian</td><td>C–C</td><td>1 2 3 4 5 6 7</td><td>Major, bright</td><td>${ps('Play','C4:.5 D4:.5 E4:.5 F4:.5 G4:.5 A4:.5 B4:.5 C5:1')}</td></tr>
<tr><td>Dorian</td><td>D–D</td><td>1 2 ♭3 4 5 <b>6</b> ♭7</td><td>Minor but hopeful, funky</td><td>${ps('Play','C4:.5 D4:.5 Eb4:.5 F4:.5 G4:.5 A4:.5 Bb4:.5 C5:1')}</td></tr>
<tr><td>Phrygian</td><td>E–E</td><td>1 <b>♭2</b> ♭3 4 5 ♭6 ♭7</td><td>Spanish, dark, metal</td><td>${ps('Play','C4:.5 Db4:.5 Eb4:.5 F4:.5 G4:.5 Ab4:.5 Bb4:.5 C5:1')}</td></tr>
<tr><td>Lydian</td><td>F–F</td><td>1 2 3 <b>♯4</b> 5 6 7</td><td>Dreamy, magical, film</td><td>${ps('Play','C4:.5 D4:.5 E4:.5 F#4:.5 G4:.5 A4:.5 B4:.5 C5:1')}</td></tr>
<tr><td>Mixolydian</td><td>G–G</td><td>1 2 3 4 5 6 <b>♭7</b></td><td>Rock, blues, celebratory</td><td>${ps('Play','C4:.5 D4:.5 E4:.5 F4:.5 G4:.5 A4:.5 Bb4:.5 C5:1')}</td></tr>
<tr><td>Aeolian</td><td>A–A</td><td>1 2 ♭3 4 5 ♭6 ♭7</td><td>Natural minor, sad</td><td>${ps('Play','C4:.5 D4:.5 Eb4:.5 F4:.5 G4:.5 Ab4:.5 Bb4:.5 C5:1')}</td></tr>
<tr><td>Locrian</td><td>B–B</td><td>1 ♭2 ♭3 4 <b>♭5</b> ♭6 ♭7</td><td>Unstable, rare</td><td>${ps('Play','C4:.5 Db4:.5 Eb4:.5 F4:.5 Gb4:.5 Ab4:.5 Bb4:.5 C5:1')}</td></tr></table>
<h3>Two ways to think</h3><ul><li><b>Relative</b>: D Dorian = C major's notes from D. Good for finding notes.</li><li><b>Parallel</b>: compare each mode to C major/minor (as above). Better for hearing the flavour.</li></ul>
<h3>Modal vamps — hear the mood over a chord loop</h3><p>${pp('Dorian i–IV (Dm–G)','D4 F4 A4|D4 G4 B4|D4 F4 A4|D4 G4 B4',90)} ${pp('Mixolydian I–♭VII (C–B♭)','C4 E4 G4|Bb3 D4 F4|C4 E4 G4|Bb3 D4 F4',90)} ${pp('Lydian I–II (C–D)','C4 E4 G4|D4 F#4 A4|C4 E4 G4|D4 F#4 A4',90)} ${pp('Phrygian i–♭II (Em–F)','E4 G4 B4|F4 A4 C5|E4 G4 B4|F4 A4 C5',90)}</p>`,
quiz:[{q:'Which mode has a raised (♯) 4th?',o:['Mixolydian','Lydian','Dorian'],a:1},{q:'Dorian is like natural minor but with a…',o:['Raised 6th','Flat 2nd','Raised 7th'],a:0},{q:'Mixolydian differs from major by its…',o:['♭3','♭7','♯4'],a:1}],
yt:[['Modes explained','music modes explained'],['Modes and their sound','modes mood characteristic note explained']]},

{id:'secondary',level:'adv',icon:'🎯',title:'Secondary Dominants & Tonicization',sum:'V of V, V of vi and borrowed leading tones.',
body:`<p>Any major or minor diatonic chord can be preceded by its <b>own dominant</b>. That chord is a <b>secondary dominant</b>, written <b>V/x</b> ("five of x").</p>
<table><tr><th>Target</th><th>Secondary dominant in C</th><th>Hear</th></tr>
<tr><td>ii (Dm)</td><td>V/ii = A7</td><td>${pp('A7 → Dm','C#4 E4 G4 A4|D4 F4 A4',70)}</td></tr>
<tr><td>iii (Em)</td><td>V/iii = B7</td><td>${pp('B7 → Em','B3 D#4 F#4 A4|B3 E4 G4',70)}</td></tr>
<tr><td>IV (F)</td><td>V/IV = C7</td><td>${pp('C7 → F','C4 E4 G4 Bb4|C4 F4 A4',70)}</td></tr>
<tr><td>V (G)</td><td>V/V = D7</td><td>${pp('D7 → G','C4 D4 F#4 A4|B3 D4 G4',70)}</td></tr>
<tr><td>vi (Am)</td><td>V/vi = E7</td><td>${pp('E7 → Am','B3 D4 E4 G#4|C4 E4 A4',70)}</td></tr></table>
<p>Spot them by the <b>accidental</b>: a non-diatonic note that's a leading tone to the next chord (F♯ in D7 leads to G).</p>
<p>In context: ${pp('C – A7 – Dm – G7 – C','C4 E4 G4|C#4 E4 G4 A4|D4 F4 A4|B3 D4 F4 G4|C4 E4 G4',80)} ${pp('C – E7 – Am – D7 – G7 – C','C4 E4 G4|B3 D4 E4 G#4|C4 E4 A4|C4 D4 F#4 A4|B3 D4 F4 G4|C4 E4 G4',80)}</p>
<h3>Secondary leading-tone chords</h3><p>vii°/x works the same way: F♯°7 → G (vii°7/V). ${pp('F♯°7 → G','C4 Eb4 F#4 A4|B3 D4 G4',70)}</p>
<h3>Tonicization vs modulation</h3><p>Briefly pointing to a new chord as if it were home = <b>tonicization</b>. Staying in the new key with a cadence = <b>modulation</b>.</p>`,
quiz:[{q:'In C major, V/V is…',o:['G7','D7','A7'],a:1},{q:'Secondary dominants are usually recognised by…',o:['An accidental that leads to the next chord','Being minor','Having no 3rd'],a:0},{q:'E7 in C major usually resolves to…',o:['Am','F','G'],a:0}],
yt:[['Secondary dominants explained','secondary dominants explained'],['Tonicization vs modulation','tonicization vs modulation']]},

{id:'modulation',level:'adv',icon:'🔀',title:'Modulation: Changing Key',sum:'Pivot chords, direct modulation and closely-related keys.',
body:`<h3>Closely related keys</h3><p>Keys that differ by at most one accidental: the <b>relative</b>, the <b>dominant</b>, the <b>subdominant</b> and their relatives. From C: Am, G, Em, F, Dm.</p>
<h3>1. Pivot-chord modulation</h3><p>Find a chord that belongs to <b>both</b> keys and use it as a bridge. Am is vi in C and ii in G: ${pp('C – F – Am(pivot) – D7 – G','C4 E4 G4|C4 F4 A4|C4 E4 A4|C4 D4 F#4 A4|B3 D4 G4',70)}</p>
<h3>2. Dominant (V7) of the new key</h3><p>Jump straight to the new key's V7, then resolve: ${pp('C – A7 – D','C4 E4 G4|C#4 E4 G4 A4|D4 F#4 A4',70)}</p>
<h3>3. Direct / "truck driver" modulation</h3><p>Shift everything up a semitone or tone for the last chorus — instant energy boost common in pop ballads. ${pp('C chorus → D♭','C4 E4 G4|C4 F4 A4|B3 D4 G4|C4 E4 G4|Db4 F4 Ab4|Db4 Gb4 Bb4|C4 Eb4 Ab4|Db4 F4 Ab4',100)}</p>
<h3>4. Common-tone modulation</h3><p>Hold one note while the harmony shifts around it — e.g. E held: C major → E major (C → E). ${pp('C → E (common tone E)','C4 E4 G4|B3 E4 G#4',60)}</p>
<h3>5. Parallel shift</h3><p>Switch between major and minor on the same tonic (C → Cm) — dramatic mood change.</p>`,
quiz:[{q:'A pivot chord belongs to…',o:['Only the old key','Both keys','Neither key'],a:1},{q:'Which key is closely related to C major?',o:['E major','G major','B♭ major'],a:1},{q:'A "truck driver" modulation usually moves…',o:['Up a semitone or tone','Down a 5th','To the relative minor'],a:0}],
yt:[['How to modulate','how to modulate key change music theory'],['Pivot chord modulation','pivot chord modulation explained']]},

{id:'borrowed',level:'adv',icon:'🎭',title:'Modal Interchange (Borrowed Chords)',sum:'iv, ♭VI, ♭VII, ♭III and the Picardy third.',
body:`<p>Borrow chords from the <b>parallel minor</b> (or other modes) while staying in a major key. It adds emotion and colour.</p>
<table><tr><th>Borrowed</th><th>In C</th><th>Feeling</th><th>Hear</th></tr>
<tr><td>iv (minor four)</td><td>Fm</td><td>Bittersweet, nostalgic</td><td>${pp('C – F – Fm – C','C4 E4 G4|C4 F4 A4|C4 F4 Ab4|C4 E4 G4',60)}</td></tr>
<tr><td>♭VII</td><td>B♭</td><td>Rock, anthemic</td><td>${pp('C – B♭ – F – C','C4 E4 G4|Bb3 D4 F4|C4 F4 A4|C4 E4 G4',80)}</td></tr>
<tr><td>♭VI</td><td>A♭</td><td>Epic, cinematic</td><td>${pp('C – A♭ – B♭ – C','C4 E4 G4|C4 Eb4 Ab4|D4 F4 Bb4|C4 E4 G4',70)}</td></tr>
<tr><td>♭III</td><td>E♭</td><td>Bold, bluesy</td><td>${pp('C – E♭ – F – C','C4 E4 G4|Eb4 G4 Bb4|C4 F4 A4|C4 E4 G4',80)}</td></tr>
<tr><td>ii°/iiø7</td><td>Dm7♭5</td><td>Dark pre-dominant</td><td>${pp('C – Dø7 – G7 – C','C4 E4 G4|D4 F4 Ab4 C5|B3 D4 F4 G4|C4 E4 G4',70)}</td></tr></table>
<p>The <b>♭VI – ♭VII – I</b> cadence is often heard as a heroic, victorious ending in games and film.</p>
<h3>Picardy third</h3><p>The reverse: a piece in a <b>minor</b> key ends on a <b>major</b> tonic chord — a ray of light. ${pp('Am – Dm – E – A','C4 E4 A4|D4 F4 A4|B3 E4 G#4|C#4 E4 A4',60)}</p>`,
quiz:[{q:'Modal interchange borrows chords from…',o:['The parallel key/mode','The relative key only','A random key'],a:0},{q:'In C major, the borrowed iv chord is…',o:['F','Fm','F7'],a:1},{q:'A Picardy third is…',o:['A minor piece ending on a major chord','A chord with three roots','A major piece ending in minor'],a:0}],
yt:[['Modal interchange explained','modal interchange borrowed chords explained'],['Minor iv chord','minor four chord iv explained']]},

{id:'extended',level:'adv',icon:'✨',title:'Extended, Altered & Slash Chords',sum:'9ths, 11ths, 13ths, altered dominants and pro voicings.',
body:`<p>Keep stacking 3rds beyond the 7th: <b>9th</b> (=2nd), <b>11th</b> (=4th), <b>13th</b> (=6th).</p>
<p>${pc('Cmaj9','C3 E4 G4 B4 D5')} ${pc('C9','C3 E4 Bb4 D5')} ${pc('Cm9','C3 Eb4 Bb4 D5')} ${pc('C13','C3 E4 Bb4 D5 A5')} ${pc('Cmaj7♯11','C3 E4 B4 D5 F#5')} ${pc('Cadd9','C4 E4 G4 D5')}</p>
<h3>What to leave out</h3><ul><li>The <b>5th</b> is usually omitted (it adds little colour).</li><li>On major chords the natural 11 clashes with the 3rd → use <b>♯11</b> instead.</li><li>"add9" = triad + 9 (no 7th). "9" = 7th chord + 9.</li><li>Keep the <b>3rd and 7th</b> — they define the chord quality.</li></ul>
<h3>Altered dominants</h3><p>Dominant chords love tension: <b>♭9, ♯9, ♯11 (♭5), ♭13 (♯5)</b>. "G7alt" means any of these. ${pp('G7♭9 → C','G3 B3 F4 Ab4|C4 E4 G4 C5',60)} ${pc('E7♯9 "Hendrix chord"','E3 G#3 D4 G4')}</p>
<h3>Pro voicings</h3><ul><li><b>Shell</b> (1-3-7): ${pc('G7 shell','G3 B3 F4')}</li><li><b>Rootless</b> (3-7-9-13, bass player covers the root): ${pc('G13 rootless','F4 B4 E5 A5')}</li><li><b>Quartal</b> (stacked 4ths — modern, open): ${pc('"So What" chord','E3 A3 D4 G4 B4')}</li><li><b>Slash / upper-structure</b>: e.g. D/C = Cmaj9♯11 sound. ${pc('D/C','C3 D4 F#4 A4')}</li></ul>`,
quiz:[{q:'A 9th is the same pitch class as the…',o:['2nd','4th','6th'],a:0},{q:'Which note is usually omitted in extended chords?',o:['3rd','5th','7th'],a:1},{q:'"Cadd9" contains…',o:['C E G B♭ D','C E G D','C E♭ G D'],a:1}],
yt:[['Extended chords explained','extended chords 9th 11th 13th explained'],['Rootless voicings piano','rootless voicings jazz piano'],['Altered dominant chords','altered dominant chords explained']]},

{id:'jazz',level:'adv',icon:'🎷',title:'Jazz Harmony: ii–V–I, Tritone Subs & Chord Scales',sum:'The language of jazz in one lesson.',
body:`<h3>The ii–V–I</h3><p>The most important progression in jazz. Major: ${pp('Dm7 – G7 – Cmaj7','D4 F4 A4 C5|B3 D4 F4 G4|B3 E4 G4 C5',70)} Minor: ${pp('Dø7 – G7♭9 – Cm(maj7)','D4 F4 Ab4 C5|B3 D4 F4 Ab4|B3 Eb4 G4 C5',70)}</p>
<h3>Guide tones</h3><p>The 3rds and 7ths move by step between chords: F (7th of Dm7) → F stays (7th of G7)… B (3rd of G7) → C… This smooth inner line is what makes jazz sound "jazzy". ${pp('Guide tones only','F4 C5|F4 B4|E4 B4',70)}</p>
<h3>Tritone substitution</h3><p>Replace a dominant chord with the dominant a <b>tritone</b> away: G7 → D♭7. They share the same tritone (B/C♭ and F), and the bass now moves chromatically down: ${pp('Dm7 – D♭7 – Cmaj7','D3 F4 A4 C5|Db3 F4 B4 Eb5|C3 E4 B4 D5',70)}</p>
<h3>Turnarounds</h3><p>A progression leading back to the start: <b>I – vi – ii – V</b> ${pp('Cmaj7 – A7 – Dm7 – G7','C3 E4 G4 B4|A2 G4 C#5 E5|D3 F4 A4 C5|G2 F4 B4 D5',100)} or <b>iii – VI – ii – V</b>.</p>
<h3>Chord-scale theory</h3><table><tr><th>Chord</th><th>Scale to play</th></tr><tr><td>m7 (ii)</td><td>Dorian</td></tr><tr><td>7 (V)</td><td>Mixolydian, or altered scale / half-whole diminished for tension</td></tr><tr><td>maj7 (I)</td><td>Ionian or Lydian</td></tr><tr><td>m7♭5</td><td>Locrian (♮2)</td></tr></table>
<div class="tip">💡 Learn tunes by ear from recordings, transcribe solos you love, and practise ii–V–I in all 12 keys around the circle of fifths.</div>`,
quiz:[{q:'The tritone sub for G7 is…',o:['C7','D♭7','D7'],a:1},{q:'Guide tones are a chord’s…',o:['Root and 5th','3rd and 7th','9th and 13th'],a:1},{q:'Over a m7 chord in a ii–V–I, the usual scale is…',o:['Dorian','Lydian','Locrian'],a:0}],
yt:[['ii V I explained','ii V I jazz explained'],['Tritone substitution','tritone substitution explained'],['Jazz guide tones','guide tones jazz improvisation']]},

{id:'voice-leading',level:'adv',icon:'🎻',title:'Voice Leading & Four-Part Harmony',sum:'SATB writing rules used by every great arranger.',
body:`<p>Four-part harmony writes each chord for four voices: <b>Soprano, Alto, Tenor, Bass</b>. Each voice should be a good melody on its own.</p>
<h3>Ranges</h3><table><tr><th>Voice</th><th>Comfortable range</th></tr><tr><td>Soprano</td><td>C4 – G5</td></tr><tr><td>Alto</td><td>G3 – D5</td></tr><tr><td>Tenor</td><td>C3 – G4</td></tr><tr><td>Bass</td><td>E2 – C4</td></tr></table>
<h3>The rules (and why)</h3><ol><li><b>Spacing</b>: no more than an octave between soprano–alto and alto–tenor.</li><li><b>Doubling</b>: in root position, double the root. Never double the leading tone.</li><li><b>Avoid parallel 5ths and octaves</b> — two voices moving in perfect 5ths/octaves lose independence.</li><li><b>Resolve tendency tones</b>: leading tone up to tonic; the 7th of a chord down by step.</li><li><b>Keep common tones</b> in the same voice; move other voices by the <b>smallest step</b>.</li><li>Prefer <b>contrary motion</b> between bass and soprano.</li><li>Avoid voice crossing and overlapping.</li></ol>
<p>Well-led I – IV – V7 – I: ${pp('SATB in C','C3 G3 E4 C5|F2 A3 F4 C5|G2 B3 F4 D5|C3 G3 E4 C5',60)}</p>
<h3>Types of motion</h3><ul><li><b>Parallel</b> — same direction, same interval.</li><li><b>Similar</b> — same direction, different interval.</li><li><b>Contrary</b> — opposite directions (strongest independence).</li><li><b>Oblique</b> — one voice stays, the other moves.</li></ul>`,
quiz:[{q:'Which should you avoid between two voices?',o:['Contrary motion','Parallel 5ths and octaves','Common tones'],a:1},{q:'The leading tone should resolve…',o:['Up to the tonic','Down a step','Stay still'],a:0},{q:'In root position, which note is usually doubled?',o:['The 3rd','The root','The leading tone'],a:1}],
yt:[['Voice leading rules','voice leading rules four part harmony'],['SATB writing','satb part writing tutorial']]},

{id:'counterpoint',level:'adv',icon:'🧵',title:'Counterpoint Basics',sum:'Combining independent melodies — species counterpoint.',
body:`<p><b>Counterpoint</b> is the art of combining melodies that are independent yet sound good together — the technique of Bach and Palestrina, still used in film scores and arranging.</p>
<h3>The five species (Fux, 1725)</h3><ol><li><b>First species</b>: note against note.</li><li><b>Second</b>: two notes against one.</li><li><b>Third</b>: four notes against one.</li><li><b>Fourth</b>: syncopations and suspensions.</li><li><b>Fifth (florid)</b>: a free mix of all.</li></ol>
<h3>First-species rules</h3><ul><li>Use only <b>consonances</b>: unison, 3rds, 5ths, 6ths, octaves.</li><li>Begin and end on a <b>perfect</b> consonance (unison, 5th or octave).</li><li>No parallel 5ths or octaves; approach perfect intervals by contrary or oblique motion.</li><li>Prefer imperfect consonances (3rds, 6ths) in the middle.</li><li>Mostly stepwise, one climax.</li></ul>
<p>Cantus firmus C D F E D C with counterpoint above: ${pp('First species example','C4 C5|D4 A4|F4 A4|E4 G4|D4 B4|C4 C5',50)}</p>
<h3>Hear it in a round</h3><p>A <b>canon / round</b> is the simplest counterpoint: the same melody starting at different times ("Frère Jacques"). Bach's fugues are the most complex form.</p>`,
quiz:[{q:'First species counterpoint is…',o:['Note against note','Two notes against one','Free style'],a:0},{q:'You should begin and end on…',o:['A perfect consonance','A dissonance','A 3rd only'],a:0},{q:'A round like "Frère Jacques" is a type of…',o:['Canon','Cadence','Chord'],a:0}],
yt:[['Species counterpoint explained','species counterpoint explained'],['Bach fugue explained','how a fugue works bach']]},

{id:'form',level:'adv',icon:'🏛️',title:'Musical Form & Song Structure',sum:'Binary, ternary, rondo, sonata, verse-chorus, AABA.',
body:`<p><b>Form</b> is the architecture of a piece — how sections repeat and contrast. We label sections with letters.</p>
<h3>Classical forms</h3><ul><li><b>Binary (AB)</b> — two contrasting halves, often each repeated. Baroque dances.</li><li><b>Ternary (ABA)</b> — statement, contrast, return. Minuet & trio.</li><li><b>Rondo (ABACA…)</b> — a refrain returns between episodes.</li><li><b>Theme & variations (A A¹ A² A³…)</b> — "Twinkle Twinkle" variations by Mozart.</li><li><b>Sonata form</b> — <i>Exposition</i> (theme 1 in tonic, transition, theme 2 in dominant/relative major) → <i>Development</i> (themes broken up, many keys) → <i>Recapitulation</i> (both themes back in the tonic) → coda.</li></ul>
<h3>Popular song forms</h3><ul><li><b>Verse–Chorus</b>: Intro – V – C – V – C – Bridge – C – Outro. The chorus has the hook and title.</li><li><b>Pre-chorus</b>: builds tension into the chorus.</li><li><b>Bridge / Middle 8</b>: contrast — new chords, new lyric angle.</li><li><b>32-bar AABA</b>: four 8-bar sections — classic jazz standards and Tin Pan Alley songs.</li><li><b>12-bar blues</b>: repeated 12-bar chorus, lyrics often AAB.</li></ul>
<h3>How to analyse a song</h3><ol><li>Listen and note timings where something changes.</li><li>Label sections (A, B…) and count bars.</li><li>Write the chords and key of each section.</li><li>Notice what changes for contrast: key, chords, rhythm, instruments, dynamics.</li></ol>`,
quiz:[{q:'ABA is…',o:['Binary','Ternary','Rondo'],a:1},{q:'In sonata form, themes are broken up and explored in the…',o:['Exposition','Development','Coda'],a:1},{q:'A 32-bar jazz standard is often…',o:['AABA','ABAC only','Through-composed'],a:0}],
yt:[['Musical form explained','musical form binary ternary rondo explained'],['Sonata form explained','sonata form explained'],['Song structure explained','song structure verse chorus bridge explained']]},

{id:'adv-rhythm',level:'adv',icon:'🌀',title:'Odd Meters, Polyrhythms & Metric Modulation',sum:'5/4, 7/8, 3-against-2, hemiola, displacement.',
body:`<h3>Odd (asymmetric) meters</h3><p>Group beats in 2s and 3s: <b>5/4 = 3+2</b>, <b>7/8 = 2+2+3</b> (or 3+2+2). Count with syllables: "<b>1</b>-2 <b>1</b>-2 <b>1</b>-2-3".</p><p>${pd('5/4 groove','k+h h h s+h h h k+h h s+h h',220)} ${pd('7/8 groove (2+2+3)','k+h h s+h h k+h h h',260)}</p>
<h3>Polyrhythms</h3><p>Two different divisions at once. <b>3:2</b> — three evenly spaced notes against two: say "<i>not dif-fi-cult</i>". <b>4:3</b> — "<i>pass the god-dam but-ter</i>" (a classic drummer's phrase). ${pr('3 over 2 pulse','.667 .667 .666',60)}</p>
<h3>Hemiola</h3><p>Two bars of 3/4 felt as three bars of 2/4: <b>1</b> 2 3 <b>1</b> 2 3 → <b>1</b> 2 <b>1</b> 2 <b>1</b> 2. Common at cadences in Baroque music and in Latin styles.</p>
<h3>Rhythmic displacement</h3><p>Shift a pattern by an eighth or sixteenth so it starts in a surprising place — a favourite tool of funk and progressive music.</p>
<h3>Metric modulation</h3><p>Use a note value in the old tempo as the beat in the new one (e.g. triplet eighth = new eighth) for seamless tempo changes.</p>
<div class="tip">💡 Practise polyrhythms by tapping one rhythm with each hand against the <a href="#/tools/metronome">metronome</a> at a slow tempo.</div>`,
quiz:[{q:'7/8 is commonly grouped as…',o:['4+3 quarter notes','2+2+3 eighth notes','7 equal quarter notes'],a:1},{q:'A 3:2 polyrhythm is…',o:['Three notes evenly against two','Three bars then two bars','A tempo change'],a:0},{q:'Hemiola makes 3/4 feel like…',o:['2/4 (two-beat groups)','4/4','6/8 only'],a:0}],
yt:[['Odd time signatures explained','odd time signatures 5/4 7/8 explained'],['Polyrhythms explained','polyrhythms explained 3 against 2']]},

{id:'arranging',level:'adv',icon:'🎺',title:'Arranging & Transposing Instruments',sum:'Concert pitch, B♭/E♭/F instruments, ranges and texture.',
body:`<h3>Concert pitch vs written pitch</h3><p>Some instruments read notes that sound different from what's written — they're <b>transposing instruments</b>.</p>
<table><tr><th>Instrument</th><th>Key</th><th>Written C sounds as</th><th>So write…</th></tr>
<tr><td>Trumpet, clarinet, soprano sax</td><td>B♭</td><td>B♭ (major 2nd lower)</td><td>a major 2nd higher</td></tr>
<tr><td>Tenor sax</td><td>B♭</td><td>B♭ an octave + M2 lower</td><td>a major 9th higher</td></tr>
<tr><td>Alto sax</td><td>E♭</td><td>E♭ (major 6th lower)</td><td>a major 6th higher</td></tr>
<tr><td>French horn</td><td>F</td><td>F (perfect 5th lower)</td><td>a perfect 5th higher</td></tr>
<tr><td>Guitar, bass guitar</td><td>C</td><td>an octave lower</td><td>an octave higher</td></tr></table>
<h3>Texture: the layers of an arrangement</h3><ol><li><b>Melody</b> — the star. Keep it clear.</li><li><b>Counter-melody</b> — an answering line in the gaps.</li><li><b>Harmony / pads</b> — sustained chords.</li><li><b>Bass</b> — roots and movement.</li><li><b>Rhythm</b> — drums, strummed or comped parts.</li></ol>
<h3>Arranging tips</h3><ul><li>Space chords <b>wide in the bass</b>, <b>close in the treble</b> (like the harmonic series) — low close chords sound muddy.</li><li>Avoid stacking instruments in the same register — give each a frequency "home".</li><li>Build interest by adding/removing layers across sections.</li><li>Double the melody in octaves for power; in 3rds/6ths for sweetness.</li><li>Write within each instrument's comfortable range, and leave wind players room to breathe.</li></ul>`,
quiz:[{q:'A B♭ trumpet playing written C sounds…',o:['C','B♭','E♭'],a:1},{q:'For alto sax, write the part…',o:['A major 6th higher than concert','A major 2nd higher','The same'],a:0},{q:'Low chords should generally be voiced…',o:['Close together','Widely spaced','Only in 2nds'],a:1}],
yt:[['Transposing instruments explained','transposing instruments explained'],['How to arrange music','how to arrange music for beginners']]},

{id:'tuning-systems',level:'adv',icon:'🎚️',title:'Tuning Systems, A440 & Cents',sum:'Equal temperament, just intonation, beats and why tuning drifts.',
body:`<h3>A = 440 Hz</h3><p>Modern standard pitch sets <b>A4 = 440 Hz</b>. Some orchestras tune slightly higher (441–443 Hz) for brightness; Baroque ensembles often use A = 415. You can change the reference in the <a href="#/tools/tuner">Tuner</a>.</p>
<h3>Cents</h3><p>A semitone is divided into <b>100 cents</b>. Most listeners notice a difference of around 5–10 cents between notes played one after another; much less when played together because of beats.</p>
<h3>Beats</h3><p>When two nearly-identical pitches sound together you hear a "wah-wah" pulse — the <b>beat frequency</b> equals the difference in Hz. Tuning by ear means slowing the beats until they disappear. ${pc('440 Hz + 443 Hz together (hear the beats)','69 69.118')} ${pc('In tune (no beats)','69 69')}</p>
<h3>Equal temperament</h3><p>All 12 semitones are exactly equal (each is the 12th root of 2 ≈ 1.0595). Every key sounds equally in tune — at the cost of slightly wide major 3rds (≈14 cents sharp of pure).</p>
<h3>Just intonation</h3><p>Intervals use simple whole-number frequency ratios: octave 2:1, 5th 3:2, 4th 4:3, major 3rd 5:4. Purer chords, but only in one key. Choirs, string quartets and barbershop singers naturally drift towards just intonation.</p>
<h3>Other systems</h3><ul><li><b>Pythagorean</b> — built from pure 5ths; great melodically, harsh 3rds.</li><li><b>Meantone & well-temperaments</b> — historical compromises (Bach's "Well-Tempered Clavier").</li><li><b>Microtonal</b> — systems with more than 12 notes per octave, e.g. Arabic maqam quarter-tones, Indian shruti.</li></ul>`,
quiz:[{q:'How many cents in a semitone?',o:['10','100','1200'],a:1},{q:'A perfect 5th in just intonation has the ratio…',o:['2:1','3:2','5:4'],a:1},{q:'Beats between two notes mean they are…',o:['Perfectly in tune','Slightly out of tune','An octave apart'],a:1}],
yt:[['Equal temperament explained','equal temperament vs just intonation explained'],['Why pianos are out of tune','why is the piano out of tune equal temperament']]}
];
