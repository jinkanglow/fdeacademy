# M5: Search & Knowledge Discovery Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add bilingual search, an expanded glossary, related-content navigation, and a curriculum explorer so visitors can quickly find and traverse FDE knowledge.

**Architecture:** Pagefind Component UI replaces the Default UI for search, with `data-pagefind-filter` locale annotations. Glossary JSON gains `term_zh`/`definition_zh` fields. Lesson layout renders existing `related` frontmatter as navigation cards. Explore page gains client-side filtering by section and difficulty.

**Tech Stack:** Astro 5, Pagefind 1.x Component UI, TypeScript, Tailwind CSS 4, vanilla JS for client-side filtering.

**Spec:** `docs/superpowers/specs/2026-12-22-m5-search-knowledge-discovery-design.md`

## Global Constraints

- Astro static output, no backend or external services
- Cloudflare Pages deployment
- Existing routes must not break — both `/search`, `/glossary` and `/[locale]/search`, `/[locale]/glossary`
- `trailingSlash: 'never'` in Astro config
- Content schema changes must pass `astro check`
- Build must succeed: `npm run build` (includes pagefind postbuild)
- Chinese and English content coexist; locale filtering, not duplication

## Review Focus

1. A glossary term with `relatedArticles` referencing a slug that doesn't match any lesson — the link should be omitted, not render a broken href.
2. Search on a locale page should default to that locale's results but still allow cross-language search — a visitor who switches should not get zero results.
3. The explore page difficulty filter with no lessons matching a difficulty level — the UI should show an empty state, not break.
4. A lesson whose `related` array contains a slug that exists in EN but not ZH — the related card should only render if the lesson exists in the current locale.
5. Keyboard navigation in the search modal — Tab, Escape, Enter must all work correctly; focus must not escape the modal.

---

### Task 1: Pagefind Locale Annotations & Search Index

**Files:**
- Modify: `src/pages/[locale]/learn/[section]/[lesson].astro` — add `data-pagefind-filter` and `data-pagefind-body`
- Modify: `src/layouts/BaseLayout.astro` — add `data-pagefind-body` to `<main>`
- Modify: `src/layouts/LocaleLayout.astro` — add `data-pagefind-filter="locale"` meta and `data-pagefind-body` to `<main>`
- Create: `tests/unit/pagefind-annotations.test.ts`

**Interfaces:**
- Produces: All lesson pages emit `data-pagefind-filter="locale"` with value `en` or `zh`, and `data-pagefind-body` on the article content. Pagefind index includes a `locale` filter.

- [ ] **Step 1: Write failing test that checks locale layouts emit pagefind annotations**

```typescript
// tests/unit/pagefind-annotations.test.ts
import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

describe('pagefind locale annotations', () => {
  it('LocaleLayout includes data-pagefind-filter for locale', () => {
    const content = readFileSync(join(process.cwd(), 'src/layouts/LocaleLayout.astro'), 'utf8');
    expect(content).toContain('data-pagefind-filter');
  });
  it('LocaleLayout marks main as pagefind-body', () => {
    const content = readFileSync(join(process.cwd(), 'src/layouts/LocaleLayout.astro'), 'utf8');
    expect(content).toContain('data-pagefind-body');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/unit/pagefind-annotations.test.ts`
Expected: FAIL — neither annotation present yet.

- [ ] **Step 3: Add pagefind annotations to `LocaleLayout.astro`**

In the `<head>`, add `<meta data-pagefind-filter="locale[content]" content={locale} />`. On the `<main>` element, add `data-pagefind-body`. On the `<header>` and `<footer>`, add `data-pagefind-ignore`.

- [ ] **Step 4: Add pagefind annotations to `BaseLayout.astro`**

On `<main id="main-content">`, add `data-pagefind-body`. On Header and Footer slots/elements, add `data-pagefind-ignore` wrappers so nav text isn't indexed.

- [ ] **Step 5: Run test to verify it passes**

