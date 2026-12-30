# Anatomy-Style SVG Diagrams — Phase 1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add 2 new isometric SVG diagrams to each of 15 high-impact English lesson files, then copy them to the corresponding Chinese (zh) lesson files, for a total of 30 new diagrams across 30 files.

**Architecture:** Each diagram is an inline JSX-compatible SVG embedded directly in the MDX file, matching the existing pattern (720×480 viewBox, `#0d1117` background, four-tone isometric shading, monospace labels, `<figcaption>`). No build tooling needed — the existing hand-crafted inline SVG approach is proven and works in Astro's MDX pipeline. Each SVG uses a unique ID prefix to avoid gradient/filter collisions.

**Tech Stack:** Astro MDX, inline SVG (JSX syntax)

**Spec:** `docs/superpowers/specs/2026-12-25-anatomy-diagrams-design.md`

## Global Constraints

- SVGs must use JSX syntax: self-closing tags, `strokeWidth` not `stroke-width` in JSX attributes — EXCEPT within `<svg>` elements in MDX, Astro passes them through as raw HTML, so use standard SVG attributes (`stroke-width`, `font-size`, `text-anchor`, etc.)
- Each SVG's `<defs>` IDs must be prefixed with a unique slug (e.g., `rag2-`, `ddd1-`) to avoid collisions with existing SVGs on the same page
- Background: `#0d1117`, border: `1px solid #2a2a3e`, border-radius `0.75rem`
- Four-tone shading palette per object: highlight `#8a9ab0`, mid `#5a6b80`/`#4a5a6e`, shadow `#2a3040`/`#1e2430`, dark `#0d1117`
- Accent colors: blue `#4a9eff`, green `#4aff8b`, amber `#ffe87a`, brass `#c8a84a`
- Labels: `font-family="monospace"`, sizes 7-10, fill `#5a6b80` or accent
- Each SVG placed after the section heading it illustrates, wrapped in `<figure style="margin:2rem 0;text-align:center">` with a `<figcaption>`
- Keep each SVG under 150 lines
- zh files get identical SVGs; only translate the `<figcaption>` text and any `<text>` labels inside the SVG

## Review Focus

1. **Gradient/filter ID collisions** — if two SVGs on the same page share an ID prefix, colors bleed. Verify uniqueness across all SVGs in each file.
2. **Unclosed JSX tags** — `<line>`, `<circle>`, `<rect>` must self-close in MDX. A missing `/` breaks the entire page build.
3. **SVG viewBox clipping** — objects placed outside the 0,0,720,480 viewBox are invisible. Verify all transforms keep content within bounds.
4. **zh file sync** — a zh file missing a diagram that the en file has breaks visual parity. Diff en/zh after each task.
5. **Existing SVG displacement** — inserting new figures must not accidentally nest inside or break the existing `<figure>` block.

---

### Task 1: Introduction — What Is a Forward Deployed Engineer

**Files:**
- Modify: `src/content/lessons/en/introduction/what-is-fde.mdx`
- Modify: `src/content/lessons/zh/introduction/what-is-fde.mdx`

**Diagram A — "The Capability Map" (after `## The capability map`, ~line 107)**
Object: A **workshop pegboard** — six labeled tool hooks (the six FDE domains) mounted on a perforated steel board. Each hook holds a different tool shape representing the domain. The pegboard sits on a workbench.

**Diagram B — "The Delivery Boundary" (after `## A useful boundary`, ~line 128)**
Object: A **stone bridge** spanning a gorge — one side labeled PRODUCT, the other CLIENT. The FDE stands as a small figure on the bridge arch. Crates (deliverables) cross the bridge on a rail.

- [ ] **Step 1:** Read the en file to find exact insertion points (line numbers after the section headings)
- [ ] **Step 2:** Write Diagram A SVG inline after `## The capability map` heading
- [ ] **Step 3:** Write Diagram B SVG inline after `## A useful boundary` heading
- [ ] **Step 4:** Verify the Astro dev server renders both diagrams: `npm run dev`
- [ ] **Step 5:** Copy both SVGs to the zh file at the matching section positions, translate `<figcaption>` and `<text>` labels to Chinese
- [ ] **Step 6:** Commit: `git add src/content/lessons/en/introduction/what-is-fde.mdx src/content/lessons/zh/introduction/what-is-fde.mdx`

