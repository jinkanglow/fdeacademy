# FDE Academy — Content Design

## 1. Content Model

All content lives in Astro Content Collections under `content/`. The collection schema is defined in `content/config.ts` with Zod validation.

### Article Schema

```typescript
import { defineCollection, z, reference } from 'astro:content';

const tracks = defineCollection({
  type: 'content', // MDX files
  schema: z.object({
    title: z.string().max(80),
    description: z.string().max(200),
    track: z.enum([
      'business',
      'data-architecture',
      'software-deployment',
      'ai-engineering',
      'enterprise-delivery',
    ]),
    order: z.number().int().positive(),
    readingTime: z.number().int().positive(), // minutes, calculated or manual
    prerequisites: z.array(reference('tracks')).default([]),
    relatedArticles: z.array(reference('tracks')).min(1),
    keywords: z.array(z.string()).min(1),
    lastUpdated: z.date(),
    draft: z.boolean().default(false),
  }),
});

const trackMeta = defineCollection({
  type: 'data', // one JSON file per track: business.json, data-architecture.json, etc.
  schema: z.object({
    title: z.string(),
    description: z.string().max(300),
    whatYouLearn: z.array(z.string()).min(1),
    icon: z.string(), // emoji or icon identifier
    color: z.string(), // CSS custom property name, e.g. '--track-business'
    order: z.number().int().positive(), // display order on homepage
  }),
});

const glossary = defineCollection({
  type: 'data', // one JSON file per term: ontology.json, domain-model.json, etc.
  schema: z.object({
    term: z.string(),
    definition: z.string(),
    relatedArticles: z.array(reference('tracks')).default([]),
    aliases: z.array(z.string()).default([]),
  }),
});

export const collections = { tracks, trackMeta, glossary };
```

### File Layout

```
content/
├── tracks/
│   ├── business/
│   │   ├── domain-modeling.mdx
│   │   ├── stakeholder-communication.mdx
│   │   ├── requirements-to-models.mdx
│   │   └── business-ontology.mdx
│   ├── data-architecture/
│   │   ├── data-pipelines.mdx
│   │   ├── system-design.mdx
│   │   ├── integration-patterns.mdx
│   │   └── data-modeling.mdx
│   ├── software-deployment/
│   │   ├── production-readiness.mdx
│   │   ├── rapid-prototyping.mdx
│   │   ├── debugging-in-production.mdx
│   │   └── deployment-patterns.mdx
│   ├── ai-engineering/
│   │   ├── ai-for-enterprise.mdx
│   │   ├── model-integration.mdx
│   │   ├── prompt-engineering.mdx
│   │   └── evaluation-and-trust.mdx
│   └── enterprise-delivery/
│       ├── client-engagement.mdx
│       ├── scope-management.mdx
│       ├── shipping-outcomes.mdx
│       └── post-deployment.mdx
├── track-meta/
│   ├── business.json
│   ├── data-architecture.json
│   ├── software-deployment.json
│   ├── ai-engineering.json
│   └── enterprise-delivery.json
├── glossary/                # One JSON file per term
│   ├── ontology.json
│   ├── domain-model.json
│   └── ...
└── config.ts
```

## 2. Curriculum Structure

### Track: Business Understanding

| Order | Article | Teaches |
|---|---|---|
| 1 | Domain Modeling | How FDEs decompose a client's business into entities, relationships, and rules |
| 2 | Stakeholder Communication | Translating between business language and technical implementation |
| 3 | Requirements to Models | Turning ambiguous requirements into structured specifications |
| 4 | Business Ontology | Formal business modeling — objects, behaviors, rules, events, scenarios, metrics (draws from OBM concepts) |

### Track: Data & Architecture

| Order | Article | Teaches |
|---|---|---|
| 1 | Data Pipelines | How data flows from source systems through transformation to consumption |
| 2 | System Design | Designing systems under real-world enterprise constraints |
| 3 | Integration Patterns | Connecting to client systems — APIs, event streams, batch imports |
| 4 | Data Modeling | Structuring data for analysis, reporting, and operational use |

### Track: Software for Deployment

| Order | Article | Teaches |
|---|---|---|
| 1 | Production Readiness | What "production-ready" means when you're deploying to a client's environment |
| 2 | Rapid Prototyping | Building working demos under time pressure to validate assumptions |
| 3 | Debugging in Production | Diagnosing issues in live systems you don't fully control |
| 4 | Deployment Patterns | Strategies for shipping to enterprise environments with constraints |

### Track: AI Engineering in Practice

| Order | Article | Teaches |
|---|---|---|
| 1 | AI for Enterprise | Where AI creates real value in enterprise workflows vs. where it doesn't |
| 2 | Model Integration | Connecting AI models to production systems — APIs, pipelines, feedback loops |
| 3 | Prompt Engineering | Designing reliable prompts for enterprise use cases |
| 4 | Evaluation and Trust | Measuring AI system quality and building stakeholder confidence |

### Track: Enterprise Delivery

| Order | Article | Teaches |
|---|---|---|
| 1 | Client Engagement | Working directly with enterprise clients — expectations, trust, communication |
| 2 | Scope Management | Deciding what to build now, what to defer, what to refuse |
| 3 | Shipping Outcomes | Delivering measurable business results, not just features |
| 4 | Post-Deployment | Handoff, maintenance planning, and enabling client self-sufficiency |