Run: `npx vitest run tests/unit/pagefind-annotations.test.ts`
Expected: PASS

- [ ] **Step 6: Run full build to verify pagefind indexes with locale filter**

Run: `npm run build`
Expected: Build succeeds. Pagefind output shows "Indexed N filters" with a nonzero number.

- [ ] **Step 7: Commit**

```bash
git add tests/unit/pagefind-annotations.test.ts src/layouts/LocaleLayout.astro src/layouts/BaseLayout.astro
git commit -m "add pagefind locale filter annotations to layouts"
```

---

### Task 2: Locale Search Pages with Pagefind Component UI

**Files:**
- Create: `src/pages/[locale]/search.astro`
- Modify: `src/pages/search.astro` — upgrade to Component UI
- Create: `tests/e2e/locale-search.spec.ts`

**Interfaces:**
- Consumes: Pagefind index with `locale` filter from Task 1
- Produces: `/en/search` and `/zh/search` pages with Pagefind Component UI, locale pre-filtered. `/search` page upgraded to Component UI.

- [ ] **Step 1: Create `/[locale]/search.astro` with Pagefind Component UI**

```astro
---
import LocaleLayout from '../../layouts/LocaleLayout.astro';
import { locales, localize, type Locale } from '../../data/curriculum';
export function getStaticPaths() { return locales.map((locale) => ({ params: { locale } })); }
const locale = Astro.params.locale as Locale;
---
```

Use `LocaleLayout`. Include a `<div id="search"></div>`. In a client-side `<script>`, import `PagefindUI` from `@pagefind/default-ui`, instantiate with `element: '#search'`, `showSubResults: true`, and pass `filters: { locale: locale }` by reading locale from a `data-locale` attribute on the container div.

- [ ] **Step 2: Upgrade `/search.astro` to Component UI**

Replace the existing Default UI import with the same Component UI pattern. No locale filter on this page (shows all languages).

- [ ] **Step 3: Write e2e test for locale search**

```typescript
// tests/e2e/locale-search.spec.ts
import { test, expect } from '@playwright/test';

test('EN search page loads and accepts queries', async ({ page }) => {
  await page.goto('/en/search');
  const input = page.locator('.pagefind-ui__search-input');
  await expect(input).toBeVisible();
});

test('ZH search page loads and accepts queries', async ({ page }) => {
  await page.goto('/zh/search');
  const input = page.locator('.pagefind-ui__search-input');
  await expect(input).toBeVisible();
});
```

- [ ] **Step 4: Run build and preview, then e2e tests**

Run: `npm run build && npx playwright test tests/e2e/locale-search.spec.ts`
Expected: Both tests pass.

- [ ] **Step 5: Commit**

```bash
git add src/pages/[locale]/search.astro src/pages/search.astro tests/e2e/locale-search.spec.ts
git commit -m "add locale-aware search pages with Pagefind Component UI"
```

---

### Task 3: Header Search Integration

**Files:**
- Modify: `src/components/layout/Header.astro` — replace search overlay form with Pagefind inline search
- Modify: `src/layouts/LocaleLayout.astro` — add search trigger to locale header nav

**Interfaces:**
- Consumes: Pagefind index (available after build at `/pagefind/`)
- Produces: Cmd/Ctrl+K opens search modal in both layout systems. Search icon in header navigates to `/search` or `/[locale]/search`.

- [ ] **Step 1: Update Header.astro search overlay**

Replace the existing form-based search overlay with an inline Pagefind Component UI instance. The overlay `<section>` already exists with id `search-overlay`. Replace the `<form>` with `<div id="header-search"></div>`. In the script, after `openSearch()`, initialize Pagefind into `#header-search` if not already initialized.

- [ ] **Step 2: Add search link to LocaleLayout header**

In `LocaleLayout.astro`, add a search link to the nav `links` array: `['search/', localize(locale, 'Search', '搜索')]`. This provides a simple nav link to `/[locale]/search`.

