# *Software Architecture in Practice* — Curriculum Coverage Record

Date: 2026-12-23

## Source and scope

The supplied EPUB is Len Bass, Paul Clements, and Rick Kazman's fourth edition (2022). Its EPUB navigation contents were extracted and mapped across all 26 numbered chapters, including the chapter-level topics. Targeted body checks informed the quality-scenario, tactic, evaluation, documentation, and architecture-debt treatment. This is a full contents map with selected body checks, not an exhaustive page-by-page review or a claim that the course reproduces all attribute-specific tactics and questionnaires.

## Chapter mapping

| Chapters | Source themes | Curriculum owner and judgment |
|---|---|---|
| 1–2 | Architecture definitions/structures/views; quality, change, communication, implementation constraints, organization, incremental development, cost, reuse | `architecture/architecture-evaluation` distinguishes structures from views and treats architecture as a set of quality-shaping decisions with lifecycle and organizational effects. |
| 3 | Quality attributes, quality-attribute scenarios, tactics and tactic-based questions | `architecture/architecture-evaluation` makes scenarios six-part and measurable, separates concerns from solutions, maps them to decisions, and traces causal tactics and trade-offs. |
| 4–14 | Availability, deployability, energy efficiency, integrability, modifiability, performance, safety, security, testability, usability, and other qualities | `architecture/architecture-evaluation` gives contextual review prompts and warns against universal rankings or pattern-name guarantees. It does not teach every chapter questionnaire or specialist analysis in full. |
| 15 | Software interfaces and interface documentation | `architecture/api-design-patterns`, `architecture/solution-design`, and `architecture/architecture-evaluation`; interface behavior, compatibility, ownership, and failure are quality concerns as well as syntax. |
| 16–18 | Virtualization, containers/serverless, cloud/distributed computing, mobile systems | `architecture/architecture-styles`, `architecture-pattern-selection`, `architecture/scalability-planning`, and `architecture/architecture-evaluation`; select deployment structure from workload, failure, portability, operating skill, and cost. Product-specific procedures are out of scope. |
| 19–20 | Architecturally significant requirements; architecture design process | `workflow/requirements-to-solution`, `architecture/solution-design`, and `architecture/architecture-evaluation`; surface high-impact constraints and uncertainties early, then test the riskiest mechanisms with evidence. |
| 21 | Architecture evaluation | `architecture/architecture-evaluation` adds ATAM-style scenario prioritization, sensitivity/trade-off/risk analysis, evidence choice, and distinction between a concise review and a complete ATAM exercise. |
| 22 | Architecture documentation | `architecture/architecture-evaluation` and `architecture/enterprise-architecture-pattern-governance`; use concern-driven, consistent views and decision records that state rationale, assumptions, evidence, risks, and gaps. |
| 23 | Architecture debt | `architecture/technical-debt` and `architecture/architecture-evaluation`; connect debt to constrained changes, recurring friction, carrying cost, owners, and action triggers rather than treating it as a synonym for bad code. |
| 24–25 | Architect role in projects; architecture competence | `architecture/architecting-the-digital-enterprise`, `fde-thinking/technical-storytelling`, and `architecture/architecture-evaluation`; architecture work spans stakeholder alignment, decision framing, communication, technical judgment, and learning. |
| 26 | Quantum-computing outlook | Not taught as a current design prescription. The lesson’s context-first evaluation method applies, but quantum-specific quality and implementation claims are outside this curriculum scope. |

## Judgment chain added

The bilingual Architecture Evaluation lesson now follows: stakeholder concern → owned six-part scenario → structures/components and causal decisions → sensitivity/trade-off/risk analysis → tactic and pattern consequences → evidence selected by uncertainty and harm → decision record and residual risk → implementation/production feedback → revisit or retire the choice. A month-end claims case demonstrates why queueing, service decomposition, and a modular deployable unit are conditional options rather than defaults.

## Limits

The course synthesizes architectural reasoning; it does not provide a full ATAM facilitation package, every quality-attribute tactic catalogue, formal safety case, threat-model template, quantitative performance model, or current vendor/cloud deployment guide. Attribute-specific thresholds must come from stakeholder agreements and applicable risk obligations. The textbook's product and technology examples are source-era teaching material, not present-day product guidance.
