import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const glossaryDir = join(process.cwd(), 'src/content/glossary');
const lessonsDir = join(process.cwd(), 'src/content/lessons');
let broken = 0;

const allSlugs = new Set();
for (const locale of ['en', 'zh']) {
  const localeDir = join(lessonsDir, locale);
  let dirs;
  try { dirs = readdirSync(localeDir, { withFileTypes: true }).filter(d => d.isDirectory()); } catch { continue; }
  for (const dir of dirs) {
    for (const file of readdirSync(join(localeDir, dir.name)).filter(f => f.endsWith('.mdx'))) {
      allSlugs.add(file.replace(/\.mdx$/, ''));
    }
  }
}

for (const file of readdirSync(glossaryDir).filter(f => f.endsWith('.json'))) {
  const data = JSON.parse(readFileSync(join(glossaryDir, file), 'utf8'));
  for (const slug of (data.relatedLessons || [])) {
    if (!allSlugs.has(slug)) {
      console.error(`BROKEN: ${file} → relatedLessons: ${slug}`);
      broken++;
    }
  }
}

if (broken) { console.error(`\n${broken} broken glossary link(s) found.`); process.exit(1); }
else { console.log('All glossary lesson links resolve.'); }
