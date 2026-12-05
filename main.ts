// The End Is Nigh: Funniest Doomsday Prediction
// make.fun bounty u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b
//
// One line: the day the world ends, plus a short funny reason.
// The judge compares lines two at a time on: a committed date + reason,
// joke quality, fit between day and reason, invention, and tightness.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "March 14, 2032 — Pi Day, when the universe finally rounds itself down to zero.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters.
// Fail loudly here rather than shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 chars, got ${LINE.length}`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
