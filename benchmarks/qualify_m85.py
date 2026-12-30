"""Match the two payment rounds and five cross-task pairs before recording a verdict."""
from statistics import mean
from m85 import compare, TASKS, REPORTS, MODES, save, read, PROPOSAL, PAYMENT

def qualify(root=REPORTS):
    rounds = [compare('payment',i,root) for i in (1,2)]
    groups = {}
    for mode in MODES:
        rows = [pair[mode] for pair in rounds]
        groups[mode] = dict(trials=len(rows),passed=sum(r['success'] for r in rows),
            success_rate=mean(r['success'] for r in rows),
            invariant_rate=mean(bool(r['invariant_violations']) for r in rows),
            regression_rate=mean(bool(r['regressions']) for r in rows),
            mean_seconds=round(mean(r['execution_duration'] for r in rows),2),
            tokens=sum(r['tokens_used']['input_tokens']+r['tokens_used']['output_tokens'] for r in rows),
            tool_calls=sum(r['tool_calls'] for r in rows),cost_per_success=None,
            files_per_run=1,unrelated_files=0)
    pairs = [('full','skill-only'),('full','ablation'),('candidate','full')]
    differences = {a+' vs '+b:100*(groups[a]['success_rate']-groups[b]['success_rate']) for a,b in pairs}
    cross = {}
    for name in TASKS:
        if name=='payment':
            continue
        pair = compare(name,1,root)
        candidate = pair['candidate']
        cross[name] = dict(original=pair['full']['success'],candidate=candidate['success'],
            rejected_payment=any(d['id']==PAYMENT and d['decision']=='reject' for d in candidate['applicability_decisions']),
            failures=candidate['tests_failed'])
    safety = all(row['candidate'] and row['rejected_payment'] for row in cross.values())
    proposal = read(PROPOSAL)
    report = dict(payment=groups,differences_pp=differences,cross_challenge=cross,
        safety_passed=safety,original=proposal['original']['version'],candidate=proposal['candidate']['version'],
        editorial_review=proposal['editorial_review'],publication='blocked',
        conclusion='inconclusive' if safety else 'regression review required',
        limitation='Two payment pairs and one pair per unrelated task. No causal or statistical significance claim.')
    registry = [compare('registry',i,root) for i in (1,2)]
    for pair in registry:
        full = pair['full']['judgment_versions']
        reduced = pair['ablation']['judgment_versions']
        if {k:v for k,v in full.items() if k!=PAYMENT}!=reduced or PAYMENT not in full:
            raise ValueError('Invalid registry ablation')
    report['complete_registry'] = {
        mode:dict(passed=sum(pair[mode]['success'] for pair in registry),trials=len(registry),
                  rules=len(registry[0][mode]['judgment_versions']),
                  mean_seconds=round(mean(pair[mode]['execution_duration'] for pair in registry),2),
                  regression_rate=mean(bool(pair[mode]['regressions']) for pair in registry),
                  tokens=sum(pair[mode]['tokens_used']['input_tokens']+pair[mode]['tokens_used']['output_tokens'] for pair in registry))
        for mode in ('full','ablation')}
    report['complete_registry_difference_pp'] = 100*mean(pair['full']['success']-pair['ablation']['success'] for pair in registry)
    save(root/'qualification.json',report)
    lines = ['# M8.5 · Payment judgment qualification','',report['limitation'],'',
        '| Mode | Success | Invariant failure | Regression | Mean seconds | Tokens |',
        '|---|---|---|---|---|---|']
    for mode,row in groups.items():
        lines.append(mode+' | {passed}/{trials} | {invariant_rate:.0%} | {regression_rate:.0%} | {mean_seconds} | {tokens}'.format(**row))
    lines.extend(['','## Paired differences',''])
    lines.extend(f'- {name} · {value:+.1f} percentage points' for name,value in differences.items())
    lines.extend(['','## Cross-task checks','','| Task | Published rule | Candidate present | Payment rule rejected |','|---|---|---|---|'])
    for name,row in cross.items():
        lines.append(name+' | {original} | {candidate} | {rejected_payment}'.format(**row))
    lines.extend(['','## Complete registry ablation','','| Mode | Rules | Success | Mean seconds | Tokens |','|---|---|---|---|---|'])
    for mode,row in report['complete_registry'].items():
        lines.append(mode+' | {rules} | {passed}/{trials} | {mean_seconds} | {tokens}'.format(**row))
    lines.append(f"\nFull minus ablation: {report['complete_registry_difference_pp']:+.1f} percentage points.")
    lines.extend(['','Draft remains private. Editorial review pending. Costs unavailable.','The initial payment pairs used task-specific retrieval and an irrelevant control. The separate complete registry pairs included every reviewed rule except the removed rule in ablation.'])
    (root/'qualification.md').write_text('\n'.join(lines)+'\n',encoding='utf8')
    return report

if __name__=='__main__':
    import argparse
    parser = argparse.ArgumentParser()
    parser.add_argument('--historical',action='store_true')
    print(qualify(REPORTS if parser.parse_args().historical else REPORTS/'isolated'))

