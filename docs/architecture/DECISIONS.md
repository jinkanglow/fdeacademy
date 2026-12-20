# FDE Academy — Architecture Decisions

## Decided

### D1. Astro over Next.js / Gatsby / Hugo

**Choice:** Astro 5.x with static output mode.

**Alternatives considered:**
- **Next.js** — SSR/ISR capabilities we don't need; ships React runtime to every page; overkill for a static content site.
- **Gatsby** — GraphQL data layer adds complexity; ecosystem has stagnated; plugin ecosystem is unreliable.
- **Hugo** — Very fast builds, but no component-in-content (MDX), no TypeScript type safety for content schemas, limited interactivity options.

**Why Astro wins:** Zero JS by default, first-class MDX and Content Collections with schema validation, island architecture for surgical interactivity, active ecosystem. The site is 95% static content — Astro is purpose-built for this.

---

### D2. Learning Tracks over Linear Curriculum or Wiki

**Choice:** Five parallel tracks organized by FDE responsibility.

**Alternatives considered:**
- **Linear curriculum** — Forces everyone through the same order; frustrates experienced engineers; harder to extend when books are added.
- **Wiki / concept map** — Maximum flexibility but beginners get lost; hardest to make feel polished.

**Why tracks win:** Beginners get clear paths; experienced engineers jump to their interest; content slots into tracks without restructuring. Cross-links between tracks show how disciplines connect, which is the core FDE insight.

---

### D3. Tailwind CSS over component library or vanilla CSS

**Choice:** Tailwind CSS 4.x with design tokens in CSS custom properties.

**Alternatives considered:**
- **Chakra UI / Radix / shadcn** — Component libraries bring React runtime cost and fight Astro's zero-JS model.
- **Vanilla CSS / CSS Modules** — More maintenance, harder to enforce consistency across a growing site.

**Why Tailwind:** Utility-first pairs well with Astro components; design tokens map to Tailwind config; purging unused styles keeps CSS tiny; no runtime cost.

---

### D4. Self-hosted fonts over Google Fonts CDN

**Choice:** Self-host Inter and JetBrains Mono (WOFF2 subsets).

**Why:** No third-party requests at runtime. Zero GDPR/privacy concern. Faster — no DNS lookup, connection, or CORS overhead. Font files are cached with the rest of the site.

---

### D5. Pagefind over Algolia / Lunr / Orama

**Choice:** Pagefind for client-side static search.

**Alternatives considered:**
- **Algolia DocSearch** — Requires application approval, external dependency, potential rate limits.
- **Lunr.js** — Index can grow large; Pagefind's WASM-based approach is more efficient.
- **Orama** — Good but newer; Pagefind is specifically designed for static sites and integrates with Astro.

**Why Pagefind:** No external service, no API keys, works offline, purpose-built for static sites, Astro community adoption.

---

### D6. Build-time Mermaid rendering over client-side

**Choice:** Render Mermaid diagrams to SVG at build time.

**Why:** No Mermaid JS shipped to client (saves ~200 KB). Diagrams render immediately without layout shift. Work with JS disabled. Consistent rendering across browsers.

**Trade-off:** Diagrams cannot be interactive (no click-to-expand nodes). Acceptable because educational diagrams are explanatory, not exploratory.

---

### D7. Cloudflare Pages as primary host

**Choice:** Cloudflare Pages (with Vercel and Netlify as fallbacks).

**Why:** Free tier covers expected traffic, global CDN, git-push deploy, preview deployments per PR, custom domain support, security headers configurable.

**Trade-off:** Vendor lock-in is minimal — the site is static files. Switching hosts means changing one CI deploy step.

---

### D8. No dark mode in initial release

**Choice:** Ship light mode only. Add dark mode in M6 or later.

**Why:** Dark mode done well requires testing every color combination, every diagram, every code block. A buggy dark mode is worse than none. The design token structure (CSS custom properties, semantic color names) supports future dark mode addition without refactoring.

---

### D9. No i18n in initial release

**Choice:** English only.

**Why:** The FDE curriculum is niche and primarily English-language sourced. i18n adds complexity to routing, content management, and testing that isn't justified by the initial audience. Astro supports i18n natively, so adding it later is a configuration change, not a rewrite.

---

### D10. MDX over plain Markdown

**Choice:** MDX for all content files.

**Why:** Articles need custom components (Callout, Diagram, ComparisonTable, Term, KeyTakeaways). Plain Markdown can't embed React/Astro components. MDX gives us component-in-content with the same schema validation.

**Trade-off:** MDX has a steeper learning curve for non-developer content contributors. Acceptable because initial content is AI-generated and later content will be reviewed by developers.

## Unresolved

### U1. Exact deployment domain

**Options:** `fdeacademy.com`, `fde.academy`, or a subdomain of an existing property.

**Impact:** Affects SEO setup, Open Graph URLs, and sitemap generation. Must be decided before M6 (Production) but not before M1.

**Current default:** Cloudflare Pages auto-generated domain during development.

---

### U2. Content from FDE books — integration strategy

**Status:** Books will be provided by the owner later. When they arrive, decisions needed:

- Which concepts map to existing tracks vs. need new tracks?
- How much direct reference vs. original synthesis?
- Attribution and licensing requirements?

**Impact:** Could change the curriculum structure (CONTENT_DESIGN.md §2). The content schema is flexible enough to handle additions without structural changes.

---

### U3. Analytics

**Options:**
- None (simplest, most private)
- Cloudflare Web Analytics (privacy-friendly, no JS, free with Cloudflare Pages)
- Plausible / Fathom (privacy-friendly, lightweight JS, paid)

**Impact:** Affects CSP headers and "no external dependencies" principle. Cloudflare Web Analytics is server-side and wouldn't violate it.

**Current default:** None. Decide at M6.

---

### U4. Open Graph images

**Options:**
- Static generic image for all pages
- Per-track images (5 variants)
- Auto-generated per-article (using `satori` or `@vercel/og` at build time)

**Impact:** Affects social sharing appearance. Auto-generation is nice but adds build complexity.

**Current default:** Per-track static images (simple, good enough). Revisit at M5.

---

### U5. Code examples — language and depth

FDE work spans many languages and platforms. For code examples in articles:

**Options:**
- Pseudocode only (most universal, least practical)
- Python-primary (most accessible to beginners)
- Language-matched to context (SQL for data, TypeScript for frontend, Python for AI)

**Impact:** Affects how practical the examples feel. Language-matched is best for realism but requires the reader to handle multiple languages.

**Current default:** Language-matched to context, with explanation of what the code does for readers unfamiliar with that language. Revisit when writing M4 content.

---

### U6. style-src 'unsafe-inline' in CSP

Tailwind CSS generates inline styles. Strict CSP requires either:
- Accept `'unsafe-inline'` for `style-src` (current choice — practical)
- Extract all styles to external files (complex, may break Tailwind workflow)
- Use CSP nonces (requires server-side header injection per request — not possible with static hosting)

**Impact:** Security posture. `'unsafe-inline'` for styles is widely accepted as low-risk since style injection attacks are uncommon compared to script injection.

**Current default:** Accept `'unsafe-inline'` for `style-src` only. Revisit if security requirements change.
