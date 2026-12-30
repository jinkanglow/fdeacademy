# *Designing Data-Intensive Applications*, 2nd edition: curriculum coverage

Source: Martin Kleppmann and Chris Riccomini, *Designing Data-Intensive Applications*, 2nd edition (O'Reilly Media; attached EPUB metadata dated 2026-02-18). The embedded contents expose Chapters 1–14 plus glossary and index. This map tracks the supplied edition's contents; it is not a claim that every page or example has been integrated.

| Chapter | Main mechanism | Curriculum owner(s) | Judgment outcome and current depth |
|---:|---|---|---|
| 1. Trade-Offs in Data Systems Architecture | OLTP/analytics, systems of record/derived data, cloud/self-hosting, distributed/single-node, law and society | `data-intensive-systems`, `data-engineering-fundamentals`, `enterprise-security`, `regulatory-compliance` | Separate workload and authority; treat derived state as rebuildable; include privacy/social consequences. Synthesis is direct; cloud economics and legal specifics remain specialist/environment-dependent. |
| 2. Defining Nonfunctional Requirements | Workload, latency percentiles, reliability/fault tolerance, scalability, maintainability | `data-intensive-systems`, `scalability-planning`, `observability-monitoring`, `system-design` track | Convert qualities into workload and failure scenarios, then define response and recovery evidence. Deep operational practice remains in specialist lessons. |
| 3. Data Models and Query Languages | Relational/document/graph models, query shape, data relationships | `data-intensive-systems`, `data-modeling` track, `domain-driven-design` | Choose from read/write patterns and invariants; preserve domain meaning and identity rather than defaulting to a model label. Row versus column access is related to workload shape. |
| 4. Storage and Retrieval | Indexes, B-tree and LSM-style trade-offs, row/column storage, read/write costs | `data-intensive-systems`, `data-engineering-fundamentals` | Compare read/write/space amplification, access locality, and rebuild burden under representative data; vendor-specific engine internals are not exhaustively covered. |
| 5. Encoding and Evolution | Compatibility while software and data versions coexist | `data-intensive-systems`, `data-engineering-fundamentals`, API design | Use staged expand/migrate/contract; test semantic compatibility, not only parse compatibility. |
| 6. Replication | Leaders, synchronous/asynchronous replication, lag, recovery | `data-intensive-systems`, `scalability-planning`, `system-design` track | Specify acknowledgement durability, lag, stale reads, failover, and recovery by failure model. Protocol-specific algorithms remain a specialist deepening area. |
| 7. Sharding | Partition keys, load/query locality, skew, rebalancing | `data-intensive-systems`, `scalability-planning`, `system-design` track | Choose keys from query shape and measured skew; account for hot partitions, scatter/gather, cross-shard work, and rebalancing. |
| 8. Transactions | Isolation, concurrency anomalies, invariants | `data-intensive-systems`, `data-modeling` track, `architecture-pattern-selection` | Place invariants at the smallest authoritative atomic boundary; test concurrent schedules and select isolation from evidence. |
| 9. The Trouble with Distributed Systems | Partial failure, timing uncertainty, clocks, retries, network behavior | `data-intensive-systems`, `system-integration-patterns`, `event-driven-architecture` | Treat timeout as unknown outcome; design idempotency, reconciliation, and explicit failure semantics. Detailed network/failure theory is summarized, not exhaustive. |
| 10. Consistency and Consensus | Read/write guarantees, linearizability, serializability, causal order, coordination, consensus | `data-intensive-systems`, `event-driven-architecture`, `system-design` track | Distinguish linearizability from serializability and name user-visible guarantees/failure assumptions; consensus algorithms are not implemented or exhaustively taught here. |
| 11. Batch Processing | Bounded data, recomputation, distributed batch | `data-intensive-systems`, `data-engineering-fundamentals`, `data-pipelines` track | Prefer reproducible bounded computation when the input range is known; define checkpoints, outputs, and rebuild behavior. |
| 12. Stream Processing | Unbounded data, event time, state, windows, late data | `data-intensive-systems`, `event-driven-architecture`, `data-engineering-fundamentals` | State time semantics, windows, late/corrected records, deduplication, lag, replay, and external side-effect guarantees. |
| 13. A Philosophy of Streaming Systems | Data integration, derived state, end-to-end correctness, ordering, schema migration, composed stores | `data-intensive-systems`, `data-engineering-fundamentals`, `event-driven-architecture` | Treat derived state as dataflow; close database/event dual-write gaps, use outbox/CDC where required, reconcile, and preserve only the causal/per-entity order the business needs. |
| 14. Doing the Right Thing | Predictive analytics, bias, accountability, feedback loops, privacy, surveillance, consent, data power | `data-intensive-systems`, `data-quality-management`, `enterprise-security`, `regulatory-compliance` | Examine subgroup error and consequences, feedback loops, contestability, purpose, consent, tracking, retention, and power; legal controls must be checked for the deployment context. |

## End-to-end decision chain

**User/business outcome → workload and quality scenarios → authoritative facts and invariants → model and query shapes → storage/index/encoding → replication and partitioning → transaction and distributed failure semantics → batch/stream derived data → end-to-end reconciliation → privacy, retention, and impact controls → owner, recovery proof, and revisit trigger.**

Replication copies data; sharding divides data; transactions define atomicity and isolation boundaries. These mechanisms are not interchangeable and each changes failure behavior. Derived data is valuable only when its source, transformation, freshness, lineage, and rebuild procedure are known. A job completing or broker acknowledging does not prove a business result. A timeout does not prove a remote operation failed. Stronger coordination has latency and availability costs; weaker coordination requires explicit stale-state and reconciliation behavior.

## Verification

- English and Chinese `data-intensive-systems` lessons provide corresponding sections for the 14-chapter decision chain and a worked retail order/inventory/analytics example.
- Existing lessons and track modules are named as owners where they provide deeper treatment; this map distinguishes synthesis from detailed protocol, vendor, legal, and algorithm coverage.
- `npm run validate:content`: passed, 104 locale lessons.
- Related lesson and glossary-link validators: passed.
- English/Chinese heading structure: 10/10 each for the new lesson; all 52 lesson pairs' heading counts align.
- `npm run check`: passed, 78 files, 0 errors, 0 warnings, 0 hints.
- `npm run build`: passed, 215 Astro pages generated; Pagefind indexed 190 pages across English and Chinese.
- Both localized lesson routes were generated.
