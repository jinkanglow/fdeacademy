import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

describe('article diagrams', () => {
  it('every non-draft article contains an accessible diagram', () => {
    const root = join(process.cwd(), 'src', 'content', 'tracks');
    const missing: string[] = [];
    for (const dir of readdirSync(root, { withFileTypes: true }).filter((entry) => entry.isDirectory())) {
      for (const file of readdirSync(join(root, dir.name)).filter((name) => name.endsWith('.mdx'))) {
        const content = readFileSync(join(root, dir.name, file), 'utf8');
        if (/^draft:\s*true/m.test(content)) continue;
        if (!/<MermaidDiagram\s+alt=/.test(content) && !/<Diagram\s+[^>]*alt=/.test(content) && !/<figure>[\s\S]*?alt=/.test(content)) missing.push(`${dir.name}/${file}`);
      }
    }
    expect(missing).toEqual([]);
  });
});
