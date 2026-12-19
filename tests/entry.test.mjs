import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const expected = '100g coarse (sea-salt) coffee + 800g cold water in jar; stir, cover, steep 16h room-temp. Paper-strain, chill; dilute 1:2 water/milk. Secret: never squeeze grounds—no bitterness.';
test('writes the exact recipe within 180 characters', () => {
  const outputDir = mkdtempSync(join(tmpdir(), 'entry-'));
  const run = spawnSync(process.execPath, [join(root, 'main.ts')], { env: { ...process.env, MAKEFUN_OUTPUT_DIR: outputDir }, encoding: 'utf8' });
  assert.equal(run.status, 0, run.stderr);
  assert.equal(readFileSync(join(outputDir, 'entry.txt'), 'utf8'), expected + '\n');
  assert.ok(expected.length <= 180, `${expected.length} chars`);
  for (const cue of ['100g', '800g', 'coarse', '16h', '1:2', 'never squeeze']) assert.ok(expected.includes(cue), cue);
});
