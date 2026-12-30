"""Publish only aggregate results from complete matched trials."""
import json
import re
from pathlib import Path

root = Path(__file__).resolve().parent
reports = root / 'reports'
modes = ['baseline','skill-only','full']
groups = {}
for mode in modes:
    runs = [json.loads(path.read_text()) for path in sorted(reports.glob(f'capacity-*-{mode}.json'))]
    if len(runs)<2 or any(run['mode']!=mode or not run['usage'] for run in runs):
        raise ValueError('Incomplete experiment')
    if any(run['judgments']!=(['cache-capacity'] if mode=='full' else []) for run in runs):
        raise ValueError('Mismatched judgment')
    groups[mode] = runs

reference = groups['baseline']
for runs in groups.values():
    for first, run in zip(reference,runs,strict=True):
        for key in ['model','revision','task','toolBudget','secondsBudget','repeat']:
            if first[key]!=run[key]:
                raise ValueError('Unequal '+key)

summary = dict(qualification='no-observed-improvement',repository='https://github.com/tkem/cachetools',
               revision=reference[0]['revision'],model=reference[0]['model'],challenge='Injected weighted cache replacement defect',
               experiments=[],cost=None)
for mode,runs in groups.items():
    count = len(runs)
    passed = sum(run['success'] for run in runs)
    summary['experiments'].append(dict(mode=mode,runs=count,passed=passed,successRate=passed/count,
        regressionRate=sum(run['regressions']>0 for run in runs)/count,
        tests=sum(int(re.search(r'Ran (\d+) tests',run['tests'])[1]) for run in runs),
        failedTests=sum(len(run['failed']) for run in runs),
        meanSeconds=round(sum(run['duration'] for run in runs)/count,2),
        inputTokens=sum(run['usage']['input_tokens'] for run in runs),
        outputTokens=sum(run['usage']['output_tokens'] for run in runs)))
if len({row['successRate'] for row in summary['experiments']})!=1:
    summary['qualification']='pending-review'
(root/'results.json').write_text(json.dumps(summary,indent=2)+'\n')
lines = ['# M8 · Cachetools qualification','',summary['challenge'], '',summary['revision'], '',
         '| Mode | Passed | Tests | Failed | Regression rate | Mean seconds | Input tokens | Output tokens |',
         '|---|---|---|---|---|---|---|---|']
for row in summary['experiments']:
    lines.append('| {mode} | {passed}/{runs} | {tests} | {failedTests} | {regressionRate:.0%} | {meanSeconds} | {inputTokens} | {outputTokens} |'.format(**row))
lines.extend(['','Cost unavailable. The initial cache-consistency pilot is excluded because its rule concerned stale reads.'])
(reports/'qualification.md').write_text('\n'.join(lines)+'\n')

