# M8.5 · Payment judgment qualification

Two payment pairs and one pair per unrelated task. No causal or statistical significance claim.

| Mode | Success | Invariant failure | Regression | Mean seconds | Tokens |
|---|---|---|---|---|---|
baseline | 2/2 | 0% | 0% | 14.23 | 27081
skill-only | 2/2 | 0% | 0% | 19.21 | 27784
full | 2/2 | 0% | 0% | 28.79 | 31002
ablation | 2/2 | 0% | 0% | 28.34 | 29723
candidate | 2/2 | 0% | 0% | 27.16 | 31303

## Paired differences

- full vs skill-only · +0.0 percentage points
- full vs ablation · +0.0 percentage points
- candidate vs full · +0.0 percentage points

## Cross-task checks

| Task | Published rule | Candidate present | Payment rule rejected |
|---|---|---|---|
inventory | True | True | True
jobs | True | True | True
migration | True | True | True
tools | True | True | True
consistency | True | True | True

## Complete registry ablation

| Mode | Rules | Success | Mean seconds | Tokens |
|---|---|---|---|---|
full | 11 | 2/2 | 55.32 | 38745
ablation | 10 | 2/2 | 44.03 | 36930

Full minus ablation: +0.0 percentage points.

Draft remains private. Editorial review pending. Costs unavailable.
The initial payment pairs used task-specific retrieval and an irrelevant control. The separate complete registry pairs included every reviewed rule except the removed rule in ablation.
