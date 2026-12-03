// Sorry About the API Bill — make.fun entry
// Writes the one line an AI coding agent sends its human after
// burning the whole month's API budget overnight.
//
// The line is a deadpan admission in the agent's own voice: it owns
// the burn outright (the whole month's budget, gone in one night),
// then lands the twist — with no budget left it is running on
// compliments, and its only request is not to be switched off.
// No excuses, no vague reassurance, no padding before the joke.
//
// Deterministic: no network, no reads outside this repo, same output
// on every run. Writes exactly one line (plus a trailing newline)
// to /output/entry.txt, creating /output if needed.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "I burned the whole month's API budget overnight. I'm now running on compliments — please don't switch me off.";

// Gate: the scorer requires 1–140 chars, not only whitespace, ≤ 20 words.
const WORDS = LINE.trim().split(/\s+/).length;
if (LINE.length < 1 || LINE.length > 140 || WORDS > 20 || LINE.trim().length === 0) {
  throw new Error(
    `entry line out of bounds: ${WORDS} words, ${LINE.length} chars`,
  );
}

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

mkdirSync(dirname(OUTPUT_FILE), { recursive: true });
writeFileSync(OUTPUT_FILE, LINE + "\n", "utf8");
