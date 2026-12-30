# The DevOps Handbook source integration

Source: Gene Kim, Jez Humble, Patrick Debois, John Willis, and Nicole Forsgren, *The DevOps Handbook*, 2nd ed., IT Revolution Press, 2021 (supplied EPUB, ebook ISBN 9781950508433). The embedded metadata, copyright page, chapter navigation, section headings and selected passages were inspected.

## Chapter mapping

| Original chapter | New lesson slug | Engineering judgment |
|---|---|---|
| 1 — Agile, Continuous Delivery, Three Ways | devops-three-ways-and-flow | Define end-to-end change flow and processing boundaries |
| 2 — Flow | devops-three-ways-and-flow; devops-constraints-and-operational-patterns | Limit WIP, identify constraints and reduce batch/handoffs |
| 3 — Feedback | devops-three-ways-and-flow; devops-constraints-and-operational-patterns | Detect abnormal work, stop promotion and push quality upstream |
| 4 — Continual learning and experimentation | devops-incident-learning-and-resilience; devops-organizational-learning-and-debt | Just culture, local/global learning, resilience mechanisms |
| 5 — Select a value stream | devops-value-stream-transformation | Choose greenfield/brownfield scope and test fit |
| 6 — Understand and make work visible | devops-value-stream-transformation | Map queues, acceptance and improvement capacity |
| 7 — Organization and Conway's law | devops-organization-and-operating-model; devops-evolutionary-architecture | Choose team/product boundaries, platform and funding |
| 8 — Integrate operations into development | devops-organization-and-operating-model; devops-operational-readiness-and-oncall | Select embedded, liaison and shared service arrangements |
| 9 — Pipeline foundations | devops-reproducible-environments | Version artifacts and environments, enforce parity |
| 10 — Automated testing | devops-automated-testing-and-ci | Layer validation, improve speed and stop broken pipeline |
| 11 — Continuous integration | devops-automated-testing-and-ci | Small batch and frequent mainline integration |
| 12 — Low-risk releases | devops-low-risk-release-patterns | Rollout, exposure, rollback and database compatibility |
| 13 — Architecture for releases | devops-evolutionary-architecture | Modularity, coupling and incremental modernization |
| 14 — Telemetry | devops-telemetry-and-observability | Instrument application, infrastructure and business outcomes |
| 15 — Analysis of telemetry | devops-telemetry-analysis-and-reliability | Interpret distributions, SLOs, anomaly and burn rates |
| 16 — Deployment feedback | devops-operational-readiness-and-oncall | Verify release, shared on-call, readiness and handoff |
| 17 — Hypothesis-driven development | devops-hypothesis-driven-experimentation | Design controlled experiments and interpret uncertainty |
| 18 — Review and coordination | devops-peer-review-and-change-control | Peer scrutiny, change risk and authorization |
| 19 — Daily learning | devops-incident-learning-and-resilience | Incident review, fault drills, learning and just culture |
| 20 — Global improvements | devops-organizational-learning-and-debt | Reusable knowledge, tests, platform and technology choices |
| 21 — Reserve improvement time | devops-organizational-learning-and-debt | Technical debt, capacity and teaching |
| 22 — Continuous security | devops-continuous-security-and-supply-chain | Secure application, supply chain, environment and telemetry |
| 23 — Pipeline protection | devops-pipeline-governance-and-compliance | Risk-based change, continuous assurance and evidence |
| Integrated application | devops-fde-delivery-simulation | End-to-end transformation, rollout, quality, learning and customer value |

## Appendix mapping

| Appendix | Applied treatment |
|---|---|
| 1 Convergence | Foundational mechanisms and movement synthesis |
| 2 Constraints and chronic conflicts | Constraint focusing and competing assumptions |
| 3 Downward spiral | Feedback loop linking batches, risk and approvals |
| 4 Handoffs and queues | Waiting and first-pass acceptance examples |
| 5 Industrial safety | Just culture, defenses and learning |
| 6 Andon | Stop promotion and restore validated flow |
| 7 COTS software | Package/version control, upgrade trials and vendor obligations |
| 8 Postmortems | Incident timeline, contributing conditions, verified follow-up |
| 9 Simian Army | Bounded resilience experiments and recovery safeguards |
| 10 Transparent uptime | Measurement boundaries, status and recovery transparency |

The appendix synthesis is in devops-constraints-and-operational-patterns, with cross-linked treatments in the core lessons. Eighteen independent bilingual topics (36 localized lesson files) have been added to Delivery & Change and linked through Project Delivery, Platform Tooling and Continuous Optimization.

The initial section above records the chapter-level integration. The detailed follow-up below expands the source mapping to cases, figures, tables and section-level block membership.

## Detailed source inventory and applied coverage

The supplied edition was parsed for the 23 core chapter XHTML files and appendix file. This follow-up identifies 247 source sections, 2,365 selected text/table blocks (2,296 body/list blocks, 63 caption blocks and six substantive tables) and 56 nondecorative figure references. All 247 sections map to 73 independently authored case or mechanism analyses; each of the 56 figures has its own interpretation based on direct visual inspection, and each of six substantive tables its own applied interpretation. These 135 analyses, plus 12 separately expanded named case decisions where more than one case originally shared an analysis, are included in the corresponding bilingual courses. The same mechanism is grouped where adjacent sections overlap. Source figure/table labels are book references rather than reproduced illustrations.

The paragraph-level inventory below establishes location and membership in the associated section analysis; it does not establish that every paragraph independently received a unique semantic analysis. Footnotes, bibliography, index, publisher material and decorative artwork are outside this core-body inventory.

| Chapter | Section ordinal | Section heading | Blocks | Figures | Analysis | Course slug |
|---:|---:|---|---:|---:|---|---|
| 1 | 1 | Introduction | 2 | 0 | C01-01 | devops-three-ways-and-flow |
| 1 | 2 | The Manufacturing Value Stream | 3 | 0 | C01-01 | devops-three-ways-and-flow |
| 1 | 3 | The Technology Value Stream | 4 | 0 | C01-01 | devops-three-ways-and-flow |
| 1 | 4 | Focus on Deployment Lead Time | 3 | 0 | C01-01 | devops-three-ways-and-flow |
| 1 | 5 | Defining Lead Time vs. Processing Time | 4 | 1 | C01-01 | devops-three-ways-and-flow |
| 1 | 6 | The Common Scenario: Deployment Lead Times Requiring Months | 3 | 1 | C01-01 | devops-three-ways-and-flow |
| 1 | 7 | Our DevOps Ideal: Deployment Lead Times of Minutes | 5 | 1 | C01-01 | devops-three-ways-and-flow |
| 1 | 8 | Observing “%C/A” as a Measure of Rework | 10 | 0 | C01-02 | devops-three-ways-and-flow |
| 1 | 9 | The Three Ways: The Principles Underpinning DevOps | 13 | 1 | C01-03 | devops-three-ways-and-flow |
| 1 | 10 | Approaching Cruising Altitude: American Airlines’ DevOps Journey (Part 1) (2020) | 39 | 1 | C01-04 | devops-three-ways-and-flow |
| 1 | 11 | Conclusion | 2 | 0 | C01-03 | devops-three-ways-and-flow |
| 2 | 1 | Introduction | 3 | 0 | C02-01 | devops-three-ways-and-flow |
| 2 | 2 | Make Our Work Visible | 7 | 1 | C02-01 | devops-three-ways-and-flow |
| 2 | 3 | Limit Work in Process (WIP) | 9 | 0 | C02-01 | devops-three-ways-and-flow |
| 2 | 4 | Reduce Batch Sizes | 16 | 1 | C02-02 | devops-three-ways-and-flow |
| 2 | 5 | Reduce the Number of Handoffs | 5 | 0 | C02-02 | devops-three-ways-and-flow |
| 2 | 6 | Continually Identify and Elevate Our Constraints | 15 | 0 | C02-03 | devops-three-ways-and-flow |
| 2 | 7 | Eliminate Hardships and Waste in the Value Stream | 14 | 0 | C02-03 | devops-three-ways-and-flow |
| 2 | 8 | Flow and Constraint Management in Healthcare (2021) | 19 | 0 | C02-04 | devops-three-ways-and-flow |
| 2 | 9 | Conclusion | 2 | 0 | C02-03 | devops-three-ways-and-flow |
| 3 | 1 | Introduction | 4 | 0 | C03-01 | devops-constraints-and-operational-patterns |
| 3 | 2 | Working Safely within Complex Systems | 10 | 0 | C03-01 | devops-constraints-and-operational-patterns |
| 3 | 3 | See Problems as They Occur | 19 | 1 | C03-01 | devops-constraints-and-operational-patterns |
| 3 | 4 | Swarm and Solve Problems to Build New Knowledge | 15 | 0 | C03-01 | devops-constraints-and-operational-patterns |
| 3 | 5 | Pulling the Andon Cord at Excella (2018) | 16 | 1 | C03-02 | devops-constraints-and-operational-patterns |
| 3 | 6 | Keep Pushing Quality Closer to the Source | 11 | 0 | C03-03 | devops-constraints-and-operational-patterns |
| 3 | 7 | Enable Optimizing for Downstream Work Centers | 5 | 0 | C03-03 | devops-constraints-and-operational-patterns |
| 3 | 8 | Conclusion | 2 | 0 | C03-03 | devops-constraints-and-operational-patterns |
| 4 | 1 | Introduction | 10 | 0 | C04-01 | devops-incident-learning-and-resilience |
| 4 | 2 | Enabling Organizational Learning and a Safety Culture | 17 | 0 | C04-01 | devops-incident-learning-and-resilience |
| 4 | 3 | Institutionalize the Improvement of Daily Work | 11 | 0 | C04-01 | devops-incident-learning-and-resilience |
| 4 | 4 | Transform Local Discoveries into Global Improvements | 5 | 0 | C04-01 | devops-incident-learning-and-resilience |
| 4 | 5 | Inject Resilience Patterns into Our Daily Work | 7 | 0 | C04-01 | devops-incident-learning-and-resilience |
| 4 | 6 | Leaders Reinforce a Learning Culture | 17 | 0 | C04-01 | devops-incident-learning-and-resilience |
| 4 | 7 | The Story of Bell Labs (1925) 21 | 11 | 0 | C04-02 | devops-incident-learning-and-resilience |
| 5 | 1 | Introduction | 2 | 0 | C05-01 | devops-value-stream-transformation |
| 5 | 2 | Nordstrom’s DevOps Transformation | 19 | 0 | C05-01 | devops-value-stream-transformation |
| 5 | 3 | Greenfield vs. Brownfield Services | 14 | 0 | C05-01 | devops-value-stream-transformation |
| 5 | 4 | Kessel Run: The Brownfield Transformation of a Mid-Air Refueling System (2020) | 21 | 0 | C05-02 | devops-value-stream-transformation |
| 5 | 5 | Start With the Most Sympathetic and Innovative Groups | 4 | 1 | C05-01 | devops-value-stream-transformation |
| 5 | 6 | Expanding DevOps Across Our Organization | 6 | 0 | C05-01 | devops-value-stream-transformation |
| 5 | 7 | Scaling DevOps across the Business: American Airlines’ DevOps Journey ( Part 2 ) (2020) | 32 | 1 | C05-03 | devops-value-stream-transformation |
| 5 | 8 | Saving the Economy From Ruin (With a Hyperscale PaaS) at HMRC (2020) | 19 | 0 | C05-04 | devops-value-stream-transformation |
| 5 | 9 | Conclusion | 1 | 0 | C05-01 | devops-value-stream-transformation |
| 6 | 1 | Introduction | 1 | 0 | C06-01 | devops-value-stream-transformation |
| 6 | 2 | Nordstrom’s Experience With Value Stream Mapping | 12 | 0 | C06-01 | devops-value-stream-transformation |
| 6 | 3 | Identifying the Teams Supporting Our Value Stream | 9 | 0 | C06-01 | devops-value-stream-transformation |
| 6 | 4 | Create a Value Stream Map to See the Work | 13 | 1 | C06-01 | devops-value-stream-transformation |
| 6 | 5 | Creating a Dedicated Transformation Team | 13 | 0 | C06-02 | devops-value-stream-transformation |
| 6 | 6 | Agree On a Shared Goal | 7 | 0 | C06-02 | devops-value-stream-transformation |
| 6 | 7 | Keep Our Improvement Planning Horizons Short | 8 | 0 | C06-02 | devops-value-stream-transformation |
| 6 | 8 | Reserve 20% of Capacity for Non-Functional Requirements and Reducing Technical Debt | 8 | 1 | C06-02 | devops-value-stream-transformation |
| 6 | 9 | Operation InVersion at LinkedIn (2011) | 21 | 0 | C06-03 | devops-value-stream-transformation |
| 6 | 10 | Use Tools to Reinforce Desired Behavior | 8 | 0 | C06-02 | devops-value-stream-transformation |
| 6 | 11 | Conclusion | 2 | 0 | C06-02 | devops-value-stream-transformation |
| 7 | 1 | Introduction | 5 | 0 | C07-01 | devops-organization-and-operating-model |
| 7 | 2 | Conway’s Law at Etsy | 14 | 0 | C07-01 | devops-organization-and-operating-model |
| 7 | 3 | Organizational Archetypes | 5 | 0 | C07-01 | devops-organization-and-operating-model |
| 7 | 4 | Problems Often Caused by Overly Functional Orientation (“Optimizing for Cost”) | 5 | 0 | C07-01 | devops-organization-and-operating-model |
| 7 | 5 | Enable Market-Oriented Teams (“Optimizing for Speed”) | 4 | 0 | C07-01 | devops-organization-and-operating-model |
| 7 | 6 | Making Functional Orientation Work | 8 | 1 | C07-01 | devops-organization-and-operating-model |
| 7 | 7 | Testing, Operations, and Security as Everyone’s Job Every Day | 6 | 0 | C07-02 | devops-organization-and-operating-model |
| 7 | 8 | Enable Every Team Member to Be a Generalist | 10 | 0 | C07-02 | devops-organization-and-operating-model |
| 7 | 9 | Fund Not Projects but Services and Products | 3 | 0 | C07-02 | devops-organization-and-operating-model |
| 7 | 10 | Design Team Boundaries in Accordance with Conway’s Law | 4 | 0 | C07-01 | devops-organization-and-operating-model |
| 7 | 11 | Create Loosely Coupled Architectures to Enable Developer Productivity and Safety | 6 | 0 | C07-01 | devops-organization-and-operating-model |
| 7 | 12 | Keep Team Sizes Small (the “Two-Pizza Team” Rule) | 22 | 0 | C07-02 | devops-organization-and-operating-model |
| 7 | 13 | API Enablement at Target (2015) | 15 | 0 | C07-03 | devops-organization-and-operating-model |
| 8 | 1 | Introduction | 2 | 0 | C08-01 | devops-organization-and-operating-model |
| 8 | 2 | Big Fish Games | 15 | 0 | C08-01 | devops-organization-and-operating-model |
| 8 | 3 | Create Shared Services to Increase Developer Productivity | 11 | 0 | C08-01 | devops-organization-and-operating-model |
| 8 | 4 | Embed Ops Engineers into Our Service Teams | 7 | 0 | C08-01 | devops-organization-and-operating-model |
| 8 | 5 | Assign an Ops Liaison to Each Service Team | 10 | 0 | C08-01 | devops-organization-and-operating-model |
| 8 | 6 | Integrate Ops into Dev Rituals | 2 | 0 | C08-02 | devops-organization-and-operating-model |
| 8 | 7 | Invite Ops to Our Dev Standups | 4 | 0 | C08-02 | devops-organization-and-operating-model |
| 8 | 8 | Invite Ops to Our Dev Retrospectives | 9 | 0 | C08-02 | devops-organization-and-operating-model |
| 8 | 9 | Make Relevant Ops Work Visible on Shared Kanban Boards | 3 | 0 | C08-02 | devops-organization-and-operating-model |
| 8 | 10 | Better Ways of Working at Nationwide Building Society (2020) | 18 | 1 | C08-03 | devops-organization-and-operating-model |
| 8 | 11 | Conclusion | 1 | 0 | C08-02 | devops-organization-and-operating-model |
| 9 | 1 | Introduction | 1 | 0 | C09-01 | devops-reproducible-environments |
| 9 | 2 | The Enterprise Data Warehouse Story (2009) | 12 | 0 | C09-01 | devops-reproducible-environments |
| 9 | 3 | Enable On-Demand Creation of Dev, Test, and Production Environments | 15 | 0 | C09-01 | devops-reproducible-environments |
| 9 | 4 | Create Our Single Repository of Truth for the Entire System | 21 | 0 | C09-01 | devops-reproducible-environments |
| 9 | 5 | Make Infrastructure Easier to Rebuild Than to Repair | 9 | 0 | C09-01 | devops-reproducible-environments |
| 9 | 6 | How a Hotel Company Ran $30B of Revenue in Containers (2020) | 9 | 0 | C09-02 | devops-reproducible-environments |
| 9 | 7 | Modify Our Definition of Development “Done” to Include Running in Production-Like Environments | 8 | 0 | C09-02 | devops-reproducible-environments |
| 9 | 8 | Conclusion | 2 | 0 | C09-02 | devops-reproducible-environments |
| 10 | 1 | Introduction | 4 | 0 | C10-01 | devops-automated-testing-and-ci |
| 10 | 2 | The Story of Google’s Web Server (2005) | 24 | 0 | C10-01 | devops-automated-testing-and-ci |
| 10 | 3 | Continuously Build, Test, and Integrate Our Code and Environments | 22 | 1 | C10-01 | devops-automated-testing-and-ci |
| 10 | 4 | Build a Fast and Reliable Automated Validation Test Suite | 13 | 0 | C10-01 | devops-automated-testing-and-ci |
| 10 | 5 | Catch Errors as Early in Our Automated Testing as Possible | 6 | 1 | C10-01 | devops-automated-testing-and-ci |
| 10 | 6 | Ensure Tests Run Quickly (In Parallel, If Necessary) | 4 | 1 | C10-02 | devops-automated-testing-and-ci |
| 10 | 7 | Write Our Automated Tests before We Write the Code (“Test-Driven Development”) | 6 | 0 | C10-02 | devops-automated-testing-and-ci |
| 10 | 8 | Automate as Many of Our Manual Tests as Possible | 13 | 0 | C10-02 | devops-automated-testing-and-ci |
| 10 | 9 | Integrate Performance Testing into Our Test Suite | 7 | 0 | C10-02 | devops-automated-testing-and-ci |
| 10 | 10 | Integrate Non-Functional Requirements Testing into Our Test Suite | 8 | 0 | C10-02 | devops-automated-testing-and-ci |
| 10 | 11 | Pull Our Andon Cord When the Deployment Pipeline Breaks | 8 | 0 | C10-03 | devops-automated-testing-and-ci |
| 10 | 12 | Why We Need to Pull the Andon Cord | 15 | 0 | C10-03 | devops-automated-testing-and-ci |
| 10 | 13 | Conclusion | 2 | 0 | C10-03 | devops-automated-testing-and-ci |
| 11 | 1 | Introduction | 5 | 0 | C11-01 | devops-automated-testing-and-ci |
| 11 | 2 | HP’s LaserJet Firmware (2014) | 30 | 0 | C11-01 | devops-automated-testing-and-ci |
| 11 | 3 | Small Batch Development and What Happens When We Commit Code to Trunk Infrequently | 10 | 0 | C11-01 | devops-automated-testing-and-ci |
| 11 | 4 | Adopt Trunk-Based Development Practices | 6 | 0 | C11-01 | devops-automated-testing-and-ci |
| 11 | 5 | Continuous Integration at Bazaarvoice (2012) | 25 | 0 | C11-02 | devops-automated-testing-and-ci |
| 11 | 6 | Conclusion | 2 | 0 | C11-01 | devops-automated-testing-and-ci |
| 12 | 1 | Introduction | 12 | 1 | C12-01 | devops-low-risk-release-patterns |
| 12 | 2 | Automate Our Deployment Process | 19 | 0 | C12-01 | devops-low-risk-release-patterns |
| 12 | 3 | Daily Deployments at CSG International (2013) | 13 | 1 | C12-01 | devops-low-risk-release-patterns |
| 12 | 4 | Enable Automated Self-Service Deployments | 9 | 0 | C12-01 | devops-low-risk-release-patterns |
| 12 | 5 | Integrate Code Deployment into the Deployment Pipeline | 11 | 1 | C12-01 | devops-low-risk-release-patterns |
| 12 | 6 | Etsy—Self-Service Developer Deployment: An Example of Continuous Deployment (2014) | 11 | 1 | C12-01 | devops-low-risk-release-patterns |
| 12 | 7 | Decouple Deployments from Releases | 10 | 0 | C12-02 | devops-low-risk-release-patterns |
| 12 | 8 | Environment-Based Release Patterns | 2 | 0 | C12-02 | devops-low-risk-release-patterns |
| 12 | 9 | The Blue-Green Deployment Pattern | 4 | 1 | C12-02 | devops-low-risk-release-patterns |
| 12 | 10 | Dealing with Database Changes | 3 | 0 | C12-02 | devops-low-risk-release-patterns |
| 12 | 11 | Dixons Retail—Blue-Green Deployment for Point-Of-Sale System (2008) | 7 | 0 | C12-02 | devops-low-risk-release-patterns |
| 12 | 12 | The Canary and Cluster Immune System Release Patterns | 9 | 1 | C12-03 | devops-low-risk-release-patterns |
| 12 | 13 | Application-Based Patterns to Enable Safer Releases | 2 | 0 | C12-03 | devops-low-risk-release-patterns |
| 12 | 14 | Implement Feature Toggles | 8 | 0 | C12-03 | devops-low-risk-release-patterns |
| 12 | 15 | Perform Dark Launches | 8 | 0 | C12-03 | devops-low-risk-release-patterns |
| 12 | 16 | Dark Launch of Facebook Chat (2008) | 20 | 0 | C12-03 | devops-low-risk-release-patterns |
| 12 | 17 | Creating a Win-Win for Dev & Ops at CSG (2016) | 41 | 3 | C12-04 | devops-low-risk-release-patterns |
| 12 | 18 | Conclusion | 1 | 0 | C12-04 | devops-low-risk-release-patterns |
| 13 | 1 | Introduction | 12 | 0 | C13-01 | devops-evolutionary-architecture |
| 13 | 2 | An Architecture that Enables Productivity, Testability, and Safety | 5 | 1 | C13-01 | devops-evolutionary-architecture |
| 13 | 3 | Architectural Archetypes: Monoliths vs. Microservices | 6 | 0 | C13-01 | devops-evolutionary-architecture |
| 13 | 4 | Evolutionary Architecture at Amazon (2002) | 19 | 0 | C13-02 | devops-evolutionary-architecture |
| 13 | 5 | Strangler Fig Pattern at Blackboard Learn (2011) | 15 | 2 | C13-02 | devops-evolutionary-architecture |
| 14 | 1 | Introduction | 5 | 0 | C14-01 | devops-telemetry-and-observability |
| 14 | 2 | DevOps Transformation at Etsy (2012) | 10 | 0 | C14-01 | devops-telemetry-and-observability |
| 14 | 3 | Create Our Centralized Telemetry Infrastructure | 16 | 2 | C14-01 | devops-telemetry-and-observability |
| 14 | 4 | Create Application Logging Telemetry That Helps Production | 26 | 0 | C14-01 | devops-telemetry-and-observability |
| 14 | 5 | Use Telemetry to Guide Problem Solving | 9 | 0 | C14-01 | devops-telemetry-and-observability |
| 14 | 6 | Enable Creation of Production Metrics as Part of Daily Work | 9 | 1 | C14-02 | devops-telemetry-and-observability |
| 14 | 7 | Create Self-Service Access to Telemetry and Information Radiators | 11 | 0 | C14-02 | devops-telemetry-and-observability |
| 14 | 8 | Creating Self-Service Metrics at LinkedIn (2011) | 10 | 0 | C14-02 | devops-telemetry-and-observability |
| 14 | 9 | Find and Fill Any Telemetry Gaps | 11 | 0 | C14-02 | devops-telemetry-and-observability |
| 14 | 10 | Application and Business Metrics | 10 | 1 | C14-03 | devops-telemetry-and-observability |
| 14 | 11 | Infrastructure Metrics | 8 | 0 | C14-03 | devops-telemetry-and-observability |
| 14 | 12 | Overlaying Other Relevant Information Onto Our Metrics | 3 | 0 | C14-03 | devops-telemetry-and-observability |
| 14 | 13 | Conclusion | 1 | 0 | C14-03 | devops-telemetry-and-observability |
| 15 | 1 | Introduction | 1 | 0 | C15-01 | devops-telemetry-analysis-and-reliability |
| 15 | 2 | Telemetry at Netflix (2012) | 8 | 0 | C15-01 | devops-telemetry-analysis-and-reliability |
| 15 | 3 | Use Means and Standard Deviations to Detect Potential Problems | 6 | 1 | C15-01 | devops-telemetry-analysis-and-reliability |
| 15 | 4 | Instrument and Alert on Undesired Outcomes | 9 | 0 | C15-01 | devops-telemetry-analysis-and-reliability |
| 15 | 5 | Problems That Arise When Our Telemetry Data Has Non-Gaussian Distribution | 10 | 2 | C15-01 | devops-telemetry-analysis-and-reliability |
| 15 | 6 | Auto-Scaling Capacity at Netflix (2012) | 18 | 3 | C15-02 | devops-telemetry-analysis-and-reliability |
| 15 | 7 | Advanced Anomaly Detection (2014) | 12 | 2 | C15-03 | devops-telemetry-analysis-and-reliability |
| 16 | 1 | Introduction | 15 | 0 | C16-01 | devops-operational-readiness-and-oncall |
| 16 | 2 | Use Telemetry to Make Deployments Safer | 7 | 1 | C16-01 | devops-operational-readiness-and-oncall |
| 16 | 3 | Dev Shares Pager Rotation Duties with Ops | 7 | 0 | C16-01 | devops-operational-readiness-and-oncall |
| 16 | 4 | Have Developers Follow Work Downstream | 8 | 0 | C16-01 | devops-operational-readiness-and-oncall |
| 16 | 5 | Have Developers Initially Self-Manage Their Production Service | 27 | 1 | C16-02 | devops-operational-readiness-and-oncall |
| 16 | 6 | The Launch and HandOff Readiness Review at Google (2010) | 16 | 1 | C16-02 | devops-operational-readiness-and-oncall |
| 17 | 1 | Introduction | 3 | 0 | C17-01 | devops-hypothesis-driven-experimentation |
| 17 | 2 | Hypothesis-Driven Development at Intuit, Inc. (2012) | 9 | 0 | C17-01 | devops-hypothesis-driven-experimentation |
| 17 | 3 | A Brief History of A/B Testing | 5 | 0 | C17-01 | devops-hypothesis-driven-experimentation |
| 17 | 4 | Integrating A/B Testing into Our Feature Testing | 7 | 0 | C17-01 | devops-hypothesis-driven-experimentation |
| 17 | 5 | Integrate A/B Testing into Our Release | 4 | 0 | C17-01 | devops-hypothesis-driven-experimentation |
| 17 | 6 | Integrating A/B Testing into Our Feature Planning | 5 | 0 | C17-01 | devops-hypothesis-driven-experimentation |
| 17 | 7 | Doubling Revenue Growth through Fast Release Cycle Experimentation at Yahoo! Answers (2010) | 17 | 0 | C17-02 | devops-hypothesis-driven-experimentation |
| 18 | 1 | Introduction | 2 | 0 | C18-01 | devops-peer-review-and-change-control |
| 18 | 2 | Peer Review at GitHub (2011) | 12 | 1 | C18-01 | devops-peer-review-and-change-control |
| 18 | 3 | The Dangers of Change Approval Processes | 7 | 0 | C18-01 | devops-peer-review-and-change-control |
| 18 | 4 | Potential Dangers of “Overly Controlling Changes” | 10 | 0 | C18-01 | devops-peer-review-and-change-control |
| 18 | 5 | From Six-Eye Principle to Release at Scale at Adidas (2020) | 19 | 0 | C18-02 | devops-peer-review-and-change-control |
| 18 | 6 | Enable Coordination and Scheduling of Changes | 4 | 0 | C18-01 | devops-peer-review-and-change-control |
| 18 | 7 | Enable Peer Review of Changes | 16 | 0 | C18-01 | devops-peer-review-and-change-control |
| 18 | 8 | Code Reviews at Google (2010) | 14 | 1 | C18-01 | devops-peer-review-and-change-control |
| 18 | 9 | Enable Pair Programming to Improve All Our Changes | 9 | 0 | C18-03 | devops-peer-review-and-change-control |
| 18 | 10 | Pair Programming Replacing Broken Code Review Processes at Pivotal Labs (2011) | 17 | 0 | C18-03 | devops-peer-review-and-change-control |
| 18 | 11 | Fearlessly Cut Bureaucratic Processes | 9 | 0 | C18-03 | devops-peer-review-and-change-control |
| 18 | 12 | Conclusion | 4 | 0 | C18-03 | devops-peer-review-and-change-control |
| 19 | 1 | Introduction | 3 | 0 | C19-01 | devops-incident-learning-and-resilience |
| 19 | 2 | AWS US-East and Netflix (2011) | 9 | 0 | C19-01 | devops-incident-learning-and-resilience |
| 19 | 3 | Establish a Just, Learning Culture | 7 | 0 | C19-01 | devops-incident-learning-and-resilience |
| 19 | 4 | Schedule Retrospective Meetings after Accidents Occur | 24 | 0 | C19-01 | devops-incident-learning-and-resilience |
| 19 | 5 | Publish Our Retrospective Reviews as Widely as Possible | 14 | 0 | C19-01 | devops-incident-learning-and-resilience |
| 19 | 6 | Decrease Incident Tolerances to Find Ever-Weaker Failure Signals | 8 | 0 | C19-02 | devops-incident-learning-and-resilience |
| 19 | 7 | Redefine Failure and Encourage Calculated Risk-Taking | 5 | 0 | C19-02 | devops-incident-learning-and-resilience |
| 19 | 8 | Inject Production Failures to Enable Resilience and Learning | 7 | 0 | C19-02 | devops-incident-learning-and-resilience |
| 19 | 9 | Institute Game Days to Rehearse Failures | 15 | 0 | C19-02 | devops-incident-learning-and-resilience |
| 19 | 10 | Turning an Outage into a Powerful Learning Opportunity at CSG (2021) | 16 | 0 | C19-03 | devops-incident-learning-and-resilience |
| 20 | 1 | Introduction | 2 | 0 | C20-01 | devops-organizational-learning-and-debt |
| 20 | 2 | Use Chat Rooms and Chat Bots to Automate and Capture Organizational Knowledge | 10 | 0 | C20-01 | devops-organizational-learning-and-debt |
| 20 | 3 | Hubot at GitHub | 10 | 0 | C20-01 | devops-organizational-learning-and-debt |
| 20 | 4 | Automate Standardized Processes in Software for Reuse | 6 | 0 | C20-01 | devops-organizational-learning-and-debt |
| 20 | 5 | Create a Single, Shared Source Code Repository for Our Entire Organization | 22 | 0 | C20-02 | devops-organizational-learning-and-debt |
| 20 | 6 | Spread Knowledge by Using Automated Tests as Documentation and Communities of Practice | 6 | 0 | C20-02 | devops-organizational-learning-and-debt |
| 20 | 7 | Design for Operations through Codified Non-Functional Requirements | 11 | 0 | C20-02 | devops-organizational-learning-and-debt |
| 20 | 8 | Build Reusable Operations User Stories into Development | 5 | 0 | C20-02 | devops-organizational-learning-and-debt |
| 20 | 9 | Ensure Technology Choices Help Achieve Organizational Goals | 19 | 0 | C20-03 | devops-organizational-learning-and-debt |
| 20 | 10 | Standardizing a New Technology Stack at Etsy (2010) | 6 | 0 | C20-03 | devops-organizational-learning-and-debt |
| 20 | 11 | Crowdsourcing Technology Governance at Target (2018) | 11 | 0 | C20-03 | devops-organizational-learning-and-debt |
| 21 | 1 | Introduction | 2 | 0 | C21-01 | devops-organizational-learning-and-debt |
| 21 | 2 | Thirty-Day Challenge at Target (2015) | 8 | 0 | C21-01 | devops-organizational-learning-and-debt |
| 21 | 3 | Institutionalize Rituals to Pay Down Technical Debt | 12 | 0 | C21-01 | devops-organizational-learning-and-debt |
| 21 | 4 | Enable Everyone to Teach and Learn | 13 | 1 | C21-02 | devops-organizational-learning-and-debt |
| 21 | 5 | Share your Experiences from DevOps Conferences | 3 | 0 | C21-02 | devops-organizational-learning-and-debt |
| 21 | 6 | Internal Technology Conferences at Nationwide Insurance, Capital One, and Target (2014) | 27 | 0 | C21-02 | devops-organizational-learning-and-debt |
| 21 | 7 | Conclusion | 1 | 0 | C21-02 | devops-organizational-learning-and-debt |
| 22 | 1 | Introduction | 5 | 0 | C22-01 | devops-continuous-security-and-supply-chain |
| 22 | 2 | Integrate Security into Development Iteration Demonstrations | 6 | 0 | C22-01 | devops-continuous-security-and-supply-chain |
| 22 | 3 | Integrate Security into Defect Tracking and Post-Mortems | 3 | 0 | C22-01 | devops-continuous-security-and-supply-chain |
| 22 | 4 | Integrate Preventive Security Controls into Shared Source Code Repositories and Shared Services | 12 | 0 | C22-01 | devops-continuous-security-and-supply-chain |
| 22 | 5 | Integrate Security into Our Deployment Pipeline | 7 | 1 | C22-01 | devops-continuous-security-and-supply-chain |
| 22 | 6 | Ensure Security of the Application | 15 | 0 | C22-01 | devops-continuous-security-and-supply-chain |
| 22 | 7 | Static Security Testing at Twitter (2009) | 19 | 1 | C22-01 | devops-continuous-security-and-supply-chain |
| 22 | 8 | Ensure Security of Our Software Supply Chain | 50 | 2 | C22-02 | devops-continuous-security-and-supply-chain |
| 22 | 9 | Ensure Security of the Environment | 3 | 0 | C22-03 | devops-continuous-security-and-supply-chain |
| 22 | 10 | 18F Automating Compliance for the Federal Government with Compliance Masonry (2016) | 10 | 0 | C22-03 | devops-continuous-security-and-supply-chain |
| 22 | 11 | Integrate Information Security into Production Telemetry | 7 | 0 | C22-04 | devops-continuous-security-and-supply-chain |
| 22 | 12 | Creating Security Telemetry in Our Applications | 6 | 0 | C22-04 | devops-continuous-security-and-supply-chain |
| 22 | 13 | Creating Security Telemetry in Our Environment | 10 | 0 | C22-04 | devops-continuous-security-and-supply-chain |
| 22 | 14 | Instrumenting the Environment at Etsy (2010) | 19 | 1 | C22-04 | devops-continuous-security-and-supply-chain |
| 22 | 15 | Shifting Security Left at Fannie Mae (2020) | 13 | 0 | C22-04 | devops-continuous-security-and-supply-chain |
| 22 | 16 | Conclusion | 1 | 0 | C22-04 | devops-continuous-security-and-supply-chain |
| 23 | 1 | Introduction | 1 | 0 | C23-01 | devops-pipeline-governance-and-compliance |
| 23 | 2 | Integrate Security and Compliance into Change Approval Processes | 6 | 0 | C23-01 | devops-pipeline-governance-and-compliance |
| 23 | 3 | Recategorize Lower-Risk Changes as Standard Changes | 5 | 0 | C23-01 | devops-pipeline-governance-and-compliance |
| 23 | 4 | What to Do When Changes Are Categorized as Normal Changes | 7 | 0 | C23-01 | devops-pipeline-governance-and-compliance |
| 23 | 5 | Automated Infrastructure Changes as Standard Changes at Salesforce.com (2012) | 14 | 0 | C23-01 | devops-pipeline-governance-and-compliance |
| 23 | 6 | PCI Compliance and a Cautionary Tale of Separating Duties at Etsy (2014) § | 15 | 0 | C23-02 | devops-pipeline-governance-and-compliance |
| 23 | 7 | Biz and Tech Partnership toward Ten “No Fear Releases” Per Day at Capital One (2020) | 18 | 0 | C23-03 | devops-pipeline-governance-and-compliance |
| 23 | 8 | Proving Compliance in Regulated Environments (2015) | 14 | 0 | C23-03 | devops-pipeline-governance-and-compliance |
| 23 | 9 | Relying on Production Telemetry for ATM Systems (2013) | 7 | 0 | C23-04 | devops-pipeline-governance-and-compliance |
| Appendix | 1 | Introduction | 0 | 0 | C00-01 | devops-constraints-and-operational-patterns |
| Appendix | 2 | Appendix 1: The Convergence of DevOps | 2 | 0 | C00-01 | devops-constraints-and-operational-patterns |
| Appendix | 3 | The Lean Movement | 3 | 0 | C00-01 | devops-constraints-and-operational-patterns |
| Appendix | 4 | The Agile Movement | 2 | 0 | C00-01 | devops-constraints-and-operational-patterns |
| Appendix | 5 | The Velocity Conference Movement | 1 | 0 | C00-01 | devops-constraints-and-operational-patterns |
| Appendix | 6 | The Agile Infrastructure Movement | 1 | 0 | C00-01 | devops-constraints-and-operational-patterns |
| Appendix | 7 | The Continuous Delivery Movement | 1 | 0 | C00-01 | devops-constraints-and-operational-patterns |
| Appendix | 8 | The Toyota Kata Movement | 2 | 0 | C00-01 | devops-constraints-and-operational-patterns |
| Appendix | 9 | The Lean Startup Movement | 1 | 0 | C00-01 | devops-constraints-and-operational-patterns |
| Appendix | 10 | The Lean UX Movement | 1 | 0 | C00-01 | devops-constraints-and-operational-patterns |
| Appendix | 11 | The Rugged Computing Movement | 2 | 0 | C00-01 | devops-constraints-and-operational-patterns |
| Appendix | 12 | Appendix 2: Theory of Constraints and Core, Chronic Conflicts | 6 | 1 | C00-02 | devops-constraints-and-operational-patterns |
| Appendix | 13 | Appendix 3: Tabular Form of Downward Spiral | 3 | 0 | C00-02 | devops-constraints-and-operational-patterns |
| Appendix | 14 | Appendix 4: The Dangers of Handoffs and Queues | 13 | 1 | C00-02 | devops-constraints-and-operational-patterns |
| Appendix | 15 | Appendix 5: Myths of Industrial Safety | 10 | 0 | C00-03 | devops-constraints-and-operational-patterns |
| Appendix | 16 | Appendix 6: The Toyota Andon Cord | 2 | 1 | C00-03 | devops-constraints-and-operational-patterns |
| Appendix | 17 | Appendix 7: COTS Software | 2 | 0 | C00-04 | devops-constraints-and-operational-patterns |
| Appendix | 18 | Appendix 8: Post-Mortem Meetings (Retrospective) | 15 | 0 | C00-03 | devops-constraints-and-operational-patterns |
| Appendix | 19 | Appendix 9: The Simian Army | 10 | 0 | C00-05 | devops-constraints-and-operational-patterns |
| Appendix | 20 | Appendix 10: Transparent Uptime | 6 | 0 | C00-05 | devops-constraints-and-operational-patterns |

