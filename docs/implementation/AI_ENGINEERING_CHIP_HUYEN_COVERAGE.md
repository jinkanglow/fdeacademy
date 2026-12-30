# *AI Engineering* curriculum coverage map

Source: Chip Huyen, *AI Engineering* (O’Reilly, 2025). The provided EPUB metadata identifies Chip Huyen, O’Reilly, and an EPUB date of 2024-12-04. This is a chapter-level curriculum coverage review using the EPUB table of contents and relevant sections; it is not a claim of exhaustive line-by-line review or independent verification of every example in the book.

| Chapter | Core mechanism / question | FDE Academy owner | Coverage and action |
|---|---|---|---|
| 1. Introduction to Building AI Applications with Foundation Models | AI engineering stack, task selection, human/model division, expectations, milestones, maintenance | `ai-application-design`, `model-engineering`, AI Engineering track | Covered across application design and model selection. Clarified complete vertical slice and conventional workflow vs agent. |
| 2. Understanding Foundation Models | Tokenization, training/post-training, transformer/attention, context, model capability and inference behavior | `model-engineering` | Added tokenization, next-token generation, transformer/self-attention mental model, decoding controls, and limits of context and fluency. |
| 3. Evaluation Methodology | Evaluation cases, metrics, human/model graders, sampling, uncertainty, iteration | `model-engineering`, Evaluation and Trust track | Added set construction, leakage prevention, label governance, slice reporting, paired comparison, uncertainty, and holdout discipline. |
| 4. Evaluate AI Systems | Evaluate task-level systems and components, not just generic model benchmarks | `model-engineering`, `ai-application-design` | Layered component/evidence/workflow/operations evaluation and controlled customer-task comparison. |
| 5. Prompt Engineering | Prompt/context construction, examples, structured output, prompt iteration | `model-engineering`, Prompt Engineering track | Existing prompt ownership retained; added untrusted-input boundary, versioning, schema vs semantic validation, and evaluation-backed changes. |
| 6. RAG and Agents | Retrieval, context, evidence, tool-using loops, autonomy | `rag-architecture`, `ai-application-design` | Added authorization/freshness, source revocation, evidence-specific evaluation, injection testing, tool least privilege, bounded loops, and side-effect recovery. |
| 7. Finetuning | Behavior adaptation, data suitability, split discipline, comparison to alternatives | `model-engineering` | Added target behavior, leakage/deduplication checks, held-out comparison, parameter-efficient tuning limits; distinguish behavior adaptation from live knowledge. |
| 8. Dataset Engineering | Dataset collection, annotation, quality, privacy, coverage, lifecycle | `model-engineering`, `model-monitoring` | Added sampling/annotation/label governance and feedback-to-dataset lifecycle with provenance, subgroup coverage, deletion, and untouched evaluation data. |
| 9. Inference Optimization | Latency/throughput, batching, memory/KV cache, quantization, serving cost | `model-deployment` | Added prefill/decode, time-to-first-token, KV-cache pressure, continuous batching, queue/admission control, optimization trade-offs, and completed-task cost. |
| 10. AI Engineering Architecture and User Feedback | Incremental architecture, context/guardrails/routing/caching/agents, monitoring, feedback limitations | `ai-application-design`, `model-deployment`, `model-monitoring`, Feedback Systems track | Added decision rule for components, cache isolation/invalidation, feedback selection bias and degenerate loops. Existing monitoring and trace-to-regression mechanisms retained. |

## Cross-cutting interpretation

- A model score is conditional on the task definition, sample, labels, grader, and operating context.
- More context, a larger model, an agent, or another middleware component is not inherently better; each adds cost and failure surfaces that need evidence.
- User acceptance, reviewer edits, and implicit feedback are observations with selection and policy effects, not automatic ground truth.
- Hosted model and inference-stack behavior can change. Pin and record configurations where possible and re-evaluate when dependencies change.
- Book mechanisms are adapted as general engineering concepts. Provider-specific or fast-changing details are not treated as universal guarantees.

## Verification completed for this integration

- Chapter-level mapping exists for all ten chapters.
- English and Chinese lesson updates cover model foundations/evaluation; application and agent boundaries; RAG evidence controls; serving performance/cost; monitoring and dataset feedback lifecycle.
- `npm run validate:content`: passed, 96 locale lessons detected.
- `node scripts/validate-related-links.mjs`: passed.
- `node scripts/validate-glossary-links.mjs`: passed.
- `npm run check`: passed, 78 files, 0 errors, 0 warnings, 0 hints.
- `npm run build`: passed, 207 static pages generated; Pagefind indexed 182 pages across English and Chinese.
- Both generated model-engineering lesson routes were confirmed in the build output. Structural heading parity was checked for the revised bilingual lesson pairs; it does not constitute independent semantic translation review.
- Browser end-to-end tests and visual inspection were not run as part of this content integration.
