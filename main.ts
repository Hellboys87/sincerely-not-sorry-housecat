import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The housecat's one-line apology: shameless, no genuine regret,
// the spill framed as the coffee's fault and a favour to the keys.
const LINE =
  "Sorry, but your coffee was squatting on the warmest keys of my keyboard, so I tipped it over and gave the keys the bath they deserved.";

// Validate: one single sentence, 1-200 characters, no embedded
// newline, exactly one terminal period and no other sentence-ending
// punctuation anywhere in the line.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line must be 1-200 characters, got ${LINE.length}`);
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("line must not contain a newline or carriage return");
}
if (!LINE.endsWith(".")) {
  throw new Error("line must end with a single period");
}
if (/[.!?]/.test(LINE.slice(0, -1))) {
  throw new Error("line must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
