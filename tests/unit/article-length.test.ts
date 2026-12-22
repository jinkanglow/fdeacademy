import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const TRACKS_DIR = join(process.cwd(), 'src', 'content', 'tracks');

describe('curriculum length', () => {
  it('each English non-draft article has at least 500 body words', () => {
    const shortArticles: string[] = [];
    for (const track of readdirSync(TRACKS_DIR, { withFileTypes: true }).filter((entry) => entry.isDirectory())) {
      if (track.name.startsWith('zh-')) continue;
      for (const file of readdirSync(join(TRACKS_DIR, track.name)).filter((name) => name.endsWith('.mdx'))) {
        const source = readFileSync(join(TRACKS_DIR, track.name, file), 'utf8');
        if (/^draft:\s*true/m.test(source)) continue;
        const body = source.replace(/^---[\s\S]*?---\s*/, '').replace(/<[^>]+>/g, ' ');
        const wordCount = body.match(/[\p{L}\p{N}]+(?:['\-][\p{L}\p{N}]+)*/gu)?.length ?? 0;
        if (wordCount < 500) shortArticles.push(`${track.name}/${file}: ${wordCount}`);
      }
    }
    expect(shortArticles).toEqual([]);
  });
});
