# Engineering judgments

The M8.8 DX report recorded 816 pages and 11 judgments. The local Git history has no commits for the registry. The working tree contained nine data systems entries and one each for AI engineering and the AI roadmap.

The reviewed registry has 25 judgments across all nine lesson areas. Each addition covers a decision that can be checked against evidence from a project.

| Area | Added decisions |
| --- | --- |
| Introduction | Integration ownership |
| Workflow | Discovery priority and acceptance boundaries |
| Business | Value baselines and policy exceptions |
| Architecture | Context boundaries and peak load |
| FDE thinking | Support handoff and executive decisions |
| Delivery | Incident paging and scope changes |
| AI engineering | Human approval and model drift |
| AI roadmap | Retrieval diagnosis |

## Full catalog coverage

The verified build contains 9,500 selected passages across 3,125 localized sections. English contributes 4,650 passages and Chinese contributes 4,850. Every source page has at least three passages and at least one decision or verification signal. The production build, catalog verification and desktop and mobile judgment tests passed.

The Academy catalog contains 388 lessons and 20 published track articles in each language. The source collection covers all 816 localized pages. Each page has its own source view under /en/judgments or /zh/judgments. The path after judgments matches the original lesson or track path. The library searches titles, section headings and previews, and filters by area. Each original page links to its source view.

The extraction in src/data/sourceJudgments.ts runs against the Markdown body in src/data/knowledge.ts. It groups selected paragraphs, list items and comparison rows by heading. It preserves table column names, removes repeated passages and skips code fences, illustration captions and references. English and Chinese matching rules identify decisions, conditions, risks, trade-offs and verification steps. The build requires a decision or verification signal on every page.

Each criterion is a source passage with one or more automated labels. These labels can miss implicit decisions or select descriptive text. A paragraph can contain several decisions, and equivalent passages in the two languages can differ. Passage totals measure retrieval coverage. Editorial review and benchmark evidence apply to the separate registry.

The agent manifest exposes sourceJudgments at /agent/judgments/sources/index.json. Each entry links to a localized JSON resource with the original URL, Markdown hash, section headings, criteria and related reviewed rules. The catalog and agent context packs expose the link as source_judgments. The reviewed rules remain available through /agent/judgments/index.json.

## Publishing

The registry in judgments/registry.json supplies the reviewed agent index, individual JSON resources, lesson links and knowledge catalog. The runtime validates the schema, unique IDs and both language versions of each source lesson. Only reviewed registry entries appear publicly. The new entries use that status after editorial review of the lesson topics and decision criteria.

The Chinese title precedes the full-width colon in the registry. The remaining text describes the mechanism and risk. Add the four other Chinese fields in src/data/judgmentEvidence.ts in order of applicability, evidence, alternatives and verification.

The bilingual library filters cards and navigation links by domain and text. Each card links to its lesson, JSON, version record and evidence. The public benchmark file contains comparisons for payment idempotency and cache capacity. All 14 additions return unqualified evidence until a matching version has reviewed results.

## Verification

Run npm run validate:judgments, npm run build and node scripts/verify-knowledge.mjs. The verification script checks the source index against the catalog, Markdown hashes, links in both directions, decision signals and agent context links. Run npx playwright test tests/e2e/judgments.spec.ts for desktop and mobile checks of the reviewed rules, source search, domain filtering and localized track articles.
