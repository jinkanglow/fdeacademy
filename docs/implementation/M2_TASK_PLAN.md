# M2 Reading Experience — Task Plan

## Preconditions
- M0 architecture approved: bilingual EN/ZH and Cloudflare Pages.
- M1 source available. Dependency installation and Astro build are still required to fully verify the baseline.

## Tasks
1. **T01 — Shell and navigation:** rebuild `src/layouts/BaseLayout.astro` and `src/styles/global.css`; semantic header, language switch, skip link, footer, focus states.
2. **T02 — Chapter navigation:** add `src/components/layout/ChapterSidebar.astro`; active chapter, all eight curriculum chapters, mobile layout.
3. **T03 — Lesson reading:** update `src/pages/[locale]/learn/[section]/[lesson].astro`; breadcrumbs, article typography, reading metadata, previous/next navigation for reviewed lessons.
4. **T04 — Curriculum pages:** update chapter index and curriculum landing page; distinguish unpublished content from available lessons.
5. **T05 — Visual components:** add `KeyTakeaway.astro`, `ProcessFlow.astro`; accessible, responsive, no JS dependency.
6. **T06 — Homepage:** update bilingual hero, learning entry points and conceptual lifecycle illustration.
7. **T07 — Validation:** content check, Node tests, Astro type check, production build, browser smoke test (when dependencies/browser are available).

## Acceptance
- `/en/` and `/zh/` render distinct translations.
- Lesson pages have meaningful breadcrumbs, chapter navigation and reading layout.
- Static HTML remains usable without client-side JavaScript.
- No false claims of completion: publish build and browser results separately.
- M3 diagrams and M4 curriculum expansion remain out of scope.
