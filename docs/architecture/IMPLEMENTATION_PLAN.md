# Incremental Implementation Plan — M1 to M6

**Prerequisite:** M0 design approval. This document is an outline, not the task-level Superpowers implementation plan. After approval, run `writing-plans` to split each milestone into file-specific, testable tasks.

## M1 — Foundation
Create Astro + TS + Tailwind project, static config, content schema, placeholder routes, sample MDX, lint/typecheck/test/build scripts, CI skeleton. Acceptance: clean install and build produce static HTML; no backend dependencies; one content schema validation test.

## M2 — Reading Experience
Implement header, sidebar, mobile drawer, article layout, breadcrumbs, TOC, lesson cards, previous/next. Acceptance: end-to-end Playwright test of reading path on desktop and mobile; keyboard navigation; JS-disabled article readable.

## M3 — Visual Learning
Build accessible step flow, comparison, system boundary and sequence diagrams; workflow overview. Acceptance: diagrams match prose, accessible text alternatives and mobile behavior verified.

## M4 — Curriculum and Editorial Review
Populate curated curriculum with original, checked lessons; verify role distinctions, business/data/architecture/AI/delivery links. Acceptance: each published lesson passes editorial review; no missing prerequisite or fabricated claims; links pass.

## M5 — Search and Exploration
Add Pagefind, glossary, related topics and optional curated visual explorer. Acceptance: index contains all published lessons, search returns expected concepts, links resolve, no excessive JS.

## M6 — Production Qualification
Automated CI, static deploy config, sitemap, metadata, 404, accessibility checks, browser regression, production smoke tests, performance profiling. Acceptance: documented repeatable deployment and measured targets or documented exceptions.

## Task execution contract
For each task: inspect repo → write plan and acceptance → isolate branch/worktree → implement with appropriate tests → run checks → review → report evidence → integrate only when gates pass. No unverified completion claims.
