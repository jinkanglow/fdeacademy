# M5 Pre-Implementation Audit

**Date:** 2026-12-22

## Repository State

- Branch: `2026-12-21-fde-academy`
- Astro 5 + TypeScript + Tailwind CSS 4 + MDX
- 96 lesson files across 8 sections (EN + ZH)
- 25 glossary JSON entries
- Bilingual routing via `/[locale]/...`

## Pre-existing Issues Found

1. **Build failure in LocaleLayout.astro line 7** — Double-escaped regex (`\\/`) caused esbuild parse error. Fixed in Task 1.
2. **article-length.test.ts failure** — Pre-existing test checking word count thresholds fails for some articles. Not an M5 blocker.
3. **Glossary had only 1 hardcoded Chinese translation** (Ontology) — All other entries were English-only in the locale view.
4. **Pagefind indexed 194 pages but had 0 filters** — No locale filtering was configured.
5. **Search page used Default UI** — Pagefind recommended Component UI in build output.
6. **Related lessons in frontmatter were rendered as plain links** — No description, section, or reading time shown.
7. **Explore page listed only section names** — No lesson cards, no filtering capability.

## M4.1 Status

Content exists for all 8 sections in both languages. The article-length test failure suggests some articles may be below the 1,500-word threshold. This is a content-quality issue, not an M5 engineering blocker.
