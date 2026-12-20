# FDE Academy — Information Architecture

## 1. Site Map

```
fdeacademy.com/
│
├── /                           Homepage — "What is an FDE?" + track map
│
├── /tracks/
│   ├── /tracks/business/              Track landing: Business Understanding
│   │   ├── /tracks/business/domain-modeling
│   │   ├── /tracks/business/stakeholder-communication
│   │   ├── /tracks/business/requirements-to-models
│   │   └── /tracks/business/business-ontology
│   │
│   ├── /tracks/data-architecture/     Track landing: Data & Architecture
│   │   ├── /tracks/data-architecture/data-pipelines
│   │   ├── /tracks/data-architecture/system-design
│   │   ├── /tracks/data-architecture/integration-patterns
│   │   └── /tracks/data-architecture/data-modeling
│   │
│   ├── /tracks/software-deployment/   Track landing: Software for Deployment
│   │   ├── /tracks/software-deployment/production-readiness
│   │   ├── /tracks/software-deployment/rapid-prototyping
│   │   ├── /tracks/software-deployment/debugging-in-production
│   │   └── /tracks/software-deployment/deployment-patterns
│   │
│   ├── /tracks/ai-engineering/        Track landing: AI Engineering in Practice
│   │   ├── /tracks/ai-engineering/ai-for-enterprise
│   │   ├── /tracks/ai-engineering/model-integration
│   │   ├── /tracks/ai-engineering/prompt-engineering
│   │   └── /tracks/ai-engineering/evaluation-and-trust
│   │
│   └── /tracks/enterprise-delivery/   Track landing: Enterprise Delivery
│       ├── /tracks/enterprise-delivery/client-engagement
│       ├── /tracks/enterprise-delivery/scope-management
│       ├── /tracks/enterprise-delivery/shipping-outcomes
│       └── /tracks/enterprise-delivery/post-deployment
│
├── /about                      What FDE Academy is, who it's for
├── /glossary                   FDE terminology reference
└── /search                     Full-text search (Pagefind)
```

**Total initial pages:** 1 homepage + 5 track landings + 20 articles + 3 utility = **29 pages.**

Article slugs above are provisional. When FDE books are fed in, articles may be renamed, split, or added within tracks without changing the URL structure.

## 2. Page Types

### Homepage (`/`)

**Purpose:** Orient first-time visitors. Answer "What is an FDE?" in 30 seconds.

**Structure:**
1. Hero — one-sentence definition + visual diagram of FDE at the intersection of disciplines
2. Track map — visual overview of five tracks with brief descriptions, clickable
3. "Start here" callout — suggested first article for complete beginners
4. Brief "Who this is for" section

**Navigation from here:** any track landing, about page, search.

### Track Landing (`/tracks/[track]/`)

**Purpose:** Introduce the discipline, show what you'll learn, list articles in order.

**Structure:**
1. Track title + 2–3 sentence description
2. "What you'll learn" summary (bullet points)
3. Ordered article list with title, description, estimated reading time
4. Cross-references to related articles in other tracks
5. Prerequisites (if any articles in other tracks should be read first)

**Navigation from here:** articles within the track, related articles in other tracks, back to homepage.

### Article (`/tracks/[track]/[slug]`)

**Purpose:** Teach one concept clearly. The core unit of the site.

**Structure:**
1. Title + metadata (track, reading time, prerequisites)
2. Article body (MDX — text, diagrams, code examples, callouts)
3. Key takeaways box
4. Previous / Next navigation within the track
5. "Related articles" in other tracks
6. Table of contents sidebar (desktop)

**Navigation from here:** prev/next in track, related cross-track articles, back to track landing, search.

### About (`/about`)

**Purpose:** Explain what FDE Academy is, its philosophy, and who it's for.

### Glossary (`/glossary`)

**Purpose:** Quick-reference for FDE terminology. Alphabetical, linkable anchors per term. Articles link to glossary entries; glossary entries link back to articles that explain the concept in depth.

### Search (`/search`)

**Purpose:** Full-text search across all content. Powered by Pagefind — static index, no server.

## 3. Navigation System

### Primary Navigation (Header)

```
┌─────────────────────────────────────────────────────────────┐
│  FDE Academy    Tracks ▾    Glossary    About    🔍 Search  │
└─────────────────────────────────────────────────────────────┘
```

- **Logo/title** → homepage
- **Tracks** → dropdown listing five tracks with icons
- **Glossary** → glossary page
- **About** → about page
- **Search** → navigates to `/search` (dedicated page with Pagefind UI; on desktop, `Ctrl+K` / `Cmd+K` opens a lightweight search overlay that also navigates to `/search` for full results)

### Article Sidebar (Desktop)

On article pages, a left sidebar shows:
1. Current track name (links to track landing)
2. All articles in the track, with current article highlighted
3. Collapsible on user toggle, persisted in `localStorage`

### Article Table of Contents (Desktop)

On article pages, a right sidebar shows:
1. Heading-level table of contents for the current article
2. Scroll-spy highlights current section
3. Collapses below 1024px viewport width

### Breadcrumbs

Present on all pages except homepage:
```
FDE Academy > Tracks > Business Understanding > Domain Modeling
```

### Previous / Next

At the bottom of every article:
```
┌──────────────────┐     ┌──────────────────┐
│  ← Previous       │     │  Next →           │
│  Stakeholder Comm │     │  Requirements     │
└──────────────────┘     └──────────────────┘
```

### Mobile Navigation

- Hamburger menu replaces header nav
- Sidebar collapses into an expandable panel above article content
- TOC becomes a floating "On this page" button that opens a bottom sheet
- Prev/Next stays at article bottom

## 4. Cross-Linking Strategy

FDE skills span disciplines. A visitor reading about data modeling should discover its connection to business ontology and system design. Cross-links are:

1. **Explicit "Related" section** at the bottom of each article (curated in frontmatter)
2. **Inline links** within article body where one concept references another
3. **Track landing cross-references** showing which articles in other tracks are prerequisites or complements
4. **Glossary backlinks** — glossary entries list articles that explain the term

### Cross-link rules

- Every article must link to at least one article in a different track.
- Cross-links are defined in frontmatter (`relatedArticles`) so they can be validated at build time.
- Broken cross-links fail the build.

## 5. URL Design

| Pattern | Example |
|---|---|
| Homepage | `/` |
| Track landing | `/tracks/business/` |
| Article | `/tracks/business/domain-modeling` |
| Glossary | `/glossary` |
| Glossary term anchor | `/glossary#ontology` |
| About | `/about` |
| Search | `/search` |

**Rules:**
- All lowercase, hyphenated slugs
- No trailing slashes in source (Astro config: `trailingSlash: 'never'`)
- No date prefixes — articles are evergreen, not blog posts
- Track slugs match directory names in `content/tracks/`

## 6. Content Ordering

Within each track, articles are ordered by a numeric `order` field in frontmatter. This determines:
- Display order on the track landing page
- Previous/Next navigation
- "Start here" suggestions

The ordering is **recommended, not enforced.** Visitors can enter any article directly from search, a cross-link, or an external URL. Every article must be understandable on its own, with links to prerequisites where needed rather than assuming the reader followed the track sequence.
