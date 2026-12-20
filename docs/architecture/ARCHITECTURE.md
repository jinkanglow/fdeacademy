# FDE Academy — System Architecture

## 1. System Context

FDE Academy is a **static educational website** with no backend, no authentication, and no runtime server dependencies. Visitors read articles, browse diagrams, and search content — all served as pre-rendered HTML from a CDN.

```
┌─────────────────────────────────────────────────┐
│                   Visitors                       │
│  (beginners, software engineers exploring FDE)   │
└─────────────────┬───────────────────────────────┘
                  │ HTTPS
                  ▼
┌─────────────────────────────────────────────────┐
│              CDN / Static Host                   │
│         (Cloudflare Pages / Vercel / Netlify)    │
└─────────────────┬───────────────────────────────┘
                  │ serves pre-rendered files
                  ▼
┌─────────────────────────────────────────────────┐
│            Static Site Bundle                    │
│  HTML · CSS · JS · images · search index · SVG  │
└─────────────────────────────────────────────────┘
                  ▲
                  │ build step (CI or local)
                  │
┌─────────────────────────────────────────────────┐
│          Astro Build Pipeline                    │
│  MDX content → Astro pages → static output      │
│  Tailwind → CSS · Pagefind → search index       │
│  TypeScript → JS · Mermaid/SVG → diagrams       │
└─────────────────────────────────────────────────┘
                  ▲
                  │ source
                  │
┌─────────────────────────────────────────────────┐
│            Git Repository                        │
│  src/ · content/ · public/ · docs/              │
└─────────────────────────────────────────────────┘
```

### External Dependencies at Runtime

**None.** The site loads no external scripts, fonts from third-party CDNs, or API calls. All assets are self-hosted in the build output. This ensures:

- Zero third-party tracking
- No CORS or availability concerns
- Full offline capability once cached
- GDPR compliance without a cookie banner

### External Dependencies at Build Time

| Dependency | Purpose | Pinning Strategy |
|---|---|---|
| Node.js 20 LTS | Runtime for Astro build | Lock in CI image |
| npm packages | Astro, Tailwind, MDX, etc. | `package-lock.json` |
| Pagefind | Client-side search index generation | npm version pin |
| Playwright | End-to-end testing | npm version pin |

## 2. Technology Stack

| Layer | Technology | Rationale |
|---|---|---|
| **Framework** | Astro 5.x (static output) | Zero-JS default, content-collection-first, MDX native |
| **Language** | TypeScript (strict) | Type-safe content schemas, component props |
| **Styling** | Tailwind CSS 4.x | Utility-first, design-token-friendly, purges unused CSS |
| **Content** | Astro Content Collections + MDX | Type-checked frontmatter, components in Markdown |
| **Interactivity** | React islands (Astro `client:*`) | Only where needed: search UI, diagram zoom, mobile nav |
| **Diagrams** | Mermaid (build-time SVG) + hand-crafted SVG | Accessible, no runtime JS for static diagrams |
| **Search** | Pagefind | Static index, no server, works offline |
| **Testing** | Vitest + Playwright | Unit/integration + visual/e2e |
| **Deployment** | Cloudflare Pages (primary) | Free tier, global CDN, git-push deploy |

### Why Astro over Next.js / Gatsby / Hugo

- **Astro** ships zero JS by default. Educational content is read-heavy — no hydration tax.
- Content Collections provide schema validation at build time, catching broken frontmatter before deploy.
- MDX support is first-class, allowing React components inside articles without a full SPA.
- Island architecture means interactive elements (search, diagram controls) hydrate independently.
- Next.js and Gatsby add unnecessary complexity (SSR runtime, GraphQL layer) for a purely static site.
- Hugo is fast but lacks component-in-content and TypeScript type safety.

## 3. Deployment Architecture

```
┌──────────┐     git push     ┌──────────────┐     build     ┌─────────────┐
│   Dev    │ ───────────────► │  GitHub Repo │ ──────────►   │  CI Pipeline │
│ Machine  │                  │  (main)      │               │  (GH Actions)│
└──────────┘                  └──────────────┘               └──────┬──────┘
                                                                    │
                                                     deploy static output
                                                                    │
                                                                    ▼
                                                          ┌─────────────────┐
                                                          │ Cloudflare Pages│
                                                          │  (global CDN)   │
                                                          └─────────────────┘
```

