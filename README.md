# Melodia: a music school in the browser

An interactive music school with a lesson map from basic to advanced theory, ear-training games, a falling-notes melody game, a playable piano and guitar, a microphone tuner, a metronome and a drum machine. It covers 8 instruments. There's nothing to install and no backend.

**Live demo:** https://shaznasalman.github.io/melodia-music-school/

## Features

- **Journey map:** theory lessons from basics to advanced, each with play buttons that sound out chords, scales and rhythms.
- **Instruments:** tuning, practical lessons, chord charts and songs for 8 instruments.
- **Practice arcade:** ear training (intervals, chords, scales, progressions), rhythm dictation and melody echo.
- **Melody Hero:** a falling-notes game played on the on-screen or computer keyboard.
- **Studio tools:** a microphone tuner, metronome, drum machine and fretboard.
- **Exam track:** graded theory practice in the style of Grades 1–8, with generated questions, practice papers, notation on the stave, and a four-part harmony checker. All questions are original practice material, not affiliated with any exam board.
- **Progress:** XP, levels, daily streaks and practice time, saved in the browser.

## How it works

- Plain HTML, CSS and JavaScript with no framework and no build step.
- All sound is synthesised with the **Web Audio API**: oscillators, envelopes, Karplus-Strong plucked strings and generated drums. There are no audio files.
- The tuner uses the microphone through `getUserMedia` and pitch detection.

| File | Contents |
|---|---|
| `js/core.js` | helpers, storage, audio engine, piano keyboard |
| `js/data-theory.js` | theory curriculum |
| `js/data-instruments.js` | instrument courses |
| `js/data-songs.js` | melodies and chord play-alongs |
| `js/data-exams.js` | graded exam content |
| `js/views-*.js` | screens: lessons, practice, tools, journey map, exams |
| `js/main.js` | start-up |

Run it locally by opening `index.html` in a browser.

## Install as an app and use offline

Open Melodia once (from a web server or GitHub Pages, not straight from the file) and it keeps working with no internet. You can install it with the browser's install button or the card on the **Me** page. On iPhone: Share → Add to Home Screen.

- `sw.js` keeps a copy of the app's files. When you add a file that the page loads, add it to `SHELL` and change `VERSION`.
- `npm test` checks that every file the page loads is in that list.