---

### Task 2: Introduction — FDE Knowledge Domains

**Files:**
- Modify: `src/content/lessons/en/introduction/fde-knowledge-domains.mdx`
- Modify: `src/content/lessons/zh/introduction/fde-knowledge-domains.mdx`

**Diagram A — "The Six Domains" (after `## The six domains and nineteen topics`, ~line 122)**
Object: A **hexagonal instrument cluster** — six gauges arranged in a hex pattern, each dial representing a domain (Architecture, Data Systems, AI Engineering, Delivery, Business, FDE Thinking). Needles point to varying levels.

**Diagram B — "How to Use the Map" (after `## How to use the map`, ~line 135)**
Object: A **compass on a topographic map** — the compass rose shows cardinal directions labeled with learning paths, sitting on a contour map with trail markers.

- [ ] **Step 1–6:** Same pattern as Task 1

---

### Task 3: Workflow — Discovery Process

**Files:**
- Modify: `src/content/lessons/en/workflow/discovery-process.mdx`
- Modify: `src/content/lessons/zh/workflow/discovery-process.mdx`

**Diagram A — "The Discovery Framework" (after `## The discovery framework`, ~line 124)**
Object: A **prospector's sluice box** — water (questions) flows in from one end, passes through a series of riffles (stages: stakeholder mapping, problem framing, evidence gathering, priority scoring), and gold nuggets (validated insights) collect at each stage.

**Diagram B — "Discovery Outputs" (after `## Discovery outputs`, ~line 190)**
Object: A **cartographer's drafting table** — a brass protractor, a T-square, and several layered maps (requirements doc, stakeholder map, priority matrix) on the desk. An ink well and quill to the side.

- [ ] **Step 1–6:** Same pattern as Task 1

---

### Task 4: Architecture — Architecture Styles

**Files:**
- Modify: `src/content/lessons/en/architecture/architecture-styles.mdx`
- Modify: `src/content/lessons/zh/architecture/architecture-styles.mdx`

**Diagram A — "Style Comparison" (after `## Read each style as a set of constraints`, ~line 222)**
Object: A **set of architectural building blocks** — different structural forms (monolith as a single stone block, microservices as many small bricks on a frame, event-driven as dominoes in a chain, layered as stacked plates) arranged on a display shelf.

**Diagram B — "Decision Sequence" (after `## A practical decision sequence`, ~line 276)**
Object: A **combination lock safe** — each dial represents a decision (coupling, scalability, team autonomy), and when all dials align the door opens revealing "Architecture Decision Record" on a scroll inside.

- [ ] **Step 1–6:** Same pattern as Task 1

---

### Task 5: Architecture — Domain-Driven Design

**Files:**
- Modify: `src/content/lessons/en/architecture/domain-driven-design.mdx`
- Modify: `src/content/lessons/zh/architecture/domain-driven-design.mdx`

**Diagram A — "Bounded Contexts" (after `## Map context relationships explicitly`, ~line 143)**
Object: A **set of walled gardens** — three garden plots separated by stone walls, each with different plants (entities). A gate between two gardens shows a context map/translation layer. A shared greenhouse straddles two gardens.

**Diagram B — "Implementation Patterns" (after `## Match business logic complexity to implementation`, ~line 157)**
Object: A **toolmaker's lathe** — the chuck holds raw material (domain logic), and different cutting tools (Entity, Value Object, Aggregate, Repository, Service) are mounted on the tool post. Finished parts collect in a tray.

- [ ] **Step 1–6:** Same pattern as Task 1

---

### Task 6: Data Systems — Event-Driven Architecture

**Files:**
- Modify: `src/content/lessons/en/data-systems/event-driven-architecture.mdx`
- Modify: `src/content/lessons/zh/data-systems/event-driven-architecture.mdx`

**Diagram A — "Events, Commands, Queries" (after `## Events, commands, and queries`, ~line 175)**
Object: A **pneumatic tube system** in an old department store — three different colored capsules (event=blue, command=amber, query=green) traveling through transparent tubes between stations. A routing junction box in the center.

