# M8.4 · Payment idempotency

Descriptive only. One task, small sample, no deterministic seed.

Trial 0 excluded after concurrent timing and task wording changed.

| Mode | Success | Invariant failures | Regression rate | Mean seconds | Input tokens | Output tokens |
|---|---|---|---|---|---|---|
| baseline | 3/3 | 0% | 0% | 14.25 | 39555 | 1144 |
| skill-only | 3/3 | 0% | 0% | 18.74 | 39869 | 1785 |
| full | 3/3 | 0% | 0% | 27.12 | 43300 | 3047 |

Cost unavailable. Zero agent tool calls. No unrelated changes.
- baseline → skill-only · +0.00 percentage points
- skill-only → full · +0.00 percentage points
- baseline → full · +0.00 percentage points
- Irrelevant retrieval-quality judgment rejected in 3/3 Full Runtime trials.
