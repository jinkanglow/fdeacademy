# FDE Academy — Quality Strategy

## 1. Testing Pyramid

```
         ┌─────────┐
         │  E2E    │  Playwright — critical user journeys
         │  (few)  │  reading flow, navigation, search
         ├─────────┤
         │  Integ  │  Astro build validation, content schema,
         │  (some) │  cross-link integrity, diagram existence
         ├─────────┤
         │  Unit   │  Vitest — utility functions, content
         │  (many) │  helpers, component logic
         └─────────┘
```

### What to Test vs. What to Review

| Concern | Validation Method | Why |
|---|---|---|
| Routes resolve correctly | Automated test | Regressions are silent |
| Content schema is valid | Build-time validation (Astro) | Catches broken frontmatter |
| Cross-links aren't broken | Build-time + unit test | Broken links are invisible to authors |
| Diagrams exist and have alt text | Unit test | Accessibility regressions |
| Reading flow (home → track → article → next) | E2E test | Core user journey |
| Search returns relevant results | E2E test | Pagefind index correctness |
| Mobile navigation works | E2E test (mobile viewport) | Layout breakage |
| Content is accurate | Manual content review | AI can't verify FDE domain truth |
| Explanations are understandable | Manual reading test | Requires human judgment |
| Diagrams aid understanding | Manual visual review | Requires human judgment |
| Design looks right | Manual + screenshot comparison | Visual correctness |

## 2. Automated Testing

### Unit Tests (Vitest)

```
tests/unit/
├── content-schema.test.ts       # Frontmatter validates against schema
├── cross-links.test.ts          # Every relatedArticles ref resolves
├── diagrams.test.ts             # Every article has ≥1 diagram, all have alt text
├── glossary.test.ts             # Every <Term> id maps to a glossary entry
├── reading-time.test.ts         # Reading time is within reasonable range
├── track-ordering.test.ts       # No duplicate order values within a track
└── url-slugs.test.ts            # Slugs are lowercase, hyphenated, no special chars
```

**Coverage target:** 100% of content integrity rules (not code coverage percentage — these are structural tests, not function-level coverage).

### Integration Tests

Run after `astro build`:

- Build succeeds with zero errors
- All pages generate HTML files at expected paths
- No broken internal links (crawl static output)
- Pagefind index is generated and non-empty
- All self-hosted fonts are present in output
- CSP headers are configured correctly (if testable pre-deploy)

### End-to-End Tests (Playwright)

```
tests/e2e/
├── navigation.spec.ts       # Header nav, breadcrumbs, prev/next all work
├── reading-flow.spec.ts     # Home → track → article → next → back to track
├── search.spec.ts           # Search for a term, results appear, click navigates
├── mobile.spec.ts           # Hamburger menu, responsive layout, touch targets
├── accessibility.spec.ts    # Keyboard nav, skip link, focus management
└── glossary.spec.ts         # Term tooltips, glossary page anchors
```

**Viewports tested:** 375px (mobile), 768px (tablet), 1280px (desktop), 1920px (wide).

**Browsers:** Chromium + Firefox (Playwright defaults). Safari via WebKit if CI supports it.

### Visual Regression (Optional, M6)

Playwright screenshot comparison for key pages. Deferred because:
- Initial design will change frequently during M2–M4
- Screenshot tests become valuable once design stabilizes
- Premature screenshot baselines create maintenance burden

## 3. Content Quality Gates

Automated tests prove the site works. These gates prove the content teaches.

### Per-Article Content Review Checklist

Before an article merges:

- [ ] **Accurate** — Technical claims are correct. No oversimplification that misleads.
- [ ] **Understandable** — A software engineer with no FDE background can follow the argument.
- [ ] **Example-driven** — At least one concrete, real-world scenario (not "imagine a system that...").
- [ ] **Visual** — At least one diagram that adds understanding beyond the text.
- [ ] **Connected** — Cross-links to at least one other track. Glossary terms linked.
- [ ] **Honest** — Distinguishes general FDE skills from vendor-specific or platform-specific practices.
- [ ] **Complete** — Covers enough for the reader to apply the concept, with pointers for depth.

### Reading Test

For M2 (Reading Experience milestone):

1. Open the site in a browser (desktop and mobile)
2. Navigate from homepage to a track, read one full article, navigate to the next
3. Verify: Can a first-time visitor complete this flow without confusion?
4. Verify: Does the reading experience feel like a well-made technical book?

This is a manual gate. It cannot be replaced by automated tests.

## 4. Accessibility Standards

**Target: WCAG 2.1 AA compliance.**

### Automated Checks (CI)

- `axe-core` via Playwright: run on every page, fail build on violations
- Lighthouse accessibility audit: score ≥ 95

