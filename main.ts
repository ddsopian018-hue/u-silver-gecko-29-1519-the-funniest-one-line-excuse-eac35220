import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry — I was counting the 47 ceiling tiles to stay awake and tile 31 proposed, so I couldn't just leave before the vows.";

/* Countable-detail frame: 47 tiles, tile 31 proposes — specific enough
   to stay fresh, short enough to sound blurted on waking. */
if (line.length < 1 || line.length > 160 || line.includes("\n")) {
  throw new Error(`entry line must be a single line of 1-160 chars, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
