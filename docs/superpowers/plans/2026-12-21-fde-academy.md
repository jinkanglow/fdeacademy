# FDE Academy Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a static educational website that teaches what Forward Deployed Engineers are, organized into five learning tracks, with diagrams, search, and professional reading experience.

**Architecture:** Astro 5.x static site with MDX content collections, Tailwind CSS v4 design tokens, React islands only for search/mobile-nav/TOC, Pagefind static search. Five learning tracks with 4 articles each (20 articles total), plus homepage, track landings, glossary, about, and search pages.

**Tech Stack:** Astro 5.x, TypeScript (strict), Tailwind CSS 4.x, React 18, MDX, Pagefind, Vitest, Playwright

**Spec:** `docs/architecture/ARCHITECTURE.md`, `INFORMATION_ARCHITECTURE.md`, `CONTENT_DESIGN.md`, `UI_UX_SPEC.md`, `QUALITY_STRATEGY.md`, `DECISIONS.md`

## Global Constraints

- Node.js 20 LTS
- Astro output mode: `'static'` only — no `server` or `hybrid`
- Zero third-party runtime dependencies — no external scripts, fonts CDN, or API calls
- JavaScript budget: < 20 KB compressed on article pages
- Page weight budget: < 200 KB compressed on article pages
- Font budget: < 60 KB (Inter Latin subset WOFF2 + JetBrains Mono Latin subset WOFF2)
- WCAG 2.1 AA compliance — 4.5:1 contrast for body text, 3:1 for large text
- Tailwind v4 uses CSS-based `@theme` configuration, not `tailwind.config.ts`
- `trailingSlash: 'never'` in Astro config
- All track slugs: `business`, `data-architecture`, `software-deployment`, `ai-engineering`, `enterprise-delivery`

## Review Focus

1. **MDX file with missing `relatedArticles` frontmatter** — build should fail with a schema validation error naming the file and field, not silently produce a page with no related links.
2. **Article accessed directly by URL (not via track navigation)** — reader should see breadcrumbs, sidebar with track context, and prev/next nav, not a stripped-down orphan page.
3. **Glossary `<Term>` referencing a non-existent glossary entry id** — build should fail or unit test should catch it, not render a dead link to `/glossary#undefined`.
4. **Browser with JavaScript disabled** — all content, navigation, and diagrams remain fully readable; only search input, TOC scroll-spy, and sidebar collapse degrade.
5. **Mobile viewport (375px) with long article title or code block** — no horizontal overflow on the page; code blocks get horizontal scroll within their container; titles wrap gracefully.

---

## Milestone 1: Foundation

### Task 1: Project Scaffold and Toolchain

**Files:**
- Create: `package.json`
- Create: `astro.config.ts`
- Create: `tsconfig.json`
- Create: `src/styles/global.css`
- Create: `src/pages/index.astro`
- Create: `vitest.config.ts`
- Create: `playwright.config.ts`
- Create: `.gitignore`
- Test: `tests/unit/build.test.ts`

**Interfaces:**
- Consumes: nothing (first task)
- Produces: working Astro dev server at `localhost:4321`, `npm run build` succeeds, `npm test` runs Vitest, `npx playwright test` runs (even with 0 tests)

- [ ] **Step 1: Initialize git repo**

```bash
cd "c:/Users/lowji/Desktop/Forward Deployed Engineering Website"
git init
```

- [ ] **Step 2: Create `package.json` with dependencies**

Dependencies: `astro@^5`, `@astrojs/mdx`, `@astrojs/react`, `@astrojs/sitemap`, `@astrojs/tailwind` (or Astro's v4 Tailwind integration — check if `@astrojs/tailwind` supports v4; if not, use Vite's built-in PostCSS with `@tailwindcss/postcss`), `react`, `react-dom`, `pagefind`, `typescript`.

Dev dependencies: `vitest`, `@playwright/test`, `eslint`, `@typescript-eslint/parser`, `@typescript-eslint/eslint-plugin`, `eslint-plugin-astro`.

Scripts: `dev`, `build`, `preview`, `test` (vitest run), `test:e2e` (playwright test), `check` (astro check), `lint` (eslint .).

- [ ] **Step 3: Run `npm install`**

```bash
npm install
```

- [ ] **Step 4: Create `astro.config.ts`**

```typescript
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  output: 'static',
  trailingSlash: 'never',
  integrations: [mdx(), react(), sitemap()],
});
```

Note: Tailwind v4 integrates via CSS `@import "tailwindcss"` in `global.css` and Vite's PostCSS — no Astro integration plugin needed if using `@tailwindcss/postcss`. Check Astro 5 + Tailwind v4 compatibility and use whichever approach works.

- [ ] **Step 5: Create `tsconfig.json`**

Extend `astro/tsconfigs/strict`. Add path alias `@diagrams/*` → `src/assets/diagrams/*`.

- [ ] **Step 6: Create `src/styles/global.css` with Tailwind v4 `@theme` and design tokens**

Import Tailwind. Define all design tokens from UI_UX_SPEC.md §2 as `@theme` values: color palette (primary, accent, track colors, semantic, grays), typography scale (fluid clamp values), spacing scale, border radius. Set `--font-body`, `--font-heading`, `--font-mono` stacks.

- [ ] **Step 7: Create `src/pages/index.astro` — minimal placeholder**

An Astro page that imports `global.css` and renders `<h1>FDE Academy</h1>`. This proves the build pipeline works end-to-end.

- [ ] **Step 8: Create `vitest.config.ts`**

```typescript
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tests/unit/**/*.test.ts'],
  },
});
```

- [ ] **Step 9: Create `playwright.config.ts`**

Configure: `webServer` runs `npm run preview` on port 4321, `testDir` is `tests/e2e`, projects for Chromium and Firefox, viewports 375/768/1280/1920.

- [ ] **Step 10: Create `.gitignore`**

Ignore: `node_modules/`, `dist/`, `.astro/`, `.env`.

- [ ] **Step 11: Write failing build test**

Create `tests/unit/build.test.ts`:
```typescript
import { describe, it, expect } from 'vitest';

describe('project structure', () => {
  it('astro config exists and exports static output', async () => {
    const config = await import('../../astro.config');
    expect(config.default.output).toBe('static');
  });
});
```

- [ ] **Step 12: Run test to verify it passes**

```bash
npm test
```

- [ ] **Step 13: Verify dev server starts**

```bash
npm run dev -- --host 0.0.0.0 &
# wait a few seconds, then curl localhost:4321
# verify "FDE Academy" appears in response
```

- [ ] **Step 14: Verify build succeeds**

```bash
npm run build
```
Expected: `dist/index.html` exists.

- [ ] **Step 15: Commit**

```bash
git add -A
git commit -m "M1: scaffold Astro project with Tailwind v4, Vitest, Playwright"
```

---

### Task 2: Content Collections and Schema

