import fs from 'node:fs';
import path from 'node:path';
import { Console } from 'node:console';
import process from 'node:process';

const output = new Console(process.stdout, process.stderr);

const root = 'src/content/lessons';
const files = [];
function walk(dir) {
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, item.name);
    if (item.isDirectory()) walk(file);
    else if (item.name.endsWith('.mdx')) files.push(file);
  }
}
walk(root);
const errors = [];
const locales = new Set(['en', 'zh']);
for (const file of files) {
  const source = fs.readFileSync(file, 'utf8');
  const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  const relative = path.relative(root, file).replaceAll('\\', '/');
  if (!frontmatter) { errors.push(`${file}: missing frontmatter`); continue; }
  for (const key of ['title', 'description', 'section', 'order', 'difficulty', 'estimatedMinutes', 'status']) {
    if (!new RegExp(`^${key}:`, 'm').test(frontmatter[1])) errors.push(`${file}: missing ${key}`);
  }
  if (!locales.has(relative.split('/')[0])) errors.push(`${file}: expected en/ or zh/ locale folder`);
}
if (!files.length) errors.push('No lesson files found');
if (errors.length) { output.error(errors.join('\n')); process.exit(1); }
output.log(`Content structure OK: ${files.length} locale lesson(s)`);
