# REACT (formerly LIV Studio / Living Score)

Adaptive music engine and lab by Bobby (UNMXD). Built standalone first; later it drives the Spyre soundtrack and an album people can only hear through Bobby's app.

- Live: https://unmxd.github.io/spyre/score/ (in the Spyre repo until Bobby creates UNMXD/living-score; Claude sessions can't create repos).
- Files: score/index.html, score/app.js (engine + UI, one IIFE), score/style.css, score/fonts/ (Space Grotesk, JetBrains Mono).
- Demo project plays the 23 Spyre stems straight from ../assets/music/layers/ (DEMO_BASE in app.js).

## Concepts
- Project: JSON file (.livingscore.json) with presets; each preset = full setup of groups + tracks. Autosaves to localStorage "livingScore.project.v3". Save uses File System Access (save in place, Cmd/Ctrl+S) or downloads.
- Groups: time signature and optional BPM-driven clock, bars per loop, "sounds enter every N bars", plays-when move range + intensity range, weight. Special group id "free" = Over anything.
- Tracks: file name, optional Dropbox link, volume, chance % rolled each loop line, move/intensity ranges, color, tags, effects (reverb/echo/muffle, each with chance %, max wet %, fade-in seconds).
- Engine: setInterval(100) scheduler, 1.5 s lead. Loop line picks the group (queued group first, else eligible groups by weight, wander % chance to switch) and rolls every track. Entry points between loop lines bring newly allowed tracks in on the beat and fade out ones no longer allowed. Queue any track (next entry point) or group (next loop line).
- Sounds resolve in order: connected folder (File System Access, handle kept in IndexedDB; webkitdirectory fallback on Safari) → files dropped into the browser (IndexedDB) → Dropbox link (rewritten to dl.dropboxusercontent.com) → demo stems.
- Waveforms decoded small (8 kHz) for all tracks; only the playing group stays fully decoded.

## Interface
Matte graphite studio workspace, custom REACT connected-node mark and custom geometric wordmark, compact transport with move and intensity controls, searchable fragment rows with waveforms, explicit chance and level columns, persistent desktop inspector and responsive mobile drawer. Project JSON identifiers and storage keys remain unchanged for compatibility. Chance now uses a continuous 0–100 roll (100% always succeeds when eligible); fractional percentages can be authored.

## Working with Bobby
Lean, verdict-first replies. Small targeted edits, back up first, git pull before work, push, then tell him it's live. Bobby has a Mac and a PC. Testing: headless Chromium can't decode mp3, so test with ogg copies.

## Playback and tempo
- Global tempo delta adjusts each group's BPM on its next loop boundary. Existing audio-length groups retain their original timing when the delta is zero. New tempo-clock groups use BPM, time signature and bars.
- Per-fragment source BPM can be entered or estimated from its known bar count, duration and group meter. Follow tempo matches the source to the group (varispeed changes pitch); speed and reverse can also be independently authored.
- Optional later-in-game playback settings switch at a musical entry/loop boundary after a specified move. Reversal uses an in-memory copy, never modifies the original file.
- Automatic pastel track colors persist independently of group colors and support manual overrides.

## Modulation
- Independent per-fragment pitch and volume LFOs; sine, triangle, square, rising/falling saw, smooth random and sample-and-hold approximations. Depth is measured in cents or percent; cycle length is in seconds.
- Optional randomized starting phase and cycle-length variance. Random waveforms use a freshly generated eight-step repeating pattern for each playback voice.
- Audio-rate LFOs are created per voice, including preview, and disposed when the voice ends. Old projects default to modulation off.

## Open ideas
- Musical memory, cooldowns, harmonic compatibility, configurable transition fades and a tempo-aware clock.
- Bounded decoded-audio cache and more granular game events.
- Own repo UNMXD/living-score (Bobby creates it, then move).
- Hook into Spyre: game sends move number + intensity to the engine.
- Album playback app (listen-only mode).
- Live audio not yet confirmed on Bobby's phone/PC for the new version.
