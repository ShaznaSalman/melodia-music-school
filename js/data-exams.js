/* =========================================================
   EXAM TRACK — content for graded theory exams (ABRSM-style
   Grades 1–8). All questions and text are original practice
   material written for Melodia; not affiliated with ABRSM.
   ========================================================= */
LEVELS.pro={n:'Exam Track',c:'b-pro',d:'Grades 5–8: four-part harmony, figured bass, chromatic chords, composition and analysis.'};

LESSONS.push(
{id:'g5-review',level:'pro',icon:'🎓',title:'Grade 5 Survival Guide',sum:'Everything Grades 1–5 test, on one page — the gateway to the advanced grades.',
body:`<p>Grade 5 theory is the gateway exam: many boards require it before Grades 6–8 practical exams. It contains everything from Grades 1–4 plus a few new topics. Here is the whole syllabus in one place.</p>
<h3>Keys, scales & clefs</h3><ul><li>All major and minor keys up to <b>7 sharps or flats</b>, in <b>treble, bass, alto and tenor</b> clefs.</li><li>Harmonic and melodic minor scales (melodic: raise 6 and 7 going up, lower them coming down).</li><li>Chromatic scales: no letter name used more than twice in a row, and none skipped.</li></ul>
<p>${ps('Melodic minor (A)','A3:.5 B3:.5 C4:.5 D4:.5 E4:.5 F#4:.5 G#4:.5 A4:1 G4:.5 F4:.5 E4:.5 D4:.5 C4:.5 B3:.5 A3:1',140)} ${ps('Chromatic scale','C4:.25 C#4:.25 D4:.25 D#4:.25 E4:.25 F4:.25 F#4:.25 G4:.25 G#4:.25 A4:.25 A#4:.25 B4:.25 C5:1',120)}</p>
<h3>Intervals — including compound</h3><p>Any two notes: name the <b>number</b> (count letter names) then the <b>quality</b> (perfect / major / minor / augmented / diminished). Beyond an octave they are <b>compound</b>: a major 10th = a compound major 3rd.</p>
<p>${pc('Major 10th (compound major 3rd)','C4 E5')} ${pc('Augmented 4th','F4 B4')} ${pc('Diminished 5th','B3 F4')}</p>
<h3>Chords & cadences</h3><p>Chords I, II, IV and V in <b>root position (a)</b>, <b>first inversion (b)</b> and <b>second inversion (c)</b>. Cadences:</p>
<table><tr><th>Cadence</th><th>Chords</th><th>Hear it</th></tr>
<tr><td>Perfect</td><td>V – I</td><td>${pp('Play','G2 B3 D4 G4|C3 C4 E4 G4',80)}</td></tr>
<tr><td>Imperfect</td><td>any – V</td><td>${pp('Play','C3 C4 E4 G4|G2 B3 D4 G4',80)}</td></tr>
<tr><td>Plagal</td><td>IV – I</td><td>${pp('Play','F2 C4 F4 A4|C3 C4 E4 G4',80)}</td></tr>
<tr><td>Interrupted</td><td>V – VI</td><td>${pp('Play','G2 B3 D4 G4|A2 C4 E4 A4',80)}</td></tr></table>
<h3>Transposition</h3><ul><li>Up or down an octave, or into another clef at the same pitch.</li><li>For transposing instruments: <b>B♭ clarinet & trumpet</b> are written a major 2nd higher than they sound, <b>A clarinet</b> a minor 3rd higher, <b>horn in F</b> a perfect 5th higher, <b>E♭ alto sax</b> a major 6th higher.</li><li>Always change the key signature too.</li></ul>
<h3>Rhythm</h3><p>Irregular time signatures (5/4, 7/8, 5/8), duplets, triplets and quintuplets, double-dotted notes, and grouping notes and rests correctly so the beats are visible.</p>
<h3>Terms, signs & instruments</h3><p>Italian, French and German performance directions, ornaments (trill, turn, mordents, acciaccatura, appoggiatura), the orchestral families, clefs and ranges, and the difference between <b>open score</b> (one stave per part) and <b>short score</b> (SATB on two staves).</p>
<div class="tip">💡 Graded theory exams are usually marked out of 100: <b>66 to pass, 80 for merit, 90 for distinction</b>. Practise with the papers in <a href="#/exams">🎓 Exams</a>.</div>`,
quiz:[{q:'A major 10th is the same as…',o:['a compound major 3rd','a compound minor 3rd','a major 6th'],a:0},
 {q:'A B♭ clarinet plays a written D. Which note sounds?',o:['C','E','B♭'],a:0,ex:'B♭ instruments sound a major 2nd lower than written.'},
 {q:'Which cadence is V – VI?',o:['Perfect','Plagal','Interrupted'],a:2},
 {q:'In which clef is middle C on the 4th line up?',o:['Alto','Tenor','Bass'],a:1}],
yt:[['Grade 5 theory complete revision','grade 5 music theory complete revision'],['Alto and tenor clef explained','alto and tenor clef explained']]},

{id:'g-satb',level:'pro',icon:'🎼',title:'Four-Part Writing: Ranges, Spacing & Doubling',sum:'How SATB harmony is laid out on two staves — the foundation of Grades 6–8.',
body:`<p>From Grade 6 you write harmony in four parts: <b>Soprano, Alto, Tenor, Bass</b>. In short score, soprano (stems up) and alto (stems down) share the treble stave; tenor (up) and bass (down) share the bass stave.</p>
<h3>1. Ranges</h3><table><tr><th>Voice</th><th>Comfortable range</th><th>Hear it</th></tr>
<tr><td>Soprano</td><td>C4 – G5 (A5 at most)</td><td>${ps('Play','C4:.5 E4:.5 G4:.5 C5:.5 E5:.5 G5:1',150)}</td></tr>
<tr><td>Alto</td><td>G3 – C5 (D5 at most)</td><td>${ps('Play','G3:.5 C4:.5 E4:.5 G4:.5 C5:1',150)}</td></tr>
<tr><td>Tenor</td><td>C3 – G4</td><td>${ps('Play','C3:.5 E3:.5 G3:.5 C4:.5 E4:.5 G4:1',150)}</td></tr>
<tr><td>Bass</td><td>E2 – C4</td><td>${ps('Play','E2:.5 G2:.5 C3:.5 E3:.5 G3:.5 C4:1',150)}</td></tr></table>
<h3>2. Spacing & order</h3><ul><li>No more than an <b>octave</b> between soprano–alto and alto–tenor. Tenor–bass may be wider.</li><li>Keep the voices in order — the alto never goes above the soprano, the tenor never above the alto (<b>crossing</b>).</li></ul>
<p>${pc('Good spacing','C3 G3 E4 C5')} ${pc('Gap too wide between alto and tenor','C3 E3 G4 C5')}</p>
<h3>3. Doubling (four voices, three notes)</h3><ul><li><b>Root position</b>: double the root (best) or the 5th. Avoid doubling the 3rd of a major chord.</li><li><b>Never double the leading note</b> — it wants to rise to the tonic, and two voices rising together make octaves.</li><li><b>First inversion</b>: double any note except the leading note; doubling the soprano note often works.</li><li><b>Second inversion</b>: double the bass (the 5th).</li><li>You may leave out the 5th (triple the root) — never leave out the 3rd.</li></ul>
<h3>4. A working method</h3><ol><li>Write the bass, then the soprano.</li><li>Fill alto and tenor with the nearest chord notes.</li><li>Keep common notes in the same voice, and move the other voices by step where you can.</li><li>Check every chord vertically (notes, doubling, spacing) and every voice horizontally (leaps, parallels).</li></ol>
<div class="tip">💡 Try it in the <a href="#/exams/harmony">Harmony Workshop</a> — it checks your parts as you go.</div>`,
quiz:[{q:'The alto and tenor should be no more than ___ apart.',o:['an octave','a 5th','two octaves'],a:0},
 {q:'In a root-position major chord, the best note to double is usually…',o:['the root','the 3rd','the leading note'],a:0},
 {q:'Which note must never be doubled?',o:['The leading note','The root of chord I','The 5th'],a:0}],
yt:[['SATB part writing basics','SATB four part harmony basics'],['Doubling rules in four-part harmony','doubling rules four part harmony']]},

{id:'g-errors',level:'pro',icon:'🚫',title:'Part-Writing Errors Examiners Look For',sum:'Consecutive 5ths and octaves, hidden octaves, augmented 2nds, unresolved notes.',
body:`<p>Most marks lost in harmony come from a handful of classic errors. Learn to spot them in your own work.</p>
<h3>Consecutive (parallel) 5ths and octaves</h3><p>Two voices a perfect 5th (or octave) apart that both move to another perfect 5th (or octave). The voices lose independence and the sound becomes hollow.</p>
<p>${pp('Consecutive 5ths & octaves (all voices move up together)','C3 G3 E4 C5|D3 A3 F4 D5',70)} ${pp('Fixed: contrary motion','C3 G3 E4 C5|D3 F3 F4 A4',70)}</p>
<h3>Hidden (exposed) octaves and 5ths</h3><p>Soprano and bass move in the <b>same direction</b> onto an octave or 5th, with the soprano <b>leaping</b>. Allowed if the soprano moves by step.</p>
<h3>The augmented 2nd</h3><p>In minor keys, the 6th to raised 7th (e.g. A♭ to B♮ in C minor) is an augmented 2nd — awkward to sing. Avoid it in any voice.</p><p>${ps('Augmented 2nd (avoid)','Ab4 B4:2',90)}</p>
<h3>Notes that must resolve</h3><ul><li><b>Leading note</b> in the soprano rises to the tonic at a cadence.</li><li>The <b>7th of a seventh chord</b> falls by step.</li><li>A <b>diminished 5th</b> between two voices usually closes inward.</li></ul>
<h3>Other things to check</h3><ul><li>Overlapping: a voice moving beyond where the neighbouring voice just was.</li><li>Large leaps (over an octave, or augmented intervals) in any voice.</li><li>Unisons and octaves between the same two voices in consecutive chords.</li></ul>`,
quiz:[{q:'Consecutive 5ths happen when…',o:['two voices a perfect 5th apart both move to another perfect 5th','any voice leaps a 5th','the bass moves by a 5th'],a:0},
 {q:'In C minor, A♭ to B♮ in one voice is…',o:['an augmented 2nd — avoid it','a minor 3rd — fine','a perfect 4th'],a:0},
 {q:'The 7th of a V7 chord should normally…',o:['fall by step','rise by step','leap down an octave'],a:0}],
yt:[['Parallel fifths and octaves','parallel fifths and octaves explained'],['Hidden octaves explained','hidden octaves direct fifths explained']]},

{id:'g-sixfour',level:'pro',icon:'🔄',title:'Inversions, 6/4 Chords & Approaching Cadences',sum:'Using b and c positions well: cadential, passing and auxiliary 6/4s.',
body:`<p>Inversions make the bass line smoother and give music forward motion. Second-inversion chords are special: they are only used in a few set patterns.</p>
<h3>First inversion (b)</h3><p>Very flexible. IIb – V – I is the classic cadence approach: ${pp('IIb – V – I','F3 A3 D4 F4|G2 B3 D4 G4|C3 C4 E4 G4',80)}</p>
<h3>Cadential 6/4: Ic – V</h3><p>Ic on a <b>strong beat</b>, moving to V on the weaker beat — the two notes above the bass fall by step (6→5 and 4→3).</p><p>${pp('Ic – V – I','G2 G3 C4 E4|G2 G3 B3 D4|C3 G3 C4 E4',80)}</p>
<h3>Passing 6/4</h3><p>The bass moves by step through the 6/4 on a weak beat: I – Vc – Ib. ${pp('I – Vc – Ib','C3 G3 E4 C5|D3 G3 D4 B4|E3 G3 C4 C5',80)}</p>
<h3>Auxiliary (pedal) 6/4</h3><p>The bass stays still while the upper parts move: I – IVc – I. ${pp('I – IVc – I','C3 G3 E4 C5|C3 A3 F4 C5|C3 G3 E4 C5',80)}</p>
<div class="tip">💡 Rule of thumb: if a second inversion isn't cadential, passing or auxiliary, it's probably wrong. Always double the bass of a 6/4.</div>`,
quiz:[{q:'In a cadential 6/4 (Ic – V), the Ic falls on…',o:['a strong beat','a weak beat','any beat'],a:0},
 {q:'In a second-inversion chord, which note is doubled?',o:['The bass (the 5th)','The 3rd','The root'],a:0},
 {q:'I – Vc – Ib is an example of…',o:['a passing 6/4','a cadential 6/4','an auxiliary 6/4'],a:0}],
yt:[['Cadential six-four','cadential 6/4 chord explained'],['Passing and pedal six-four chords','passing six four pedal six four']]},

{id:'g-figured',level:'pro',icon:'🔢',title:'Figured Bass: Reading & Realising',sum:'The Baroque shorthand: what 6, 6/4, 7, 6/5, 4/3 and 4/2 mean — and how to fill in the parts.',
body:`<p>A figured bass is a bass line with numbers underneath. The numbers are <b>intervals above the bass</b>, and tell you which chord to play. Grades 6–8 ask you to realise (write out) the upper parts.</p>
<h3>The figures</h3><table><tr><th>Figure</th><th>Full figure</th><th>Meaning</th></tr>
<tr><td>(none)</td><td>5/3</td><td>Root position triad</td></tr><tr><td>6</td><td>6/3</td><td>First inversion</td></tr><tr><td>6/4</td><td>6/4</td><td>Second inversion</td></tr>
<tr><td>7</td><td>7/5/3</td><td>Root-position 7th chord</td></tr><tr><td>6/5</td><td>6/5/3</td><td>7th chord, first inversion</td></tr><tr><td>4/3</td><td>6/4/3</td><td>7th chord, second inversion</td></tr><tr><td>4/2 or 2</td><td>6/4/2</td><td>7th chord, third inversion (7th in the bass)</td></tr></table>
<h3>Accidentals in figures</h3><ul><li>An accidental <b>on its own</b> applies to the <b>3rd above the bass</b> — e.g. ♯ under E in A minor means G♯ (the raised leading note in chord V).</li><li>An accidental next to a number applies to that interval: ♯6, ♭7. A slash through a number (6̸) or a + also means raised.</li><li>A dash (–) means hold the previous chord's notes over a moving bass.</li></ul>
<h3>Realising step by step</h3><ol><li>Work out each chord from the bass + figure (in the key).</li><li>Write a singable soprano that makes good cadences.</li><li>Fill alto and tenor, then check doubling and parallels.</li></ol>
<p>${pp('Bass C – A(6) – G – C realised','C3 G3 E4 C5|A2 C4 F4 C5|G2 B3 D4 B4|C3 C4 E4 C5',80)} ${pp('With a 7: G7 → C','G2 F3 D4 B4|C3 E3 C4 C5',80)}</p>`,
quiz:[{q:'A bass note with no figure means…',o:['a root-position triad (5/3)','a first inversion','a 7th chord'],a:0},
 {q:'6/4 under a bass note means…',o:['second inversion','first inversion','root position with an added 6th'],a:0},
 {q:'A sharp sign on its own under a bass note means…',o:['raise the 3rd above the bass','raise the bass note','raise the 6th'],a:0},
 {q:'4/2 means…',o:['a 7th chord in third inversion (7th in the bass)','a second-inversion triad','a 7th chord in first inversion'],a:0}],
yt:[['Figured bass explained','figured bass explained'],['How to realise a figured bass','how to realize figured bass']]},

{id:'g-nct',level:'pro',icon:'✨',title:'Non-Chord Notes & Suspensions',sum:'Passing, auxiliary, appoggiatura, échappée, anticipation, pedal — and the 4–3, 7–6, 9–8 suspensions.',
body:`<p>Melodies contain notes that are <b>not</b> part of the chord underneath. Naming them is a staple of analysis questions, and using them makes your harmony flow.</p>
<h3>Passing & auxiliary notes</h3><ul><li><b>Passing note</b>: fills the gap between two chord notes by step, in the same direction (C–D–E over C major). Accented if on the beat.</li><li><b>Auxiliary (neighbour) note</b>: steps away and back to the same note (E–F–E).</li></ul><p>${ps('Passing note','E4 F4 G4:2',100)} ${ps('Auxiliary note','E4 F4 E4:2',100)}</p>
<h3>Leaning & escaping notes</h3><ul><li><b>Appoggiatura</b>: leapt to on a strong beat, resolves by step (usually down) — expressive, "leaning".</li><li><b>Échappée (escape note)</b>: steps away, then leaps the other way to a chord note.</li><li><b>Anticipation</b>: arrives early — a note of the next chord sounded before the chord changes.</li><li><b>Pedal</b>: a held (usually bass) note while harmonies change above it.</li></ul><p>${ps('Appoggiatura','C4 F4 E4:2',90)} ${ps('Échappée','E4 F4 C4:2',90)}</p>
<h3>Suspensions</h3><p>Three stages: <b>preparation</b> (a consonant chord note), <b>suspension</b> (the same note held into the next chord, where it clashes, on a strong beat) and <b>resolution</b> (falls by step). Named by intervals above the bass: <b>4–3, 7–6, 9–8</b> — and the bass suspension <b>2–3</b>.</p>
<p>${pp('4–3 suspension over V','C3 G3 E4 C5|G2 G3 D4 C5|G2 G3 D4 B4',60)}</p>
<div class="tip">💡 Chains of 7–6 suspensions over a falling bass are a hallmark of Baroque music.</div>`,
quiz:[{q:'A note that moves by step between two different chord notes in the same direction is…',o:['a passing note','an auxiliary note','an échappée'],a:0},
 {q:'The three stages of a suspension are…',o:['preparation, suspension, resolution','approach, leap, return','root, third, fifth'],a:0},
 {q:'An appoggiatura is usually…',o:['accented, approached by leap and resolved by step','unaccented and approached by step','held over from the previous chord'],a:0}],
yt:[['Non-chord tones explained','non chord tones explained'],['Suspensions 4-3 7-6 9-8','suspensions 4-3 7-6 9-8 harmony']]},

{id:'g-chromatic',level:'pro',icon:'🌈',title:'Chromatic Chords: Neapolitan, Augmented 6ths & Diminished 7ths',sum:'The colourful chords of Grades 7–8 and how they resolve.',
body:`<p>Chromatic chords borrow notes from outside the key for colour and drama. All of these usually lead to <b>V</b> (often via Ic).</p>
<h3>The Neapolitan 6th (♭IIb)</h3><p>A major chord on the flattened 2nd degree, usually in first inversion. In C: D♭–F–A♭ with F in the bass.</p><p>${pp('N6 – V – I in C minor','F3 Ab3 Db4 F4|G2 G3 B3 D4|C3 G3 C4 Eb4',70)}</p>
<h3>Augmented 6th chords</h3><p>Built on the flattened 6th (♭6) in the bass, with the sharpened 4th (♯4) above — an augmented 6th that opens outwards to the octave on the dominant.</p>
<table><tr><th>Type</th><th>Notes (in C)</th><th>Hear it</th></tr>
<tr><td>Italian</td><td>A♭ – C – F♯</td><td>${pp('Play','Ab2 C4 F#4 C5|G2 B3 G4 D5',70)}</td></tr>
<tr><td>French</td><td>A♭ – C – D – F♯</td><td>${pp('Play','Ab2 C4 D4 F#4|G2 B3 D4 G4',70)}</td></tr>
<tr><td>German</td><td>A♭ – C – E♭ – F♯</td><td>${pp('Play','Ab2 C4 Eb4 F#4|G2 C4 E4 G4|G2 B3 D4 G4',70)}</td></tr></table>
<p>The German 6th contains a perfect 5th above the bass, so it usually resolves to <b>Ic</b> first, to avoid consecutive 5ths.</p>
<h3>Diminished 7th</h3><p>Stacked minor 3rds on the leading note (vii°7): B–D–F–A♭ in C. Because it divides the octave equally, there are only <b>three</b> different diminished 7ths — each can resolve into four keys. Composers use them as pivots for sudden modulations.</p><p>${pp('vii°7 – I (C minor)','B2 F3 Ab3 D4|C3 Eb3 G3 C4',70)}</p>
<h3>Secondary dominants</h3><p>The dominant of a chord other than I, e.g. V7 of V (D–F♯–A–C in C major) → G. See the lesson on secondary dominants for more.</p>`,
quiz:[{q:'The Neapolitan 6th in C is built on…',o:['D♭ (♭II), in first inversion','D (ii), in root position','A♭ (♭VI)'],a:0},
 {q:'Which augmented 6th chord contains a perfect 5th above the bass?',o:['German','Italian','French'],a:0,ex:'A♭–E♭ — so it often resolves via Ic.'},
 {q:'How many different diminished 7th chords are there (counting enharmonic spellings as one)?',o:['3','4','12'],a:0}],
yt:[['Neapolitan sixth chord','neapolitan sixth chord explained'],['Augmented sixth chords','augmented sixth chords italian french german']]},

{id:'g-modulate',level:'pro',icon:'🧭',title:'Spotting Modulations in a Score',sum:'Related keys, tell-tale accidentals, pivot chords and how to answer analysis questions.',
body:`<p>Analysis questions often ask "to which key has the music modulated in bars x–y?". Use three clues: <b>accidentals</b>, <b>cadences</b> and <b>related keys</b>.</p>
<h3>Related keys</h3><p>A piece usually moves to a key next door on the circle of fifths: the <b>dominant</b>, <b>subdominant</b>, <b>relative minor/major</b>, or the relatives of the dominant and subdominant. From C major: G major, F major, A minor, E minor and D minor.</p>
<h3>Tell-tale accidentals</h3><table><tr><th>New accidental (from C major)</th><th>Likely new key</th></tr>
<tr><td>F♯ (raised 4th)</td><td>G major — the dominant</td></tr><tr><td>B♭ (lowered 7th)</td><td>F major — the subdominant</td></tr>
<tr><td>G♯ (raised 5th)</td><td>A minor — its leading note</td></tr><tr><td>D♯ (raised 2nd)</td><td>E minor — its leading note</td></tr><tr><td>C♯ (raised tonic)</td><td>D minor — its leading note</td></tr></table>
<h3>Confirm with a cadence</h3><p>A modulation is only real when a cadence confirms it — usually V(7)–I in the new key.</p><p>${pp('C major → G major via pivot (Am = ii of G)','C3 G3 E4 C5|A2 A3 E4 C5|D3 A3 F#4 C5|G2 B3 D4 B4',80)}</p>
<h3>Pivot chords</h3><p>A chord that belongs to both keys (A minor is vi in C and ii in G) smooths the change. In analysis, label it with both Roman numerals.</p>`,
quiz:[{q:'In C major, F♯ keeps appearing and leads to a G major chord. The music has modulated to…',o:['G major (the dominant)','F major','E minor'],a:0},
 {q:'The relative minor of E♭ major is…',o:['C minor','G minor','E♭ minor'],a:0},
 {q:'A pivot chord is…',o:['a chord that belongs to both the old key and the new key','the first chord of a piece','any chromatic chord'],a:0}],
yt:[['How to identify modulations','how to identify modulation in music'],['Pivot chord modulation','pivot chord modulation explained']]},

{id:'g-melody',level:'pro',icon:'✍️',title:'Composing a Melody for an Instrument',sum:'Phrases, motifs, cadence points, climax, range and performance directions — what earns the marks.',
body:`<p>Composition questions ask you to write a melody (often 8 bars) for a named instrument, sometimes continuing a given opening. Examiners reward <b>shape, logic and style</b>, not clever tricks.</p>
<h3>Structure: question and answer</h3><p>Two 4-bar phrases. The first (<b>antecedent</b>) ends on an "open" note — 2, 5 or 7 of the scale (an imperfect-cadence feel). The second (<b>consequent</b>) ends on the tonic with a long note on a strong beat.</p>
<p>${ps('8-bar example','C4 E4 G4 E4 F4:.5 E4:.5 D4 B3 C4 E4 G4 C5 B4:2 G4:2 A4 F4 G4 E4 F4:.5 E4:.5 D4 F4 E4 D4 C4 B3 C4:4',140)}</p>
<h3>Motif and development</h3><ul><li>Re-use the rhythm of bar 1 later — it gives unity.</li><li>Develop it: <b>sequence</b> (repeat higher or lower), <b>inversion</b>, change the intervals while keeping the rhythm.</li><li>Balance repetition with something new (often in bars 5–6).</li></ul>
<h3>Shape</h3><ul><li>Mostly <b>stepwise</b> with a few leaps. After a big leap, move by step in the <b>opposite</b> direction.</li><li>One clear <b>climax</b> (highest note), usually in the second half.</li><li>Leading note rises to the tonic; avoid augmented intervals.</li></ul>
<h3>Write for the instrument</h3><table><tr><th>Instrument</th><th>Safe range</th></tr><tr><td>Violin</td><td>G3 – E6</td></tr><tr><td>Flute</td><td>C4 – C7</td></tr><tr><td>Oboe</td><td>B♭3 – G6</td></tr><tr><td>Cello</td><td>C2 – A4 (bass/tenor clef)</td></tr><tr><td>Clarinet in B♭</td><td>written E3 – C6</td></tr><tr><td>Trumpet in B♭</td><td>written F♯3 – C6</td></tr></table>
<h3>Performance directions</h3><p>Always add a <b>tempo</b> (e.g. Andante), <b>dynamics</b>, <b>phrase marks</b> and some articulation (bowing for strings, breath marks for wind). They are part of the mark.</p>
<p><a class="btn primary" href="#/exams/compose">✍️ Open the Melody Workshop</a></p>`,
quiz:[{q:'In an 8-bar melody, the first phrase usually ends with an open cadence point at…',o:['bar 4','bar 1','bar 7'],a:0},
 {q:'After a large leap the melody should usually…',o:['move by step in the opposite direction','leap again in the same direction','repeat the same note'],a:0},
 {q:'What should you add to a composition for the exam?',o:['Tempo, dynamics and phrasing marks','Chord symbols only','Fingering numbers'],a:0}],
yt:[['How to compose a melody (theory exam)','how to compose a melody grade 5 6 music theory'],['Melody writing tips','melody writing tips classical']]},

{id:'g-baroque',level:'pro',icon:'🏛️',title:'Baroque Two-Part Writing & Chorale Style',sum:'Grade 7–8 style: two-part counterpoint, walking basses, sequences and Bach-style chorales.',
body:`<p>Grades 7 and 8 ask you to complete passages in a historical style — typically a Baroque two-part texture (melody + bass) or a Bach-style chorale.</p>
<h3>Two-part counterpoint</h3><ul><li>Favour <b>3rds, 6ths and 10ths</b> between the parts; use perfect intervals mainly at the start and at cadences.</li><li>Prefer <b>contrary motion</b>; never consecutive perfect 5ths or octaves.</li><li>Treat dissonance carefully: as passing notes, or as prepared <b>suspensions</b>.</li><li>Let the parts take turns being active (when one moves in quavers, the other holds).</li></ul>
<p>${pp('Two-part in 3rds and 6ths','C3 E4|D3 F4|E3 G4|F3 A4|G3 B4|C3 C5',90)}</p>
<h3>Baroque fingerprints</h3><ul><li><b>Sequences</b> — a pattern repeated step by step (often round the circle of fifths).</li><li><b>Walking bass</b> in steady quavers or crotchets.</li><li><b>Chains of suspensions</b> (7–6, 4–3) over a falling bass.</li><li>Cadences decorated with a trill and a 4–3 suspension.</li></ul>
<p>${pp('Circle-of-fifths sequence','C3 E4 G4|F2 A3 F4|B2 D4 F4|E2 G#3 E4|A2 C4 E4|D3 F4 A4|G2 B3 D4|C3 C4 E4',100)}</p>
<h3>Chorale harmonisation (Bach style)</h3><ul><li>One chord per crotchet beat; a pause (fermata) marks each phrase end with a cadence.</li><li>Quaver passing notes in the inner parts keep the texture moving.</li><li>Cadences: V(7)–I, with the 7th falling and the leading note rising.</li></ul>`,
quiz:[{q:'In two-part writing, the most useful intervals between the parts are…',o:['3rds, 6ths and 10ths','4ths and 5ths','2nds and 7ths'],a:0},
 {q:'A chain of 7–6 suspensions over a falling bass is typical of…',o:['Baroque style','minimalism','jazz'],a:0},
 {q:'A walking bass mostly moves in…',o:['steady quavers or crotchets','long held notes','rests'],a:0}],
yt:[['Baroque two-part counterpoint','baroque two part counterpoint writing'],['Bach chorale harmonisation','how to harmonize a bach chorale']]},

{id:'g-analysis',level:'pro',icon:'🔍',title:'Score Analysis: The Exam Checklist',sum:'Score order, transposing instruments, clefs, texture, style periods — answering analysis questions.',
body:`<p>Every Grade 5–8 paper includes questions on a printed extract. Work through this checklist and few questions will surprise you.</p>
<h3>1. Orchestral score order (top to bottom)</h3><p><b>Woodwind</b> (flute, oboe, clarinet, bassoon) → <b>Brass</b> (horn, trumpet, trombone, tuba) → <b>Percussion</b> (timpani…) → <b>Harp / piano</b> → <b>Strings</b> (violin I, violin II, viola, cello, double bass).</p>
<h3>2. Transposing instruments</h3><table><tr><th>Instrument</th><th>Sounds…</th></tr><tr><td>Clarinet / trumpet in B♭</td><td>a major 2nd lower than written</td></tr><tr><td>Clarinet in A</td><td>a minor 3rd lower</td></tr><tr><td>Horn in F, cor anglais</td><td>a perfect 5th lower</td></tr><tr><td>Piccolo</td><td>an octave higher</td></tr><tr><td>Double bass, guitar</td><td>an octave lower</td></tr></table>
<h3>3. Clefs</h3><p>Viola reads the <b>alto</b> clef; cello, bassoon and trombone use the <b>tenor</b> clef for high passages.</p>
<h3>4. Typical questions</h3><ul><li>Name the key, and any modulations.</li><li>Identify chords (with Roman numerals and inversion) and cadences.</li><li>Name non-chord notes, ornaments and intervals between marked notes.</li><li>Find a sequence, an imitation, a pedal, a syncopation.</li><li>Explain terms and signs; describe texture (homophonic, polyphonic, monophonic).</li><li>Rewrite a passage at concert pitch or in another clef.</li></ul>
<h3>5. Style periods</h3><ul><li><b>Baroque</b> (c.1600–1750): figured bass, sequences, ornaments, terraced dynamics.</li><li><b>Classical</b> (c.1750–1820): balanced phrases, Alberti bass, clear cadences.</li><li><b>Romantic</b> (c.1820–1900): chromatic harmony, wide dynamics, rubato.</li><li><b>20th century</b>: extended chords, modes, irregular metres.</li></ul>`,
quiz:[{q:'In a standard orchestral score, which family is printed at the top?',o:['Woodwind','Strings','Brass'],a:0},
 {q:'A horn in F sounds…',o:['a perfect 5th lower than written','a major 2nd lower than written','exactly as written'],a:0},
 {q:'Which instrument normally reads the alto clef?',o:['Viola','Cello','Oboe'],a:0}],
yt:[['How to analyse a score','how to analyse a music score'],['Orchestral score order','orchestral score order instruments']]},

{id:'g-ornaments',level:'pro',icon:'🎀',title:'Ornaments, Terms & Signs (Grades 4–8)',sum:'Trills, turns, mordents, acciaccaturas and appoggiaturas — and the Italian, French and German words you must know.',
body:`<p>Ornaments decorate a note. Exams ask you to name them and sometimes write them out.</p>
<h3>The main ornaments</h3><table><tr><th>Ornament</th><th>How it's played</th><th>Hear it (on D)</th></tr>
<tr><td>Trill (tr)</td><td>Rapid alternation with the note above</td><td>${ps('Play','E5:.25 D5:.25 E5:.25 D5:.25 E5:.25 D5:.25 E5:.25 D5:.25 C5:2',100)}</td></tr>
<tr><td>Upper mordent</td><td>Main note – note above – main note, quickly</td><td>${ps('Play','D5:.25 E5:.25 D5:1.5',90)}</td></tr>
<tr><td>Lower mordent</td><td>Main note – note below – main note</td><td>${ps('Play','D5:.25 C5:.25 D5:1.5',90)}</td></tr>
<tr><td>Turn</td><td>Note above – main – note below – main</td><td>${ps('Play','E5:.25 D5:.25 C#5:.25 D5:1.25',90)}</td></tr>
<tr><td>Acciaccatura</td><td>A crushed grace note, as quick as possible</td><td>${ps('Play','C#5:.12 D5:1.88',90)}</td></tr>
<tr><td>Appoggiatura</td><td>A leaning note taking (usually) half the main note's value</td><td>${ps('Play','E5:1 D5:1',90)}</td></tr></table>
<h3>French & German terms (Grade 5+)</h3><table><tr><th>French</th><th>German</th><th>Meaning</th></tr>
<tr><td>lent</td><td>langsam</td><td>slow</td></tr><tr><td>vite</td><td>schnell</td><td>fast</td></tr><tr><td>doux</td><td>süß</td><td>sweet, soft</td></tr>
<tr><td>très</td><td>sehr</td><td>very</td></tr><tr><td>avec</td><td>mit</td><td>with</td></tr><tr><td>sans</td><td>ohne</td><td>without</td></tr><tr><td>un peu</td><td>etwas</td><td>a little</td></tr>
<tr><td>en dehors</td><td>hervortretend</td><td>bring out (the melody)</td></tr><tr><td>cédez</td><td>zurückhaltend</td><td>hold back</td></tr></table>
<p>The full list of Italian terms for each grade is on the grade pages in <a href="#/exams">🎓 Exams</a>.</p>`,
quiz:[{q:'A trill alternates…',o:['the written note with the note above','the written note with the note below','two notes an octave apart'],a:0},
 {q:'An acciaccatura is…',o:['a very quick crushed note before the main note','a leaning note taking half the value','a long held note'],a:0},
 {q:'The German word "langsam" means…',o:['slow','loud','with'],a:0}],
yt:[['Musical ornaments explained','musical ornaments trill mordent turn explained'],['Acciaccatura vs appoggiatura','acciaccatura vs appoggiatura']]}
);

