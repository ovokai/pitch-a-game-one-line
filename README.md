[![pitch-a-game-one-line](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)
[![rank](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/ovokai/pitch-a-game-one-line/rank.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)
[![reward](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/ovokai/pitch-a-game-one-line/reward.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)

# Pitch a Game in One Line

Entry for [Pitch a Game in One Line](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57) on make.fun — one line, at most 140 characters, pitching an original game idea to a publisher.

## The pitch

SAVEPOINT: a roguelike where every hero you slay comes back as a shopkeeper who remembers exactly how you killed them.

(118 characters)

## How it works

`main.ts` (pure Node.js standard library, zero dependencies) writes the pitch line as plain UTF-8 text to `/output/entry.txt` — or to the path given as its first argument, or in `OUTPUT_PATH`. Run it with:

```sh
node main.ts
```

It validates the line against the competition gate (1–140 characters, not only white space), creates the output directory if missing (never deleting it), writes the file, then reads it back to verify it matches byte for byte.
