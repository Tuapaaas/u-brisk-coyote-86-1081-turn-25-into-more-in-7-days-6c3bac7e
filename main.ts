// Turn $25 Into More in 7 Days: One Line
// Writes a single concrete flip plan to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Math: 5 x $4 = $20 + $5 fees = $25 in; 5 x $12 = $60 out ($35 profit);
// fallback 5 x $8 = $40 out ($15 profit). Line is 235 chars, gate allows 1-240.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Day 1: spend $20 on five thrift-store phone chargers at $4 each and $5 on listing fees; sell each for $12 on Marketplace by day 4 for $60 total, $35 profit by day 7; if none sell in 2 days, cut to $8 and relist daily, still $15 profit.";

if (LINE.length < 1 || LINE.length > 240) {
  throw new Error(`Gate: entry must be 1-240 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
