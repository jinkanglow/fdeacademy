import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

describe('related lesson references', () => {
  it('every related slug in EN lessons resolves to an existing EN lesson file', () => {
    const lessonsDir = join(process.cwd(), 'src/content/lessons/en');
    const allSlugs = new Set<string>();
    const dirs = readdirSync(lessonsDir, { withFileTypes: true }).filter(d => d.isDirectory());
    for (const dir of dirs) {
      for (const file of readdirSync(join(lessonsDir, dir.name)).filter(f => f.endsWith('.mdx'))) {
        allSlugs.add(file.replace(/\.mdx$/, ''));
      }
    }
    const broken: string[] = [];
    for (const dir of dirs) {
      for (const file of readdirSync(join(lessonsDir, dir.name)).filter(f => f.endsWith('.mdx'))) {
        const content = readFileSync(join(lessonsDir, dir.name, file), 'utf8');
        const match = content.match(/^related:\s*\[([^\]]*)\]/m);
        if (match) {
          const slugs = match[1].split(',').map(s => s.trim().replace(/['"]/g, '')).filter(Boolean);
          for (const slug of slugs) {
            if (!allSlugs.has(slug)) broken.push(`${dir.name}/${file}: ${slug}`);
          }
        }
      }
    }
    expect(broken).toEqual([]);
  });
});
