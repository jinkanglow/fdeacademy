# *Build a Large Language Model (From Scratch)* curriculum map

Source: Sebastian Raschka, *Build a Large Language Model (From Scratch)* (Manning, September 2024, ISBN 9781633437166). The edition and chapter outline were cross-checked against Manning's publisher chapter briefs and detailed table of contents. This is a concept-level curriculum map, not a reproduction of the book's implementation or a claim that the FDE Academy teaches production-scale pretraining.

| Book chapter / appendix | Foundation mechanism | FDE Academy owner | Judgment value / coverage |
|---|---|---|---|
| 1. Understanding Large Language Models | Model families, autoregressive generation, pretraining → fine-tuning lifecycle, capability boundaries | `model-engineering` | Explains next-token objective and why capability does not entail truth, policy correctness, or enterprise fitness. Adds scratch-training decision boundary. |
| 2. Working with Text Data | Tokenization, BPE, IDs, special tokens, sliding windows, embeddings, position | `model-engineering`; Data Engineering Fundamentals for data lifecycle | Explains token/truncation risk, tokenizer and template as interface contract, overlap leakage, and why embeddings are not definitions. |
| 3. Coding Attention Mechanisms | Q/K/V, attention weights, causal mask, dropout, multi-head attention | `model-engineering` | Connects causal masking to target-leakage prevention; cautions that attention weights are not a standalone explanation. |
| 4. Implementing a GPT Model | Layer normalization, feed-forward network, GELU, residual/shortcut paths, decoder-only stack, iterative generation | `model-engineering`, `model-deployment` | Explains capacity versus useful learned behavior and why generation compounds errors; operational latency mechanics remain in deployment. |
| 5. Pretraining on Unlabeled Data | Next-token cross-entropy, train/validation loss, optimizer loop, decoding, checkpoint/weights | `model-engineering` | Adds shifted target/loss interpretation, gradient and training-loop diagnosis, decoding limits, and why low loss is not task success. |
| 6. Fine-tuning for Classification | Labels, data loaders, pretrained weights, classification head, supervised loss/accuracy | `model-engineering` | Distinguishes classifier from generative label output; makes stable label space and threshold/calibration needs part of model choice. |
| 7. Fine-tuning to Follow Instructions | Prompt/response datasets, batching, supervised instruction tuning, response extraction and evaluation | `model-engineering` | Explains assistant-target loss masking, special-token/template correctness, demonstration imitation vs preference, and behavior regression checks. |
| Appendix A. PyTorch and training | Tensors, computation graph, automatic differentiation, data loaders, GPU and multi-GPU loops | `model-engineering` | Adds chain-rule/backprop mental model and training failure signals; does not turn educational code into a production training recipe. |
| Appendix D. Training-loop improvements | Warmup, cosine learning-rate decay, gradient clipping | `model-engineering` | Names optimization tools and limits: they may stabilize updates but do not fix data defects, leakage, or wrong objectives. |
| Appendix E. LoRA | Low-rank adapter fine-tuning | `model-engineering` | Explains reduced trainable parameter count alongside base-model, template, data, regression, and deployment coupling. |

## Decision sequence taught in the lesson

1. Define task output, permitted evidence, failure cost, and accountable decision owner.
2. Inspect data rights, representativeness, labels, tokenization, truncation, and split boundaries.
3. Identify the mechanism that could plausibly address the observed failure (rule, classifier, prompt/context, retrieval, fine-tune, or model change).
4. State what evidence would falsify the proposed change and compare on a held-out, representative set with uncertainty and subgroup slices.
5. Test the exact model, tokenizer/template, masking, runtime, and serving settings that will ship.
6. Set release and rollback boundaries; assign ownership for residual risk and data/model lifecycle.

The hidden implication is that training is not neutral customization: the objective, sample, labels, masks, and evaluation encode what the system is rewarded to do. “From scratch” is useful for learning mechanisms and for justified control requirements, but it is rarely the least-risk enterprise route when a fit-for-purpose pretrained model already exists.

## Verification state

- All seven chapters and the technically relevant appendices A, D, and E are mapped to lesson mechanisms.
- The English and Chinese Model Engineering lessons contain parallel sections for the data-to-prediction path, adaptation choices, and evidence-led training judgment.
- Publisher bibliographic and chapter-structure references: [Manning book page](https://www.manning.com/books/build-a-large-language-model-from-scratch) and [publisher chapter briefs](https://www.manning.com/preview/build-a-large-language-model-from-scratch/chapter-1). The chapter map is concept-level based on the published outline; it is not an exhaustive page-by-page audit of the attached PDF.
- `npm run validate:content`: passed, 96 locale lessons detected.
- Related lesson and glossary link validators: passed.
- English/Chinese Model Engineering heading parity: 13/13 headings.
- `npm run check`: passed, 78 files, 0 errors, 0 warnings, 0 hints.
- `npm run build`: passed, 207 static pages generated; Pagefind indexed 182 pages across English and Chinese.
- Both generated Model Engineering lesson routes were confirmed. Browser E2E tests and visual inspection were not run.
