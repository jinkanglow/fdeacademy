# *Systems Performance* (Brendan Gregg) — Curriculum Coverage Record

Date: 2026-12-23

## Source and scope

The supplied PDF metadata identifies Brendan Gregg, *Systems Performance: Enterprise and the Cloud*, second edition (2020), ISBN 9780136820154. The chapter map was cross-checked against the author's official second-edition page and the publisher's table of contents. The attached PDF's full text was not extracted in this pass, so this is a chapter-level map, not a page-by-page audit. Tool syntax and platform behavior are treated as source-era examples and are not claimed as current runbooks.

## Chapter mapping

| Chapter | Source scope | Curriculum owner and judgment |
|---|---|---|
| 1. Introduction | Performance work, roles, perspectives, latency, observability, experimentation, cloud and cases | `data-systems/systems-performance-engineering`: starts from user symptom and workload; observation is evidence, diagnosis is a hypothesis |
| 2. Methodologies | Models, concepts, capacity planning, statistics, monitoring and visualization | Uses a controlled diagnosis loop, queue/resource models, distribution-aware measurement and explicit baselines |
| 3. Operating Systems | Kernel, OS behavior and implementation context | `data-systems/operating-systems-fundamentals` owns OS foundations; performance lesson ties scheduler and I/O behavior to user paths |
| 4. Observability Tools | Tool coverage/types/sources and tracing | `data-systems/observability-monitoring` owns telemetry design; new lesson distinguishes traces, profiles, and system-wide resource evidence |
| 5. Applications | Application techniques, languages, methodology and pitfalls | New lesson investigates allocation/GC, locks, thread/event-loop saturation, query counts and synchronous waiting without language folklore |
| 6. CPUs | CPU architecture and performance analysis | Distinguishes useful work, scheduler delay, imbalance, migrations, frequency limits, synchronization and serial fraction |
| 7. Memory | Memory behavior and analysis | Connects working set, faults, reclaim, swap, allocation, cache, NUMA, and pressure to latency and I/O |
| 8. File Systems | Filesystem behavior and analysis | Follows cache, I/O, flush/fsync and durability costs; utilization alone is not a diagnosis |
| 9. Disks | Storage-device behavior and analysis | Examines queueing, I/O size, latency and workload; durable-write expectations remain coupled to performance |
| 10. Network | Network performance and analysis | Separates DNS, connection/TLS setup, RTT, bandwidth, retransmission, congestion and retries |
| 11. Cloud Computing | Virtualized/cloud resource and performance factors | Makes quotas, throttling, burst limits, shared resources, autoscaling and provider measurement boundaries explicit |
| 12. Benchmarking | Benchmark design and interpretation | Requires workload representativeness, controlled comparison, repeated distributions, generator capacity, coordinated-omission awareness and cost |
| 13–15. perf, Ftrace, BPF | Linux observability/profiling tool families | Covered by tool-category reasoning and cross-layer diagnosis; individual commands, kernel versions and instrument details are not taught as current reference material |
| 16. Case Study | End-to-end applied analysis | The lesson uses a general diagnostic sequence; it does not reproduce the book's case study |
| Appendices | Reference material | Not mapped exhaustively |

## Judgment chain

User-visible outcome and target → representative workload → latency/throughput/errors and saturation → queues and constrained resource → cross-layer evidence → controlled hypothesis test → reversible change → outcome, correctness and cost verification. The lesson states why high utilization is not automatically harmful, low utilization does not rule out waiting, and faster local execution may not change end-to-end latency.

## Limits

This is not a full tool manual, Linux kernel reference, hardware tuning guide, vendor cloud comparison, or a substitute for production-safe profiling practice. The PDF attachment itself was not exhaustively extracted; chapter scope was verified against official public book metadata. Current command syntax, privileges, sampling overhead and support must be checked in the target environment.

## Bibliographic cross-check

- [Author's official second-edition page and contents](https://www.brendangregg.com/systems-performance-2nd-edition-book.html)
- [Publisher's book record and table of contents](https://www.oreilly.com/library/view/systems-performance-2nd/9780136821694/toc.xhtml)