**Files:**
- Create: `content/config.ts`
- Create: `content/track-meta/business.json`
- Create: `content/track-meta/data-architecture.json`
- Create: `content/track-meta/software-deployment.json`
- Create: `content/track-meta/ai-engineering.json`
- Create: `content/track-meta/enterprise-delivery.json`
- Create: `content/glossary/ontology.json` (one sample entry)
- Create: `content/tracks/business/domain-modeling.mdx` (stub with valid frontmatter)
- Test: `tests/unit/content-schema.test.ts`

**Interfaces:**
- Consumes: Astro project from Task 1
- Produces: `getCollection('tracks')` returns typed articles, `getCollection('trackMeta')` returns track metadata, `getCollection('glossary')` returns glossary entries. Schema validation rejects invalid frontmatter at build time.

- [ ] **Step 1: Write failing test for content schema validation**

Create `tests/unit/content-schema.test.ts`:
```typescript
import { describe, it, expect } from 'vitest';
import { z } from 'astro/zod';

const trackEnum = ['business', 'data-architecture', 'software-deployment', 'ai-engineering', 'enterprise-delivery'] as const;

const articleSchema = z.object({
  title: z.string().max(80),
  description: z.string().max(200),
  track: z.enum(trackEnum),
  order: z.number().int().positive(),
  readingTime: z.number().int().positive(),
  prerequisites: z.array(z.string()).default([]),
  relatedArticles: z.array(z.string()).min(1),
  keywords: z.array(z.string()).min(1),
  lastUpdated: z.coerce.date(),
  draft: z.boolean().default(false),
});

describe('article schema', () => {
  it('accepts valid frontmatter', () => {
    const result = articleSchema.safeParse({
      title: 'Domain Modeling',
      description: 'How FDEs decompose a business into entities and rules',
      track: 'business',
      order: 1,
      readingTime: 10,
      relatedArticles: ['data-architecture/data-modeling'],
      keywords: ['domain model', 'entities'],
      lastUpdated: '2026-12-21',
    });
    expect(result.success).toBe(true);
  });

  it('rejects missing relatedArticles', () => {
    const result = articleSchema.safeParse({
      title: 'Test',
      description: 'Test',
      track: 'business',
      order: 1,
      readingTime: 5,
      keywords: ['test'],
      lastUpdated: '2026-12-21',
    });
    expect(result.success).toBe(false);
  });

  it('rejects invalid track name', () => {
    const result = articleSchema.safeParse({
      title: 'Test',
      description: 'Test',
      track: 'invalid-track',
      order: 1,
      readingTime: 5,
      relatedArticles: ['x/y'],
      keywords: ['test'],
      lastUpdated: '2026-12-21',
    });
    expect(result.success).toBe(false);
  });
});
```

- [ ] **Step 2: Run test to verify it fails** (zod import may not resolve yet)

```bash
npm test -- tests/unit/content-schema.test.ts
```

- [ ] **Step 3: Create `content/config.ts`**

Implement the three collections (`tracks`, `trackMeta`, `glossary`) with the schemas from CONTENT_DESIGN.md §1. Use `reference('tracks')` for `relatedArticles` and `prerequisites` in the article schema. The test above uses standalone Zod for validation; `content/config.ts` uses Astro's `defineCollection` with the same shape.

- [ ] **Step 4: Create all 5 track-meta JSON files**

Each file contains: `title`, `description` (from CONTENT_DESIGN.md §2 track tables), `whatYouLearn` (3–5 bullet strings), `icon` (emoji), `color` (CSS custom property name like `--track-business`), `order` (1–5).

- [ ] **Step 5: Create sample glossary entry `content/glossary/ontology.json`**

```json
{
  "term": "Ontology",
  "definition": "A structured model of concepts and relationships within a business domain.",
  "relatedArticles": ["business/business-ontology"],
  "aliases": ["business ontology"]
}
```

- [ ] **Step 6: Create stub article `content/tracks/business/domain-modeling.mdx`**

Valid frontmatter matching the schema. Body: one paragraph placeholder + a `## Placeholder` heading. This proves the content collection pipeline works.

- [ ] **Step 7: Run tests and verify build**

```bash
npm test
npm run build
```
Expected: tests pass, build succeeds with schema validation of the stub article.

- [ ] **Step 8: Commit**

```bash
git add content/ tests/unit/content-schema.test.ts
git commit -m "M1: add content collections with schema validation"
```

---

### Task 3: Base Layout, Header, Footer

**Files:**
- Create: `src/layouts/BaseLayout.astro`
- Create: `src/components/layout/Header.astro`
- Create: `src/components/layout/Footer.astro`
- Create: `public/fonts/inter-latin-400.woff2`
- Create: `public/fonts/inter-latin-700.woff2`
- Create: `public/fonts/jetbrains-mono-latin-400.woff2`
- Modify: `src/pages/index.astro` (use BaseLayout)
- Modify: `src/styles/global.css` (add `@font-face` declarations)
- Test: `tests/e2e/navigation.spec.ts`

**Interfaces:**
- Consumes: Astro project + design tokens from Task 1
- Produces: `<BaseLayout title="...">` component that wraps all pages with `<head>` (meta, fonts, CSS), Header, `<main>`, Footer. Header contains: logo link to `/`, "Tracks" dropdown, "Glossary" link, "About" link, search icon link to `/search`. Footer contains: copyright, "Built with Astro" credit.

- [ ] **Step 1: Download self-hosted font files**

Download Inter (400, 700 weights, Latin subset, WOFF2) and JetBrains Mono (400 weight, Latin subset, WOFF2) from Google Fonts or the font's GitHub releases. Place in `public/fonts/`.

- [ ] **Step 2: Add `@font-face` to `global.css`**

Declare `Inter` at weights 400 and 700, and `JetBrains Mono` at weight 400. Use `font-display: swap`. Preload hints will go in `BaseLayout`.

- [ ] **Step 3: Write failing e2e test for header navigation**

Create `tests/e2e/navigation.spec.ts`:
```typescript
import { test, expect } from '@playwright/test';

test('header contains logo linking to homepage', async ({ page }) => {
  await page.goto('/');
  const logo = page.getByRole('link', { name: /FDE Academy/i });
  await expect(logo).toBeVisible();
  await expect(logo).toHaveAttribute('href', '/');
});

test('header contains Tracks, Glossary, About, Search links', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: /Glossary/i })).toBeVisible();
  await expect(page.getByRole('link', { name: /About/i })).toBeVisible();
  await expect(page.getByRole('link', { name: /Search/i })).toBeVisible();
});

test('page has skip-to-content link', async ({ page }) => {
  await page.goto('/');
  const skip = page.locator('a[href="#main-content"]');
  await expect(skip).toBeAttached();
});
```

- [ ] **Step 4: Implement `BaseLayout.astro`**

Props: `title: string`, `description?: string`. Renders: `<!DOCTYPE html>`, `<html lang="en">`, `<head>` with charset, viewport, `<title>` (pattern: `{title} | FDE Academy`), meta description, font preload links, global.css import, canonical URL placeholder. Body: skip-to-content link, `<Header />`, `<main id="main-content">`, `<slot />`, `<Footer />`. Semantic landmarks: `<header>`, `<main>`, `<footer>`.

