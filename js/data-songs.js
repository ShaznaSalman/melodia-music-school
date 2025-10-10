/* =========================================================
   SONGS — melodies (public domain / traditional) and
   chord play-alongs. Notes: "Name[:beats]", r = rest
   ========================================================= */
const MELODIES=[
 {name:'Hot Cross Buns',lvl:'basic',tempo:100,info:'3 notes — perfect first song',n:'E4 D4 C4:2 E4 D4 C4:2 C4:.5 C4:.5 C4:.5 C4:.5 D4:.5 D4:.5 D4:.5 D4:.5 E4 D4 C4:2'},
 {name:'Mary Had a Little Lamb',lvl:'basic',tempo:110,info:'Traditional · 4 notes',n:'E4 D4 C4 D4 E4 E4 E4:2 D4 D4 D4:2 E4 G4 G4:2 E4 D4 C4 D4 E4 E4 E4 E4 D4 D4 E4 D4 C4:4'},
 {name:'Twinkle Twinkle Little Star',lvl:'basic',tempo:110,info:'Traditional · 6 notes',n:'C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2 G4 G4 F4 F4 E4 E4 D4:2 G4 G4 F4 F4 E4 E4 D4:2 C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2'},
 {name:'Ode to Joy',lvl:'basic',tempo:110,info:'Beethoven, Symphony No. 9',n:'E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4:1.5 D4:.5 D4:2 E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4:1.5 C4:.5 C4:2'},
 {name:'Frère Jacques',lvl:'basic',tempo:110,info:'Traditional French round',n:'C4 D4 E4 C4 C4 D4 E4 C4 E4 F4 G4:2 E4 F4 G4:2 G4:.5 A4:.5 G4:.5 F4:.5 E4 C4 G4:.5 A4:.5 G4:.5 F4:.5 E4 C4 C4 G3 C4:2 C4 G3 C4:2'},
 {name:'London Bridge',lvl:'basic',tempo:110,info:'Traditional',n:'G4:1.5 A4:.5 G4 F4 E4 F4 G4:2 D4 E4 F4:2 E4 F4 G4:2 G4:1.5 A4:.5 G4 F4 E4 F4 G4:2 D4:2 G4:2 E4 C4:3'},
 {name:'Jingle Bells (chorus)',lvl:'basic',tempo:120,info:'James Lord Pierpont, 1857',n:'E4 E4 E4:2 E4 E4 E4:2 E4 G4 C4:1.5 D4:.5 E4:4 F4 F4 F4:1.5 F4:.5 F4 E4 E4 E4:.5 E4:.5 E4 D4 D4 E4 D4:2 G4:2'},
 {name:'C Major Scale (2 octaves)',lvl:'basic',tempo:100,info:'Warm-up · use correct fingering',n:'C4:.5 D4:.5 E4:.5 F4:.5 G4:.5 A4:.5 B4:.5 C5:.5 D5:.5 E5:.5 F5:.5 G5:.5 A5:.5 B5:.5 C6:1 B5:.5 A5:.5 G5:.5 F5:.5 E5:.5 D5:.5 C5:.5 B4:.5 A4:.5 G4:.5 F4:.5 E4:.5 D4:.5 C4:1'},
 {name:'Row, Row, Row Your Boat',lvl:'basic',tempo:120,info:'Traditional round',n:'C4:1.5 C4:1.5 C4 D4:.5 E4:1.5 E4 D4:.5 E4 F4:.5 G4:3 C5:.5 C5:.5 C5:.5 G4:.5 G4:.5 G4:.5 E4:.5 E4:.5 E4:.5 C4:.5 C4:.5 C4:.5 G4 F4:.5 E4 D4:.5 C4:3'},
 {name:'Happy Birthday',lvl:'inter',tempo:100,info:'Big leaps · starts on a pickup',n:'G4:.75 G4:.25 A4 G4 C5 B4:2 G4:.75 G4:.25 A4 G4 D5 C5:2 G4:.75 G4:.25 G5 E5 C5 B4 A4:2 F5:.75 F5:.25 E5 C5 D5 C5:2'},
 {name:'Yankee Doodle',lvl:'inter',tempo:130,info:'Traditional',n:'C4 C4 D4 E4 C4 E4 D4 G3 C4 C4 D4 E4 C4:2 B3:2 C4 C4 D4 E4 F4 E4 D4 C4 B3 G3 A3 B3 C4:2 C4:2'},
 {name:'When the Saints Go Marching In',lvl:'inter',tempo:140,info:'Traditional spiritual',n:'C4 E4 F4 G4:4 C4 E4 F4 G4:4 C4 E4 F4 G4:2 E4:2 C4:2 E4:2 D4:4 E4 E4 D4 C4:3 C4 E4 G4:2 G4 F4:3 E4 F4 G4:2 E4:2 C4:2 D4:2 C4:4'},
 {name:'Amazing Grace',lvl:'inter',tempo:100,info:'Hymn, 3/4 time · key of G',n:'D4 G4:2 B4:.5 G4:.5 B4:2 A4 G4:2 E4 D4:2 D4 G4:2 B4:.5 G4:.5 B4:2 A4 D5:3 B4 D5:1.5 B4:.5 D5:.5 B4:.5 G4:2 D4 E4:1.5 G4:.5 G4:.5 E4:.5 D4:2 D4 G4:2 B4:.5 G4:.5 B4:2 A4 G4:3'},
 {name:'Auld Lang Syne',lvl:'inter',tempo:100,info:'Scottish traditional',n:'C4 F4:1.5 F4:.5 F4 A4 G4:1.5 F4:.5 G4 A4 F4:1.5 F4:.5 A4 C5 D5:3 D5 C5:1.5 A4:.5 A4 F4 G4:1.5 F4:.5 G4 A4 F4:1.5 D4:.5 D4 C4 F4:3'},
 {name:'Brahms’ Lullaby',lvl:'inter',tempo:100,info:'Johannes Brahms, 1868',n:'E4:.5 E4:.5 G4:2 E4:.5 E4:.5 G4:2 E4:.5 G4:.5 C5 B4:1.5 A4:.5 A4 G4 D4:.5 E4:.5 F4 D4 D4:.5 E4:.5 F4:2 D4:.5 F4:.5 B4 A4:.5 G4:.5 B4 C5:3'},
 {name:'Greensleeves',lvl:'inter',tempo:130,info:'English traditional · A minor',n:'A4 C5:2 D5 E5:1.5 F5:.5 E5 D5:2 B4 G4:1.5 A4:.5 B4 C5:2 A4 A4:1.5 G#4:.5 A4 B4:2 G#4 E4:2 A4 C5:2 D5 E5:1.5 F5:.5 E5 D5:2 B4 G4:1.5 A4:.5 B4 C5:1.5 B4:.5 A4 G#4:1.5 F#4:.5 G#4 A4:3'},
 {name:'Minuet in G',lvl:'inter',tempo:120,info:'Christian Petzold (Bach Notebook)',n:'D5 G4:.5 A4:.5 B4:.5 C5:.5 D5 G4 G4 E5 C5:.5 D5:.5 E5:.5 F#5:.5 G5 G4 G4 C5 D5:.5 C5:.5 B4:.5 A4:.5 B4 C5:.5 B4:.5 A4:.5 G4:.5 F#4 G4:.5 A4:.5 B4:.5 G4:.5 A4:3'},
 {name:'Canon in D (theme)',lvl:'inter',tempo:90,info:'Johann Pachelbel',n:'F#5:2 E5:2 D5:2 C#5:2 B4:2 A4:2 B4:2 C#5:2 D5:2 C#5:2 B4:2 A4:2 G4:2 F#4:2 G4:2 E4:2'},
 {name:'Morning Mood',lvl:'inter',tempo:110,info:'Edvard Grieg, Peer Gynt (simplified, in C)',n:'G4 E4 D4 C4 D4 E4 G4 E4 D4 C4 D4:.5 E4:.5 D4:.5 E4:.5 G4 E4 G4 A4 E4 A4 G4 E4 D4 C4:3'},
 {name:'Swan Lake (theme)',lvl:'adv',tempo:90,info:'Tchaikovsky · B minor',n:'F#5:3 B4:.5 C#5:.5 D5:.5 E5:.5 F#5:1.5 D5:.5 F#5:1.5 D5:.5 F#5:1.5 B4:.5 D5:.5 B4:.5 G4:.5 D5:.5 B4:3'},
 {name:'Für Elise (opening)',lvl:'adv',tempo:100,info:'Beethoven · both hands’ notes in one line',n:'E5:.5 D#5:.5 E5:.5 D#5:.5 E5:.5 B4:.5 D5:.5 C5:.5 A4:1 r:.5 C4:.5 E4:.5 A4:.5 B4:1 r:.5 E4:.5 G#4:.5 B4:.5 C5:1 r:.5 E4:.5 E5:.5 D#5:.5 E5:.5 D#5:.5 E5:.5 B4:.5 D5:.5 C5:.5 A4:1 r:.5 C4:.5 E4:.5 A4:.5 B4:1 r:.5 E4:.5 C5:.5 B4:.5 A4:2'},
 {name:'In the Hall of the Mountain King',lvl:'adv',tempo:120,info:'Grieg · chromatic',n:'A4:.5 B4:.5 C5:.5 D5:.5 E5:.5 C5:.5 E5:1 D#5:.5 B4:.5 D#5:1 D5:.5 A#4:.5 D5:1 A4:.5 B4:.5 C5:.5 D5:.5 E5:.5 C5:.5 E5:.5 A5:.5 G5:.5 E5:.5 C5:.5 E5:.5 G5:2'},
 {name:'Chromatic Scale (full)',lvl:'adv',tempo:110,info:'Finger technique',n:'C4:.5 C#4:.5 D4:.5 D#4:.5 E4:.5 F4:.5 F#4:.5 G4:.5 G#4:.5 A4:.5 A#4:.5 B4:.5 C5:.5 C#5:.5 D5:.5 D#5:.5 E5:.5 F5:.5 F#5:.5 G5:.5 G#5:.5 A5:.5 A#5:.5 B5:.5 C6:2'}
];

