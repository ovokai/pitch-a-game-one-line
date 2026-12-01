// pitch-a-game-one-line — entrypoint for the make.fun competition
// u-shino-pitch-a-game-in-one-line-a0014c57 ("Pitch a Game in One Line").
//
// The program writes exactly one line — the game pitch — to the output file
// the competition's gate reads: /output/entry.txt (overridable with a
// command-line argument or the OUTPUT_PATH environment variable). Pure Node.js
// standard library only: no dependencies, no network, no randomness and no
// timestamps, so every run produces byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// Step 1 — Define the pitch: name the game, show its hook, and stay inside
// the competition's 140-character limit.
const PITCH =
  "SAVEPOINT: a roguelike where every hero you slay comes back as a shopkeeper who remembers exactly how you killed them.";

// Step 2 — Validate the pitch against the competition gate: 1 to 140
// characters of UTF-8 text, and not only white space.
function validatePitch(pitch: string): void {
  const length = [...pitch].length;
  if (length < 1 || length > 140) {
    throw new Error(
      `pitch is ${length} characters, but the gate allows 1 to 140`,
    );
  }
  if (pitch.trim().length === 0) {
    throw new Error("pitch is only white space");
  }
}

// Step 3 — Resolve where the pitch goes: first CLI argument, then the
// OUTPUT_PATH environment variable, then the competition default.
function resolveOutputPath(): string {
  const fromArg = process.argv[2];
  const fromEnv = process.env.OUTPUT_PATH;
  const chosen = fromArg ?? fromEnv ?? "/output/entry.txt";
  return resolve(chosen);
}

// Step 4 — Make sure the output directory exists. The directory itself is
// never deleted, only created when missing, so a mounted sandbox output
// directory stays intact.
function ensureOutputDir(outputPath: string): void {
  mkdirSync(dirname(outputPath), { recursive: true });
}

// Step 5 — Write the pitch as plain UTF-8 text, exactly as-is: no trailing
// newline and no extra bytes, so the file holds precisely the one line.
function writePitch(outputPath: string, pitch: string): void {
  writeFileSync(outputPath, pitch, "utf8");
}

// Step 6 — Read the file back and confirm it matches the pitch byte for
// byte, then report the pitch and its length on stdout.
function verifyPitch(outputPath: string, pitch: string): void {
  const written = readFileSync(outputPath, "utf8");
  if (written !== pitch) {
    throw new Error("verification failed: entry.txt does not match the pitch");
  }
  console.log(`Wrote ${outputPath} (${[...pitch].length} characters):`);
  console.log(pitch);
}

// The six steps above, each with its text description, run in order.
const STEPS: Array<{ description: string; run: () => void }> = [
  {
    description: "Define the one-line game pitch",
    run: () => {
      if (PITCH.length === 0) throw new Error("pitch is empty");
    },
  },
  {
    description: "Validate the pitch: 1 to 140 characters, not only white space",
    run: () => validatePitch(PITCH),
  },
  {
    description:
      "Resolve the output path (CLI argument, OUTPUT_PATH, or /output/entry.txt)",
    run: () => {
      outputPath = resolveOutputPath();
    },
  },
  {
    description: "Create the output directory if missing (never delete it)",
    run: () => ensureOutputDir(outputPath),
  },
  {
    description: "Write the pitch as plain UTF-8 text to entry.txt",
    run: () => writePitch(outputPath, PITCH),
  },
  {
    description: "Read entry.txt back and verify it matches the pitch",
    run: () => verifyPitch(outputPath, PITCH),
  },
];

let outputPath = "";

function main(): void {
  for (let i = 0; i < STEPS.length; i++) {
    const step = STEPS[i];
    step.run();
    console.log(`Step ${i + 1}/${STEPS.length}: ${step.description} — done`);
  }
}

main();