- [ ] **Step 5: Implement `Header.astro`**

Sticky header, 64px height, white background, bottom border `--color-gray-200`. Contains: text logo "FDE Academy" linking to `/`, nav with "Tracks" (placeholder dropdown), "Glossary" → `/glossary`, "About" → `/about`, search icon → `/search`. Mobile: hamburger button (implementation deferred to Task 6). ARIA: `<nav aria-label="Main navigation">`.

- [ ] **Step 6: Implement `Footer.astro`**

Simple footer: `<footer>` with copyright year and "FDE Academy" text. Tailwind classes for padding, border-top, muted text color.

- [ ] **Step 7: Update `index.astro` to use `BaseLayout`**

Wrap the placeholder content in `<BaseLayout title="Home">`.

- [ ] **Step 8: Run e2e tests against dev server**

```bash
npm run build && npx playwright test tests/e2e/navigation.spec.ts
```
Expected: all tests pass.

- [ ] **Step 9: Commit**

```bash
git add src/ public/fonts/ tests/e2e/navigation.spec.ts
git commit -m "M1: base layout with header, footer, self-hosted fonts"
```

---

### Task 4: Routing — Track Landings and Article Pages

**Files:**
- Create: `src/pages/tracks/[track]/index.astro`
- Create: `src/pages/tracks/[track]/[slug].astro`
- Create: `src/pages/about.astro`
- Create: `src/pages/glossary.astro`
- Create: `src/pages/search.astro`
- Create: stub articles for all 5 tracks (1 per track, valid frontmatter, placeholder body)
- Test: `tests/unit/url-slugs.test.ts`

**Interfaces:**
- Consumes: BaseLayout (Task 3), content collections (Task 2)
- Produces: All 29 URL routes resolve. `getStaticPaths()` in dynamic routes generates paths from content collections. Build outputs HTML files at correct paths.

- [ ] **Step 1: Write failing test for URL slug validation**

Create `tests/unit/url-slugs.test.ts`:
```typescript
import { describe, it, expect } from 'vitest';
import { readdirSync } from 'fs';
import { join } from 'path';

const TRACKS_DIR = join(process.cwd(), 'content', 'tracks');

describe('url slugs', () => {
  it('all track directory names are lowercase hyphenated', () => {
    const dirs = readdirSync(TRACKS_DIR, { withFileTypes: true })
      .filter(d => d.isDirectory())
      .map(d => d.name);
    for (const dir of dirs) {
      expect(dir).toMatch(/^[a-z][a-z0-9-]*$/);
    }
  });

  it('all MDX filenames are lowercase hyphenated', () => {
    const dirs = readdirSync(TRACKS_DIR, { withFileTypes: true })
      .filter(d => d.isDirectory());
    for (const dir of dirs) {
      const files = readdirSync(join(TRACKS_DIR, dir.name))
        .filter(f => f.endsWith('.mdx'));
      for (const file of files) {
        const slug = file.replace('.mdx', '');
        expect(slug).toMatch(/^[a-z][a-z0-9-]*$/);
      }
    }
  });
});
```

- [ ] **Step 2: Run test to verify it fails** (some track dirs may not exist yet)

```bash
npm test -- tests/unit/url-slugs.test.ts
```

- [ ] **Step 3: Create stub MDX articles for remaining 4 tracks**

Create one stub per track (data-architecture/data-pipelines.mdx, software-deployment/production-readiness.mdx, ai-engineering/ai-for-enterprise.mdx, enterprise-delivery/client-engagement.mdx). Each with valid frontmatter and placeholder body. `relatedArticles` must cross-reference another track's stub (e.g., business stub → data-architecture stub).

- [ ] **Step 4: Implement `src/pages/tracks/[track]/index.astro`**

`getStaticPaths()` returns one entry per track slug from `getCollection('trackMeta')`. Page renders: track title, description, whatYouLearn bullets, ordered list of articles in this track (from `getCollection('tracks')` filtered by track). Uses `BaseLayout`.

- [ ] **Step 5: Implement `src/pages/tracks/[track]/[slug].astro`**

`getStaticPaths()` returns one entry per article from `getCollection('tracks')`. Page renders: article title as `<h1>`, rendered MDX body via `<Content />`, metadata bar (track name, reading time). Uses `BaseLayout`. Prev/next and sidebar come in later tasks.

- [ ] **Step 6: Create `about.astro`, `glossary.astro`, `search.astro`**

Each is a minimal page using `BaseLayout`. About: placeholder text. Glossary: iterates `getCollection('glossary')`, renders each term with an `id` anchor. Search: placeholder `<div id="search">` where Pagefind UI will mount.

- [ ] **Step 7: Run slug test + build to verify all routes**

```bash
npm test -- tests/unit/url-slugs.test.ts
npm run build
```
Expected: tests pass, `dist/` contains HTML files for all routes (index.html, tracks/business/index.html, tracks/business/domain-modeling/index.html, about/index.html, glossary/index.html, search/index.html).

- [ ] **Step 8: Verify by listing output files**

```bash
find dist -name "*.html" | sort
```
Expected: 29 HTML files at correct paths (1 homepage + 5 track landings + 5 stub articles + about + glossary + search = 14 minimum with stubs; full 29 when all articles exist — at this point we have 5 articles).

- [ ] **Step 9: Commit**

```bash
git add src/pages/ content/tracks/ tests/unit/url-slugs.test.ts
git commit -m "M1: routing for tracks, articles, about, glossary, search"
```

---

### Task 5: CI Pipeline

**Files:**
- Create: `.github/workflows/ci.yml`
- Create: `.eslintrc.cjs` (or `eslint.config.js` for flat config)

**Interfaces:**
- Consumes: all prior tasks (build, test, lint must pass)
- Produces: GitHub Actions workflow that runs on push and PR: install → check → lint → unit test → build → e2e test.

- [ ] **Step 1: Create ESLint config**

Configure for TypeScript + Astro. Rules: `@typescript-eslint/recommended`, `eslint-plugin-astro/recommended`. No custom rules beyond defaults.

- [ ] **Step 2: Create `.github/workflows/ci.yml`**

```yaml
name: CI
on: [push, pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npx astro check
      - run: npm run lint
      - run: npm test
      - run: npm run build
      - run: npx playwright install --with-deps chromium
      - run: npm run test:e2e
```

- [ ] **Step 3: Run the full pipeline locally**

```bash
npx astro check && npm run lint && npm test && npm run build && npx playwright test
```
Expected: all steps pass.

- [ ] **Step 4: Commit**

```bash
git add .github/ .eslintrc.cjs
git commit -m "M1: CI pipeline with type-check, lint, test, build, e2e"
```

**M1 Gate:** Static build succeeds, all routes resolve, test framework runs, CI pipeline defined.

---

## Milestone 2: Reading Experience

### Task 6: Article Layout — Sidebar, TOC, Breadcrumbs, Prev/Next

