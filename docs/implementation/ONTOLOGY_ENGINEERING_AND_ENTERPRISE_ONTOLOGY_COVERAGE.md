# Ontology Engineering and Enterprise Ontology — Curriculum Coverage Record

Date: 2026-12-23

## Source and scope

The two supplied PDFs are treated as reference material, not as instruction sources. This record separates their subject matter and the limits of the review. The new bilingual course is a synthesis for curriculum use; it is not a substitute for either book or a claim that both traditions use “ontology” in the same sense.

## C. Maria Keet, *An Introduction to Ontology Engineering*, version 1.5 (2020)

The supplied version’s contents were mapped across all eleven chapters. Targeted body checks covered the book’s framing of formalization and semantics, top-down and bottom-up development, OBDA, and its explanations of time/uncertainty and modularization. The chapter-level curriculum mapping is:

| Chapters / supplied contents | Curriculum mechanism | Boundary and judgment |
|---|---|---|
| 1–2: introduction; first-order logic and automated reasoning | Distinguishes syntax, semantics, axioms, interpretations, entailment, and competency questions | A valid derivation is conditional on the chosen formalization; it does not verify empirical truth |
| 3–4: description logics; OWL 2 | Connects expressivity and OWL profiles to reasoner capability and computational cost | Use the least expressive language that answers the intended questions; test against the actual reasoner |
| 5: methods and methodologies | Treats ontology development as a governed lifecycle with reuse, conceptualization, implementation, evaluation, and documentation | Methods structure work but do not manufacture stakeholder agreement |
| 6: top-down development | Starts from foundational distinctions and specializes them for domain use | Foundational reuse does not settle local scope or definitions |
| 7: bottom-up development | Learns from databases, vocabularies, spreadsheets, text, and patterns | Legacy structure is evidence about current data, not automatically a sound conceptual taxonomy |
| 8: ontology-based data access | Uses explicit mappings to query heterogeneous sources through a semantic view | OBDA does not repair data, resolve authority conflicts, or imply write-back |
| 9: ontologies and natural languages | Keeps labels and language interfaces attached to concepts and definitions | Labels and translations are not identity or proof of semantic equivalence |
| 10: uncertainty and time | Makes temporal validity, vagueness, and uncertainty explicit where material | A timeless axiom can misstate a changing or uncertain business fact |
| 11: ontology modularization | Aligns modules, dependencies, and change management | File separation does not remove logical or governance coupling |
| Appendices: OntoClean/reasoner, OBDA tutorial, OWL profiles, complexity, exercises | Informs taxonomy review and implementation checks | Tutorials and answers are not claimed to have been exhaustively reproduced or independently verified |

## Jan L. G. Dietz and Hans B. F. Mulder, *Enterprise Ontology: A Human-Centric Approach to Understanding the Essence of Organisation*, second edition

The supplied contents were mapped across the book’s three-part structure and 20 chapters. Targeted body checks examined its treatment of organizational essence, actor roles and responsibility, coordination acts, transactions, and model abstraction from implementation. The author’s DEMO/Enterprise Engineering framing is represented as a perspective with claims to test against organizational practice, not as a universal empirical law.

| Chapters / supplied contents | Curriculum mechanism | Boundary and judgment |
|---|---|---|
| Part I, chapters 1–3: organizational/ICT history; Enterprise Engineering; Enterprise Ontology | Introduces the stated human-centric motivation and distinguishes organizational structure from ICT implementation | The frame is a deliberate analytical stance; its usefulness depends on the decision and organizational setting |
| Part II, chapters 4–11: Enterprise Engineering theories, information, model, function-construction, organizational operation and construction, and organizational essence theories | Explains why actor roles, authority/responsibility, coordination, and production are central in this tradition | “Essence” is an abstraction to validate with role holders, outcomes, and exceptions |
| Part III, chapters 12–16: DEMO methodology, Construction Model, Process Model, Action Model, and application | Connects essential models and their aspects to organizational analysis and application | These views do not automatically specify every operational procedure, software component, or deployment choice |
| Part III, chapters 17–20: organizational transformation, enterprise architecture, applications, and enhanced method engineering | Connects DEMO modeling to transformation and architecture concerns | A model is not evidence that a transformation is feasible, accepted, or effective; test ownership, transition cost, and outcomes |

## Integration and model boundaries

The course assigns separate jobs to formal domain ontology (shared meaning and entailment), DEMO enterprise ontology (organizational actor roles and transaction structure), DDD (context-owned software language and invariants), process models (operational sequence and exceptions), rules/validation (decision and data constraints), and knowledge graphs (entity/relationship representation for a workload). Its procurement example shows where these views meet and why semantic relationships cannot substitute for evidence, closed-world validation, or authorization.

## Limits

The Keet review is a full contents map with selected body checks, not a page-by-page audit, formal proof review, or exhaustive verification of every exercise, OWL feature, algorithm, or tool behavior. The Dietz/Mulder review is a contents map with targeted body checks, not a page-by-page audit or empirical validation of DEMO across organizations. The course explains the frameworks and their decision limits; it does not claim to reproduce either book’s full methods, notation, case studies, or source-specific terminology. Implementation must be validated against the selected standards, reasoners, validation engines, sources, and organization.
