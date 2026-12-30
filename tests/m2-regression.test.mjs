import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
test('previous/next lesson URLs do not repeat locale segment', () => {
  const src = read('src/pages/[locale]/learn/[section]/[lesson].astro');
  assert.match(src, /e\.id\.split\('\/'\)\.slice\(1\)/);
  assert.doesNotMatch(src, /`\/\$\{locale\}\/learn\/\$\{e\.id\}\/`/);
});
test('lesson pages and chapter lists omit editorial status labels', () => {
  const lesson = read('src/pages/[locale]/learn/[section]/[lesson].astro');
  const chapter = read('src/pages/[locale]/learn/[section]/index.astro');
  for (const page of [lesson, chapter]) {
    assert.doesNotMatch(page, /demo-notice|demo-tag|data[.]status|editorial review pending/);
  }
});
