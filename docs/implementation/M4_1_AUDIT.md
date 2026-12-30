# M4.1 Curriculum Quality Audit

Date: 2026-12-22

## 1. Repository State

- **Build**: 124 pages, zero errors, Astro 5.18.2
- **Pagefind**: Search index builds successfully, 124 pages indexed
- **Tracks**: 5 tracks, 20 articles (4 per track)
- **Lessons**: 24 EN + 24 ZH = 48 lesson files across 8 sections
- **Glossary**: 25 terms
- **Visual components**: 3 diagrams (FDEWorkflow, EnterpriseArchitecture, ConceptComparison)
- **Routes**: Root pages (/start, /learn, /workflow, /explore, /glossary, /about, /search) + locale pages (/en/..., /zh/...) + track pages

## 2. Content Quality Assessment

### Strengths (confirmed by reading all 24 EN lessons + sampling ZH)

- **What is FDE**: Excellent — covers origins, 6 domains, daily work, boundaries
- **Business lessons**: Strong — industry analysis, value quantification, process modeling all substantive
- **Data systems**: Strong — covers ETL/ELT, batch vs real-time, data quality, tech landscape
- **Architecture**: Good — solution design, tech selection, evaluation all practical
- **AI engineering**: Strong — covers application design, model engineering, governance well
- **Delivery**: Good — project delivery, change management, continuous optimization
- **FDE thinking**: Good — executive communication, team collaboration, knowledge management
- **Bilingual**: All 24 lessons have genuine Chinese translations (verified content, not copies)

### Content Gaps (against my FDE Knowledge System framework's 6 domains, 75 L3 points)

The existing 24 lessons cover the breadth well but several specific topics from my framework need deeper treatment:

#### Missing or underrepresented topics:

1. **Domain-Driven Design (DDD)** — mentioned briefly but deserves dedicated coverage as it's core to FDE work
2. **Event-driven architecture** — not covered as a standalone topic
3. **RAG (Retrieval-Augmented Generation)** architecture — mentioned in model-engineering but needs dedicated lesson
4. **Observability and monitoring** — only briefly mentioned in production-readiness track article
5. **Security in enterprise contexts** — not covered as a lesson topic
6. **API design and integration patterns** — covered in track articles but thin in lessons
7. **Stakeholder influence and organizational politics** — touched in exec-communication but could be deeper
8. **Knowledge transfer and documentation** — knowledge-management lesson exists but light on transfer techniques

#### Lessons needing content expansion:

1. **learning-paths.mdx** (54 lines) — shortest lesson, could detail the 3 learning paths from my framework
2. **stakeholder-mapping.mdx** (49 lines) — could include mapping techniques, power/interest grid
3. **platform-tooling.mdx** (57 lines) — could cover more enterprise platform categories
4. **architecture-evaluation.mdx** (57 lines) — could include evaluation frameworks (ATAM, etc.)

### Track Articles vs Lessons Overlap

The site has two content systems:
- **Tracks** (20 articles at /tracks/[track]/[slug]) — English only, using ArticleLayout
- **Lessons** (48 files at /[locale]/learn/[section]/[lesson]) — bilingual, using reading layout

These cover overlapping topics from different angles. The tracks provide more depth; the lessons provide guided learning. This is by design per the blueprint, but cross-linking between them is weak.

## 3. Technical Issues

### Confirmed defects: None
All pages build, all routes resolve, navigation works.

### Minor issues:
- Track articles use `<Callout>` and `<MermaidDiagram>` components that may not be registered as MDX components — needs verification in browser
- Track articles are English-only; no ZH equivalents exist
- `related` field in lesson frontmatter references slugs that don't match actual file IDs (e.g., `fde-vs-other-roles` doesn't exist)
- Some track articles reference `<Callout>` component but it's unclear if this is imported

## 4. Recommendations

### Priority 1: Expand thin lessons (4 files)
- learning-paths, stakeholder-mapping, platform-tooling, architecture-evaluation

### Priority 2: Add missing topic lessons (4 new EN + 4 new ZH = 8 files)
- domain-driven-design, event-driven-architecture, rag-architecture, enterprise-security

### Priority 3: Improve cross-linking
- Add `related` references that point to actual lesson IDs
- Link lessons to corresponding track articles where relevant

### Priority 4: Verify MDX components in browser
- Test Callout, MermaidDiagram rendering in track articles

## 5. Classification

| Finding | Type | Priority |
|---------|------|----------|
| 4 thin lessons need expansion | Incomplete implementation | P1 |
| 4 topic gaps against my framework | Incomplete implementation | P2 |
| Broken `related` references | Content quality | P3 |
| Track articles English-only | Incomplete implementation | P4 |
| MDX component rendering unverified | Unverified assumption | P3 |
