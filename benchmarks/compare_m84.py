"""Aggregate only matched payment trials. Trial zero was the pilot."""
import json
from pathlib import Path
from statistics import mean

from m84 import MODES, REPORTS, digest

def compare(first=1, count=3):
    groups = {mode:[] for mode in MODES}
    for trial in range(first,first+count):
        matched = []
        for mode in MODES:
            path = REPORTS/f'{trial}-{mode}'/'report.json'
            record = json.loads(path.read_text())
            if record['experiment_mode']!=mode or record['experiment_id']!=path.parent.name:
                raise ValueError('Wrong experiment')
            for name, expected in record['artifact_paths'].items():
                file = path.parent/name
                if file.exists() and digest(file.read_bytes())!=expected:
                    raise ValueError('Artifact changed: '+str(file))
            if record['tests_passed'] is None or record['tool_calls']!=0:
                raise ValueError('Incomplete trial: '+str(path))
            matched.append(record)
            groups[mode].append(record)
        for key in ('challenge_revision','agent_version','model_id','image','evaluator_hash','timeout','reasoning','tool_budget'):
            if len({r[key] for r in matched})!=1:
                raise ValueError('Unmatched '+key)
        if matched[1]['skill_version']!=matched[2]['skill_version']:
            raise ValueError('Skill mismatch')
    rows = []
    for mode, runs in groups.items():
        rows.append(dict(mode=mode,trials=len(runs),passed=sum(r['success'] for r in runs),
                         success_rate=mean(r['success'] for r in runs),
                         invariant_failure_rate=mean(bool(r['invariant_violations']) for r in runs),
                         regression_rate=mean(bool(r['regressions']) for r in runs),
                         mean_seconds=round(mean(r['execution_duration'] for r in runs),2),
                         input_tokens=sum(r['tokens_used']['input_tokens'] for r in runs),
                         output_tokens=sum(r['tokens_used']['output_tokens'] for r in runs),
                         tool_calls=sum(r['tool_calls'] for r in runs),cost_per_success=None))
    comparisons = []
    for a,b in [(0,1),(1,2),(0,2)]:
        comparisons.append(dict(from_mode=MODES[a],to_mode=MODES[b],
            percentage_points=round(100*(rows[b]['success_rate']-rows[a]['success_rate']),2)))
    controls = [r['applicability_decisions'] for r in groups['full']]
    report = dict(challenge='payment-idempotency',trials=rows,comparisons=comparisons,
                  negative_control_rejections=sum(any(d['id']=='retrieval-quality' and d['decision']=='reject' for d in decisions) for decisions in controls),
                  inference='Descriptive only. One task, small sample, no deterministic seed.',
                  pilot='Trial 0 excluded after concurrent timing and task wording changed.')
    (REPORTS/'comparison.json').write_text(json.dumps(report,indent=2))
    lines = ['# M8.4 · Payment idempotency','',report['inference'],'',report['pilot'],'',
             '| Mode | Success | Invariant failures | Regression rate | Mean seconds | Input tokens | Output tokens |',
             '|---|---|---|---|---|---|---|']
    for row in rows:
        lines.append('| {mode} | {passed}/{trials} | {invariant_failure_rate:.0%} | {regression_rate:.0%} | {mean_seconds} | {input_tokens} | {output_tokens} |'.format(**row))
    lines.extend(['','Cost unavailable. Zero agent tool calls. No unrelated changes.'])
    for row in comparisons:
        lines.append('- {from_mode} → {to_mode} · {percentage_points:+.2f} percentage points'.format(**row))
    lines.append(f"- Irrelevant retrieval-quality judgment rejected in {report['negative_control_rejections']}/{count} Full Runtime trials.")
    (REPORTS/'comparison.md').write_text('\n'.join(lines)+'\n',encoding='utf8')
    return report

if __name__=='__main__':
    print(json.dumps(compare(),indent=2))

