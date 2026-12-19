// Design notes for this entry:
// - The recipe is deliberately concentrate-first, so one jar covers
//   several mornings instead of a single glass.
// - A 1:8 coffee-to-water steep keeps the concentrate strong enough
//   to survive milk without turning thin or sour.
// - Room-temperature steeping is specified because fridge-cold water
//   extracts noticeably slower over the same sixteen hours.
// - Dilution is given as a ratio rather than a fixed volume so the
//   drinker can scale it to any glass they own.
// The 3-Minute Barista: one cold brew concentrate recipe, at most 180
// characters, written to /output/entry.txt. Exact grams, a grind cue, a
// steep time, a dilution ratio, and the no-squeeze secret against bitterness.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string =
  '100g coarse (sea-salt) coffee + 800g cold water in jar; stir, cover, steep 16h room-temp. Paper-strain, chill; dilute 1:2 water/milk. Secret: never squeeze grounds—no bitterness.';
const cap = 180;
const requiredCues = ['100g', '800g', '16h', '1:2'];
for (const cue of requiredCues) {
  if (!entry.includes(cue)) {
    throw new Error(`Recipe is missing the ${cue} cue.`);
  }
}
const wordCount = entry.split(/\s+/).length;
if (wordCount < 20) {
  throw new Error('Recipe is too terse to follow reliably.');
}

if (entry.length > cap) {
  throw new Error(`Entry is ${entry.length} characters, over the ${cap}-character cap.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
// Echo the recipe so the run log shows exactly what was entered.
console.log(entry);
