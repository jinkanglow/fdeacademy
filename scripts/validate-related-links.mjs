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
      const inlineMatch = content.match(/^related:\s*\[([^\]]*)\]/m);
      const multilineMatch = content.match(/^related:\s*\n((?:\s+-\s+.+\n?)*)/m);
      let slugs = [];
      if (inlineMatch) {
        slugs = inlineMatch[1].split(',').map(s => s.trim().replace(/['"]/g, '')).filter(Boolean);
      } else if (multilineMatch) {
        slugs = multilineMatch[1].match(/^\s+-\s+(.+)/gm)?.map(s => s.replace(/^\s+-\s+/, '').replace(/['"]/g, '').trim()) || [];
      }
      if (slugs.length > 0) {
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