### Curriculum Flexibility

This is the **initial** curriculum based on publicly available FDE knowledge. When FDE books are provided:

- New articles may be added to existing tracks
- Article content will be enriched with book-specific concepts and examples
- New tracks may be created if the books reveal a discipline not covered
- The content schema supports this — `track` is an enum that can be extended, and `order` allows insertion

## 3. MDX Component Library

Articles use standard Markdown plus these custom MDX components:

### Callout Boxes

```mdx
<Callout type="info">
  FDEs spend roughly 40% of their time understanding the business problem
  before writing any code.
</Callout>

<Callout type="warning">
  Don't confuse a data pipeline with an ETL job — the distinction matters
  in enterprise contexts.
</Callout>

<Callout type="example">
  A ride-hailing company needs to distinguish between a trip being
  *requested*, *accepted*, *started*, and *completed* — each state
  triggers different business rules.
</Callout>
```

Types: `info`, `warning`, `example`, `key-concept`.

### Diagrams

```mdx
<Diagram
  src="./diagrams/domain-model-example.svg"
  alt="Entity-relationship diagram showing Driver, Rider, Trip, and Payment entities"
  caption="A simplified domain model for a ride-hailing business"
/>
```

For Mermaid diagrams rendered at build time via `remark-mermaidjs` (remark plugin that calls `@mermaid-js/mermaid-cli` during build):

```mdx
<MermaidDiagram caption="FDE workflow from client meeting to deployment">
graph LR
  A[Client Meeting] --> B[Domain Analysis]
  B --> C[Prototype]
  C --> D[Feedback]
  D --> E[Production Deploy]
  E --> F[Handoff]
</MermaidDiagram>
```

### Comparison Tables

```mdx
<ComparisonTable
  title="FDE vs. Traditional Consultant"
  headers={["Dimension", "FDE", "Traditional Consultant"]}
  rows={[
    ["Deliverable", "Working software", "Slide deck"],
    ["Timeline", "Days to weeks", "Months"],
    ["Proximity to code", "Writes production code", "Writes requirements docs"],
  ]}
/>
```

### Key Takeaways

```mdx
<KeyTakeaways>
  - Domain modeling starts with the business, not the database
  - Every entity should map to something a stakeholder can name
  - Relationships between entities encode business rules
</KeyTakeaways>
```

### Glossary Links

```mdx
The <Term id="ontology">ontology</Term> captures how business concepts relate to each other.
```

Renders as a link to `/glossary#ontology` with a hover tooltip showing the definition.

## 4. Diagram Strategy

Every article must include at least one visual explanation. Types of diagrams used:

| Diagram Type | Tool | Use Case |
|---|---|---|
| Flowcharts / workflows | Mermaid (build-time SVG) | Process flows, decision trees |
| Entity relationships | Hand-crafted SVG | Domain models, data models |
| Architecture diagrams | Hand-crafted SVG | System context, component relationships |
| Comparison visuals | HTML/CSS (Astro component) | Side-by-side comparisons |
| Concept maps | Hand-crafted SVG | How ideas connect across tracks |

### Diagram Accessibility

- Every diagram has descriptive `alt` text
- Complex diagrams include a text description in a `<details>` element
- Diagrams use sufficient color contrast (WCAG AA)
- No information conveyed by color alone — use labels and patterns

### Diagram File Location

Diagrams live in `src/assets/diagrams/[track]/`, co-organized by track but outside the content collection. MDX files reference them via aliased imports (`@diagrams/business/domain-model.svg`). This keeps content collections clean (Astro doesn't process non-content files inside `content/`) and allows Astro's asset pipeline to optimize SVGs.

### Build-Time Mermaid Rendering

Mermaid diagrams are rendered to SVG during the Astro build using `remark-mermaidjs` (a remark plugin wrapping `@mermaid-js/mermaid-cli`). No Mermaid JS is shipped to the client. This ensures:

- Zero runtime cost for diagrams
- Consistent rendering (no flash of unstyled content)
- Diagrams work with JS disabled

## 5. Content Quality Standards

### Writing Style

- **Audience:** Beginners and intermediate software engineers. No assumed FDE-specific knowledge.
- **Tone:** Professional but approachable. Explain jargon when first used.
- **Length:** 1,500–3,000 words per article (8–15 minute read).
- **Structure:** Every article follows: introduction → core concept → example → implications → takeaways.

### Every Article Must Have

1. A clear one-sentence thesis in the first paragraph
2. At least one diagram or visual explanation
3. At least one concrete example (real-world scenario, not abstract)
4. A "Key Takeaways" section
5. Cross-links to at least one article in a different track
6. All specialized terms linked to the glossary

### Content Review Checklist

- [ ] Technically accurate — claims are correct and not oversimplified past usefulness
- [ ] Understandable — a software engineer with no FDE experience can follow it
- [ ] Connected — links to related concepts in other tracks
- [ ] Visual — at least one diagram that adds understanding (not decoration)
- [ ] Complete — covers the topic enough for the reader to apply the concept
- [ ] Honest — distinguishes general FDE skills from vendor-specific practices