- [ ] **Step 3: Verify keyboard shortcut still works**

Run existing e2e test: `npx playwright test tests/e2e/search.spec.ts`
Expected: PASS — keyboard shortcut test should still pass.

- [ ] **Step 4: Commit**

```bash
git add src/components/layout/Header.astro src/layouts/LocaleLayout.astro
git commit -m "integrate search into header nav and locale layout"
```

---

### Task 4: Glossary Schema Expansion (Bilingual)

**Files:**
- Modify: `src/content.config.ts` — add `term_zh`, `definition_zh` optional fields to glossary schema
- Modify: all 25 `src/content/glossary/*.json` — add `term_zh` and `definition_zh`
- Modify: `tests/unit/glossary.test.ts` — add test for zh fields
- Create: `scripts/validate-glossary.mjs`

**Interfaces:**
- Produces: Every glossary JSON has `term_zh: string` and `definition_zh: string`. Schema validates them. `relatedArticles` entries reference valid lesson slugs.

- [ ] **Step 1: Write failing test for bilingual glossary fields**

```typescript
// Add to tests/unit/glossary.test.ts
it('every glossary entry has Chinese term and definition', () => {
  const dir = join(root, 'glossary');
  const missing: string[] = [];
  for (const file of readdirSync(dir).filter(f => f.endsWith('.json'))) {
    const data = JSON.parse(readFileSync(join(dir, file), 'utf8'));
    if (!data.term_zh || !data.definition_zh) missing.push(file);
  }
  expect(missing).toEqual([]);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/unit/glossary.test.ts`
Expected: FAIL — no glossary entry has `term_zh` yet.

- [ ] **Step 3: Update glossary schema in `src/content.config.ts`**

Add `term_zh: z.string().optional()` and `definition_zh: z.string().optional()` to the glossary schema. Also add `relatedLessons: z.array(z.string()).default([])` for linking to the lessons collection (distinct from the existing `relatedArticles` which targets tracks).

- [ ] **Step 4: Add Chinese translations to all 25 glossary JSON files**

Add `term_zh` and `definition_zh` to each file. Also populate `relatedLessons` with matching lesson slugs from `src/content/lessons/en/`. Example for `forward-deployed-engineer.json`:

```json
{
  "term": "Forward Deployed Engineer",
  "term_zh": "前线部署工程师",
  "definition": "An engineer who works on-site or close to a customer's operational environment, connecting technical implementation with real business requirements.",
  "definition_zh": "在客户运营环境现场或其附近工作的工程师，将技术实施与真实业务需求连接起来。",
  "relatedArticles": [],
  "relatedLessons": ["what-is-fde"],
  "aliases": ["FDE"]
}
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npx vitest run tests/unit/glossary.test.ts`
Expected: PASS

- [ ] **Step 6: Run `astro check` to verify schema**

Run: `npx astro check`
Expected: No type errors from glossary schema changes.

- [ ] **Step 7: Commit**

```bash
git add src/content.config.ts src/content/glossary/ tests/unit/glossary.test.ts
git commit -m "add bilingual glossary fields and Chinese translations"
```

---

### Task 5: Glossary Page Upgrade

**Files:**
- Modify: `src/pages/[locale]/glossary.astro` — render bilingual terms, alphabetical nav, lesson backlinks
- Modify: `src/pages/glossary.astro` — render lesson backlinks using `relatedLessons`
- Create: `tests/e2e/glossary-bilingual.spec.ts`

**Interfaces:**
- Consumes: Glossary collection with `term_zh`, `definition_zh`, `relatedLessons` from Task 4. Lessons collection for resolving backlinks.
- Produces: `/en/glossary` shows English terms with Chinese in parentheses. `/zh/glossary` shows Chinese terms with English in parentheses. Both show linked lessons. Alphabetical jump-nav at top.

- [ ] **Step 1: Rewrite `/[locale]/glossary.astro`**

