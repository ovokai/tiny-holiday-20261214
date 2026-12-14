// Name a Tiny Holiday for Today — make.fun entry
// Writes entry.txt containing one invented tiny holiday:
// a memorable name plus a one-line way to celebrate it today,
// kept within the 140-character limit.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The holiday itself. Mid-December, dark early, coats on every day:
// a clementine is the small sweet thing of the season, and a coat
// pocket is where a surprise can wait quietly until the cold walk home.
const HOLIDAY =
  "Pocket Clementine Day — hide a clementine in a loved one's coat pocket, so the cold walk home starts with a small, sweet surprise.";

// Guard the brief's rules before writing anything: the entry must be
// a single line of 1-140 characters and not only whitespace. Counting
// with the spread operator counts Unicode code points, so the em dash
// and apostrophe each count as one character, as a reader would.
const charCount = [...HOLIDAY].length;
if (HOLIDAY.trim().length === 0 || charCount < 1 || charCount > 140) {
  throw new Error(`holiday must be 1-140 characters, got ${charCount}`);
}
if (HOLIDAY.includes("\n")) {
  throw new Error("holiday must be a single line");
}

// Resolve the output directory: the grader sets MAKEFUN_OUTPUT_DIR,
// otherwise fall back to an output/ folder beside this file.
// The directory itself is never removed or re-permissioned; only the
// output file gets an explicit 0644 so it stays readable on re-runs.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, HOLIDAY + "\n", "utf8");
chmodSync(outPath, 0o644);

console.log(HOLIDAY);
console.log(`(${[...HOLIDAY].length} characters)`);
