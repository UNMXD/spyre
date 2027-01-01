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
Matte graphite studio workspace, custom REACT gradient circle and custom geometric wordmark, compact transport with move and intensity controls, searchable fragment rows with waveforms, explicit chance and level columns, persistent desktop inspector and responsive mobile drawer. Project JSON identifiers and storage keys remain unchanged for compatibility. Chance now uses a continuous 0–100 roll (100% always succeeds when eligible); fractional percentages can be authored.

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

## Studio workspace (first DAW build)
- Session: audio track columns, clip slots, scene launches, quantized playback, mute/solo/arm, pan, gain and signal meters. Capture timeline writes clip launch intervals as arrangement regions.
- Arrangement: beat-based 4/4 timeline, selectable regions, editable positions/lengths, WAV mix export (up to 10 minutes). One voice per track in the timeline. Workspace changes stop playback.
- Recording: browser audio input selection, 16-bit PCM WAV via AudioWorklet where supported, MediaRecorder fallback. Monitoring is deliberately off to prevent feedback. Browser/OS expose the available input channels; multichannel interface routing and recorded latency compensation are not implemented.
- Clip editor: trim points, speed, reverse, transpose, optional source BPM varispeed, loop, subtle pitch/level drift, air filter movement and tail filter. Lock reuses the last modulation seed; Bounce copy renders a separate WAV. Web MIDI note triggering of the selected clip supports velocity-dependent gain and brightness, with a 12-voice cap. No MIDI sequencing yet.
- Shared project JSON includes Studio clip placements/parameters. Audio bytes stay in browser IndexedDB; export recordings/source audio and project separately for backup. The React fragment library imports from the existing score. To React adds the untouched source into the current score (studio settings do not transfer yet).
- Planned: full mixer sends/inserts, MIDI clips/piano roll, latency compensation and multi-input recording, reusable device racks/macros, real-time vocal doubling, editable freeze state and time-stretch. This first version is not a full DAW replacement.

## Hybrid tracks and shared automation
- React opens first. Session and Arrangement tracks accept both audio and MIDI clips. Import standard PPQ format 0/1 MIDI files via file picker or drop, or create a one-bar note pattern. MIDI clips use a sample assigned as the track instrument or a simple sine oscillator; the note editor currently edits the first bar only. Audio and note clips share mixer controls.
- Drag audio clips onto a workspace tab to copy them across workspaces (or onto an empty Session slot / an Arrangement lane to place them). The underlying envelope identity is stored once per sample in project.sampleEnvelopes, not separately by view. Transfers to React use original source audio and retain automation; MIDI note clips must be bounced to audio before passing into the score engine.
- Click ENV on a React lane, or select an audio clip in Session/Arrangement. Draw volume, pitch, regional humanization, randomized reverb send and variation probability curves; a separate React entry chance curve multiplies base chance across group entry points. Each curve can be disabled without erasing it. Changes take effect on the next voice launch. Legacy projects without envelopes play as before.
- Variation chance controls the chance of the envelope-driven reverb and humanize effects using a per-voice random threshold; it does not mute the underlying sample. The existing independent random FX still operate separately. Long looping clips have a bounded repeating automation schedule for CPU/memory efficiency. 

## Studio devices / workflow revision
- Distinct left browser, clip/track surfaces and device drawer. Clip, Slices, Automation, Clip FX and Track FX tabs; score inspector is divided into compact sections. Knobs accept drag and keyboard adjustment; controls also retain numeric entry. 
- Double-click blank Session slots or Arrangement lanes to create a visible empty clip. Import/drop audio or MIDI into the placeholder, or create a MIDI clip. Arrangement placeholders start at a snapped beat with a four-beat length.
- Drag Audio FX, MIDI FX or saved Stacks from the browser to clips or track headers/lanes. Score: drop onto a fragment for clip scope or Shift-drop for lane scope; explicit Clip FX/Lane FX panels also accept drops. Sample device chains are shared by envelope identity. Track audio effects are serial inserts before mixing; clip chains are per voice. FX parameter changes on an active clip are heard at the next launch; track edits rebuild its insert graph.
- Audio devices: low/high/band-pass filters, three-band and parametric EQ, compressor, compressor-based limiter, echo, space reverb, chorus, flanger, drive, bit-depth reduction, tremolo, utility, tuner, Grain. Tuner is intended for monophonic signals. MIDI processors: transpose, velocity, note drift. Grain is a bounded source-based overlap-add processor (up to 30s sources, two active Grain passes); applies per source even when assigned to a track. It is not a transient-preserving pitch-independent warp engine.
- Stacks save serial chains, macros and a track sample-instrument reference inside the current project. Macro mapping supports multiple targets and independent min/max values; no fixed macro count. Nested/parallel racks, cross-project preset libraries, automating arbitrary device parameters, third-party plugins and full hardware integration remain future work.
- Slicing: equal divisions or double-click waveform markers, audition slices, map to MIDI from C3 and generate a note clip. Existing piano-roll editing covers the first bar. The original sample is unchanged; playback uses source trim offsets. 
