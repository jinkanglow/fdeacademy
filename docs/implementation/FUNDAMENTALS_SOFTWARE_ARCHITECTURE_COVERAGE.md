# *Fundamentals of Software Architecture* curriculum coverage

Source: Mark Richards and Neal Ford, *Fundamentals of Software Architecture*. The attached EPUB metadata names both authors and the title. Its embedded table of contents ends at Chapter 13, “Service-Based Architecture Style”; this record maps the chapters present in that EPUB and does not claim coverage of later chapters or of the 2025 second edition's expanded material.

| Chapter in attached EPUB | Main mechanism | FDE Academy owner | Integration / judgment outcome |
|---|---|---|---|
| 1. Introduction | Architecture responsibility, business and engineering concerns | `solution-design`, `architecture-styles` | Architecture is consequential decision-making across build/run/evolve, not a technology diagram. |
| 2. Architectural Thinking | Technical breadth, trade-offs, business drivers, continuous decisions | `architecture-styles`, `technology-selection` | Rank actual drivers, distinguish reversible and costly commitments, record assumptions and revisit triggers. |
| 3. Modularity | Cohesion, coupling, boundaries and component partitioning | `architecture-styles`, `domain-driven-design` | Detect change coupling across code, data, runtime, and team releases; keep domain boundaries distinct from deployable boundaries. |
| 4. Architecture Characteristics Defined | Operational, structural, cross-cutting characteristics and trade-offs | `architecture-styles`, `architecture-evaluation` | Replace vague “ilities” with scenarios and measurable response/consequence. |
| 5. Identifying Architecture Characteristics | Discover drivers from requirements, domain, constraints and implicit needs | `architecture-styles`, `discovery-process` | Separate hard constraints from preferences; rank a small set of true drivers. |
| 6. Measuring and Governing Architecture Characteristics | Operational/structural/process measures, governance, fitness functions | `architecture-styles`, `architecture-evaluation` | Give each driver a measurement, owner, enforcement method, and revision path; understand what a check cannot prove. |
| 7. Scope of Architecture Characteristics | Characteristics may apply at different scopes, not only system-wide | `architecture-styles`, `scalability-planning` | Apply requirements to the component, service, workflow, or system boundary that actually owns the behavior. |
| 8. Component-Based Thinking | Component identification, granularity, responsibility and contracts | `architecture-styles`, `solution-design` | Choose boundaries from responsibility, data authority, change frequency, and ownership; weigh autonomy against interface and operations cost. |
| 9. Foundations | Style vocabulary, topology and trade-offs | `architecture-styles` | Treat styles as composable hypotheses; state dependency/flow rules, data implications, operational costs, and disqualifying evidence rather than choosing by label. |
| 10. Layered Architecture Style | Layer responsibilities, open/closed layers, topology and trade-offs | `architecture-styles` | Decide whether layers are open or closed, protect policy from storage details, and prove that dependency rules give isolation instead of pass-through ceremony. |
| 11. Pipeline Architecture Style | Pipes/filters, stage contracts and sequential processing | `architecture-styles`, `data-engineering-fundamentals` | Define ordering scope, backpressure, retry, poison-record, idempotency, replay, and partial-completion behavior; distinguish burst buffering from sustainable capacity. |
| 12. Microkernel Architecture Style | Stable core, plug-ins, registry/contracts and extension lifecycle | `architecture-styles`, business ontology track | Treat an extension seam as a compatibility/product promise; define permissions, isolation, lifecycle, and evidence that independent variation is real. |
| 13. Service-Based Architecture Style | Coarse services, topology variants, data partitioning and granularity | `architecture-styles`, `system-design` track | Include shared-schema coupling, ownership of schema changes, unknown outcomes on timeout, consistency, compensation, and the continuing cost of remote operation. |

## Explicit decision chain

**Business outcome → measurable scenario → ranked architecture drivers → module/data ownership → candidate style → failure/change walkthrough → evidence-producing prototype or test → decision record and fitness function → release/rollback owner.**

For each style, ask what becomes easier, what becomes harder, what failures are introduced, which team operates the result, and what evidence would cause the choice to be revisited. The course deliberately avoids rating a style as universally “best.”

## Limits of this mapping

The EPUB's embedded navigation and spine both end at Chapter 13, “Service-Based Architecture Style.” This is the complete chapter scope exposed by the supplied file; front matter and the “Foundations” part heading are not additional numbered chapters. Later topics found in newer editions (such as event-driven, space-based, orchestration-driven SOA, microservices, choosing styles, architectural decisions/risk, diagramming, and leadership) are not claimed as reviewed from this file. Some related concepts already exist elsewhere in the curriculum, but their presence is not evidence of integration from absent book chapters. The style lesson now supplies a comparable decision frame for each included style: topology/dependency rule, data/consistency implications, operational burden, supporting evidence, and a falsifying question.

## Verification

- Bilingual Architecture Styles lesson covers the included foundations and four styles with parallel decision tables, topology/data/operations implications, failure and change behavior, disqualifying questions, and a worked case. English/Chinese headings are maintained in corresponding order.
- `npm run validate:content`: passed, 98 locale lessons detected.
- Related lesson and glossary-link validators: passed.
- `npm run check`: passed after current changes, 78 files, 0 errors, 0 warnings, 0 hints.
- `npm run build`: passed after current changes, 209 static pages generated; Pagefind indexed 184 pages across English and Chinese.
- Both `/en/learn/architecture/architecture-styles/` and `/zh/learn/architecture/architecture-styles/` were confirmed in build output.
- Browser E2E tests and visual inspection were not run.
- A publisher's later edition has a broader outline; it is intentionally outside this attachment-specific mapping: [O'Reilly second-edition contents](https://www.oreilly.com/library/view/fundamentals-of-software/9781098175504/).
