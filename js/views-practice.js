/* =========================================================
   VIEWS: Ear training, Songs, Tools
   ========================================================= */

/* ======================= EAR TRAINING ======================= */
const EAR_MODES=[
 {id:'intervals',icon:'↕️',name:'Intervals',d:'Hear two notes and name the distance between them.'},
 {id:'chords',icon:'🎶',name:'Chord qualities',d:'Major, minor, diminished, augmented, 7ths and suspended chords.'},
 {id:'scales',icon:'🪜',name:'Scales & modes',d:'Recognise major, minor, pentatonic, blues and the modes.'},
 {id:'progressions',icon:'🔁',name:'Chord progressions',d:'Identify common progressions by ear in any key.'},
 {id:'melody',icon:'🎹',name:'Melody echo',d:'Listen to a short melody and play it back on the piano.'},
 {id:'noteid',icon:'🎯',name:'Note identification',d:'Name single notes — relative pitch with a reference, or absolute.'},
 {id:'rhythm',icon:'🥁',name:'Rhythm dictation',d:'Hear a one-bar rhythm and pick the matching notation.'}
];
const INTERVALS=[
 {n:'Minor 2nd',s:1,l:3,h:'Jaws theme'},{n:'Major 2nd',s:2,l:2,h:'Happy Birthday (“Hap-py”)'},{n:'Minor 3rd',s:3,l:2,h:'Greensleeves (opening)'},{n:'Major 3rd',s:4,l:1,h:'When the Saints Go Marching In'},
 {n:'Perfect 4th',s:5,l:1,h:'Here Comes the Bride'},{n:'Tritone',s:6,l:3,h:'The Simpsons theme'},{n:'Perfect 5th',s:7,l:1,h:'Twinkle Twinkle (“twin-kle”)'},{n:'Minor 6th',s:8,l:3,h:'The Entertainer (opening leap)'},
 {n:'Major 6th',s:9,l:2,h:'My Bonnie Lies Over the Ocean'},{n:'Minor 7th',s:10,l:2,h:'Original Star Trek theme'},{n:'Major 7th',s:11,l:3,h:'Take On Me (chorus leap)'},{n:'Octave',s:12,l:1,h:'Somewhere Over the Rainbow'}];
const EAR_CHORDS=[['Major','',1],['Minor','m',1],['Diminished','dim',2],['Augmented','aug',2],['Major 7th','maj7',3],['Dominant 7th','7',3],['Minor 7th','m7',3],['Half-diminished','m7b5',4],['Diminished 7th','dim7',4],['Sus2','sus2',4],['Sus4','sus4',4]];
const EAR_SCALES=[['Major','Major (Ionian)',1],['Natural minor','Natural minor (Aeolian)',1],['Harmonic minor','Harmonic minor',2],['Major pentatonic','Major pentatonic',2],['Minor pentatonic','Minor pentatonic',2],['Blues','Blues',2],
 ['Dorian','Dorian',3],['Phrygian','Phrygian',3],['Lydian','Lydian',3],['Mixolydian','Mixolydian',3],['Melodic minor','Melodic minor',3],['Locrian','Locrian',3]];
