import { execSync } from 'node:child_process';
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const outputArg = process.argv.indexOf('--output');
let outputPath = join(root, 'evidence.json');
if (outputArg !== -1) {
  const val = process.argv[outputArg + 1];
  if (!val || val.startsWith('--')) {
    console.error('Usage: evidence-gate.mjs [--output <path>]');
    process.exit(3);
  }
  outputPath = val;
}

const checks = [
  { name: 'typecheck', command: 'npx astro check' },
  { name: 'lint', command: 'npm run lint' },
  { name: 'content', command: 'npm run validate:content', captureStdout: true },
  { name: 'unit', command: 'npm run test' },
  { name: 'build', command: 'npm run build' },
  { name: 'e2e', command: 'npm run test:e2e' },
];

function walkCount(dir, ext) {
  let count = 0;
  let entries;
  try { entries = readdirSync(dir, { withFileTypes: true }); } catch { return 0; }
  for (const e of entries) {
    const full = join(dir, e.name);
    if (e.isDirectory()) count += walkCount(full, ext);
    else if (e.name.endsWith(ext)) count++;
  }
  return count;
}

const results = [];
let contentStdout = '';
let blocked = false;

for (const check of checks) {
  if (blocked) {
    results.push({ name: check.name, status: 'skipped', exit_code: null, elapsed_ms: 0, command: check.command });
    continue;
  }
  const start = Date.now();
  let exitCode = 0;
  let stdout = '';
  const useCapture = check.captureStdout;
  try {
    const buf = execSync(check.command, {
      cwd: root,
      stdio: useCapture ? ['pipe', 'pipe', 'pipe'] : 'inherit',
      timeout: 600_000,
    });
    if (useCapture) stdout = buf.toString();
  } catch (err) {
    if (err.code === 'ENOENT') {
      results.push({ name: check.name, status: 'error', exit_code: null, elapsed_ms: Date.now() - start, command: check.command });
      blocked = true;
      continue;
    }
    exitCode = err.status ?? 1;
    if (useCapture) stdout = err.stdout?.toString() ?? '';
  }
  const elapsed = Date.now() - start;
  const status = exitCode === 0 ? 'pass' : 'fail';
  results.push({ name: check.name, status, exit_code: exitCode, elapsed_ms: elapsed, command: check.command });
  if (check.name === 'content') contentStdout = stdout;
  if (status === 'fail') blocked = true;
}

const unitTestFiles = walkCount(join(root, 'tests', 'unit'), '.test.ts')
  + walkCount(join(root, 'tests', 'unit'), '.test.mjs');
const e2eSpecFiles = walkCount(join(root, 'tests', 'e2e'), '.spec.ts');
const htmlPages = walkCount(join(root, 'dist'), '.html');

let lessonFiles = 0;
const lessonMatch = contentStdout.match(/(\d+) locale lesson/);
if (lessonMatch) lessonFiles = parseInt(lessonMatch[1], 10);
if (!lessonMatch && results.find(r => r.name === 'content')?.status === 'pass') {
  lessonFiles = walkCount(join(root, 'src', 'content', 'lessons'), '.mdx');
}

const counts = { html_pages: htmlPages, unit_test_files: unitTestFiles, e2e_spec_files: e2eSpecFiles, lesson_files: lessonFiles };

const hasFail = results.some(r => r.status === 'fail');
const hasError = results.some(r => r.status === 'error');
const insufficientEvidence = (results.find(r => r.name === 'build')?.status === 'pass' && htmlPages === 0)
  || unitTestFiles === 0
  || e2eSpecFiles === 0
  || lessonFiles === 0;

let gate;
let exitCode;
if (hasFail) { gate = 'fail'; exitCode = 1; }
else if (insufficientEvidence) { gate = 'insufficient_evidence'; exitCode = 2; }
else if (hasError) { gate = 'error'; exitCode = 3; }
else { gate = 'pass'; exitCode = 0; }

const totalElapsed = results.reduce((s, r) => s + r.elapsed_ms, 0);
const report = {
  gate,
  timestamp: new Date().toISOString(),
  elapsed_ms: totalElapsed,
  checks: results,
  counts,
};

writeFileSync(outputPath, JSON.stringify(report, null, 2) + '\n');

console.log('\n╔══════════════════════════════════════════╗');
console.log('║        EVIDENCE GATE REPORT              ║');
console.log('╠══════════════════════════════════════════╣');
for (const r of results) {
  const icon = r.status === 'pass' ? 'PASS' : r.status === 'fail' ? 'FAIL' : r.status === 'skipped' ? 'SKIP' : 'ERR ';
  const time = r.elapsed_ms > 0 ? `${(r.elapsed_ms / 1000).toFixed(1)}s` : '-';
  console.log(`║  ${icon}  ${r.name.padEnd(12)} ${time.padStart(8)}       ║`);
}
console.log('╠══════════════════════════════════════════╣');
console.log(`║  HTML pages:      ${String(counts.html_pages).padStart(6)}               ║`);
console.log(`║  Unit test files: ${String(counts.unit_test_files).padStart(6)}               ║`);
console.log(`║  E2E spec files:  ${String(counts.e2e_spec_files).padStart(6)}               ║`);
console.log(`║  Lesson files:    ${String(counts.lesson_files).padStart(6)}               ║`);
console.log('╠══════════════════════════════════════════╣');
console.log(`║  GATE: ${gate.toUpperCase().padEnd(33)}║`);
console.log('╚══════════════════════════════════════════╝');
console.log(`\nEvidence written to ${outputPath}`);

process.exit(exitCode);
