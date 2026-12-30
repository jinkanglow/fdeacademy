# Managing Technical Debt: Coverage and Limits

## Source and inspection scope

Philippe Kruchten, Robert Nord, and Ipek Ozkaya, *Managing Technical Debt: Reducing Friction in Software Development* (Pearson / SEI Series in Software Engineering, 2019), ISBN 978-0-13-564593-2. The supplied PDF's complete contents were extracted and mapped across all four parts and 13 chapters. Selected body-level mechanisms were inspected from the supplied text, including the debt item model, potential versus actual debt, architectural/production debt, cost and servicing, and the credit-check framing. This is a chapter-outline map with targeted mechanism inspection, not a page-by-page audit or a claim that every case study and exercise was reviewed.

## Chapter-to-curriculum map

| Source scope | Mechanisms and judgment questions | Curriculum destination |
|---|---|---|
| Part I, Ch. 1: Friction in Software Development | Technical debt as development friction; principles and examples. Ask who experiences the friction and what outcome it changes. | `architecture/technical-debt` |
| Ch. 2: What Is Technical Debt? | Landscape, artifacts/causes/consequences, principal and interest, cost/value, potential versus actual debt, timeline. Keep the item distinct from its cause, consequence, and context. | `architecture/technical-debt` |
| Ch. 3: Context | The same artifact may have different implications under different product and organizational conditions. Define the decision horizon and future change assumptions. | `architecture/technical-debt`; `architecture/architecture-evaluation` |
| Part II, Ch. 4: Recognizing Technical Debt | Visible consequences, useful descriptions, business context, assessment across artifacts. Record observable evidence and confidence instead of relying on labels. | `architecture/technical-debt` |
| Ch. 5: Source Code | Goal-led questions, observable criteria, tool-assisted analysis, documentation, iteration. Treat static metrics as candidate signals rather than direct business-cost measures. | `architecture/technical-debt`; `architecture/architecture-evaluation` |
| Ch. 6: Architecture | Designer knowledge, architectural examination, code as evidence about architecture. Inspect boundaries and change propagation beyond local code quality. | `architecture/technical-debt`; `architecture/enterprise-architecture-pattern-governance` |
| Ch. 7: Production | Build/integration, testing, infrastructure, and production concerns. Include delivery pipeline and operating conditions in the debt landscape. | `architecture/technical-debt`; `delivery/continuous-optimization`; `data-systems/observability-monitoring` |
| Part III, Ch. 8: Costing the Technical Debt | Refine item descriptions, remediation cost, recurring interest, cost/benefit, portfolio interactions. Estimate with assumptions and ranges; prevent double counting. | `architecture/technical-debt`; `business/value-quantification` |
| Ch. 9: Servicing the Technical Debt | Treatment paths, release pipeline, investment case. Compare repayment with containment, deferral, acceptance, replacement, and retirement. | `architecture/technical-debt`; `delivery/continuous-optimization` |
| Part IV, Ch. 10: Causes | Business, context change, development process, people and team. Diagnose systemic causes before selecting a fix; avoid blame-only explanations. | `architecture/technical-debt`; `fde-thinking/team-collaboration` |
| Ch. 11: Technical Debt Credit Check | Cause identification and project-state focus areas. Use a structured diagnostic as an investigation aid, not a universal score. | `architecture/technical-debt`; `architecture/architecture-evaluation` |
| Ch. 12: Avoiding Unintentional Debt | Engineering fundamentals and code, architecture, production practices. Improve feedback and decision conditions in proportion to risk. | `architecture/technical-debt`; `delivery/project-delivery` |
| Ch. 13: Living with Your Technical Debt | A technical debt toolbox, context-dependent cases, and debt in software development. Manage the portfolio over the system's remaining life rather than demand zero debt. | `architecture/technical-debt`; `architecture/enterprise-architecture-pattern-governance` |

## Judgment mechanisms added

The bilingual lesson defines debt through contextual consequences, separates artifact, cause, consequence, and context, and distinguishes potential debt from realized friction. It covers code, architecture/data, build/integration, production/infrastructure, and organizational/process debt. Its decision sequence moves from evidence and confidence to principal/recurring cost ranges, options and counterfactuals, portfolio priority, treatment, owner, and reassessment trigger. It explicitly treats financial analogies as useful but incomplete, forbids unsupported precision, and includes migration risk, interaction/double counting, root causes, and FDE inheritance decisions.

## Limits

The 2019 source's frameworks and case-study examples are not current evidence about any particular codebase, provider, or organization. This record does not claim exhaustive review of all pages, figures, case studies, or referenced techniques. The book's assessment concepts do not create a universally valid debt score. Current security, regulatory, vendor-support, and cost facts must be checked against the target environment. A technical-debt estimate is a decision aid whose confidence depends on local evidence and stated assumptions.