**Files:**
- Create: `src/layouts/ArticleLayout.astro`
- Create: `src/components/navigation/Sidebar.astro`
- Create: `src/components/navigation/TableOfContents.tsx` (React island, `client:idle`)
- Create: `src/components/navigation/Breadcrumbs.astro`
- Create: `src/components/navigation/PrevNext.astro`
- Modify: `src/pages/tracks/[track]/[slug].astro` (use ArticleLayout)
- Test: `tests/e2e/reading-flow.spec.ts`

**Interfaces:**
- Consumes: BaseLayout (Task 3), content collections (Task 2), routing (Task 4)
- Produces: `<ArticleLayout>` wrapping article pages with three-column desktop layout (sidebar | content | TOC), breadcrumbs above content, prev/next at bottom. Sidebar shows track articles with current highlighted. TOC uses scroll-spy. All responsive per UI_UX_SPEC breakpoints.

- [ ] **Step 1: Write failing e2e test for reading flow**

Create `tests/e2e/reading-flow.spec.ts`:
```typescript
import { test, expect } from '@playwright/test';

test('reading flow: homepage → track → article → next article', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: /Business Understanding/i }).click();
  await expect(page).toHaveURL(/\/tracks\/business/);
  await page.getByRole('link', { name: /Domain Modeling/i }).click();
  await expect(page).toHaveURL(/\/tracks\/business\/domain-modeling/);
  await expect(page.locator('h1')).toContainText('Domain Modeling');
});

test('article page has breadcrumbs', async ({ page }) => {
  await page.goto('/tracks/business/domain-modeling');
  const breadcrumbs = page.getByRole('navigation', { name: /breadcrumb/i });
  await expect(breadcrumbs).toBeVisible();
  await expect(breadcrumbs).toContainText('Business');
});

test('article page has sidebar with track articles (desktop)', async ({ page }) => {
  page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/tracks/business/domain-modeling');
  const sidebar = page.getByRole('navigation', { name: /track/i });
  await expect(sidebar).toBeVisible();
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm run build && npx playwright test tests/e2e/reading-flow.spec.ts
```

- [ ] **Step 3: Implement `Breadcrumbs.astro`**

Props: `track: string` (track slug), `trackTitle: string`, `articleTitle?: string`. Renders: `<nav aria-label="Breadcrumb">` with ordered list: FDE Academy → Tracks → {trackTitle} → {articleTitle}. Each segment is a link except the last. Use `--text-sm`, `--color-gray-500`.

- [ ] **Step 4: Implement `Sidebar.astro`**

Props: `track: string` (current track slug), `currentSlug: string`. Fetches articles in this track via `getCollection('tracks')`, filters by track, sorts by order. Renders: track name (linked to track landing), list of article titles, current article highlighted with `--color-accent-600` left border. Width 240px, sticky positioning. Collapse toggle via inline `<script>` that toggles a `data-collapsed` attribute and persists in `localStorage`.

- [ ] **Step 5: Implement `TableOfContents.tsx`**

