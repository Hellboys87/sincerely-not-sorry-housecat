import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The housecat's one-line apology: no apology at all, really —
// the spill framed as the coffee trespassing on the cat's keyboard
// and a favour to the keys, with the punchline aimed at the human's
// caffeine habit in the last few words.
const LINE =
  "I knocked your coffee over because it was sitting on my keyboard, and frankly those sticky keys needed a bath more than you needed caffeine.";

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
if (LINE !== LINE.trim() || /  /.test(LINE)) {
  throw new Error("line must not have leading/trailing or double spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