### Manual Checks (Per Milestone)

- Keyboard-only navigation through entire reading flow
- Screen reader test (NVDA or VoiceOver) on article page
- Zoom to 200% — no content clipping or overlap
- High-contrast mode — content remains readable

### Specific Requirements

| Requirement | Implementation |
|---|---|
| Alt text on all images/diagrams | Enforced by content schema + unit test |
| Heading hierarchy | Lint rule: no skipped heading levels |
| Link text is descriptive | Content review (no "click here") |
| Focus visible on all interactives | CSS `:focus-visible` with 2px ring |
| Skip-to-content link | First element in `<body>` |
| ARIA on custom widgets | Search overlay, mobile menu, TOC |
| Color contrast ≥ 4.5:1 | Design tokens tested; Lighthouse audit |
| No auto-playing media | Site has no media players |

## 5. Performance Budget

**Target: Lighthouse Performance score ≥ 95 on mobile (slow 4G throttling).**

| Metric | Budget |
|---|---|
| First Contentful Paint | < 1.0s |
| Largest Contentful Paint | < 1.5s |
| Cumulative Layout Shift | < 0.05 |
| Total Blocking Time | < 100ms |
| Total page weight (article) | < 200 KB (compressed) |
| JavaScript shipped (article) | < 20 KB (compressed) |
| Fonts | < 60 KB (Inter subset + JetBrains Mono subset) |

### How This Is Achieved

- Astro ships zero JS by default; islands hydrate only when needed
- Fonts: subset to Latin, WOFF2, `font-display: swap`, preloaded
- Images: Astro `<Image>` component (WebP/AVIF, responsive `srcset`, lazy loading)
- CSS: Tailwind purges unused styles
- Diagrams: SVG (small, scalable, no image decode cost)
- Search: Pagefind UI loads only on search interaction (`client:idle`)

### Monitoring

- Lighthouse CI in GitHub Actions: fail PR if score drops below threshold
- Bundle size tracked: `astro build` output log checked for regressions

## 6. SEO

### Technical SEO

| Feature | Implementation |
|---|---|
| `<title>` | `{Article Title} — {Track Name} | FDE Academy` |
| `<meta description>` | Article `description` from frontmatter |
| Canonical URL | `<link rel="canonical">` on every page |
| Open Graph tags | Title, description, image (auto-generated or static) |
| Sitemap | `@astrojs/sitemap` integration |
| Robots.txt | Allow all |
| Structured data | `Article` schema (JSON-LD) on article pages |
| Heading hierarchy | One `h1`, sequential `h2`–`h4` |
| URL structure | Clean, descriptive, no query params |

### Content SEO

- Each article targets a primary keyword naturally (not stuffed)
- Internal linking strengthens topic clusters (track = cluster)
- Glossary creates a terminology hub that attracts long-tail queries

## 7. Security

Minimal attack surface (static site, no user input):

| Measure | Implementation |
|---|---|
| HTTPS | CDN-enforced |
| Content Security Policy | `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'` (Tailwind needs inline styles) |
| X-Frame-Options | `DENY` |
| X-Content-Type-Options | `nosniff` |
| Referrer-Policy | `strict-origin-when-cross-origin` |
| Dependency auditing | `npm audit` in CI, Dependabot enabled |

`style-src 'unsafe-inline'` is a known compromise for Tailwind's generated styles. If this becomes unacceptable, the alternative is extracting all styles to external files (increases build complexity, deferred decision).

## 8. CI Pipeline

```yaml
# Runs on every push and PR
steps:
  - npm ci
  - astro check          # TypeScript type-checking
  - eslint .             # Lint
  - vitest run           # Unit tests
  - astro build          # Static build
  - npx pagefind         # Generate search index
  - playwright test      # E2E against build output
  - lighthouse-ci        # Performance + accessibility audit
```

**Build must pass all steps before merge.** No manual override for failing tests.

## 9. Release Gates by Milestone

| Milestone | Gate |
|---|---|
| M1 — Foundation | Static build succeeds, routes resolve, test framework runs |
| M2 — Reading Experience | Complete reading flow works (manual), mobile nav works (e2e), Lighthouse ≥ 90 |
| M3 — Visual Learning | All articles have diagrams, diagrams accessible (unit + manual), mobile diagram readability (manual) |
| M4 — Curriculum | Content review checklist passed for all articles, cross-links validated, glossary complete |
| M5 — Discovery | Search returns relevant results (e2e), related articles work, broken link check passes |
| M6 — Production | Lighthouse ≥ 95, WCAG AA (axe-core + manual), full regression suite green, CSP headers verified |