### Figure and table verification

| Source item | Section | Course slug |
|---|---|---|
| Figure 1.1 | 1.5 | devops-three-ways-and-flow |
| Figure 1.2 | 1.6 | devops-three-ways-and-flow |
| Figure 1.3 | 1.7 | devops-three-ways-and-flow |
| Figure 1.4 | 1.9 | devops-three-ways-and-flow |
| Figure 1.5 | 1.10 | devops-three-ways-and-flow |
| Figure 2.1 | 2.2 | devops-three-ways-and-flow |
| Figure 2.2 | 2.4 | devops-three-ways-and-flow |
| Figure 3.1 | 3.3 | devops-constraints-and-operational-patterns |
| Figure 3.2 | 3.5 | devops-constraints-and-operational-patterns |
| Table 4.1 | 4.2 | devops-incident-learning-and-resilience |
| Figure 5.1 | 5.5 | devops-value-stream-transformation |
| Figure 5.2 | 5.7 | devops-value-stream-transformation |
| Table 5.1 | 5.7 | devops-value-stream-transformation |
| Figure 6.1 | 6.4 | devops-value-stream-transformation |
| Figure 6.2 | 6.8 | devops-value-stream-transformation |
| Figure 7.1 | 7.6 | devops-organization-and-operating-model |
| Table 7.1 | 7.8 | devops-organization-and-operating-model |
| Figure 8.1 | 8.10 | devops-organization-and-operating-model |
| Figure 10.1 | 10.3 | devops-automated-testing-and-ci |
| Figure 10.2 | 10.5 | devops-automated-testing-and-ci |
| Figure 10.3 | 10.6 | devops-automated-testing-and-ci |
| Figure 12.1 | 12.1 | devops-low-risk-release-patterns |
| Figure 12.2 | 12.3 | devops-low-risk-release-patterns |
| Figure 12.3 | 12.5 | devops-low-risk-release-patterns |
| Figure 12.4 | 12.6 | devops-low-risk-release-patterns |
| Figure 12.5 | 12.9 | devops-low-risk-release-patterns |
| Figure 12.6 | 12.12 | devops-low-risk-release-patterns |
| Figure 12.7 | 12.17 | devops-low-risk-release-patterns |
| Figure 12.8 | 12.17 | devops-low-risk-release-patterns |
| Figure 12.9 | 12.17 | devops-low-risk-release-patterns |
| Figure 13.1 | 13.2 | devops-evolutionary-architecture |
| Table 13.1 | 13.3 | devops-evolutionary-architecture |
| Figure 13.2 | 13.5 | devops-evolutionary-architecture |
| Figure 13.3 | 13.5 | devops-evolutionary-architecture |
| Figure 14.1 | 14.3 | devops-telemetry-and-observability |
| Figure 14.2 | 14.3 | devops-telemetry-and-observability |
| Figure 14.3 | 14.6 | devops-telemetry-and-observability |
| Figure 14.4 | 14.10 | devops-telemetry-and-observability |
| Figure 15.1 | 15.3 | devops-telemetry-analysis-and-reliability |
| Figure 15.2 | 15.5 | devops-telemetry-analysis-and-reliability |
| Figure 15.3 | 15.5 | devops-telemetry-analysis-and-reliability |
| Figure 15.4 | 15.6 | devops-telemetry-analysis-and-reliability |
| Figure 15.5 | 15.6 | devops-telemetry-analysis-and-reliability |
| Figure 15.6 | 15.6 | devops-telemetry-analysis-and-reliability |
| Figure 15.7 | 15.7 | devops-telemetry-analysis-and-reliability |
| Figure 15.8 | 15.7 | devops-telemetry-analysis-and-reliability |
| Figure 16.1 | 16.2 | devops-operational-readiness-and-oncall |
| Figure 16.2 | 16.5 | devops-operational-readiness-and-oncall |
| Figure 16.3 | 16.6 | devops-operational-readiness-and-oncall |
| Figure 18.1 | 18.2 | devops-peer-review-and-change-control |
| Figure 18.2 | 18.8 | devops-peer-review-and-change-control |
| Figure 21.1 | 21.4 | devops-organizational-learning-and-debt |
| Figure 22.1 | 22.5 | devops-continuous-security-and-supply-chain |
| Figure 22.2 | 22.7 | devops-continuous-security-and-supply-chain |
| Figure 22.3 | 22.8 | devops-continuous-security-and-supply-chain |
| Figure 22.4 | 22.8 | devops-continuous-security-and-supply-chain |
| Figure 22.5 | 22.14 | devops-continuous-security-and-supply-chain |
| Figure A.1 | 0.12 | devops-constraints-and-operational-patterns |
| Table A.1 | 0.13 | devops-constraints-and-operational-patterns |
| Figure A.2 | 0.14 | devops-constraints-and-operational-patterns |
| Table A.2 | 0.15 | devops-constraints-and-operational-patterns |
| Figure A.3 | 0.16 | devops-constraints-and-operational-patterns |

### Block-level inventory

Each fingerprint is the first 16 hexadecimal digits of SHA-256 of the extracted Unicode block text encoded as UTF-8. Chapter 0 denotes the appendices. Ordinal is within the identified section; the XHTML chapter filename can be located from the supplied EPUB navigation. Text is deliberately absent from this ledger to avoid unnecessary copying.

