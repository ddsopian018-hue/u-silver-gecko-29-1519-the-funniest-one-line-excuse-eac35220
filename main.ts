/*
 * The Funniest One-Line Excuse — osmosis edition.
 *
 * The joke: caught apparently asleep face-down on the meeting agenda,
 * the speaker insists this is not napping but a study technique.
 * Notes are absorbed by osmosis, forehead pressed to page four,
 * the budget seeping in through the eyebrows. The confident closer
 * ("Go ahead, quiz me.") sells the bluff — nobody quizzes a person
 * who sounds that sure of their eyebrows.
 *
 * This program simply validates the line against the competition
 * rules (1-160 characters, exactly one line) and writes it to
 * entry.txt inside the grader-provided output directory.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself: one line, well under the 160-character cap.
const line =
  "Sorry — I take notes by osmosis: forehead on page four of the agenda, eyes shut, absorbing the budget through my eyebrows. Go ahead, quiz me.";

/*
 * Guard rails, checked before anything touches disk:
 *  - the line must be non-empty and at most 160 characters;
 *  - it must not contain a newline, because the whole point of
 *    the competition is that the excuse fits on a single line.
 * Throwing here fails loudly instead of submitting a bad entry.
 * Validating before the mkdir/write also means a rejected line
 * leaves no half-written entry.txt behind for the grader to read,
 * so the failure mode is a clean non-zero exit, never a corrupt
 * or over-length artifact that could be scored as-is.
 */
if (line.length < 1 || line.length > 160) {
  throw new Error(`excuse must be 1-160 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("excuse must be a single line, no newlines allowed");
}

/*
 * The grader tells us where output belongs via MAKEFUN_OUTPUT_DIR.
 * When that variable is absent (local runs, manual checks), fall
 * back to /output so behaviour stays predictable either way.
 * mkdir with recursive:true makes the run idempotent: a fresh
 * empty folder and an already-existing one both work.
 */
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// entry.txt carries the line plus a trailing newline, nothing else.
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");

// Echo the excuse so a human running this sees exactly what shipped.
console.log(line);
