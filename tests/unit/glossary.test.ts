import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(process.cwd(), 'src', 'content');

describe('glossary terms', () => {
  it('every Term reference resolves to a glossary entry', () => {
    const ids = new Set(readdirSync(join(root, 'glossary')).filter((file) => file.endsWith('.json')).map((file) => file.replace(/\.json$/, '')));
    const missing: string[] = [];
    const tracks = join(root, 'tracks');
    for (const dir of readdirSync(tracks, { withFileTypes: true }).filter((entry) => entry.isDirectory())) {
      for (const file of readdirSync(join(tracks, dir.name)).filter((name) => name.endsWith('.mdx'))) {
        const content = readFileSync(join(tracks, dir.name, file), 'utf8');
        for (const match of content.matchAll(/<Term\s+id=["']([^"']+)["']/g)) if (!ids.has(match[1])) missing.push(`${dir.name}/${file}: ${match[1]}`);
      }
    }
    expect(missing).toEqual([]);
  });

  it('every glossary entry has Chinese term and definition', () => {
    const dir = join(root, 'glossary');
    const missing: string[] = [];
    for (const file of readdirSync(dir).filter(f => f.endsWith('.json'))) {
      const data = JSON.parse(readFileSync(join(dir, file), 'utf8'));
      if (!data.term_zh || !data.definition_zh) missing.push(file);
    }
    expect(missing).toEqual([]);
  });
});
