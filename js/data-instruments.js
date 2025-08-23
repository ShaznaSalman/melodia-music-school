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
