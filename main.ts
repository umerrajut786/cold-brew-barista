// The 3-Minute Barista: one cold brew concentrate recipe, at most 180
// characters, written to /output/entry.txt. Exact grams, a grind cue, a
// steep time, a dilution ratio, and the no-squeeze secret against bitterness.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string =
  '100g coarse (sea-salt) coffee + 800g cold water in jar; stir, cover, steep 16h room-temp. Paper-strain, chill; dilute 1:2 water/milk. Secret: never squeeze grounds—no bitterness.';
const cap = 180;

if (entry.length > cap) {
  throw new Error(`Entry is ${entry.length} characters, over the ${cap}-character cap.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
// Echo the recipe so the run log shows exactly what was entered.
console.log(entry);
