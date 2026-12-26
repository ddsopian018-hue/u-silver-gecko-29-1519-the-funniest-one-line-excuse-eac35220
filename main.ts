import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry — I take notes by osmosis: forehead on page four of the agenda, eyes shut, absorbing the budget through my eyebrows. Go ahead, quiz me.";

/* Osmosis-notes frame: forehead on the agenda, budget absorbed through
   the eyebrows, capped by the bluff "quiz me" — one picturable mechanism. */
if (line.length < 1 || line.length > 160 || line.includes("\n")) {
  throw new Error(`entry line must be a single line of 1-160 chars, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
