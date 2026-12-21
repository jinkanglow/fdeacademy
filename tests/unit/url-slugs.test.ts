import { describe, it, expect } from 'vitest';
import { readdirSync } from 'fs';
import { join } from 'path';

const TRACKS_DIR = join(process.cwd(), 'src', 'content', 'tracks');

describe('url slugs', () => {
  it('all track directory names are lowercase hyphenated', () => {
    const dirs = readdirSync(TRACKS_DIR, { withFileTypes: true })
      .filter(d => d.isDirectory())
      .map(d => d.name);
    for (const dir of dirs) {
      expect(dir).toMatch(/^[a-z][a-z0-9-]*$/);
    }
  });

  it('all MDX filenames are lowercase hyphenated', () => {
    const dirs = readdirSync(TRACKS_DIR, { withFileTypes: true })
      .filter(d => d.isDirectory());
    for (const dir of dirs) {
      const files = readdirSync(join(TRACKS_DIR, dir.name))
        .filter(f => f.endsWith('.mdx'));
      for (const file of files) {
        const slug = file.replace('.mdx', '');
        expect(slug).toMatch(/^[a-z][a-z0-9-]*$/);
      }
    }
  });
});
