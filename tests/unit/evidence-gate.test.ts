import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

describe('evidence gate report schema', () => {
  it('evidence.example.json matches required schema', () => {
    const report = JSON.parse(readFileSync(join(process.cwd(), 'evidence.example.json'), 'utf8'));
    expect(report).toHaveProperty('gate');
    expect(report).toHaveProperty('checks');
    expect(report).toHaveProperty('timestamp');
    expect(report).toHaveProperty('counts');
    expect(['pass', 'fail', 'insufficient_evidence', 'error']).toContain(report.gate);
    for (const check of report.checks) {
      expect(check).toHaveProperty('name');
      expect(check).toHaveProperty('status');
      expect(check).toHaveProperty('exit_code');
      expect(check).toHaveProperty('elapsed_ms');
      expect(['pass', 'fail', 'skipped', 'error']).toContain(check.status);
    }
    expect(report.counts).toHaveProperty('html_pages');
    expect(report.counts).toHaveProperty('unit_test_files');
    expect(report.counts).toHaveProperty('e2e_spec_files');
    expect(report.counts).toHaveProperty('lesson_files');
  });
});