const PLAYALONGS=[
 {name:'Pop "Axis" — I V vi IV',key:'C',bpm:90,beats:4,bars:['C','G','Am','F','C','G','Am','F'],note:'Used in hundreds of hit songs. Great first strumming practice.'},
 {name:'Emotional — vi IV I V',key:'C',bpm:80,beats:4,bars:['Am','F','C','G','Am','F','C','G'],note:'The same chords as the Axis, starting on Am.'},
 {name:'50s Doo-wop — I vi IV V',key:'C',bpm:100,beats:4,bars:['C','Am','F','G','C','Am','F','G']},
 {name:'Folk in G',key:'G',bpm:100,beats:4,bars:['G','C','G','D','G','C','D','G'],note:'Classic campfire progression with three easy chords.'},
 {name:'Amazing Grace (trad.)',key:'G',bpm:100,beats:3,bars:['G','G','C','G','G','G','D','D','G','G','C','G','G','D','G','G'],note:'3/4 waltz time — strum D-DUDU.'},
 {name:'House of the Rising Sun (trad.)',key:'Am',bpm:110,beats:3,bars:['Am','C','D','F','Am','C','E','E','Am','C','D','F','Am','E','Am','E'],note:'Traditional folk song. Try fingerpicking arpeggios.'},
 {name:'12-bar Blues in A',key:'A',bpm:110,beats:4,bars:['A7','A7','A7','A7','D7','D7','A7','A7','E7','D7','A7','E7'],note:'Improvise over it with the A minor pentatonic or A blues scale.'},
 {name:'Canon progression in D',key:'D',bpm:80,beats:4,bars:['D','A','Bm','F#m','G','D','G','A'],note:'Pachelbel’s Canon — and countless pop songs since.'},
 {name:'Andalusian cadence',key:'Am',bpm:100,beats:4,bars:['Am','G','F','E','Am','G','F','E'],note:'Flamenco & rock flavour. Solo with A harmonic minor or Phrygian dominant on E.'},
 {name:'Rock I–♭VII–IV',key:'A',bpm:120,beats:4,bars:['A','G','D','A','A','G','D','A'],note:'Mixolydian rock sound.'},
 {name:'Jazz ii–V–I in C',key:'C',bpm:110,beats:4,bars:['Dm7','G7','Cmaj7','Cmaj7','Dm7','G7','Cmaj7','Am7'],note:'Target the 3rds and 7ths (guide tones).'},
 {name:'Dorian vamp (A Dorian)',key:'Am',bpm:95,beats:4,bars:['Am7','D','Am7','D','Am7','D','Am7','D'],note:'Funky minor groove — solo with A Dorian.'},
 {name:'Ukulele classic C–Am–F–G',key:'C',bpm:110,beats:4,bars:['C','Am','F','G','C','Am','F','G'],note:'Island strum: D-DU-UDU.'}
];

/* chord-name → piano voicing (root in bass + close voicing) */
function chordToMidis(name){
  const m=/^([A-G][b#]?)(.*)$/.exec(name);if(!m)return[];const root=toMidi(m[1]+'4')%12,q=CHORDS[m[2]]?m[2]:'';
  const r4=60+root-(root>=6?12:0);return[36+root+12-12+(root<4?12:0),...CHORDS[q].iv.filter(i=>i<12).map(i=>r4+i)];
}
function chordVoicing(name,inst){
  if((inst==='guitar')&&GUITAR_CHORDS[name])return chordMidis(GUITAR_CHORDS[name],[40,45,50,55,59,64]);
  if(inst==='ukulele'&&UKE_CHORDS[name])return chordMidis(UKE_CHORDS[name],[67,60,64,69]);
  return chordToMidis(name);
}
