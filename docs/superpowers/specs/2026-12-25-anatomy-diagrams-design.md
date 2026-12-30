# Anatomy-Style SVG Diagrams for FDE Academy Lessons

## Intent & Why

Add rich isometric SVG diagrams to FDE Academy lesson files so learners can visually grasp complex concepts through physical-object metaphors. Currently 96 of ~280 English lessons have one SVG each; ~180 have none. The user wants all lessons covered with more detailed diagrams.

## Goals

- Every core curriculum lesson (non-roadmap: ~110 files) gets 2-3 diagrams
- Each diagram uses isometric object metaphors (machines, instruments, tools) matching the anatomy repo style
- SVGs are inline in MDX, matching the existing pattern (dark `#0d1117` background, four-tone shading)
- Diagrams are static SVGs (no interactivity needed for embedded lesson context)

## Non-Goals

- Not adding interactivity/animation (the anatomy kit's live features)
- Not covering all 170+ ai-roadmap lessons in this pass (future work)
- Not using WebGL shaders

## Anti-Goals

- Generic box-and-arrow diagrams — every diagram must be a recognizable physical object
- Duplicating existing diagrams

## Constraints

- SVGs must be valid JSX (self-closing tags, camelCase attributes) for MDX rendering
- Must use CSS variables from the existing design system (--color-*, --surface-*)
- Keep each SVG under ~200 lines for maintainability
- Chinese (zh) lesson counterparts get the same diagrams (copy SVG, translate labels)

## Approach (Chosen)

**Use the anatomy kit's `iso-kit.mjs` via a generator script** to produce SVG fragments, then embed them in MDX files.

Why not hand-write: Too slow at scale, inconsistent isometric projection.
Why not full anatomy build: Overkill — lessons need static embedded SVGs, not standalone interactive HTML pages.

The generator imports `iso-kit.mjs` for camera projection, solid rendering, and path generation, outputs JSX-compatible SVG strings per topic.

## Batch Strategy

**Phase 1 (this session):** 15 high-impact core lessons across all sections — intro, fde-thinking, workflow, architecture, business, data-systems, delivery, ai-engineering. 2-3 new diagrams each.

**Phase 2+:** Remaining core lessons, then ai-roadmap lessons.

## What's Left to the Builder

- Specific object metaphor per topic (conveyor belt for pipelines, control panel for monitoring, etc.)
- Exact SVG dimensions and camera angles per diagram
- Label text positioning within each diagram
