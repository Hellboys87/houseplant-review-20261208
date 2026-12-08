// houseplant-review-20261208 — the review a houseplant would give its caretaker.
// Node stdlib only, no dependencies, no network, no writes into the repo.
//
// Why this line: it is a deadpan performance review from the plant itself,
// not a plea for water. Three beats pace the joke — the watering is a rumor,
// the light is a parking spot, and the human is shocked by the one thing
// the plant warned about by dropping a leaf. "Two stars" is the plant's
// rating of its human, and "Would not photosynthesize again" closes the
// review in the plant's own voice, in its own terms. Plant voice first,
// then comic timing, then originality, then economy: one line, no filler.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Performance review: waters me like a rumor, parks me in a corner for the light, then acts shocked when I drop a leaf. Two stars. Would not photosynthesize again.";

// Defensive guard: the gate rejects entries outside 1–199 chars, so fail
// loudly here instead of submitting bad output.
if (LINE.trim().length === 0 || LINE.length < 1 || LINE.length > 199) {
  throw new Error(
    `entry line must be 1-199 chars, got ${LINE.length}: ${JSON.stringify(LINE)}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to ${outDir}/entry.txt`);
console.log(LINE);
