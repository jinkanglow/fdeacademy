# M1 — Task-level Implementation Plan

**Approval:** M0 approved; bilingual Chinese/English; Cloudflare Pages.

## T01 — Repository and build contracts
Files: `package.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore`, `wrangler.toml`.
Acceptance: Astro static output, TypeScript strict mode, Cloudflare Pages `dist` output, no backend.
Verification: `npm install && npm run check && npm run build`.

## T02 — Bilingual route design
Files: `src/data/curriculum.ts`, `src/pages/index.astro`, `src/pages/[locale]/**`.
Acceptance: `/en/`, `/zh/` and mirrored navigation routes, stable localized lesson URLs, `lang`, canonical and alternate language links.
Verification: inspect generated `dist/en/index.html`, `dist/zh/index.html`, and both lesson routes.

## T03 — Content contracts
Files: `src/content.config.ts`, `src/content/lessons/**`.
Acceptance: Zod-backed MDX frontmatter, locale/section/slug convention, demonstration content explicitly labeled.
Verification: `npm run validate:content` and `npm run check`.

## T04 — Minimal accessible presentation
Files: `src/layouts/BaseLayout.astro`, `src/styles/global.css`.
Acceptance: semantic HTML, visible focus, responsive header, no mandatory JS to read.
Verification: browser inspection at 375px and desktop; keyboard navigation.

## T05 — Automated foundation checks
Files: `scripts/validate-content.mjs`, `tests/foundation.test.mjs`.
Acceptance: static configuration, locale fixtures and deployment configuration validated.
Verification: `npm run validate:content && npm test`.

## T06 — Final review and handoff
Files: `README.md`, `docs/implementation/M1_VERIFICATION.md`, `docs/architecture/DECISIONS.md`.
Acceptance: truthful evidence of executed commands; limitations explicitly identified; M2 dependencies documented.

## Dependency graph
T01 → T02 + T03 → T04 → T05 → T06. Content correctness review is editorial, not proven by unit tests.

## Stop boundary
No full design system, Pagefind, interactive knowledge graph, production curriculum, or user accounts in M1.
