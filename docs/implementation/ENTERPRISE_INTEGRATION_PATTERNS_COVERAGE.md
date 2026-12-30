# Enterprise Integration Patterns — Coverage Record

Date: 2026-12-23

## Source and evidence

The provided PDF is Gregor Hohpe and Bobby Woolf's *Enterprise Integration Patterns: Designing, Building, and Deploying Messaging Solutions*. The embedded contents covers the introduction and fourteen chapters. All chapter and pattern headings were mapped; selected body material on messaging semantics, channels, guaranteed delivery, routing, process managers, transformation, endpoints, and system management was inspected. The book's examples and products are from its publication era. This is a pattern and judgment synthesis, not a claim that every implementation or current broker contract has been verified.

| Chapter | Source scope | Curriculum owner | Judgment and scope |
|---:|---|---|---|
| Introduction | Messaging, asynchronous challenges, loose coupling, pattern language | `enterprise-messaging-patterns`; `event-driven-architecture` | Asynchrony moves coupling into message meaning, time, state, retries, and operations. “Loose” always needs a named dimension. |
| 1. Solving Integration Problems Using Patterns | Integration challenges and pattern-based architecture | `enterprise-messaging-patterns`; `system-integration-patterns` | Start from a recurring business problem and failure contract. Patterns describe forces and trade-offs, not required architecture. |
| 2. Integration Styles | File transfer, shared database, remote procedure invocation, messaging | `enterprise-messaging-patterns`; `system-integration-patterns` | Select by latency, availability, ownership, consistency, observability, and recovery. No style is inherently modern or superior. |
| 3. Messaging Systems | Channel, message, pipes and filters, router, translator, endpoint | `enterprise-messaging-patterns` | Establish transport and semantic boundaries separately; a message bus does not define business authority. |
| 4. Messaging Channels | Point-to-point, publish-subscribe, invalid/dead-letter, guaranteed delivery, adapter, bridge, bus | `enterprise-messaging-patterns`; `event-driven-architecture` | Delivery guarantees require boundary and failure assumptions. Dead letters need owner, privacy, age monitoring, and repair/replay policy. |
| 5. Message Construction | Command, document, event, request-reply, return address, correlation, expiration, sequence, format | `enterprise-messaging-patterns`; `event-driven-architecture`; `api-design-patterns` | Message type, operation identity, correlation, idempotency, and ordering are distinct contracts. Expiry and late responses need business handling. |
| 6. Simple Messaging | Request/reply and publish-subscribe examples | `enterprise-messaging-patterns`; `system-integration-patterns` | Examples illustrate interaction shape; legacy product APIs and implementation syntax are not current platform guidance. |
| 7. Message Routing | Content routing/filtering, recipient list, split/aggregate, resequencing, process manager, broker | `enterprise-messaging-patterns`; `bpm-lifecycle-and-intelligence` | Use stateless routing for a routing decision; durable process state needs a process manager. Bound waits and partial completion. |
| 8. Message Transformation | Wrapping, enrichment, filtering, claim check, normalization, canonical model | `enterprise-messaging-patterns`; `data-engineering-fundamentals`; `knowledge-graph-engineering` | Transformation must preserve provenance and semantic distinctions. A canonical model trades pairwise mapping cost for shared governance and release coupling. |
| 9. Composed Messaging | Synchronous and asynchronous integration compositions | `enterprise-messaging-patterns`; `solution-design` | Compare end-to-end behavior, not isolated components. Product-specific compositions in the PDF are historical examples. |
| 10. Messaging Endpoints | Gateway, mapper, transactional client, polling/event consumers, competing/selective consumers, durable subscriber, idempotent receiver, service activator | `enterprise-messaging-patterns`; `event-driven-architecture` | Concurrency and acknowledgement design must match ordering, transactional boundaries, backpressure, and deduplication needs. “Exactly once” at one layer is not exactly once across external effects. |
| 11. System Management | Control bus, detours, wire taps, history/store, smart proxy, test messages, purging | `enterprise-messaging-patterns`; `observability-monitoring`; `enterprise-security` | Operational visibility and replay are part of the architecture. Captures and stores can expose sensitive data or repeat side effects; govern access and retention. |
| 12. System Management Example | Loan-broker operations example | `enterprise-messaging-patterns`; `observability-monitoring` | Use as an illustration of operational composition, not a reference deployment or current vendor blueprint. |
| 13. Integration Patterns in Practice | Bond-trading case study | `enterprise-messaging-patterns`; `solution-design` | Derive patterns from case forces. Financial-market constraints and the source-era architecture are not assumed to apply elsewhere. |
| 14. Concluding Remarks | Standards and future integration | `enterprise-messaging-patterns` | Historical standards discussion is not current standards guidance; verify protocol and provider behavior against current authoritative documentation. |

## Judgment chain

Name the business interaction and invariant → determine acceptable delay and failure → choose integration style → define message meaning, identity, ordering, and retention → route/transform only where needed → define endpoint transaction and idempotency boundaries → observe backlog and business outcomes → repair, reconcile, or replay with authorization.

## Limits

- The source-era examples use technologies and product APIs that may be obsolete; the curriculum maps concepts, not current vendor setup.
- No broker's current guarantees, limits, prices, or service-level terms are asserted by this record.
- The course does not implement every catalog pattern or claim that a pattern name proves correctness.
- Delivery, replay, privacy, authorization, and external side effects remain workload- and jurisdiction-specific design decisions.
