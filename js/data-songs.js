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
