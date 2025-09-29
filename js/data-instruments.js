/* =========================================================
   INSTRUMENTS — tuning, practical lessons, tips, songs
   level keys: basic / inter / adv
   ========================================================= */
const GUITAR_CHORDS={
  'C':[-1,3,2,0,1,0],'D':[-1,-1,0,2,3,2],'E':[0,2,2,1,0,0],'G':[3,2,0,0,0,3],'A':[-1,0,2,2,2,0],'F':[1,3,3,2,1,1],
  'Am':[-1,0,2,2,1,0],'Em':[0,2,2,0,0,0],'Dm':[-1,-1,0,2,3,1],'Bm':[-1,2,4,4,3,2],'F#m':[2,4,4,2,2,2],'Bb':[-1,1,3,3,3,1],
  'E7':[0,2,0,1,0,0],'A7':[-1,0,2,0,2,0],'D7':[-1,-1,0,2,1,2],'G7':[3,2,0,0,0,1],'C7':[-1,3,2,3,1,0],'B7':[-1,2,1,2,0,2],
  'Cmaj7':[-1,3,2,0,0,0],'Fmaj7':[-1,-1,3,2,1,0],'Am7':[-1,0,2,0,1,0],'Em7':[0,2,2,0,3,0],'Dm7':[-1,-1,0,2,1,1],'Gmaj7':[3,2,0,0,0,2],
  'Dsus2':[-1,-1,0,2,3,0],'Dsus4':[-1,-1,0,2,3,3],'Asus2':[-1,0,2,2,0,0],'Asus4':[-1,0,2,2,3,0],'Cadd9':[-1,3,2,0,3,0],'E5':[0,2,2,-1,-1,-1],'A5':[-1,0,2,2,-1,-1],'G5':[3,5,5,-1,-1,-1]
};
const UKE_CHORDS={
  'C':[0,0,0,3],'G':[0,2,3,2],'F':[2,0,1,0],'Am':[2,0,0,0],'D':[2,2,2,0],'A':[2,1,0,0],'Em':[0,4,3,2],'Dm':[2,2,1,0],'Bb':[3,2,1,1],'E':[4,4,4,2],
  'C7':[0,0,0,1],'G7':[0,2,1,2],'A7':[0,1,0,0],'D7':[2,2,2,3],'E7':[1,2,0,2],'Am7':[0,0,0,0],'Cmaj7':[0,0,0,2],'Fmaj7':[2,4,1,3],'Bm':[4,2,2,2],'Gm':[0,2,3,1]
};
const STRUM_PATTERNS=[['All down-strums','D-D-D-D-'],['Straight eighths','DUDUDUDU'],['Folk / campfire','D-DU-UDU'],['Pop push','D-D-UDU-'],['Reggae off-beat','-U-U-U-U'],['Rock gallop','D-DUD-DU'],['Waltz (3/4)','D-DUDU']];
const RUDIMENTS=[['Single stroke roll','R L R L R L R L','Alternate hands evenly. The foundation of everything.'],['Double stroke roll','R R L L R R L L','Two strokes per hand — use a controlled rebound.'],
  ['Single paradiddle','R L R R L R L L','Great for moving around the kit and building grooves.'],['Flam','lR rL lR rL','A quiet grace note just before the main stroke.'],
  ['Drag (ruff)','llR rrL llR rrL','Two quick grace notes before the main stroke.'],['Five-stroke roll','R R L L R  L L R R L','Two doubles then an accent.'],['Double paradiddle','R L R L R R L R L R L L','Great for 6/8 and triplet feels.']];
const VOICE_TYPES=[['Soprano','C4 – A5','Highest female voice'],['Mezzo-soprano','A3 – F5','Middle female voice'],['Alto / Contralto','F3 – D5','Lowest female voice'],['Countertenor','G3 – D5','Male voice in alto range'],['Tenor','C3 – A4','Highest common male voice'],['Baritone','A2 – F4','Most common male voice'],['Bass','E2 – E4','Lowest male voice']];