### Environments

| Environment | Trigger | URL |
|---|---|---|
| Local dev | `npm run dev` | `localhost:4321` |
| Preview | Pull request | `<branch>.fde-academy.pages.dev` |
| Production | Merge to `main` | `fdeacademy.com` (or chosen domain) |

### Build Pipeline Steps

1. Install dependencies (`npm ci`)
2. Type-check (`astro check`)
3. Lint (`eslint`)
4. Run unit tests (`vitest run`)
5. Build static site (`astro build`)
6. Generate search index (`pagefind`)
7. Run e2e tests against build output (`playwright test`)
8. Deploy to CDN

## 4. Project Structure

```
fde-academy/
├── src/
│   ├── components/        # Astro + React components
│   │   ├── layout/        # Header, Footer, Sidebar, Breadcrumbs
│   │   ├── content/        # ArticleCard, TrackCard, DiagramBlock
│   │   ├── navigation/     # Search, MobileNav, TOC
│   │   └── diagrams/       # Mermaid wrapper, SVG containers
│   ├── layouts/            # BaseLayout, ArticleLayout, TrackLayout
│   ├── pages/              # Astro file-based routing
│   │   ├── index.astro
│   │   ├── tracks/
│   │   │   └── [track]/
│   │   │       └── [slug].astro
│   │   └── about.astro
│   ├── assets/
│   │   └── diagrams/       # SVG diagrams organized by track
│   │       ├── business/
│   │       ├── data-architecture/
│   │       └── ...
│   └── styles/
│       └── global.css      # Tailwind v4 @theme config + design tokens
├── content/
│   ├── tracks/             # MDX articles organized by track
│   │   ├── business/
│   │   ├── data-architecture/
│   │   ├── software-deployment/
│   │   ├── ai-engineering/
│   │   └── enterprise-delivery/
│   ├── track-meta/         # One JSON per track (title, description, whatYouLearn)
│   ├── glossary/           # One JSON per term
│   └── config.ts           # Content collection schemas
├── public/
│   ├── fonts/              # Self-hosted fonts
│   └── og/                 # Open Graph images
├── tests/
│   ├── unit/               # Vitest tests
│   └── e2e/                # Playwright tests
├── docs/
│   └── architecture/       # This document and siblings
├── astro.config.ts
├── src/styles/global.css      # Tailwind v4 @theme config + design tokens
├── tsconfig.json
├── vitest.config.ts
├── playwright.config.ts
└── package.json
```

## 5. Rendering Strategy

**100% static site generation (SSG).** Every page is pre-rendered at build time.

- No `server` or `hybrid` Astro output mode.
- No API routes.
- No server-side rendering at request time.
- React islands hydrate client-side only where explicitly marked (`client:visible`, `client:idle`).

### Island Hydration Budget

| Component | Hydration | Rationale |
|---|---|---|
| Search bar | `client:idle` | Needs JS for Pagefind interaction |
| Mobile navigation | `client:media="(max-width: 768px)"` | Only on mobile viewports |
| Diagram zoom/pan | `client:visible` | Only when diagram scrolls into view |
| Table of contents (scroll spy) | `client:idle` | Highlights current section |
| Sidebar collapse | Inline `<script>` | Toggle + localStorage, no framework needed |
| Everything else | None (static HTML) | No JS needed |

**Target: < 20 KB total JS shipped to the client on article pages.**

## 6. Security Considerations

Since there is no backend, the attack surface is minimal:

- **Content Security Policy**: CSP headers via Cloudflare (`style-src 'self' 'unsafe-inline'` for Tailwind; `script-src 'self'`; no `unsafe-eval`; see QUALITY_STRATEGY.md §7 and DECISIONS.md U6)
- **Subresource Integrity**: Not needed (no third-party scripts)
- **HTTPS**: Enforced by CDN
- **No user input**: No forms, no comments, no uploads
- **Supply chain**: `npm audit` in CI, Dependabot for dependency updates