Remove the hardcoded `localized` map. For each entry: use `entry.data.term_zh` when `locale === 'zh'` and it exists, else fall back to `entry.data.term`. Show the other-language term in parentheses. Render `relatedLessons` by looking up each slug in the lessons collection filtered to current locale. Add an alphabetical jump-nav: collect first letters of displayed terms, render as anchor links `#letter-A`, etc., with `id` attributes on each letter group.

- [ ] **Step 2: Update `/glossary.astro` to use `relatedLessons` for backlinks**

Replace the existing `relatedArticles` lookup (which targets tracks) with a `relatedLessons` lookup that finds lessons. Keep `relatedArticles` working too if any are populated.

- [ ] **Step 3: Write e2e test**

```typescript
// tests/e2e/glossary-bilingual.spec.ts
import { test, expect } from '@playwright/test';

test('EN glossary shows terms with Chinese annotations', async ({ page }) => {
  await page.goto('/en/glossary');
  await expect(page.locator('dt').first()).toBeVisible();
  // At least one term should contain Chinese characters
  const text = await page.locator('dl').textContent();
  expect(text).toMatch(/[\u4e00-\u9fff]/);
});

test('ZH glossary shows Chinese terms', async ({ page }) => {
  await page.goto('/zh/glossary');
  const firstTerm = page.locator('dt').first();
  await expect(firstTerm).toBeVisible();
  const text = await firstTerm.textContent();
  expect(text).toMatch(/[\u4e00-\u9fff]/);
});

test('glossary alphabetical nav exists', async ({ page }) => {
  await page.goto('/en/glossary');
  await expect(page.locator('nav[aria-label="Alphabetical index"]')).toBeVisible();
});
```

- [ ] **Step 4: Build and run e2e tests**

Run: `npm run build && npx playwright test tests/e2e/glossary-bilingual.spec.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/pages/[locale]/glossary.astro src/pages/glossary.astro tests/e2e/glossary-bilingual.spec.ts
git commit -m "upgrade glossary pages with bilingual display and alphabetical nav"
```

---

### Task 6: Related Content Navigation in Lessons

**Files:**
- Create: `src/components/discovery/RelatedLessons.astro`
- Modify: `src/pages/[locale]/learn/[section]/[lesson].astro` — replace inline related-lessons rendering with component
- Create: `tests/unit/related-lessons.test.ts`

**Interfaces:**
- Consumes: Lesson's `related` array (string slugs), lessons collection, current locale
- Produces: `<RelatedLessons>` component that renders related lesson cards with title, description, section badge, and reading time. Only renders lessons that exist in the current locale.

- [ ] **Step 1: Write failing test for related lesson slug resolution**

```typescript
// tests/unit/related-lessons.test.ts
import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'node:path';

describe('related lesson references', () => {
  it('every related slug in EN lessons resolves to an existing EN lesson file', () => {
    const lessonsDir = join(process.cwd(), 'src/content/lessons/en');
    const allSlugs = new Set<string>();
    const dirs = readdirSync(lessonsDir, { withFileTypes: true }).filter(d => d.isDirectory());
    for (const dir of dirs) {
      for (const file of readdirSync(join(lessonsDir, dir.name)).filter(f => f.endsWith('.mdx'))) {
        allSlugs.add(file.replace(/\.mdx$/, ''));
      }
    }
    const broken: string[] = [];
    for (const dir of dirs) {
      for (const file of readdirSync(join(lessonsDir, dir.name)).filter(f => f.endsWith('.mdx'))) {
        const content = readFileSync(join(lessonsDir, dir.name, file), 'utf8');
        const match = content.match(/^related:\s*\[([^\]]*)\]/m);
        if (match) {
          const slugs = match[1].split(',').map(s => s.trim().replace(/['"]/g, '')).filter(Boolean);
          for (const slug of slugs) {
            if (!allSlugs.has(slug)) broken.push(`${dir.name}/${file}: ${slug}`);
          }
        }
      }
    }
    expect(broken).toEqual([]);
  });
});
```