| Chapter | Section | Block | Kind | Fingerprint | Section analysis |
|---:|---:|---:|---|---|---|
| 1 | 1 | 1 | body | aa82b6cdd8156a25 | C01-01 |
| 1 | 1 | 2 | body | b3937aabea9a802d | C01-01 |
| 1 | 2 | 1 | body | e3815806436cfd46 | C01-01 |
| 1 | 2 | 2 | body | 3555b590b7bf6be4 | C01-01 |
| 1 | 2 | 3 | body | f54b7f48e4de7d9a | C01-01 |
| 1 | 3 | 1 | body | de2cda849b5f436e | C01-01 |
| 1 | 3 | 2 | body | 09132257a8b41f91 | C01-01 |
| 1 | 3 | 3 | body | 2972128015d20268 | C01-01 |
| 1 | 3 | 4 | body | e9be56421fc4c612 | C01-01 |
| 1 | 4 | 1 | body | 77deb409b173f79b | C01-01 |
| 1 | 4 | 2 | body | b3c528f7b8b05da2 | C01-01 |
| 1 | 4 | 3 | body | 237a7a4fcc86a147 | C01-01 |
| 1 | 5 | 1 | body | 116a7806a9fade67 | C01-01 |
| 1 | 5 | 2 | body | 10cc954089e2e959 | C01-01 |
| 1 | 5 | 3 | caption | d3a5894ebf7a2ab0 | C01-01 |
| 1 | 5 | 4 | body | 067b9524c1d6dbe8 | C01-01 |
| 1 | 6 | 1 | body | 69ed4f104fed4763 | C01-01 |
| 1 | 6 | 2 | caption | 58ddb16e9673e92e | C01-01 |
| 1 | 6 | 3 | body | f0c30b13de99d8b3 | C01-01 |
| 1 | 7 | 1 | body | 5ac739115f54d632 | C01-01 |
| 1 | 7 | 2 | body | 3d7e7d383d8d16ad | C01-01 |
| 1 | 7 | 3 | body | bbe1357d3f74a32d | C01-01 |
| 1 | 7 | 4 | body | a58327943e2a0ba2 | C01-01 |
| 1 | 7 | 5 | caption | 4d38ccfff1e475f3 | C01-01 |
| 1 | 8 | 1 | body | 710afb5ae9755472 | C01-02 |
| 1 | 8 | 2 | body | 4f738b2687ce8193 | C01-02 |
| 1 | 8 | 3 | body | 12dc5f137727e8f4 | C01-02 |
| 1 | 8 | 4 | body | 8618908cd106220a | C01-02 |
| 1 | 8 | 5 | body | b37f56a3c3b39d95 | C01-02 |
| 1 | 8 | 6 | body | 472b4ecb345204a7 | C01-02 |
| 1 | 8 | 7 | body | 39e3b07edf801a3e | C01-02 |
| 1 | 8 | 8 | body | b733dd56d096a07b | C01-02 |
| 1 | 8 | 9 | body | 10918c43d608a65d | C01-02 |
| 1 | 8 | 10 | body | 8ed87d27d7e5bd65 | C01-02 |
| 1 | 9 | 1 | body | a89c8880e4ce25bd | C01-03 |
| 1 | 9 | 2 | caption | ac97807a70fa9e2e | C01-03 |
| 1 | 9 | 3 | body | dceff3053ef08f58 | C01-03 |
| 1 | 9 | 4 | body | ff5d7a43c4cb09b9 | C01-03 |
| 1 | 9 | 5 | body | c8542c8fa292e699 | C01-03 |
| 1 | 9 | 6 | body | 8955e689ced68c4f | C01-03 |
| 1 | 9 | 7 | body | c8eddfd2b11cfdd4 | C01-03 |
| 1 | 9 | 8 | body | 71131d0e596a1107 | C01-03 |
| 1 | 9 | 9 | body | 82953d70811ae6ff | C01-03 |
| 1 | 9 | 10 | body | e9f7bd288dff7b5f | C01-03 |
| 1 | 9 | 11 | body | 24b8c0a76f32b973 | C01-03 |
| 1 | 9 | 12 | body | eb12ba822ef9d8f6 | C01-03 |
| 1 | 9 | 13 | body | 4aa68c53849d22ac | C01-03 |
| 1 | 10 | 1 | body | fe01e3b8e8b5372b | C01-04 |
| 1 | 10 | 2 | body | 72e083e827fee42b | C01-04 |
| 1 | 10 | 3 | body | 20e1fe2030e9719e | C01-04 |
| 1 | 10 | 4 | body | 7d48ef831d6fe9cf | C01-04 |
| 1 | 10 | 5 | body | c198a99b5c1d3431 | C01-04 |
| 1 | 10 | 6 | body | 19b3635afc186403 | C01-04 |
| 1 | 10 | 7 | body | 22175daa9f355680 | C01-04 |
| 1 | 10 | 8 | body | bac23318351b5c2c | C01-04 |
| 1 | 10 | 9 | body | f9342c381155427a | C01-04 |
| 1 | 10 | 10 | body | d7ab1a58c881212d | C01-04 |
| 1 | 10 | 11 | body | ff39c7a1e3453070 | C01-04 |
| 1 | 10 | 12 | body | 482d5d9db585799c | C01-04 |
| 1 | 10 | 13 | body | 9ce4ee486b5144d8 | C01-04 |
| 1 | 10 | 14 | body | 482c34cd7c298e8c | C01-04 |
| 1 | 10 | 15 | body | 4b9404047f19e263 | C01-04 |
| 1 | 10 | 16 | body | 5c34efedfc55a313 | C01-04 |
| 1 | 10 | 17 | body | e37f8230340c0f65 | C01-04 |
| 1 | 10 | 18 | body | 0da9d0781579d727 | C01-04 |
| 1 | 10 | 19 | body | 27b4e561390f6e97 | C01-04 |
| 1 | 10 | 20 | body | d22e917c14f06692 | C01-04 |
| 1 | 10 | 21 | body | e478c727b14a1052 | C01-04 |
| 1 | 10 | 22 | body | 38ddc9a73764a9d1 | C01-04 |
| 1 | 10 | 23 | body | 1b690fb317eb4a81 | C01-04 |
| 1 | 10 | 24 | body | 34bbc9d9717d5472 | C01-04 |
| 1 | 10 | 25 | body | a7378d8fd6e2639b | C01-04 |
| 1 | 10 | 26 | body | a3edbad8025c9c07 | C01-04 |
| 1 | 10 | 27 | body | 8fd911091ac78c08 | C01-04 |
| 1 | 10 | 28 | body | e4bc10e1887b0deb | C01-04 |
| 1 | 10 | 29 | body | d81314b2d08a4117 | C01-04 |
| 1 | 10 | 30 | body | 3147579b77c11627 | C01-04 |
| 1 | 10 | 31 | body | 6dc5810c10682929 | C01-04 |
| 1 | 10 | 32 | caption | 43cff22e456e69cd | C01-04 |
| 1 | 10 | 33 | body | 808c285c3530feae | C01-04 |
| 1 | 10 | 34 | body | d07afd9318a8d970 | C01-04 |
| 1 | 10 | 35 | body | b3dfbfbcea0a750f | C01-04 |
| 1 | 10 | 36 | body | d69319e62bcde797 | C01-04 |
| 1 | 10 | 37 | body | c935523475b0ecaa | C01-04 |
| 1 | 10 | 38 | body | 166f20eeeffb6077 | C01-04 |
| 1 | 10 | 39 | body | e9213b4f7c871385 | C01-04 |
| 1 | 11 | 1 | body | 38f45804c18f64a4 | C01-03 |
| 1 | 11 | 2 | body | 35dc16688093fb28 | C01-03 |
| 2 | 1 | 1 | body | 4aff4c053d4602d1 | C02-01 |
| 2 | 1 | 2 | body | 9a45b3c2cc5c3ebc | C02-01 |
| 2 | 1 | 3 | body | 942c2e1aa9539c3e | C02-01 |
| 2 | 2 | 1 | body | 8c4d6ba1a7e90234 | C02-01 |
| 2 | 2 | 2 | body | d36d9b34f871dac3 | C02-01 |
| 2 | 2 | 3 | body | 2f29611d9c76de4a | C02-01 |
| 2 | 2 | 4 | body | 55e52e015a462f93 | C02-01 |
| 2 | 2 | 5 | body | f548f2d78729b035 | C02-01 |
| 2 | 2 | 6 | caption | dd4a4c801677971d | C02-01 |
| 2 | 2 | 7 | body | 689627897881785b | C02-01 |
| 2 | 3 | 1 | body | 402ac7ee84fdce31 | C02-01 |
| 2 | 3 | 2 | body | 34e05d3b8b1230e2 | C02-01 |
| 2 | 3 | 3 | body | f4f4a5246015c35b | C02-01 |
| 2 | 3 | 4 | body | ebef957db028b038 | C02-01 |
| 2 | 3 | 5 | body | 695ef1f1932e4583 | C02-01 |
| 2 | 3 | 6 | body | f928f4b7c374766c | C02-01 |
| 2 | 3 | 7 | body | aa840d9d9b5e0c88 | C02-01 |
| 2 | 3 | 8 | body | 2662d2a4692d13c2 | C02-01 |
| 2 | 3 | 9 | body | ee77360b5b9f4256 | C02-01 |
| 2 | 4 | 1 | body | a29419676beb5674 | C02-02 |
| 2 | 4 | 2 | body | a7371aa7ce94027d | C02-02 |
| 2 | 4 | 3 | body | 2ee613448029b6b2 | C02-02 |
| 2 | 4 | 4 | body | 7abd70cb80ed67db | C02-02 |
| 2 | 4 | 5 | body | 47096dfddc8905f8 | C02-02 |
| 2 | 4 | 6 | body | 2426420c709770a5 | C02-02 |
| 2 | 4 | 7 | body | 36859cf4a2dbc29c | C02-02 |
| 2 | 4 | 8 | body | 4913ab3c54650af1 | C02-02 |
| 2 | 4 | 9 | caption | 6fefe12cd75284ee | C02-02 |
| 2 | 4 | 10 | body | b0692242ad7ce68d | C02-02 |
| 2 | 4 | 11 | body | 9b7723c9ef3947f6 | C02-02 |
| 2 | 4 | 12 | body | 8be4e747cc355804 | C02-02 |
| 2 | 4 | 13 | body | 82f8059aa18775d5 | C02-02 |
| 2 | 4 | 14 | body | 93c262cb50ae7a2a | C02-02 |
| 2 | 4 | 15 | body | 385c44fcea04a328 | C02-02 |
| 2 | 4 | 16 | body | 8099ff15e35dae87 | C02-02 |
| 2 | 5 | 1 | body | 5c05c5a6e45f24e2 | C02-02 |
| 2 | 5 | 2 | body | edd6968253f22503 | C02-02 |
| 2 | 5 | 3 | body | cddcf3fa9d077694 | C02-02 |
| 2 | 5 | 4 | body | 995383c55bfdde1d | C02-02 |
| 2 | 5 | 5 | body | c455bc7a33db33e3 | C02-02 |
| 2 | 6 | 1 | body | ed045acb163879b3 | C02-03 |
| 2 | 6 | 2 | body | a3c2390f704dd963 | C02-03 |
| 2 | 6 | 3 | body | a90a57c4b27f3692 | C02-03 |
| 2 | 6 | 4 | body | 2d41cd5547a31085 | C02-03 |
| 2 | 6 | 5 | body | f9cb0a1d15edaa0e | C02-03 |
| 2 | 6 | 6 | body | 8928c91fc6c69589 | C02-03 |
| 2 | 6 | 7 | body | 7db1bc583ae2e159 | C02-03 |
| 2 | 6 | 8 | body | bb5bc84119f8f214 | C02-03 |
| 2 | 6 | 9 | body | ae3391eaa784d5b9 | C02-03 |
| 2 | 6 | 10 | body | 795dd73ec38e6e91 | C02-03 |
| 2 | 6 | 11 | body | c0c63257bbea0f29 | C02-03 |
| 2 | 6 | 12 | body | 131097a23fdbb367 | C02-03 |
| 2 | 6 | 13 | body | 4e68212008439b69 | C02-03 |
| 2 | 6 | 14 | body | 7bf75ae357bca24a | C02-03 |
| 2 | 6 | 15 | body | 533b1a4c8fdcf8ee | C02-03 |
| 2 | 7 | 1 | body | 45d23c5073b5d7f3 | C02-03 |
| 2 | 7 | 2 | body | b59757543e75d871 | C02-03 |
| 2 | 7 | 3 | body | e2d061984242462b | C02-03 |
| 2 | 7 | 4 | body | c10f40f710409b09 | C02-03 |
| 2 | 7 | 5 | body | 079061c5be533c5c | C02-03 |
| 2 | 7 | 6 | body | 21b512933f4914ce | C02-03 |
| 2 | 7 | 7 | body | 2d29f7e6ca996862 | C02-03 |
| 2 | 7 | 8 | body | 6b474f74e924d695 | C02-03 |
| 2 | 7 | 9 | body | 91b592be05799ee2 | C02-03 |
| 2 | 7 | 10 | body | e8bffd17f1b574b7 | C02-03 |
| 2 | 7 | 11 | body | b72f537c9870bda3 | C02-03 |
| 2 | 7 | 12 | body | 8463a313f52e0495 | C02-03 |
| 2 | 7 | 13 | body | 00ff3cdd2c596177 | C02-03 |
| 2 | 7 | 14 | body | e5b465736a73fc52 | C02-03 |
| 2 | 8 | 1 | body | 69aa452e1b25be9a | C02-04 |
| 2 | 8 | 2 | body | 52b8fb139b1e9967 | C02-04 |
| 2 | 8 | 3 | body | 84993d31f67e20fe | C02-04 |
| 2 | 8 | 4 | body | 4336af74e6a66c4c | C02-04 |
| 2 | 8 | 5 | body | 1c9072455411c303 | C02-04 |
| 2 | 8 | 6 | body | ba6c6dd059a36c21 | C02-04 |
| 2 | 8 | 7 | body | 6af97450b884609f | C02-04 |
| 2 | 8 | 8 | body | 6b2c800ebe25c6e1 | C02-04 |
| 2 | 8 | 9 | body | 25179e4b95edcd68 | C02-04 |
| 2 | 8 | 10 | body | 3929d14bb0f72bd2 | C02-04 |
| 2 | 8 | 11 | body | 91ee8e862d9e54dd | C02-04 |
| 2 | 8 | 12 | body | 7dc9b7c0213b94a8 | C02-04 |
| 2 | 8 | 13 | body | 9b9c646e39c5a11f | C02-04 |
| 2 | 8 | 14 | body | 10ee5d2d2d7224cb | C02-04 |
| 2 | 8 | 15 | body | 655ee77ddd647f01 | C02-04 |
| 2 | 8 | 16 | body | 629d082c4c55364a | C02-04 |
| 2 | 8 | 17 | body | ea188ee131157bfb | C02-04 |
| 2 | 8 | 18 | body | 778df7e460f6e89f | C02-04 |
| 2 | 8 | 19 | body | a106b916b67571f1 | C02-04 |
| 2 | 9 | 1 | body | d8bbda2c7767ad5b | C02-03 |
| 2 | 9 | 2 | body | 10f5db9135fa75bb | C02-03 |
| 3 | 1 | 1 | body | c8a20569a8db932e | C03-01 |
| 3 | 1 | 2 | body | d76958655e43a2d0 | C03-01 |
| 3 | 1 | 3 | body | 19cb9c0c7ecc1381 | C03-01 |
| 3 | 1 | 4 | body | 69bc1c2fc76658f6 | C03-01 |
| 3 | 2 | 1 | body | e01182f92d287bfb | C03-01 |
| 3 | 2 | 2 | body | 44fd3a1963171193 | C03-01 |
| 3 | 2 | 3 | body | 07823239cc783a39 | C03-01 |
| 3 | 2 | 4 | body | 63e3fc642b8aec9e | C03-01 |
| 3 | 2 | 5 | body | df9c9aeee90f5c03 | C03-01 |
| 3 | 2 | 6 | body | 231051649b571496 | C03-01 |
| 3 | 2 | 7 | body | 3cde563557972105 | C03-01 |
| 3 | 2 | 8 | body | 12b6505cf9e4298f | C03-01 |
| 3 | 2 | 9 | body | 6ee5d6af1a2adbd5 | C03-01 |
| 3 | 2 | 10 | body | de6d9283869bf480 | C03-01 |
| 3 | 3 | 1 | body | 45dd2c25ab4baa7d | C03-01 |
| 3 | 3 | 2 | body | 36416d9214bce166 | C03-01 |
| 3 | 3 | 3 | body | 0831ab30a47ccf36 | C03-01 |
| 3 | 3 | 4 | body | 0fa38e09ad52329c | C03-01 |
| 3 | 3 | 5 | body | ef4b6671f676e6c3 | C03-01 |
| 3 | 3 | 6 | body | c6854cfb3f05487d | C03-01 |
| 3 | 3 | 7 | body | 4923f995b7dd8d30 | C03-01 |
| 3 | 3 | 8 | body | 774331d4a8c870ab | C03-01 |
| 3 | 3 | 9 | body | a7e9607a095beec4 | C03-01 |
| 3 | 3 | 10 | body | dd68aa942d60489d | C03-01 |
| 3 | 3 | 11 | body | 390771354263113a | C03-01 |
| 3 | 3 | 12 | body | 62465bcdfa514618 | C03-01 |
| 3 | 3 | 13 | body | 28d1d5f03113d336 | C03-01 |
| 3 | 3 | 14 | body | c46e3e0c24487097 | C03-01 |
| 3 | 3 | 15 | body | aad29a2014db7765 | C03-01 |
| 3 | 3 | 16 | body | 2cffd3edd9941f9d | C03-01 |
| 3 | 3 | 17 | body | b1ec5819c34d239f | C03-01 |
| 3 | 3 | 18 | body | e091c97bf225bb71 | C03-01 |
| 3 | 3 | 19 | caption | 2b7ac1bdcfbd4faf | C03-01 |
| 3 | 4 | 1 | body | a01385fe2a4a24db | C03-01 |
| 3 | 4 | 2 | body | 2c3b6bb65a405e54 | C03-01 |
| 3 | 4 | 3 | body | 49a883f1987d8af2 | C03-01 |
| 3 | 4 | 4 | body | 23e0775bddb57158 | C03-01 |
| 3 | 4 | 5 | body | f5448d41ef361a0c | C03-01 |
| 3 | 4 | 6 | body | a274bf5360228111 | C03-01 |
| 3 | 4 | 7 | body | 79731f6640c56b8e | C03-01 |
| 3 | 4 | 8 | body | 60230395f3165c75 | C03-01 |
| 3 | 4 | 9 | body | 48f350b0201ea04e | C03-01 |
| 3 | 4 | 10 | body | 4bffaf30060d2890 | C03-01 |
| 3 | 4 | 11 | body | 1266e722ee19d945 | C03-01 |
| 3 | 4 | 12 | body | dc050893ec072f83 | C03-01 |
| 3 | 4 | 13 | body | a03c206709fcc44c | C03-01 |
| 3 | 4 | 14 | body | 43d27d1902ffa1c7 | C03-01 |
| 3 | 4 | 15 | body | 4356580533b163c4 | C03-01 |
| 3 | 5 | 1 | body | 3d0c7dbab7bb09bc | C03-02 |
| 3 | 5 | 2 | body | 1fdc0d665f008abc | C03-02 |
| 3 | 5 | 3 | body | dfa23b885e05a2d6 | C03-02 |
| 3 | 5 | 4 | body | 3cbe1973f7754320 | C03-02 |
| 3 | 5 | 5 | body | 47b4c78667d762ab | C03-02 |
| 3 | 5 | 6 | body | 2b45a7892629cfef | C03-02 |
| 3 | 5 | 7 | body | e9570435fc3e7567 | C03-02 |
| 3 | 5 | 8 | body | a3e2e71da9b977c8 | C03-02 |
| 3 | 5 | 9 | body | c666bcf941a8a10d | C03-02 |
| 3 | 5 | 10 | body | e45c3744e3ceb1c7 | C03-02 |
| 3 | 5 | 11 | body | dc1860d4af3f2ec0 | C03-02 |
| 3 | 5 | 12 | caption | 2d0ebea24aa86216 | C03-02 |
| 3 | 5 | 13 | body | 739b4fb24214ca64 | C03-02 |
| 3 | 5 | 14 | body | 2d67b34a408fc5c1 | C03-02 |
| 3 | 5 | 15 | body | 3f93d989796218ea | C03-02 |
| 3 | 5 | 16 | body | 0c0befbb215f45df | C03-02 |
| 3 | 6 | 1 | body | 5a8f18d6fbf45890 | C03-03 |
| 3 | 6 | 2 | body | 9d26c22fa69ecb02 | C03-03 |
| 3 | 6 | 3 | body | 82778f2a2dbbafaa | C03-03 |
| 3 | 6 | 4 | body | 77911482e94d6cb7 | C03-03 |
| 3 | 6 | 5 | body | 849b5949c844c219 | C03-03 |
| 3 | 6 | 6 | body | 30aa4f731e8a8ed2 | C03-03 |
| 3 | 6 | 7 | body | 527717250744dc75 | C03-03 |
| 3 | 6 | 8 | body | 893c2e9ac3afb40c | C03-03 |
| 3 | 6 | 9 | body | 88fe4ed7d4b41df8 | C03-03 |
| 3 | 6 | 10 | body | 43e700314ae57725 | C03-03 |
| 3 | 6 | 11 | body | 78d8dd230c2c36d4 | C03-03 |
| 3 | 7 | 1 | body | 753464357b71c7cf | C03-03 |
| 3 | 7 | 2 | body | 7f1b9f28ec2314d0 | C03-03 |
| 3 | 7 | 3 | body | 2f6655b3274e8381 | C03-03 |
| 3 | 7 | 4 | body | f9efdffb9293e807 | C03-03 |
| 3 | 7 | 5 | body | 86fb138eb5424380 | C03-03 |
| 3 | 8 | 1 | body | 82df234569e89d02 | C03-03 |
| 3 | 8 | 2 | body | fa77cf2a7a2c50af | C03-03 |
| 4 | 1 | 1 | body | f4a9fe634737e096 | C04-01 |
| 4 | 1 | 2 | body | c52a9cbd80ce62c5 | C04-01 |
| 4 | 1 | 3 | body | bdf171d6d21c3aee | C04-01 |
| 4 | 1 | 4 | body | 511770ae901b8225 | C04-01 |
| 4 | 1 | 5 | body | ed45478d59acd244 | C04-01 |
| 4 | 1 | 6 | body | 3beed7b743f61d37 | C04-01 |
| 4 | 1 | 7 | body | 1b0ff8991528d2d8 | C04-01 |
| 4 | 1 | 8 | body | 7db94ce01577553d | C04-01 |
| 4 | 1 | 9 | body | 2939e41111870de9 | C04-01 |
| 4 | 1 | 10 | body | 513ebd1aa8d17288 | C04-01 |
| 4 | 2 | 1 | body | 87f38d1d1c0c4bb7 | C04-01 |
| 4 | 2 | 2 | body | 13bde4b956e83cf8 | C04-01 |
| 4 | 2 | 3 | body | 730a640ff7483e18 | C04-01 |
| 4 | 2 | 4 | body | f78e094140a6c0dc | C04-01 |
| 4 | 2 | 5 | body | 9d28940a44f1330c | C04-01 |
| 4 | 2 | 6 | body | 1d8b61645092eff1 | C04-01 |
| 4 | 2 | 7 | body | 130bd0787cff4e50 | C04-01 |
| 4 | 2 | 8 | body | 7fcef0e9d3980dc7 | C04-01 |
| 4 | 2 | 9 | body | 803d620da25a23a2 | C04-01 |
| 4 | 2 | 10 | body | aba90ab4ad7a58c4 | C04-01 |
| 4 | 2 | 11 | caption | 070c408ca481cde1 | C04-01 |
| 4 | 2 | 12 | caption | 5a0f098baba561df | C04-01 |
| 4 | 2 | 13 | table | a67c18be3f94f8ba | C04-01 |
| 4 | 2 | 14 | body | ae404b3683afca5f | C04-01 |
| 4 | 2 | 15 | body | 4f851be82f6fe9c6 | C04-01 |
| 4 | 2 | 16 | body | 49411f36d47d1cf0 | C04-01 |
| 4 | 2 | 17 | body | 46d605672d3a06bf | C04-01 |
| 4 | 3 | 1 | body | fd6f87db4082dfdf | C04-01 |
| 4 | 3 | 2 | body | 51700bb6869a5aea | C04-01 |
| 4 | 3 | 3 | body | 927ac5b863505768 | C04-01 |
| 4 | 3 | 4 | body | 92eb44add3550335 | C04-01 |
| 4 | 3 | 5 | body | d04dbbfbc74f77a7 | C04-01 |
| 4 | 3 | 6 | body | 4c3afbc60c098e66 | C04-01 |
| 4 | 3 | 7 | body | 8e1666ba3d59ccf7 | C04-01 |
| 4 | 3 | 8 | body | e40e5e8d0b49c933 | C04-01 |
| 4 | 3 | 9 | body | cbf8a1edcd9eb5b6 | C04-01 |
| 4 | 3 | 10 | body | d612d687f37cbe42 | C04-01 |
| 4 | 3 | 11 | body | 68410568cb7a4753 | C04-01 |
| 4 | 4 | 1 | body | bab3760a37c3f3bc | C04-01 |
| 4 | 4 | 2 | body | cf93a27c168e890f | C04-01 |
| 4 | 4 | 3 | body | 66b60067ed338109 | C04-01 |
| 4 | 4 | 4 | body | 1e7f86c10127990d | C04-01 |
| 4 | 4 | 5 | body | cf3c611e21b258c6 | C04-01 |
| 4 | 5 | 1 | body | 0a15bddd504b3315 | C04-01 |
| 4 | 5 | 2 | body | b67ec6c20a582e91 | C04-01 |
| 4 | 5 | 3 | body | 46eda4fe176f46df | C04-01 |
| 4 | 5 | 4 | body | 4b868e0aee9ae211 | C04-01 |
| 4 | 5 | 5 | body | 30e89d1faaac50b7 | C04-01 |
| 4 | 5 | 6 | body | 9b7f308815a77f3e | C04-01 |
| 4 | 5 | 7 | body | 013e081b47898941 | C04-01 |
| 4 | 6 | 1 | body | f0a0e803e9637cce | C04-01 |
| 4 | 6 | 2 | body | afcd39559966a470 | C04-01 |
| 4 | 6 | 3 | body | 9dfd2ad924d31320 | C04-01 |
| 4 | 6 | 4 | body | 18980e3b7984a6ce | C04-01 |
| 4 | 6 | 5 | body | 3a8a89f09623f84b | C04-01 |
| 4 | 6 | 6 | body | 98a893a440e1165b | C04-01 |
| 4 | 6 | 7 | body | 936cf753c87a6f24 | C04-01 |
| 4 | 6 | 8 | body | a5e7136a57e5e608 | C04-01 |
| 4 | 6 | 9 | body | 264d1334b8dad50e | C04-01 |
| 4 | 6 | 10 | body | a1e265dcbbbf25ce | C04-01 |
| 4 | 6 | 11 | body | 230af3392507fb45 | C04-01 |
| 4 | 6 | 12 | body | 3799b63e0401b1c6 | C04-01 |
| 4 | 6 | 13 | body | ac2fd4cce2b780f8 | C04-01 |
| 4 | 6 | 14 | body | 415ef7839b834e15 | C04-01 |
| 4 | 6 | 15 | body | 31a8dfe4dc98e07d | C04-01 |
| 4 | 6 | 16 | body | 53f22babc6f14186 | C04-01 |
| 4 | 6 | 17 | body | 94c24d5e1d84854b | C04-01 |
| 4 | 7 | 1 | body | 4b97b7151b8ee647 | C04-02 |
| 4 | 7 | 2 | body | 574b5cb8028f0035 | C04-02 |
| 4 | 7 | 3 | body | 24e6a19f2cca4095 | C04-02 |
| 4 | 7 | 4 | body | c050da09ff05f1dc | C04-02 |
| 4 | 7 | 5 | body | a1fe4fa7d67f3b4d | C04-02 |
| 4 | 7 | 6 | body | 83f987dac5ffaed0 | C04-02 |
| 4 | 7 | 7 | body | ac6e23c98226ede2 | C04-02 |
| 4 | 7 | 8 | body | 767471b2ac03b8cf | C04-02 |
| 4 | 7 | 9 | body | 45d5c96368f5457a | C04-02 |
| 4 | 7 | 10 | body | 15c3e8b16a543e21 | C04-02 |
| 4 | 7 | 11 | body | ca3997a6e118dc02 | C04-02 |
| 5 | 1 | 1 | body | 1364b8a7d864eab0 | C05-01 |
| 5 | 1 | 2 | body | dc7b172eabf54017 | C05-01 |
| 5 | 2 | 1 | body | 105d41ba49907d71 | C05-01 |
| 5 | 2 | 2 | body | 57722b0f9e18e9f3 | C05-01 |
| 5 | 2 | 3 | body | dd8ad83ddba023bf | C05-01 |
| 5 | 2 | 4 | body | af202277c8c7595a | C05-01 |
| 5 | 2 | 5 | body | 08ab348049993637 | C05-01 |
| 5 | 2 | 6 | body | 6a694f0072e55b8d | C05-01 |
| 5 | 2 | 7 | body | efda14931e70dfa8 | C05-01 |
| 5 | 2 | 8 | body | 1135dd1c222df7ea | C05-01 |
| 5 | 2 | 9 | body | 123c47eeb4d179a9 | C05-01 |
| 5 | 2 | 10 | body | b25ede029242dfa7 | C05-01 |
| 5 | 2 | 11 | body | 3cc25cfefa62b535 | C05-01 |
| 5 | 2 | 12 | body | 360bcdab05a9aafe | C05-01 |
| 5 | 2 | 13 | body | 92c0acd0af3156c1 | C05-01 |
| 5 | 2 | 14 | body | 973d7dd0d0446277 | C05-01 |
| 5 | 2 | 15 | body | 51782030c4b5f0cc | C05-01 |
| 5 | 2 | 16 | body | 9596f46019f61278 | C05-01 |
| 5 | 2 | 17 | body | 88dffa94218c557d | C05-01 |
| 5 | 2 | 18 | body | 3d6b76edd1d24016 | C05-01 |
| 5 | 2 | 19 | body | 535f8c12f74437ae | C05-01 |
| 5 | 3 | 1 | body | 142dbe0da8a90941 | C05-01 |
| 5 | 3 | 2 | body | ff3ed186c1f19365 | C05-01 |
| 5 | 3 | 3 | body | f7b805e95d36bfea | C05-01 |
| 5 | 3 | 4 | body | 00d2c030cd346aae | C05-01 |
| 5 | 3 | 5 | body | baa7012c7ce1d000 | C05-01 |
| 5 | 3 | 6 | body | a73621f4b17d9330 | C05-01 |
| 5 | 3 | 7 | body | dd84b1023dacddfe | C05-01 |
| 5 | 3 | 8 | body | fd1c26f44eed49bb | C05-01 |
| 5 | 3 | 9 | body | 48f67f3237dbdb02 | C05-01 |
| 5 | 3 | 10 | body | 1c0e8a13fa04253e | C05-01 |
| 5 | 3 | 11 | body | 9121efccaf2297ed | C05-01 |
| 5 | 3 | 12 | body | 9aaa37b273d8b44e | C05-01 |
| 5 | 3 | 13 | body | 5b4d203f15c4c580 | C05-01 |
| 5 | 3 | 14 | body | 41ad97fb66ba837d | C05-01 |
| 5 | 4 | 1 | body | 90cacc323180367b | C05-02 |
| 5 | 4 | 2 | body | ab49a98263ee977e | C05-02 |
| 5 | 4 | 3 | body | a53dad8107492b31 | C05-02 |
| 5 | 4 | 4 | body | 54727b1b434515f2 | C05-02 |
| 5 | 4 | 5 | body | 547ec899077a7a20 | C05-02 |
| 5 | 4 | 6 | body | 88e24890e7476ed5 | C05-02 |
| 5 | 4 | 7 | body | 3ddc2f6059d35fe9 | C05-02 |
| 5 | 4 | 8 | body | cce39b68dfde7e9f | C05-02 |
| 5 | 4 | 9 | body | 7286b2056bea121b | C05-02 |
| 5 | 4 | 10 | body | b92038deaa49e1fd | C05-02 |
| 5 | 4 | 11 | body | 591949d3ceadfa17 | C05-02 |
| 5 | 4 | 12 | body | 7332c87397687a0c | C05-02 |
| 5 | 4 | 13 | body | 60fc29768240a438 | C05-02 |
| 5 | 4 | 14 | body | c49b2f8e1e06bc3a | C05-02 |
| 5 | 4 | 15 | body | fdecef38884199d1 | C05-02 |
| 5 | 4 | 16 | body | a967179ee9c16cd9 | C05-02 |
| 5 | 4 | 17 | body | d0db632840705ffd | C05-02 |
| 5 | 4 | 18 | body | 8a42c50b60853b8e | C05-02 |
| 5 | 4 | 19 | body | 79cf32c1b0d49cb2 | C05-02 |
| 5 | 4 | 20 | body | 3c7ebbb3d2f1391b | C05-02 |
| 5 | 4 | 21 | body | 14319852fb91ba28 | C05-02 |
| 5 | 5 | 1 | body | 196c1dae0242ceb2 | C05-01 |
| 5 | 5 | 2 | caption | db75aadeffbb7108 | C05-01 |
| 5 | 5 | 3 | body | f6939bf408acba3d | C05-01 |
| 5 | 5 | 4 | body | 8fe9bec65ed48dfe | C05-01 |
| 5 | 6 | 1 | body | 4dc59638590e82fd | C05-01 |
| 5 | 6 | 2 | body | b31d866d86db3f1a | C05-01 |
| 5 | 6 | 3 | body | 6db34d81291413f3 | C05-01 |
| 5 | 6 | 4 | body | 10bd51b9fa718ee0 | C05-01 |
| 5 | 6 | 5 | body | 2d9e67a654eb62b0 | C05-01 |
| 5 | 6 | 6 | body | 602c8fe8405d82e6 | C05-01 |
| 5 | 7 | 1 | body | c3ac2d856611810a | C05-03 |
| 5 | 7 | 2 | body | d8a8dde62bd6161a | C05-03 |
| 5 | 7 | 3 | body | ef7d76c67d795a06 | C05-03 |
| 5 | 7 | 4 | body | c0db200d89d66073 | C05-03 |
| 5 | 7 | 5 | body | c47adb9258c5e36a | C05-03 |
| 5 | 7 | 6 | body | 2086886520fbde38 | C05-03 |
| 5 | 7 | 7 | body | 8d9774918d2225d1 | C05-03 |
| 5 | 7 | 8 | body | 3cbfd265771c0af7 | C05-03 |
| 5 | 7 | 9 | caption | 136aa01f174e16a9 | C05-03 |
| 5 | 7 | 10 | body | dab9dd467a5caa92 | C05-03 |
| 5 | 7 | 11 | body | 8acf11944a09a88e | C05-03 |
| 5 | 7 | 12 | body | e82c77ba328d5638 | C05-03 |
| 5 | 7 | 13 | body | fcaa734865248fb3 | C05-03 |
| 5 | 7 | 14 | body | 784bcce6e01a23a7 | C05-03 |
| 5 | 7 | 15 | body | 8868c00ff9b26b7c | C05-03 |
| 5 | 7 | 16 | body | ca05128d81d43fed | C05-03 |
| 5 | 7 | 17 | body | 1a10fb8522c30711 | C05-03 |
| 5 | 7 | 18 | body | 4b7eeffafbb163f9 | C05-03 |
| 5 | 7 | 19 | body | 1c9936f55a23a064 | C05-03 |
| 5 | 7 | 20 | body | 9e640a456c205234 | C05-03 |
| 5 | 7 | 21 | body | 388149642bf462ba | C05-03 |
| 5 | 7 | 22 | body | 0ec70ed8a716eefe | C05-03 |
| 5 | 7 | 23 | body | 12862a73a445f1c3 | C05-03 |
| 5 | 7 | 24 | body | 2f2c862f7d02a9a6 | C05-03 |
| 5 | 7 | 25 | body | ac33d6aef5d84d1b | C05-03 |
| 5 | 7 | 26 | body | 372052eb77703c5a | C05-03 |
| 5 | 7 | 27 | body | e79494b844283be4 | C05-03 |
| 5 | 7 | 28 | body | a5d6e348e17a5e60 | C05-03 |
| 5 | 7 | 29 | body | b349a460de9449f0 | C05-03 |
| 5 | 7 | 30 | caption | 6597ea1ab4e2974f | C05-03 |
| 5 | 7 | 31 | table | bfc4581dfc863a0d | C05-03 |
| 5 | 7 | 32 | body | de188694aa43a629 | C05-03 |
| 5 | 8 | 1 | body | bc97b3bbb423b351 | C05-04 |
| 5 | 8 | 2 | body | ed7df0bbe39bc879 | C05-04 |
| 5 | 8 | 3 | body | 1871829a70e61205 | C05-04 |
| 5 | 8 | 4 | body | c9dd293c31e229c5 | C05-04 |
| 5 | 8 | 5 | body | 825ae32aed112c8e | C05-04 |
| 5 | 8 | 6 | body | 2d8e35abca719370 | C05-04 |
| 5 | 8 | 7 | body | ef01e67c6672455e | C05-04 |
| 5 | 8 | 8 | body | ae86e68c03af1f16 | C05-04 |
| 5 | 8 | 9 | body | f3cd4cb155888914 | C05-04 |
| 5 | 8 | 10 | body | e1db7cde6696b1e9 | C05-04 |
| 5 | 8 | 11 | body | fe69adcb17efe7cb | C05-04 |
| 5 | 8 | 12 | body | a350f7e18f4d9a19 | C05-04 |
| 5 | 8 | 13 | body | 46a632896211c755 | C05-04 |
| 5 | 8 | 14 | body | ff0334a806b1d7b3 | C05-04 |
| 5 | 8 | 15 | body | 45828a1a2e860761 | C05-04 |
| 5 | 8 | 16 | body | 411e6560beb4a763 | C05-04 |
| 5 | 8 | 17 | body | 4293bb5c1d079c66 | C05-04 |
| 5 | 8 | 18 | body | c14d8b3179371586 | C05-04 |
| 5 | 8 | 19 | body | ae35311b8b8ae973 | C05-04 |
| 5 | 9 | 1 | body | 3e0c59abf69b3c79 | C05-01 |
| 6 | 1 | 1 | body | 3c596deaedb26bce | C06-01 |
| 6 | 2 | 1 | body | 2a707ef6f98792e1 | C06-01 |
| 6 | 2 | 2 | body | 2cb3d071e42d289d | C06-01 |
| 6 | 2 | 3 | body | f08763ed7dacfdf6 | C06-01 |
| 6 | 2 | 4 | body | 69fadff62a31ab6c | C06-01 |
| 6 | 2 | 5 | body | 658e620375afea68 | C06-01 |
| 6 | 2 | 6 | body | 2d5a7ae36f916c03 | C06-01 |
| 6 | 2 | 7 | body | 405680da45948a82 | C06-01 |
| 6 | 2 | 8 | body | a4dd8a48a6b8e315 | C06-01 |
| 6 | 2 | 9 | body | bc36effcb4b1bf8c | C06-01 |
| 6 | 2 | 10 | body | e5c0c5ad1287e5b8 | C06-01 |
| 6 | 2 | 11 | body | d9c9e2878b31a0e5 | C06-01 |
| 6 | 2 | 12 | body | eb2a5983c628191b | C06-01 |
| 6 | 3 | 1 | body | fc647fd07afd0f60 | C06-01 |
| 6 | 3 | 2 | body | e0765573cc8da122 | C06-01 |
| 6 | 3 | 3 | body | 9e9e43757b2f0cc8 | C06-01 |
| 6 | 3 | 4 | body | 29ac09c322d50eba | C06-01 |
| 6 | 3 | 5 | body | b2762bc5d88df3a2 | C06-01 |
| 6 | 3 | 6 | body | 73aa4664faa1e6a1 | C06-01 |
| 6 | 3 | 7 | body | 2541739c5a223fca | C06-01 |
| 6 | 3 | 8 | body | 2c901283cdcdc7b5 | C06-01 |
| 6 | 3 | 9 | body | c45ff4907a481630 | C06-01 |
| 6 | 4 | 1 | body | 0516a4bf12cad117 | C06-01 |
| 6 | 4 | 2 | body | e9267a39a15a1fa2 | C06-01 |
| 6 | 4 | 3 | body | b0a2e422c28c9528 | C06-01 |
| 6 | 4 | 4 | body | a07be6bcff9440c0 | C06-01 |
| 6 | 4 | 5 | body | 9eaab5d9e5ade4f1 | C06-01 |
| 6 | 4 | 6 | body | 0abd1b5765ec9860 | C06-01 |
| 6 | 4 | 7 | body | 01f361780be8509f | C06-01 |
| 6 | 4 | 8 | body | c376fc8dd4ddccde | C06-01 |
| 6 | 4 | 9 | body | fd4f2d1ebb588423 | C06-01 |
| 6 | 4 | 10 | caption | 0999790118b228fd | C06-01 |
| 6 | 4 | 11 | body | 4af5d4648cca5388 | C06-01 |
| 6 | 4 | 12 | body | 9b7f705874a9d5be | C06-01 |
| 6 | 4 | 13 | body | 0b444c5b9ca3ff3b | C06-01 |
| 6 | 5 | 1 | body | b7cb5e148d031c1f | C06-02 |
| 6 | 5 | 2 | body | 87a1040baa741aa4 | C06-02 |
| 6 | 5 | 3 | body | dffdcdf4544b3f1c | C06-02 |
| 6 | 5 | 4 | body | 2faacdc984634cd9 | C06-02 |
| 6 | 5 | 5 | body | c47dea4b46637bf4 | C06-02 |
| 6 | 5 | 6 | body | 7498b7482633528f | C06-02 |
| 6 | 5 | 7 | body | 98583df9ac6df0fe | C06-02 |
| 6 | 5 | 8 | body | 05764183f40f321f | C06-02 |
| 6 | 5 | 9 | body | 44159c377ab293d3 | C06-02 |
| 6 | 5 | 10 | body | 6af23503f0044d1a | C06-02 |
| 6 | 5 | 11 | body | 76e30305ee4de59d | C06-02 |
| 6 | 5 | 12 | body | 8737b20e0ea7458e | C06-02 |
| 6 | 5 | 13 | body | 94c73394612100ac | C06-02 |
| 6 | 6 | 1 | body | 392129858edd8b63 | C06-02 |
| 6 | 6 | 2 | body | 3647a802bc41a398 | C06-02 |
| 6 | 6 | 3 | body | 20dcae7cf8de40c3 | C06-02 |
| 6 | 6 | 4 | body | 1b81d341f453327b | C06-02 |
| 6 | 6 | 5 | body | 94abab901c6586f0 | C06-02 |
| 6 | 6 | 6 | body | 71ef300264a4fd55 | C06-02 |
| 6 | 6 | 7 | body | a47357ff1c3b4c07 | C06-02 |
| 6 | 7 | 1 | body | faf45e749f1d0abc | C06-02 |
| 6 | 7 | 2 | body | fccb33c5cad66412 | C06-02 |
| 6 | 7 | 3 | body | 34841d7b032f2a1e | C06-02 |
| 6 | 7 | 4 | body | 864e0ab81ba6dacf | C06-02 |
| 6 | 7 | 5 | body | ed1dc6f73aa62797 | C06-02 |
| 6 | 7 | 6 | body | 0c42fe333b301782 | C06-02 |
| 6 | 7 | 7 | body | 020ff8205602fb38 | C06-02 |
| 6 | 7 | 8 | body | d81290218a1e5259 | C06-02 |
| 6 | 8 | 1 | body | abf155ffaabe122e | C06-02 |
| 6 | 8 | 2 | body | b613b430fc35a7f5 | C06-02 |
| 6 | 8 | 3 | body | 2ea63674d5c22e3a | C06-02 |
| 6 | 8 | 4 | body | 6f7785e1714fc945 | C06-02 |
| 6 | 8 | 5 | body | 03539799a1c74c08 | C06-02 |
| 6 | 8 | 6 | caption | bfc12a5312f27c22 | C06-02 |
| 6 | 8 | 7 | body | 7274ff4c4bb87934 | C06-02 |
| 6 | 8 | 8 | body | baa7e495f8242bc4 | C06-02 |
| 6 | 9 | 1 | body | 119e9b4128c73d16 | C06-03 |
| 6 | 9 | 2 | body | 57e6cdf28750fda5 | C06-03 |
| 6 | 9 | 3 | body | 2ec07abc486c457d | C06-03 |
| 6 | 9 | 4 | body | f3b84380fbc9e45d | C06-03 |
| 6 | 9 | 5 | body | 2c8b02fc1c676e43 | C06-03 |
| 6 | 9 | 6 | body | 5fb8ed7a73f44fa8 | C06-03 |
| 6 | 9 | 7 | body | c4caba71dd21f16b | C06-03 |
| 6 | 9 | 8 | body | 069921274b72cb01 | C06-03 |
| 6 | 9 | 9 | body | f7565bceafe0fe80 | C06-03 |
| 6 | 9 | 10 | body | 4485a79614b0a2f1 | C06-03 |
| 6 | 9 | 11 | body | 27bf3ea89bec78b9 | C06-03 |
| 6 | 9 | 12 | body | 2d1a0baa3aaa1d4a | C06-03 |
| 6 | 9 | 13 | body | d03d76caed2494b0 | C06-03 |
| 6 | 9 | 14 | body | 559a3fdd87b7297f | C06-03 |
| 6 | 9 | 15 | body | a757389f25fd5543 | C06-03 |
| 6 | 9 | 16 | body | da6ba05ad3f52c0f | C06-03 |
| 6 | 9 | 17 | body | 21e24bec3f0fbedf | C06-03 |
| 6 | 9 | 18 | body | 4620d1f853edcae6 | C06-03 |
| 6 | 9 | 19 | body | a31f6865c1671a5a | C06-03 |
| 6 | 9 | 20 | body | fb3d93f2caf5e208 | C06-03 |
| 6 | 9 | 21 | body | 913954e6df5617c7 | C06-03 |
| 6 | 10 | 1 | body | 9b4e63832eabef24 | C06-02 |
| 6 | 10 | 2 | body | b0df133ace78f29c | C06-02 |
| 6 | 10 | 3 | body | 0f6430b45cf76ad7 | C06-02 |
| 6 | 10 | 4 | body | baf1aab20dc36572 | C06-02 |
| 6 | 10 | 5 | body | 527d23ce8baf2f0d | C06-02 |
| 6 | 10 | 6 | body | e22276829fa27954 | C06-02 |
| 6 | 10 | 7 | body | 126116efebfdf3c1 | C06-02 |
| 6 | 10 | 8 | body | 06e7a806e93d26dc | C06-02 |
| 6 | 11 | 1 | body | 4ce319deb58b919c | C06-02 |
| 6 | 11 | 2 | body | 4a8ad1f288c486d9 | C06-02 |
| 7 | 1 | 1 | body | 63f2dc667369cad3 | C07-01 |
| 7 | 1 | 2 | body | aae6647b0c8af2ae | C07-01 |
| 7 | 1 | 3 | body | 899cb7704a9b7d36 | C07-01 |
| 7 | 1 | 4 | body | 0c72adfd1aee68d1 | C07-01 |
| 7 | 1 | 5 | body | adbbc13a2af6d4eb | C07-01 |
| 7 | 2 | 1 | body | 15a1a11caa4154cc | C07-01 |
| 7 | 2 | 2 | body | 873cea59b32e4834 | C07-01 |
| 7 | 2 | 3 | body | fbfc7ddaae3c17a7 | C07-01 |
| 7 | 2 | 4 | body | c7a8babeab9ff6bd | C07-01 |
| 7 | 2 | 5 | body | 2dc8aaaf2dcb27ca | C07-01 |
| 7 | 2 | 6 | body | 699c683830ef79ab | C07-01 |
| 7 | 2 | 7 | body | 43fe97dcf936f5af | C07-01 |
| 7 | 2 | 8 | body | 3d07aa08fb0f33f9 | C07-01 |
| 7 | 2 | 9 | body | b10295f15510b1ed | C07-01 |
| 7 | 2 | 10 | body | 6eb3929d609c235e | C07-01 |
| 7 | 2 | 11 | body | 87e008bb5f1922ba | C07-01 |
| 7 | 2 | 12 | body | a8196637bdaa27df | C07-01 |
| 7 | 2 | 13 | body | 98841e88c60e6ed5 | C07-01 |
| 7 | 2 | 14 | body | da9addc96c4a3334 | C07-01 |
| 7 | 3 | 1 | body | 6bee304555a0b16e | C07-01 |
| 7 | 3 | 2 | body | 4a2f7b1c7d2b7358 | C07-01 |
| 7 | 3 | 3 | body | 2080f882cb1a8528 | C07-01 |
| 7 | 3 | 4 | body | 9a3360c0473105c6 | C07-01 |
| 7 | 3 | 5 | body | 320fd0be7e64b99a | C07-01 |
| 7 | 4 | 1 | body | 3fe605e2a8e65477 | C07-01 |
| 7 | 4 | 2 | body | cf078f00312150a8 | C07-01 |
| 7 | 4 | 3 | body | 4a5d28b119891682 | C07-01 |
| 7 | 4 | 4 | body | e0d13999c5127224 | C07-01 |
| 7 | 4 | 5 | body | 170f0e513abc0e97 | C07-01 |
| 7 | 5 | 1 | body | 4074ab2044d15743 | C07-01 |
| 7 | 5 | 2 | body | 0478c04ef6af0831 | C07-01 |
| 7 | 5 | 3 | body | 4b0a49831da3527c | C07-01 |
| 7 | 5 | 4 | body | 58bcdf629b0eaee5 | C07-01 |
| 7 | 6 | 1 | body | 45c693bf91b54b73 | C07-01 |
| 7 | 6 | 2 | caption | e976508af6188bbf | C07-01 |
| 7 | 6 | 3 | body | 969dab48cd2424d0 | C07-01 |
| 7 | 6 | 4 | body | 4eea1192f66c947e | C07-01 |
| 7 | 6 | 5 | body | aaf827472e94ad38 | C07-01 |
| 7 | 6 | 6 | body | e7037bfcb1070701 | C07-01 |
| 7 | 6 | 7 | body | 8a2152434d73c378 | C07-01 |
| 7 | 6 | 8 | body | 8ec759941068fa65 | C07-01 |
| 7 | 7 | 1 | body | b6863102636432f5 | C07-02 |
| 7 | 7 | 2 | body | 9bc05f97c4469281 | C07-02 |
| 7 | 7 | 3 | body | 85de0492296f0e0d | C07-02 |
| 7 | 7 | 4 | body | 379956226a7c4da5 | C07-02 |
| 7 | 7 | 5 | body | 608532a6c1de2c70 | C07-02 |
| 7 | 7 | 6 | body | 4dca21e20018a47b | C07-02 |
| 7 | 8 | 1 | body | b73b70129e5303ee | C07-02 |
| 7 | 8 | 2 | body | af78ed494190452a | C07-02 |
| 7 | 8 | 3 | body | b3d13bc8b181a92b | C07-02 |
| 7 | 8 | 4 | caption | c52aa359f2be5d7b | C07-02 |
| 7 | 8 | 5 | table | 42d5b23521dc84fd | C07-02 |
| 7 | 8 | 6 | body | 7a8acf531f8d6be9 | C07-02 |
| 7 | 8 | 7 | body | b3929ecf2ac10e0a | C07-02 |
| 7 | 8 | 8 | body | 0e0060cb72aa89ce | C07-02 |
| 7 | 8 | 9 | body | bb77e596a0eb578d | C07-02 |
| 7 | 8 | 10 | body | ee4a6c3341f2e40d | C07-02 |
| 7 | 9 | 1 | body | 3f2c60e72145fb2e | C07-02 |
| 7 | 9 | 2 | body | a7a8d1fb6737ccde | C07-02 |
| 7 | 9 | 3 | body | 5006c74d518585a8 | C07-02 |
| 7 | 10 | 1 | body | d69206b0e435b081 | C07-01 |
| 7 | 10 | 2 | body | 49c5945938498d23 | C07-01 |
| 7 | 10 | 3 | body | b4a4f2880b72f22b | C07-01 |
| 7 | 10 | 4 | body | 747709bc0e62a9dc | C07-01 |
| 7 | 11 | 1 | body | 29fcc2d59e9d37a6 | C07-01 |
| 7 | 11 | 2 | body | 1d21de73f5407a3b | C07-01 |
| 7 | 11 | 3 | body | 7b2f9db7c3f04cd6 | C07-01 |
| 7 | 11 | 4 | body | a356867a2d12e32b | C07-01 |
| 7 | 11 | 5 | body | fe4eacf62dc54fe7 | C07-01 |
| 7 | 11 | 6 | body | e29129f101e4d16d | C07-01 |
| 7 | 12 | 1 | body | 9f481328a0dd6702 | C07-02 |
| 7 | 12 | 2 | body | 997f534293c9882a | C07-02 |
| 7 | 12 | 3 | body | e2cca5419708b788 | C07-02 |
| 7 | 12 | 4 | body | d01dddb9e3ee3d2a | C07-02 |
| 7 | 12 | 5 | body | 1778f9c443d55bf4 | C07-02 |
| 7 | 12 | 6 | body | f75511646ff08bb6 | C07-02 |
| 7 | 12 | 7 | body | 122233a7fc748bda | C07-02 |
| 7 | 12 | 8 | body | 5d75e8e7b526f923 | C07-02 |
| 7 | 12 | 9 | body | 4e8b4b0f9d064853 | C07-02 |
| 7 | 12 | 10 | body | b1db3d20fc4e1253 | C07-02 |
| 7 | 12 | 11 | body | c79cc980a448a0ed | C07-02 |
| 7 | 12 | 12 | body | c3ede7ba7e13fceb | C07-02 |
| 7 | 12 | 13 | body | 528b4f3c306d420f | C07-02 |
| 7 | 12 | 14 | body | 08686949c2f026ad | C07-02 |
| 7 | 12 | 15 | body | a9db7e56a85ee903 | C07-02 |
| 7 | 12 | 16 | body | 0eb71c07a0ecdbe5 | C07-02 |
| 7 | 12 | 17 | body | 156bf01c8a366946 | C07-02 |
| 7 | 12 | 18 | body | 951ea065c0186176 | C07-02 |
| 7 | 12 | 19 | body | 985673f3f03ef22b | C07-02 |
| 7 | 12 | 20 | body | c04a8fd93cbf536d | C07-02 |
| 7 | 12 | 21 | body | dbcc432038014ae6 | C07-02 |
| 7 | 12 | 22 | body | 8045fb3f03acfb24 | C07-02 |
| 7 | 13 | 1 | body | 612805ca8cbc6c3b | C07-03 |
| 7 | 13 | 2 | body | 9acc29a0f37866a3 | C07-03 |
| 7 | 13 | 3 | body | 3df6aae8b4c14f35 | C07-03 |
| 7 | 13 | 4 | body | 5eb2974f5c698a52 | C07-03 |
| 7 | 13 | 5 | body | 61abdabdad44c728 | C07-03 |
| 7 | 13 | 6 | body | f42faafed8593687 | C07-03 |
| 7 | 13 | 7 | body | 7c99450ab31e265e | C07-03 |
| 7 | 13 | 8 | body | 306254ec49cf4f53 | C07-03 |
| 7 | 13 | 9 | body | f8bccfd4855cb065 | C07-03 |
| 7 | 13 | 10 | body | 82e85adae3bd2843 | C07-03 |
| 7 | 13 | 11 | body | 62c1edc42b68fb23 | C07-03 |
| 7 | 13 | 12 | body | 3f4343f64ed205a1 | C07-03 |
| 7 | 13 | 13 | body | a543e558a7eeda6b | C07-03 |
| 7 | 13 | 14 | body | 3030455ac316a7cc | C07-03 |
| 7 | 13 | 15 | body | ad358b4eadf340d5 | C07-03 |
| 8 | 1 | 1 | body | 54f960870b82b97c | C08-01 |
| 8 | 1 | 2 | body | 6d64fd78c755d7e3 | C08-01 |
| 8 | 2 | 1 | body | d458bd7c518e0ced | C08-01 |
| 8 | 2 | 2 | body | c267a082e8258574 | C08-01 |
| 8 | 2 | 3 | body | dffad3d676d5701e | C08-01 |
| 8 | 2 | 4 | body | 5edc49ca4fd8243a | C08-01 |
| 8 | 2 | 5 | body | 5868bc87abc0d5cd | C08-01 |
| 8 | 2 | 6 | body | 2775751064c56961 | C08-01 |
| 8 | 2 | 7 | body | 6f107f1f0f1a0912 | C08-01 |
| 8 | 2 | 8 | body | 6429369ed57513c0 | C08-01 |
| 8 | 2 | 9 | body | ec649e3695eef49b | C08-01 |
| 8 | 2 | 10 | body | 19af8e5d137da0f7 | C08-01 |
| 8 | 2 | 11 | body | f4b265cc4c49d572 | C08-01 |
| 8 | 2 | 12 | body | 0486456def24ada5 | C08-01 |
| 8 | 2 | 13 | body | 31633677add84de5 | C08-01 |
| 8 | 2 | 14 | body | 2d0afd7949c3de53 | C08-01 |
| 8 | 2 | 15 | body | 05e38996a99f3e81 | C08-01 |
| 8 | 3 | 1 | body | 630a1c2c366cf4d5 | C08-01 |
| 8 | 3 | 2 | body | 57f7788f54ba484c | C08-01 |
| 8 | 3 | 3 | body | d8f14786cb843ca9 | C08-01 |
| 8 | 3 | 4 | body | fcbda2e2aff9abd4 | C08-01 |
| 8 | 3 | 5 | body | af7db8bff1042560 | C08-01 |
| 8 | 3 | 6 | body | 13c25e1ef085f00f | C08-01 |
| 8 | 3 | 7 | body | 09d40a65a557c16f | C08-01 |
| 8 | 3 | 8 | body | e51a5b890dc8158b | C08-01 |
| 8 | 3 | 9 | body | 1729598a4046cf5c | C08-01 |
| 8 | 3 | 10 | body | 63969a196e55492a | C08-01 |
| 8 | 3 | 11 | body | f80cf9c8d43bb0d2 | C08-01 |
| 8 | 4 | 1 | body | ef448dc9d0ed1519 | C08-01 |
| 8 | 4 | 2 | body | 1238191769696874 | C08-01 |
| 8 | 4 | 3 | body | a7f837ad04debc70 | C08-01 |
| 8 | 4 | 4 | body | 86089b077599514c | C08-01 |
| 8 | 4 | 5 | body | fd3e99469428a969 | C08-01 |
| 8 | 4 | 6 | body | 21c9fd5309df4337 | C08-01 |
| 8 | 4 | 7 | body | 9b7eee46d2b59d8c | C08-01 |
| 8 | 5 | 1 | body | c8248490c8d43583 | C08-01 |
| 8 | 5 | 2 | body | 9a7977d9b50133f1 | C08-01 |
| 8 | 5 | 3 | body | 7c1fdb2e87700311 | C08-01 |
| 8 | 5 | 4 | body | da59862f9f6b9f57 | C08-01 |
| 8 | 5 | 5 | body | ec27c5f6723ae7e8 | C08-01 |
| 8 | 5 | 6 | body | 1d0f5e505f3c9223 | C08-01 |
| 8 | 5 | 7 | body | 9adfc594d2d094a9 | C08-01 |
| 8 | 5 | 8 | body | 79e20c0fbabe1860 | C08-01 |
| 8 | 5 | 9 | body | 2bd5b3c0226cc9f1 | C08-01 |
| 8 | 5 | 10 | body | ef332990eeb7a1d4 | C08-01 |
| 8 | 6 | 1 | body | 731f2b4b08fb636d | C08-02 |
| 8 | 6 | 2 | body | 0858f2097e04564a | C08-02 |
| 8 | 7 | 1 | body | 9a1aaffa7e1d1082 | C08-02 |
| 8 | 7 | 2 | body | afc104889c48ffc1 | C08-02 |
| 8 | 7 | 3 | body | 086be376d7643dd5 | C08-02 |
| 8 | 7 | 4 | body | 8b63922e7d4c8934 | C08-02 |
| 8 | 8 | 1 | body | c02f4269771f1cc8 | C08-02 |
| 8 | 8 | 2 | body | a414d1b54f5c9b2a | C08-02 |
| 8 | 8 | 3 | body | 45ac53b1eddaac08 | C08-02 |
| 8 | 8 | 4 | body | 92571f0949e491b2 | C08-02 |
| 8 | 8 | 5 | body | 9bc4ca9d9cf2faf9 | C08-02 |
| 8 | 8 | 6 | body | a7920020747bb408 | C08-02 |
| 8 | 8 | 7 | body | a16ed9b6fb40aab0 | C08-02 |
| 8 | 8 | 8 | body | 9997f5f16d688414 | C08-02 |
| 8 | 8 | 9 | body | fddb667b34350767 | C08-02 |
| 8 | 9 | 1 | body | 88504c2412969ef8 | C08-02 |
| 8 | 9 | 2 | body | b8cb1ce729824cbf | C08-02 |
| 8 | 9 | 3 | body | 91803aef52323b5d | C08-02 |
| 8 | 10 | 1 | body | 6671458282bb7491 | C08-03 |
| 8 | 10 | 2 | body | 7cd2ae737e62afe9 | C08-03 |
| 8 | 10 | 3 | body | 321c12662c7edc67 | C08-03 |
| 8 | 10 | 4 | body | 7821a8c00f028c9d | C08-03 |
| 8 | 10 | 5 | body | 087c6d302691bda0 | C08-03 |
| 8 | 10 | 6 | body | c5517a63eebbdb29 | C08-03 |
| 8 | 10 | 7 | body | 3c9e490d569cc69a | C08-03 |
| 8 | 10 | 8 | body | 06f333f86812da78 | C08-03 |
| 8 | 10 | 9 | caption | 96526559a5d889e2 | C08-03 |
| 8 | 10 | 10 | body | 3b3768d2dcc86512 | C08-03 |
| 8 | 10 | 11 | body | c430a52a9dc03277 | C08-03 |
| 8 | 10 | 12 | body | 5281f74d6a10747c | C08-03 |
| 8 | 10 | 13 | body | 902f7676c305db09 | C08-03 |
| 8 | 10 | 14 | body | 28f9234d3d08f223 | C08-03 |
| 8 | 10 | 15 | body | 955a6f58ff1cfe6c | C08-03 |
| 8 | 10 | 16 | body | 17abdb146c42965c | C08-03 |
| 8 | 10 | 17 | body | 30efd4c6fde15749 | C08-03 |
| 8 | 10 | 18 | body | da604103411f6d05 | C08-03 |
| 8 | 11 | 1 | body | 6a5d4867c1092653 | C08-02 |
| 9 | 1 | 1 | body | d02d4bf054e9d6b9 | C09-01 |
| 9 | 2 | 1 | body | 07419290301aae0c | C09-01 |
| 9 | 2 | 2 | body | f464eb8bb8b6b55a | C09-01 |
| 9 | 2 | 3 | body | 13da35e4d3e03546 | C09-01 |
| 9 | 2 | 4 | body | f4c45a40ff2a00e8 | C09-01 |
| 9 | 2 | 5 | body | 371de9943f4f49aa | C09-01 |
| 9 | 2 | 6 | body | e4adaf7c5e86c0f0 | C09-01 |
| 9 | 2 | 7 | body | 75aabb22b72c0c73 | C09-01 |
| 9 | 2 | 8 | body | 9bbcf35231118a9c | C09-01 |
| 9 | 2 | 9 | body | e8ce68c97907441c | C09-01 |
| 9 | 2 | 10 | body | 5b82257064607e73 | C09-01 |
| 9 | 2 | 11 | body | a2f1c1f1d081e4a0 | C09-01 |
| 9 | 2 | 12 | body | 524238c26170ddde | C09-01 |
| 9 | 3 | 1 | body | ad5fb2e7ece9486e | C09-01 |
| 9 | 3 | 2 | body | df05f8d41a3d40be | C09-01 |
| 9 | 3 | 3 | body | 78f218b85abc5c16 | C09-01 |
| 9 | 3 | 4 | body | 34f1fbd98a203037 | C09-01 |
| 9 | 3 | 5 | body | f5e91c2f1e1d2770 | C09-01 |
| 9 | 3 | 6 | body | 3d233476f6595059 | C09-01 |
| 9 | 3 | 7 | body | fcf4ae519d8093ce | C09-01 |
| 9 | 3 | 8 | body | d5012382c0b636f3 | C09-01 |
| 9 | 3 | 9 | body | 58e886bcef0c1271 | C09-01 |
| 9 | 3 | 10 | body | d14f9f96504e5f87 | C09-01 |
| 9 | 3 | 11 | body | 64f29bba9af634cc | C09-01 |
| 9 | 3 | 12 | body | 3472e3cdd074d824 | C09-01 |
| 9 | 3 | 13 | body | af9956b9c56f6bd2 | C09-01 |
| 9 | 3 | 14 | body | e39bd22d23b34a74 | C09-01 |
| 9 | 3 | 15 | body | b48b0c6a7b6e74e9 | C09-01 |
| 9 | 4 | 1 | body | acb13d1d6c779b4b | C09-01 |
| 9 | 4 | 2 | body | 368748e6b3d58c76 | C09-01 |
| 9 | 4 | 3 | body | 4c59f56d593571ed | C09-01 |
| 9 | 4 | 4 | body | 39ce0a0110655919 | C09-01 |
| 9 | 4 | 5 | body | 62c00101942be5f1 | C09-01 |
| 9 | 4 | 6 | body | 72e842131db4260a | C09-01 |
| 9 | 4 | 7 | body | 963dd171502ed772 | C09-01 |
| 9 | 4 | 8 | body | d01a12b0cb0ff803 | C09-01 |
| 9 | 4 | 9 | body | 696b40c2c8d33624 | C09-01 |
| 9 | 4 | 10 | body | ba9fec8183ca2f97 | C09-01 |
| 9 | 4 | 11 | body | a665f206e2c9a89a | C09-01 |
| 9 | 4 | 12 | body | 2751363ae0882635 | C09-01 |
| 9 | 4 | 13 | body | 56a3a212ec46bcba | C09-01 |
| 9 | 4 | 14 | body | fd0c791497e5c895 | C09-01 |
| 9 | 4 | 15 | body | 60b5a6e01af615e1 | C09-01 |
| 9 | 4 | 16 | body | 048e60c1970ef04b | C09-01 |
| 9 | 4 | 17 | body | a488a27eed04bbeb | C09-01 |
| 9 | 4 | 18 | body | ebea6a3368d28ce6 | C09-01 |
| 9 | 4 | 19 | body | 418ecc6958872491 | C09-01 |
| 9 | 4 | 20 | body | aee81679cc84cce5 | C09-01 |
| 9 | 4 | 21 | body | 0a99ac8e2bd338b5 | C09-01 |
| 9 | 5 | 1 | body | dddcc782c9a6367b | C09-01 |
| 9 | 5 | 2 | body | e4a506712ed80b87 | C09-01 |
| 9 | 5 | 3 | body | 88994d64a0d20f25 | C09-01 |
| 9 | 5 | 4 | body | bbd72681c7453ebd | C09-01 |
| 9 | 5 | 5 | body | fb5364345f7189a9 | C09-01 |
| 9 | 5 | 6 | body | 853e665a5978d442 | C09-01 |
| 9 | 5 | 7 | body | 9d00f848a7ab1dac | C09-01 |
| 9 | 5 | 8 | body | 89dc8a6dc694f9af | C09-01 |
| 9 | 5 | 9 | body | d8b99dfa922a3c98 | C09-01 |
| 9 | 6 | 1 | body | 79ac596dcd8c43d2 | C09-02 |
| 9 | 6 | 2 | body | db3b5256af00ce1d | C09-02 |
| 9 | 6 | 3 | body | 753c3a91fdba1772 | C09-02 |
| 9 | 6 | 4 | body | e65d7808f761b804 | C09-02 |
| 9 | 6 | 5 | body | 7fe24a5d921e9e62 | C09-02 |
| 9 | 6 | 6 | body | 16a598e07b6af456 | C09-02 |
| 9 | 6 | 7 | body | 9e7ae94b03dc9bd6 | C09-02 |
| 9 | 6 | 8 | body | 8053c928026dc315 | C09-02 |
| 9 | 6 | 9 | body | c7b545b8408f5a88 | C09-02 |
| 9 | 7 | 1 | body | f8c8b87fa2b980c5 | C09-02 |
| 9 | 7 | 2 | body | 63a68e74162a0f1b | C09-02 |
| 9 | 7 | 3 | body | 34d005fb0f823fcb | C09-02 |
| 9 | 7 | 4 | body | 34911c0ae9270ce5 | C09-02 |
| 9 | 7 | 5 | body | 031bc82b1e449daf | C09-02 |
| 9 | 7 | 6 | body | fa599155bf8031e4 | C09-02 |
| 9 | 7 | 7 | body | 30090f8dd31f9ea1 | C09-02 |
| 9 | 7 | 8 | body | 2c2124054c92b9c8 | C09-02 |
| 9 | 8 | 1 | body | 28c500556e4fe605 | C09-02 |
| 9 | 8 | 2 | body | 3b80c366b846f416 | C09-02 |
| 10 | 1 | 1 | body | d1709680124d8375 | C10-01 |
| 10 | 1 | 2 | body | a97e382f4821ff64 | C10-01 |
| 10 | 1 | 3 | body | 309e1dbeb2612104 | C10-01 |
| 10 | 1 | 4 | body | ff399192eb3df7ee | C10-01 |
| 10 | 2 | 1 | body | 410b4d5415918d29 | C10-01 |
| 10 | 2 | 2 | body | 54b48492534dbea8 | C10-01 |
| 10 | 2 | 3 | body | ecec91d7e3297edb | C10-01 |
| 10 | 2 | 4 | body | acec4f20e70af050 | C10-01 |
| 10 | 2 | 5 | body | 2879378585d14642 | C10-01 |
| 10 | 2 | 6 | body | 80bd982026f3f34f | C10-01 |
| 10 | 2 | 7 | body | a93f4fb904036eab | C10-01 |
| 10 | 2 | 8 | body | c8e86d8719f645c6 | C10-01 |
| 10 | 2 | 9 | body | dfcee12f349bf6c8 | C10-01 |
| 10 | 2 | 10 | body | be38be4247aba1d1 | C10-01 |
| 10 | 2 | 11 | body | 3d8c1cd2165f2255 | C10-01 |
| 10 | 2 | 12 | body | f48a07c8d29187ac | C10-01 |
| 10 | 2 | 13 | body | 7b32e2ee870042dd | C10-01 |
| 10 | 2 | 14 | body | f01c28f2da9fbdb2 | C10-01 |
| 10 | 2 | 15 | body | faa6596066b6e13f | C10-01 |
| 10 | 2 | 16 | body | 39ce52fbda89a425 | C10-01 |
| 10 | 2 | 17 | body | 499e484897398f6f | C10-01 |
| 10 | 2 | 18 | body | d4bcd4943ac4dda1 | C10-01 |
| 10 | 2 | 19 | body | 69392722fc0488b7 | C10-01 |
| 10 | 2 | 20 | body | 1069a1f8cf3f7bef | C10-01 |
| 10 | 2 | 21 | body | 6d27403f7fba512b | C10-01 |
| 10 | 2 | 22 | body | b0633ccfbbc744dc | C10-01 |
| 10 | 2 | 23 | body | eb717353c5a1273f | C10-01 |
| 10 | 2 | 24 | body | da9629130d4b0735 | C10-01 |
| 10 | 3 | 1 | body | 11e1c7fb2007af5d | C10-01 |
| 10 | 3 | 2 | body | 7311af57ba52dde5 | C10-01 |
| 10 | 3 | 3 | caption | 39d8eac3298cf1b9 | C10-01 |
| 10 | 3 | 4 | body | 2b74f236f3bc758d | C10-01 |
| 10 | 3 | 5 | body | 36aa8d465bb3cdcf | C10-01 |
| 10 | 3 | 6 | body | c35b7150626d734d | C10-01 |
| 10 | 3 | 7 | body | 039206fec0bc707c | C10-01 |
| 10 | 3 | 8 | body | d79c3d2077088c4a | C10-01 |
| 10 | 3 | 9 | body | a028410fa235e98f | C10-01 |
| 10 | 3 | 10 | body | 9810c8ed6c145875 | C10-01 |
| 10 | 3 | 11 | body | 712a42fce9d83e78 | C10-01 |
| 10 | 3 | 12 | body | 4c81a5eec765dc2f | C10-01 |
| 10 | 3 | 13 | body | 8c39d1c86d5266ed | C10-01 |
| 10 | 3 | 14 | body | 7e7531b044884050 | C10-01 |
| 10 | 3 | 15 | body | 5e6dc6c5f7abe0d1 | C10-01 |
| 10 | 3 | 16 | body | e13fdc430f270d44 | C10-01 |
| 10 | 3 | 17 | body | 8a9d340c11860f7d | C10-01 |
| 10 | 3 | 18 | body | 82a2a6b40126d1b2 | C10-01 |
| 10 | 3 | 19 | body | ffd221ac4c0428b6 | C10-01 |
| 10 | 3 | 20 | body | c0ea465a5bc25fd8 | C10-01 |
| 10 | 3 | 21 | body | 63d267894d3fd590 | C10-01 |
| 10 | 3 | 22 | body | bd05f8b681081d50 | C10-01 |
| 10 | 4 | 1 | body | 5a59f9acd1484450 | C10-01 |
| 10 | 4 | 2 | body | c893f869e733d2e3 | C10-01 |
| 10 | 4 | 3 | body | ee4f2c814ce7598a | C10-01 |
| 10 | 4 | 4 | body | 631a36e7830a0580 | C10-01 |
| 10 | 4 | 5 | body | 1f031222c4c523e6 | C10-01 |
| 10 | 4 | 6 | body | 933f43357ab5fd60 | C10-01 |
| 10 | 4 | 7 | body | 8eb5263bd62518ef | C10-01 |
| 10 | 4 | 8 | body | 2395d167d48f2d5c | C10-01 |
| 10 | 4 | 9 | body | 6e22e4ff9e311c70 | C10-01 |
| 10 | 4 | 10 | body | 3b7077bd7f1c6d1b | C10-01 |
| 10 | 4 | 11 | body | af06052e666d8a0e | C10-01 |
| 10 | 4 | 12 | body | 941a4e67f718846b | C10-01 |
| 10 | 4 | 13 | body | cbe183f827a1559c | C10-01 |
| 10 | 5 | 1 | body | 53a36db40b66a902 | C10-01 |
| 10 | 5 | 2 | body | ab6ed067a7967050 | C10-01 |
| 10 | 5 | 3 | body | 36a85f9202a87d9d | C10-01 |
| 10 | 5 | 4 | body | ca8b1e0036b6deb1 | C10-01 |
| 10 | 5 | 5 | caption | 70ed133131c93b20 | C10-01 |
| 10 | 5 | 6 | body | 1374ab50a3a93210 | C10-01 |
| 10 | 6 | 1 | body | b2ba66af4601ca3a | C10-02 |
| 10 | 6 | 2 | caption | 2df0aae3af6e86a9 | C10-02 |
| 10 | 6 | 3 | body | 1a3b062adf701869 | C10-02 |
| 10 | 6 | 4 | body | 3f48388c1618fcea | C10-02 |
| 10 | 7 | 1 | body | 868277b932189ce9 | C10-02 |
| 10 | 7 | 2 | body | d500b0ff3c333fab | C10-02 |
| 10 | 7 | 3 | body | c033d60279aeb559 | C10-02 |
| 10 | 7 | 4 | body | 10febbe0a12236bb | C10-02 |
| 10 | 7 | 5 | body | 14207d7ab1c7a965 | C10-02 |
| 10 | 7 | 6 | body | 438a51f4f1993a3b | C10-02 |
| 10 | 8 | 1 | body | ad0e5dfdedef83c4 | C10-02 |
| 10 | 8 | 2 | body | bb305a92ae705377 | C10-02 |
| 10 | 8 | 3 | body | b1a6e31e58cc6332 | C10-02 |
| 10 | 8 | 4 | body | af9319e4e852c93e | C10-02 |
| 10 | 8 | 5 | body | c89798b67cdee38e | C10-02 |
| 10 | 8 | 6 | body | fef03c3d62d37765 | C10-02 |
| 10 | 8 | 7 | body | 7b6ee33981feca6f | C10-02 |
| 10 | 8 | 8 | body | 44cd8351bbec0589 | C10-02 |
| 10 | 8 | 9 | body | 33607c7db18ed5f4 | C10-02 |
| 10 | 8 | 10 | body | a61dafcf0a47c773 | C10-02 |
| 10 | 8 | 11 | body | 869e829e9b67432e | C10-02 |
| 10 | 8 | 12 | body | c3c6c7dd6f32a691 | C10-02 |
| 10 | 8 | 13 | body | 41de61f28c189bfd | C10-02 |
| 10 | 9 | 1 | body | 6edf2fc435de7fd5 | C10-02 |
| 10 | 9 | 2 | body | 503c4432439b60eb | C10-02 |
| 10 | 9 | 3 | body | 97f9cff8757350d4 | C10-02 |
| 10 | 9 | 4 | body | 2939d5878ac52804 | C10-02 |
| 10 | 9 | 5 | body | 353fb0e1b3e6be92 | C10-02 |
| 10 | 9 | 6 | body | c0b3372b6ecdfbf5 | C10-02 |
| 10 | 9 | 7 | body | 288a2967a3ac7021 | C10-02 |
| 10 | 10 | 1 | body | 54bab8665b7082b8 | C10-02 |
| 10 | 10 | 2 | body | 098042925fe4587f | C10-02 |
| 10 | 10 | 3 | body | 947f56d8fed5ffcc | C10-02 |
| 10 | 10 | 4 | body | dcaea4bdfb4837fd | C10-02 |
| 10 | 10 | 5 | body | 01c94b005f6dd9fb | C10-02 |
| 10 | 10 | 6 | body | acf966050b5c1a53 | C10-02 |
| 10 | 10 | 7 | body | 261b4c5acc534877 | C10-02 |
| 10 | 10 | 8 | body | 9db8ebfeaa71ad85 | C10-02 |
| 10 | 11 | 1 | body | 307f308d1198a7b9 | C10-03 |
| 10 | 11 | 2 | body | ddcab7ad62bf96df | C10-03 |
| 10 | 11 | 3 | body | 5a68acf993cebb74 | C10-03 |
| 10 | 11 | 4 | body | c4de4a883bf8538d | C10-03 |
| 10 | 11 | 5 | body | 812dc25e6e38b7ee | C10-03 |
| 10 | 11 | 6 | body | a2af9141eb09f9b5 | C10-03 |
| 10 | 11 | 7 | body | 5da683bedefda601 | C10-03 |
| 10 | 11 | 8 | body | f856f2b4fc28cc05 | C10-03 |
| 10 | 12 | 1 | body | 7517bbe6f4473410 | C10-03 |
| 10 | 12 | 2 | body | 531608e17b7ce29d | C10-03 |
| 10 | 12 | 3 | body | e70dd30c09e5954b | C10-03 |
| 10 | 12 | 4 | body | 8df27c7e73108004 | C10-03 |
| 10 | 12 | 5 | body | 24e41abc26137f18 | C10-03 |
| 10 | 12 | 6 | body | d2ec69064742bd24 | C10-03 |
| 10 | 12 | 7 | body | 71cd786f3f0c7926 | C10-03 |
| 10 | 12 | 8 | body | ff8c7869d6a5f72a | C10-03 |
| 10 | 12 | 9 | body | 6eef88c302f72f10 | C10-03 |
| 10 | 12 | 10 | body | ccdb7e2a112e104d | C10-03 |
| 10 | 12 | 11 | body | f3076692245ca7bd | C10-03 |
| 10 | 12 | 12 | body | ad35249ef74bf3d5 | C10-03 |
| 10 | 12 | 13 | body | cdca3567f821100c | C10-03 |
| 10 | 12 | 14 | body | 036a87146fc0ecb7 | C10-03 |
| 10 | 12 | 15 | body | 4a778ddee04f490c | C10-03 |
| 10 | 13 | 1 | body | 1190a956c1939949 | C10-03 |
| 10 | 13 | 2 | body | f4e90008491deec3 | C10-03 |
| 11 | 1 | 1 | body | ec0a2ed6b1ed46b3 | C11-01 |
| 11 | 1 | 2 | body | e61e9becaa19e7b9 | C11-01 |
| 11 | 1 | 3 | body | d3b8cd07ba29770e | C11-01 |
| 11 | 1 | 4 | body | 019291acdb7cc2e9 | C11-01 |
| 11 | 1 | 5 | body | 9a2c2aca33c4e25e | C11-01 |
| 11 | 2 | 1 | body | 7cb5e85d1c5b1a32 | C11-01 |
| 11 | 2 | 2 | body | 9a4a587e3284d83e | C11-01 |
| 11 | 2 | 3 | body | c6151ca85be2059e | C11-01 |
| 11 | 2 | 4 | body | 2062a4379adcb4b8 | C11-01 |
| 11 | 2 | 5 | body | ba4d43bebb27748d | C11-01 |
| 11 | 2 | 6 | body | 599c3633dc535d85 | C11-01 |
| 11 | 2 | 7 | body | 0cfe47e08851d985 | C11-01 |
| 11 | 2 | 8 | body | 2066c8315e4de3ae | C11-01 |
| 11 | 2 | 9 | body | f5fe20852ae6d955 | C11-01 |
| 11 | 2 | 10 | body | 8726a534155c0d2c | C11-01 |
| 11 | 2 | 11 | body | 8d834ed554ccd5fe | C11-01 |
| 11 | 2 | 12 | body | 0d4d0c40af590ee3 | C11-01 |
| 11 | 2 | 13 | body | 822bad20b9e17309 | C11-01 |
| 11 | 2 | 14 | body | f488498cf931ca81 | C11-01 |
| 11 | 2 | 15 | body | a29ddcc210b2697a | C11-01 |
| 11 | 2 | 16 | body | 2fcca64af1a370a3 | C11-01 |
| 11 | 2 | 17 | body | b7984321c7f3ac1c | C11-01 |
| 11 | 2 | 18 | body | 4982142869d27bea | C11-01 |
| 11 | 2 | 19 | body | 6d178854f38bfb89 | C11-01 |
| 11 | 2 | 20 | body | 6a3361996c98a4a6 | C11-01 |
| 11 | 2 | 21 | body | a4242d2120b742f8 | C11-01 |
| 11 | 2 | 22 | body | 1b5194287a8bc26b | C11-01 |
| 11 | 2 | 23 | body | 5244846d42cbc320 | C11-01 |
| 11 | 2 | 24 | body | f5b5fbb6876838ca | C11-01 |
| 11 | 2 | 25 | body | 31cb9c0b3951cd06 | C11-01 |
| 11 | 2 | 26 | body | 6f640fbd183f25ed | C11-01 |
| 11 | 2 | 27 | body | 51b883792959fcb4 | C11-01 |
| 11 | 2 | 28 | body | 804e6ea14704c6b3 | C11-01 |
| 11 | 2 | 29 | body | a9c9dfee9bdc6358 | C11-01 |
| 11 | 2 | 30 | body | f64050ce770dbc86 | C11-01 |
| 11 | 3 | 1 | body | 58146419aaffb343 | C11-01 |
| 11 | 3 | 2 | body | f40fdd7e04acf75b | C11-01 |
| 11 | 3 | 3 | body | a7cc5966d3ed1202 | C11-01 |
| 11 | 3 | 4 | body | fa75d1987ae776a2 | C11-01 |
| 11 | 3 | 5 | body | 3b72f0c770ab4e7e | C11-01 |
| 11 | 3 | 6 | body | 69a2b57ef3c27585 | C11-01 |
| 11 | 3 | 7 | body | c7925b7184730745 | C11-01 |
| 11 | 3 | 8 | body | f24429a36b9add5c | C11-01 |
| 11 | 3 | 9 | body | 83cc69bdedd57969 | C11-01 |
| 11 | 3 | 10 | body | d604d4769400b36d | C11-01 |
| 11 | 4 | 1 | body | 34f9860729ea5553 | C11-01 |
| 11 | 4 | 2 | body | 001bb5e10f54aed5 | C11-01 |
| 11 | 4 | 3 | body | 9bff2f70d62e9e30 | C11-01 |
| 11 | 4 | 4 | body | 4904a4236a70f768 | C11-01 |
| 11 | 4 | 5 | body | 70a6da381cd79ac6 | C11-01 |
| 11 | 4 | 6 | body | c41a2405a9a81176 | C11-01 |
| 11 | 5 | 1 | body | b9f8b512bfa54d8c | C11-02 |
| 11 | 5 | 2 | body | 972293805928f3b7 | C11-02 |
| 11 | 5 | 3 | body | 17ca60ba02c3e691 | C11-02 |
| 11 | 5 | 4 | body | a27838f41b078bf1 | C11-02 |
| 11 | 5 | 5 | body | 02bcf7d137a55f77 | C11-02 |
| 11 | 5 | 6 | body | 925104323fc6b9b9 | C11-02 |
| 11 | 5 | 7 | body | 04a8c145d0bf8c56 | C11-02 |
| 11 | 5 | 8 | body | bc37b05c4d74dce9 | C11-02 |
| 11 | 5 | 9 | body | c1df2b10c93b8b0f | C11-02 |
| 11 | 5 | 10 | body | e78e5a7b782540ca | C11-02 |
| 11 | 5 | 11 | body | 5e3a8980b4611c23 | C11-02 |
| 11 | 5 | 12 | body | 7f1448c2ff19e60f | C11-02 |
| 11 | 5 | 13 | body | 0bc284fdf45c245d | C11-02 |
| 11 | 5 | 14 | body | ec79fc1050abffbd | C11-02 |
| 11 | 5 | 15 | body | 84a6703ea5743ba7 | C11-02 |
| 11 | 5 | 16 | body | 59f26b7d324318e6 | C11-02 |
| 11 | 5 | 17 | body | 7e9de45ed1b74e59 | C11-02 |
| 11 | 5 | 18 | body | 00f8cb1b1255c3eb | C11-02 |
| 11 | 5 | 19 | body | f9962b33c96872f1 | C11-02 |
| 11 | 5 | 20 | body | 21bd192080c37f00 | C11-02 |
| 11 | 5 | 21 | body | 00376e1edc878004 | C11-02 |
| 11 | 5 | 22 | body | f7322e6cd628a7c1 | C11-02 |
| 11 | 5 | 23 | body | 60b8a38515702953 | C11-02 |
| 11 | 5 | 24 | body | 423fd7da724d6e88 | C11-02 |
| 11 | 5 | 25 | body | c8afc34b541fbb4c | C11-02 |
| 11 | 6 | 1 | body | 9ec84d37ac272dab | C11-01 |
| 11 | 6 | 2 | body | 269ff3fe5409d513 | C11-01 |
| 12 | 1 | 1 | body | 23976b505b3f1bdf | C12-01 |
| 12 | 1 | 2 | body | 1551aeebc9f03217 | C12-01 |
| 12 | 1 | 3 | body | 6ed551a4bc6ac7d1 | C12-01 |
| 12 | 1 | 4 | body | eb2ae317e1f2f2a4 | C12-01 |
| 12 | 1 | 5 | caption | 08d2a89023122ce5 | C12-01 |
| 12 | 1 | 6 | body | 29bc99512f081e6d | C12-01 |
| 12 | 1 | 7 | body | 76f215210719a824 | C12-01 |
| 12 | 1 | 8 | body | 77b7c5168eff2c2c | C12-01 |
| 12 | 1 | 9 | body | 78b1885dca5b50fa | C12-01 |
| 12 | 1 | 10 | body | de1a974ea4c2740a | C12-01 |
| 12 | 1 | 11 | body | ad674f6a1a541d5c | C12-01 |
| 12 | 1 | 12 | body | adb7a1eb16c9cb12 | C12-01 |
| 12 | 2 | 1 | body | ae038f4b696e7fbb | C12-01 |
| 12 | 2 | 2 | body | 12dddf929fbd21fc | C12-01 |
| 12 | 2 | 3 | body | 6b86a2f86f2c415b | C12-01 |
| 12 | 2 | 4 | body | 25f3388518810689 | C12-01 |
| 12 | 2 | 5 | body | 326ba0eaad47f729 | C12-01 |
| 12 | 2 | 6 | body | 7dd42711fdc89b02 | C12-01 |
| 12 | 2 | 7 | body | 810f9c61d3ce7fe4 | C12-01 |
| 12 | 2 | 8 | body | 0ff121165d7d8c83 | C12-01 |
| 12 | 2 | 9 | body | 57358fff380e38f2 | C12-01 |
| 12 | 2 | 10 | body | 1edd714eeff7aa62 | C12-01 |
| 12 | 2 | 11 | body | b7197b63d55f72f4 | C12-01 |
| 12 | 2 | 12 | body | 20a3a493b03f477a | C12-01 |
| 12 | 2 | 13 | body | 9721f4a7cfd3e063 | C12-01 |
| 12 | 2 | 14 | body | 9df29228b17ce7f4 | C12-01 |
| 12 | 2 | 15 | body | 14196c4a74f0e744 | C12-01 |
| 12 | 2 | 16 | body | 817f68f02088d6f5 | C12-01 |
| 12 | 2 | 17 | body | 0779df16b08ce3ea | C12-01 |
| 12 | 2 | 18 | body | 33b96efbeb366abb | C12-01 |
| 12 | 2 | 19 | body | 0b2d4d65621021e2 | C12-01 |
| 12 | 3 | 1 | body | 859c1db6af2a8a7f | C12-01 |
| 12 | 3 | 2 | body | 6ca21fb0096154a8 | C12-01 |
| 12 | 3 | 3 | body | 97e795dc1d803103 | C12-01 |
| 12 | 3 | 4 | body | 184a5c2fcc14edbc | C12-01 |
| 12 | 3 | 5 | body | 9bc3b167f0ab2ada | C12-01 |
| 12 | 3 | 6 | body | 67da976392045666 | C12-01 |
| 12 | 3 | 7 | body | c0dbb91b3ac152b1 | C12-01 |
| 12 | 3 | 8 | body | affc85385903f666 | C12-01 |
| 12 | 3 | 9 | body | 89a92c468879c87d | C12-01 |
| 12 | 3 | 10 | body | cc855c065ea3659c | C12-01 |
| 12 | 3 | 11 | body | c9a62eb9b67f8b19 | C12-01 |
| 12 | 3 | 12 | caption | ce1a4b5b3b13d746 | C12-01 |
| 12 | 3 | 13 | body | f3570c9891c047b4 | C12-01 |
| 12 | 4 | 1 | body | e5b74f2c5379f1ba | C12-01 |
| 12 | 4 | 2 | body | 005d6f6d5ac96d2b | C12-01 |
| 12 | 4 | 3 | body | 66a505e4feae4a99 | C12-01 |
| 12 | 4 | 4 | body | 52722f1ffb3fc40c | C12-01 |
| 12 | 4 | 5 | body | 8b29e4216ae64f57 | C12-01 |
| 12 | 4 | 6 | body | df93cb333f9e44c7 | C12-01 |
| 12 | 4 | 7 | body | 9541daaf32d3b8ba | C12-01 |
| 12 | 4 | 8 | body | 97d92ac28f5a5b27 | C12-01 |
| 12 | 4 | 9 | body | c605fe424683d9b5 | C12-01 |
| 12 | 5 | 1 | body | a488069657c4510a | C12-01 |
| 12 | 5 | 2 | body | ed857dbf9061b86e | C12-01 |
| 12 | 5 | 3 | body | 403513954526ef1b | C12-01 |
| 12 | 5 | 4 | body | eae91aa88ba266e5 | C12-01 |
| 12 | 5 | 5 | body | 7b9229ad12cb5bd9 | C12-01 |
| 12 | 5 | 6 | body | e7a831e9e8798e84 | C12-01 |
| 12 | 5 | 7 | body | 00b04c819c3ac345 | C12-01 |
| 12 | 5 | 8 | body | 9b6809a1083eb5cc | C12-01 |
| 12 | 5 | 9 | body | 2161c92120789e17 | C12-01 |
| 12 | 5 | 10 | body | 46f38df8176bba8d | C12-01 |
| 12 | 5 | 11 | caption | 146ed6f31222a4d4 | C12-01 |
| 12 | 6 | 1 | body | 2f9cac7bc5735eb9 | C12-01 |
| 12 | 6 | 2 | body | ca4528bbdd67e013 | C12-01 |
| 12 | 6 | 3 | body | 8c75c676e174c5ed | C12-01 |
| 12 | 6 | 4 | body | 43a2715fcde053a9 | C12-01 |
| 12 | 6 | 5 | body | 284ac0096b3aafd1 | C12-01 |
| 12 | 6 | 6 | body | 14c1dad22145e4f0 | C12-01 |
| 12 | 6 | 7 | body | 591f5587243ae3a9 | C12-01 |
| 12 | 6 | 8 | body | 545526c031843bd2 | C12-01 |
| 12 | 6 | 9 | caption | c1f95558bc85737e | C12-01 |
| 12 | 6 | 10 | body | 3be5708342a1d7dc | C12-01 |
| 12 | 6 | 11 | body | 2cb2738883790350 | C12-01 |
| 12 | 7 | 1 | body | 54b2508f5d5d929a | C12-02 |
| 12 | 7 | 2 | body | e232f99e877d8ac4 | C12-02 |
| 12 | 7 | 3 | body | b4053662a5b3839f | C12-02 |
| 12 | 7 | 4 | body | 7da179eb2e8ee4d5 | C12-02 |
| 12 | 7 | 5 | body | f0ff9aa30ce2d20d | C12-02 |
| 12 | 7 | 6 | body | 27cc7b2ae18da9b6 | C12-02 |
| 12 | 7 | 7 | body | ff61cb7ae53be1ed | C12-02 |
| 12 | 7 | 8 | body | 664842e452a042db | C12-02 |
| 12 | 7 | 9 | body | 732540cb04a10e6d | C12-02 |
| 12 | 7 | 10 | body | 3141599bd65755f2 | C12-02 |
| 12 | 8 | 1 | body | 88ebb022c358a54a | C12-02 |
| 12 | 8 | 2 | body | 6a6bfb9cddc65685 | C12-02 |
| 12 | 9 | 1 | body | eef7db3fedf3c3d5 | C12-02 |
| 12 | 9 | 2 | caption | d7d4d302d12ce731 | C12-02 |
| 12 | 9 | 3 | body | b3bf6143254bd4e6 | C12-02 |
| 12 | 9 | 4 | body | bd50d9784f81f9c8 | C12-02 |
| 12 | 10 | 1 | body | d5a38272381429c4 | C12-02 |
| 12 | 10 | 2 | body | 51f9b8606d248ae2 | C12-02 |
| 12 | 10 | 3 | body | bcdc112e5c8d29e7 | C12-02 |
| 12 | 11 | 1 | body | fec05de36262d227 | C12-02 |
| 12 | 11 | 2 | body | 5e1acaadd8137676 | C12-02 |
| 12 | 11 | 3 | body | adde5a0f5cfb744f | C12-02 |
| 12 | 11 | 4 | body | 425789f5180eebf7 | C12-02 |
| 12 | 11 | 5 | body | 54b2393cbe73bd45 | C12-02 |
| 12 | 11 | 6 | body | 0c60d752adea1e51 | C12-02 |
| 12 | 11 | 7 | body | 7777b2ded0c66159 | C12-02 |
| 12 | 12 | 1 | body | 424a259ea7899ff9 | C12-03 |
| 12 | 12 | 2 | body | fdff71ef0932fed1 | C12-03 |
| 12 | 12 | 3 | body | e81da6530197ef8e | C12-03 |
| 12 | 12 | 4 | caption | 4d355be23e2f9961 | C12-03 |
| 12 | 12 | 5 | body | a600dd78e0bb164c | C12-03 |
| 12 | 12 | 6 | body | 6c923b5d9e176513 | C12-03 |
| 12 | 12 | 7 | body | a3cafbde30d1f826 | C12-03 |
| 12 | 12 | 8 | body | ea32e0a9df5b9853 | C12-03 |
| 12 | 12 | 9 | body | 10b9a04b91b50abf | C12-03 |
| 12 | 13 | 1 | body | 3f058cafca46845d | C12-03 |
| 12 | 13 | 2 | body | b9e5e26fcb260898 | C12-03 |
| 12 | 14 | 1 | body | 5ab8dd5ae487eaa8 | C12-03 |
| 12 | 14 | 2 | body | fa03d252afafe992 | C12-03 |
| 12 | 14 | 3 | body | e5f474dc91703748 | C12-03 |
| 12 | 14 | 4 | body | 344e89378ffa186c | C12-03 |
| 12 | 14 | 5 | body | 2570845143f6ee01 | C12-03 |
| 12 | 14 | 6 | body | a3a90cc9a479b444 | C12-03 |
| 12 | 14 | 7 | body | d43b4ade8bdd56cf | C12-03 |
| 12 | 14 | 8 | body | f136e56d32bb7e87 | C12-03 |
| 12 | 15 | 1 | body | 2f26374ba1e2e373 | C12-03 |
| 12 | 15 | 2 | body | 5b007d1c311d663d | C12-03 |
| 12 | 15 | 3 | body | a881def449a17f27 | C12-03 |
| 12 | 15 | 4 | body | 989e58cd64a10843 | C12-03 |
| 12 | 15 | 5 | body | d04cc05248acaf93 | C12-03 |
| 12 | 15 | 6 | body | 5899071ba99d072c | C12-03 |
| 12 | 15 | 7 | body | 926290d2fbb74971 | C12-03 |
| 12 | 15 | 8 | body | 3948d0ab451c747d | C12-03 |
| 12 | 16 | 1 | body | 757c0056d90f4e96 | C12-03 |
| 12 | 16 | 2 | body | 168c3c5bca89ac48 | C12-03 |
| 12 | 16 | 3 | body | e95026fd6855e032 | C12-03 |
| 12 | 16 | 4 | body | 2551e3292d979e48 | C12-03 |
| 12 | 16 | 5 | body | e6af23f990511598 | C12-03 |
| 12 | 16 | 6 | body | d23c91e312cad3f8 | C12-03 |
| 12 | 16 | 7 | body | 59ed8864abece928 | C12-03 |
| 12 | 16 | 8 | body | 6b5b99657e163d2d | C12-03 |
| 12 | 16 | 9 | body | 24b748991d168256 | C12-03 |
| 12 | 16 | 10 | body | 562bab863574193b | C12-03 |
| 12 | 16 | 11 | body | 0ae71be9368026cd | C12-03 |
| 12 | 16 | 12 | body | 1eb9d2028e94290c | C12-03 |
| 12 | 16 | 13 | body | 8225dcb47fbd95ff | C12-03 |
| 12 | 16 | 14 | body | e67c142f66631111 | C12-03 |
| 12 | 16 | 15 | body | 90e3f15d3379c524 | C12-03 |
| 12 | 16 | 16 | body | 47a355be1fad28ae | C12-03 |
| 12 | 16 | 17 | body | c2a5b5a277e541b7 | C12-03 |
| 12 | 16 | 18 | body | 7c20d0e8d57e3250 | C12-03 |
| 12 | 16 | 19 | body | 88ed7ebe56d3ef8d | C12-03 |
| 12 | 16 | 20 | body | 454f5454c95af2f9 | C12-03 |
| 12 | 17 | 1 | body | c5a19f0777083025 | C12-04 |
| 12 | 17 | 2 | body | 5a8f284a436a9ba3 | C12-04 |
| 12 | 17 | 3 | body | 7d81acce9f4a4f0a | C12-04 |
| 12 | 17 | 4 | body | c22c22ae9950bd65 | C12-04 |
| 12 | 17 | 5 | caption | 4d9280a2a00dd528 | C12-04 |
| 12 | 17 | 6 | body | bdbfdb54d42cf072 | C12-04 |
| 12 | 17 | 7 | body | 8662487705e0ad87 | C12-04 |
| 12 | 17 | 8 | body | b22114f718c83b44 | C12-04 |
| 12 | 17 | 9 | body | 01902d0eeba0878c | C12-04 |
| 12 | 17 | 10 | body | d86a6daca5df28cd | C12-04 |
| 12 | 17 | 11 | body | ccfb4c2f111e742b | C12-04 |
| 12 | 17 | 12 | body | 661a7b9828c7aea0 | C12-04 |
| 12 | 17 | 13 | body | 099e2732a267e19b | C12-04 |
| 12 | 17 | 14 | body | 304ec74c674e9c9c | C12-04 |
| 12 | 17 | 15 | body | fb266765d347fbfd | C12-04 |
| 12 | 17 | 16 | body | f7899481236b3c86 | C12-04 |
| 12 | 17 | 17 | caption | 7d8c00309643b7fc | C12-04 |
| 12 | 17 | 18 | body | de23615342be3e5e | C12-04 |
| 12 | 17 | 19 | body | 11ceca5b24106080 | C12-04 |
| 12 | 17 | 20 | body | ff8f9de4e75f4ec2 | C12-04 |
| 12 | 17 | 21 | body | e3b95d8199548286 | C12-04 |
| 12 | 17 | 22 | body | 30802961a6a9dc6d | C12-04 |
| 12 | 17 | 23 | body | b235280a6259b432 | C12-04 |
| 12 | 17 | 24 | body | 606a939a248afa13 | C12-04 |
| 12 | 17 | 25 | caption | 4197d61b1f895d0c | C12-04 |
| 12 | 17 | 26 | body | 198ff711e3169426 | C12-04 |
| 12 | 17 | 27 | body | 87c9b275b0a3cd26 | C12-04 |
| 12 | 17 | 28 | body | 785b793a37330d8e | C12-04 |
| 12 | 17 | 29 | body | 214103e860777228 | C12-04 |
| 12 | 17 | 30 | body | e20aef473875cb03 | C12-04 |
| 12 | 17 | 31 | body | ea9cefe278f53708 | C12-04 |
| 12 | 17 | 32 | body | 95e76c0288647772 | C12-04 |
| 12 | 17 | 33 | body | 4902da6155228ff0 | C12-04 |
| 12 | 17 | 34 | body | b98b6c05e1dfd5fb | C12-04 |
| 12 | 17 | 35 | body | fd643ee7c98fe4d3 | C12-04 |
| 12 | 17 | 36 | body | 00ee9f971a63fbf0 | C12-04 |
| 12 | 17 | 37 | body | 1e8f63803c3851c4 | C12-04 |
| 12 | 17 | 38 | body | e1a97c7342f1c1c2 | C12-04 |
| 12 | 17 | 39 | body | 9ad551f81f147c74 | C12-04 |
| 12 | 17 | 40 | body | f72627198c6a3368 | C12-04 |
| 12 | 17 | 41 | body | 7e9b5073652acaf2 | C12-04 |
| 12 | 18 | 1 | body | 93c907415108fcb9 | C12-04 |
| 13 | 1 | 1 | body | 591e4d8427685260 | C13-01 |
| 13 | 1 | 2 | body | a55e354266cae11a | C13-01 |
| 13 | 1 | 3 | body | 24de64389186cb75 | C13-01 |
| 13 | 1 | 4 | body | 459a665df9636ff3 | C13-01 |
| 13 | 1 | 5 | body | 76d9a0fc66802c46 | C13-01 |
| 13 | 1 | 6 | body | 7d9081b44ece21d4 | C13-01 |
| 13 | 1 | 7 | body | cddfcbb5b955d2ae | C13-01 |
| 13 | 1 | 8 | body | 72a1d25ac3af65c9 | C13-01 |
| 13 | 1 | 9 | body | 155ee3458e31b17a | C13-01 |
| 13 | 1 | 10 | body | 89a38daee5e35414 | C13-01 |
| 13 | 1 | 11 | body | 041576d5ca4a9de8 | C13-01 |
| 13 | 1 | 12 | body | c8a8491c2e27e10c | C13-01 |
| 13 | 2 | 1 | body | bda9d8402bf10536 | C13-01 |
| 13 | 2 | 2 | caption | ade46aaccb946f50 | C13-01 |
| 13 | 2 | 3 | body | 077f0b6d9dab61c6 | C13-01 |
| 13 | 2 | 4 | body | 773714703b538681 | C13-01 |
| 13 | 2 | 5 | body | 7894e61648461ae6 | C13-01 |
| 13 | 3 | 1 | body | b8545fb76031d3dc | C13-01 |
| 13 | 3 | 2 | body | 0db9c9809fab99bb | C13-01 |
| 13 | 3 | 3 | body | e44e0b7aa4e432d5 | C13-01 |
| 13 | 3 | 4 | body | 516f6bff075c5621 | C13-01 |
| 13 | 3 | 5 | caption | 32cb9f4d23d9485e | C13-01 |
| 13 | 3 | 6 | table | 6d28a3b47f0e3027 | C13-01 |
| 13 | 4 | 1 | body | a9b0a99e8d5805c7 | C13-02 |
| 13 | 4 | 2 | body | 96dcddc9d70904c1 | C13-02 |
| 13 | 4 | 3 | body | 4e10eca2fab4f86f | C13-02 |
| 13 | 4 | 4 | body | 335138865c0b2f8b | C13-02 |
| 13 | 4 | 5 | body | a190f3df834562f8 | C13-02 |
| 13 | 4 | 6 | body | 99b406ef5b204e6c | C13-02 |
| 13 | 4 | 7 | body | 00ec4933dfaebde0 | C13-02 |
| 13 | 4 | 8 | body | 323b1a937c91ff2f | C13-02 |
| 13 | 4 | 9 | body | 4f1165b781683747 | C13-02 |
| 13 | 4 | 10 | body | 174a7e01b4a04d59 | C13-02 |
| 13 | 4 | 11 | body | 36473a8c232f7282 | C13-02 |
| 13 | 4 | 12 | body | 1d3ca76b110267e8 | C13-02 |
| 13 | 4 | 13 | body | ed06d1eb75729159 | C13-02 |
| 13 | 4 | 14 | body | 35db653cf98409be | C13-02 |
| 13 | 4 | 15 | body | 51916bb14678660e | C13-02 |
| 13 | 4 | 16 | body | 83abe3342ec71caf | C13-02 |
| 13 | 4 | 17 | body | 9aa18a23005d35f4 | C13-02 |
| 13 | 4 | 18 | body | 1b665e41118d5784 | C13-02 |
| 13 | 4 | 19 | body | 5c0c43296b1dbe9d | C13-02 |
| 13 | 5 | 1 | body | 4cdd6e782dd4cd44 | C13-02 |
| 13 | 5 | 2 | body | af6a052537f29936 | C13-02 |
| 13 | 5 | 3 | body | 90a8d9f3321c1399 | C13-02 |
| 13 | 5 | 4 | body | 05772569ac1e07b8 | C13-02 |
| 13 | 5 | 5 | caption | 8c3565719e9258e2 | C13-02 |
| 13 | 5 | 6 | body | 6a7ccd030a558d7d | C13-02 |
| 13 | 5 | 7 | body | 0d36c8403caf4951 | C13-02 |
| 13 | 5 | 8 | body | f79076aefe228854 | C13-02 |
| 13 | 5 | 9 | caption | f687a48e8b205706 | C13-02 |
| 13 | 5 | 10 | body | 78170b92d63d6ed6 | C13-02 |
| 13 | 5 | 11 | body | d087d87d79d987ad | C13-02 |
| 13 | 5 | 12 | body | 1b3574c1e8488761 | C13-02 |
| 13 | 5 | 13 | body | 27b0a6fba3badbd8 | C13-02 |
| 13 | 5 | 14 | body | a434dd12de8e789b | C13-02 |
| 13 | 5 | 15 | body | 8a7683847bb5a55a | C13-02 |
| 14 | 1 | 1 | body | 7371ea4a4ded5010 | C14-01 |
| 14 | 1 | 2 | body | 894954ed4393721b | C14-01 |
| 14 | 1 | 3 | body | 70a32922dbb5b7ad | C14-01 |
| 14 | 1 | 4 | body | bc8e9c6748d7618f | C14-01 |
| 14 | 1 | 5 | body | a46fca360ee14023 | C14-01 |
| 14 | 2 | 1 | body | ed4991e05449bc4b | C14-01 |
| 14 | 2 | 2 | body | a76e262c1063da99 | C14-01 |
| 14 | 2 | 3 | body | 62781a1ad515bce4 | C14-01 |
| 14 | 2 | 4 | body | ede098c4e20360e6 | C14-01 |
| 14 | 2 | 5 | body | 6fc1b59f40e961e4 | C14-01 |
| 14 | 2 | 6 | body | 59a42ef92e65bf9b | C14-01 |
| 14 | 2 | 7 | body | 5d32aa1de4abb6a4 | C14-01 |
| 14 | 2 | 8 | body | 5fa52855a6d35548 | C14-01 |
| 14 | 2 | 9 | body | cc29084123b16af4 | C14-01 |
| 14 | 2 | 10 | body | 7f8713d49ac76906 | C14-01 |
| 14 | 3 | 1 | body | 9299e90c6da3070f | C14-01 |
| 14 | 3 | 2 | caption | 338cb824d19cfac9 | C14-01 |
| 14 | 3 | 3 | body | fdb9dcb466844d35 | C14-01 |
| 14 | 3 | 4 | body | f49a39ac03337e7d | C14-01 |
| 14 | 3 | 5 | body | d93af63e06c30ba2 | C14-01 |
| 14 | 3 | 6 | body | 435207a5ac49894f | C14-01 |
| 14 | 3 | 7 | body | ff198e96863d831f | C14-01 |
| 14 | 3 | 8 | body | 603a5da1c367759d | C14-01 |
| 14 | 3 | 9 | body | 481b622215b0aebc | C14-01 |
| 14 | 3 | 10 | body | 9ed07f4b065ded09 | C14-01 |
| 14 | 3 | 11 | body | ef2f84a77d95839f | C14-01 |
| 14 | 3 | 12 | body | 5ecd6a42ab69954f | C14-01 |
| 14 | 3 | 13 | body | 113a82aa16a46127 | C14-01 |
| 14 | 3 | 14 | body | 65c886a4c32b9f12 | C14-01 |
| 14 | 3 | 15 | caption | c22a70c69cea1241 | C14-01 |
| 14 | 3 | 16 | body | 3624490925158abd | C14-01 |
| 14 | 4 | 1 | body | 4a31b3e097206921 | C14-01 |
| 14 | 4 | 2 | body | d2bc998a145b5d14 | C14-01 |
| 14 | 4 | 3 | body | 9dd0e3340367b086 | C14-01 |
| 14 | 4 | 4 | body | d02dba5c476d2956 | C14-01 |
| 14 | 4 | 5 | body | 048feb6a6f426fe2 | C14-01 |
| 14 | 4 | 6 | body | 69fa7e299f1cbc4b | C14-01 |
| 14 | 4 | 7 | body | 16f1cc41c7221f71 | C14-01 |
| 14 | 4 | 8 | body | 18adf7d891bcab09 | C14-01 |
| 14 | 4 | 9 | body | d24e2d2145cbaf75 | C14-01 |
| 14 | 4 | 10 | body | 567843e430c1b1d0 | C14-01 |
| 14 | 4 | 11 | body | 30834b46dca928b4 | C14-01 |
| 14 | 4 | 12 | body | 7b5daa8340decec3 | C14-01 |
| 14 | 4 | 13 | body | 76fbcc7ba17bcbcc | C14-01 |
| 14 | 4 | 14 | body | c74b5f090dab3181 | C14-01 |
| 14 | 4 | 15 | body | fa6b17f0ea09cca0 | C14-01 |
| 14 | 4 | 16 | body | 846a84eaa912a152 | C14-01 |
| 14 | 4 | 17 | body | ae451cbc3ff7374f | C14-01 |
| 14 | 4 | 18 | body | 460c02a01cc3ef3e | C14-01 |
| 14 | 4 | 19 | body | df34e6d9455d4608 | C14-01 |
| 14 | 4 | 20 | body | c419b70d81e1a43d | C14-01 |
| 14 | 4 | 21 | body | 574ecb57b3f52022 | C14-01 |
| 14 | 4 | 22 | body | 513f5113f09644f4 | C14-01 |
| 14 | 4 | 23 | body | 3820bc3589fedbdc | C14-01 |
| 14 | 4 | 24 | body | e7bc706e11db7b12 | C14-01 |
| 14 | 4 | 25 | body | 9ff07fe6da46a749 | C14-01 |
| 14 | 4 | 26 | body | 83925e9ca93c0286 | C14-01 |
| 14 | 5 | 1 | body | 539a72dfa79546bf | C14-01 |
| 14 | 5 | 2 | body | fdb62f3421328a2a | C14-01 |
| 14 | 5 | 3 | body | e8dbaea8b84be8cf | C14-01 |
| 14 | 5 | 4 | body | 2747e3e125d5df11 | C14-01 |
| 14 | 5 | 5 | body | 8d05eaa832fc9366 | C14-01 |
| 14 | 5 | 6 | body | 5d92ee88b9d56ff1 | C14-01 |
| 14 | 5 | 7 | body | bb1f7472a87d1ff2 | C14-01 |
| 14 | 5 | 8 | body | 84f5d245fe5f3f6a | C14-01 |
| 14 | 5 | 9 | body | 86da9ebd3159fe43 | C14-01 |
| 14 | 6 | 1 | body | 766b963f9c79e2ba | C14-02 |
| 14 | 6 | 2 | body | 41b57b19191af793 | C14-02 |
| 14 | 6 | 3 | body | f9206664f87ef4e5 | C14-02 |
| 14 | 6 | 4 | body | d695d8bb11c8a326 | C14-02 |
| 14 | 6 | 5 | body | a996b4359d5a6fc4 | C14-02 |
| 14 | 6 | 6 | caption | 2a6a8a3ea697d9c8 | C14-02 |
| 14 | 6 | 7 | body | 019cec3e6cac627d | C14-02 |
| 14 | 6 | 8 | body | fcdf979e94ca2114 | C14-02 |
| 14 | 6 | 9 | body | e94bf511f86bffe0 | C14-02 |
| 14 | 7 | 1 | body | 91ba7fba8daed48d | C14-02 |
| 14 | 7 | 2 | body | b3a96fcdb9766828 | C14-02 |
| 14 | 7 | 3 | body | b6b671aff00f2908 | C14-02 |
| 14 | 7 | 4 | body | 6755da92c4f303e4 | C14-02 |
| 14 | 7 | 5 | body | d7be006176dfa22d | C14-02 |
| 14 | 7 | 6 | body | 7dfddf91faca09b6 | C14-02 |
| 14 | 7 | 7 | body | a0e8a7d38cdb3c11 | C14-02 |
| 14 | 7 | 8 | body | e85f81ac91a13ffa | C14-02 |
| 14 | 7 | 9 | body | 355d7ef273d93477 | C14-02 |
| 14 | 7 | 10 | body | 991fcd228fb651a6 | C14-02 |
| 14 | 7 | 11 | body | 8e7c07098ae43c23 | C14-02 |
| 14 | 8 | 1 | body | 25ad55b7032db1f3 | C14-02 |
| 14 | 8 | 2 | body | c249f97ec5a795bf | C14-02 |
| 14 | 8 | 3 | body | d7907446d6f2326d | C14-02 |
| 14 | 8 | 4 | body | 190f91aa7c464601 | C14-02 |
| 14 | 8 | 5 | body | 2fdee373d21c1b42 | C14-02 |
| 14 | 8 | 6 | body | b3f947682813b6f6 | C14-02 |
| 14 | 8 | 7 | body | d2981b1487ab9c64 | C14-02 |
| 14 | 8 | 8 | body | 1b30490165fd61bb | C14-02 |
| 14 | 8 | 9 | body | a26f179831a53aaa | C14-02 |
| 14 | 8 | 10 | body | 293ae34c6925f9b5 | C14-02 |
| 14 | 9 | 1 | body | e6e47fc87fd66922 | C14-02 |
| 14 | 9 | 2 | body | d63bc908cdebc0cd | C14-02 |
| 14 | 9 | 3 | body | 9424cbd207e1ad59 | C14-02 |
| 14 | 9 | 4 | body | 7b32c02f4dab5852 | C14-02 |
| 14 | 9 | 5 | body | 47f56bd3665850ce | C14-02 |
| 14 | 9 | 6 | body | f4fb71c618b616c0 | C14-02 |
| 14 | 9 | 7 | body | 76e1891e1b00de75 | C14-02 |
| 14 | 9 | 8 | body | 2553f469689bb344 | C14-02 |
| 14 | 9 | 9 | body | be09a7caf1f7498b | C14-02 |
| 14 | 9 | 10 | body | b8b131f99bc82654 | C14-02 |
| 14 | 9 | 11 | body | e9649bec2ec108ca | C14-02 |
| 14 | 10 | 1 | body | 7ec6ac5af58c99ab | C14-03 |
| 14 | 10 | 2 | body | 7b7de39eb2adfd41 | C14-03 |
| 14 | 10 | 3 | body | 6f8a8251df35b9ae | C14-03 |
| 14 | 10 | 4 | body | 91a43edb8f6ceb81 | C14-03 |
| 14 | 10 | 5 | body | 7362637a631defb9 | C14-03 |
| 14 | 10 | 6 | body | ecffde7203c296e2 | C14-03 |
| 14 | 10 | 7 | body | 12dc968d732c9df6 | C14-03 |
| 14 | 10 | 8 | body | 43d0b09353e1b302 | C14-03 |
| 14 | 10 | 9 | body | 09374d22a23ac8c2 | C14-03 |
| 14 | 10 | 10 | caption | d7a23a38d378bd44 | C14-03 |
| 14 | 11 | 1 | body | b5413bde53846c50 | C14-03 |
| 14 | 11 | 2 | body | e75209e5e4e979d6 | C14-03 |
| 14 | 11 | 3 | body | 32b691dc1afa4f69 | C14-03 |
| 14 | 11 | 4 | body | 802811f391ec839e | C14-03 |
| 14 | 11 | 5 | body | 78c6636aa0aabfca | C14-03 |
| 14 | 11 | 6 | body | 6ff81b19a205e11f | C14-03 |
| 14 | 11 | 7 | body | 40044f8e9653f677 | C14-03 |
| 14 | 11 | 8 | body | 614389dd20c1e8d0 | C14-03 |
| 14 | 12 | 1 | body | 2899b13ae60e6e93 | C14-03 |
| 14 | 12 | 2 | body | 023b64f64f8b04cd | C14-03 |
| 14 | 12 | 3 | body | 7a9b83b55be75889 | C14-03 |
| 14 | 13 | 1 | body | fff1c8225e2c911e | C14-03 |
| 15 | 1 | 1 | body | bdcafdc2a854094e | C15-01 |
| 15 | 2 | 1 | body | 1d1e149b9c372b65 | C15-01 |
| 15 | 2 | 2 | body | 70149c09e01fa89e | C15-01 |
| 15 | 2 | 3 | body | 459d7e2b0a12a300 | C15-01 |
| 15 | 2 | 4 | body | 9a1887d1a0d16193 | C15-01 |
| 15 | 2 | 5 | body | 3c4369dda38c08e0 | C15-01 |
| 15 | 2 | 6 | body | 329d93bf1cf95d39 | C15-01 |
| 15 | 2 | 7 | body | 3be6c7292fdbdf5d | C15-01 |
| 15 | 2 | 8 | body | 41f16f79f7c39086 | C15-01 |
| 15 | 3 | 1 | body | a5b326d79b0c7050 | C15-01 |
| 15 | 3 | 2 | body | 04b1fd3772f00feb | C15-01 |
| 15 | 3 | 3 | body | b2c77b6499d395e2 | C15-01 |
| 15 | 3 | 4 | caption | 051b31782f78c982 | C15-01 |
| 15 | 3 | 5 | body | 6e642d46321441a3 | C15-01 |
| 15 | 3 | 6 | body | bb74d5265aebefb6 | C15-01 |
| 15 | 4 | 1 | body | 9a9f3e70c91796b8 | C15-01 |
| 15 | 4 | 2 | body | 9e79f4494ea860e1 | C15-01 |
| 15 | 4 | 3 | body | b50e2a6fc10b04c0 | C15-01 |
| 15 | 4 | 4 | body | 822c71db91b9f7af | C15-01 |
| 15 | 4 | 5 | body | 25c8421aac59dfaf | C15-01 |
| 15 | 4 | 6 | body | 152ea8b7c67c0932 | C15-01 |
| 15 | 4 | 7 | body | cf4bebc64ae01a2d | C15-01 |
| 15 | 4 | 8 | body | be1be43944e2e6f6 | C15-01 |
| 15 | 4 | 9 | body | 43aa0a03bf0c7bd5 | C15-01 |
| 15 | 5 | 1 | body | 3c2a6b8ea8f9f8da | C15-01 |
| 15 | 5 | 2 | body | 144e3102ba60038b | C15-01 |
| 15 | 5 | 3 | body | 0592566374e89a45 | C15-01 |
| 15 | 5 | 4 | caption | 9698f6478113b277 | C15-01 |
| 15 | 5 | 5 | body | b53bdec20ae93b16 | C15-01 |
| 15 | 5 | 6 | body | 90bca364f49347b0 | C15-01 |
| 15 | 5 | 7 | caption | 88d16633581be758 | C15-01 |
| 15 | 5 | 8 | body | b6902f02d73a6e84 | C15-01 |
| 15 | 5 | 9 | body | b21ed58824bd5573 | C15-01 |
| 15 | 5 | 10 | body | d8b3032abd2df5f2 | C15-01 |
| 15 | 6 | 1 | body | 5f7e18393a89bd42 | C15-02 |
| 15 | 6 | 2 | body | 2800f5a0129ca566 | C15-02 |
| 15 | 6 | 3 | body | dfe8283acad50046 | C15-02 |
| 15 | 6 | 4 | body | 4d827b118c9f3081 | C15-02 |
| 15 | 6 | 5 | caption | b3db305301d8923e | C15-02 |
| 15 | 6 | 6 | body | bb764a4d8f5cbc59 | C15-02 |
| 15 | 6 | 7 | caption | 18a47a60c1fddec6 | C15-02 |
| 15 | 6 | 8 | body | 88c5b692043df258 | C15-02 |
| 15 | 6 | 9 | body | 718cc9e78900d582 | C15-02 |
| 15 | 6 | 10 | body | ab5b64fb9c0efb91 | C15-02 |
| 15 | 6 | 11 | body | db34ac6fb9001532 | C15-02 |
| 15 | 6 | 12 | body | 49c1971d8baf94f4 | C15-02 |
| 15 | 6 | 13 | body | f7e7623f06550db7 | C15-02 |
| 15 | 6 | 14 | body | b364673a4ea44bc4 | C15-02 |
| 15 | 6 | 15 | caption | e843a494ecb183dd | C15-02 |
| 15 | 6 | 16 | body | bdde997d01f535aa | C15-02 |
| 15 | 6 | 17 | body | 88420522b98849d5 | C15-02 |
| 15 | 6 | 18 | body | 3e8b9866844fcdb2 | C15-02 |
| 15 | 7 | 1 | body | 7a4ae5993ea7bbd6 | C15-03 |
| 15 | 7 | 2 | body | 07fe8d98e103c0d9 | C15-03 |
| 15 | 7 | 3 | caption | 8e1dbc9bb5e8ce98 | C15-03 |
| 15 | 7 | 4 | body | 14015b1265d49801 | C15-03 |
| 15 | 7 | 5 | body | e78962a7689d621b | C15-03 |
| 15 | 7 | 6 | body | a14a2eed9d5dd25a | C15-03 |
| 15 | 7 | 7 | body | d564c1696d431be0 | C15-03 |
| 15 | 7 | 8 | caption | 41f05331e3b520c6 | C15-03 |
| 15 | 7 | 9 | body | 518dc50dfeefd944 | C15-03 |
| 15 | 7 | 10 | body | 27eb850690692360 | C15-03 |
| 15 | 7 | 11 | body | 2653025c7de7cf96 | C15-03 |
| 15 | 7 | 12 | body | 5eac03a1eb340bb4 | C15-03 |
| 16 | 1 | 1 | body | 43195b2b22cdf068 | C16-01 |
| 16 | 1 | 2 | body | 10110ec7956c5b60 | C16-01 |
| 16 | 1 | 3 | body | 9f2b20a1afe6d99e | C16-01 |
| 16 | 1 | 4 | body | 1e51e9a023fa63fc | C16-01 |
| 16 | 1 | 5 | body | 2ac2be1d64efaf14 | C16-01 |
| 16 | 1 | 6 | body | 5d4a77c868716fcd | C16-01 |
| 16 | 1 | 7 | body | b620980703c8a169 | C16-01 |
| 16 | 1 | 8 | body | dfad16d2d65a2d0c | C16-01 |
| 16 | 1 | 9 | body | 8e4791998b986838 | C16-01 |
| 16 | 1 | 10 | body | 0ee1d61958d191db | C16-01 |
| 16 | 1 | 11 | body | cefce8a946415135 | C16-01 |
| 16 | 1 | 12 | body | 5d55f9e82fcf82cb | C16-01 |
| 16 | 1 | 13 | body | 89840fb6bc91e1b4 | C16-01 |
| 16 | 1 | 14 | body | f44d4d2df83005a8 | C16-01 |
| 16 | 1 | 15 | body | 7d3baedd097c941b | C16-01 |
| 16 | 2 | 1 | body | e231215cc462ba9d | C16-01 |
| 16 | 2 | 2 | body | 392835950be2d1ee | C16-01 |
| 16 | 2 | 3 | body | f112524b4f10cd43 | C16-01 |
| 16 | 2 | 4 | body | d7734fa08a9b37ae | C16-01 |
| 16 | 2 | 5 | body | 213fa0bcd0d1d345 | C16-01 |
| 16 | 2 | 6 | caption | 56dc543032933b35 | C16-01 |
| 16 | 2 | 7 | body | 3af4b7cfb4760559 | C16-01 |
| 16 | 3 | 1 | body | cf02655835b09360 | C16-01 |
| 16 | 3 | 2 | body | 51e680497c887953 | C16-01 |
| 16 | 3 | 3 | body | 31a85d07774906f5 | C16-01 |
| 16 | 3 | 4 | body | 0d1170c40b38f24f | C16-01 |
| 16 | 3 | 5 | body | e2c0a6113fded1de | C16-01 |
| 16 | 3 | 6 | body | 11410491c008edfd | C16-01 |
| 16 | 3 | 7 | body | ecac32e77352f1ab | C16-01 |
| 16 | 4 | 1 | body | dcf2912c29abcdbc | C16-01 |
| 16 | 4 | 2 | body | bd03087722d453a9 | C16-01 |
| 16 | 4 | 3 | body | c797df02d22bd030 | C16-01 |
| 16 | 4 | 4 | body | b6252b9f40b73b46 | C16-01 |
| 16 | 4 | 5 | body | 784762e5db916b1e | C16-01 |
| 16 | 4 | 6 | body | 145d126c53a3dacc | C16-01 |
| 16 | 4 | 7 | body | caa3b2f8d5fcafde | C16-01 |
| 16 | 4 | 8 | body | 0527ab181534a657 | C16-01 |
| 16 | 5 | 1 | body | 49627580cd1b0ee9 | C16-02 |
| 16 | 5 | 2 | body | e37c10b15ea5f637 | C16-02 |
| 16 | 5 | 3 | body | 423e752ca251d7b2 | C16-02 |
| 16 | 5 | 4 | body | e0a1ad6f49bbf908 | C16-02 |
| 16 | 5 | 5 | body | bc86342fd004957a | C16-02 |
| 16 | 5 | 6 | body | 4fdff1f1d6a3da76 | C16-02 |
| 16 | 5 | 7 | body | c0fea49a931ca26c | C16-02 |
| 16 | 5 | 8 | body | b3736afe98579788 | C16-02 |
| 16 | 5 | 9 | body | 4d4575d430154dff | C16-02 |
| 16 | 5 | 10 | body | 2dce2eb15dc7f38f | C16-02 |
| 16 | 5 | 11 | body | fff10f1a5787b49f | C16-02 |
| 16 | 5 | 12 | body | 57c8cb241dda254e | C16-02 |
| 16 | 5 | 13 | body | c19fd6c39c3abf5d | C16-02 |
| 16 | 5 | 14 | body | ab7d070bbffc37f2 | C16-02 |
| 16 | 5 | 15 | body | 896e600bd543e21c | C16-02 |
| 16 | 5 | 16 | body | ab1c819e773173f7 | C16-02 |
| 16 | 5 | 17 | body | 521b42c865164544 | C16-02 |
| 16 | 5 | 18 | body | ba075800380759f1 | C16-02 |
| 16 | 5 | 19 | body | 37db93ac251f2342 | C16-02 |
| 16 | 5 | 20 | body | 47c6d907f152934f | C16-02 |
| 16 | 5 | 21 | body | 46accda2b6b608fb | C16-02 |
| 16 | 5 | 22 | caption | a19977db8b5fef0e | C16-02 |
| 16 | 5 | 23 | body | 6a8762b967f4303c | C16-02 |
| 16 | 5 | 24 | body | e52ebe1a2dc65dc1 | C16-02 |
| 16 | 5 | 25 | body | 297e166c4b9e24c0 | C16-02 |
| 16 | 5 | 26 | body | b8799f7dfd0d3c19 | C16-02 |
| 16 | 5 | 27 | body | 45c00cac1e3dc839 | C16-02 |
| 16 | 6 | 1 | body | 6a0105be2b6eed1c | C16-02 |
| 16 | 6 | 2 | body | 9330e18f6b2ec6d6 | C16-02 |
| 16 | 6 | 3 | body | 8f373495fe206cbb | C16-02 |
| 16 | 6 | 4 | body | 008c7e4473591242 | C16-02 |
| 16 | 6 | 5 | body | 9ceac84dbe8feb86 | C16-02 |
| 16 | 6 | 6 | body | 4accec32bfafdcab | C16-02 |
| 16 | 6 | 7 | body | 325e1dbdcba0b381 | C16-02 |
| 16 | 6 | 8 | body | 58e29aff6d834946 | C16-02 |
| 16 | 6 | 9 | body | 7cbe56cfb6c091cb | C16-02 |
| 16 | 6 | 10 | body | 9287b86875795c78 | C16-02 |
| 16 | 6 | 11 | caption | 2951fe5b601ae318 | C16-02 |
| 16 | 6 | 12 | body | dec049333b5a270d | C16-02 |
| 16 | 6 | 13 | body | 0f42a156a2418130 | C16-02 |
| 16 | 6 | 14 | body | 113885a2d27485f7 | C16-02 |
| 16 | 6 | 15 | body | 85a9fa705291f8b7 | C16-02 |
| 16 | 6 | 16 | body | 12a0838afd64f505 | C16-02 |
| 17 | 1 | 1 | body | 33cf88761edc4585 | C17-01 |
| 17 | 1 | 2 | body | 562b8ed1ba57e6e7 | C17-01 |
| 17 | 1 | 3 | body | ddced1b8bf87aee8 | C17-01 |
| 17 | 2 | 1 | body | 8f80dd5afc734136 | C17-01 |
| 17 | 2 | 2 | body | 4e56c44bf1de77e6 | C17-01 |
| 17 | 2 | 3 | body | c6c5dec228fb1f6f | C17-01 |
| 17 | 2 | 4 | body | 189f797c4646ddb0 | C17-01 |
| 17 | 2 | 5 | body | 8c08f15a56bd07c0 | C17-01 |
| 17 | 2 | 6 | body | d40666b580b974b5 | C17-01 |
| 17 | 2 | 7 | body | 1927edfd7e50282f | C17-01 |
| 17 | 2 | 8 | body | 5b61ba318cd63933 | C17-01 |
| 17 | 2 | 9 | body | e62d80fc31e3de0d | C17-01 |
| 17 | 3 | 1 | body | 3a3b448f1ceb1be1 | C17-01 |
| 17 | 3 | 2 | body | c2fa09e18ff5d15d | C17-01 |
| 17 | 3 | 3 | body | 7d8ebf6aaf011261 | C17-01 |
| 17 | 3 | 4 | body | 86ef0986e7f75c47 | C17-01 |
| 17 | 3 | 5 | body | 8d16fe9d169a49c3 | C17-01 |
| 17 | 4 | 1 | body | 74b4189ffa73814f | C17-01 |
| 17 | 4 | 2 | body | b87560ff0874bede | C17-01 |
| 17 | 4 | 3 | body | ce79dfe6af2d0d8e | C17-01 |
| 17 | 4 | 4 | body | 53ccbd3ecfc21caa | C17-01 |
| 17 | 4 | 5 | body | 650e108d1d9cf3aa | C17-01 |
| 17 | 4 | 6 | body | 4c35c64dd69a3ab7 | C17-01 |
| 17 | 4 | 7 | body | 0ee0510e9a384e19 | C17-01 |
| 17 | 5 | 1 | body | d83765d0c725ac36 | C17-01 |
| 17 | 5 | 2 | body | 45780d57d2fd3469 | C17-01 |
| 17 | 5 | 3 | body | dd8e33e45b5bf98e | C17-01 |
| 17 | 5 | 4 | body | 94df513c2edaf9fc | C17-01 |
| 17 | 6 | 1 | body | 624444b341732f6b | C17-01 |
| 17 | 6 | 2 | body | 894c4b48ce1b406f | C17-01 |
| 17 | 6 | 3 | body | fec41582a4caa0af | C17-01 |
| 17 | 6 | 4 | body | e5b4d1a0f1b02391 | C17-01 |
| 17 | 6 | 5 | body | 8820efd4cb4f3edf | C17-01 |
| 17 | 7 | 1 | body | 4c7d352dee9288c1 | C17-02 |
| 17 | 7 | 2 | body | cbbc4727d6b9c27e | C17-02 |
| 17 | 7 | 3 | body | 7e49ed69b97a9d77 | C17-02 |
| 17 | 7 | 4 | body | 2fb472a72ac15b5c | C17-02 |
| 17 | 7 | 5 | body | a999ab4832d4bf6b | C17-02 |
| 17 | 7 | 6 | body | 5071c6e71fd89bf9 | C17-02 |
| 17 | 7 | 7 | body | e33173c2163acd45 | C17-02 |
| 17 | 7 | 8 | body | 16ee99fecc4013be | C17-02 |
| 17 | 7 | 9 | body | 964ba3d0700a5b19 | C17-02 |
| 17 | 7 | 10 | body | 8a0d3c778d2209fc | C17-02 |
| 17 | 7 | 11 | body | c1cc2e39e961d51f | C17-02 |
| 17 | 7 | 12 | body | d81fd632527489c7 | C17-02 |
| 17 | 7 | 13 | body | 92c451d18a931768 | C17-02 |
| 17 | 7 | 14 | body | c1da49451532e1fa | C17-02 |
| 17 | 7 | 15 | body | 5ffd2e7f324249db | C17-02 |
| 17 | 7 | 16 | body | 4b55b9880ebc1f1e | C17-02 |
| 17 | 7 | 17 | body | 092337fa12536ea9 | C17-02 |
| 18 | 1 | 1 | body | 1a0710080e88326a | C18-01 |
| 18 | 1 | 2 | body | b69a948efff5a149 | C18-01 |
| 18 | 2 | 1 | body | aa0b03215250a1d2 | C18-01 |
| 18 | 2 | 2 | body | 22e2984f2bd9e7d7 | C18-01 |
| 18 | 2 | 3 | body | 41ce24a335035672 | C18-01 |
| 18 | 2 | 4 | caption | fc31cfbaa2f8962c | C18-01 |
| 18 | 2 | 5 | body | 4504a68ddf98de4c | C18-01 |
| 18 | 2 | 6 | body | b494ad6bda789311 | C18-01 |
| 18 | 2 | 7 | body | 008698f46cace792 | C18-01 |
| 18 | 2 | 8 | body | 82988f0e8605bbdf | C18-01 |
| 18 | 2 | 9 | body | 074749106f89c4a8 | C18-01 |
| 18 | 2 | 10 | body | 168dff2a2de2d296 | C18-01 |
| 18 | 2 | 11 | body | 0848e3d55d05a7ef | C18-01 |
| 18 | 2 | 12 | body | 50718da89313e7aa | C18-01 |
| 18 | 3 | 1 | body | cd7a4459c7c93bc4 | C18-01 |
| 18 | 3 | 2 | body | 9875c82b30e40d7a | C18-01 |
| 18 | 3 | 3 | body | badd7fb2f1ee011b | C18-01 |
| 18 | 3 | 4 | body | 57d1e35dcc6a7a4c | C18-01 |
| 18 | 3 | 5 | body | 7b7307982a245f85 | C18-01 |
| 18 | 3 | 6 | body | d013edb92456c2f8 | C18-01 |
| 18 | 3 | 7 | body | ca1a04fcb5596d55 | C18-01 |
| 18 | 4 | 1 | body | 31f4140df920ad09 | C18-01 |
| 18 | 4 | 2 | body | e5a4f1e476c43592 | C18-01 |
| 18 | 4 | 3 | body | 93dd208455f72045 | C18-01 |
| 18 | 4 | 4 | body | e8eb7d028ce1f4b2 | C18-01 |
| 18 | 4 | 5 | body | 38581340bb185ee2 | C18-01 |
| 18 | 4 | 6 | body | 37fe278bfb46af47 | C18-01 |
| 18 | 4 | 7 | body | 8cb2dd471c66e0ef | C18-01 |
| 18 | 4 | 8 | body | f9e1572a927ec986 | C18-01 |
| 18 | 4 | 9 | body | 719e8bfcc38c6ff5 | C18-01 |
| 18 | 4 | 10 | body | f1ae026ab720c0a0 | C18-01 |
| 18 | 5 | 1 | body | c2ae1b75881c773d | C18-02 |
| 18 | 5 | 2 | body | 891eb572c00506b4 | C18-02 |
| 18 | 5 | 3 | body | fff1df4533296b6c | C18-02 |
| 18 | 5 | 4 | body | 4c2d5d032a94fe16 | C18-02 |
| 18 | 5 | 5 | body | 7a601a157bd87f62 | C18-02 |
| 18 | 5 | 6 | body | f4d0580e9deda890 | C18-02 |
| 18 | 5 | 7 | body | 88aab4e7d2cfe5e6 | C18-02 |
| 18 | 5 | 8 | body | ba19642908c1eb41 | C18-02 |
| 18 | 5 | 9 | body | 7b42e4813e2b459e | C18-02 |
| 18 | 5 | 10 | body | 4f0637311ca5da40 | C18-02 |
| 18 | 5 | 11 | body | 308f0800d0c9614b | C18-02 |
| 18 | 5 | 12 | body | c6417aed4c7f8d72 | C18-02 |
| 18 | 5 | 13 | body | 14a9bf4799f99060 | C18-02 |
| 18 | 5 | 14 | body | 70c9fa0be866f40b | C18-02 |
| 18 | 5 | 15 | body | f32ee6e3fc298a81 | C18-02 |
| 18 | 5 | 16 | body | c3448442821e27f3 | C18-02 |
| 18 | 5 | 17 | body | bbd13fd81cca4376 | C18-02 |
| 18 | 5 | 18 | body | 331cc33873d9dec1 | C18-02 |
| 18 | 5 | 19 | body | 60e34afc716ab16d | C18-02 |
| 18 | 6 | 1 | body | e551f248b029a266 | C18-01 |
| 18 | 6 | 2 | body | 6b87ed5dc43b8a89 | C18-01 |
| 18 | 6 | 3 | body | 686b8d8022876d6c | C18-01 |
| 18 | 6 | 4 | body | 40da1b70a807ce14 | C18-01 |
| 18 | 7 | 1 | body | 8b20df5c3844dc5b | C18-01 |
| 18 | 7 | 2 | body | fc1cf2aba52bff3c | C18-01 |
| 18 | 7 | 3 | body | 259ec8848a720e11 | C18-01 |
| 18 | 7 | 4 | body | ea2deaed8b44a4b1 | C18-01 |
| 18 | 7 | 5 | body | 8ad7a98dd969a3fd | C18-01 |
| 18 | 7 | 6 | body | 77116a2e5339ec25 | C18-01 |
| 18 | 7 | 7 | body | 88e2046623ee367e | C18-01 |
| 18 | 7 | 8 | body | 8c4c5cb64a9b2f68 | C18-01 |
| 18 | 7 | 9 | body | b5ec228c085a030b | C18-01 |
| 18 | 7 | 10 | body | 1ea8712cbce04282 | C18-01 |
| 18 | 7 | 11 | body | 186ff1a1da26eacb | C18-01 |
| 18 | 7 | 12 | body | 1599f62160c1badf | C18-01 |
| 18 | 7 | 13 | body | 2a6cbc40f4978aa3 | C18-01 |
| 18 | 7 | 14 | body | 9bc2c77fe45eab4b | C18-01 |
| 18 | 7 | 15 | body | ae970d4a4211ba06 | C18-01 |
| 18 | 7 | 16 | body | ad529e1c5be9dd9f | C18-01 |
| 18 | 8 | 1 | body | 509116b4f89256b6 | C18-01 |
| 18 | 8 | 2 | body | 70a7fae3af4bc5b1 | C18-01 |
| 18 | 8 | 3 | body | 9077b9055d38e9f4 | C18-01 |
| 18 | 8 | 4 | body | f7f6792a57e001cb | C18-01 |
| 18 | 8 | 5 | body | f9fbe0777a872fa2 | C18-01 |
| 18 | 8 | 6 | body | dd5776fd157d5f5c | C18-01 |
| 18 | 8 | 7 | body | 7ec04cbf56a7e489 | C18-01 |
| 18 | 8 | 8 | caption | fb38a387bbe96be2 | C18-01 |
| 18 | 8 | 9 | body | dd810b5d71fc3391 | C18-01 |
| 18 | 8 | 10 | body | 9517e0de69397aa2 | C18-01 |
| 18 | 8 | 11 | body | 31346b4bef3e2bc5 | C18-01 |
| 18 | 8 | 12 | body | d7405757308d6b81 | C18-01 |
| 18 | 8 | 13 | body | 659e64aeccca62e8 | C18-01 |
| 18 | 8 | 14 | body | 7237089b7f8f7e10 | C18-01 |
| 18 | 9 | 1 | body | 05525d4e3636d7d4 | C18-03 |
| 18 | 9 | 2 | body | 8cc9231ac4d5b90b | C18-03 |
| 18 | 9 | 3 | body | cecab95559452aba | C18-03 |
| 18 | 9 | 4 | body | 69d75c440d1ebae9 | C18-03 |
| 18 | 9 | 5 | body | a4b3d2542bbc902d | C18-03 |
| 18 | 9 | 6 | body | e620088b9898adf5 | C18-03 |
| 18 | 9 | 7 | body | d6bdcc85249c4784 | C18-03 |
| 18 | 9 | 8 | body | 0165a8e024aaa665 | C18-03 |
| 18 | 9 | 9 | body | 025c52e0fbf99c74 | C18-03 |
| 18 | 10 | 1 | body | 845bd82b46b9eed0 | C18-03 |
| 18 | 10 | 2 | body | 244f9fae9f16f286 | C18-03 |
| 18 | 10 | 3 | body | 94c9b72d0554885b | C18-03 |
| 18 | 10 | 4 | body | 84601f75c0765f8a | C18-03 |
| 18 | 10 | 5 | body | 22168b3797069208 | C18-03 |
| 18 | 10 | 6 | body | 61cb578b835a595f | C18-03 |
| 18 | 10 | 7 | body | 2375fbdbdc84612b | C18-03 |
| 18 | 10 | 8 | body | 32e4701c4b4f237f | C18-03 |
| 18 | 10 | 9 | body | 45e2acc0e8892610 | C18-03 |
| 18 | 10 | 10 | body | 0df1ca1775413811 | C18-03 |
| 18 | 10 | 11 | body | 58f412ae55cf8d0d | C18-03 |
| 18 | 10 | 12 | body | 6ea7303c52eee288 | C18-03 |
| 18 | 10 | 13 | body | 5a68360a4904476c | C18-03 |
| 18 | 10 | 14 | body | 38d7e0c293771ac2 | C18-03 |
| 18 | 10 | 15 | body | 832d505f8264fe3f | C18-03 |
| 18 | 10 | 16 | body | 7d9f2924e1c3518c | C18-03 |
| 18 | 10 | 17 | body | 03307e76c7a68ecb | C18-03 |
| 18 | 11 | 1 | body | c81fca7ff97bd38c | C18-03 |
| 18 | 11 | 2 | body | 18764ca1769a296c | C18-03 |
| 18 | 11 | 3 | body | c795c53085b9e5d3 | C18-03 |
| 18 | 11 | 4 | body | eb405c183ae9668e | C18-03 |
| 18 | 11 | 5 | body | 8c60e7b46bf8fd28 | C18-03 |
| 18 | 11 | 6 | body | f9633ce2dfdf7d52 | C18-03 |
| 18 | 11 | 7 | body | 75cd7a2b52f363d2 | C18-03 |
| 18 | 11 | 8 | body | 04a81f2ad1bbdf6e | C18-03 |
| 18 | 11 | 9 | body | 01c909acf719072c | C18-03 |
| 18 | 12 | 1 | body | ebc9dd3cb9ebedeb | C18-03 |
| 18 | 12 | 2 | body | 7ccb044804e1c305 | C18-03 |
| 18 | 12 | 3 | body | adce0577b4f0c984 | C18-03 |
| 18 | 12 | 4 | body | 3687be91144f94be | C18-03 |
| 19 | 1 | 1 | body | 478ad25efbe57bfb | C19-01 |
| 19 | 1 | 2 | body | a0ef3ccf10286fb9 | C19-01 |
| 19 | 1 | 3 | body | d7c408f8f16894cb | C19-01 |
| 19 | 2 | 1 | body | cff2ccf7c1d87601 | C19-01 |
| 19 | 2 | 2 | body | 2717015cdb48aa44 | C19-01 |
| 19 | 2 | 3 | body | 5b5d6581215bf53a | C19-01 |
| 19 | 2 | 4 | body | f179d1270fe1ab56 | C19-01 |
| 19 | 2 | 5 | body | 86cf6a7750394408 | C19-01 |
| 19 | 2 | 6 | body | 17d89d02286f90a7 | C19-01 |
| 19 | 2 | 7 | body | 44494628c6acca86 | C19-01 |
| 19 | 2 | 8 | body | 924cf10ee7480c65 | C19-01 |
| 19 | 2 | 9 | body | 8a648ed3b95f3c01 | C19-01 |
| 19 | 3 | 1 | body | 40e03333ae5e2267 | C19-01 |
| 19 | 3 | 2 | body | 45370c7b1a878425 | C19-01 |
| 19 | 3 | 3 | body | 2c25f2e8718a4dd7 | C19-01 |
| 19 | 3 | 4 | body | b185196c2df5c970 | C19-01 |
| 19 | 3 | 5 | body | d68941ee13dbabcc | C19-01 |
| 19 | 3 | 6 | body | b868a889b7bbe277 | C19-01 |
| 19 | 3 | 7 | body | e7c27aa56438409f | C19-01 |
| 19 | 4 | 1 | body | 86cc8e115e2a3c5f | C19-01 |
| 19 | 4 | 2 | body | de46b55b483cb438 | C19-01 |
| 19 | 4 | 3 | body | 1366392fa899a6d0 | C19-01 |
| 19 | 4 | 4 | body | 63fb20e67f1515fc | C19-01 |
| 19 | 4 | 5 | body | 21cc2e3b8c56992d | C19-01 |
| 19 | 4 | 6 | body | c1f28d34beac1ebd | C19-01 |
| 19 | 4 | 7 | body | 23e0c4002cca7cd2 | C19-01 |
| 19 | 4 | 8 | body | 7801f21c81f7bc3e | C19-01 |
| 19 | 4 | 9 | body | d2fca0cd813462e4 | C19-01 |
| 19 | 4 | 10 | body | f1f230035eb34883 | C19-01 |
| 19 | 4 | 11 | body | afd49993c905dbfc | C19-01 |
| 19 | 4 | 12 | body | 1250bd10fc54996a | C19-01 |
| 19 | 4 | 13 | body | 788166cc21eed5eb | C19-01 |
| 19 | 4 | 14 | body | 799a87a63ca40778 | C19-01 |
| 19 | 4 | 15 | body | 2cec0fe22dc5dd40 | C19-01 |
| 19 | 4 | 16 | body | e08b695f3b3de0fb | C19-01 |
| 19 | 4 | 17 | body | 1cdca7683515682c | C19-01 |
| 19 | 4 | 18 | body | 37a2a03a5a482bd0 | C19-01 |
| 19 | 4 | 19 | body | 2b1c0b797c13b3b7 | C19-01 |
| 19 | 4 | 20 | body | c782d457e3764df3 | C19-01 |
| 19 | 4 | 21 | body | 951e28ad6909997c | C19-01 |
| 19 | 4 | 22 | body | 0dd661f78e5d118e | C19-01 |
| 19 | 4 | 23 | body | a303c99b0813950e | C19-01 |
| 19 | 4 | 24 | body | 6d79aba05aa4e1c6 | C19-01 |
| 19 | 5 | 1 | body | 21793cc432f4d33d | C19-01 |
| 19 | 5 | 2 | body | 44288c7898b7bdb1 | C19-01 |
| 19 | 5 | 3 | body | e3e2a086beefb84b | C19-01 |
| 19 | 5 | 4 | body | acdbaf0b208b36e6 | C19-01 |
| 19 | 5 | 5 | body | 58b2a7712a997870 | C19-01 |
| 19 | 5 | 6 | body | ff317f7bfe4a3ec4 | C19-01 |
| 19 | 5 | 7 | body | 009aa710767fdebc | C19-01 |
| 19 | 5 | 8 | body | 1f2044cede966910 | C19-01 |
| 19 | 5 | 9 | body | 0b7c02eb6f02e746 | C19-01 |
| 19 | 5 | 10 | body | 7e5649cd0ae2cf00 | C19-01 |
| 19 | 5 | 11 | body | 1d47c26ab9c5f4f6 | C19-01 |
| 19 | 5 | 12 | body | 0fb5b6924cf3b807 | C19-01 |
| 19 | 5 | 13 | body | 51d702ec1e898a0c | C19-01 |
| 19 | 5 | 14 | body | 1415204b758ae687 | C19-01 |
| 19 | 6 | 1 | body | 92a12f7da305cbb9 | C19-02 |
| 19 | 6 | 2 | body | 7e3d869954afd5c6 | C19-02 |
| 19 | 6 | 3 | body | f0e08dc877506c0c | C19-02 |
| 19 | 6 | 4 | body | 81fc66a84fcff7f3 | C19-02 |
| 19 | 6 | 5 | body | 598f7e66ea17c505 | C19-02 |
| 19 | 6 | 6 | body | ae3e884dd4920705 | C19-02 |
| 19 | 6 | 7 | body | bc053c1e278a6057 | C19-02 |
| 19 | 6 | 8 | body | 1322df86cc3b052f | C19-02 |
| 19 | 7 | 1 | body | 83eae21b1a498c28 | C19-02 |
| 19 | 7 | 2 | body | 0359fb0758d1c5d4 | C19-02 |
| 19 | 7 | 3 | body | 7f6ba41788366926 | C19-02 |
| 19 | 7 | 4 | body | c533743f630e4177 | C19-02 |
| 19 | 7 | 5 | body | e80b3659023a96bd | C19-02 |
| 19 | 8 | 1 | body | 5a539b63d0650dac | C19-02 |
| 19 | 8 | 2 | body | c04b39fcc815dcb5 | C19-02 |
| 19 | 8 | 3 | body | fb2952baef166073 | C19-02 |
| 19 | 8 | 4 | body | 4379742c095660bb | C19-02 |
| 19 | 8 | 5 | body | 2b32c544a322d1cd | C19-02 |
| 19 | 8 | 6 | body | d768f8f455fed60c | C19-02 |
| 19 | 8 | 7 | body | 31cadabae05d53e0 | C19-02 |
| 19 | 9 | 1 | body | 072a0f8602c4ce74 | C19-02 |
| 19 | 9 | 2 | body | 95d36e54cda1e156 | C19-02 |
| 19 | 9 | 3 | body | 36271b8e38625b5b | C19-02 |
| 19 | 9 | 4 | body | 2bf8db867665f8ec | C19-02 |
| 19 | 9 | 5 | body | a6a4fe4712ea9ad1 | C19-02 |
| 19 | 9 | 6 | body | ace5e5100b3ec51e | C19-02 |
| 19 | 9 | 7 | body | 5fc5a972fb4462d0 | C19-02 |
| 19 | 9 | 8 | body | d2d6786a7a7cefe1 | C19-02 |
| 19 | 9 | 9 | body | c84ebf7d77240972 | C19-02 |
| 19 | 9 | 10 | body | e822d663c6c813e0 | C19-02 |
| 19 | 9 | 11 | body | d9b2f9b809e509c0 | C19-02 |
| 19 | 9 | 12 | body | 43caa58cb2122cbb | C19-02 |
| 19 | 9 | 13 | body | 9021ceedc87fc268 | C19-02 |
| 19 | 9 | 14 | body | cf4b6a3d36a38393 | C19-02 |
| 19 | 9 | 15 | body | 0dff375a6071ef18 | C19-02 |
| 19 | 10 | 1 | body | 078db8bfa9a82fe1 | C19-03 |
| 19 | 10 | 2 | body | 79ee7bc097eaf5d8 | C19-03 |
| 19 | 10 | 3 | body | 1ea287b831edcf93 | C19-03 |
| 19 | 10 | 4 | body | a45a6173af3279c7 | C19-03 |
| 19 | 10 | 5 | body | 5f5d753cb34cced9 | C19-03 |
| 19 | 10 | 6 | body | de32dad781c27fb1 | C19-03 |
| 19 | 10 | 7 | body | 57af75f1f1f50762 | C19-03 |
| 19 | 10 | 8 | body | 2f6c9f1476146c98 | C19-03 |
| 19 | 10 | 9 | body | 37655f373abb08a8 | C19-03 |
| 19 | 10 | 10 | body | b79df9641d336e5e | C19-03 |
| 19 | 10 | 11 | body | b4439c9a97b0f452 | C19-03 |
| 19 | 10 | 12 | body | 08bf6626a23f56fb | C19-03 |
| 19 | 10 | 13 | body | 6236b0a9c1159915 | C19-03 |
| 19 | 10 | 14 | body | 0af04a54d383d7f1 | C19-03 |
| 19 | 10 | 15 | body | 43b004a153f99661 | C19-03 |
| 19 | 10 | 16 | body | 21bb9fd05999dbb5 | C19-03 |
| 20 | 1 | 1 | body | a7d8f0c9c42e7499 | C20-01 |
| 20 | 1 | 2 | body | 1525959314a1a3e5 | C20-01 |
| 20 | 2 | 1 | body | 4fa27deaaf835cf5 | C20-01 |
| 20 | 2 | 2 | body | c2e5752cddb81cc5 | C20-01 |
| 20 | 2 | 3 | body | 8c1dbb2a6e4c3385 | C20-01 |
| 20 | 2 | 4 | body | 8199ed09f692ffee | C20-01 |
| 20 | 2 | 5 | body | a976aca87ae7d9d8 | C20-01 |
| 20 | 2 | 6 | body | 4fc525a5575e46b3 | C20-01 |
| 20 | 2 | 7 | body | ce429ffa723bf907 | C20-01 |
| 20 | 2 | 8 | body | 40231076aa697201 | C20-01 |
| 20 | 2 | 9 | body | 160be6fd84c3e080 | C20-01 |
| 20 | 2 | 10 | body | ffd035d789444008 | C20-01 |
| 20 | 3 | 1 | body | 434c354c4967cfb4 | C20-01 |
| 20 | 3 | 2 | body | 00a896a6f8dea650 | C20-01 |
| 20 | 3 | 3 | body | 2662e964371a52c8 | C20-01 |
| 20 | 3 | 4 | body | bf29059f25ecb2e0 | C20-01 |
| 20 | 3 | 5 | body | 328df5dd1ff86105 | C20-01 |
| 20 | 3 | 6 | body | 7b546ef801568342 | C20-01 |
| 20 | 3 | 7 | body | 911e466185bf669a | C20-01 |
| 20 | 3 | 8 | body | 883e0bad6fb6e2ff | C20-01 |
| 20 | 3 | 9 | body | 201ec495227faa46 | C20-01 |
| 20 | 3 | 10 | body | f155585e7d73786d | C20-01 |
| 20 | 4 | 1 | body | 3498ede811c20291 | C20-01 |
| 20 | 4 | 2 | body | 1cf9044c3dc0d041 | C20-01 |
| 20 | 4 | 3 | body | 8c991ec503de9f78 | C20-01 |
| 20 | 4 | 4 | body | fad55677dac78d92 | C20-01 |
| 20 | 4 | 5 | body | 4cc809a87de00d3d | C20-01 |
| 20 | 4 | 6 | body | 3b6cda2f0df17fc4 | C20-01 |
| 20 | 5 | 1 | body | 4f7f08358c650060 | C20-02 |
| 20 | 5 | 2 | body | 82942dded51d3c90 | C20-02 |
| 20 | 5 | 3 | body | 1c1c7d082bfa9dda | C20-02 |
| 20 | 5 | 4 | body | 646b49a8ae52b747 | C20-02 |
| 20 | 5 | 5 | body | 53868d9c1c6b0374 | C20-02 |
| 20 | 5 | 6 | body | f594bca5f85d653b | C20-02 |
| 20 | 5 | 7 | body | b9920a8be3ca3543 | C20-02 |
| 20 | 5 | 8 | body | 2e0301147b7e353a | C20-02 |
| 20 | 5 | 9 | body | 31a04e5d20d99537 | C20-02 |
| 20 | 5 | 10 | body | c06697d971cd8993 | C20-02 |
| 20 | 5 | 11 | body | 8d401fd77844b608 | C20-02 |
| 20 | 5 | 12 | body | 1d8ef22bf8a0ddca | C20-02 |
| 20 | 5 | 13 | body | f44685b07e0474a3 | C20-02 |
| 20 | 5 | 14 | body | e63ca686d1486020 | C20-02 |
| 20 | 5 | 15 | body | 51ddace5bdea3ac8 | C20-02 |
| 20 | 5 | 16 | body | 1511bbdedf8d8cfa | C20-02 |
| 20 | 5 | 17 | body | dc3fd5622662423f | C20-02 |
| 20 | 5 | 18 | body | add4bb084d97ae58 | C20-02 |
| 20 | 5 | 19 | body | a7b12a1a20e946bb | C20-02 |
| 20 | 5 | 20 | body | 44d05a002acc88ae | C20-02 |
| 20 | 5 | 21 | body | d08cf3f9cf7ae257 | C20-02 |
| 20 | 5 | 22 | body | fd70ca007e68f1f4 | C20-02 |
| 20 | 6 | 1 | body | 3973da0a8c46c447 | C20-02 |
| 20 | 6 | 2 | body | aca662069207634e | C20-02 |
| 20 | 6 | 3 | body | ff7a12c8d0ad1350 | C20-02 |
| 20 | 6 | 4 | body | 8d6c696924705b81 | C20-02 |
| 20 | 6 | 5 | body | 710540dfa09fc0ed | C20-02 |
| 20 | 6 | 6 | body | 05d1fab10daf4495 | C20-02 |
| 20 | 7 | 1 | body | 0912fd5c924e7aec | C20-02 |
| 20 | 7 | 2 | body | b9ee50736f5be333 | C20-02 |
| 20 | 7 | 3 | body | a3a93effa82abe01 | C20-02 |
| 20 | 7 | 4 | body | 7ec3a7ce8a0129f8 | C20-02 |
| 20 | 7 | 5 | body | a77f28e968e96e93 | C20-02 |
| 20 | 7 | 6 | body | 8da7c88985bd10c9 | C20-02 |
| 20 | 7 | 7 | body | 5b88e9abea021f66 | C20-02 |
| 20 | 7 | 8 | body | 230f2864a558a7cf | C20-02 |
| 20 | 7 | 9 | body | 2e3a100499daeffb | C20-02 |
| 20 | 7 | 10 | body | 0818d33304eecf36 | C20-02 |
| 20 | 7 | 11 | body | 0f72a3977bc7de92 | C20-02 |
| 20 | 8 | 1 | body | 4fd0b39ca3ced5cc | C20-02 |
| 20 | 8 | 2 | body | b01972313e06b9c3 | C20-02 |
| 20 | 8 | 3 | body | e8dd64d833d6c051 | C20-02 |
| 20 | 8 | 4 | body | 52fff4141818dae1 | C20-02 |
| 20 | 8 | 5 | body | 61c3d2ff7ea0238f | C20-02 |
| 20 | 9 | 1 | body | 6aec99ff38bc32d0 | C20-03 |
| 20 | 9 | 2 | body | 77ed05377eb98745 | C20-03 |
| 20 | 9 | 3 | body | eda17ad621996a7e | C20-03 |
| 20 | 9 | 4 | body | cce089dd4b5950b2 | C20-03 |
| 20 | 9 | 5 | body | 0ed7a4427f638e1e | C20-03 |
| 20 | 9 | 6 | body | 29ba97454fa808e9 | C20-03 |
| 20 | 9 | 7 | body | 3fe8f4c9900287d8 | C20-03 |
| 20 | 9 | 8 | body | c1eaec26b78b2d05 | C20-03 |
| 20 | 9 | 9 | body | 7d17af3c1f6b0782 | C20-03 |
| 20 | 9 | 10 | body | 837e3c2eb8c1b74e | C20-03 |
| 20 | 9 | 11 | body | c340d8ff1bee9018 | C20-03 |
| 20 | 9 | 12 | body | 7d54c93c97c0b4cf | C20-03 |
| 20 | 9 | 13 | body | 50d985402848b272 | C20-03 |
| 20 | 9 | 14 | body | 4dae8075149a6cdd | C20-03 |
| 20 | 9 | 15 | body | 03c85d151452dc51 | C20-03 |
| 20 | 9 | 16 | body | af6f13cb706448e5 | C20-03 |
| 20 | 9 | 17 | body | 1f9fad2b46718134 | C20-03 |
| 20 | 9 | 18 | body | fd304980d292bb1b | C20-03 |
| 20 | 9 | 19 | body | 7e8b3a530d5e14b6 | C20-03 |
| 20 | 10 | 1 | body | dca006c67f8d7132 | C20-03 |
| 20 | 10 | 2 | body | 10eea56ec105dc2b | C20-03 |
| 20 | 10 | 3 | body | f2e0ca8aa526f233 | C20-03 |
| 20 | 10 | 4 | body | 01787e2ce9afe794 | C20-03 |
| 20 | 10 | 5 | body | 86d33af2924fed4a | C20-03 |
| 20 | 10 | 6 | body | d7b623d0b314c3f5 | C20-03 |
| 20 | 11 | 1 | body | 8e2a24d42b96b67c | C20-03 |
| 20 | 11 | 2 | body | 2eb72f4cf4a8a91e | C20-03 |
| 20 | 11 | 3 | body | c915963f95237d27 | C20-03 |
| 20 | 11 | 4 | body | c24e74b50cc7d14f | C20-03 |
| 20 | 11 | 5 | body | a166ffb8685abae8 | C20-03 |
| 20 | 11 | 6 | body | 8b7445b173c30baa | C20-03 |
| 20 | 11 | 7 | body | 3514bb32b34c257c | C20-03 |
| 20 | 11 | 8 | body | 1432aa087ea4e265 | C20-03 |
| 20 | 11 | 9 | body | bdcae74b3c136c8e | C20-03 |
| 20 | 11 | 10 | body | 33055cb2df6f94b2 | C20-03 |
| 20 | 11 | 11 | body | 4c19c228330d1423 | C20-03 |
| 21 | 1 | 1 | body | 496dde378fe29b75 | C21-01 |
| 21 | 1 | 2 | body | 393047f9741088b0 | C21-01 |
| 21 | 2 | 1 | body | ef50ec5303213cf0 | C21-01 |
| 21 | 2 | 2 | body | 5b6161e0fd6ae734 | C21-01 |
| 21 | 2 | 3 | body | 3938237bbd4aa86f | C21-01 |
| 21 | 2 | 4 | body | 86008bae26c3a3e0 | C21-01 |
| 21 | 2 | 5 | body | a6019bb3fae69876 | C21-01 |
| 21 | 2 | 6 | body | 0d60317eefcd3703 | C21-01 |
| 21 | 2 | 7 | body | 810e0b6f0bb4b074 | C21-01 |
| 21 | 2 | 8 | body | c1ff86ed2f050422 | C21-01 |
| 21 | 3 | 1 | body | ebd2786687c39faa | C21-01 |
| 21 | 3 | 2 | body | fa6e415b9273a136 | C21-01 |
| 21 | 3 | 3 | body | fd906ef150324bba | C21-01 |
| 21 | 3 | 4 | body | 0d6d644f8ddf62a0 | C21-01 |
| 21 | 3 | 5 | body | 8570803d10f686f1 | C21-01 |
| 21 | 3 | 6 | body | 651559069ffa6cd9 | C21-01 |
| 21 | 3 | 7 | body | 65d24c04ca1006c0 | C21-01 |
| 21 | 3 | 8 | body | f505df9a4ac0779b | C21-01 |
| 21 | 3 | 9 | body | 772a4765e06161aa | C21-01 |
| 21 | 3 | 10 | body | 8bfb76787ed21297 | C21-01 |
| 21 | 3 | 11 | body | 47083c6ddc25626e | C21-01 |
| 21 | 3 | 12 | body | 16fcce355a8ead3b | C21-01 |
| 21 | 4 | 1 | body | 06273a270b951807 | C21-02 |
| 21 | 4 | 2 | body | 011469a18c0a38da | C21-02 |
| 21 | 4 | 3 | body | 2ba7dfa86c3605bf | C21-02 |
| 21 | 4 | 4 | body | 19cc9d7145205ef2 | C21-02 |
| 21 | 4 | 5 | body | 69abf56009d0b821 | C21-02 |
| 21 | 4 | 6 | body | de2b9b096d1c56d2 | C21-02 |
| 21 | 4 | 7 | body | 2d5da20b0055814e | C21-02 |
| 21 | 4 | 8 | body | 7785df93ffbee63b | C21-02 |
| 21 | 4 | 9 | body | fbd707f7c9c077c9 | C21-02 |
| 21 | 4 | 10 | body | b1757e0e2aac0933 | C21-02 |
| 21 | 4 | 11 | body | 18d18d6a628b59cf | C21-02 |
| 21 | 4 | 12 | body | 565a7eee09cdaa8c | C21-02 |
| 21 | 4 | 13 | caption | 2079b8404f779656 | C21-02 |
| 21 | 5 | 1 | body | 526bf8204efa0333 | C21-02 |
| 21 | 5 | 2 | body | aa336865a2112174 | C21-02 |
| 21 | 5 | 3 | body | 0ebb10ed94b8dc9b | C21-02 |
| 21 | 6 | 1 | body | b0dda8adda0ff17d | C21-02 |
| 21 | 6 | 2 | body | 166815fca3baaaa4 | C21-02 |
| 21 | 6 | 3 | body | 3e8731a98b518a43 | C21-02 |
| 21 | 6 | 4 | body | c90e497d1418dfa8 | C21-02 |
| 21 | 6 | 5 | body | e7485e761a58421a | C21-02 |
| 21 | 6 | 6 | body | 8253177b455f9cc3 | C21-02 |
| 21 | 6 | 7 | body | d6b396e764e3dbc0 | C21-02 |
| 21 | 6 | 8 | body | fb407b8719a837ec | C21-02 |
| 21 | 6 | 9 | body | 80c91578a0155daa | C21-02 |
| 21 | 6 | 10 | body | e2ba969cf07236ff | C21-02 |
| 21 | 6 | 11 | body | 741ae7c1c6e446d8 | C21-02 |
| 21 | 6 | 12 | body | 5ca765cb168722a1 | C21-02 |
| 21 | 6 | 13 | body | f76fc6dd84245b5d | C21-02 |
| 21 | 6 | 14 | body | b6d0a04e7a7ea33e | C21-02 |
| 21 | 6 | 15 | body | 8279ae0ad949793e | C21-02 |
| 21 | 6 | 16 | body | 254bc39121cfb762 | C21-02 |
| 21 | 6 | 17 | body | 829988f19f5a2d2f | C21-02 |
| 21 | 6 | 18 | body | 14ab46135a3eeffe | C21-02 |
| 21 | 6 | 19 | body | aed5cc722f0d6313 | C21-02 |
| 21 | 6 | 20 | body | efac7d24d1036a73 | C21-02 |
| 21 | 6 | 21 | body | 13a898315462a6af | C21-02 |
| 21 | 6 | 22 | body | d01eb0b7e3bf9bbb | C21-02 |
| 21 | 6 | 23 | body | f6a441864a854540 | C21-02 |
| 21 | 6 | 24 | body | 0505ca56f3960128 | C21-02 |
| 21 | 6 | 25 | body | 3ef2d1c22ac6c93e | C21-02 |
| 21 | 6 | 26 | body | 46d263c10f18b8ef | C21-02 |
| 21 | 6 | 27 | body | 5050bb2389b3d8ce | C21-02 |
| 21 | 7 | 1 | body | fc1d1c448ead9680 | C21-02 |
| 22 | 1 | 1 | body | 4ae4c9af1dcea287 | C22-01 |
| 22 | 1 | 2 | body | 92d313bcc1f69f07 | C22-01 |
| 22 | 1 | 3 | body | f244592190a2758b | C22-01 |
| 22 | 1 | 4 | body | fba2a03d1a8b19ed | C22-01 |
| 22 | 1 | 5 | body | 7e52d04825ef0939 | C22-01 |
| 22 | 2 | 1 | body | 823b164163a488b5 | C22-01 |
| 22 | 2 | 2 | body | 25d67e017f2e7404 | C22-01 |
| 22 | 2 | 3 | body | 676cecfc2e63886c | C22-01 |
| 22 | 2 | 4 | body | 2e5d07ffc353cb48 | C22-01 |
| 22 | 2 | 5 | body | 3b3e046d746aeb94 | C22-01 |
| 22 | 2 | 6 | body | 2610d8db7608f4bf | C22-01 |
| 22 | 3 | 1 | body | 346420783002c705 | C22-01 |
| 22 | 3 | 2 | body | ba85639fad896438 | C22-01 |
| 22 | 3 | 3 | body | c15544e452cb4545 | C22-01 |
| 22 | 4 | 1 | body | 5fe04ae7b0de05c1 | C22-01 |
| 22 | 4 | 2 | body | 8f7f21d0a0ab939f | C22-01 |
| 22 | 4 | 3 | body | bb1c525eb7bbf292 | C22-01 |
| 22 | 4 | 4 | body | d640124891348b8d | C22-01 |
| 22 | 4 | 5 | body | 89f61b46b894d422 | C22-01 |
| 22 | 4 | 6 | body | 59b39ec0b02f266b | C22-01 |
| 22 | 4 | 7 | body | fbd2cb97789041a3 | C22-01 |
| 22 | 4 | 8 | body | 4c969f9076e23485 | C22-01 |
| 22 | 4 | 9 | body | 0ed8e9e007fed09e | C22-01 |
| 22 | 4 | 10 | body | b2dadf61d94b592a | C22-01 |
| 22 | 4 | 11 | body | affa99a29aebe6c7 | C22-01 |
| 22 | 4 | 12 | body | 34ff510b052fc87b | C22-01 |
| 22 | 5 | 1 | body | 032b7c10d59b8457 | C22-01 |
| 22 | 5 | 2 | body | ae2205e7543d2157 | C22-01 |
| 22 | 5 | 3 | body | 329eaa4cf23cbda9 | C22-01 |
| 22 | 5 | 4 | body | ed87d771bf80d691 | C22-01 |
| 22 | 5 | 5 | body | 70ce6383156e94e4 | C22-01 |
| 22 | 5 | 6 | body | 9de35fb0da1b35b2 | C22-01 |
| 22 | 5 | 7 | caption | 76f7870875f42669 | C22-01 |
| 22 | 6 | 1 | body | f735aaaccc6371b2 | C22-01 |
| 22 | 6 | 2 | body | 34b5fef09277ce10 | C22-01 |
| 22 | 6 | 3 | body | 9535c9eb004a134c | C22-01 |
| 22 | 6 | 4 | body | 124e0778d553afd5 | C22-01 |
| 22 | 6 | 5 | body | fce2de451000528a | C22-01 |
| 22 | 6 | 6 | body | 5c70085105529a7b | C22-01 |
| 22 | 6 | 7 | body | 529cb94cf96a6e62 | C22-01 |
| 22 | 6 | 8 | body | b6599e6dad9e7c35 | C22-01 |
| 22 | 6 | 9 | body | 6b4308e713c775a2 | C22-01 |
| 22 | 6 | 10 | body | afb0d057b440634a | C22-01 |
| 22 | 6 | 11 | body | ba006c3387c188b0 | C22-01 |
| 22 | 6 | 12 | body | 9b7485d021ef70e7 | C22-01 |
| 22 | 6 | 13 | body | b7d0ba571866cecd | C22-01 |
| 22 | 6 | 14 | body | 03339d7046b5a356 | C22-01 |
| 22 | 6 | 15 | body | 81f3e67f6e33d81f | C22-01 |
| 22 | 7 | 1 | body | 4033debb41258d98 | C22-01 |
| 22 | 7 | 2 | body | 81b580026e41e595 | C22-01 |
| 22 | 7 | 3 | body | de351abdbeaa58d3 | C22-01 |
| 22 | 7 | 4 | body | 77f5dea7654d431d | C22-01 |
| 22 | 7 | 5 | body | 952eec9eec0d80c2 | C22-01 |
| 22 | 7 | 6 | body | 7d20b9600bf595f2 | C22-01 |
| 22 | 7 | 7 | body | 8936f8d5bed87079 | C22-01 |
| 22 | 7 | 8 | body | a1cdf625641a5097 | C22-01 |
| 22 | 7 | 9 | body | e03b0eb444643abb | C22-01 |
| 22 | 7 | 10 | body | 63ff17793c2e2f5a | C22-01 |
| 22 | 7 | 11 | body | 9ed42413e2750494 | C22-01 |
| 22 | 7 | 12 | body | 21de106ca0857e58 | C22-01 |
| 22 | 7 | 13 | body | c789cf16d193b7b2 | C22-01 |
| 22 | 7 | 14 | body | cb5f351a276a93ff | C22-01 |
| 22 | 7 | 15 | body | c623556bf255cb98 | C22-01 |
| 22 | 7 | 16 | body | 9d48fef7e2351450 | C22-01 |
| 22 | 7 | 17 | body | 5ffd8ec59cc25544 | C22-01 |
| 22 | 7 | 18 | caption | f76bcc2806feac64 | C22-01 |
| 22 | 7 | 19 | body | 3f8c8e553456c943 | C22-01 |
| 22 | 8 | 1 | body | bbc66de8708de597 | C22-02 |
| 22 | 8 | 2 | body | a2192d33ade1ab56 | C22-02 |
| 22 | 8 | 3 | body | 18c10dfe4ccf20a3 | C22-02 |
| 22 | 8 | 4 | body | ac96a58dffc754bb | C22-02 |
| 22 | 8 | 5 | body | fdf07668bbce550a | C22-02 |
| 22 | 8 | 6 | body | f857fae6eb714624 | C22-02 |
| 22 | 8 | 7 | body | 56d88119f5e978e9 | C22-02 |
| 22 | 8 | 8 | body | b6241c22c948db55 | C22-02 |
| 22 | 8 | 9 | body | 1e55fc190a293cb9 | C22-02 |
| 22 | 8 | 10 | body | 3b5d70d14d42ff7c | C22-02 |
| 22 | 8 | 11 | body | a5ef5f8ca664d11c | C22-02 |
| 22 | 8 | 12 | body | 8e08316c97a9dedc | C22-02 |
| 22 | 8 | 13 | caption | 23584f53c2f0b7b6 | C22-02 |
| 22 | 8 | 14 | body | eae6130b5d59cd47 | C22-02 |
| 22 | 8 | 15 | body | c0f00099cd74882c | C22-02 |
| 22 | 8 | 16 | body | 52536e735ceeeb31 | C22-02 |
| 22 | 8 | 17 | body | 97a2c235c45633dc | C22-02 |
| 22 | 8 | 18 | body | d21916eed5cb0fe4 | C22-02 |
| 22 | 8 | 19 | body | 4a05bb9cab793645 | C22-02 |
| 22 | 8 | 20 | body | b405ac757071d274 | C22-02 |
| 22 | 8 | 21 | body | b6998e4399c33240 | C22-02 |
| 22 | 8 | 22 | body | 93b60d11b63f7ab8 | C22-02 |
| 22 | 8 | 23 | body | aad5794371b01ff1 | C22-02 |
| 22 | 8 | 24 | caption | cfc4df2ae9955d93 | C22-02 |
| 22 | 8 | 25 | body | 9977b21976150b4e | C22-02 |
| 22 | 8 | 26 | body | f97ef858c3c5bdcd | C22-02 |
| 22 | 8 | 27 | body | 0145106f399963ac | C22-02 |
| 22 | 8 | 28 | body | 95c3b91ca963ca4e | C22-02 |
| 22 | 8 | 29 | body | 77ee47eabb1bfa80 | C22-02 |
| 22 | 8 | 30 | body | b8c15ecc85440461 | C22-02 |
| 22 | 8 | 31 | body | 03d8110f041e1ce0 | C22-02 |
| 22 | 8 | 32 | body | 4a1bf2d143603add | C22-02 |
| 22 | 8 | 33 | body | 05aa96f2c42f096c | C22-02 |
| 22 | 8 | 34 | body | d1855ab7b6617063 | C22-02 |
| 22 | 8 | 35 | body | c284e2712dab7757 | C22-02 |
| 22 | 8 | 36 | body | 631a435e13a2f5b9 | C22-02 |
| 22 | 8 | 37 | body | 7b32f3507cbf09c2 | C22-02 |
| 22 | 8 | 38 | body | b3e12f64c5f93443 | C22-02 |
| 22 | 8 | 39 | body | 3596162881f2d0c0 | C22-02 |
| 22 | 8 | 40 | body | 391c40f082aefa6a | C22-02 |
| 22 | 8 | 41 | body | b12674a9331d309e | C22-02 |
| 22 | 8 | 42 | body | bf04b79d31c2a5fb | C22-02 |
| 22 | 8 | 43 | body | b038f0c8f1d64739 | C22-02 |
| 22 | 8 | 44 | body | 684af7839a072387 | C22-02 |
| 22 | 8 | 45 | body | a721b71516920956 | C22-02 |
| 22 | 8 | 46 | body | a4aed1e4e7e1174d | C22-02 |
| 22 | 8 | 47 | body | b3905f5f837efb69 | C22-02 |
| 22 | 8 | 48 | body | ad656452e93e7743 | C22-02 |
| 22 | 8 | 49 | body | bab4cdb624c0a205 | C22-02 |
| 22 | 8 | 50 | body | 9e141266a5531eed | C22-02 |
| 22 | 9 | 1 | body | e5af006c763d38f6 | C22-03 |
| 22 | 9 | 2 | body | 43f4cdbf9c21d05e | C22-03 |
| 22 | 9 | 3 | body | 0a856d2bf7d57a63 | C22-03 |
| 22 | 10 | 1 | body | 272dd227ce3458d7 | C22-03 |
| 22 | 10 | 2 | body | 819b0764f67d3a3e | C22-03 |
| 22 | 10 | 3 | body | e510749462322351 | C22-03 |
| 22 | 10 | 4 | body | 90be32b2178dbcaa | C22-03 |
| 22 | 10 | 5 | body | baac110328a4309c | C22-03 |
| 22 | 10 | 6 | body | d9aa1b5348d48c0b | C22-03 |
| 22 | 10 | 7 | body | 03fa20e96ef4ba27 | C22-03 |
| 22 | 10 | 8 | body | 7781d2eb4829cecb | C22-03 |
| 22 | 10 | 9 | body | 58a4b6b9ca6ccea0 | C22-03 |
| 22 | 10 | 10 | body | bb5a7bbd1a6b8efe | C22-03 |
| 22 | 11 | 1 | body | b115221725904573 | C22-04 |
| 22 | 11 | 2 | body | bc3ebe8683cd172e | C22-04 |
| 22 | 11 | 3 | body | 1d99b567f838eaf7 | C22-04 |
| 22 | 11 | 4 | body | b58cd2a465814879 | C22-04 |
| 22 | 11 | 5 | body | 6d33cd942c3fac6b | C22-04 |
| 22 | 11 | 6 | body | 74da8292f8ae4191 | C22-04 |
| 22 | 11 | 7 | body | e4282d3655dfa959 | C22-04 |
| 22 | 12 | 1 | body | f18e721d22dcdd9f | C22-04 |
| 22 | 12 | 2 | body | 7944afca975a16a2 | C22-04 |
| 22 | 12 | 3 | body | 0fb515797f155489 | C22-04 |
| 22 | 12 | 4 | body | 5f0b3c897993d424 | C22-04 |
| 22 | 12 | 5 | body | 9c8703688089d70b | C22-04 |
| 22 | 12 | 6 | body | b5196302c2b6aa60 | C22-04 |
| 22 | 13 | 1 | body | d4e3c2282596e844 | C22-04 |
| 22 | 13 | 2 | body | 9011b1d986879622 | C22-04 |
| 22 | 13 | 3 | body | 0cda0e1d1f18f9a1 | C22-04 |
| 22 | 13 | 4 | body | 96cf5730d4d0000d | C22-04 |
| 22 | 13 | 5 | body | ef6020729010e8cb | C22-04 |
| 22 | 13 | 6 | body | 0f36046b441b364e | C22-04 |
| 22 | 13 | 7 | body | d824dad485c8ab4c | C22-04 |
| 22 | 13 | 8 | body | 013edff56a598e66 | C22-04 |
| 22 | 13 | 9 | body | ea96fc0ef7d1b049 | C22-04 |
| 22 | 13 | 10 | body | af52aa42899fe1a3 | C22-04 |
| 22 | 14 | 1 | body | 819ff4fc6e67f889 | C22-04 |
| 22 | 14 | 2 | body | 81702fb24e0ef46d | C22-04 |
| 22 | 14 | 3 | body | 098580f8c009a709 | C22-04 |
| 22 | 14 | 4 | body | c666330ac9ffc746 | C22-04 |
| 22 | 14 | 5 | body | d3589b1509909355 | C22-04 |
| 22 | 14 | 6 | body | 01b3f27919340e6f | C22-04 |
| 22 | 14 | 7 | body | 5574df5e0789fb36 | C22-04 |
| 22 | 14 | 8 | caption | d4d571a7774c6ffd | C22-04 |
| 22 | 14 | 9 | body | 525804b10e899d46 | C22-04 |
| 22 | 14 | 10 | body | 424937d777701a96 | C22-04 |
| 22 | 14 | 11 | body | 318d3d99564701c4 | C22-04 |
| 22 | 14 | 12 | body | 47dd470c464610e0 | C22-04 |
| 22 | 14 | 13 | body | ea3a5d2ee308eff7 | C22-04 |
| 22 | 14 | 14 | body | b4d77e0ce96b2383 | C22-04 |
| 22 | 14 | 15 | body | d96eb30ce01e80b2 | C22-04 |
| 22 | 14 | 16 | body | ffda3428cd15dfd9 | C22-04 |
| 22 | 14 | 17 | body | b179bc946dbbf74f | C22-04 |
| 22 | 14 | 18 | body | b5e3d48974b25936 | C22-04 |
| 22 | 14 | 19 | body | cd77e64f091f6786 | C22-04 |
| 22 | 15 | 1 | body | a3efdfaee229c3ac | C22-04 |
| 22 | 15 | 2 | body | 3a16b97dc9969cec | C22-04 |
| 22 | 15 | 3 | body | 0ad30ab1c7f64f93 | C22-04 |
| 22 | 15 | 4 | body | b84915c2ff0700a5 | C22-04 |
| 22 | 15 | 5 | body | 81132717f25f0536 | C22-04 |
| 22 | 15 | 6 | body | ccee70962552211e | C22-04 |
| 22 | 15 | 7 | body | 47ddbf68d23e9740 | C22-04 |
| 22 | 15 | 8 | body | 51da28b496de19d4 | C22-04 |
| 22 | 15 | 9 | body | ce15c0e1a32fec25 | C22-04 |
| 22 | 15 | 10 | body | 32ab6afc5ea68c4b | C22-04 |
| 22 | 15 | 11 | body | 8d098f48360e8e23 | C22-04 |
| 22 | 15 | 12 | body | feb905880d57fefd | C22-04 |
| 22 | 15 | 13 | body | 184cbcbc4d736f4d | C22-04 |
| 22 | 16 | 1 | body | 7ac1c4320f16e57f | C22-04 |
| 23 | 1 | 1 | body | 514095f27158404e | C23-01 |
| 23 | 2 | 1 | body | 2e93c0cb8274a50c | C23-01 |
| 23 | 2 | 2 | body | bd4c08480424773e | C23-01 |
| 23 | 2 | 3 | body | 8b47a3dc59cb0373 | C23-01 |
| 23 | 2 | 4 | body | 91ef3fdbe42a3bbe | C23-01 |
| 23 | 2 | 5 | body | dbf33e8b7f8c4546 | C23-01 |
| 23 | 2 | 6 | body | bdaed14ac1c0a3d5 | C23-01 |
| 23 | 3 | 1 | body | 5485fde3f83ab822 | C23-01 |
| 23 | 3 | 2 | body | e707fdbe457ad0e0 | C23-01 |
| 23 | 3 | 3 | body | eae78f32ba27fe19 | C23-01 |
| 23 | 3 | 4 | body | c73a26b40921306b | C23-01 |
| 23 | 3 | 5 | body | b3962961cd70583f | C23-01 |
| 23 | 4 | 1 | body | 12b1addf7076eb5a | C23-01 |
| 23 | 4 | 2 | body | 119cdfd74f3c511a | C23-01 |
| 23 | 4 | 3 | body | baaf694fe2a37a52 | C23-01 |
| 23 | 4 | 4 | body | ec23dcd0fbd7a87b | C23-01 |
| 23 | 4 | 5 | body | c5837275c3746d3f | C23-01 |
| 23 | 4 | 6 | body | 8a83136f0019c0d9 | C23-01 |
| 23 | 4 | 7 | body | 4ad8c932b9ef2d89 | C23-01 |
| 23 | 5 | 1 | body | 4089a2957205c186 | C23-01 |
| 23 | 5 | 2 | body | f986f6fe73b4d7f5 | C23-01 |
| 23 | 5 | 3 | body | 2ced95dc699abf6d | C23-01 |
| 23 | 5 | 4 | body | 41256e5d50dfac98 | C23-01 |
| 23 | 5 | 5 | body | 48617dcf08a9a924 | C23-01 |
| 23 | 5 | 6 | body | 2282b63e33485ff7 | C23-01 |
| 23 | 5 | 7 | body | c7417fda680e7321 | C23-01 |
| 23 | 5 | 8 | body | 464429e999931007 | C23-01 |
| 23 | 5 | 9 | body | 0be436eef1d27c46 | C23-01 |
| 23 | 5 | 10 | body | e4cf5af6786965e1 | C23-01 |
| 23 | 5 | 11 | body | 386076b045dfb6cc | C23-01 |
| 23 | 5 | 12 | body | 18ff64a4a9647454 | C23-01 |
| 23 | 5 | 13 | body | 96c7de019e39f96e | C23-01 |
| 23 | 5 | 14 | body | 014c676200efc67d | C23-01 |
| 23 | 6 | 1 | body | 58a94dce428ca96f | C23-02 |
| 23 | 6 | 2 | body | 1d9c7001efda3b87 | C23-02 |
| 23 | 6 | 3 | body | bb1f452587355a54 | C23-02 |
| 23 | 6 | 4 | body | d4f91cacc8fefed8 | C23-02 |
| 23 | 6 | 5 | body | ed7b452eadbc3cb2 | C23-02 |
| 23 | 6 | 6 | body | 03795349c1be0cee | C23-02 |
| 23 | 6 | 7 | body | f997ca7abd204a6e | C23-02 |
| 23 | 6 | 8 | body | 8084bb100a895095 | C23-02 |
| 23 | 6 | 9 | body | cf745a1b49f784e3 | C23-02 |
| 23 | 6 | 10 | body | a19ffd7a1c916254 | C23-02 |
| 23 | 6 | 11 | body | 82c2fa4afbfc20a0 | C23-02 |
| 23 | 6 | 12 | body | f975349fca845bfe | C23-02 |
| 23 | 6 | 13 | body | 5330fd8ce985e9cf | C23-02 |
| 23 | 6 | 14 | body | f153c36be1b227f2 | C23-02 |
| 23 | 6 | 15 | body | f9588a59471dec38 | C23-02 |
| 23 | 7 | 1 | body | c78b1a19b9575999 | C23-03 |
| 23 | 7 | 2 | body | f7cb27b6d0fa3331 | C23-03 |
| 23 | 7 | 3 | body | d380ad6e666dab36 | C23-03 |
| 23 | 7 | 4 | body | 900c5f93b40e6105 | C23-03 |
| 23 | 7 | 5 | body | d95e10565d331199 | C23-03 |
| 23 | 7 | 6 | body | 9f1fbf86020278f7 | C23-03 |
| 23 | 7 | 7 | body | 27be836709911065 | C23-03 |
| 23 | 7 | 8 | body | c79ff11f77b6a196 | C23-03 |
| 23 | 7 | 9 | body | b6aed59841ef1b8c | C23-03 |
| 23 | 7 | 10 | body | 2aac5971a2daa33e | C23-03 |
| 23 | 7 | 11 | body | 72aad9992f8a8907 | C23-03 |
| 23 | 7 | 12 | body | e3e64d1ed091dc29 | C23-03 |
| 23 | 7 | 13 | body | c453d1967d0b7f09 | C23-03 |
| 23 | 7 | 14 | body | 233be57708975b11 | C23-03 |
| 23 | 7 | 15 | body | 0ad0c04ca508e826 | C23-03 |
| 23 | 7 | 16 | body | 3bf5b738b4129f4f | C23-03 |
| 23 | 7 | 17 | body | 56ddf522b403180d | C23-03 |
| 23 | 7 | 18 | body | bb3ad2d5474052d0 | C23-03 |
| 23 | 8 | 1 | body | de10d1ffb81cb2a7 | C23-03 |
| 23 | 8 | 2 | body | 6474e60e3c946ea9 | C23-03 |
| 23 | 8 | 3 | body | cb70286783085d23 | C23-03 |
| 23 | 8 | 4 | body | 2e9598449d997995 | C23-03 |
| 23 | 8 | 5 | body | 9402e2daf5291a4a | C23-03 |
| 23 | 8 | 6 | body | e09a30d448922dfd | C23-03 |
| 23 | 8 | 7 | body | 2aa45fe882e32453 | C23-03 |
| 23 | 8 | 8 | body | 86fc9d81bb7fefaa | C23-03 |
| 23 | 8 | 9 | body | ab981d16b4f6ccd8 | C23-03 |
| 23 | 8 | 10 | body | 73a809b6fb975fe4 | C23-03 |
| 23 | 8 | 11 | body | 1eb8a7b62e895fc5 | C23-03 |
| 23 | 8 | 12 | body | f445d2d6fa865143 | C23-03 |
| 23 | 8 | 13 | body | 7c54d84ce4f0fc2c | C23-03 |
| 23 | 8 | 14 | body | ce88d3e6bbb60e7f | C23-03 |
| 23 | 9 | 1 | body | d8f821c1a7bb4b96 | C23-04 |
| 23 | 9 | 2 | body | 424946a21e58acf3 | C23-04 |
| 23 | 9 | 3 | body | ec9c1a2397435501 | C23-04 |
| 23 | 9 | 4 | body | c0ad3c37ae49edb8 | C23-04 |
| 23 | 9 | 5 | body | a7e734a654eca301 | C23-04 |
| 23 | 9 | 6 | body | 833c37bed85c1c5a | C23-04 |
| 23 | 9 | 7 | body | 1e50bdf477bb6c7f | C23-04 |
| 0 | 2 | 1 | body | ab029b2b673a70ee | C00-01 |
| 0 | 2 | 2 | body | 1e9a07efd4d1cd5e | C00-01 |
| 0 | 3 | 1 | body | c671c00627444c28 | C00-01 |
| 0 | 3 | 2 | body | 534c1bfc7ae85777 | C00-01 |
| 0 | 3 | 3 | body | b1a3de9ec3ac6b22 | C00-01 |
| 0 | 4 | 1 | body | 649902e3c1fce329 | C00-01 |
| 0 | 4 | 2 | body | 5d967e9d1ca942f8 | C00-01 |
| 0 | 5 | 1 | body | 87a12b9a0cc7f146 | C00-01 |
| 0 | 6 | 1 | body | 91516212b7041f57 | C00-01 |
| 0 | 7 | 1 | body | 824c7f0731f7f1cd | C00-01 |
| 0 | 8 | 1 | body | 5863cf7b7e111213 | C00-01 |
| 0 | 8 | 2 | body | 3f797750f7ed87e4 | C00-01 |
| 0 | 9 | 1 | body | dbe1d96834ced353 | C00-01 |
| 0 | 10 | 1 | body | 5b621d01a216297a | C00-01 |
| 0 | 11 | 1 | body | ad7563a11ec968c4 | C00-01 |
| 0 | 11 | 2 | body | 0e72674f1c699fe1 | C00-01 |
| 0 | 12 | 1 | body | 0ab2040dad1f442f | C00-02 |
| 0 | 12 | 2 | caption | f82ee1417ecccbd4 | C00-02 |
| 0 | 12 | 3 | body | 705dfd9dd4edc8f7 | C00-02 |
| 0 | 12 | 4 | body | b6ab5f87872d61fa | C00-02 |
| 0 | 12 | 5 | body | 8d8727642ae039c5 | C00-02 |
| 0 | 12 | 6 | body | 03fe939cba93ab22 | C00-02 |
| 0 | 13 | 1 | body | f3ba22a00c2a0558 | C00-02 |
| 0 | 13 | 2 | caption | 78b266845fb2589e | C00-02 |
| 0 | 13 | 3 | table | 8207781d92aab1ba | C00-02 |
| 0 | 14 | 1 | body | 25d93a5dba4804cc | C00-02 |
| 0 | 14 | 2 | caption | 354b09caf88124fc | C00-02 |
| 0 | 14 | 3 | body | 660363e002d9b390 | C00-02 |
| 0 | 14 | 4 | body | aba2d5deec1b044b | C00-02 |
| 0 | 14 | 5 | body | 9432019d0039fa43 | C00-02 |
| 0 | 14 | 6 | body | 2ccd6599fff0858e | C00-02 |
| 0 | 14 | 7 | body | 8bc718f469636300 | C00-02 |
| 0 | 14 | 8 | body | 55209094cf91123e | C00-02 |
| 0 | 14 | 9 | body | 68f80001de44640e | C00-02 |
| 0 | 14 | 10 | body | 5bacaff74d4b9ace | C00-02 |
| 0 | 14 | 11 | body | c5d63e520507cfbb | C00-02 |
| 0 | 14 | 12 | body | bd9db0d4d3974a31 | C00-02 |
| 0 | 14 | 13 | body | ac68c47e4bcc5591 | C00-02 |
| 0 | 15 | 1 | body | 38be9362065a9004 | C00-03 |
| 0 | 15 | 2 | body | af00a300a216ecdf | C00-03 |
| 0 | 15 | 3 | body | ce14e5e6c53e2de6 | C00-03 |
| 0 | 15 | 4 | body | ead003327631ee5f | C00-03 |
| 0 | 15 | 5 | body | dbc2bd15832e4cee | C00-03 |
| 0 | 15 | 6 | body | 30266cee69417235 | C00-03 |
| 0 | 15 | 7 | body | 3658da64e0015e15 | C00-03 |
| 0 | 15 | 8 | body | fe74bbea3814f6ab | C00-03 |
| 0 | 15 | 9 | caption | 6aa0bc45b572d45c | C00-03 |
| 0 | 15 | 10 | table | 0678fa28c742b1d9 | C00-03 |
| 0 | 16 | 1 | body | 47cf971c3d8ecf1d | C00-03 |
| 0 | 16 | 2 | caption | 6d28f8a5c604337c | C00-03 |
| 0 | 17 | 1 | body | 3c4f40f8a5a6d72d | C00-04 |
| 0 | 17 | 2 | body | 1dc12800426dd692 | C00-04 |
| 0 | 18 | 1 | body | eada752e46b61ccb | C00-03 |
| 0 | 18 | 2 | body | 5492d8926d4cc0ca | C00-03 |
| 0 | 18 | 3 | body | 36ebd51bb9ac4c05 | C00-03 |
| 0 | 18 | 4 | body | 690bba3c0b272466 | C00-03 |
| 0 | 18 | 5 | body | 74bd52861af8b3e3 | C00-03 |
| 0 | 18 | 6 | body | cea27c82cb615619 | C00-03 |
| 0 | 18 | 7 | body | 7bc173e11d19fd59 | C00-03 |
| 0 | 18 | 8 | body | 166a80dd819ba43d | C00-03 |
| 0 | 18 | 9 | body | 642b9897b6290a9d | C00-03 |
| 0 | 18 | 10 | body | 151b913c2ce095ac | C00-03 |
| 0 | 18 | 11 | body | 9d2a0d6c32925d60 | C00-03 |
| 0 | 18 | 12 | body | bd72ab114f45d9c9 | C00-03 |
| 0 | 18 | 13 | body | 16ae3da550dd1be0 | C00-03 |
| 0 | 18 | 14 | body | e1569cbb8302f4e4 | C00-03 |
| 0 | 18 | 15 | body | b59e9c3bba7b2c1c | C00-03 |
| 0 | 19 | 1 | body | e088ff57cae7d995 | C00-05 |
| 0 | 19 | 2 | body | 3c8e517403e15b96 | C00-05 |
| 0 | 19 | 3 | body | 325633c1f31372a7 | C00-05 |
| 0 | 19 | 4 | body | 92e7526aab0d2bc4 | C00-05 |
| 0 | 19 | 5 | body | 44bb9bb6030818ea | C00-05 |
| 0 | 19 | 6 | body | 2cdddaa2bb824df2 | C00-05 |
| 0 | 19 | 7 | body | dec3b724aeb2de74 | C00-05 |
| 0 | 19 | 8 | body | 861343b19f85d3a9 | C00-05 |
| 0 | 19 | 9 | body | 050fd2a13ede3b40 | C00-05 |
| 0 | 19 | 10 | body | e0ed5fda10edf6c5 | C00-05 |
| 0 | 20 | 1 | body | 17900640ddd621c7 | C00-05 |
| 0 | 20 | 2 | body | c5d61a7368ddcab0 | C00-05 |
| 0 | 20 | 3 | body | fd6553820964bfbd | C00-05 |
| 0 | 20 | 4 | body | 1e4514ada58bf1d9 | C00-05 |
| 0 | 20 | 5 | body | 21786d3e5ef9a187 | C00-05 |
| 0 | 20 | 6 | body | bbe3aaf5120573d0 | C00-05 |

