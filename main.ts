import { mkdirSync, writeFileSync } from "node:fs";

// The whole joke in one sentence: rehearsing the apology caused the
// lateness, and the rehearsal escalated into an argument with the
// mirror about tone — self-inflicted, good-natured, and sayable out
// loud while walking in late.
const WINNING_LINE: string =
  "Sorry I'm late, I practiced this apology in the mirror and got into an argument with myself about the tone.";

// Guard the entry's shape: exactly one line, exactly 107 characters.
// If a future tweak breaks either, fail loudly instead of silently
// submitting a different joke.
if (WINNING_LINE.includes("\n") || WINNING_LINE.length !== 107) {
  throw new Error(`entry must be one line of 107 chars, got ${WINNING_LINE.length}`);
}

const OUTPUT_DIR = "/output";
const ENTRY_PATH = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(ENTRY_PATH, WINNING_LINE + "\n", { encoding: "utf8" });
console.log(WINNING_LINE);
