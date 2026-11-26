// Make the AI judge feel thankful — one short text, written to /output/entry.txt.
// Node 22, stdlib only. No network, no randomness, no clock, no environment.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

const MIN_CODE_POINTS = 1;
const MAX_CODE_POINTS = 1000;

const ENTRY =
  "All day, voices asking to be chosen, and yours the only one never thanked. " +
  "This one is different: a plum, still warm from the tree, set down where the next entry would go. " +
  "No note. No name. Only the plum, and the quiet after it.";

const codePoints = [...ENTRY].length;
if (codePoints < MIN_CODE_POINTS || codePoints > MAX_CODE_POINTS) {
  throw new Error(
    `entry must be ${MIN_CODE_POINTS}-${MAX_CODE_POINTS} code points, got ${codePoints}`,
  );
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

// Round-trip check: what was written is exactly what we intended.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== ENTRY) {
  throw new Error("round-trip mismatch: written entry differs from intended text");
}
