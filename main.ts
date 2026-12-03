import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The wallet today: drained to almost nothing, so one low-battery emoji
// says it all — no words, no numbers, just the empty feeling.
const walletEmoji = "🪫";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// The brief demands exactly one emoji and nothing else, so the file
// holds the emoji alone — no trailing newline, no space, no second glyph.
const entry = walletEmoji;
if ([...entry].length !== 1 || entry.length < 1 || entry.length > 280) {
  throw new Error("entry must be exactly one emoji");
}
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote entry.txt (${[...entry].length} emoji).`);
