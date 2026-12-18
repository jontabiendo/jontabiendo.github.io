---
title: 9 Door Dungeon
summary: A 2D platform fighting game I built solo in a 9-day game jam, then rebuilt from scratch so it can grow to all nine doors.
featured: true
order: 1
kind: Game
status: Playable in the browser
image: /images/9DD_Cover_Screen.jpg
imageAlt: 9 Door Dungeon cover screen
tools: [JavaScript, Phaser 4, Vite]
links:
  - label: Play it in the browser
    href: https://jontabiendo.github.io/9DoorDungeon-Play/
problem: Shortcuts taken to finish in nine days had stacked up into broken fights, piling event listeners, screen-dependent timing and a 27 MB download.
role: Solo developer, responsible for design, planning and building
result: A rebuild in four layers with a fixed 60-tick clock, data-driven fights, 200+ automated tests and audio cut from about 19 MB to about 1 MB.
timeline: A 9-day jam hosted by Buffalo Game Space, then a full rebuild
---

9 Door Dungeon is a 2D platform fighting game I created as a solo developer for the 9-day game jam hosted by Buffalo Game Space. As a solo developer I had complete ownership over the game and all the responsibility of designing, planning and building it. I used Phaser, a JavaScript game engine for the browser, for the first time, and learned a lot by researching new docs and the solutions other developers found for similar obstacles.

In the original jam version, 2D game assets came from [CraftPix.com](https://craftpix.net/), backgrounds and splash art were made with [Leonardo.ai](https://app.leonardo.ai/), and music came from [EpidemicSound.com](https://www.epidemicsound.com/).

## What I found when I came back

When I came back to the game to add the remaining doors, I audited the code and found that the shortcuts I took to finish in nine days had stacked up:

- **Broken fights:** a half-finished refactor left the robot fight frozen on its first frame, and the samurai fight had no hit detection, so it couldn't be won.
- **Event listeners piling up:** holding the shoot key added a new listener every frame, so one second of holding fired about 60 shots at once. The robot's death logic ran 60 times and started the next scene 60 times.
- **Timing tied to the screen:** the robot's cooldowns counted frames, so it fired 4 times as often on a 144 Hz monitor as on a 60 Hz one.
- **Progress that didn't stick:** upgrades were saved under one key and read under another, so they never reached the next fight.
- **Copied code:** each fight was its own scene file (the robot fight alone was 633 lines), so nine doors would have meant nine copies of the same logic.
- **Heavy downloads:** the build was about 27 MB, 19 MB of it audio, including a song that loaded and never played.

## How I rebuilt it

Rather than patch each bug, I rebuilt the game from scratch in Phaser 4 with Vite, designed so these problems can't come back. The new version is split into four layers (scenes, game systems, shared core services and content data), and code only ever calls down a layer.

- **Fixed 60-tick clock:** all gameplay counts fixed ticks instead of screen frames, so speed, cooldowns and fire rate are the same on any monitor.
- **One fight scene driven by data:** each of the 9 enemies and 9 power-ups is a data file read by shared code, and one AI brain runs every enemy, so adding an enemy means adding data instead of copying a scene.
- **One owner for each risky job:** only the scene director changes scenes, only the save store touches saved data, and the event bus removes a scene's listeners when it closes, so a win or a death is handled exactly once.
- **Responsive controls:** inputs are buffered for about 100 ms so an early press still counts, and the player can move and attack at the same time.
- **Testable fight logic:** the fight simulation is plain JavaScript kept separate from Phaser, so whole fights run in more than 200 automated tests, and a seeded random number generator lets me replay any run while debugging.
- **Lighter build:** I replaced the licensed music with original chiptune tracks generated in code, which cut the audio from about 19 MB to about 1 MB.

Every update to the main branch now builds and publishes the game automatically, so the version you play in the browser is always the latest.