- [ ] **Step 2: Run test to check if any broken references exist**

Run: `npx vitest run tests/unit/related-lessons.test.ts`
Expected: PASS (or reveals broken slugs to fix).

- [ ] **Step 3: Create `RelatedLessons.astro` component**

```astro
---
import { localize, type Locale } from '../../data/curriculum';
interface LessonCard { title: string; description: string; section: string; estimatedMinutes: number; href: string; }
interface Props { locale: Locale; lessons: LessonCard[]; }
const { locale, lessons } = Astro.props;
---
```

Render a `<nav aria-label="Related lessons">` with a heading, then a grid of cards. Each card shows title, description (truncated to ~80 chars), section name, and reading time. Styled with existing Tailwind classes matching the site's card patterns (`border border-[var(--color-gray-200)]`, `rounded-lg`, `bg-white`, `p-4`).

- [ ] **Step 4: Wire `RelatedLessons` into the lesson page**

In `src/pages/[locale]/learn/[section]/[lesson].astro`, replace the existing inline `{relatedLessons.length > 0 && <nav class="related-lessons"...>}` block with `<RelatedLessons locale={locale} lessons={relatedCards} />` where `relatedCards` maps `relatedLessons` to `LessonCard` objects with correct hrefs.

- [ ] **Step 5: Run build and spot-check**

Run: `npm run build`
Expected: Build succeeds. Spot-check a lesson HTML in `dist/` to confirm related lesson cards render.

- [ ] **Step 6: Commit**

```bash
git add src/components/discovery/RelatedLessons.astro src/pages/[locale]/learn/[section]/[lesson].astro tests/unit/related-lessons.test.ts
git commit -m "add RelatedLessons component with cards in lesson pages"
```

---

### Task 7: Curriculum Explorer with Filters

**Files:**
- Modify: `src/pages/[locale]/explore.astro` — add lesson cards with section/difficulty filters
- Create: `src/components/discovery/ExploreFilters.astro` — filter UI and lesson card grid
- Create: `tests/e2e/explore.spec.ts`

**Interfaces:**
- Consumes: Lessons collection, sections from `curriculum.ts`, locale
- Produces: `/[locale]/explore` shows all lessons as filterable cards. Filters: section (checkboxes), difficulty (beginner/intermediate/advanced). Client-side JS toggles visibility. Shows lesson count.

- [ ] **Step 1: Create `ExploreFilters.astro` component**

Renders two filter groups: Section (one checkbox per section with localized name) and Difficulty (three buttons: beginner, intermediate, advanced). Below, a grid of lesson cards. Each card has `data-section` and `data-difficulty` attributes for JS filtering. Cards show: title, section badge, difficulty pill, estimated minutes.

- [ ] **Step 2: Add client-side filter script**

Inline `<script>` in the component. On checkbox/button change, read active filters, toggle `hidden` class on cards that don't match. Update a visible count element. When no filters active, show all. When filters produce zero results, show a "No lessons match" message.

- [ ] **Step 3: Rewrite `/[locale]/explore.astro`**

Fetch all lessons for the current locale. Pass them to `<ExploreFilters>`. Keep the existing intro text. Remove the old section-only list.

- [ ] **Step 4: Write e2e test**

```typescript
// tests/e2e/explore.spec.ts
import { test, expect } from '@playwright/test';

test('explore page shows lesson cards', async ({ page }) => {
  await page.goto('/en/explore');
  await expect(page.locator('[data-section]').first()).toBeVisible();
});

test('explore page filters by difficulty', async ({ page }) => {
  await page.goto('/en/explore');
  const allCards = await page.locator('[data-difficulty]').count();
  await page.getByRole('button', { name: 'Advanced' }).click();
  const visibleCards = await page.locator('[data-difficulty]:not(.hidden)').count();
  expect(visibleCards).toBeLessThan(allCards);
  expect(visibleCards).toBeGreaterThan(0);
});
```

