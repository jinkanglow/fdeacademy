# Enterprise Architecture Patterns: Coverage and Limits

## Source and inspection scope

Thierry Perroud and Reto Inversini, *Enterprise Architecture Patterns: Practical Solutions for Recurring IT-Architecture Problems* (Springer, 2013), DOI: 10.1007/978-3-642-37561-3. The supplied PDF's table of contents was mapped across both parts and chapters 1–9. Selected explanatory sections in chapters 2, 5, and 6 were inspected for the definition and structure of patterns, stakeholder concerns, pattern maps and reuse, architecture governance, and view notation. This is a chapter-outline map plus selected-section review, not a page-by-page review or a claim that every catalog pattern's body was audited.

## Chapter-to-curriculum map

| Source scope | Mechanisms and judgment questions | Curriculum destination |
|---|---|---|
| Part I, Ch. 1: Introduction | Why recurring architecture problems need reusable descriptions; distinguish a pattern from an implementation prescription. | `architecture/enterprise-architecture-pattern-governance` |
| Ch. 2: Theory | Frameworks and reuse; stakeholder concerns; architecture building blocks; pattern construction and structure; notation, viewpoints, and pattern types. Judge whether context, forces, solution, consequences, and ownership are explicit enough to test fit. | `architecture/enterprise-architecture-pattern-governance`; `architecture/architecture-evaluation` |
| Ch. 3: The Catalog and the Map | A catalog supports retrieval while a map shows relationships and navigation. Judge whether classification helps find relevant patterns without implying that all patterns compose safely. | `architecture/enterprise-architecture-pattern-governance`; `architecture/solution-design` |
| Ch. 4: More About EAP | Patterns inside patterns, lifecycle and maturity, catalog size, and evolution. Judge when decomposition clarifies ownership and when nesting hides dependencies or stale assumptions. | `architecture/enterprise-architecture-pattern-governance`; `architecture/technical-debt` |
| Ch. 5: Using Patterns | Identify patterns, establish views, derive a solution architecture, govern the landscape, and extend a catalog. Judge fit, exceptions, transition states, evidence, and feedback from implementation. | `architecture/enterprise-architecture-pattern-governance`; `architecture/architecture-pattern-selection` |
| Ch. 6: Symbols and Their Meanings | Holistic, business, data/application, and technology views. Translate one decision across stakeholder concerns and preserve traceable boundaries between views. | `architecture/enterprise-architecture-pattern-governance`; `architecture/solution-design` |
| Part II, Ch. 7: Business Patterns | WorkTogether (B1), VendingMachine (B2), KnowYourCustomer (B3). Catalog-level mapping only; use as prompts to test collaboration, self-service, and customer knowledge contexts, not universal prescriptions. | `architecture/enterprise-architecture-pattern-governance`; `business/decision-intelligence-and-regtech` |
| Ch. 8: Support Patterns | Financials (S1), InformationChest (S2), ResourcesAreScarce (S3), FromSupplierToCustomer (S4), ForYourEyesOnly (S5). Catalog-level mapping only; evaluate shared capability, information access, scarcity, value flow, and protection forces in local context. | `architecture/enterprise-architecture-pattern-governance`; `architecture/solution-design`; `delivery/risk-management` |
| Ch. 9: Infrastructure Patterns | StoreMyIdentities (I1), LetMeAccess (I2), UnderControl (I3), YouHaveMail (I4), TalkToMe (I5). Catalog-level mapping only; examine identity, authorization, control, messaging, and communication as cross-system concerns with explicit failure and ownership boundaries. | `architecture/enterprise-architecture-pattern-governance`; `data-systems/system-integration-patterns`; `data-systems/enterprise-messaging-patterns` |

## Judgment mechanisms added

The new bilingual lesson makes pattern use conditional and reviewable: state context and forces; identify consequences and unresolved risks; represent stakeholder concerns across business, data/application, and technology views; compose patterns only where their assumptions and ownership boundaries align; distinguish reusable patterns from standards, guardrails, reference architectures, and decision records; and maintain as-is, transition, and target states with evidence-based exceptions and review triggers.

## Limits

The source is from 2013. Its pattern catalog and terminology are historically situated examples, not current vendor guidance, standards, or proof that the named solutions fit a present organization. This record does not claim a complete body review of all 13 catalog patterns, page-level coverage, or exhaustive coverage of all frameworks and notations mentioned by the book. Modern platform, security, privacy, regulatory, and product choices require current context-specific evidence.