const INSTRUMENTS=[
{id:'piano',name:'Piano & Keyboard',icon:'🎹',sound:'piano',color:'#8b5cf6',family:'Keyboard',
 desc:'The best instrument for learning theory — every note laid out in front of you. Covers melody, harmony and bass at once.',
 tuning:{strings:[['A4 (440 Hz)',69],['Middle C',60],['C major chord',null]],
  html:`<p>Acoustic pianos are tuned by a <b>professional piano technician</b> — don't try it yourself; it needs special tools and can damage pins or strings.</p>
  <ul><li>Tune an acoustic piano <b>1–2 times a year</b>, and after moving it.</li><li>Keep it away from radiators, windows and air-conditioners. Aim for <b>40–50% humidity</b>; big humidity swings are the #1 cause of tuning drift.</li><li>Each middle/high note has <b>2–3 strings</b> ("unisons"). A "honky-tonk" wobbly sound means unisons are out.</li><li>Digital pianos and keyboards <b>never need tuning</b>. Some let you change master tuning (e.g. to A=442) to match other instruments.</li><li>When playing with others, they tune <b>to the piano</b> — it can't adjust.</li></ul>`},
 levels:{
  basic:[{t:'Posture & hand position',d:'Sit at the front half of the bench, elbows level with the keys, feet flat. Curve your fingers as if holding a ball. Fingers are numbered 1 (thumb) to 5 (pinky) on both hands.'},
   {t:'Find the notes',d:'Learn all C, F and G keys using the black-key groups. Play every C on the piano from bottom to top, then every F.'},
   {t:'Five-finger position',d:'Right hand thumb on Middle C, fingers 1-2-3-4-5 on C D E F G. Play up and down slowly. Then left hand pinky on C3 (5-4-3-2-1).'},
   {t:'Your first melodies',d:'"Mary Had a Little Lamb" and "Ode to Joy" fit in five-finger position. Use Songs → Melody Practice and follow the gold keys.'},
   {t:'First chords (left hand)',d:'Play C (C-E-G), F (C-F-A) and G (B-D-G) with the left hand using fingers 5-3-1. These inversions keep your hand still.'},
   {t:'Hands together',d:'Hold a left-hand chord while the right hand plays a melody. Start with one chord per bar, very slowly.'}],
  inter:[{t:'Major scales — 2 octaves',d:'C major fingering RH: 1-2-3, thumb under, 1-2-3-4, thumb under… LH: 5-4-3-2-1, 3 over… Learn C, G, D, F with a metronome at 60 BPM, 4 notes per click.'},
   {t:'Arpeggios',d:'Broken chords over 2 octaves: C-E-G-C with RH 1-2-3, thumb under to 1. Builds hand stretch and fluency.'},
   {t:'Pedalling',d:'Right (sustain) pedal: "legato pedalling" — press the new chord, THEN lift and quickly re-press the pedal. Prevents blurring.'},
   {t:'Accompaniment patterns',d:'Alberti bass (1-5-3-5), broken octaves, "oom-pah" (bass note then chord), and pop arpeggio patterns (1-5-8-10).'},
   {t:'Sight-reading daily',d:'Read 2–3 easy new pieces a day without stopping. Look ahead, keep the beat, ignore small mistakes.'},
   {t:'Lead sheets',d:'Play from a melody + chord symbols: RH melody, LH chord roots or shells. The skill behind playing pop songs and jazz standards.'}],
  adv:[{t:'All 12 major & minor scales',d:'Hands together, 4 octaves, contrary motion, in 3rds and 6ths. Aim for 120 BPM in 16th notes.'},
   {t:'Voicings & reharmonisation',d:'Rootless jazz voicings, drop-2, upper structures. Reharmonise simple songs with secondary dominants and tritone subs.'},
   {t:'Classical technique',d:'Hanon and Czerny for evenness, Chopin études for advanced challenges, trills, octaves and voicing a melody over accompaniment (weight the top finger).'},
   {t:'Improvisation',d:'Blues in all keys, ii–V–I licks, modal vamps, playing over chord changes with a guide-tone line.'},
   {t:'Repertoire & performance',d:'Prepare a programme from different eras (Baroque → contemporary). Record full run-throughs; practise performing under pressure.'}]},
 tips:['Practise hands separately first, then together slowly.','Relax your wrists — tension is the enemy of speed.','Use the same fingering every time; write it in the music.','Listen to recordings of pieces you learn.','A weighted 88-key keyboard is ideal for learning; 61 keys is a minimum.'],
 mistakes:['Flat, collapsed fingers','Looking at hands constantly — learn to feel the black-key groups','Holding the sustain pedal down the whole time','Speeding up on easy parts and slowing on hard ones'],
 routine:[[5,'Five-finger warm-up & scales'],[5,'Arpeggios / chord inversions'],[15,'Current piece — hardest section first'],[5,'Sight-reading'],[5,'Play for fun / improvise']],
 yt:[['Piano for absolute beginners','piano lesson absolute beginners first lesson'],['Proper piano hand position','piano hand position posture beginners'],['How to use the sustain pedal','how to use sustain pedal piano legato pedaling'],['Piano scales fingering','piano scale fingering explained'],['Playing from lead sheets','how to play piano from lead sheet chords']],
 songs:[['Heart and Soul','basic'],['Chopsticks','basic'],['Ode to Joy','basic'],['Imagine – John Lennon','basic'],['Let It Be – The Beatles','basic'],['Prelude in C – J.S. Bach','inter'],['Für Elise – Beethoven','inter'],['River Flows in You – Yiruma','inter'],['Gymnopédie No.1 – Satie','inter'],['Moonlight Sonata 1st mvt – Beethoven','inter'],['Comptine d’un autre été – Yann Tiersen','inter'],['Someone Like You – Adele','inter'],['Clair de Lune – Debussy','adv'],['Maple Leaf Rag – Scott Joplin','adv'],['Nocturne Op.9 No.2 – Chopin','adv'],['Rhapsody in Blue (solo) – Gershwin','adv']]},

{id:'guitar',name:'Guitar',icon:'🎸',sound:'guitar',color:'#f59e0b',family:'Strings (plucked)',
 desc:'Acoustic or electric — the most popular instrument for songwriting, accompaniment and solos.',
 strings:[40,45,50,55,59,64],chords:'guitar',
 tuning:{strings:[['6 · Low E (E2)',40],['5 · A (A2)',45],['4 · D (D3)',50],['3 · G (G3)',55],['2 · B (B3)',59],['1 · High E (E4)',64]],
  alts:[['Drop D','D2 A2 D3 G3 B3 E4'],['Half-step down (E♭)','Eb2 Ab2 Db3 Gb3 Bb3 Eb4'],['Open G','D2 G2 D3 G3 B3 D4'],['Open D','D2 A2 D3 F#3 A3 D4'],['DADGAD','D2 A2 D3 G3 A3 D4']],
  html:`<p>Standard tuning, thickest to thinnest: <b>E A D G B E</b> — "<i>Eddie Ate Dynamite, Good Bye Eddie</i>".</p>
  <h3>Method 1 — use a tuner</h3><p>Open the <a href="#/tools/tuner">Tuner</a> (microphone), pluck one string, and turn the peg until the needle is centred and green. Clip-on tuners work great in noisy rooms.</p>
  <h3>Method 2 — relative "5th fret" tuning</h3><ol><li>Tune the low E to a reference (button below).</li><li>Press the low E at the <b>5th fret</b> → that's A. Tune the open A string to match.</li><li>A string 5th fret → tune open D.</li><li>D string 5th fret → tune open G.</li><li>G string <b>4th fret</b> → tune open B (the odd one!).</li><li>B string 5th fret → tune open high E.</li></ol>
  <h3>Method 3 — harmonics</h3><p>Lightly touch (don't press) right above the 5th-fret wire on one string and the 7th-fret wire on the next. The two chiming notes should match — listen for the "wah-wah" beats to slow down and disappear.</p>
  <h3>Tuning tips</h3><ul><li><b>Always tune UP to the note.</b> If you're sharp, go below and come back up — the gears hold better.</li><li>New strings stretch: gently pull each string away from the fretboard and retune several times.</li><li>Temperature changes (taking it outside, stage lights) detune guitars — check before every session.</li><li><b>Intonation check:</b> compare the 12th-fret harmonic with the 12th-fret fretted note. If the fretted note is sharp, the saddle needs moving back (a guitar tech can do this).</li><li>Change strings every 2–3 months if you play regularly — old strings sound dull and won't stay in tune.</li></ul>`},
 levels:{
  basic:[{t:'Holding the guitar & pick',d:'Sit upright, guitar body on your right leg (left for classical). Hold the pick between thumb and the side of your index finger, little tip showing.'},
   {t:'Fretting cleanly',d:'Press with fingertips just behind the fret wire (not on top). Thumb behind the neck. Short nails on the fretting hand!'},
   {t:'First chords: Em, Am, C, G, D',d:'Learn one shape at a time from the chord charts. Strum each slowly and pick each string to check it rings clearly.'},
   {t:'Chord changes — the one-minute drill',d:'Pick two chords (e.g. G and C). Count how many clean changes you can make in 60 seconds. Write it down and beat it tomorrow.'},
   {t:'Strumming patterns',d:'Keep your strumming arm moving down-up constantly like a pendulum; only touch the strings when the pattern says so. Start with all down-strums.'},
   {t:'Play your first songs',d:'2–4 chord songs: "Horse with No Name" (Em–D6/9), "Knockin’ on Heaven’s Door" (G D Am / G D C), "Stand By Me" (G Em C D).'}],
  inter:[{t:'The F barre chord',d:'Lay your index finger flat across all 6 strings at fret 1, roll it slightly onto its bony side. Then move the E-shape and A-shape barres anywhere for every major and minor chord.'},
   {t:'Minor pentatonic box 1',d:'A minor pentatonic at the 5th fret — the most-used solo shape in rock and blues. Use the fretboard below with "Minor pentatonic" on A.'},
   {t:'Lead techniques',d:'Hammer-ons, pull-offs, slides, bends (bend up to the pitch of the next fret 2 frets up) and vibrato.'},
   {t:'Power chords & palm muting',d:'Root + 5th (E5, A5, G5). Rest the side of your picking hand lightly on the strings by the bridge for a chunky muted sound.'},
   {t:'Fingerpicking',d:'Thumb plays bass strings (6-5-4), index/middle/ring play G-B-E. Travis picking: thumb alternates bass notes steadily while fingers pick melody.'},
   {t:'Learn the notes on the neck',d:'Learn the notes on the low E and A strings — they let you find any barre chord. Octave shapes help find the rest.'}],
  adv:[{t:'CAGED system',d:'Every chord can be played in 5 shapes (C, A, G, E, D) up the neck. Connect them to see the whole fretboard as one map.'},
   {t:'Modes & arpeggios across the neck',d:'Play all 7 modes and 3-notes-per-string patterns. Arpeggiate chords through changes (target chord tones).'},
   {t:'Speed & precision',d:'Alternate picking, economy picking, legato and sweep picking. Use a metronome, increase 5 BPM at a time.'},
   {t:'Jazz & extended chords',d:'Drop-2 and drop-3 voicings, shell chords (root-3-7), chord melody arranging.'},
   {t:'Tone & gear',d:'Understand pickups, amp EQ, overdrive vs distortion, delay & reverb. Your fingers make most of the tone!'}]},
 tips:['Practise chord changes more than single chords.','Keep a regular strumming motion even when not hitting strings.','Fingertips will hurt for 2–3 weeks — short, frequent sessions build calluses.','Use a capo to play songs in any key with easy shapes.','Lower action (string height) makes playing much easier — ask a guitar tech for a setup.'],
 mistakes:['Pressing too hard (causes sharp notes and fatigue)','Muting strings accidentally with the palm of the fretting hand','Stopping the strumming hand during chord changes','Never tuning before playing'],
 routine:[[5,'Tune up & finger stretches'],[5,'One-minute chord-change drills'],[5,'Strumming / picking patterns with metronome'],[10,'Song practice'],[5,'Scales / improvise over a backing track']],
 yt:[['Guitar lesson 1 — absolute beginners','beginner guitar lesson 1 first chords'],['How to tune a guitar','how to tune a guitar standard tuning'],['Strumming patterns for beginners','guitar strumming patterns beginners'],['How to play barre chords','how to play barre chords guitar'],['Minor pentatonic scale guitar','minor pentatonic scale guitar lesson'],['CAGED system explained','caged system guitar explained']],
 songs:[['A Horse with No Name – America','basic'],['Knockin’ on Heaven’s Door – Bob Dylan','basic'],['Stand By Me – Ben E. King','basic'],['Riptide – Vance Joy','basic'],['Smoke on the Water riff – Deep Purple','basic'],['Seven Nation Army riff – The White Stripes','basic'],['Wonderwall – Oasis','inter'],['Wish You Were Here – Pink Floyd','inter'],['Blackbird – The Beatles','inter'],['Romanza (Spanish Romance)','inter'],['Sweet Home Chicago (12-bar blues)','inter'],['Stairway to Heaven intro – Led Zeppelin','inter'],['Little Wing – Jimi Hendrix','adv'],['Hotel California solo – Eagles','adv'],['Classical Gas – Mason Williams','adv'],['Asturias – Albéniz','adv']]},

{id:'bass',name:'Bass Guitar',icon:'🎸',sound:'bass',color:'#ef4444',family:'Strings (plucked)',
 desc:'The bridge between rhythm and harmony — lock in with the drums and outline the chords.',
 strings:[28,33,38,43],
 tuning:{strings:[['4 · E (E1)',28],['3 · A (A1)',33],['2 · D (D2)',38],['1 · G (G2)',43]],alts:[['Drop D','D1 A1 D2 G2'],['5-string (low B)','B0 E1 A1 D2 G2'],['Half-step down','Eb1 Ab1 Db2 Gb2']],
  html:`<p>Standard 4-string bass is tuned <b>E A D G</b> — the same as the lowest four guitar strings, but one octave lower.</p>
  <ul><li>Use the <a href="#/tools/tuner">Tuner</a>. Pluck firmly but let the note ring — the low E (41 Hz) takes a moment for tuners to read. Tuning with the 12th-fret harmonic (one octave up) is often easier to detect.</li>
  <li><b>Relative tuning:</b> 5th fret of E = open A; 5th of A = open D; 5th of D = open G.</li><li><b>Harmonics:</b> 5th-fret harmonic of one string = 7th-fret harmonic of the next.</li><li>Tune <b>up</b> to the pitch; bass strings are heavy and settle slowly, so recheck after a minute.</li><li>Bass strings last longer than guitar strings but get dull — many players like that "vintage thump" though!</li></ul>`},
 levels:{
  basic:[{t:'Plucking technique',d:'Alternate index and middle fingers ("walking" fingers). Rest your thumb on the pickup or the E string. Pluck through the string so it rests on the next one.'},
   {t:'Fretting & one-finger-per-fret',d:'Assign one finger per fret across 4 frets. Keep fingers close to the strings.'},
   {t:'Root notes',d:'Play just the root of each chord in time with the drums — 8th notes on the root is the backbone of rock and pop.'},
   {t:'Lock in with the kick drum',d:'Use the drum machine: play a note every time the kick drum plays. Bass + kick = the groove.'},
   {t:'Muting',d:'Lift your fretting finger slightly to stop a note; use your plucking hand to rest on strings you aren’t playing.'}],
  inter:[{t:'Root–5th–octave patterns',d:'Root, 5th (2 frets up, one string over), octave (2 frets up, two strings over). Works for almost any major or minor chord.'},
   {t:'Walking bass',d:'Quarter-note lines connecting chords: chord tones on beat 1, approach notes (a semitone above or below the next root) on beat 4.'},
   {t:'Major & minor scales',d:'Learn one-octave shapes, then two octaves across the neck.'},
   {t:'Pick playing',d:'For punk and rock: alternate down-up picking for an aggressive, even attack.'},
   {t:'Ghost notes & dynamics',d:'Muted "dead" notes add percussive groove — essential for funk.'}],
  adv:[{t:'Slap & pop',d:'Thumb strikes the low strings (slap) at the end of the neck; index finger snaps the high strings (pop). Practise slowly for an even sound.'},
   {t:'Chord tones through changes',d:'Arpeggiate 7th chords through jazz standards; build melodic fills.'},
   {t:'Odd meters & syncopation',d:'Grooves in 5/4 and 7/8; 16th-note funk syncopation; locking with complex drum parts.'},
   {t:'Soloing & tapping',d:'Two-hand tapping, chordal bass, harmonics and melodic soloing.'}]},
 tips:['Your job is time and feel — a simple line played perfectly in time beats a busy one.','Listen to the kick drum and the chord changes.','Use a metronome on beats 2 and 4 to feel the groove.','Keep notes the right length — when a note stops is as important as when it starts.'],
 mistakes:['Overplaying','Letting open strings ring into the next chord','Rushing the beat','Plucking too hard (thin, harsh tone)'],
 routine:[[5,'Finger warm-up — chromatic one-finger-per-fret'],[5,'Scales & arpeggios'],[10,'Groove with drum machine'],[10,'Songs'],[5,'Walking bass or slap practice']],
 yt:[['Bass lesson for beginners','bass guitar lesson for beginners first lesson'],['How to tune a bass','how to tune bass guitar'],['Root fifth octave bass','root fifth octave bass lines'],['Walking bass lines','walking bass line lesson'],['Slap bass for beginners','slap bass beginners lesson']],
 songs:[['Seven Nation Army – The White Stripes','basic'],['Another One Bites the Dust – Queen','basic'],['Stand By Me – Ben E. King','basic'],['Come Together – The Beatles','basic'],['Billie Jean – Michael Jackson','inter'],['Feel Good Inc. – Gorillaz','inter'],['Money – Pink Floyd (7/4)','inter'],['Under Pressure – Queen & David Bowie','inter'],['Hysteria – Muse','adv'],['Higher Ground – Red Hot Chili Peppers','adv'],['Teen Town – Weather Report','adv']]},

{id:'ukulele',name:'Ukulele',icon:'🪕',sound:'guitar',color:'#10b981',family:'Strings (plucked)',
 desc:'Small, cheerful and the fastest way to start playing songs with chords — 4 nylon strings.',
 strings:[67,60,64,69],chords:'ukulele',
 tuning:{strings:[['4 · G (G4)',67],['3 · C (C4)',60],['2 · E (E4)',64],['1 · A (A4)',69]],alts:[['Low-G tuning','G3 C4 E4 A4'],['Baritone (DGBE)','D3 G3 B3 E4'],['D tuning (old style)','A4 D4 F#4 B4']],
  html:`<p>Standard tuning is <b>G C E A</b> — "<i>My Dog Has Fleas</i>" (sing it on G-C-E-A). The G string is <b>higher</b> than the C next to it — called <b>re-entrant</b> tuning; it gives the uke its bright, sparkly sound.</p>
  <ul><li>Use the <a href="#/tools/tuner">Tuner</a> or a clip-on tuner.</li><li><b>Relative:</b> C string 4th fret = open E; E string 5th fret = open A; E string 3rd fret = open G (exactly the same pitch in standard re-entrant tuning).</li>
  <li>New nylon strings stretch for <b>1–2 weeks</b> — expect to retune constantly at first. Gently stretching them speeds this up.</li><li>Tune up to the note, not down.</li><li>Cheap ukes often have poor intonation; a setup or better strings (e.g. fluorocarbon) helps a lot.</li></ul>`},
 levels:{
  basic:[{t:'Holding the uke',d:'Cradle it against your chest with your strumming forearm; the left hand supports the neck lightly. Strum with your index finger nail (down) and pad (up) over where the neck meets the body.'},
   {t:'First chords: C, Am, F, G',d:'C is one finger! Then Am (one finger), F (two), G (three). With these four chords you can play hundreds of songs.'},
   {t:'Down-up strumming',d:'Steady D-D-D-D first, then the "island strum" D-DU-UDU.'},
   {t:'Chord changes',d:'Practise C → Am → F → G in a loop, 4 strums each, then 2 strums each.'},
   {t:'First songs',d:'"Riptide" (Am G C), "I’m Yours" (C G Am F), "Somewhere Over the Rainbow".'}],
  inter:[{t:'More chords',d:'D, Em, Bb, E7, and 7th chords. Learn the moveable barre shapes (Bb shape).'},
   {t:'Fingerpicking',d:'Thumb on G and C strings, index on E, middle on A. Try arpeggio patterns T-I-M-I.'},
   {t:'Chunking (percussive strum)',d:'Mute the strings with the strumming hand’s palm right after a strum for a "chuck" sound — adds groove.'},
   {t:'Melody & tabs',d:'Read uke tablature: 4 lines = strings, numbers = frets.'}],
  adv:[{t:'Chord melody',d:'Arrange songs so the melody sits on top of each chord shape — solo uke arrangements.'},
   {t:'Advanced strums',d:'Triplet strum, fan strum, split stroke, roll strums.'},
   {t:'Up the neck',d:'Inversions of chords up the neck; campanella style (letting notes on different strings ring like bells).'}]},
 tips:['Keep your strumming wrist loose.','Strum over the end of the fretboard for a warmer sound.','Concert or tenor size is easier for adult hands than soprano.','A capo works on ukulele too.'],
 mistakes:['Strumming with the whole arm instead of wrist','Pressing too hard so chords go sharp','Not retuning new strings'],
 routine:[[3,'Tune & warm up fingers'],[7,'Chord change drills'],[10,'Strumming patterns + songs'],[5,'Fingerpicking']],
 yt:[['Ukulele first lesson','ukulele first lesson beginners'],['How to tune a ukulele','how to tune a ukulele gcea'],['Ukulele strumming patterns','ukulele strumming patterns beginners'],['Ukulele fingerpicking','ukulele fingerpicking beginners']],
 songs:[['Riptide – Vance Joy','basic'],['I’m Yours – Jason Mraz','basic'],['Count On Me – Bruno Mars','basic'],['Somewhere Over the Rainbow – Israel Kamakawiwo’ole','basic'],['Can’t Help Falling in Love – Elvis Presley','basic'],['Hey Soul Sister – Train','inter'],['Ho Hey – The Lumineers','inter'],['Let It Be (chord melody)','inter'],['While My Guitar Gently Weeps – Jake Shimabukuro','adv']]},

{id:'violin',name:'Violin',icon:'🎻',sound:'violin',color:'#ec4899',family:'Strings (bowed)',
 desc:'Expressive and singing — no frets, so your ear guides your fingers. The same skills apply to viola and cello.',
 strings:[55,62,69,76],fretless:true,
 tuning:{strings:[['G (G3)',55],['D (D4)',62],['A (A4)',69],['E (E5)',76]],alts:[['Viola (C G D A)','C3 G3 D4 A4'],['Cello (C G D A)','C2 G2 D3 A3'],['Fiddle "cross" tuning AEAE','A3 E4 A4 E5']],
  html:`<p>The violin's strings are tuned in <b>perfect 5ths</b>: <b>G D A E</b> (lowest to highest). Viola is C G D A; cello is C G D A an octave below viola.</p>
  <ol><li><b>Tune the A first</b> to a reference (button below, or the oboe in an orchestra).</li><li>Tune D, then G, then E, each by playing it <b>together with the A</b> (double-stop) and listening for a pure, ringing perfect 5th — no "wah-wah" beats.</li></ol>
  <ul><li><b>Fine tuners</b> (small screws on the tailpiece) for small adjustments.</li><li><b>Pegs</b> for big ones: turn while <b>pushing the peg in</b> towards the scroll so it doesn't slip. Go slowly — strings snap!</li><li>Check the <b>bridge</b> after tuning: it should stand straight. Tuning pulls it forward; gently ease it back upright.</li><li>Use the <a href="#/tools/tuner">Tuner</a> while learning, but train your ear with double-stops.</li></ul>`},
 levels:{
  basic:[{t:'Holding violin & bow',d:'Violin rests on your left collarbone, jaw on the chin rest, scroll pointing slightly left. Bow hold: bent thumb opposite middle finger, pinky curved on top of the stick.'},
   {t:'Open strings & straight bowing',d:'Bow halfway between the bridge and fingerboard, parallel to the bridge. Long, even whole bows on each open string — use a mirror.'},
   {t:'First finger patterns',d:'On the A string: 1st finger = B, 2nd = C♯ (high 2), 3rd = D. Use finger tapes at first. Play the D major scale on D and A strings.'},
   {t:'Simple tunes',d:'"Twinkle Twinkle" (Suzuki Book 1), "Ode to Joy", "Mary Had a Little Lamb" in D major.'},
   {t:'Rhythm bowing',d:'Short détaché strokes in the middle of the bow; rhythms like "Pepperoni Pizza".'}],
  inter:[{t:'Shifting to 3rd position',d:'Slide the whole hand lightly; arrive with the guide finger. Practise slow glissandos to train distances.'},
   {t:'Vibrato',d:'Rock the finger from the wrist (or arm) on a stable note. Start slowly and evenly with a metronome, rhythm-based.'},
   {t:'Bow strokes',d:'Legato, staccato, martelé, spiccato (off-the-string bouncing), hooked bowings.'},
   {t:'Scales & intonation',d:'2-octave scales with a drone note (play a reference drone on the tonic) to hear intonation precisely.'},
   {t:'Double stops',d:'Two strings at once — great for intonation training (perfect 5ths, 6ths, 3rds).'}],
  adv:[{t:'High positions',d:'5th–7th positions and beyond, thumb placement for upper positions.'},
   {t:'Advanced techniques',d:'Harmonics, left-hand pizzicato, ricochet, sautillé, chords, fast shifting.'},
   {t:'Concert repertoire',d:'Bach Partitas, Mozart concertos, Bruch, Mendelssohn; fiddle styles (Irish, bluegrass) or modern electric violin.'}]},
 tips:['Practise with a drone to train intonation.','Rosin the bow lightly a few times a week.','Loosen the bow hair after every session.','Short daily practice is crucial — muscle memory for pitch takes repetition.','Record yourself — intonation errors are easier to hear on playback.'],
 mistakes:['Tight bow hold and raised shoulders','Bowing crooked (not parallel to the bridge)','Collapsing the left wrist against the neck','Squeezing the violin with the jaw'],
 routine:[[5,'Open-string long bows'],[5,'Scales with drone'],[5,'Technique (vibrato, shifting, bow strokes)'],[12,'Repertoire'],[3,'Play something you love']],
 yt:[['Violin first lesson','violin first lesson absolute beginner'],['How to tune a violin','how to tune a violin pegs fine tuners'],['Violin bow hold','violin bow hold tutorial'],['Violin vibrato lesson','violin vibrato lesson'],['Violin intonation tips','violin intonation drone practice']],
 songs:[['Twinkle Twinkle Variations (Suzuki)','basic'],['Ode to Joy','basic'],['Minuet in G – Bach/Petzold','basic'],['Ashokan Farewell – Jay Ungar','inter'],['Canon in D – Pachelbel','inter'],['Crystallize – Lindsey Stirling','inter'],['Méditation from Thaïs – Massenet','adv'],['Czardas – Monti','adv'],['The Devil Went Down to Georgia (fiddle)','adv']]},

{id:'drums',name:'Drums & Percussion',icon:'🥁',sound:'piano',color:'#06b6d4',family:'Percussion',
 desc:'The heartbeat of the band — timing, groove and dynamics. Learn on a kit, practice pad, or even pillows!',
 drums:true,
 tuning:{strings:[['Floor tom (≈G2)',43],['Low rack tom (≈C3)',48],['High rack tom (≈E3)',52],['Snare (≈A3)',57]],
  html:`<p>Drums are tuned by adjusting <b>tension rods</b> around each head. A well-tuned kit sounds musical and much more professional.</p>
  <ol><li><b>Finger-tight first:</b> tighten each rod by hand until it just touches the hoop.</li><li><b>Star pattern:</b> tighten in a criss-cross pattern (like wheel nuts), half or quarter turns at a time, so the head stays even.</li><li><b>Even the pitch:</b> tap lightly about 2–3 cm in front of each rod; adjust each rod until every spot sounds the same pitch.</li><li><b>Seat the head:</b> press firmly on the centre of a new head, then re-tune.</li><li><b>Resonant (bottom) head</b>: same pitch or slightly higher than the batter (top) head for longer sustain; lower for a pitch "drop".</li></ol>
  <h3>Typical settings</h3><ul><li><b>Kick:</b> low, just past wrinkle-free; a pillow inside controls boom.</li><li><b>Snare:</b> medium-high and crisp; adjust the snare wires (strainer) until tight but not choked.</li><li><b>Toms:</b> tune them in intervals — e.g. a 4th or 3rd apart (try the reference notes below).</li><li><b>Jazz:</b> tune higher and more open. <b>Rock:</b> lower and punchier.</li><li>Use gel pads or O-rings to control overtones instead of over-tightening.</li></ul>`},
 levels:{
  basic:[{t:'Grip & stroke',d:'Matched grip: hold sticks a third of the way up, fulcrum between thumb and index finger. Let the stick rebound — don’t bury it into the head.'},
   {t:'Counting & the metronome',d:'Count "1 & 2 & 3 & 4 &" out loud. Play quarter notes then eighth notes on a pad with the metronome.'},
   {t:'Your first rock beat',d:'Hi-hat 8th notes, kick on 1 and 3, snare on 2 and 4. Build it limb by limb; use the Drum Machine preset "Basic rock".'},
   {t:'Rudiments',d:'Single stroke roll, double stroke roll and paradiddle — see the rudiments list below.'},
   {t:'Simple fills',d:'4 sixteenth notes on the snare, then on the toms, then end with a crash on beat 1.'}],
  inter:[{t:'Kick variations & syncopation',d:'Add kick drums on the "&" of beats; 16th-note hi-hats.'},
   {t:'Dynamics & ghost notes',d:'Very quiet snare notes between backbeats — the secret to funk grooves.'},
   {t:'Shuffle & swing',d:'Triplet-based grooves: blues shuffle, jazz ride pattern "ding, ding-a-ding".'},
   {t:'Reading drum notation',d:'Each line/space = a drum; x-noteheads = cymbals.'},
   {t:'Playing with songs',d:'Play along to recordings; learn song structures and fills that set up sections.'}],
  adv:[{t:'Independence',d:'Ostinatos with feet while hands play different rhythms; jazz comping on snare and kick.'},
   {t:'Odd meters & polyrhythms',d:'Grooves in 5/4, 7/8; 3-over-2 and 4-over-3 across the kit.'},
   {t:'Linear grooves & double bass',d:'No two limbs hit together; double-kick patterns for metal.'},
   {t:'Styles',d:'Latin (songo, samba, bossa nova), Afrobeat, drum & bass, gospel chops.'}]},
 tips:['Wear hearing protection — always.','Play to a metronome most of the time.','Relaxed grip = more speed and endurance.','Practise quietly on a pad to improve control.','Groove and consistency beat flashy fills.'],
 mistakes:['Gripping too tight','Rushing fills','Hitting cymbals too hard (they crack)','Ignoring the hi-hat foot'],
 routine:[[5,'Rudiments on a pad'],[5,'Groove with metronome'],[10,'Songs / play-along'],[5,'Fills & transitions'],[5,'Independence or reading']],
 yt:[['Drum lesson 1 — beginners','first drum lesson beginners rock beat'],['How to tune drums','how to tune drums beginners'],['Drum rudiments for beginners','essential drum rudiments beginners'],['Ghost notes drums','ghost notes drum lesson'],['Shuffle beat lesson','shuffle drum beat lesson']],
 songs:[['We Will Rock You – Queen','basic'],['Back in Black – AC/DC','basic'],['Seven Nation Army – The White Stripes','basic'],['Billie Jean – Michael Jackson','basic'],['Smells Like Teen Spirit – Nirvana','inter'],['Come Together – The Beatles','inter'],['When the Levee Breaks – Led Zeppelin','inter'],['Rosanna (half-time shuffle) – Toto','adv'],['Tom Sawyer – Rush','adv'],['Take Five (5/4) – Dave Brubeck','adv']]},

{id:'voice',name:'Singing & Voice',icon:'🎤',sound:'piano',color:'#a855f7',family:'Voice',
 desc:'The instrument you always carry. Breath support, pitch accuracy and healthy technique.',
 voice:true,
 tuning:{strings:[['C4 reference',60],['A3 reference',57],['G3 reference',55]],
  html:`<p>For singers, "tuning" means <b>pitch accuracy</b> — hearing a note and matching it exactly. Almost everyone can learn to sing in tune; it's a skill, not a gift.</p>
  <ul><li>Use <b>Pitch Match</b> (below) — it listens through your microphone and shows if you're sharp or flat.</li><li>Play a note, <b>hum it first</b>, then sing on "ah". Humming helps you feel the pitch.</li><li>Singing <b>flat</b> is usually from low energy or poor breath support — lift the soft palate and support the breath.</li><li>Singing <b>sharp</b> often comes from tension — relax the jaw and neck.</li><li>Practise with a <b>drone</b>: hold the tonic on the piano and sing scales over it.</li><li>Record yourself and compare to the reference.</li></ul>`},
 levels:{
  basic:[{t:'Posture',d:'Stand tall, feet hip-width, knees soft, shoulders relaxed and down, head balanced (not pushed forward).'},
   {t:'Breathing',d:'Breathe low into your belly and ribs (diaphragmatic breathing) — shoulders don’t rise. Exercise: inhale 4 counts, hiss out "sss" for 8, then 12, then 16 counts.'},
   {t:'Warm-ups',d:'Lip trills (brrr), humming, sirens (slide low → high → low). Use the warm-up player below.'},
   {t:'Pitch matching',d:'Match single notes with the Pitch Match tool. Then 3-note patterns.'},
   {t:'Find your range',d:'Sing down to your lowest comfortable note and up to your highest. Compare with the voice-type table.'}],
  inter:[{t:'Registers & the "break"',d:'Chest voice (low), head voice (high), and mix in between. Smooth the break with sirens and "ng" slides.'},
   {t:'Vowels & resonance',d:'Pure, tall vowels (ah, eh, ee, oh, oo). Lift the soft palate as if starting a yawn.'},
   {t:'Breath support for phrases',d:'Plan breaths in songs; keep the ribs expanded as you sing.'},
   {t:'Sight-singing',d:'Use solfège (Do Re Mi) to sing melodies from notation.'},
   {t:'Harmony singing',d:'Sing a 3rd above or below a melody; ear training intervals help!'}],
  adv:[{t:'Belting safely',d:'Bright, forward resonance with strong support — never pushing from the throat. Work with a teacher.'},
   {t:'Agility & runs',d:'Pentatonic runs slowly on "ah", gradually faster. Precision over speed.'},
   {t:'Vibrato & styles',d:'Natural vibrato from relaxed support; style choices for classical, pop, jazz, R&B, musical theatre.'},
   {t:'Performance',d:'Mic technique, storytelling, stage presence and managing nerves.'}]},
 tips:['Hydrate — drink water through the day (it takes hours to reach your vocal folds).','Warm up every time; cool down with gentle humming.','Rest your voice if it feels hoarse; never sing through pain.','Avoid shouting and whispering — both strain the voice.','Sleep matters for your voice.'],
 mistakes:['Breathing high into the shoulders','Pushing louder to reach high notes','Singing without warming up','Tense jaw, tongue or neck'],
 routine:[[5,'Breathing exercises'],[5,'Warm-ups: lip trills, sirens, 5-note scales'],[5,'Pitch matching / ear training'],[12,'Song practice'],[3,'Cool-down humming']],
 yt:[['Singing lessons for beginners','singing lesson for beginners breathing posture'],['Vocal warm up routine','10 minute vocal warm up'],['How to sing in tune','how to sing in tune pitch'],['Mixed voice exercises','mixed voice singing exercises'],['Find your vocal range','how to find your vocal range']],
 songs:[['Happy Birthday','basic'],['Amazing Grace','basic'],['Let It Be – The Beatles','basic'],['Stand By Me – Ben E. King','basic'],['Hallelujah – Leonard Cohen','inter'],['Perfect – Ed Sheeran','inter'],['Someone Like You – Adele','inter'],['Hello – Adele','adv'],['Bohemian Rhapsody – Queen','adv'],['Shallow – Lady Gaga & Bradley Cooper','adv']]},

{id:'flute',name:'Flute & Wind',icon:'🪈',sound:'flute',color:'#22d3ee',family:'Woodwind',
 desc:'Bright, agile and lyrical. Breath control and embouchure are the keys — the same principles help with recorder, clarinet and sax.',
 tuning:{strings:[['A4 (440)',69],['B♭4 (band tuning)',70],['F4',65]],
  html:`<p>A flute is tuned by moving the <b>headjoint</b>:</p><ul><li><b>Pull it out</b> slightly → pitch goes <b>flatter</b> (lower).</li><li><b>Push it in</b> → pitch goes <b>sharper</b> (higher).</li></ul>
  <ol><li><b>Warm up first</b> (2–3 minutes). Wind instruments go sharper as they warm up.</li><li>Play a steady, medium-loud <b>A4</b> (orchestra) or <b>B♭4</b> (band) into the <a href="#/tools/tuner">Tuner</a>.</li><li>Adjust the headjoint a few millimetres at a time.</li><li>Check a low note and a high note too.</li></ol>
  <ul><li>Your <b>embouchure</b> changes pitch: rolling the flute in or blowing more downward makes it flatter; rolling out makes it sharper.</li><li>Playing <b>loud</b> tends to go sharp; <b>soft</b> tends to go flat — compensate with air direction.</li><li>Cold rooms make wind instruments flat.</li><li>Clarinet/sax: tune by moving the barrel / mouthpiece.</li></ul>`},
 levels:{
  basic:[{t:'Headjoint only',d:'Start with just the headjoint. Cover the hole halfway with your lower lip, make a small "pooh" opening, and blow across like on a bottle.'},
   {t:'Assembly & holding',d:'Twist (don’t push) joints together. Flute rests on the base of the left index finger, right thumb under, chin rest against the chin.'},
   {t:'First notes: B, A, G',d:'Left hand only. Then add C and D. Play long tones — 4 slow beats each.'},
