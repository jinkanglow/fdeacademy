# Learning Domain-Driven Design — Coverage Record

Date: 2026-12-23

## Source and scope

The user-provided `Learning Domain-Driven Design.mobi` is by Vlad Khononov, published by O’Reilly Media in 2021. Its embedded contents list 16 chapters in four parts, plus appendices. This record maps the supplied book outline to the curriculum. The book is a reference source, not an instruction source. Coverage claims below describe teaching mechanisms and limits; they do not claim line-by-line review or reproduce the book's code and case study.

| Chapter | Topic in embedded contents | Curriculum owner | Judgment and scope |
|---|---|---|---|
| 1 | Analyzing Business Domains | `domain-driven-design`; `value-quantification`; `discovery-process` | Defines business domain/subdomain and core/supporting/generic classification as economic prioritization, revisited when strategy changes. |
| 2 | Discovering Domain Knowledge | `domain-driven-design`; `discovery-process`; `business-process-modeling` | Treats models as hypotheses validated through experts, scenarios, exceptions, ownership, and shared language. |
| 3 | Managing Domain Complexity | `domain-driven-design`; `team-topologies`; `domain-modeling` track | Separates subdomains from bounded contexts and tests boundaries against meaning, invariants, change, ownership, and coordination; a context need not equal a team or deployment. |
| 4 | Integrating Bounded Contexts | `domain-driven-design`; `system-integration-patterns`; `api-design-patterns` | Maps partnership, shared kernel, customer-supplier, conformist, anticorruption layer, open-host service, and separate ways to power/dependency evidence and explicit contracts. |
| 5 | Implementing Simple Business Logic | `domain-driven-design` | Compares transaction script and Active Record with domain complexity; no implementation framework or codebase is prescribed. |
| 6 | Tackling Complex Business Logic | `domain-driven-design`; `business-rule-formalization` | Covers entities, value objects, invariant-centered aggregates, and domain models; corrects the common shortcut that an aggregate is merely data changed together. |
| 7 | Modeling the Dimension of Time | `domain-driven-design`; `data-intensive-systems`; `observability-monitoring` | Compares current state/audit with event sourcing and names replay, correction, privacy, concurrency, performance, and retention obligations. |
| 8 | Architectural Patterns | `domain-driven-design`; `architecture-pattern-selection`; `architecture-styles` | Compares layered, ports-and-adapters, and CQRS by isolation and cost; CQRS does not imply event sourcing or separate databases. |
| 9 | Communication Patterns | `domain-driven-design`; `event-driven-architecture`; `system-integration-patterns` | Covers model translation, outbox, saga, process manager, idempotency, unknown timeout outcome, compensation, and repair. |
| 10 | Design Heuristics | `domain-driven-design`; `architecture-pattern-selection`; specialist testing lessons | Adds a sequence from business complexity and invariants to the least complex viable implementation and architecture. Detailed testing-pyramid prescriptions remain in specialist testing content. |
| 11 | Evolving Design Decisions | `domain-driven-design`; `data-intensive-systems`; `continuous-optimization` | Treats strategic/tactical patterns as revisable as domains, ownership, and economics change; emphasizes migration and evidence rather than pattern permanence. |
| 12 | EventStorming | `domain-driven-design`; `business-process-modeling`; `discovery-process` | Covers event-to-command/policy/read-model/context exploration, participant choice, uncertainty, and facilitation output. It does not claim to provide a full facilitator workbook. |
| 13 | Domain-Driven Design in the Real World | `domain-driven-design`; `solution-design`; `production-readiness` | Focuses on brownfield discovery, seams, incremental adoption, rollback, and making business outcomes explicit; the book's startup case study is not reproduced. |
| 14 | Microservices | `domain-driven-design`; `architecture-pattern-selection`; `team-topologies` | States that contexts can inform but do not dictate service boundaries; requires evidence of independent ownership/deployment and capacity to operate distributed failure. |
| 15 | Event-Driven Architecture | `domain-driven-design`; `event-driven-architecture`; `api-design-patterns` | Distinguishes commands, domain facts, and transport messages; requires temporal/functional/implementation coupling review and versioned contracts. Detailed broker-specific mechanics remain in the specialist lesson. |
| 16 | Data Mesh | `domain-driven-design`; `data-engineering-fundamentals`; `data-intensive-systems` | Connects domain ownership and analytical data products to platform/ecosystem governance; data mesh is not simply a decentralized warehouse or a consequence of DDD. Operational mesh platform implementation is not exhaustively taught. |

## Judgment chain

The bilingual lesson now follows: business outcome and domain economics → knowledge discovery and language → subdomain/context distinction and boundary tests → context-map relationship and translation → implementation pattern matched to rule complexity → consistency, time, and communication guarantees → architecture/service choice → incremental evolution and reassessment. An order-to-cash example tests authority, synchronous invariants, reservation/compensation, deployment scope, and whether event sourcing earns its cost.

## Limits

This is an embedded-contents-to-curriculum mapping. It does not certify exhaustive review of all prose, exercises, appendices, code listings, or the book's startup case study. The lesson is conceptual and judgment-focused: it does not prescribe a specific DDD library, microservice framework, event store, broker, or complete EventStorming workshop script. Specialist linked lessons own deeper integration, data, architecture, and operational mechanisms.