**Diagram B — "The Saga Pattern" (after `## The saga pattern`, ~line 228)**
Object: A **relay race baton exchange** — four runners (services) in lanes, each passing a baton. A dropped baton triggers a "compensating" runner going backward. Lane markers show transaction boundaries.

- [ ] **Step 1–6:** Same pattern as Task 1

---

### Task 7: Data Systems — Data Engineering Fundamentals

**Files:**
- Modify: `src/content/lessons/en/data-systems/data-engineering-fundamentals.mdx`
- Modify: `src/content/lessons/zh/data-systems/data-engineering-fundamentals.mdx`

**Diagram A — "The Data Lifecycle" (after `## The lifecycle is a reasoning model`, ~line 154)**
Object: A **water treatment plant** — intake pipes (sources), settling tanks (ingestion), filter beds (transformation), storage reservoirs (storage), distribution pipes (serving), with a water quality lab (governance) alongside.

**Diagram B — "Batch vs Stream" (after `## Batch, stream, ETL, and ELT describe different choices`, ~line 197)**
Object: A **freight rail yard vs conveyor belt** side by side — left: a train car being loaded with crates (batch), right: a moving conveyor belt with individual items (stream). Both feed into the same warehouse.

- [ ] **Step 1–6:** Same pattern as Task 1

---

### Task 8: Business — Systems Thinking

**Files:**
- Modify: `src/content/lessons/en/business/systems-thinking.mdx`
- Modify: `src/content/lessons/zh/business/systems-thinking.mdx`

**Diagram A — "Stocks, Flows, Feedback" (after `## Distinguish stocks, flows, and feedback`, ~line 165)**
Object: A **water tank system** — a tank (stock) with an inflow pipe and valve (inflow), an outflow pipe and valve (outflow), a float gauge (measurement), and a feedback pipe from the outflow back to the inflow valve. Level markings on the tank.

**Diagram B — "System Traps" (after `## Recognize recurring system traps`, ~line 189)**
Object: A **set of mouse traps on a board** — each trap represents an archetype (tragedy of commons, shifting the burden, fixes that fail), with tiny label plates. Some traps are sprung, some set, illustrating active vs latent traps.

- [ ] **Step 1–6:** Same pattern as Task 1

---

### Task 9: Business — Business Process Modeling

**Files:**
- Modify: `src/content/lessons/en/business/business-process-modeling.mdx`
- Modify: `src/content/lessons/zh/business/business-process-modeling.mdx`

**Diagram A — "Process Mechanism" (after `## Represent the mechanism`, ~line 166)**
Object: A **clockwork mechanism** — gears (activities), pawls (decision gates), springs (triggers), escapement (timing), all visible through a transparent case side. A label plate reads "PROCESS ENGINE".

**Diagram B — "Finding the Bottleneck" (after `## Find the bottleneck without guessing`, ~line 210)**
Object: An **hourglass with adjustable necks** — sand flows through three connected hourglass chambers, the middle one has the narrowest neck (bottleneck). A micrometer caliper measures the neck width.

- [ ] **Step 1–6:** Same pattern as Task 1

---

### Task 10: Delivery — DevOps Three Ways and Flow

**Files:**
- Modify: `src/content/lessons/en/delivery/devops-three-ways-and-flow.mdx`
- Modify: `src/content/lessons/zh/delivery/devops-three-ways-and-flow.mdx`

**Diagram A — "The Three Ways" (after `## DevOps is a production system for change`, ~line 112)**
Object: A **triple-pulley block and tackle** — three pulleys labeled FLOW, FEEDBACK, LEARNING. A rope threads through all three, lifting a crate labeled "CHANGE" from a dock to a ship deck.

**Diagram B — "Waiting and Rework" (after `## Quantify waiting and rework`, ~line 118)**
Object: A **factory assembly line with bottleneck** — parts move along a conveyor, pile up at a narrow station (waiting), some fall off into a rework bin below, then get fed back to an earlier station via a return belt.

- [ ] **Step 1–6:** Same pattern as Task 1

---

### Task 11: Delivery — Change Management

**Files:**
- Modify: `src/content/lessons/en/delivery/change-management.mdx`
- Modify: `src/content/lessons/zh/delivery/change-management.mdx`