- [ ] **Step 5: Build and run e2e**

Run: `npm run build && npx playwright test tests/e2e/explore.spec.ts`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add src/components/discovery/ExploreFilters.astro src/pages/[locale]/explore.astro tests/e2e/explore.spec.ts
git commit -m "add curriculum explorer with section and difficulty filters"
```

---

### Task 8: Validation Scripts & M5 Docs

**Files:**
- Create: `scripts/validate-related-links.mjs` — validates all `related` slugs resolve
- Create: `scripts/validate-glossary-links.mjs` — validates glossary `relatedLessons` resolve
- Create: `docs/implementation/M5_AUDIT.md`
- Create: `docs/implementation/M5_IMPLEMENTATION_PLAN.md` — pointer to this plan
- Create: `docs/implementation/M5_VERIFICATION.md`

**Interfaces:**
- Consumes: Glossary JSON, lesson MDX frontmatter
- Produces: Validation scripts that exit nonzero on broken links. Docs per M5 spec requirements.

- [ ] **Step 1: Create `scripts/validate-related-links.mjs`**

Read all lesson MDX files, extract `related` arrays from frontmatter, check each slug resolves to a file in the same locale. Exit 1 if any broken.

- [ ] **Step 2: Create `scripts/validate-glossary-links.mjs`**

Read all glossary JSON, check each `relatedLessons` slug resolves to a lesson file. Exit 1 if any broken.

- [ ] **Step 3: Run both scripts**

Run: `node scripts/validate-related-links.mjs && node scripts/validate-glossary-links.mjs`
Expected: Exit 0 (or fix broken references first).

- [ ] **Step 4: Write M5_AUDIT.md, M5_IMPLEMENTATION_PLAN.md, M5_VERIFICATION.md**

`M5_AUDIT.md`: document the pre-implementation state findings. `M5_IMPLEMENTATION_PLAN.md`: pointer to this plan file. `M5_VERIFICATION.md`: record actual build output, test results, and manual checks performed.

- [ ] **Step 5: Commit**

```bash
git add scripts/validate-related-links.mjs scripts/validate-glossary-links.mjs docs/implementation/
git commit -m "add M5 validation scripts and documentation"
```

---

### Task 9: Integration Verification

**Files:**
- No new files — this is verification only.

**Interfaces:**
- Consumes: Everything from Tasks 1–8.

- [ ] **Step 1: Run full test suite**

Run: `npm test`
Expected: All unit tests pass.

- [ ] **Step 2: Run astro check**

Run: `npx astro check`
Expected: No errors.

- [ ] **Step 3: Run production build**

Run: `npm run build`
Expected: Build succeeds. Pagefind indexes with locale filters.

- [ ] **Step 4: Run e2e tests**

Run: `npx playwright test`
Expected: All e2e tests pass, including new search, glossary, and explore tests.

- [ ] **Step 5: Run validation scripts**

Run: `node scripts/validate-related-links.mjs && node scripts/validate-glossary-links.mjs`
Expected: Exit 0.

- [ ] **Step 6: Manual browser verification**

Start preview server (`npm run preview`). Check:
- `/en/search` — type "RAG", see relevant results
- `/zh/search` — type "数据", see Chinese results
- `/en/glossary` — alphabetical nav works, Chinese annotations show, lesson links work
- `/zh/glossary` — Chinese terms display, English annotations show
- A lesson page — related lessons cards render and link correctly
- `/en/explore` — filter by difficulty, filter by section, combined filters
- Mobile viewport — search, glossary, explore all usable
- Keyboard: Cmd+K opens search, Escape closes, Tab navigates

- [ ] **Step 7: Update M5_VERIFICATION.md with actual results**

Record all outputs and findings.

- [ ] **Step 8: Final commit**

```bash
git add docs/implementation/M5_VERIFICATION.md
git commit -m "complete M5 verification"
```
