# M5: Search & Knowledge Discovery — Design

## Intent

Visitors need to quickly find relevant lessons, understand FDE terminology, and navigate between related concepts. M5 adds search, glossary improvements, related-content navigation, and curriculum exploration — all static, no backend.

## Why

The 96 lessons across 8 sections are hard to navigate without search. Glossary exists but lacks Chinese translations. Lessons declare `related` fields that aren't rendered. The explore page lists sections but offers no filtering.

## Goals

- Visitors find lessons and terms in seconds via search
- Bilingual glossary with accurate definitions and lesson backlinks
- Related-content links at the bottom of each lesson
- Curriculum browsable by section, difficulty, topic

## Non-Goals

- Knowledge graph visualization
- Backend search service
- LMS features, quizzes, authentication
- Runtime AI APIs

## Anti-Goals

- Connecting lessons automatically by shared keywords (must be editorial)
- Exposing internal metadata schemas to visitors

## Constraints

- Astro static site, Cloudflare Pages deployment
- Pagefind already installed and indexing 194 pages
- Existing locale routing: `/[locale]/...`
- Glossary JSON format already established
- Must preserve all M1–M4 functionality

## Approaches Considered

1. **Enhance existing infrastructure** — Upgrade Pagefind UI, add locale filters, render existing `related` frontmatter, expand glossary JSON with zh fields. Minimal new dependencies.
2. **Replace Pagefind with Fuse.js client-side search** — More control over Chinese tokenization but requires building the entire index in JS, larger bundle, loses Pagefind's static indexing advantages.
3. **Build custom search with Lunr.js + custom Chinese tokenizer** — Maximum control but significant maintenance burden for marginal benefit over Pagefind.

**Chosen: Approach 1.** Pagefind already works, indexes both languages, and its Component UI (recommended in build output) adds modal search with better accessibility. The other approaches add complexity without clear benefit.

## Design

### Search
- Upgrade from Pagefind Default UI to Component UI
- Add `data-pagefind-filter="locale"` to lesson layouts so results can be filtered by language
- Create `/[locale]/search` pages with locale-aware defaults
- Add search trigger button in header → opens Pagefind modal
- Keyboard accessible (Escape to close, arrow keys for results)
- Mobile: search accessible from mobile nav

### Glossary
- Add `term_zh` and `definition_zh` fields to each glossary JSON
- Update `/[locale]/glossary` to render localized terms
- Wire `relatedArticles` to actual lesson slugs using curriculum data
- Add alphabetical jump-nav (A-Z index)

### Related Content Navigation
- In lesson layout, read `related` frontmatter array
- Render "Related Lessons" cards with title + description
- Use section order for "Next in this section" link
- Render prerequisite links where declared

### Curriculum Explorer
- Enhance `/[locale]/explore` with filterable lesson cards
- Filter by section, difficulty level
- Client-side filtering with vanilla JS (no React needed)
- Show lesson count per filter, estimated reading time

### My Calls
- Pagefind Component UI over building custom search
- Vanilla JS filtering over React island for explore page
- Extending existing glossary JSON schema over creating new content collection
- Alphabetical jump-nav over search-within-glossary
