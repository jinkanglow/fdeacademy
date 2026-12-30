# The Decision Model — Coverage Record

Date: 2026-12-23

## Source and evidence

The provided 2010 PDF is Barbara von Halle and Larry Goldberg's *The Decision Model: A Business Logic Framework Linking Business and Technology*. Its contents list 23 chapters across context, detailed principles, and commentaries. All chapter headings were mapped; selected body sections from the overview and chapters on value, BPM/BDM, structure, declaration, and integrity were inspected. This record documents curriculum relevance, not page-by-page review or independent validation of the authors' proprietary framework claims.

| Source scope | Main mechanism or question | Curriculum mapping | Judgment and limits |
|---|---|---|---|
| Chapters 1–2: need and overview | Expose business logic as an asset behind a bounded business decision; represent conditions that lead to a conclusion. | `business-rule-formalization`; `decision-intelligence-and-regtech` | Start with a consequential conclusion and a clear decision boundary. A named framework is a useful lens; it does not prove that every organization needs a standalone decision model. |
| Chapter 3: business value | Assess operative context, cumulative or per-instance economic impact, and logic complexity. | `decision-intelligence-and-regtech`; `value-quantification` | Prioritize decisions by consequence, frequency, uncertainty, change rate, and cost of error. Low-frequency strategic decisions can still be high impact. The book's categories are not a universal financial valuation formula. |
| Chapters 4–5: BPM/BDM and SOA | Separate procedural work sequencing from declarative evaluation; make decision logic reusable through technology boundaries. | `decision-intelligence-and-regtech`; `bpm-lifecycle-and-intelligence`; `system-integration-patterns` | Extract a decision when its logic has an independently governed boundary or meaningful reuse/change need. Avoid a remote decision service when latency, availability, coordination, or ownership cost exceeds the benefit. |
| Chapter 6: requirements, analysis, testing | Improve requirements by naming decision inputs, conclusion, rules, and test cases. | `decision-intelligence-and-regtech`; `requirements-to-solution` | Tests can show implementation conformance to an approved specification; they cannot prove the interpretation is authorized, fair, or legally correct. |
| Chapter 7: getting started | Incremental adoption and stakeholder participation. | `decision-intelligence-and-regtech`; `discovery-process` | Pilot on a valuable but bounded decision with an owner and a baseline. Do not begin with enterprise-wide model inventory unless a concrete decision need justifies it. |
| Chapters 8–10: structural, declarative, integrity principles | Atomic rules, normalized dependencies, clear conclusions, and complete/consistent logic. | `decision-intelligence-and-regtech`; `business-rule-formalization` | Use simplicity, declarative meaning, and integrity as review dimensions. The book's exact principles and normalization scheme are framework-specific, not interchangeable with database normalization or an external standards claim. |
| Chapters 11–12: relational comparison and formal definition | Distinguish a decision logic model from a relational data model and define framework components. | `decision-intelligence-and-regtech`; `business-rule-formalization`; `knowledge-graph-engineering` | Data shape, ontology semantics, decision rules, workflow, and authorization have separate purposes. Connect models with traceable contracts; do not substitute one for another. |
| Chapters 13–23: architecture, standards, BPMN, physical models, enterprise decision management, maturity, collaboration and management commentaries | Place decision management in enterprise architecture and organizational practice. | `decision-intelligence-and-regtech`; architecture evaluation; BPM and delivery lessons | Commentaries are perspectives and proposals, not consensus standards. Tool implementation, vendor selection, maturity assessment, and formal conformance are outside the curriculum claim. |

## Decision judgment chain

Name the conclusion and owner → define facts, authority, time, and boundary → estimate consequence and change need → separate logic from process sequencing → express rules for review → inspect gaps, overlap, dependencies, and unknowns → test boundary and failure cases → connect versioned logic to authorization and evidence → monitor outcomes and change impact.

## Explicit boundaries

- A decision table is not automatically complete, fair, or authorized.
- Declarative rules do not replace workflow orchestration, domain semantics, data-quality checks, or access control.
- A normalized rule model can reduce some duplication and change anomalies; it cannot fix a mistaken business premise.
- The lesson does not claim a complete implementation of the Decision Model notation, all formal principles, or proprietary tooling.
- ROI, legality, and model suitability must be established in context rather than inferred from the book's framework.
