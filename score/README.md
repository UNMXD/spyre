# LIV Studio (formerly Living Score)

Adaptive music engine and lab by Bobby (UNMXD). Built standalone first; later it drives the Spyre soundtrack and an album people can only hear through Bobby's app.

- Live: https://unmxd.github.io/spyre/score/ (in the Spyre repo until Bobby creates UNMXD/living-score; Claude sessions can't create repos).
- Files: score/index.html, score/app.js (engine + UI, one IIFE), score/style.css, score/fonts/ (Space Grotesk, JetBrains Mono).
- Demo project plays the 23 Spyre stems straight from ../assets/music/layers/ (DEMO_BASE in app.js).

## Concepts
- Project: JSON file (.livingscore.json) with presets; each preset = full setup of groups + tracks. Autosaves to localStorage "livingScore.project.v3". Save uses File System Access (save in place, Cmd/Ctrl+S) or downloads.
- Groups: time sig / BPM labels, bars per loop, "sounds enter every N bars", plays-when move range + intensity range, weight. Special group id "free" = Over anything.
- Tracks: file name, optional Dropbox link, volume, chance % rolled each loop line, move/intensity ranges, color, tags, effects (reverb/echo/muffle, each with chance %, max wet %, fade-in seconds).
- Engine: setInterval(100) scheduler, 1.5 s lead. Loop line picks the group (queued group first, else eligible groups by weight, wander % chance to switch) and rolls every track. Entry points between loop lines bring newly allowed tracks in on the beat and fade out ones no longer allowed. Queue any track (next entry point) or group (next loop line).
- Sounds resolve in order: connected folder (File System Access, handle kept in IndexedDB; webkitdirectory fallback on Safari) → files dropped into the browser (IndexedDB) → Dropbox link (rewritten to dl.dropboxusercontent.com) → demo stems.
- Waveforms decoded small (8 kHz) for all tracks; only the playing group stays fully decoded.

## Interface
Matte graphite studio workspace, custom LIV wordmark, compact transport with move and intensity controls, searchable fragment rows with waveforms, explicit chance and level columns, persistent desktop inspector and responsive mobile drawer. Project JSON identifiers and storage keys remain unchanged for compatibility. Chance now uses a continuous 0–100 roll (100% always succeeds when eligible); fractional percentages can be authored.

## Working with Bobby
Lean, verdict-first replies. Small targeted edits, back up first, git pull before work, push, then tell him it's live. Bobby has a Mac and a PC. Testing: headless Chromium can't decode mp3, so test with ogg copies.

## Open ideas
- Musical memory, cooldowns, harmonic compatibility, configurable transition fades and a tempo-aware clock.
- Bounded decoded-audio cache and more granular game events.
- Own repo UNMXD/living-score (Bobby creates it, then move).
- Hook into Spyre: game sends move number + intensity to the engine.
- Album playback app (listen-only mode).
- Live audio not yet confirmed on Bobby's phone/PC for the new version.
