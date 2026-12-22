import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const lessonsDir = join(process.cwd(), 'src/content/lessons');
const locales = ['en', 'zh'];
let broken = 0;

for (const locale of locales) {
  const localeDir = join(lessonsDir, locale);
  const allSlugs = new Set();
  let dirs;
  try { dirs = readdirSync(localeDir, { withFileTypes: true }).filter(d => d.isDirectory()); } catch { continue; }
  for (const dir of dirs) {
    for (const file of readdirSync(join(localeDir, dir.name)).filter(f => f.endsWith('.mdx'))) {
      allSlugs.add(file.replace(/\.mdx$/, ''));
    }
  }
  for (const dir of dirs) {
    for (const file of readdirSync(join(localeDir, dir.name)).filter(f => f.endsWith('.mdx'))) {
      const content = readFileSync(join(localeDir, dir.name, file), 'utf8');
      const match = content.match(/^related:\s*\[([^\]]*)\]/m);
      if (match) {
        const slugs = match[1].split(',').map(s => s.trim().replace(/['"]/g, '')).filter(Boolean);
        for (const slug of slugs) {
          if (!allSlugs.has(slug)) {
            console.error(`BROKEN: ${locale}/${dir.name}/${file} → related: ${slug}`);
            broken++;
          }
        }
      }
    }
  }
}

if (broken) { console.error(`\n${broken} broken related link(s) found.`); process.exit(1); }
else { console.log('All related links resolve.'); }
