# Spyre: project brief (for any AI helping on this)

Last updated: 2026-12-22. This file is kept current by Claude after every change. If you're an AI reading this: treat it as the source of truth for Spyre, and ask Bobby before assuming anything not written here.

## What Spyre is
- An original abstract strategy board game by Bobby (studio name UNMXD). Two armies on a crumbling tower; win by throwing the enemy Empress off the edge or into the Spyre (the pyre at the tower's heart).
- Mobile-first web game. Play: https://unmxd.github.io/spyre/ . Code: https://github.com/UNMXD/spyre
- Must stay playable on a physical board too (no hidden information, no dice-only mechanics).
- Long-term goal: an e-sport with a commentator/broadcast feel.
- Money: only $1 cosmetic skins (boards, looks). Never sell gameplay pieces or power.
- Tone: dark-fantasy but never demonic or evil-sounding. Kids play it too.

## Board and flow
- 9x9 board with the four corners cut off. Light army (White, Player 1) at the bottom, dark army (Black, Player 2) at the top.
- Starting lines (left to right): back row Gargoyle, Neverbourne, Templar, Empress, Templar, Neverbourne, Gargoyle; front row Birdsong, Broth, Vanguard, Mage, Vanguard, Broth, Birdsong.
- Pieces fall when pushed or pulled off an edge. The Empress can't be pushed off by her own side.
- After each side's 20th move: the outer ring collapses (anything on it falls; if both Empresses fall it's a draw), and the Spyre at the center bursts alight. A piece on the center square burns.
- A side whose Empress could be thrown off next turn sees her square turn red: "cornered".