/* ---------- glossary: [term, meaning, grade] ---------- */
const TERMS=[
 ['allegro','fast, lively',1],['andante','at a walking pace',1],['adagio','slow',1],['lento','slow',1],['moderato','at a moderate speed',1],['allegretto','fairly quick (slower than allegro)',1],
 ['piano (p)','soft',1],['forte (f)','loud',1],['mezzo piano (mp)','moderately soft',1],['mezzo forte (mf)','moderately loud',1],['pianissimo (pp)','very soft',1],['fortissimo (ff)','very loud',1],
 ['crescendo (cresc.)','gradually getting louder',1],['diminuendo (dim.)','gradually getting softer',1],['decrescendo','gradually getting softer',1],['ritardando (rit.)','gradually getting slower',1],['rallentando (rall.)','gradually getting slower',1],
 ['accelerando (accel.)','gradually getting faster',1],['a tempo','back to the original speed',1],['legato','smoothly',1],['staccato','short, detached',1],['da capo (D.C.)','repeat from the beginning',1],['fine','the end',1],['cantabile','in a singing style',1],
 ['dal segno (D.S.)','repeat from the sign',2],['al fine','to the end',2],['poco','a little',2],['molto','very, much',2],['più','more',2],['meno','less',2],['ma non troppo','but not too much',2],['con moto','with movement',2],
 ['dolce','sweetly',2],['grave','very slow, solemn',2],['largo','slow and stately',2],['presto','very fast',2],['vivace','lively, quick',2],['sforzando (sf / sfz)','forced, strongly accented',2],['fortepiano (fp)','loud, then immediately soft',2],['tenuto','held, sustained',2],
 ['allargando','broadening (getting slower and usually louder)',3],['espressivo','expressively',3],['leggiero','lightly',3],['maestoso','majestically',3],['mesto','sadly',3],['scherzando','playfully, joking',3],['tranquillo','calmly',3],['sostenuto','sustained',3],
 ['ritenuto (rit.)','held back (slower at once)',3],['rubato','with some freedom of time',3],['simile','in the same way',3],['sempre','always',3],['subito','suddenly',3],['senza','without',3],['tempo primo (tempo I)','at the first speed',3],
 ['agitato','agitated',4],['animato','animated, lively',4],['con forza','with force',4],['deciso','with determination',4],['delicato','delicately',4],['energico','energetically',4],['giocoso','playfully, merrily',4],['grazioso','gracefully',4],
 ['largamente','broadly',4],['pesante','heavily',4],['sotto voce','in an undertone, quietly',4],['tre corde','release the soft pedal (three strings)',4],['una corda','use the soft pedal (one string)',4],['morendo','dying away',4],['smorzando','dying away',4],
 ['affettuoso','tenderly',5],['alla marcia','in the style of a march',5],['ad libitum (ad lib.)','at choice, freely',5],['attacca','go straight on to the next section',5],['calando','getting softer and slower',5],['niente','nothing',5],['perdendosi','dying away',5],['stringendo','pressing on, getting faster',5],
 ['lent (Fr.)','slow',5],['vite (Fr.)','fast',5],['doux (Fr.)','sweet, soft',5],['très (Fr.)','very',5],['langsam (Ger.)','slow',5],['schnell (Ger.)','fast',5],['mit (Ger.)','with',5],['ohne (Ger.)','without',5],['etwas (Ger.)','somewhat, a little',5],['sehr (Ger.)','very',5],
 ['à la corde (Fr.)','bowing on the string',6],['sul ponticello','bow near the bridge',6],['sul tasto','bow over the fingerboard',6],['col legno','play with the wood of the bow',6],['divisi (div.)','divided — split between players',6],['con sordino','with mute',6],['senza sordino','without mute',6],
 ['quasi','almost, as if',6],['l\'istesso tempo','at the same speed',6],['tempo giusto','in strict time',6],['bewegt (Ger.)','with movement',7],['ruhig (Ger.)','calm',7],['zart (Ger.)','tender, delicate',7],['cédez (Fr.)','hold back, slow down',7],['retenu (Fr.)','held back',7],
 ['en dehors (Fr.)','bring out (prominently)',8],['innig (Ger.)','heartfelt, intimate',8],['lebhaft (Ger.)','lively',8],['mässig (Ger.)','at a moderate speed',8],['sehnsuchtsvoll (Ger.)','longingly',8]
];

