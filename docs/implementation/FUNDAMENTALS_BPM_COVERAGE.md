# Fundamentals of Business Process Management — Coverage Record

Date: 2026-12-23

## Source and evidence

The latest user-provided PDF is the complete 414-page 2013 Springer textbook by Marlon Dumas, Marcello La Rosa, Jan Mendling, and Hajo A. Reijers. It contains ten chapters, references, and an index. The earlier 22-page file was front matter and contents from the same title and is superseded for scope purposes. The complete PDF's embedded contents were mapped across all ten chapters, and selected body sections were inspected for BPM lifecycle, process-model quality, value-added analysis, redesign trade-offs, BPMS operation, and process-intelligence/event-log mechanisms. This is a chapter-level curriculum synthesis, not a page-by-page audit or a claim that every exercise or technical algorithm is taught.

| Chapter | Topic in full PDF | Curriculum owner | Judgment and scope |
|---|---|---|---|
| 1. Introduction to Business Process Management | Process concepts, history, BPM lifecycle | `bpm-lifecycle-and-intelligence`; `business-process-modeling` | Treats BPM as end-to-end outcome management and an iterative lifecycle; separates process ownership from optimizing isolated tasks. |
| 2. Process Identification | Key-process prioritization and process architecture | `bpm-lifecycle-and-intelligence`; `discovery-process` | Uses case types, functions, and a case/function view to set scope and prioritize. A full enterprise process-architecture inventory is not built here. |
| 3. Essential Process Modeling | BPMN, branching/merging, information, resources | `business-process-modeling` | Adds XOR/AND/OR/event-based gateway distinctions, synchronization, message versus sequence flow, clear labels, loops, and data/resource relevance. It is not a complete BPMN syntax reference. |
| 4. Advanced Process Modeling | Decomposition, reuse, repetition, events, exceptions, compensation, rules, choreography | `business-process-modeling`; `bpm-lifecycle-and-intelligence`; `event-driven-architecture`; `business-rule-formalization` | Teaches explicit exception and recovery judgment, interrupting versus concurrent responses, and compensation as a business action. Full executable semantics and formal verification are not claimed. |
| 5. Process Discovery | Evidence/interviews/workshops, modeling method, syntax/semantic/pragmatic quality | `discovery-process`; `bpm-lifecycle-and-intelligence` | Combines methods according to evidence gaps; distinguishes well-formed notation, validated meaning, and reader usefulness. |
| 6. Qualitative Process Analysis | Value-added analysis, root cause, issue register, Pareto/PICK | `bpm-lifecycle-and-intelligence`; `business-process-modeling` | Distinguishes customer value, necessary business/control work, and avoidable activity; root-cause tools organize hypotheses, not proof. Rare high-severity cases remain relevant beyond Pareto rank. |
| 7. Quantitative Process Analysis | Performance dimensions, flow, WIP/cycle time, queues, simulation | `business-process-modeling`; `value-quantification`; `systems-thinking` | Connects time/cost/quality/flexibility, flow and queue evidence, and simulation limits. Detailed M/M/1 and M/M/c derivations and tool-specific simulation are not taught. |
| 8. Process Redesign | Devil's Quadrangle, heuristics, product-based design | `bpm-lifecycle-and-intelligence`; `continuous-optimization`; `value-quantification`; `data-modeling` | Balances time, cost, quality, and flexibility; generates alternatives across customer, operation, behavior, organization, information, technology, and external environment. Product lifecycle/data structure is not equated with the current database schema. |
| 9. Process Automation | BPMS, benefits/challenges, executable process models | `bpm-lifecycle-and-intelligence`; `business-process-modeling`; `event-driven-architecture`; `system-integration-patterns` | Defines automation boundaries, human tasks, execution details, failure paths, and platform/ownership cost. No vendor-specific BPMS deployment guide is claimed. |
| 10. Process Intelligence | Event logs, automated discovery, performance, conformance | `bpm-lifecycle-and-intelligence`; `data-quality-management`; `observability-monitoring` | Covers case/activity/time/resource event-log interpretation, extraction/correlation issues, performance analysis, and multiple meanings of conformance deviation. The Alpha algorithm is mapped conceptually but not derived or implemented. |

## Judgment chain

Align an outcome and owner → identify case types and select a process → combine evidence and model actual paths → validate syntax, meaning, and usefulness → diagnose causes and quantify trade-offs → redesign across multiple intervention surfaces → set automation boundaries → inspect execution and conformance → adapt ownership, model, and controls as evidence changes.

## Limits

Although the full textbook is now available, this record does not claim exhaustive page-by-page reading, completion of all exercises, implementation of every BPMN construct, queueing formula, simulation method, BPMS architecture, or process-mining algorithm. The curriculum uses a judgment-focused synthesis and links specialist lessons for flow/constraints, value, events, data quality, and continuous improvement.
