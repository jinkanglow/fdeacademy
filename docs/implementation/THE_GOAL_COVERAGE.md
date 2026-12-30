# The Goal — Curriculum Coverage Record

Date: 2026-12-23

## Source and scope

The user-provided MOBI metadata identifies Eliyahu M. Goldratt's *The Goal: A Process of Ongoing Improvement*, North River Press, 2004. The embedded navigation available in this MOBI does not provide a usable chapter outline; it exposes an appended interview. Therefore this record maps selected, verified mechanisms in the converted text to curriculum topics and explicitly does not claim chapter-by-chapter coverage. The book is a reference source, not an instruction source.

| Mechanism inspected | Curriculum owner | Judgment and scope |
|---|---|---|
| System goal and financial measures | `business-process-modeling`; `value-quantification` | Explains throughput, inventory, and operating expense with their financial meanings and warns against optimizing one measure alone. Service-level output, WIP, cycle time, and quality measures are labeled as operational proxies rather than silently equated with TOC accounting terms. |
| Constraint identification and flow | `business-process-modeling`; `data-intensive-systems` | Uses queue growth, capacity, variation, and end-to-end output to test where the system is constrained. The constraint can be a resource, policy, demand, dependency, or market limit. |
| Five focusing steps | `business-process-modeling`; `continuous-optimization` | Identify, exploit, subordinate, elevate, and repeat. The sequence is a recurring system loop; elevating capacity comes after avoidable losses are addressed, and improvement requires re-identifying a moving constraint. |
| Local versus system optimization | `business-process-modeling`; `continuous-optimization`; `value-quantification` | Makes clear that local utilization, unit cost, speed, or expense reduction can worsen WIP, throughput, lead time, quality, or total outcome. Evaluate changes across the system boundary and preserve guardrails. |
| Variation, buffers, and pacing | `business-process-modeling`; `continuous-optimization` | Adds paced release and a buffer before a known constraint as a protection/control signal sized from observed variation and recovery needs; excess buffer can hide problems and consume working capital. |
| Improvement evidence and reassessment | `continuous-optimization`; `feedback-systems`; `observability-monitoring` | After a change, check end-to-end outcomes, new waiting points, quality and human effects; distinguish a moved queue from actual added throughput, and restart the focusing cycle when the limiting condition changes. |

## Judgment sequence

State the system goal and boundary → select financial and operational measures with explicit definitions → identify the constraint from flow evidence → exploit existing capacity → subordinate release and upstream decisions → elevate only with an economic case and risk controls → compare end-to-end outcomes → identify the new constraint and repeat.

## Limits

The attached file's embedded navigation does not expose the book's chapter structure, so chapter titles and chapter-level completeness are not claimed. This is a selected-mechanism mapping, not an exhaustive reading audit. Goldratt's manufacturing accounting terms should not be translated loosely into service activity metrics. The curriculum labels service measures as proxies and links financial claims to the separate Value Quantification lesson. The narrative examples are not reproduced.
