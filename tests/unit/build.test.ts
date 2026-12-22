import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

describe('project structure', () => {
  it('astro config exists and exports static output', () => {
    const configPath = join(process.cwd(), 'astro.config.ts');
    const content = readFileSync(configPath, 'utf8');
    expect(content).toContain("output: 'static'");
  });
});
