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
