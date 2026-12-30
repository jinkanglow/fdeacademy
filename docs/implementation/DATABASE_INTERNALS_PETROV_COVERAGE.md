# *Database Internals* (Alex Petrov) — Curriculum Coverage Record

Date: 2026-12-23

## Source and scope

The supplied EPUB was inspected directly: its EPUB navigation includes both parts and all 14 numbered chapters. Targeted contents and body checks covered page/file structures, B-trees/LSM, logging/recovery, concurrency, distributed failure, consistency, repair, transactions, and consensus. This is a contents map with selected body checks, not an exhaustive page-by-page review or implementation of the book's example systems.

## Chapter mapping

| Chapters | Source scope | Curriculum owner and judgment |
|---|---|---|
| 1 | DBMS/storage-engine architecture; memory/disk, row/column layouts, data/index files, buffering/immutability/ordering | `data-systems/database-internals-and-distributed-storage`: follow logical operations through physical structures and identify workload consequences |
| 2 | B-tree basics and disk-based ordered structures | Explains page-oriented lookup, balancing and update costs; B-tree is compared against actual access patterns |
| 3 | File formats, binary encoding, pages, slotted pages, variable-size data, versioning/checksums | Connects representation, corruption detection, compatibility, fragmentation and recovery limits |
| 4 | B-tree implementation: splits/merges/rebalancing, append behavior, compression, vacuum/maintenance | Exposes maintenance and write costs behind index behavior |
| 5 | Buffer management, transaction processing, recovery, concurrency control | Treats buffer pool, WAL ordering, checkpoints, isolation and crash recovery as coupled guarantees |
| 6 | B-tree variants, copy-on-write, lazy/FD/Bw/cache-oblivious designs | Covers the reason for variants and selection boundaries; specialized implementations are not reproduced |
| 7 | LSM structure, amplification, implementation, concurrency, log stacking | Explains compaction, read/write/space amplification, cache/filter trade-offs and tail-latency/operations cost |
| 8 | Distributed systems abstractions, concurrency, failure models, timing and impossibility boundaries | Separates timeout, suspicion, failure, coordination and safety assumptions |
| 9–10 | Failure detection and leader election | Explains imperfect suspicion and why election alone does not guarantee safe authority; fencing/terms and explicit timing assumptions matter |
| 11 | Replication, availability, consistency/session models, eventual/tunable consistency, witnesses and CRDTs | Chooses guarantees from observable invariants; replication and data-structure mergeability do not ensure business correctness |
| 12 | Anti-entropy, read repair, hinted handoff, Merkle trees, version vectors, gossip | Treats repair as resource-consuming convergence work with version/context requirements, not semantic correction |
| 13 | Distributed transactions: 2PC/3PC and alternative transaction architectures; partitioning/coordination avoidance | Exposes blocking, timing assumptions, cross-partition cost and the boundary where business workflows can replace atomic transactions |
| 14 | Broadcast and consensus: Paxos, Raft and Byzantine consensus | Distinguishes ordered agreement from application correctness; consensus assumptions and membership changes still matter |

## Integration with existing lessons

`data-intensive-systems` continues to own system-level workload, invariant, replication/sharding, consistency, dataflow and failure judgments. The new lesson owns physical database mechanisms and distributed storage protocols. `systems-performance-engineering` owns cross-layer diagnosis and benchmark methodology. These layers meet at measurable workload outcomes, but a database benchmark must preserve the same durability, isolation and consistency contract to be comparable.

## Limits

The lesson is a conceptual synthesis. It does not implement each storage engine, consensus protocol, recovery algorithm, or transaction system in the book; nor does it prescribe a vendor. Behavior varies by database, configuration, storage stack, failure model, and version. Validate guarantees and recovery procedures against the selected implementation, and test restore, failover and reconfiguration in the target environment.
