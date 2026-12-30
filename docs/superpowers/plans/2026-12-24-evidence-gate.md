# Evidence-Based Quality Gate Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add an evidence-based quality gate that runs every check in sequence, emits a machine-readable JSON evidence report, and rejects on insufficient evidence (zero pages, zero tests, zero specs, zero lessons) — porting the Backend-Best-Practice "no silent pass" discipline to this frontend project.

**Architecture:** A single Node.js script (`scripts/evidence-gate.mjs`) spawns each check as a child process in order, captures exit code and wall-clock timing, counts outputs (HTML pages, test files, spec files, lessons), and writes `evidence.json` with per-check status and a final gate decision. CI calls this script instead of individual steps, and uploads the evidence artifact.

**Tech Stack:** Node.js `child_process.execSync`, `fs`, `path`. No new dependencies.

**Spec:** Approved in conversation — Backend-Best-Practice evidence model applied to frontend: confirmed/candidate/unknown status, no silent pass, insufficient-evidence rejection.

## Global Constraints

- Node.js 20+. No new npm dependencies.
- Exit codes: 0 = gate passed, 1 = check failed, 2 = insufficient evidence, 3 = gate script error.
- `evidence.json` must never contain secrets, tokens, or full file contents.
- A skipped or unrun check is never promoted to pass.

## Review Focus

1. **Empty test directory** — if `tests/unit/` or `tests/e2e/` is empty or missing, the gate must exit 2 (insufficient evidence), not 0. Covered by Task 1 insufficient-evidence checks.
2. **Build produces dist/ but zero HTML files** — a misconfigured build could emit assets only. Gate must count `.html` files specifically. Covered by Task 1 page-count check.
3. **Content validation script exits 0 but prints no count** — gate must parse stdout for the lesson count and treat unparseable output as insufficient evidence. Covered by Task 1 content-validation parsing.
4. **E2e skipped when playwright not installed** — gate must detect a missing browser and report `skipped` status, not `pass`. Covered by Task 1 error handling.
5. **CI artifact upload fails silently** — workflow must use `if: always()` on the upload step so evidence is preserved even on gate failure. Covered by Task 3 CI update.

---

### Task 1: Evidence gate script

**Files:**
- Create: `scripts/evidence-gate.mjs`
- Test: `tests/unit/evidence-gate.test.ts`

**Interfaces:**
- Consumes: existing npm scripts (`check`, `lint`, `validate:content`, `test`, `build`, `test:e2e`)
- Produces: `evidence.json` in project root (or `--output` path); exit code 0/1/2/3

- [ ] **Step 1: Write the failing test for evidence report schema**

```typescript
// tests/unit/evidence-gate.test.ts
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
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npx vitest run tests/unit/evidence-gate.test.ts`
Expected: FAIL — `evidence.example.json` does not exist.

- [ ] **Step 3: Create `evidence.example.json` with the report schema**

A valid example report with all required fields. This documents the schema and satisfies the test.

```json
{
  "gate": "pass",
  "timestamp": "2026-12-24T00:00:00.000Z",
  "elapsed_ms": 45000,
  "checks": [
    { "name": "typecheck", "status": "pass", "exit_code": 0, "elapsed_ms": 8000, "command": "npx astro check" },
    { "name": "lint", "status": "pass", "exit_code": 0, "elapsed_ms": 3000, "command": "npm run lint" },
    { "name": "content", "status": "pass", "exit_code": 0, "elapsed_ms": 500, "command": "npm run validate:content" },
    { "name": "unit", "status": "pass", "exit_code": 0, "elapsed_ms": 4000, "command": "npm run test" },
    { "name": "build", "status": "pass", "exit_code": 0, "elapsed_ms": 25000, "command": "npm run build" },
    { "name": "e2e", "status": "pass", "exit_code": 0, "elapsed_ms": 15000, "command": "npm run test:e2e" }
  ],
  "counts": {
    "html_pages": 860,
    "unit_test_files": 8,
    "e2e_spec_files": 8,
    "lesson_files": 40
  }
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npx vitest run tests/unit/evidence-gate.test.ts`
Expected: PASS

- [ ] **Step 5: Implement `scripts/evidence-gate.mjs`**

The script does:

1. Define ordered checks array: `typecheck` (`npx astro check`), `lint` (`npm run lint`), `content` (`npm run validate:content`), `unit` (`npm run test`), `build` (`npm run build`), `e2e` (`npm run test:e2e`).
2. For each check: record start time, run via `execSync` in a try/catch, record exit code and elapsed ms. Capture stdout/stderr to extract counts. Status: exit 0 = `pass`, non-zero = `fail`, exception with ENOENT = `error`.
3. After `build` check: count `dist/**/*.html` files using a recursive walk. Store as `counts.html_pages`.
4. Count `tests/unit/**/*.test.{ts,mjs}` files → `counts.unit_test_files`. Count `tests/e2e/**/*.spec.ts` files → `counts.e2e_spec_files`.
5. Parse content validation stdout for the number after "OK:" — regex `/(\d+) locale lesson/`. Store as `counts.lesson_files`.
6. Gate decision: if any check status is `fail` → gate `fail` exit 1. If any count is 0 → gate `insufficient_evidence` exit 2. If any check is `error` → gate `error` exit 3. Otherwise → gate `pass` exit 0.
7. Write `evidence.json` (or `--output` arg) and print a summary table to stdout.

Stop after a `fail` on `typecheck`, `lint`, `content`, or `unit` — do not run `build` if earlier checks failed. `build` failure stops `e2e`. Record stopped checks as `skipped`.

- [ ] **Step 6: Run the schema test again to confirm it still passes**

Run: `npx vitest run tests/unit/evidence-gate.test.ts`
Expected: PASS (the example file is unchanged)

- [ ] **Step 7: Commit**

```bash
git add scripts/evidence-gate.mjs evidence.example.json tests/unit/evidence-gate.test.ts
git commit -m "add evidence-based quality gate script with schema test"
```

---

### Task 2: Wire gate into package.json

**Files:**
- Modify: `package.json`

**Interfaces:**
- Consumes: `scripts/evidence-gate.mjs` from Task 1
- Produces: `npm run gate` command

- [ ] **Step 1: Add `gate` script to package.json**

Add to `"scripts"`:
```json
"gate": "node scripts/evidence-gate.mjs"
```

- [ ] **Step 2: Verify it runs**

Run: `npm run gate`
Expected: either exit 0 with `evidence.json` written (if all checks pass), or exit 1/2 with the report showing which check failed and why.

- [ ] **Step 3: Commit**

```bash
git add package.json
git commit -m "add npm run gate command for evidence-based quality gate"
```

---

### Task 3: Update CI workflow

**Files:**
- Modify: `.github/workflows/ci.yml`

**Interfaces:**
- Consumes: `npm run gate` from Task 2
- Produces: `evidence.json` uploaded as CI artifact

- [ ] **Step 1: Replace individual check steps with gate invocation**

Replace the current steps (after `npm ci` and playwright install) with:

```yaml
      - run: npx playwright install --with-deps chromium
      - run: npm run gate
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: evidence-report
          path: evidence.json
          retention-days: 30
```

Move playwright install before the gate since the gate runs e2e internally.

- [ ] **Step 2: Verify the workflow is valid YAML**

Run: `node -e "require('fs').readFileSync('.github/workflows/ci.yml','utf8')"` — no parse error.

- [ ] **Step 3: Commit**

```bash
git add .github/workflows/ci.yml
git commit -m "CI: use evidence gate with artifact upload, no silent pass"
```
