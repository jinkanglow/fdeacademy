# *Software Architecture Patterns*, 2nd edition: curriculum coverage

Source: Mark Richards, *Software Architecture Patterns*, 2nd edition (O'Reilly Media, 2022; title, author, date, and embedded EPUB contents inspected). The attached contents cover Chapters 1–7 and Appendix A, “Style Analysis Summary.”

| Chapter | Main mechanism | Curriculum owner | Judgment outcome |
|---:|---|---|---|
| 1. Introduction | Patterns as structural trade-offs | `architecture-pattern-selection`, `architecture-styles` | Treat a pattern as a response to constraints, not as an implementation recipe or quality guarantee. |
| 2. Architectural Structures and Styles | Monolithic/distributed classification; technical/domain partitioning | `architecture-pattern-selection`, `architecture-styles`, `domain-driven-design` | Separate deployment shape from module organization; choose partitions from change and ownership before distributing. |
| 3. Layered Architecture | Responsibility layers and architecture-characteristic profile | `architecture-pattern-selection`, `architecture-styles` | Test whether dependency boundaries isolate policy and change or only add pass-through calls and latency. |
| 4. Microkernel Architecture | Stable core, plug-ins, extension points | `architecture-pattern-selection`, `architecture-styles` | Require recurring independent variation and budget for compatibility, lifecycle, trust, and isolation. |
| 5. Event-Driven Architecture | Event/message distinction, topology and asynchronous trade-offs | `architecture-pattern-selection`, `event-driven-architecture`, `data-engineering-fundamentals` | Events are facts, commands are requests; verify ordering, idempotency, schema evolution, lag, reconciliation, and consistency tolerance. |
| 6. Microservices Architecture | Service boundaries, bounded contexts, data and operational ownership | `architecture-pattern-selection`, `architecture-styles`, `domain-driven-design`, `system-design` track | Bounded contexts are candidate model boundaries, not automatic service boundaries; require actual release, data, scale, and fault autonomy. |
| 7. Space-Based Architecture | Processing units, in-memory data grids, virtualized middleware, asynchronous persistence | `architecture-pattern-selection`, `scalability-planning` | Use only for a measured central transaction bottleneck when memory, replication, durability window, recovery, and specialist operations are acceptable. |
| Appendix A. Style Analysis Summary | Comparative style characteristics | `architecture-pattern-selection`, `architecture-evaluation` | Treat characteristic profiles as contextual tendencies; validate workload and team fit rather than reading ratings as universal scores. |

## Decision sequence

**Define workload and business outcome → separate deployment shape from partitioning → identify quality drivers → map change/data/ownership boundaries → compare candidate patterns → walk failure, retry, peak, and recovery cases → test the riskiest assumption → record owner, disqualifier, and revisit evidence.**

Space-based architecture is specialized, not a general substitute for scaling. Removing the database from the immediate transaction path moves constraints into memory capacity, data replication, state recovery, and asynchronous durability. Event-driven architecture similarly exchanges synchronous coupling for temporal uncertainty. Microservices are an organizational and operational commitment as well as a deployment style. A modular monolith can preserve domain boundaries and may be the lower-cost choice while autonomy needs remain unproven.

## Verification

- English and Chinese `architecture-pattern-selection` lessons use corresponding structures and cover classification, partitioning, five patterns, selection tests, and two workload cases.
- Existing event-driven, DDD, scalability, architecture-style, and evaluation lessons are identified as specialist owners to avoid treating this mapping as replacement for their material.
- `npm run validate:content`: passed, 102 locale lessons.
- Related lesson and glossary-link validators: passed.
- English/Chinese heading structure: 8/8 each.
- `npm run check`: passed, 78 files, 0 errors, 0 warnings, 0 hints.
- `npm run build`: passed, 213 Astro pages generated; Pagefind indexed 188 pages across English and Chinese.
- Both `/en/learn/architecture/architecture-pattern-selection/` and `/zh/learn/architecture/architecture-pattern-selection/` were generated.
- This is a focused chapter-mechanism mapping based on the supplied EPUB's embedded contents and inspected chapter sections; it is not an exhaustive review of every example, exercise, or cited source.
