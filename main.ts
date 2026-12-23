import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line from a suitcase after the trip, told in three beats.
// Setup: everything the suitcase was made to carry, "just in case".
const SETUP = "I hauled outfits for a flood, a gala, and a snowstorm in Bali";
// Turn: what the traveller actually wore.
const TURN = "you wore one shirt for six days";
// Punch: the suitcase sets the record straight.
const PUNCH = "I'm not overweight, I'm over-promised.";

const ENTRY = `${SETUP}, ${TURN} — ${PUNCH}`;

// Guard: must not be empty or whitespace-only.
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be blank.");
}

// Guard: must be a single line (no CR, LF, VT, FF, NEL, or U+2028/U+2029).
if (/[\r\n\u000B\u000C\u0085\u2028\u2029]/.test(ENTRY)) {
  throw new Error("Entry must be a single line.");
}

// Guard: 1-160 Unicode code points (spread counts code points, not UTF-16 units).
const length = [...ENTRY].length;
if (length < 1 || length > 160) {
  throw new Error(`Entry must be 1-160 characters, got ${length}.`);
}

// Write exactly the entry: UTF-8, no trailing newline.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, { encoding: "utf8" });