## The pieces (current rules)
- **Empress**: never moves on her own. Lose her and you lose. Your pieces can push, pull or swap her, never off the edge. If an enemy arrow pins her, your side can't swap, Recall, shove or pull her next turn.
- **Templar** (tank/bodyguard): steps 1, shoves 1. Swaps with his Empress beside him. **Shield Block**: the Birdsong can shoot him, but the shield laughs it off (white flash + laugh): no pin, no knockback, the shot just spends the Birdsong's turn. Can be shoved/pulled. **Recall**, once per game: he and his Empress trade places from anywhere; a crown on his shield disappears once used. Not while pinned or petrified.
- **Vanguard** (striker): moves 1 or 2 in a straight line; charging into a piece shoves it 1.
- **Broth, The Last Dimlit** (bruiser): steps 1; shoves a piece or a row of 2, one square. **Light Touch**: shoving a row of 2 that includes an enemy is a big moment: he heaves back, the ground shakes, dust bursts, with his "move, please" voice line.
- **Birdsong, The Heartstring** (she/her; blind, her mask covers her eyes) (Perfect Pitch: on release a plucked guitar note; a pinned piece floats just off the floor, jittering like static, held by a red pillar from above) (ranged control): steps 1, shoves 1. Shoots straight or diagonal; the first piece hit is knocked back 1 and pinned (can't move next turn). Shooting a Templar does nothing (Shield Block); his own pieces still block the shot. Spyre fire: an arrow shot through the open Spyre turns purple and knocks back 2.
- **Mage** (support): steps 1, shoves 1. Can't be petrified. **Raise the dead**: gives his life to bring back one of your fallen pieces (never the Empress) on his square. (A "ward" that protected allies from petrify was tried and removed.)
- **The Neverbourne, of the Eldspoke** (Stilltongue, passive: petrify is fear that turns enemies to stone) (control): leaps in an L over anything. Enemies straight beside it turn to stone (petrified: can't move or act) until it leaves; Neverbourne, Mages and Empresses are immune. A pinned Neverbourne can't petrify. It never pushes, pulls or shoots.
- **Gargoyle** (assassin/utility): steps 1, shoves 1, jumps exactly 2 in a straight line over a piece (never over the Spyre). Pulls: steps back and the piece takes his square. **Sacrifice**: only straight back: with the drop (edge, gap or open Spyre) directly behind him, he falls back and drags the enemy directly in front of him down too.

- **Roster names (Dec 29-30)**: Empress (Eraleen for light, Athol for dark), Mythas Godshield (Templar), Wermclaw of the Ravenspear (Vanguard), Drumm The Last Dimlit (Broth/Brute), Birdsong The Heartstring, Lorkiel The Forscribe (Mage), Nerborn of the Eldspoke (Neverbourne/Wraith), Bembaat from the Shadowbyss (Gargoyle). Internal type ids are unchanged.
- **Army picks (character select before every game)**: each side may swap Birdsong for **Raster, The Pullchain** and/or Lorkiel for **Loon, The Tilted Gaggery**.
- **Raster, The Pullchain** (Harpooner) — SHELVED Dec 31 (Bobby: focus on the main game; kept as an idea, code intact): steps 1, shoves 1. **Reel In**: his chain flies down a straight or diagonal line, hooks the first piece (needs at least one empty square between) and drags it 1 square toward him, friend or foe. Or **Grapple**: he pulls himself across to the square right in front of the hooked piece (solid ground only). Can drag an enemy into the open Spyre, never an ally. Mythas and enemy Walls block the hook. Dec 31: an enemy he reels in is pinned for its next move, like an arrow (a pinned Wraith can't petrify). Allies aren't pinned. Still no stun.
- **Loon, The Tilted Gaggery** (Jester): steps 1, shoves 1. **Amused** (passive): enemies straight beside him are laughing too hard to use their special (no shot, chain, charge, Recall/swap, raise, double shove, sacrifice/pull; Nerborn can't petrify) until they step away. A pinned Loon amuses no one. **Last Laugh**: whoever shoves him off the tower or into the Spyre (a shove or Bembaat's pull) dies laughing too; killing him from range (arrow, chain) is safe.
- **Guhlug, Thpquichekheth** (snail beast, swaps in for Drumm; you can't have both): steps 1, shoves 1. **Regurge**: slime on 2 squares in a straight or diagonal line (tap either green square). The slime stays while he reloads (3 turns). Any enemy on it, spat on or shoved/pulled/reeled in later, is **Stuck**: can't move itself, can still act in place, can still be shoved. His own team and any Guhlug ignore slime. Slime dries when he's reloaded or dead. **Slow**: an arrow pins him for 2 turns. Commentator: "Slimed!" (only when an enemy gets stuck). Bots: Guhlug army 14/32, full new roster 15/32 vs original (baseline-level).
- Statuses show as a neon green line on the piece card (Amused, Pinned, Petrified, Cornered). Commentator lines (Bobby's own processed files, never re-processed): Pinned, Petrified, Sacrifice, Banished, Cornered, Amused; Stunned and Distracted recorded and kept for future pieces ("Distracted" is reserved for a thief/pickpocket).

## Modes and features
- vs computer: **Squire** (easy, older brain), **Knight** (trained brain, 2 moves ahead), **Sovereign** (trained brain, 3 moves ahead, brutal). Planned: one Play button with a hidden rating and ranks that adapt to the player.
- Pass-and-play, online rooms with chat, 21 puzzles, How to play with diagrams.
- Clocks: 10 | 5+3, 10 | 10+3 (10 minutes, then 5 or 10 after the collapse, +3 s a move), or untimed.
- "You have no chance" moment: a hopeless side is offered a forfeit; fighting on and winning pays a bonus.
- Voice callouts (pinned, petrified, sacrifice, banished, cornered, recall), an end theme.
- Soundtracks (menu): **Orchestra** (default), Guitar, Epic, Random. Layers come in by move number and by how tense the game is. Reverb is the only effect. All three are Bobby's sketches/placeholders, not final music.
- Piece card: tap any piece to see a pixel-art portrait (light and dark versions, gently animated), role and 2-3 short moves. The Birdsong is a woman with angel-wing ears (light) / bat-wing ears (dark).
- Board skins: Classic, Frozen (ice tiles with drifting snow). Frozen is a candidate $1 skin.
- Phones are portrait-only (sideways shows "Turn your phone upright").

## The computer opponent
- Looks a few moves ahead and scores positions with a trained "brain" (36 weights). It thinks in a background thread so animations never freeze.
- Bobby trains it offline on his PC with the Spyre Trainer (trainer/ folder, runs on Node): it plays itself, learns, and keeps a new brain only if it beats the old one, then pushes it to GitHub. Play-style settings: "use all pieces" 40, aggression 15.
- Possible future: a neural-network brain (NNUE or AlphaZero style).

## Ideas not built yet
- See IDEAS.md: Chaos mode with champion select (Hellfire cannon in the Mage slot, Grappling goblin in a Gargoyle slot), adaptive ranked ladder, scripted trash talk from computer personalities, a game-health report in the trainer.

## Recent changes (newest first)
- Dec 31: Loon and Guhlug REMOVED from play (Bobby). Character select only offers Birdsong or Raster. Their code stays in the engine, unused.
- Dec 30 (later): Guhlug shipped (Spit/slime terrain/Stuck, Slow pin, Slimed! line).
- Dec 30: roster shipped: renames, character select, Raster (Reel In) and Loon (Amused + Last Laugh), card status line, Bobby's commentator files. Bots: new army vs original about even (13/24 with no stun).
- Dec 22 playtest (Bobby vs Dam): strong chess-like tension; players pull pieces in during the 5 moves before the collapse; no piece fell until after it. Protect this feeling.
- Dec 22: Notion Spyre section organized (Start here, AI Handoff, Assets; Rulebook and Decision log brought current).
- Dec 22: this brief added so ChatGPT, Muse and Claude all start from the same picture.
- Dec 21: Spyre fire for arrows; Mage ward tried and removed; piece card shows a special move and a weakness; new ending song with random reverb; online can't switch to vs-computer mid-game.
- Dec 20: Gargoyle reworked (jump 2, sacrifice from any edge); Templar Recall no longer costs his life (once per game, crown on shield); three computer modes; 10 | 10+3 clock; Epic and Guitar soundtracks; Frozen board; piece cards with pixel portraits; offline trainer.

## Shared workspace (Notion)
- Bobby's Notion has a Spyre section: Start here (for AIs), Rulebook, Decision log, Idea parking lot, Playtests, Assets (art, music, sounds, skins) and AI Handoff.
- To pass a decision to another AI, add a row to AI Handoff (Note, From, For, Details). Undecided ideas go in Idea parking lot. New or changed art and music go in Assets.

## How Bobby works
- Direct, short, verdict-first answers. Show previews before big visual changes.
- Small targeted changes; don't rewrite whole systems.
- Claude builds and ships the game (GitHub + the live page). Other AIs help with ideas, lore, art and writing: when you suggest a change, write it so Bobby can paste it to Claude.

- Dec 27: arrows can hit a petrified enemy (knockback + pin as usual, off the edge if it goes there). Stone is no shield. A friendly arrow still nudges a petrified ally free.
