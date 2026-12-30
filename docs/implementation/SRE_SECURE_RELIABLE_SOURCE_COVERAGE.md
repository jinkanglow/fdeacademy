# SRE and secure-and-reliable systems integration

## Editions inspected

- Betsy Beyer, Niall Richard Murphy, David K. Rensin, Kent Kawahara and Stephen Thorne (eds.), *The Site Reliability Workbook*, O'Reilly Media, 2018, ISBN 9781492029502. Supplied EPUB; metadata and chapter/subsection navigation inspected.
- Heather Adkins, Betsy Beyer, Paul Blankinship, Piotr Lewandowski, Ana Oprea and Adam Stubblefield, *Building Secure and Reliable Systems*, O'Reilly Media, 2020. Supplied MOBI successfully converted locally and its metadata, chapter/navigation structure and main subsection topics inspected.

## Site Reliability Workbook

| Chapter | Course slug | Applied judgment |
|---|---|---|
| 1 — SRE and DevOps | sre-slo-engineering; sre-engagement-and-organizational-adoption | Share accountability, use objectives and reduce toil |
| 2 — Implementing SLOs | sre-slo-engineering | Define eligible/good events, negotiate objectives and policy |
| 3 — SLO engineering case studies | sre-slo-engineering | Translate pilot measurement into customer-facing service objectives |
| 4 — Monitoring | sre-monitoring-and-observation-design | Select purposeful telemetry and test alerts |
| 5 — Alerting on SLOs | sre-multiwindow-burn-alerting | Derive burn rates, multiwindow paging and low-traffic behavior |
| 6 — Eliminating toil | sre-toil-and-simplicity | Estimate automation economics and constrain automated actions |
| 7 — Simplicity | sre-toil-and-simplicity | Reduce accidental complexity and operational cognitive load |
| 8 — On-call | sre-oncall-incident-command | Manage sustainable coverage and actionable signals |
| 9 — Incident response | sre-oncall-incident-command | Coordinate incident roles, mitigations and verified restoration |
| 10 — Postmortems | sre-postmortem-analysis | Verify action effectiveness and learn across incidents |
| 11 — Managing load | sre-load-control-and-overload-recovery | Admission, retry control and capacity protection |
| 12 — NALSD | sre-nalsd-and-capacity-design | Quantify demand, resources, fault domains and headroom |
| 13 — Data processing pipelines | sre-data-pipeline-reliability | Measure freshness, coverage, correctness, replay and recovery |
| 14 — Configuration design | sre-configuration-engineering | Structure safe configuration intent and defaults |
| 15 — Configuration specifics | sre-configuration-engineering | Validate cross-field constraints and propagate safely |
| 16 — Canary releases | sre-canary-analysis | Compare candidate/control and bound exposure |
| 17 — Overload recovery | sre-load-control-and-overload-recovery | Stop retry amplification and restore capacity |
| 18 — Engagement model | sre-engagement-and-organizational-adoption | Negotiate readiness, shared ownership and exit |
| 19 — External SRE collaboration | sre-engagement-and-organizational-adoption | Joint customer SLOs, dependency reviews and rehearsals |
| 20 — Team lifecycles | sre-engagement-and-organizational-adoption | Form, scale and distribute sustainable teams |
| 21 — Organizational change | sre-engagement-and-organizational-adoption | Integrate change frameworks and adoption evidence |
| Appendices A–B | sre-slo-engineering | Written SLO and budget policy |
| Appendix C | sre-postmortem-analysis | Analyze postmortems across incidents |

## Building Secure and Reliable Systems

| Chapter | Course slug | Applied judgment |
|---|---|---|
| 1 — Security and reliability | secure-reliable-design-and-threat-models | Joint CIA guarantees and safe degradation |
| 2 — Adversaries | secure-reliable-design-and-threat-models | Threat models and plausible attack paths |
| 3 — Safe proxies | secure-least-privilege-and-safe-proxies | Constrain production actions and enforcement points |
| 4 — Design tradeoffs | secure-reliable-design-and-threat-models | Evaluate emergent properties and sustained velocity |
| 5 — Least privilege | secure-least-privilege-and-safe-proxies | Fine-grained authorization, scoped APIs, breakglass |
| 6 — Understandability | secure-understandable-evolvable-systems | Reduce cognitive and diagnostic complexity |
| 7 — Changing landscape | secure-understandable-evolvable-systems | Patch, rotate and migrate safely |
| 8 — Resilience | secure-resilience-and-blast-radius | Independent failure domains, containment and degradation |
| 9 — Recovery | secure-recovery-and-disaster-planning | Recover from trusted state with independent control |
| 10 — DoS | secure-dos-and-abuse-resistance | Cost-aware layered admission and legitimate throughput |
| 11 — Publicly trusted CA case | secure-pki-and-high-assurance-service-design | Trust chains, key lifecycle and build/buy |
| 12 — Writing code | secure-code-and-testing-strategies | Safe defaults, framework and boundary design |
| 13 — Testing code | secure-code-and-testing-strategies | Layer complementary testing and fuzzing evidence |
| 14 — Deploying code | secure-deployment-and-artifact-trust | Provenance, promotion and scoped identities |
| 15 — Investigating systems | secure-investigation-and-auditability | Evidence provenance, safe debugging and audit |
| 16 — Disaster planning | secure-recovery-and-disaster-planning | RTO/RPO, prestaged resources and drills |
| 17 — Crisis management | secure-crisis-response-and-recovery | Escalation, command, containment and communication |
| 18 — Recovery and aftermath | secure-crisis-response-and-recovery | Trusted staged restoration and follow-up |
| 19 — Chrome security team case | secure-organization-and-culture | Embedded specialist partnership and layered defense |
| 20 — Roles and responsibilities | secure-organization-and-culture | Explicit service, platform and assurance decision rights |
| 21 — Culture | secure-organization-and-culture | Leadership incentives, candid reporting and preventative work |

The two frameworks converge in secure-reliable-fde-capstone, an original AI service scenario requiring SLO, threat model, capacity, deployment and recovery evidence. Twenty-five independent bilingual topics (50 localized lesson files) are linked through Project Delivery, Enterprise Security and Observability & Monitoring. Coverage is at chapter and major-topic level. Individual source case-study narratives, figures, tables, code and every paragraph have not been independently reviewed or mapped in full. Original applied scenarios teach transferable mechanisms rather than reproduce book text.