/* ---------- question banks (multiple choice facts) ---------- */
const FACTS={
 instruments:[
  {q:'Which of these is a transposing instrument?',o:['Clarinet in B♭','Violin','Flute','Oboe'],a:0},
  {q:'Which instrument normally reads the alto clef?',o:['Viola','Cello','Double bass','Trumpet'],a:0},
  {q:'Which instrument belongs to the woodwind family?',o:['Bassoon','Trombone','Timpani','Harp'],a:0},
  {q:'Which brass instrument uses a slide to change pitch?',o:['Trombone','Horn','Trumpet','Tuba'],a:0},
  {q:'Which of these is a double-reed instrument?',o:['Oboe','Clarinet','Flute','Saxophone'],a:0},
  {q:'Which instrument can play “pizzicato”?',o:['Cello','Oboe','Trumpet','Piccolo'],a:0},
  {q:'Which instrument sounds an octave higher than written?',o:['Piccolo','Double bass','Bassoon','Viola'],a:0},
  {q:'Which instrument sounds an octave lower than written?',o:['Double bass','Piccolo','Glockenspiel','Violin'],a:0},
  {q:'The timpani belong to which family?',o:['Percussion','Brass','Woodwind','Strings'],a:0},
  {q:'Which string instrument is the lowest?',o:['Double bass','Cello','Viola','Violin'],a:0},
  {q:'“Con sordino” on a brass or string part means…',o:['with a mute','without a mute','with the bow','very loud'],a:0},
  {q:'Which instrument has pedals that change the pitch of its strings?',o:['Harp','Piano','Guitar','Cello'],a:0},
  {q:'A horn in F sounds…',o:['a perfect 5th lower than written','a major 2nd lower than written','an octave higher','as written'],a:0},
  {q:'Which instrument often uses the tenor clef for high passages?',o:['Cello','Violin','Flute','Viola'],a:0}],
 ornaments:[
  {q:'An ornament played as: main note, note above, main note (quickly) is…',o:['an upper mordent','a lower mordent','a turn','a trill'],a:0},
  {q:'An ornament played as: note above, main note, note below, main note is…',o:['a turn','an upper mordent','an acciaccatura','an appoggiatura'],a:0},
  {q:'A rapid alternation between the written note and the note above is…',o:['a trill','a turn','a mordent','an arpeggio'],a:0},
  {q:'A very short “crushed” grace note before the main note is…',o:['an acciaccatura','an appoggiatura','a trill','a turn'],a:0},
  {q:'A “leaning” grace note that takes part of the main note’s value is…',o:['an appoggiatura','an acciaccatura','a mordent','a trill'],a:0},
  {q:'A wavy vertical line before a chord means…',o:['spread (arpeggiate) the chord','play it twice','play it staccato','trill the top note'],a:0}],
 analysis:[
  {q:'Music with one melody and chordal accompaniment has a texture that is…',o:['homophonic','monophonic','polyphonic','heterophonic'],a:0},
  {q:'Several independent melodic lines at once is called…',o:['polyphony (counterpoint)','homophony','monophony','unison'],a:0},
  {q:'A musical pattern repeated at a higher or lower pitch is…',o:['a sequence','a pedal','an ostinato','an inversion'],a:0},
  {q:'A short pattern repeated persistently throughout a passage is…',o:['an ostinato','a cadenza','a coda','a sequence'],a:0},
  {q:'A held or repeated bass note under changing harmonies is…',o:['a pedal','a drone of the treble','a suspension','an anticipation'],a:0},
  {q:'Binary form is usually labelled…',o:['AB','ABA','ABACA','A A’ A’’'],a:0},
  {q:'Ternary form is…',o:['ABA','AB','ABACA','through-composed'],a:0},
  {q:'Rondo form is…',o:['ABACA (a recurring main theme)','AB','ABA','theme and variations'],a:0},
  {q:'The three main sections of sonata form are…',o:['exposition, development, recapitulation','verse, chorus, bridge','minuet, trio, minuet','prelude, fugue, coda'],a:0},
  {q:'An Alberti bass is typical of which period?',o:['Classical','Baroque','Renaissance','Minimalist'],a:0},
  {q:'Figured bass and terraced dynamics are typical of which period?',o:['Baroque','Classical','Romantic','20th century'],a:0},
  {q:'A passage where a melody is imitated by another part entering later is…',o:['imitation','syncopation','augmentation','a cadence'],a:0},
  {q:'Augmentation means a theme is played…',o:['with longer note values','with shorter note values','upside down','backwards'],a:0},
  {q:'A free, virtuosic solo passage near the end of a concerto movement is a…',o:['cadenza','coda','codetta','ritornello'],a:0},
  {q:'Placing accents on weak beats or off-beats is…',o:['syncopation','rubato','hemiola','augmentation'],a:0},
  {q:'Two bars of 3/4 felt as one bar of 3/2 is called…',o:['a hemiola','a pedal','a sequence','an anacrusis'],a:0}]
};

