# *Team Topologies* curriculum coverage

Source: Matthew Skelton and Manuel Pais, *Team Topologies: Organizing Business and Technology Teams for Fast Flow* (IT Revolution, 2019). The provided EPUB metadata and embedded navigation were inspected; the contents include eight chapters, a conclusion, and back matter.

| Chapter | Main subject | Curriculum owner | Judgment outcome |
|---:|---|---|---|
| 1. The Problem with Org Charts | Teams as delivery units; limits of static reporting structures | `team-topologies`, `team-collaboration` | Follow real work, dependencies, and outcomes rather than treating reporting lines as the operating architecture. |
| 2. Conway’s Law and Why It Matters | Communication structures and software architecture | `team-topologies`, `architecture-styles` | Treat team/software alignment as an influence and feedback relationship, not a one-to-one law requiring a team per service. |
| 3. Team-First Thinking | Intrinsic, extraneous, and germane cognitive load; relative domain complexity; team-centered design | `team-topologies` | Distinguish inherent domain complexity from avoidable environment friction; protect capacity for domain reasoning and avoid simplistic code-size proxies. |
| 4. Static Team Topologies | Anti-patterns, flow, constraints, and choosing point-in-time patterns | `team-topologies` | Diagnose functional silos, hard dependencies, and missing support in context; account for maturity, scale, and wait time. |
| 5. The Four Fundamental Team Topologies | Stream-aligned, platform, enabling, complicated-subsystem teams | `team-topologies` | Select by durable responsibility and user of the team's capability; state autonomy, support, and cognitive-load consequences. |
| 6. Choose Team-First Boundaries | Boundary choices between teams and software systems | `team-topologies`, `architecture-styles`, `domain-driven-design` | Align ownership with related change, data/decision rights, and operational responsibility without assuming domain, team, and deployment boundaries must be identical. |
| 7. Team Interaction Modes | Collaboration, X-as-a-Service, facilitating | `team-topologies`, `team-collaboration` | Choose interaction by uncertainty and capability; make collaboration time-bounded where routine service use or recipient independence is the goal. |
| 8. Evolve Team Structures with Organizational Sensing | Feedback signals and topology evolution | `team-topologies`, `continuous-optimization` | Use wait time, handoffs, cognitive overload, platform friction, and repeat enabling demand as hypotheses; test predicted flow and reliability effects. |

## Decision sequence

**Trace user-to-outcome flow → locate delay, rework, and hard dependencies → identify cognitive and operational load → name the durable responsibility → choose a topology and current interaction mode → state autonomy and support contracts → predict flow and reliability effects → observe and adapt.**

The four team topologies and three interaction modes are design vocabulary, not a target org chart. A queue is evidence to investigate, not automatic proof that teams must be split. Prefer a team boundary change only when a durable responsibility exists, the receiving owners can carry it, and clearer contracts or self-service will not solve the constraint at lower cost. Collaboration can be useful during discovery; recurring dependence around routine work should trigger a boundary or capability review.

## Verification

- New English and Chinese `team-topologies` lessons provide parallel sections, topology/interaction decision tables, boundary tests, sensing signals, and a worked data-access case.
- `team-collaboration` lessons link interaction modes to durable team responsibility.
- `npm run validate:content`: passed, 100 locale lessons.
- Related lesson and glossary-link validators: passed.
- English/Chinese heading structure: 7/7 each for the new lesson.
- `npm run check`: passed, 78 files, 0 errors, 0 warnings, 0 hints.
- `npm run build`: passed, 211 Astro pages generated; Pagefind indexed 186 English/Chinese pages. Both localized lesson routes were generated.
- This is a focused chapter-mechanism mapping. It does not claim exhaustive integration of every example, case study, or cited source in the book.