### Independently expanded multi-case sections

| Chapter | Section | Course slug |
|---:|---:|---|
| 12 | 3 | devops-low-risk-release-patterns |
| 12 | 6 | devops-low-risk-release-patterns |
| 13 | 4 | devops-evolutionary-architecture |
| 13 | 5 | devops-evolutionary-architecture |
| 18 | 2 | devops-peer-review-and-change-control |
| 18 | 8 | devops-peer-review-and-change-control |
| 20 | 10 | devops-organizational-learning-and-debt |
| 20 | 11 | devops-organizational-learning-and-debt |
| 22 | 14 | devops-continuous-security-and-supply-chain |
| 22 | 15 | devops-continuous-security-and-supply-chain |
| 23 | 7 | devops-pipeline-governance-and-compliance |
| 23 | 8 | devops-pipeline-governance-and-compliance |

### Named case-section locator

The 54 case-oriented headings identified by company/history terms or dated titles are individually locatable below. Some share an applied mechanism analysis; 12 have an additional dedicated transfer decision.

| Chapter | Section | Source case heading | Analysis |
|---:|---:|---|---|
| 1 | 10 | Approaching Cruising Altitude: American Airlines’ DevOps Journey (Part 1) (2020) | C01-04 |
| 2 | 8 | Flow and Constraint Management in Healthcare (2021) | C02-04 |
| 3 | 5 | Pulling the Andon Cord at Excella (2018) | C03-02 |
| 4 | 7 | The Story of Bell Labs (1925) 21 | C04-02 |
| 5 | 2 | Nordstrom’s DevOps Transformation | C05-01 |
| 5 | 4 | Kessel Run: The Brownfield Transformation of a Mid-Air Refueling System (2020) | C05-02 |
| 5 | 7 | Scaling DevOps across the Business: American Airlines’ DevOps Journey ( Part 2 ) (2020) | C05-03 |
| 5 | 8 | Saving the Economy From Ruin (With a Hyperscale PaaS) at HMRC (2020) | C05-04 |
| 6 | 2 | Nordstrom’s Experience With Value Stream Mapping | C06-01 |
| 6 | 9 | Operation InVersion at LinkedIn (2011) | C06-03 |
| 7 | 2 | Conway’s Law at Etsy | C07-01 |
| 7 | 13 | API Enablement at Target (2015) | C07-03 |
| 8 | 2 | Big Fish Games | C08-01 |
| 8 | 10 | Better Ways of Working at Nationwide Building Society (2020) | C08-03 |
| 9 | 2 | The Enterprise Data Warehouse Story (2009) | C09-01 |
| 9 | 6 | How a Hotel Company Ran $30B of Revenue in Containers (2020) | C09-02 |
| 10 | 2 | The Story of Google’s Web Server (2005) | C10-01 |
| 11 | 2 | HP’s LaserJet Firmware (2014) | C11-01 |
| 11 | 5 | Continuous Integration at Bazaarvoice (2012) | C11-02 |
| 12 | 3 | Daily Deployments at CSG International (2013) | C12-01 |
| 12 | 6 | Etsy—Self-Service Developer Deployment: An Example of Continuous Deployment (2014) | C12-01 |
| 12 | 11 | Dixons Retail—Blue-Green Deployment for Point-Of-Sale System (2008) | C12-02 |
| 12 | 16 | Dark Launch of Facebook Chat (2008) | C12-03 |
| 12 | 17 | Creating a Win-Win for Dev & Ops at CSG (2016) | C12-04 |
| 13 | 4 | Evolutionary Architecture at Amazon (2002) | C13-02 |
| 13 | 5 | Strangler Fig Pattern at Blackboard Learn (2011) | C13-02 |
| 14 | 2 | DevOps Transformation at Etsy (2012) | C14-01 |
| 14 | 8 | Creating Self-Service Metrics at LinkedIn (2011) | C14-02 |
| 15 | 2 | Telemetry at Netflix (2012) | C15-01 |
| 15 | 6 | Auto-Scaling Capacity at Netflix (2012) | C15-02 |
| 15 | 7 | Advanced Anomaly Detection (2014) | C15-03 |
| 16 | 6 | The Launch and HandOff Readiness Review at Google (2010) | C16-02 |
| 17 | 2 | Hypothesis-Driven Development at Intuit, Inc. (2012) | C17-01 |
| 17 | 7 | Doubling Revenue Growth through Fast Release Cycle Experimentation at Yahoo! Answers (2010) | C17-02 |
| 18 | 2 | Peer Review at GitHub (2011) | C18-01 |
| 18 | 5 | From Six-Eye Principle to Release at Scale at Adidas (2020) | C18-02 |
| 18 | 8 | Code Reviews at Google (2010) | C18-01 |
| 18 | 10 | Pair Programming Replacing Broken Code Review Processes at Pivotal Labs (2011) | C18-03 |
| 19 | 2 | AWS US-East and Netflix (2011) | C19-01 |
| 19 | 10 | Turning an Outage into a Powerful Learning Opportunity at CSG (2021) | C19-03 |
| 20 | 3 | Hubot at GitHub | C20-01 |
| 20 | 10 | Standardizing a New Technology Stack at Etsy (2010) | C20-03 |
| 20 | 11 | Crowdsourcing Technology Governance at Target (2018) | C20-03 |
| 21 | 2 | Thirty-Day Challenge at Target (2015) | C21-01 |
| 21 | 6 | Internal Technology Conferences at Nationwide Insurance, Capital One, and Target (2014) | C21-02 |
| 22 | 7 | Static Security Testing at Twitter (2009) | C22-01 |
| 22 | 10 | 18F Automating Compliance for the Federal Government with Compliance Masonry (2016) | C22-03 |
| 22 | 14 | Instrumenting the Environment at Etsy (2010) | C22-04 |
| 22 | 15 | Shifting Security Left at Fannie Mae (2020) | C22-04 |
| 23 | 5 | Automated Infrastructure Changes as Standard Changes at Salesforce.com (2012) | C23-01 |
| 23 | 6 | PCI Compliance and a Cautionary Tale of Separating Duties at Etsy (2014) § | C23-02 |
| 23 | 7 | Biz and Tech Partnership toward Ten “No Fear Releases” Per Day at Capital One (2020) | C23-03 |
| 23 | 8 | Proving Compliance in Regulated Environments (2015) | C23-03 |
| 23 | 9 | Relying on Production Telemetry for ATM Systems (2013) | C23-04 |

