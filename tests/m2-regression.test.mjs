import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
test('previous/next lesson URLs do not repeat locale segment', () => {
  const src = read('src/pages/[locale]/learn/[section]/[lesson].astro');
  assert.match(src, /e\.id\.split\('\/'\)\.slice\(1\)/);
  assert.doesNotMatch(src, /`\/\$\{locale\}\/learn\/\$\{e\.id\}\/`/);
});
test('demonstration lessons are navigable and visibly labeled', () => {
  const lesson = read('src/pages/[locale]/learn/[section]/[lesson].astro');
  const chapter = read('src/pages/[locale]/learn/[section]/index.astro');
  assert.doesNotMatch(lesson, /data\.status==='reviewed'/);
  assert.match(lesson, /demo-notice/);
  assert.match(chapter, /demo-tag/);
});
test('both language samples exist and have correct status', () => {
  for (const lang of ['en','zh']) {
    const sample = read(`src/content/lessons/${lang}/introduction/what-is-fde.mdx`);
    assert.match(sample, /status: demonstration/);
  }
});
