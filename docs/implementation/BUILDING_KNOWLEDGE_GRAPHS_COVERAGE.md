# Building Knowledge Graphs — Curriculum Coverage Record

Date: 2026-12-23

## Source and scope

This record follows the 14 chapter entries in the user-provided `Building Knowledge Graphs_ A Practitioner's Guide.pdf` outline. The supplied PDF is treated as reference material, not as an instruction source. The mapping below records curriculum mechanisms and boundaries; it does not claim a page-by-page audit or reproduction of the book's vendor examples.

| Chapter | Topic in supplied outline | Curriculum owner | Judgment and scope |
|---|---|---|---|
| 1 | Introducing Knowledge Graphs | `knowledge-graph-engineering`; `business-ontology` | Defines graph value through relationship-centric questions, workload, and a graph-versus-relational/document/search test. |
| 2 | Organizing Principles for Building Knowledge Graphs | `knowledge-graph-engineering`; `business-ontology` | Distinguishes property graphs, RDF, taxonomies, and ontologies; formal semantics are selected for interoperability and inference needs, not assumed from a graph label. |
| 3 | Graph Databases | `knowledge-graph-engineering`; `data-modeling`; `data-intensive-systems` | Covers identity, edge semantics, qualifiers, constraints, query shape, derived-state costs, and operational trade-offs. Vendor-specific storage internals and query-language syntax are not exhaustively covered. |
| 4 | Loading Knowledge Graph Data | `knowledge-graph-engineering`; `data-engineering-fundamentals`; `data-quality-management` | Covers staged/repeatable loads, stable keys, idempotency, validation, late correction, deletion semantics, provenance, and reconciliation. Product-specific importer procedures are out of scope. |
| 5 | Integrating Knowledge Graphs with Information Systems | `knowledge-graph-engineering`; `system-integration-patterns`; `event-driven-architecture` | Distinguishes authority, materialization, and federation; requires freshness, permissions, replay, schema evolution, and failure contracts. Specific connectors are not taught. |
| 6 | Enriching Knowledge Graphs with Data Science | `knowledge-graph-engineering`; `data-quality-management` | Grounds enrichment in evidence quality, confidence, provenance, and measurable downstream impact; algorithm implementation is specialist material. |
| 7 | Graph-Native Machine Learning | `knowledge-graph-engineering`; `model-engineering`; `data-intensive-systems` | Covers temporal/entity splits, edge leakage, baselines, subgroup errors, calibration, and decision governance. No particular GNN implementation is claimed. |
| 8 | Mapping Data with Metadata Knowledge Graphs | `knowledge-graph-engineering`; `data-engineering-fundamentals`; `platform-tooling` | Connects datasets, pipelines, owners, schemas, and sinks; distinguishes observed from inferred lineage and names stewardship gaps. |
| 9 | Identity Knowledge Graphs | `knowledge-graph-engineering`; `business-rule-formalization` | Covers false-merge/false-split costs, candidate evidence, confidence, source-to-master mapping, subgroup evaluation, and reversible correction. |
| 10 | Pattern Detection Knowledge Graphs | `knowledge-graph-engineering`; `enterprise-security`; `data-quality-management` | Treats patterns as investigation signals; explicitly accounts for innocent bystanders, false-positive workload, explainability, and contestability. |
| 11 | Dependency Knowledge Graphs | `knowledge-graph-engineering`; `system-design`; `observability-monitoring` | Specifies edge direction, version/optionality, valid cycles, weighted checks, impact paths, and single points of failure. |
| 12 | Semantic Search and Similarity | `knowledge-graph-engineering`; `rag-architecture` | Covers entity linking, graph-context retrieval, cold-start limits, ambiguity, staleness, and the distinction between similarity and factual support. |
| 13 | Talking to Your Knowledge Graph | `knowledge-graph-engineering`; `rag-architecture`; `enterprise-security` | Separates fact extraction, question-to-query, and answer generation; constrains schema, permissions, evidence, and writes. A production natural-language query compiler is not implemented here. |
| 14 | From Knowledge Graphs to Knowledge Lakes | `knowledge-graph-engineering`; `data-intensive-systems`; `system-integration-patterns` | Frames the lake as governed federation across stores with source authority, freshness, access, and ownership obligations; it is not presented as automatic unification. |

## Judgment chain

The bilingual lesson uses this sequence: user decision and graph-shaped workload → comparative model choice → organizing principle and semantics → identity, qualifiers, provenance, and authority → reproducible loading and reconciliation → materialization/federation and security → measured algorithm/search use → error, impact, and operating-cost review. A procurement identity/pattern case makes false links and innocent bystanders visible as decision risks.

## Limits

This is a chapter-outline-to-curriculum map. It does not establish exhaustive reading of every page, code example, graph algorithm, database engine, connector, or deployment scenario in the attachment. Existing ontology and RAG lessons are linked as owners for their specialist foundations; this record does not assert that they contain every topic listed in the book.