## Independent paragraph semantic review

Independently read and mapped body/list paragraphs: 326 of 2,296. Remaining: 1970. Completed chapters: 1, 2, 3, 4. Figure and table interpretations are separately covered in the preceding inventory. Entries identify unique paragraph locations and authored bilingual decision text in the corresponding lesson. Structural or transition paragraphs are interpreted according to their function rather than assigned invented technical claims.

| Chapter | Section | Block | Fingerprint | Course slug |
|---:|---:|---:|---|---|
| 1 | 1 | 1 | aa82b6cdd8156a25 | devops-three-ways-and-flow |
| 1 | 1 | 2 | b3937aabea9a802d | devops-three-ways-and-flow |
| 1 | 2 | 1 | e3815806436cfd46 | devops-three-ways-and-flow |
| 1 | 2 | 2 | 3555b590b7bf6be4 | devops-three-ways-and-flow |
| 1 | 2 | 3 | f54b7f48e4de7d9a | devops-three-ways-and-flow |
| 1 | 3 | 1 | de2cda849b5f436e | devops-three-ways-and-flow |
| 1 | 3 | 2 | 09132257a8b41f91 | devops-three-ways-and-flow |
| 1 | 3 | 3 | 2972128015d20268 | devops-three-ways-and-flow |
| 1 | 3 | 4 | e9be56421fc4c612 | devops-three-ways-and-flow |
| 1 | 4 | 1 | 77deb409b173f79b | devops-three-ways-and-flow |
| 1 | 4 | 2 | b3c528f7b8b05da2 | devops-three-ways-and-flow |
| 1 | 4 | 3 | 237a7a4fcc86a147 | devops-three-ways-and-flow |
| 1 | 5 | 1 | 116a7806a9fade67 | devops-three-ways-and-flow |
| 1 | 5 | 2 | 10cc954089e2e959 | devops-three-ways-and-flow |
| 1 | 5 | 4 | 067b9524c1d6dbe8 | devops-three-ways-and-flow |
| 1 | 6 | 1 | 69ed4f104fed4763 | devops-three-ways-and-flow |
| 1 | 6 | 3 | f0c30b13de99d8b3 | devops-three-ways-and-flow |
| 1 | 7 | 1 | 5ac739115f54d632 | devops-three-ways-and-flow |
| 1 | 7 | 2 | 3d7e7d383d8d16ad | devops-three-ways-and-flow |
| 1 | 7 | 3 | bbe1357d3f74a32d | devops-three-ways-and-flow |
| 1 | 7 | 4 | a58327943e2a0ba2 | devops-three-ways-and-flow |
| 1 | 8 | 1 | 710afb5ae9755472 | devops-three-ways-and-flow |
| 1 | 8 | 2 | 4f738b2687ce8193 | devops-three-ways-and-flow |
| 1 | 8 | 3 | 12dc5f137727e8f4 | devops-three-ways-and-flow |
| 1 | 8 | 4 | 8618908cd106220a | devops-three-ways-and-flow |
| 1 | 8 | 5 | b37f56a3c3b39d95 | devops-three-ways-and-flow |
| 1 | 8 | 6 | 472b4ecb345204a7 | devops-three-ways-and-flow |
| 1 | 8 | 7 | 39e3b07edf801a3e | devops-three-ways-and-flow |
| 1 | 8 | 8 | b733dd56d096a07b | devops-three-ways-and-flow |
| 1 | 8 | 9 | 10918c43d608a65d | devops-three-ways-and-flow |
| 1 | 8 | 10 | 8ed87d27d7e5bd65 | devops-three-ways-and-flow |
| 1 | 9 | 1 | a89c8880e4ce25bd | devops-three-ways-and-flow |
| 1 | 9 | 3 | dceff3053ef08f58 | devops-three-ways-and-flow |
| 1 | 9 | 4 | ff5d7a43c4cb09b9 | devops-three-ways-and-flow |
| 1 | 9 | 5 | c8542c8fa292e699 | devops-three-ways-and-flow |
| 1 | 9 | 6 | 8955e689ced68c4f | devops-three-ways-and-flow |
| 1 | 9 | 7 | c8eddfd2b11cfdd4 | devops-three-ways-and-flow |
| 1 | 9 | 8 | 71131d0e596a1107 | devops-three-ways-and-flow |
| 1 | 9 | 9 | 82953d70811ae6ff | devops-three-ways-and-flow |
| 1 | 9 | 10 | e9f7bd288dff7b5f | devops-three-ways-and-flow |
| 1 | 9 | 11 | 24b8c0a76f32b973 | devops-three-ways-and-flow |
| 1 | 9 | 12 | eb12ba822ef9d8f6 | devops-three-ways-and-flow |
| 1 | 9 | 13 | 4aa68c53849d22ac | devops-three-ways-and-flow |
| 1 | 10 | 1 | fe01e3b8e8b5372b | devops-three-ways-and-flow |
| 1 | 10 | 2 | 72e083e827fee42b | devops-three-ways-and-flow |
| 1 | 10 | 3 | 20e1fe2030e9719e | devops-three-ways-and-flow |
| 1 | 10 | 4 | 7d48ef831d6fe9cf | devops-three-ways-and-flow |
| 1 | 10 | 5 | c198a99b5c1d3431 | devops-three-ways-and-flow |
| 1 | 10 | 6 | 19b3635afc186403 | devops-three-ways-and-flow |
| 1 | 10 | 7 | 22175daa9f355680 | devops-three-ways-and-flow |
| 1 | 10 | 8 | bac23318351b5c2c | devops-three-ways-and-flow |
| 1 | 10 | 9 | f9342c381155427a | devops-three-ways-and-flow |
| 1 | 10 | 10 | d7ab1a58c881212d | devops-three-ways-and-flow |
| 1 | 10 | 11 | ff39c7a1e3453070 | devops-three-ways-and-flow |
| 1 | 10 | 12 | 482d5d9db585799c | devops-three-ways-and-flow |
| 1 | 10 | 13 | 9ce4ee486b5144d8 | devops-three-ways-and-flow |
| 1 | 10 | 14 | 482c34cd7c298e8c | devops-three-ways-and-flow |
| 1 | 10 | 15 | 4b9404047f19e263 | devops-three-ways-and-flow |
| 1 | 10 | 16 | 5c34efedfc55a313 | devops-three-ways-and-flow |
| 1 | 10 | 17 | e37f8230340c0f65 | devops-three-ways-and-flow |
| 1 | 10 | 18 | 0da9d0781579d727 | devops-three-ways-and-flow |
| 1 | 10 | 19 | 27b4e561390f6e97 | devops-three-ways-and-flow |
| 1 | 10 | 20 | d22e917c14f06692 | devops-three-ways-and-flow |
| 1 | 10 | 21 | e478c727b14a1052 | devops-three-ways-and-flow |
| 1 | 10 | 22 | 38ddc9a73764a9d1 | devops-three-ways-and-flow |
| 1 | 10 | 23 | 1b690fb317eb4a81 | devops-three-ways-and-flow |
| 1 | 10 | 24 | 34bbc9d9717d5472 | devops-three-ways-and-flow |
| 1 | 10 | 25 | a7378d8fd6e2639b | devops-three-ways-and-flow |
| 1 | 10 | 26 | a3edbad8025c9c07 | devops-three-ways-and-flow |
| 1 | 10 | 27 | 8fd911091ac78c08 | devops-three-ways-and-flow |
| 1 | 10 | 28 | e4bc10e1887b0deb | devops-three-ways-and-flow |
| 1 | 10 | 29 | d81314b2d08a4117 | devops-three-ways-and-flow |
| 1 | 10 | 30 | 3147579b77c11627 | devops-three-ways-and-flow |
| 1 | 10 | 31 | 6dc5810c10682929 | devops-three-ways-and-flow |
| 1 | 10 | 33 | 808c285c3530feae | devops-three-ways-and-flow |
| 1 | 10 | 34 | d07afd9318a8d970 | devops-three-ways-and-flow |
| 1 | 10 | 35 | b3dfbfbcea0a750f | devops-three-ways-and-flow |
| 1 | 10 | 36 | d69319e62bcde797 | devops-three-ways-and-flow |
| 1 | 10 | 37 | c935523475b0ecaa | devops-three-ways-and-flow |
| 1 | 10 | 38 | 166f20eeeffb6077 | devops-three-ways-and-flow |
| 1 | 10 | 39 | e9213b4f7c871385 | devops-three-ways-and-flow |
| 1 | 11 | 1 | 38f45804c18f64a4 | devops-three-ways-and-flow |
| 1 | 11 | 2 | 35dc16688093fb28 | devops-three-ways-and-flow |
| 2 | 1 | 1 | 4aff4c053d4602d1 | devops-three-ways-and-flow |
| 2 | 1 | 2 | 9a45b3c2cc5c3ebc | devops-three-ways-and-flow |
| 2 | 1 | 3 | 942c2e1aa9539c3e | devops-three-ways-and-flow |
| 2 | 2 | 1 | 8c4d6ba1a7e90234 | devops-three-ways-and-flow |
| 2 | 2 | 2 | d36d9b34f871dac3 | devops-three-ways-and-flow |
| 2 | 2 | 3 | 2f29611d9c76de4a | devops-three-ways-and-flow |
| 2 | 2 | 4 | 55e52e015a462f93 | devops-three-ways-and-flow |
| 2 | 2 | 5 | f548f2d78729b035 | devops-three-ways-and-flow |
| 2 | 2 | 7 | 689627897881785b | devops-three-ways-and-flow |
| 2 | 3 | 1 | 402ac7ee84fdce31 | devops-three-ways-and-flow |
| 2 | 3 | 2 | 34e05d3b8b1230e2 | devops-three-ways-and-flow |
| 2 | 3 | 3 | f4f4a5246015c35b | devops-three-ways-and-flow |
| 2 | 3 | 4 | ebef957db028b038 | devops-three-ways-and-flow |
| 2 | 3 | 5 | 695ef1f1932e4583 | devops-three-ways-and-flow |
| 2 | 3 | 6 | f928f4b7c374766c | devops-three-ways-and-flow |
| 2 | 3 | 7 | aa840d9d9b5e0c88 | devops-three-ways-and-flow |
| 2 | 3 | 8 | 2662d2a4692d13c2 | devops-three-ways-and-flow |
| 2 | 3 | 9 | ee77360b5b9f4256 | devops-three-ways-and-flow |
| 2 | 4 | 1 | a29419676beb5674 | devops-three-ways-and-flow |
| 2 | 4 | 2 | a7371aa7ce94027d | devops-three-ways-and-flow |
| 2 | 4 | 3 | 2ee613448029b6b2 | devops-three-ways-and-flow |
| 2 | 4 | 4 | 7abd70cb80ed67db | devops-three-ways-and-flow |
| 2 | 4 | 5 | 47096dfddc8905f8 | devops-three-ways-and-flow |
| 2 | 4 | 6 | 2426420c709770a5 | devops-three-ways-and-flow |
| 2 | 4 | 7 | 36859cf4a2dbc29c | devops-three-ways-and-flow |
| 2 | 4 | 8 | 4913ab3c54650af1 | devops-three-ways-and-flow |
| 2 | 4 | 10 | b0692242ad7ce68d | devops-three-ways-and-flow |
| 2 | 4 | 11 | 9b7723c9ef3947f6 | devops-three-ways-and-flow |
| 2 | 4 | 12 | 8be4e747cc355804 | devops-three-ways-and-flow |
| 2 | 4 | 13 | 82f8059aa18775d5 | devops-three-ways-and-flow |
| 2 | 4 | 14 | 93c262cb50ae7a2a | devops-three-ways-and-flow |
| 2 | 4 | 15 | 385c44fcea04a328 | devops-three-ways-and-flow |
| 2 | 4 | 16 | 8099ff15e35dae87 | devops-three-ways-and-flow |
| 2 | 5 | 1 | 5c05c5a6e45f24e2 | devops-three-ways-and-flow |
| 2 | 5 | 2 | edd6968253f22503 | devops-three-ways-and-flow |
| 2 | 5 | 3 | cddcf3fa9d077694 | devops-three-ways-and-flow |
| 2 | 5 | 4 | 995383c55bfdde1d | devops-three-ways-and-flow |
| 2 | 5 | 5 | c455bc7a33db33e3 | devops-three-ways-and-flow |
| 2 | 6 | 1 | ed045acb163879b3 | devops-three-ways-and-flow |
| 2 | 6 | 2 | a3c2390f704dd963 | devops-three-ways-and-flow |
| 2 | 6 | 3 | a90a57c4b27f3692 | devops-three-ways-and-flow |
| 2 | 6 | 4 | 2d41cd5547a31085 | devops-three-ways-and-flow |
| 2 | 6 | 5 | f9cb0a1d15edaa0e | devops-three-ways-and-flow |
| 2 | 6 | 6 | 8928c91fc6c69589 | devops-three-ways-and-flow |
| 2 | 6 | 7 | 7db1bc583ae2e159 | devops-three-ways-and-flow |
| 2 | 6 | 8 | bb5bc84119f8f214 | devops-three-ways-and-flow |
| 2 | 6 | 9 | ae3391eaa784d5b9 | devops-three-ways-and-flow |
| 2 | 6 | 10 | 795dd73ec38e6e91 | devops-three-ways-and-flow |
| 2 | 6 | 11 | c0c63257bbea0f29 | devops-three-ways-and-flow |
| 2 | 6 | 12 | 131097a23fdbb367 | devops-three-ways-and-flow |
| 2 | 6 | 13 | 4e68212008439b69 | devops-three-ways-and-flow |
| 2 | 6 | 14 | 7bf75ae357bca24a | devops-three-ways-and-flow |
| 2 | 6 | 15 | 533b1a4c8fdcf8ee | devops-three-ways-and-flow |
| 2 | 7 | 1 | 45d23c5073b5d7f3 | devops-three-ways-and-flow |
| 2 | 7 | 2 | b59757543e75d871 | devops-three-ways-and-flow |
| 2 | 7 | 3 | e2d061984242462b | devops-three-ways-and-flow |
| 2 | 7 | 4 | c10f40f710409b09 | devops-three-ways-and-flow |
| 2 | 7 | 5 | 079061c5be533c5c | devops-three-ways-and-flow |
| 2 | 7 | 6 | 21b512933f4914ce | devops-three-ways-and-flow |
| 2 | 7 | 7 | 2d29f7e6ca996862 | devops-three-ways-and-flow |
| 2 | 7 | 8 | 6b474f74e924d695 | devops-three-ways-and-flow |
| 2 | 7 | 9 | 91b592be05799ee2 | devops-three-ways-and-flow |
| 2 | 7 | 10 | e8bffd17f1b574b7 | devops-three-ways-and-flow |
| 2 | 7 | 11 | b72f537c9870bda3 | devops-three-ways-and-flow |
| 2 | 7 | 12 | 8463a313f52e0495 | devops-three-ways-and-flow |
| 2 | 7 | 13 | 00ff3cdd2c596177 | devops-three-ways-and-flow |
| 2 | 7 | 14 | e5b465736a73fc52 | devops-three-ways-and-flow |
| 2 | 8 | 1 | 69aa452e1b25be9a | devops-three-ways-and-flow |
| 2 | 8 | 2 | 52b8fb139b1e9967 | devops-three-ways-and-flow |
| 2 | 8 | 3 | 84993d31f67e20fe | devops-three-ways-and-flow |
| 2 | 8 | 4 | 4336af74e6a66c4c | devops-three-ways-and-flow |
| 2 | 8 | 5 | 1c9072455411c303 | devops-three-ways-and-flow |
| 2 | 8 | 6 | ba6c6dd059a36c21 | devops-three-ways-and-flow |
| 2 | 8 | 7 | 6af97450b884609f | devops-three-ways-and-flow |
| 2 | 8 | 8 | 6b2c800ebe25c6e1 | devops-three-ways-and-flow |
| 2 | 8 | 9 | 25179e4b95edcd68 | devops-three-ways-and-flow |
| 2 | 8 | 10 | 3929d14bb0f72bd2 | devops-three-ways-and-flow |
| 2 | 8 | 11 | 91ee8e862d9e54dd | devops-three-ways-and-flow |
| 2 | 8 | 12 | 7dc9b7c0213b94a8 | devops-three-ways-and-flow |
| 2 | 8 | 13 | 9b9c646e39c5a11f | devops-three-ways-and-flow |
| 2 | 8 | 14 | 10ee5d2d2d7224cb | devops-three-ways-and-flow |
| 2 | 8 | 15 | 655ee77ddd647f01 | devops-three-ways-and-flow |
| 2 | 8 | 16 | 629d082c4c55364a | devops-three-ways-and-flow |
| 2 | 8 | 17 | ea188ee131157bfb | devops-three-ways-and-flow |
| 2 | 8 | 18 | 778df7e460f6e89f | devops-three-ways-and-flow |
| 2 | 8 | 19 | a106b916b67571f1 | devops-three-ways-and-flow |
| 2 | 9 | 1 | d8bbda2c7767ad5b | devops-three-ways-and-flow |
| 2 | 9 | 2 | 10f5db9135fa75bb | devops-three-ways-and-flow |
| 3 | 1 | 1 | c8a20569a8db932e | devops-constraints-and-operational-patterns |
| 3 | 1 | 2 | d76958655e43a2d0 | devops-constraints-and-operational-patterns |
| 3 | 1 | 3 | 19cb9c0c7ecc1381 | devops-constraints-and-operational-patterns |
| 3 | 1 | 4 | 69bc1c2fc76658f6 | devops-constraints-and-operational-patterns |
| 3 | 2 | 1 | e01182f92d287bfb | devops-constraints-and-operational-patterns |
| 3 | 2 | 2 | 44fd3a1963171193 | devops-constraints-and-operational-patterns |
| 3 | 2 | 3 | 07823239cc783a39 | devops-constraints-and-operational-patterns |
| 3 | 2 | 4 | 63e3fc642b8aec9e | devops-constraints-and-operational-patterns |
| 3 | 2 | 5 | df9c9aeee90f5c03 | devops-constraints-and-operational-patterns |
| 3 | 2 | 6 | 231051649b571496 | devops-constraints-and-operational-patterns |
| 3 | 2 | 7 | 3cde563557972105 | devops-constraints-and-operational-patterns |
| 3 | 2 | 8 | 12b6505cf9e4298f | devops-constraints-and-operational-patterns |
| 3 | 2 | 9 | 6ee5d6af1a2adbd5 | devops-constraints-and-operational-patterns |
| 3 | 2 | 10 | de6d9283869bf480 | devops-constraints-and-operational-patterns |
| 3 | 3 | 1 | 45dd2c25ab4baa7d | devops-constraints-and-operational-patterns |
| 3 | 3 | 2 | 36416d9214bce166 | devops-constraints-and-operational-patterns |
| 3 | 3 | 3 | 0831ab30a47ccf36 | devops-constraints-and-operational-patterns |
| 3 | 3 | 4 | 0fa38e09ad52329c | devops-constraints-and-operational-patterns |
| 3 | 3 | 5 | ef4b6671f676e6c3 | devops-constraints-and-operational-patterns |
| 3 | 3 | 6 | c6854cfb3f05487d | devops-constraints-and-operational-patterns |
| 3 | 3 | 7 | 4923f995b7dd8d30 | devops-constraints-and-operational-patterns |
| 3 | 3 | 8 | 774331d4a8c870ab | devops-constraints-and-operational-patterns |
| 3 | 3 | 9 | a7e9607a095beec4 | devops-constraints-and-operational-patterns |
| 3 | 3 | 10 | dd68aa942d60489d | devops-constraints-and-operational-patterns |
| 3 | 3 | 11 | 390771354263113a | devops-constraints-and-operational-patterns |
| 3 | 3 | 12 | 62465bcdfa514618 | devops-constraints-and-operational-patterns |
| 3 | 3 | 13 | 28d1d5f03113d336 | devops-constraints-and-operational-patterns |
| 3 | 3 | 14 | c46e3e0c24487097 | devops-constraints-and-operational-patterns |
| 3 | 3 | 15 | aad29a2014db7765 | devops-constraints-and-operational-patterns |
| 3 | 3 | 16 | 2cffd3edd9941f9d | devops-constraints-and-operational-patterns |
| 3 | 3 | 17 | b1ec5819c34d239f | devops-constraints-and-operational-patterns |
| 3 | 3 | 18 | e091c97bf225bb71 | devops-constraints-and-operational-patterns |
| 3 | 4 | 1 | a01385fe2a4a24db | devops-constraints-and-operational-patterns |
| 3 | 4 | 2 | 2c3b6bb65a405e54 | devops-constraints-and-operational-patterns |
| 3 | 4 | 3 | 49a883f1987d8af2 | devops-constraints-and-operational-patterns |
| 3 | 4 | 4 | 23e0775bddb57158 | devops-constraints-and-operational-patterns |
| 3 | 4 | 5 | f5448d41ef361a0c | devops-constraints-and-operational-patterns |
| 3 | 4 | 6 | a274bf5360228111 | devops-constraints-and-operational-patterns |
| 3 | 4 | 7 | 79731f6640c56b8e | devops-constraints-and-operational-patterns |
| 3 | 4 | 8 | 60230395f3165c75 | devops-constraints-and-operational-patterns |
| 3 | 4 | 9 | 48f350b0201ea04e | devops-constraints-and-operational-patterns |
| 3 | 4 | 10 | 4bffaf30060d2890 | devops-constraints-and-operational-patterns |
| 3 | 4 | 11 | 1266e722ee19d945 | devops-constraints-and-operational-patterns |
| 3 | 4 | 12 | dc050893ec072f83 | devops-constraints-and-operational-patterns |
| 3 | 4 | 13 | a03c206709fcc44c | devops-constraints-and-operational-patterns |
| 3 | 4 | 14 | 43d27d1902ffa1c7 | devops-constraints-and-operational-patterns |
| 3 | 4 | 15 | 4356580533b163c4 | devops-constraints-and-operational-patterns |
| 3 | 5 | 1 | 3d0c7dbab7bb09bc | devops-constraints-and-operational-patterns |
| 3 | 5 | 2 | 1fdc0d665f008abc | devops-constraints-and-operational-patterns |
| 3 | 5 | 3 | dfa23b885e05a2d6 | devops-constraints-and-operational-patterns |
| 3 | 5 | 4 | 3cbe1973f7754320 | devops-constraints-and-operational-patterns |
| 3 | 5 | 5 | 47b4c78667d762ab | devops-constraints-and-operational-patterns |
| 3 | 5 | 6 | 2b45a7892629cfef | devops-constraints-and-operational-patterns |
| 3 | 5 | 7 | e9570435fc3e7567 | devops-constraints-and-operational-patterns |
| 3 | 5 | 8 | a3e2e71da9b977c8 | devops-constraints-and-operational-patterns |
| 3 | 5 | 9 | c666bcf941a8a10d | devops-constraints-and-operational-patterns |
| 3 | 5 | 10 | e45c3744e3ceb1c7 | devops-constraints-and-operational-patterns |
| 3 | 5 | 11 | dc1860d4af3f2ec0 | devops-constraints-and-operational-patterns |
| 3 | 5 | 13 | 739b4fb24214ca64 | devops-constraints-and-operational-patterns |
| 3 | 5 | 14 | 2d67b34a408fc5c1 | devops-constraints-and-operational-patterns |
| 3 | 5 | 15 | 3f93d989796218ea | devops-constraints-and-operational-patterns |
| 3 | 5 | 16 | 0c0befbb215f45df | devops-constraints-and-operational-patterns |
| 3 | 6 | 1 | 5a8f18d6fbf45890 | devops-constraints-and-operational-patterns |
| 3 | 6 | 2 | 9d26c22fa69ecb02 | devops-constraints-and-operational-patterns |
| 3 | 6 | 3 | 82778f2a2dbbafaa | devops-constraints-and-operational-patterns |
| 3 | 6 | 4 | 77911482e94d6cb7 | devops-constraints-and-operational-patterns |
| 3 | 6 | 5 | 849b5949c844c219 | devops-constraints-and-operational-patterns |
| 3 | 6 | 6 | 30aa4f731e8a8ed2 | devops-constraints-and-operational-patterns |
| 3 | 6 | 7 | 527717250744dc75 | devops-constraints-and-operational-patterns |
| 3 | 6 | 8 | 893c2e9ac3afb40c | devops-constraints-and-operational-patterns |
| 3 | 6 | 9 | 88fe4ed7d4b41df8 | devops-constraints-and-operational-patterns |
| 3 | 6 | 10 | 43e700314ae57725 | devops-constraints-and-operational-patterns |
| 3 | 6 | 11 | 78d8dd230c2c36d4 | devops-constraints-and-operational-patterns |
| 3 | 7 | 1 | 753464357b71c7cf | devops-constraints-and-operational-patterns |
| 3 | 7 | 2 | 7f1b9f28ec2314d0 | devops-constraints-and-operational-patterns |
| 3 | 7 | 3 | 2f6655b3274e8381 | devops-constraints-and-operational-patterns |
| 3 | 7 | 4 | f9efdffb9293e807 | devops-constraints-and-operational-patterns |
| 3 | 7 | 5 | 86fb138eb5424380 | devops-constraints-and-operational-patterns |
| 3 | 8 | 1 | 82df234569e89d02 | devops-constraints-and-operational-patterns |
| 3 | 8 | 2 | fa77cf2a7a2c50af | devops-constraints-and-operational-patterns |
| 4 | 1 | 1 | f4a9fe634737e096 | devops-incident-learning-and-resilience |
| 4 | 1 | 2 | c52a9cbd80ce62c5 | devops-incident-learning-and-resilience |
| 4 | 1 | 3 | bdf171d6d21c3aee | devops-incident-learning-and-resilience |
| 4 | 1 | 4 | 511770ae901b8225 | devops-incident-learning-and-resilience |
| 4 | 1 | 5 | ed45478d59acd244 | devops-incident-learning-and-resilience |
| 4 | 1 | 6 | 3beed7b743f61d37 | devops-incident-learning-and-resilience |
| 4 | 1 | 7 | 1b0ff8991528d2d8 | devops-incident-learning-and-resilience |
| 4 | 1 | 8 | 7db94ce01577553d | devops-incident-learning-and-resilience |
| 4 | 1 | 9 | 2939e41111870de9 | devops-incident-learning-and-resilience |
| 4 | 1 | 10 | 513ebd1aa8d17288 | devops-incident-learning-and-resilience |
| 4 | 2 | 1 | 87f38d1d1c0c4bb7 | devops-incident-learning-and-resilience |
| 4 | 2 | 2 | 13bde4b956e83cf8 | devops-incident-learning-and-resilience |
| 4 | 2 | 3 | 730a640ff7483e18 | devops-incident-learning-and-resilience |
| 4 | 2 | 4 | f78e094140a6c0dc | devops-incident-learning-and-resilience |
| 4 | 2 | 5 | 9d28940a44f1330c | devops-incident-learning-and-resilience |
| 4 | 2 | 6 | 1d8b61645092eff1 | devops-incident-learning-and-resilience |
| 4 | 2 | 7 | 130bd0787cff4e50 | devops-incident-learning-and-resilience |
| 4 | 2 | 8 | 7fcef0e9d3980dc7 | devops-incident-learning-and-resilience |
| 4 | 2 | 9 | 803d620da25a23a2 | devops-incident-learning-and-resilience |
| 4 | 2 | 10 | aba90ab4ad7a58c4 | devops-incident-learning-and-resilience |
| 4 | 2 | 14 | ae404b3683afca5f | devops-incident-learning-and-resilience |
| 4 | 2 | 15 | 4f851be82f6fe9c6 | devops-incident-learning-and-resilience |
| 4 | 2 | 16 | 49411f36d47d1cf0 | devops-incident-learning-and-resilience |
| 4 | 2 | 17 | 46d605672d3a06bf | devops-incident-learning-and-resilience |
| 4 | 3 | 1 | fd6f87db4082dfdf | devops-incident-learning-and-resilience |
| 4 | 3 | 2 | 51700bb6869a5aea | devops-incident-learning-and-resilience |
| 4 | 3 | 3 | 927ac5b863505768 | devops-incident-learning-and-resilience |
| 4 | 3 | 4 | 92eb44add3550335 | devops-incident-learning-and-resilience |
| 4 | 3 | 5 | d04dbbfbc74f77a7 | devops-incident-learning-and-resilience |
| 4 | 3 | 6 | 4c3afbc60c098e66 | devops-incident-learning-and-resilience |
| 4 | 3 | 7 | 8e1666ba3d59ccf7 | devops-incident-learning-and-resilience |
| 4 | 3 | 8 | e40e5e8d0b49c933 | devops-incident-learning-and-resilience |
| 4 | 3 | 9 | cbf8a1edcd9eb5b6 | devops-incident-learning-and-resilience |
| 4 | 3 | 10 | d612d687f37cbe42 | devops-incident-learning-and-resilience |
| 4 | 3 | 11 | 68410568cb7a4753 | devops-incident-learning-and-resilience |
| 4 | 4 | 1 | bab3760a37c3f3bc | devops-incident-learning-and-resilience |
| 4 | 4 | 2 | cf93a27c168e890f | devops-incident-learning-and-resilience |
| 4 | 4 | 3 | 66b60067ed338109 | devops-incident-learning-and-resilience |
| 4 | 4 | 4 | 1e7f86c10127990d | devops-incident-learning-and-resilience |
| 4 | 4 | 5 | cf3c611e21b258c6 | devops-incident-learning-and-resilience |
| 4 | 5 | 1 | 0a15bddd504b3315 | devops-incident-learning-and-resilience |
| 4 | 5 | 2 | b67ec6c20a582e91 | devops-incident-learning-and-resilience |
| 4 | 5 | 3 | 46eda4fe176f46df | devops-incident-learning-and-resilience |
| 4 | 5 | 4 | 4b868e0aee9ae211 | devops-incident-learning-and-resilience |
| 4 | 5 | 5 | 30e89d1faaac50b7 | devops-incident-learning-and-resilience |
| 4 | 5 | 6 | 9b7f308815a77f3e | devops-incident-learning-and-resilience |
| 4 | 5 | 7 | 013e081b47898941 | devops-incident-learning-and-resilience |
| 4 | 6 | 1 | f0a0e803e9637cce | devops-incident-learning-and-resilience |
| 4 | 6 | 2 | afcd39559966a470 | devops-incident-learning-and-resilience |
| 4 | 6 | 3 | 9dfd2ad924d31320 | devops-incident-learning-and-resilience |
| 4 | 6 | 4 | 18980e3b7984a6ce | devops-incident-learning-and-resilience |
| 4 | 6 | 5 | 3a8a89f09623f84b | devops-incident-learning-and-resilience |
| 4 | 6 | 6 | 98a893a440e1165b | devops-incident-learning-and-resilience |
| 4 | 6 | 7 | 936cf753c87a6f24 | devops-incident-learning-and-resilience |
| 4 | 6 | 8 | a5e7136a57e5e608 | devops-incident-learning-and-resilience |
| 4 | 6 | 9 | 264d1334b8dad50e | devops-incident-learning-and-resilience |
| 4 | 6 | 10 | a1e265dcbbbf25ce | devops-incident-learning-and-resilience |
| 4 | 6 | 11 | 230af3392507fb45 | devops-incident-learning-and-resilience |
| 4 | 6 | 12 | 3799b63e0401b1c6 | devops-incident-learning-and-resilience |
| 4 | 6 | 13 | ac2fd4cce2b780f8 | devops-incident-learning-and-resilience |
| 4 | 6 | 14 | 415ef7839b834e15 | devops-incident-learning-and-resilience |
| 4 | 6 | 15 | 31a8dfe4dc98e07d | devops-incident-learning-and-resilience |
| 4 | 6 | 16 | 53f22babc6f14186 | devops-incident-learning-and-resilience |
| 4 | 6 | 17 | 94c24d5e1d84854b | devops-incident-learning-and-resilience |
| 4 | 7 | 1 | 4b97b7151b8ee647 | devops-incident-learning-and-resilience |
| 4 | 7 | 2 | 574b5cb8028f0035 | devops-incident-learning-and-resilience |
| 4 | 7 | 3 | 24e6a19f2cca4095 | devops-incident-learning-and-resilience |
| 4 | 7 | 4 | c050da09ff05f1dc | devops-incident-learning-and-resilience |
| 4 | 7 | 5 | a1fe4fa7d67f3b4d | devops-incident-learning-and-resilience |
| 4 | 7 | 6 | 83f987dac5ffaed0 | devops-incident-learning-and-resilience |
| 4 | 7 | 7 | ac6e23c98226ede2 | devops-incident-learning-and-resilience |
| 4 | 7 | 8 | 767471b2ac03b8cf | devops-incident-learning-and-resilience |
| 4 | 7 | 9 | 45d5c96368f5457a | devops-incident-learning-and-resilience |
| 4 | 7 | 10 | 15c3e8b16a543e21 | devops-incident-learning-and-resilience |
| 4 | 7 | 11 | ca3997a6e118dc02 | devops-incident-learning-and-resilience |
