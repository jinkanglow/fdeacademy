import { describe, it, expect } from 'vitest';

describe('project structure', () => {
  it('astro config exists and exports static output', async () => {
    const config = await import('../../astro.config');
    expect(config.default.output).toBe('static');
  }, 15000);
});
