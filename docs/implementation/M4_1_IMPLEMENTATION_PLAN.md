# M4.1 Implementation Plan

## Phase 1: Foundation Quality (completed)

### 1a. Expand thin lessons (P1)
- [x] learning-paths.mdx (EN + ZH) — add 3 learning path details
- [x] stakeholder-mapping.mdx (EN + ZH) — add mapping techniques
- [x] platform-tooling.mdx (EN + ZH) — add platform categories
- [x] architecture-evaluation.mdx (EN + ZH) — add ATAM, fitness functions

### 1b. Add missing topic lessons — first batch (P2)
- [x] domain-driven-design.mdx (EN + ZH) — bounded contexts, ubiquitous language
- [x] event-driven-architecture.mdx (EN + ZH) — event sourcing, CQRS, sagas
- [x] rag-architecture.mdx (EN + ZH) — chunking, embeddings, vector DBs
- [x] enterprise-security.mdx (EN + ZH) — data classification, secrets, compliance

### 1c. Fix content issues (P3)
- [x] Fix broken `related` reference (fde-vs-other-roles)
- [x] Remove .tmp files
- [x] Remove old src/content/config.ts
- [x] Add article prose styling

### 1d. Infrastructure improvements
- [x] Add root-level /start, /learn, /workflow, /explore pages
- [x] Expand header nav with Learn link + language switcher
- [x] Expand glossary from 1 to 25 terms
- [x] Expand about page
- [x] Add learning journey section to homepage

## Phase 2: ZH Track Articles + Related Lessons UI (completed)

- [x] Add locale field to tracks schema
- [x] Create locale-aware track routing (/en/tracks/, /zh/tracks/)
- [x] Create 20 ZH track articles across 5 tracks
- [x] Add related lessons UI rendering in lesson pages
- [x] Update all track collection queries to filter by locale
- [x] Build verified: 154 pages

## Phase 3: 75 Knowledge Point Coverage (in progress)

### Content Audit
- [x] Map all 75 L3 knowledge points from my FDE Knowledge System framework
- [x] Classify each as covered/brief/missing
- [x] Identify 20 missing L3 points needing new lessons
- [x] Deliver M4_1_CONTENT_AUDIT.md

### New Lesson Creation (20 topics × EN + ZH = 40 files)

**Business section** (3 new):
- [ ] regulatory-compliance (EN + ZH)
- [ ] industry-data-patterns (EN + ZH)
- [ ] business-rule-formalization (EN + ZH)

**Data & Systems section** (3 new):
- [ ] data-quality-management (EN + ZH)
- [ ] api-design-patterns (EN + ZH)
- [ ] observability-monitoring (EN + ZH)

**Architecture section** (3 new):
- [ ] ux-for-enterprise (EN + ZH)
- [ ] scalability-planning (EN + ZH)
- [ ] technical-debt (EN + ZH)

**AI Engineering section** (3 new):
- [ ] human-ai-workflows (EN + ZH)
- [ ] model-deployment (EN + ZH)
- [ ] model-monitoring (EN + ZH)

**Delivery section** (3 new):
- [ ] risk-management (EN + ZH)
- [ ] training-enablement (EN + ZH)
- [ ] feedback-systems (EN + ZH)

**FDE Thinking section** (5 new):
- [ ] technical-storytelling (EN + ZH)
- [ ] written-communication (EN + ZH)
- [ ] remote-collaboration (EN + ZH)
- [ ] conflict-resolution (EN + ZH)
- [ ] knowledge-transfer (EN + ZH)

### Cross-linking improvements
- [x] Update related references in existing lessons to point to new topics
- [x] Update ZH equivalents with same cross-link changes

## Phase 4: Verification

- [ ] Production build passes with zero errors
- [ ] Page count reaches ~194+ (154 current + 40 new lesson pages)
- [ ] Pagefind re-indexed
- [ ] All 75 L3 knowledge points accounted for
- [ ] M4_1_COVERAGE_REPORT.md updated
- [ ] M4_1_VERIFICATION.md updated