**Diagram A — "Organizational Readiness" (after `## Organizational readiness assessment`, ~line 130)**
Object: A **barometer/weather station** — a brass barometer with dial zones (Resistant, Cautious, Ready, Eager), a thermometer (org temperature), and a wind vane (direction of sentiment). Mounted on an oak backboard.

**Diagram B — "Gradual Rollout" (after `## Gradual rollout`, ~line 208)**
Object: A **set of nested Russian nesting dolls (matryoshka)** arranged in a line from smallest to largest — each doll represents a rollout wave (Pilot, Early Adopters, Majority, Laggards) with decreasing detail and increasing size.

- [ ] **Step 1–6:** Same pattern as Task 1

---

### Task 12: Delivery — SRE SLO Engineering

**Files:**
- Modify: `src/content/lessons/en/delivery/sre-slo-engineering.mdx`
- Modify: `src/content/lessons/zh/delivery/sre-slo-engineering.mdx`

**Diagram A — "User Outcome to Measurement" (after `## From user outcome to measurement contract`, ~line 125)**
Object: A **precision scale/balance** — one pan holds a weight labeled "USER EXPECTATION" (99.9%), the other pan holds stacked test weights (SLIs). A beam scale with a vernier and spirit level. The fulcrum is labeled "SLO".

**Diagram B — "Error Budget" (after `## Worked SLO`, ~line 131)**
Object: A **hopper/grain silo with a metered valve** — the silo holds the error budget (0.1%), a valve at the bottom dispenses errors. A gauge on the side shows remaining budget. When empty, a lock engages on a gate labeled "DEPLOY".

- [ ] **Step 1–6:** Same pattern as Task 1

---

### Task 13: AI Engineering — AI Application Design

**Files:**
- Modify: `src/content/lessons/en/ai-engineering/ai-application-design.mdx`
- Modify: `src/content/lessons/zh/ai-engineering/ai-application-design.mdx`

**Diagram A — "Human-AI Workflow" (after `## Designing human-AI workflows`, ~line 134)**
Object: A **tandem bicycle** — the front rider (human) steers and the rear rider (AI) pedals. A chain connects them. A dashboard on the handlebars shows confidence scores. Panniers hold "inputs" and "outputs".

**Diagram B — "AI Suitability Filter" (after `## When AI is the right tool`, ~line 118)**
Object: A **gem sorting tray** — raw stones (problems) roll down a tilted tray through a series of mesh screens of decreasing size. Stones that pass through each screen land in labeled bins: "Rule-based", "Statistical", "ML", "LLM". A jeweler's loupe sits beside the tray.

- [ ] **Step 1–6:** Same pattern as Task 1

---

### Task 14: AI Engineering — Model Deployment

**Files:**
- Modify: `src/content/lessons/en/ai-engineering/model-deployment.mdx`
- Modify: `src/content/lessons/zh/ai-engineering/model-deployment.mdx`

**Diagram A — "Batch vs Real-time" (after `## Batch vs real-time inference`, ~line 117)**
Object: A **print shop** — left side: a printing press running a large batch job (stack of papers). Right side: a telegraph machine tapping out individual messages. Both feed into a mail sorting cabinet.

**Diagram B — "Release Strategies" (after `## Release strategies for models`, ~line 160)**
Object: A **railway switch yard** — tracks diverge from one main line into several sidings (canary, blue-green, shadow). A switch lever controls which track gets traffic. Signal lights show status.

- [ ] **Step 1–6:** Same pattern as Task 1

---

### Task 15: FDE Thinking — Knowledge Transfer

**Files:**
- Modify: `src/content/lessons/en/fde-thinking/knowledge-transfer.mdx`
- Modify: `src/content/lessons/zh/fde-thinking/knowledge-transfer.mdx`

**Diagram A — "Structured Handoff" (after `## Structured handoff processes`, ~line 111)**
Object: A **relay race baton handoff station** — a detailed exchange zone with lane markings, two runners mid-exchange, the baton (knowledge artifact) glowing. Timing equipment on a tripod beside the track.

**Diagram B — "Community of Practice" (after `## Building communities of practice`, ~line 132)**
Object: A **round table with chairs** — a circular oak table with 8 chairs, each with a nameplate. A chalkboard on an easel behind. Books stacked on the table, a bell in the center. The table sits on a raised platform.

- [ ] **Step 1–6:** Same pattern as Task 1
