import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

describe('pagefind locale annotations', () => {
  it('LocaleLayout includes data-pagefind-filter for locale', () => {
    const content = readFileSync(join(process.cwd(), 'src/layouts/LocaleLayout.astro'), 'utf8');
    expect(content).toContain('data-pagefind-filter');
  });
  it('LocaleLayout marks main as pagefind-body', () => {
    const content = readFileSync(join(process.cwd(), 'src/layouts/LocaleLayout.astro'), 'utf8');
    expect(content).toContain('data-pagefind-body');
  });
});
