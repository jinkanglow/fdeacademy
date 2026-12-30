# *Knowledge Graphs* (Hogan et al.) — Curriculum Coverage Record

Date: 2026-12-23

## Source and scope

The supplied PDF is treated as reference material, not an instruction source. The title and ISBN identify the multi-author *Knowledge Graphs* synthesis lecture (Hogan, Gutierrez, Cochez, de Melo and colleagues; 2021/2022 editions). The attached PDF contents were not extracted or independently checked in full during this pass. The chapter structure below is cross-checked against the book's public author-maintained HTML and publisher record; the public book presents ten substantive chapters plus front/back matter. This is a chapter-outline and targeted-topic map, not a page-by-page audit of the attachment.

## Chapter mapping

| Chapter | Book scope | Curriculum mapping and judgment |
|---|---|---|
| 1. Introduction | Definitions, motivation, use, graph abstraction | `data-systems/knowledge-graph-engineering`: require a workload and decision case; graph-shaped data alone is not business value |
| 2. Data Graphs | Directed labelled, heterogeneous, property graph and other models; graph queries | Expanded lesson: query patterns are joins with language-specific semantics; duplicates, optional matches, path behavior, selectivity, skew and plan shape affect correctness and cost |
| 3. Schema, Identity, Context | Semantic, validating, emergent schemas; persistent/external identity; datatypes, labels, blank/existential nodes; qualified claims | Expanded lesson: keep semantic meaning, validation and observed pattern distinct; represent claim-level time, provenance and confidence; identity is evidence-backed and reversible |
| 4. Deductive Knowledge | Ontologies, interpretations, entailment, rules and description logics | Existing business rule and ontology courses own the foundations; graph course distinguishes entailment from accepted facts, and links formal semantics to graph workload |
| 5. Inductive Knowledge | Graph analytics, embeddings, language models, GNNs, symbolic rule/axiom/hypothesis mining | Expanded lesson: treat predictions as proposals, test leakage and temporal drift, preserve acceptance state, and combine statistical and symbolic methods without conflating their warrant |
| 6. Creation and Enrichment | Human collaboration; extraction from text/markup/structured sources; ontology engineering and learning | Existing graph load, data engineering, ontology and RAG lessons provide production owners; targeted gap added around evidence/provenance and accepted-versus-candidate knowledge |
| 7. Quality Assessment | Accuracy, timeliness, coverage, completeness, representativeness, coherence, succinctness and related dimensions | Expanded lesson: define quality against competency questions and denominator/sampling choices; “no path found” is bounded by graph coverage and query semantics |
| 8. Refinement | Completion and correction: link prediction, validation, inconsistency repair | Expanded lesson: separate proposed, reviewed, accepted, rejected and retracted claims; weigh errors by decision harm and preserve impact analysis |
| 9. Publication | FAIR/Linked Data practices, access interfaces and usage controls | Expanded lesson: publish stable identifiers, versions and contracts while retaining licensing, permission, privacy, and path-based re-identification controls |
| 10. Knowledge Graphs in Practice | Open and enterprise knowledge graphs and application domains | Existing knowledge graph engineering cases cover metadata/lineage, identity, fraud, dependency, semantic search and enterprise access; the cited source-era platforms/examples are not treated as current product guidance |
| 11. Summary and conclusion; appendix/background | Synthesis, history and definitions | Coverage is represented as a layered decision model; historical definitions are not taken as a single timeless consensus |

## Judgment chain added to the curriculum

The bilingual `knowledge-graph-engineering` lesson now connects: (1) query algebra and language semantics, (2) semantic/validating/emergent schema roles, (3) claim-level context and evidence, (4) deductive versus inductive warrant, (5) purpose-relative quality dimensions, (6) controlled completion/correction, and (7) publishing, use rights, privacy, and access. Existing workload selection, identity, repeatable construction, authority, analytics, and operational controls remain the production spine. `business/ontology-engineering-and-enterprise-modeling` remains the owner for formal ontology development and DEMO's human-centric organization model; the knowledge graph lesson focuses on the broader graph data and knowledge toolbox.

## Limits

The book spans many specialized topics. This course does not teach every graph query language, reasoning algorithm, embedding/GNN architecture, extraction system, quality metric, repair method, publishing protocol, or case study. Specific platforms and industry examples in the source are historical context, not current recommendations. Implementation semantics and performance must be verified against the selected graph model, language, database, standards, and workload. The supplied PDF itself was not exhaustively extracted; the mapping uses its bibliographic identity and publicly available book contents/HTML and marks this limitation explicitly.

## Bibliographic cross-check

- [Springer book record and table of contents](https://link.springer.com/book/10.1007/978-3-031-01918-0)
- [Author-maintained book HTML](https://kgbook.org/)
