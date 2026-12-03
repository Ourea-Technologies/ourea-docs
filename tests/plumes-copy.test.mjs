// SPDX-License-Identifier: BSD-2-Clause
// Copyright (c) 2026 Ourea Technologies
//
// KAN-3934: the plume pages state the member count the API counts (164:
// model_run.total_members and /api/v1/composition, RRFS 1), note RRFS's
// display-only members, link the plume guide on oureawx.com, and never call
// members "runs".
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const page = (p) => readFileSync(join(root, 'src/content/docs', p), 'utf8');
const GUIDE = 'https://oureawx.com/learn/snow-plumes';

for (const p of ['features/plumes.mdx', 'weather-api/ensemble.mdx']) {
  test(`${p}: 164 members from 5 ensembles at the point's own elevation, and the guide link`, () => {
    const s = page(p).replace(/\s+/g, ' ');
    assert.match(s, /164 ensemble members from 5 ensembles, for any point in the lower 48 at its own elevation/);
    assert.ok(s.includes(GUIDE), `${p} links ${GUIDE}`);
    assert.ok(!/\b169\b/.test(s), `${p} never says 169`);
    assert.ok(!/\bthe runs\b|\bmany runs\b/i.test(s), `${p} calls members members, not runs`);
  });
}

test('features/plumes.mdx notes RRFS m001-m005 are display-only and counted as 1', () => {
  const s = page('features/plumes.mdx').replace(/\s+/g, ' ');
  assert.match(s, /`m001` to `m005` are for reference only/);
  assert.match(s, /count RRFS as 1, so the total is 164/);
});