/* ---------- what each grade covers (summary in our own words) ---------- */
const GRADE_INFO={
 1:{t:'First steps',c:'#3ee69a',pts:['Note values from semibreve to semiquaver, dots and ties','2/4, 3/4 and 4/4 time; adding bar-lines and rests','Treble and bass clef note names (with one ledger line)','C, G, D and F major: scales, key signatures, degrees','Intervals by number above the tonic','Tonic triads; basic Italian terms and signs'],lessons:['staff','note-values','time-sig','accidentals','major-scale','dynamics']},
 2:{t:'Building blocks',c:'#4ade80',pts:['2/2, 3/2, 4/2 and 3/8 time; triplets','Two ledger lines','Major keys up to 3 sharps/flats; A, E and D minor (harmonic & melodic)','Intervals by number in major keys','Tonic triads in root position','More Italian terms'],lessons:['minor-scales','circle','chords-intro','rhythm2']},
 3:{t:'Into compound time',c:'#22d3ee',pts:['Compound time: 6/8, 9/8, 12/8; demisemiquavers','Major and minor keys up to 4 sharps/flats','Technical names of scale degrees','Intervals with quality (major, minor, perfect) above the tonic','Transposition by an octave','Grouping notes and rests correctly'],lessons:['intervals','rhythm2','triads','circle']},
 4:{t:'Wider horizons',c:'#60a5fa',pts:['Alto clef; double sharps and flats; breves','Keys up to 5 sharps/flats; chromatic scale','All intervals including augmented and diminished','Chords I, II, IV, V in root position','Ornaments; orchestral instruments','Irregular groups (duplets etc.)'],lessons:['intervals','triads','g-ornaments','arranging']},
 5:{t:'The gateway grade',c:'#818cf8',pts:['Tenor clef; all keys up to 7 sharps/flats','Irregular time signatures (5/4, 7/8, 5/8)','Compound intervals','Chords I, II, IV, V in a, b and c positions; cadences','Transposing instruments; open and short score','Italian, French and German terms'],lessons:['g5-review','cadences','triads','arranging','g-ornaments']},
 6:{t:'Four-part harmony',c:'#c084fc',pts:['SATB harmony: completing parts, cadences, inversions and 6/4 chords','Figured bass: reading and realising','Non-chord notes and suspensions','Composing a melody for an instrument','Score analysis: chords, keys, terms, instruments'],lessons:['g-satb','g-errors','g-sixfour','g-figured','g-nct','g-melody','voice-leading']},
 7:{t:'Style & chromatic harmony',c:'#f472b6',pts:['Chromatic chords: Neapolitan, augmented 6ths, diminished 7ths','Secondary dominants and modulation','Baroque two-part writing and chorale style','Detailed analysis of scores'],lessons:['g-chromatic','g-baroque','secondary','g-modulate','counterpoint']},
 8:{t:'Mastery',c:'#ff7a45',pts:['Advanced chromatic harmony and modulation','Completing passages in Baroque, Classical and Romantic styles','Advanced figured bass and keyboard textures','In-depth analysis of form, style and orchestration'],lessons:['g-analysis','g-chromatic','form','modulation','g-baroque']}
};