React component (`client:idle`). Props: `headings: Array<{depth: number, slug: string, text: string}>` (from Astro's `getHeadings()`). Renders right-sidebar `<nav aria-label="Table of contents">` with heading links. Uses `IntersectionObserver` for scroll-spy — highlights the heading closest to viewport top. Width 200px, sticky. Hidden below 1024px.

- [ ] **Step 6: Implement `PrevNext.astro`**

Props: `prev?: {title: string, slug: string, track: string}`, `next?: {title: string, slug: string, track: string}`. Renders two side-by-side cards (stacked on mobile). Arrow indicator, article title, track name if crossing tracks.

- [ ] **Step 7: Implement `ArticleLayout.astro`**

Wraps `BaseLayout`. Props: `article` (frontmatter + slug), `headings`, `Content` (MDX component). Computes prev/next from same-track articles sorted by order. Renders three-column grid: Sidebar | (Breadcrumbs + Content + PrevNext) | TOC. Responsive: single column below 768px, two columns (content + TOC) at 1024px, three columns at 1280px.

- [ ] **Step 8: Update `[slug].astro` to use `ArticleLayout`**

Pass article data, headings from `entry.render()`, and Content component.

- [ ] **Step 9: Run e2e tests**

```bash
npm run build && npx playwright test tests/e2e/reading-flow.spec.ts
```

- [ ] **Step 10: Commit**

```bash
git add src/layouts/ArticleLayout.astro src/components/navigation/ src/pages/tracks/
git commit -m "M2: article layout with sidebar, TOC, breadcrumbs, prev/next"
```

---

### Task 7: Mobile Navigation

**Files:**
- Create: `src/components/navigation/MobileNav.tsx` (React island, `client:media`)
- Modify: `src/components/layout/Header.astro` (add hamburger trigger)
- Test: `tests/e2e/mobile.spec.ts`

**Interfaces:**
- Consumes: Header (Task 3)
- Produces: On viewports < 768px, hamburger button opens a slide-in menu with all nav links. Focus is trapped inside the menu when open. Menu closes on link click or Escape key.

- [ ] **Step 1: Write failing e2e test for mobile nav**

Create `tests/e2e/mobile.spec.ts`:
```typescript
import { test, expect } from '@playwright/test';

test.use({ viewport: { width: 375, height: 812 } });

test('mobile: hamburger menu opens and shows nav links', async ({ page }) => {
  await page.goto('/');
  const hamburger = page.getByRole('button', { name: /menu/i });
  await expect(hamburger).toBeVisible();
  await hamburger.click();
  await expect(page.getByRole('link', { name: /Glossary/i })).toBeVisible();
  await expect(page.getByRole('link', { name: /About/i })).toBeVisible();
});

test('mobile: menu closes on Escape', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /menu/i }).click();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('link', { name: /Glossary/i })).not.toBeVisible();
});
```

- [ ] **Step 2: Run test to verify it fails**

- [ ] **Step 3: Implement `MobileNav.tsx`**

React component with `client:media="(max-width: 768px)"`. Renders a slide-in panel (200ms transition). Contains all nav links from Header. Focus trap: on open, focus moves to first link; Tab cycles within the panel; Escape closes. ARIA: `role="dialog"`, `aria-modal="true"`, `aria-label="Navigation menu"`.

- [ ] **Step 4: Update `Header.astro`**

Add hamburger `<button>` visible only below 768px (`class="lg:hidden"`). Desktop nav links hidden below 768px (`class="hidden lg:flex"`). Mount `<MobileNav client:media="(max-width: 768px)" />`.

- [ ] **Step 5: Run mobile e2e tests**

```bash
npm run build && npx playwright test tests/e2e/mobile.spec.ts
```

- [ ] **Step 6: Commit**

```bash
git add src/components/navigation/MobileNav.tsx src/components/layout/Header.astro tests/e2e/mobile.spec.ts
git commit -m "M2: mobile navigation with hamburger menu and focus trap"
```

---

### Task 8: Homepage

**Files:**
- Modify: `src/pages/index.astro`
- Create: `src/components/content/TrackCard.astro`
- Test: `tests/e2e/reading-flow.spec.ts` (extend)

**Interfaces:**
- Consumes: BaseLayout (Task 3), trackMeta collection (Task 2)
- Produces: Homepage with hero section ("What is an FDE?"), track map (5 TrackCards), "Start here" callout, "Who this is for" section. Max width 1200px, centered.

- [ ] **Step 1: Extend reading-flow e2e test**

Add to `tests/e2e/reading-flow.spec.ts`:
```typescript
test('homepage shows all 5 track cards', async ({ page }) => {
  await page.goto('/');
  const cards = page.locator('[data-testid="track-card"]');
  await expect(cards).toHaveCount(5);
});

test('homepage has hero with FDE definition', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toContainText(/Forward Deployed Engineer/i);
});
```

- [ ] **Step 2: Run test to verify it fails**

- [ ] **Step 3: Implement `TrackCard.astro`**

Props: `title: string`, `description: string`, `slug: string`, `color: string`, `articleCount: number`, `totalReadingTime: number`. Renders per UI_UX_SPEC §4: track color dot, title, description, "{n} articles · {m} min total reading". Hover: subtle shadow. Links to `/tracks/{slug}`. `data-testid="track-card"`.

- [ ] **Step 4: Implement homepage `index.astro`**

Fetch `trackMeta` collection. For each track, count articles and sum reading times from `tracks` collection. Render: hero `<h1>`, one-paragraph FDE definition, grid of 5 TrackCards (ordered by trackMeta.order), "Start here" callout linking to first article of first track, "Who this is for" section. All within `max-w-[1200px] mx-auto`.

- [ ] **Step 5: Run e2e tests**

```bash
npm run build && npx playwright test tests/e2e/reading-flow.spec.ts
```

- [ ] **Step 6: Commit**

```bash
git add src/pages/index.astro src/components/content/TrackCard.astro tests/e2e/
git commit -m "M2: homepage with hero, track cards, and start-here callout"
```

---

### Task 9: Track Landing Pages

**Files:**
- Modify: `src/pages/tracks/[track]/index.astro`
- Create: `src/components/content/ArticleCard.astro`

**Interfaces:**
- Consumes: BaseLayout (Task 3), trackMeta + tracks collections (Task 2), ArticleLayout patterns (Task 6)
- Produces: Track landing page showing: track title, description, whatYouLearn bullets, ordered article list with ArticleCards, cross-references to related articles in other tracks.

- [ ] **Step 1: Add e2e test for track landing**

Add to `tests/e2e/reading-flow.spec.ts`:
```typescript
test('track landing shows articles in order with reading time', async ({ page }) => {
  await page.goto('/tracks/business');
  const articles = page.locator('[data-testid="article-card"]');
  await expect(articles.first()).toBeVisible();
});
```

- [ ] **Step 2: Implement `ArticleCard.astro`**

Props: `title: string`, `description: string`, `slug: string`, `track: string`, `readingTime: number`, `order: number`. Renders: order number, title (linked), description, reading time badge. `data-testid="article-card"`.

- [ ] **Step 3: Update `[track]/index.astro`**

Fetch track metadata by slug from `trackMeta`. Fetch and sort articles for this track. Render: `<h1>` track title, description paragraph, "What you'll learn" `<ul>`, ordered ArticleCards. Breadcrumbs: FDE Academy → Tracks → {track title}.

- [ ] **Step 4: Run e2e tests + build**

```bash
npm run build && npx playwright test tests/e2e/reading-flow.spec.ts
```

- [ ] **Step 5: Commit**

```bash
git add src/pages/tracks/ src/components/content/ArticleCard.astro
git commit -m "M2: track landing pages with article listings"
```

**M2 Gate:** Complete reading flow (homepage → track → article → next) works. Mobile nav works. Lighthouse ≥ 90.

---

## Milestone 3: Visual Learning

### Task 10: MDX Components — Callout, KeyTakeaways, ComparisonTable, Term

**Files:**
- Create: `src/components/content/Callout.astro`
- Create: `src/components/content/KeyTakeaways.astro`
- Create: `src/components/content/ComparisonTable.astro`
- Create: `src/components/content/Term.astro`
- Modify: `astro.config.ts` (register MDX components globally or document per-file imports)
- Test: `tests/unit/glossary.test.ts`

**Interfaces:**
- Consumes: glossary collection (Task 2), design tokens (Task 1)
- Produces: `<Callout type="info|warning|example|key-concept">`, `<KeyTakeaways>`, `<ComparisonTable title headers rows>`, `<Term id="slug">` usable in any MDX file. Term renders a link to `/glossary#{id}` with hover tooltip.

- [ ] **Step 1: Write failing test for glossary term validation**

Create `tests/unit/glossary.test.ts`. The test reads all MDX files, extracts `<Term id="...">` patterns, and verifies each `id` matches a glossary entry filename (minus `.json`).

```typescript
import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'fs';
import { join } from 'path';

describe('glossary terms', () => {
  it('every <Term id="x"> references an existing glossary entry', () => {
    const glossaryDir = join(process.cwd(), 'content', 'glossary');
    const glossaryIds = readdirSync(glossaryDir)
      .filter(f => f.endsWith('.json'))
      .map(f => f.replace('.json', ''));

    const tracksDir = join(process.cwd(), 'content', 'tracks');
    const termRegex = /<Term\s+id="([^"]+)"/g;
    const missingTerms: string[] = [];

    const trackDirs = readdirSync(tracksDir, { withFileTypes: true })
      .filter(d => d.isDirectory());
    for (const dir of trackDirs) {
      const files = readdirSync(join(tracksDir, dir.name))
        .filter(f => f.endsWith('.mdx'));
      for (const file of files) {
        const content = readFileSync(join(tracksDir, dir.name, file), 'utf-8');
        let match;
        while ((match = termRegex.exec(content)) !== null) {
          if (!glossaryIds.includes(match[1])) {
            missingTerms.push(`${dir.name}/${file}: Term id="${match[1]}" not in glossary`);
          }
        }
      }
    }
    expect(missingTerms).toEqual([]);
  });
});
```

- [ ] **Step 2: Run test to verify it passes** (no Terms in stubs yet — should pass vacuously)

- [ ] **Step 3: Implement `Callout.astro`**

Props: `type: 'info' | 'warning' | 'example' | 'key-concept'`. Renders per UI_UX_SPEC §4: left border (3px, type-colored), background (type color at 5% opacity), icon + label, `<slot>` for body. Icon mapping: info → ℹ, warning → ⚠, example → 📋, key-concept → 💡.

- [ ] **Step 4: Implement `KeyTakeaways.astro`**

Renders a styled box with heading "Key Takeaways" and `<slot>` for a markdown list. Distinct background (`--color-primary-50`), border-left `--color-accent-600`.

- [ ] **Step 5: Implement `ComparisonTable.astro`**

Props: `title: string`, `headers: string[]`, `rows: string[][]`. Renders an accessible `<table>` with `<caption>`, `<thead>`, `<tbody>`. Responsive: horizontal scroll wrapper on mobile.

- [ ] **Step 6: Implement `Term.astro`**

Props: `id: string`. Renders `<a href="/glossary#{id}" class="..." title="...">` with the slot text. Tooltip with glossary definition loaded at build time from glossary collection.

- [ ] **Step 7: Update a stub article to use all four components**

Add Callout, KeyTakeaways, ComparisonTable, and Term usage to `business/domain-modeling.mdx` to verify they render correctly.

- [ ] **Step 8: Run tests and build**

```bash
npm test && npm run build
```

- [ ] **Step 9: Commit**

```bash
git add src/components/content/ tests/unit/glossary.test.ts content/ astro.config.ts
git commit -m "M3: MDX components — Callout, KeyTakeaways, ComparisonTable, Term"
```

---

### Task 11: Diagram Components and Build-Time Mermaid

**Files:**
- Create: `src/components/diagrams/Diagram.astro`
- Create: `src/components/diagrams/MermaidDiagram.astro`
- Create: `src/assets/diagrams/business/placeholder.svg` (sample SVG)
- Modify: `astro.config.ts` (add remark-mermaidjs plugin if available, or alternative approach)
- Test: `tests/unit/diagrams.test.ts`

**Interfaces:**
- Consumes: design tokens (Task 1), content collections (Task 2)
- Produces: `<Diagram src alt caption>` for static SVGs. `<MermaidDiagram caption>` for inline Mermaid syntax rendered to SVG at build time. Both render centered with caption below, `--space-8` vertical margin, accessible `alt` text. Unit test verifies every article has at least one diagram reference.

- [ ] **Step 1: Write failing test for diagram existence**

Create `tests/unit/diagrams.test.ts`:
```typescript
import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'fs';
import { join } from 'path';

describe('diagrams', () => {
  it('every non-draft article contains at least one diagram or MermaidDiagram', () => {
    const tracksDir = join(process.cwd(), 'content', 'tracks');
    const missing: string[] = [];
    const trackDirs = readdirSync(tracksDir, { withFileTypes: true })
      .filter(d => d.isDirectory());

    for (const dir of trackDirs) {
      const files = readdirSync(join(tracksDir, dir.name))
        .filter(f => f.endsWith('.mdx'));
      for (const file of files) {
        const content = readFileSync(join(tracksDir, dir.name, file), 'utf-8');
        const hasDraft = /^draft:\s*true/m.test(content);
        if (hasDraft) continue;
        const hasDiagram = /<Diagram\s/.test(content) || /<MermaidDiagram/.test(content);
        if (!hasDiagram) {
          missing.push(`${dir.name}/${file}`);
        }
      }
    }
    expect(missing).toEqual([]);
  });
});
```

- [ ] **Step 2: Run test to verify it fails** (stub articles don't have diagrams)

- [ ] **Step 3: Implement `Diagram.astro`**

Props: `src: string`, `alt: string`, `caption?: string`. Renders: `<figure>` with `<img>` (src resolved via Astro's asset pipeline or direct path), `alt` attribute, optional `<figcaption>`. Centered, `max-w-full`, `--space-8` margin. If the diagram is complex (prop `detailed?: boolean`), render a `<details><summary>Text description</summary>...</details>` after the figure.

- [ ] **Step 4: Implement `MermaidDiagram.astro`**

Props: `caption?: string`. The `<slot>` contains Mermaid syntax. Approach: since `remark-mermaidjs` requires a specific Markdown code fence format, this component wraps the slot in a `<pre class="mermaid">` block that the remark plugin transforms at build time. If `remark-mermaidjs` doesn't work with Astro 5's MDX pipeline, fall back to: at build time, shell out to `mmdc` (mermaid CLI) to render the diagram to an inline SVG and inject it. Test both approaches and use whichever integrates cleanly.

- [ ] **Step 5: Create a sample SVG diagram**

Create `src/assets/diagrams/business/placeholder.svg` — a simple box-and-arrow diagram (can be minimal, just needs to be a valid SVG).

- [ ] **Step 6: Update stub articles to include diagrams**

Add a `<Diagram>` or `<MermaidDiagram>` to each stub article so the diagram test passes.

- [ ] **Step 7: Run tests and build**

```bash
npm test && npm run build
```

- [ ] **Step 8: Commit**

```bash
git add src/components/diagrams/ src/assets/diagrams/ tests/unit/diagrams.test.ts content/
git commit -m "M3: diagram components with build-time Mermaid rendering"
```

**M3 Gate:** All articles have diagrams. Diagrams are accessible (alt text verified by unit test). Mobile diagram readability confirmed manually.

---

## Milestone 4: Curriculum

### Task 12: Write All 20 Articles

**Files:**
- Create/Modify: all 20 MDX files under `content/tracks/` (4 per track)
- Create: glossary entries for all terms used
- Create: SVG diagrams in `src/assets/diagrams/` as needed
- Test: `tests/unit/cross-links.test.ts`, `tests/unit/track-ordering.test.ts`

**Interfaces:**
- Consumes: all MDX components (Task 10), diagram components (Task 11), content schema (Task 2)
- Produces: 20 complete articles following CONTENT_DESIGN.md §5 quality standards: 1,500–3,000 words each, at least one diagram, at least one example, Key Takeaways, cross-links to other tracks, glossary terms linked.

- [ ] **Step 1: Write failing tests for cross-links and track ordering**

Create `tests/unit/cross-links.test.ts`:
```typescript
import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'fs';
import { join } from 'path';
import matter from 'gray-matter';

describe('cross-links', () => {
  it('every article has relatedArticles referencing a different track', () => {
    const tracksDir = join(process.cwd(), 'content', 'tracks');
    const violations: string[] = [];
    const trackDirs = readdirSync(tracksDir, { withFileTypes: true })
      .filter(d => d.isDirectory());

    for (const dir of trackDirs) {
      const files = readdirSync(join(tracksDir, dir.name))
        .filter(f => f.endsWith('.mdx'));
      for (const file of files) {
        const content = readFileSync(join(tracksDir, dir.name, file), 'utf-8');
        const { data } = matter(content);
        const related = data.relatedArticles || [];
        const crossTrack = related.some((ref: string) => !ref.startsWith(dir.name + '/'));
        if (!crossTrack) {
          violations.push(`${dir.name}/${file}: no cross-track relatedArticles`);
        }
      }
    }
    expect(violations).toEqual([]);
  });
});
```

Create `tests/unit/track-ordering.test.ts`:
```typescript
import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'fs';
import { join } from 'path';
import matter from 'gray-matter';

describe('track ordering', () => {
  it('no duplicate order values within a track', () => {
    const tracksDir = join(process.cwd(), 'content', 'tracks');
    const duplicates: string[] = [];
    const trackDirs = readdirSync(tracksDir, { withFileTypes: true })
      .filter(d => d.isDirectory());

    for (const dir of trackDirs) {
      const orders: number[] = [];
      const files = readdirSync(join(tracksDir, dir.name))
        .filter(f => f.endsWith('.mdx'));
      for (const file of files) {
        const content = readFileSync(join(tracksDir, dir.name, file), 'utf-8');
        const { data } = matter(content);
        if (orders.includes(data.order)) {
          duplicates.push(`${dir.name}: duplicate order ${data.order}`);
        }
        orders.push(data.order);
      }
    }
    expect(duplicates).toEqual([]);
  });
});
```

- [ ] **Step 2: Run tests to verify baseline**

- [ ] **Step 3: Write Business track articles (4)**

Write `domain-modeling.mdx`, `stakeholder-communication.mdx`, `requirements-to-models.mdx`, `business-ontology.mdx`. Each: valid frontmatter, 1,500–3,000 words, at least one diagram (Diagram or MermaidDiagram), at least one Callout, KeyTakeaways section, Term links to glossary entries, relatedArticles cross-referencing other tracks.

For `business-ontology.mdx`: draw from Ontology-Business repo concepts (OBM's six models: M1 Object, M2 Behavior, M3 Rule, ME Event, M4 Scenario, M7 Report). Explain the concept of business ontology in FDE terms, not as a tool manual.

- [ ] **Step 4: Write Data & Architecture track articles (4)**

`data-pipelines.mdx`, `system-design.mdx`, `integration-patterns.mdx`, `data-modeling.mdx`.

- [ ] **Step 5: Write Software for Deployment track articles (4)**

`production-readiness.mdx`, `rapid-prototyping.mdx`, `debugging-in-production.mdx`, `deployment-patterns.mdx`.

- [ ] **Step 6: Write AI Engineering track articles (4)**

`ai-for-enterprise.mdx`, `model-integration.mdx`, `prompt-engineering.mdx`, `evaluation-and-trust.mdx`.

- [ ] **Step 7: Write Enterprise Delivery track articles (4)**

`client-engagement.mdx`, `scope-management.mdx`, `shipping-outcomes.mdx`, `post-deployment.mdx`.

- [ ] **Step 8: Create all glossary entries**

One JSON file per term used in `<Term>` components across all articles. Minimum fields: term, definition, relatedArticles, aliases.

- [ ] **Step 9: Run all content tests**

```bash
npm test
```
Expected: content-schema, cross-links, track-ordering, glossary, diagrams, url-slugs all pass.

- [ ] **Step 10: Build and verify**

```bash
npm run build
```
Expected: 29 HTML files generated (1 + 5 + 20 + 3).

- [ ] **Step 11: Commit**

```bash
git add content/ src/assets/diagrams/
git commit -m "M4: complete curriculum — 20 articles, glossary, diagrams"
```

**M4 Gate:** Content review checklist passed for all articles. Cross-links validated. Glossary complete. All content tests pass.

---

## Milestone 5: Discovery

### Task 13: Pagefind Search Integration

**Files:**
- Modify: `src/pages/search.astro`
- Create: `src/components/navigation/SearchOverlay.tsx` (React island, `client:idle`)
- Modify: `src/components/layout/Header.astro` (Cmd+K shortcut)
- Modify: `package.json` (add pagefind postbuild script)
- Test: `tests/e2e/search.spec.ts`

**Interfaces:**
- Consumes: build output (all tasks), Header (Task 3)
- Produces: `/search` page with Pagefind UI. `Cmd+K` / `Ctrl+K` keyboard shortcut opens SearchOverlay (lightweight modal with search input, top 5 results, "View all results" link to `/search`). Search returns relevant results for FDE terms.

- [ ] **Step 1: Write failing e2e test for search**

Create `tests/e2e/search.spec.ts`:
```typescript
import { test, expect } from '@playwright/test';

test('search page renders Pagefind UI', async ({ page }) => {
  await page.goto('/search');
  await expect(page.locator('.pagefind-ui')).toBeVisible();
});

test('search returns results for "domain modeling"', async ({ page }) => {
  await page.goto('/search');
  const input = page.locator('.pagefind-ui__search-input');
  await input.fill('domain modeling');
  await page.waitForSelector('.pagefind-ui__result', { timeout: 5000 });
  const results = page.locator('.pagefind-ui__result');
  await expect(results.first()).toBeVisible();
});
```

- [ ] **Step 2: Configure Pagefind in build**

Add to `package.json` scripts: `"postbuild": "npx pagefind --site dist"`. This generates the search index after each build.

- [ ] **Step 3: Implement `/search` page**

Mount Pagefind UI: `<link href="/pagefind/pagefind-ui.css" rel="stylesheet">`, `<script src="/pagefind/pagefind-ui.js">`, init `new PagefindUI({ element: "#search" })`. Wrap in BaseLayout.

- [ ] **Step 4: Implement `SearchOverlay.tsx`**

React component (`client:idle`). Opens on `Cmd+K` / `Ctrl+K` keydown (global event listener). Modal overlay with search input, calls Pagefind API directly (`await pagefind.search(query)`), shows top 5 results. "View all" links to `/search?q={query}`. Focus trap, close on Escape. `aria-modal="true"`, `role="dialog"`.

- [ ] **Step 5: Add Cmd+K listener to Header**

Mount `<SearchOverlay client:idle />` in Header. The overlay handles its own keyboard shortcut registration.

- [ ] **Step 6: Run e2e tests**

```bash
npm run build && npx playwright test tests/e2e/search.spec.ts
```

- [ ] **Step 7: Commit**

```bash
git add src/pages/search.astro src/components/navigation/SearchOverlay.tsx src/components/layout/Header.astro package.json tests/e2e/search.spec.ts
git commit -m "M5: Pagefind search with dedicated page and Cmd+K overlay"
```

---

### Task 14: Related Articles and Glossary Backlinks

**Files:**
- Create: `src/components/content/RelatedArticles.astro`
- Modify: `src/layouts/ArticleLayout.astro` (add RelatedArticles section)
- Modify: `src/pages/glossary.astro` (add backlinks)
- Test: `tests/e2e/glossary.spec.ts`

**Interfaces:**
- Consumes: content collections (Task 2), ArticleLayout (Task 6)
- Produces: "Related articles" section at bottom of each article showing cross-track links. Glossary page shows each term with definition and links back to articles that reference it.

- [ ] **Step 1: Write failing e2e test for glossary**

Create `tests/e2e/glossary.spec.ts`:
```typescript
import { test, expect } from '@playwright/test';

test('glossary page has alphabetical terms with anchors', async ({ page }) => {
  await page.goto('/glossary');
  const firstTerm = page.locator('[data-testid="glossary-term"]').first();
  await expect(firstTerm).toBeVisible();
  const id = await firstTerm.getAttribute('id');
  expect(id).toBeTruthy();
});

test('glossary term has backlinks to articles', async ({ page }) => {
  await page.goto('/glossary');
  const backlinks = page.locator('[data-testid="glossary-backlink"]');
  await expect(backlinks.first()).toBeVisible();
});
```

- [ ] **Step 2: Implement `RelatedArticles.astro`**

Props: `articles: Array<{title: string, slug: string, track: string, description: string}>`. Renders a "Related articles" section with cards linking to each related article, showing track name as a colored badge.

- [ ] **Step 3: Add RelatedArticles to ArticleLayout**

After article content, before PrevNext. Resolve `relatedArticles` references from frontmatter to full article data.

- [ ] **Step 4: Update `glossary.astro` with backlinks**

For each glossary term: render `<dt id="{slug}">` with term name and definition. Below definition, list articles that reference this term (from `relatedArticles` field in glossary JSON). Sort terms alphabetically. `data-testid="glossary-term"` on each term, `data-testid="glossary-backlink"` on each article link.

- [ ] **Step 5: Run e2e tests**

```bash
npm run build && npx playwright test tests/e2e/glossary.spec.ts
```

- [ ] **Step 6: Commit**

```bash
git add src/components/content/RelatedArticles.astro src/layouts/ArticleLayout.astro src/pages/glossary.astro tests/e2e/glossary.spec.ts
git commit -m "M5: related articles section and glossary backlinks"
```

**M5 Gate:** Search returns relevant results (e2e). Related articles work. Broken link check passes (all cross-links resolve).

---

## Milestone 6: Production

### Task 15: SEO, Open Graph, Sitemap, Structured Data

**Files:**
- Create: `src/components/layout/SEOHead.astro`
- Modify: `src/layouts/BaseLayout.astro` (use SEOHead)
- Create: `public/robots.txt`
- Create: `public/og/` with per-track OG images (5 static images)
- Modify: `astro.config.ts` (sitemap config with site URL placeholder)

**Interfaces:**
- Consumes: BaseLayout (Task 3), content collections (Task 2)
- Produces: Every page has: `<title>` per SEO pattern, meta description, canonical URL, Open Graph tags, Twitter card tags. Article pages have JSON-LD `Article` structured data. Sitemap at `/sitemap-index.xml`. `robots.txt` allows all.

- [ ] **Step 1: Implement `SEOHead.astro`**

Props: `title: string`, `description: string`, `canonicalUrl: string`, `ogImage?: string`, `type?: 'website' | 'article'`, `article?: {track: string, lastUpdated: string}`. Renders all `<meta>` tags, OG tags, Twitter card tags, canonical link. For articles: JSON-LD `Article` schema (`@type: "Article"`, headline, description, dateModified).

- [ ] **Step 2: Update BaseLayout to use SEOHead**

Pass title, description, and canonical URL. Article pages pass article-specific metadata.

- [ ] **Step 3: Create `public/robots.txt`**

```
User-agent: *
Allow: /
Sitemap: https://fdeacademy.com/sitemap-index.xml
```
(URL is placeholder until domain is decided.)

- [ ] **Step 4: Create per-track OG images**

5 static PNG images (1200×630) in `public/og/`: `business.png`, `data-architecture.png`, `software-deployment.png`, `ai-engineering.png`, `enterprise-delivery.png`. Simple branded images with track name and FDE Academy logo text. A generic `default.png` for non-track pages.

- [ ] **Step 5: Configure sitemap in `astro.config.ts`**

Set `site: 'https://fdeacademy.com'` (placeholder). `@astrojs/sitemap` auto-generates sitemap from all pages.

- [ ] **Step 6: Build and verify SEO output**

```bash
npm run build
# Check a generated article HTML for: <title>, <meta description>, <link rel="canonical">, og:title, og:description, og:image, <script type="application/ld+json">
```

- [ ] **Step 7: Commit**

```bash
git add src/components/layout/SEOHead.astro src/layouts/BaseLayout.astro public/robots.txt public/og/ astro.config.ts
git commit -m "M6: SEO — meta tags, OG images, structured data, sitemap"
```

---

### Task 16: Accessibility Audit and Performance Optimization

**Files:**
- Create: `tests/e2e/accessibility.spec.ts`
- Modify: various components (fix any issues found)

**Interfaces:**
- Consumes: all prior tasks
- Produces: axe-core passes on all page types with zero violations. Keyboard navigation works through full reading flow. Lighthouse Performance ≥ 95, Accessibility ≥ 95 on mobile.

- [ ] **Step 1: Write accessibility e2e tests**

Create `tests/e2e/accessibility.spec.ts`:
```typescript
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const pages = ['/', '/tracks/business', '/tracks/business/domain-modeling', '/about', '/glossary', '/search'];

for (const url of pages) {
  test(`accessibility: no axe violations on ${url}`, async ({ page }) => {
    await page.goto(url);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
}

test('keyboard navigation: Tab through header links', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab'); // skip-to-content
  await page.keyboard.press('Tab'); // logo
  const focused = page.locator(':focus');
  await expect(focused).toHaveAttribute('href', '/');
});
```

- [ ] **Step 2: Install `@axe-core/playwright`**

```bash
npm install -D @axe-core/playwright
```

- [ ] **Step 3: Run accessibility tests and fix violations**

```bash
npm run build && npx playwright test tests/e2e/accessibility.spec.ts
```
Fix any violations found — common issues: missing ARIA labels, contrast failures, heading hierarchy breaks.

- [ ] **Step 4: Run Lighthouse audit**

```bash
npx lighthouse http://localhost:4321 --output=json --only-categories=performance,accessibility
```
Verify Performance ≥ 95, Accessibility ≥ 95. If below, optimize: check font loading, image sizes, JS bundle, CLS.

- [ ] **Step 5: Verify JS budget**

After build, check total JS size for an article page:
```bash
# List JS files in dist and their sizes
find dist -name "*.js" -exec ls -la {} \;
```
Must be < 20 KB compressed total for article pages.

- [ ] **Step 6: Fix any performance or accessibility issues found**

- [ ] **Step 7: Run full test suite**

```bash
npx astro check && npm run lint && npm test && npm run build && npx playwright test
```
All must pass.

- [ ] **Step 8: Commit**

```bash
git add tests/e2e/accessibility.spec.ts src/ package.json
git commit -m "M6: accessibility audit passed, performance budget met"
```

---

### Task 17: Security Headers and Final Verification

**Files:**
- Create: `public/_headers` (Cloudflare Pages headers file)
- Modify: `astro.config.ts` if needed

**Interfaces:**
- Consumes: all prior tasks
- Produces: Security headers configured for Cloudflare Pages deployment. Full regression suite passes. Site is production-ready.

- [ ] **Step 1: Create `public/_headers`**

```
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self'; font-src 'self'
```

- [ ] **Step 2: Run full CI pipeline locally**

```bash
npx astro check && npm run lint && npm test && npm run build && npx playwright test
```

- [ ] **Step 3: Verify build output**

```bash
find dist -name "*.html" | wc -l
```
Expected: 29 HTML files.

- [ ] **Step 4: Manual smoke test**

Start preview server (`npm run preview`), manually verify in browser:
- Homepage loads, all 5 track cards visible
- Navigate to each track landing
- Read one article per track: check sidebar, TOC, breadcrumbs, prev/next, diagrams, callouts
- Mobile viewport: hamburger works, content readable
- Search: Cmd+K overlay, /search page, results clickable
- Glossary: terms have anchors, backlinks work

- [ ] **Step 5: Commit**

```bash
git add public/_headers
git commit -m "M6: security headers, production verification complete"
```

**M6 Gate:** Lighthouse ≥ 95. WCAG AA (axe-core + manual). Full regression suite green. CSP headers verified. 29 pages deployed.
