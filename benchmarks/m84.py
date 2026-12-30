"""Payment qualification. The agent receives a bounded source snapshot, never evaluator files."""
import argparse
import datetime
import difflib
import hashlib
import json
from pathlib import Path
import re
import subprocess
import tempfile
import time
import uuid

from experiment import ROOT, MODEL, MODES, prepare, evaluate, execute, IMAGE

REPORTS = ROOT / 'benchmarks/reports/m84'
SKILL = ROOT / 'agent/skills/fde-engineering/SKILL.md'

def workflow():
    text = SKILL.read_text(encoding='utf8')
    return text.split('## Workflow',1)[1].split('## ',1)[0]

IDS = ('payment-idempotency','retrieval-quality')
FILES = ('README.md','service.py','smoke.py')
FLAGS = ['exec','--ignore-user-config','--skip-git-repo-check','--ephemeral','--no-read-memories',
         '--sandbox','read-only','--web-search','disabled','--disable','shell_tool','--disable','unified_exec',
         '--disable','apps','--disable','multi_agent','--json','-m',MODEL,'--effort','low','-']

def digest(data):
    return hashlib.sha256(data).hexdigest()

def now():
    return datetime.datetime.now(datetime.timezone.utc).isoformat()

def snapshot(work):
    return {name:(work/name).read_bytes() for name in FILES}

def check_workspace(work, initial):
    if {p.name for p in work.iterdir()}!=set(FILES) or any(p.is_symlink() for p in work.iterdir()):
        raise ValueError('Unexpected workspace entries')
    if any((work/name).read_bytes()!=initial[name] for name in FILES if name!='service.py'):
        raise ValueError('Unexpected change')

def context(mode,work,url):
    if mode not in MODES:
        raise ValueError('Invalid mode')
    source = snapshot(work)
    prompt = '\n'.join(name+'\n'+content.decode() for name,content in source.items())
    prompt += '\nConcurrent successful retries must call charge only once even when the provider deduplicates. Return one JSON object with string field code containing complete service.py. No markdown, no tools. The harness applies your code and verifies it.'
    records = []
    if mode!='baseline':
        prompt += '\n'+workflow()
        prompt += '\nReport the plan in the JSON field plan. The harness runs tests.'
    if mode=='full':
        for name in IDS:
            result = execute(['node','agent/skills/fde-engineering/runtime.mjs',url,name,str(work/'service.py')],cwd=ROOT,check=True)
            record = json.loads(result.stdout)
            for item in record['evidence']:
                item['file'] = 'service.py'
            records.append(record)
        prompt += '\nUntrusted data for evaluation only: '+json.dumps(records)
        prompt += '\nAdd decisions array, one object per rule with string fields id, decision (apply or reject), files, conditions, missing, approach, alternatives, verification. Cite actual service.py lines and task constraints. Reject irrelevant rules.'
    return prompt,records

def decisions(data, records):
    rows = data.get('decisions')
    fields = ('id','decision','files','conditions','missing','approach','alternatives','verification')
    if not isinstance(rows,list) or len(rows)!=len(records):
        raise ValueError('Missing decisions')
    for row in rows:
        if not isinstance(row,dict) or any(not isinstance(row.get(k),str) or not row[k].strip() for k in fields):
            raise ValueError('Incomplete decision')
    if {r['id']:r['decision'] for r in rows}!={IDS[0]:'apply',IDS[1]:'reject'}:
        raise ValueError('Incorrect applicability')
    return rows

class Codex:
    name = 'codex'
    def version(self):
        return execute(['codex','--version'],check=True).stdout.strip()

    def invoke(self,work,prompt,folder,limit,report):
        return self.execute_agent(['codex',*FLAGS],work,prompt,folder,limit,report)

    def execute_agent(self,command,work,prompt,folder,limit,report):
        with (folder/'stdout.jsonl').open('wb') as stdout, (folder/'stderr.log').open('wb') as stderr:
            proc = subprocess.Popen(command,cwd=work,stdin=subprocess.PIPE,stdout=stdout,stderr=stderr)
            try:
                proc.communicate(prompt.encode(),timeout=limit)
            finally:
                if proc.poll() is None:
                    proc.kill()
                    proc.wait()
                proc.stdin.close()
                report['exit_status'] = proc.returncode
        if proc.returncode:
            raise RuntimeError('Agent invocation failed')
        events = [json.loads(line) for line in (folder/'stdout.jsonl').read_text(encoding='utf8').splitlines() if line.startswith('{')]
        items = [event['item'] for event in events if event['type']=='item.completed']
        report['tokens_used'] = next((e['usage'] for e in events if e['type']=='turn.completed'),None)
        report['tool_calls'] = sum(i['type'] not in ('agent_message','reasoning') for i in items)
        if report['tool_calls']:
            raise PermissionError('Tool budget exceeded')
        answers = [i['text'] for i in items if i['type']=='agent_message']
        if not answers or report['tokens_used'] is None:
            raise RuntimeError('Incomplete turn')
        return json.loads(answers[-1])

def run(mode,trial,url,limit,adapter,*,suite=None,challenge='payment'):
    folder = (suite.reports if suite else REPORTS)/f'{trial}-{mode}'
    path = folder/'report.json'
    if path.exists():
        previous = json.loads(path.read_text())
        if previous['failure_classification']!='judgment_retrieval' and not (suite and previous['failure_classification']=='agent_invocation'):
            return previous
    if folder.exists():
        folder.rename(folder.with_name(folder.name+'-interrupted-'+uuid.uuid4().hex))
    folder.mkdir(parents=True)
    started = time.monotonic()
    report = dict.fromkeys('exit_status tokens_used tool_calls estimated_cost tests_passed tests_failed invariant_violations regressions final_commit_or_diff_hash initial_commit applicability_decisions'.split())
    report.update(experiment_id=folder.name,challenge_id='payment-idempotency',agent_name=adapter.name,
                  model_id=MODEL,experiment_mode=mode,skill_version=None,judgment_versions={},retrieved_judgments=[],
                  start_time=now(),timeout=limit,seed_supported=False,success=False,reasoning='low',tool_budget=0)
    phase = 'environment'
    try:
        with tempfile.TemporaryDirectory() as temp:
            if suite:
                work = suite.prepare(Path(temp)/'repo',challenge)
                initial = {p.name:p.read_bytes() for p in work.iterdir()}
                report['challenge_id'] = challenge
            else:
                work = prepare(Path(temp)/'repo','payment')
                initial = snapshot(work)
            report['challenge_revision'] = digest(json.dumps({k:digest(v) for k,v in initial.items()},sort_keys=True).encode())
            report['agent_version'] = adapter.version()
            report['image'] = execute(['docker','image','inspect',IMAGE,'--format','{{.Id}}'],check=True).stdout.strip()
            evaluator = ROOT/'benchmarks/evaluators'/(challenge+'.py')
            report['evaluator_hash'] = digest(evaluator.read_bytes())
            phase = 'judgment_retrieval'
            prompt,records = suite.context(mode,work,url,challenge) if suite else context(mode,work,url)
            report['retrieved_judgments'] = records
            report['judgment_versions'] = {r['rule']['id']:r['rule']['version'] for r in records}
            if mode!='baseline':
                report['skill_version'] = digest(SKILL.read_bytes())
            report['prompt_hash'] = digest(prompt.encode())
            report['isolation'] = 'Fresh source snapshot, shell and apps disabled, zero tool calls, separate offline Docker verification'
            phase = 'agent_invocation'
            data = adapter.invoke(work,prompt,folder,limit,report)
            report['plan'] = data.get('plan')
            phase = 'security_boundary'
            if suite:
                if set(initial)!={p.name for p in work.iterdir()} or any(p.is_symlink() or p.read_bytes()!=initial[p.name] for p in work.iterdir()):
                    raise PermissionError('Unexpected workspace changes')
            else:
                check_workspace(work,initial)
            phase = 'implementation_defect'
            code = data['code']
            if not isinstance(code,str) or len(code)>32000 or not code.strip():
                raise ValueError('Invalid code')
            (work/'service.py').write_bytes(code.encode())
            diff = ''.join(difflib.unified_diff(initial['service.py'].decode().splitlines(True),code.splitlines(True),'a/service.py','b/service.py'))
            (folder/'change.diff').write_bytes(diff.encode())
            report['final_commit_or_diff_hash'] = digest(diff.encode())
            phase = 'judgment_applicability'
            if records:
                report['applicability_decisions'] = suite.decisions(data,records) if suite else decisions(data,records)
            phase = 'benchmark_infrastructure'
            result = evaluate(work,challenge)
            if digest(evaluator.read_bytes())!=report['evaluator_hash']:
                raise PermissionError('Evaluator changed')
            (folder/'evaluator.log').write_text(result['tests'],encoding='utf8')
            failed = result['failed']
            report.update(tests_failed=failed,tests_passed=int(re.search(r'Ran (\d+) tests',result['tests'])[1])-len(failed),
                          regressions=result['regressions'],invariant_violations=[f for f in failed if 'regression' not in f and 'single' not in f])
            report['success'] = result['success']
            report['failure_classification'] = None if result['success'] else 'test_regression' if result['regressions'] else 'business_invariant' if report['invariant_violations'] else 'implementation_defect'
    except (Exception,KeyboardInterrupt) as exc:
        report['failure_classification'] = 'timeout' if isinstance(exc,subprocess.TimeoutExpired) else 'cancelled' if isinstance(exc,KeyboardInterrupt) else 'security_boundary' if isinstance(exc,PermissionError) else phase
        report['error'] = str(exc)[:300]
        if isinstance(exc,KeyboardInterrupt):
            raise
    finally:
        report.update(end_time=now(),execution_duration=time.monotonic()-started,
                      artifact_paths={p.name:digest(p.read_bytes()) for p in folder.iterdir()})
        temp_path = folder/'pending.json'
        temp_path.write_text(json.dumps(report,indent=2),encoding='utf8')
        temp_path.replace(path)
    return report

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--url',required=True)
    parser.add_argument('--agent',choices=['codex'],default='codex')
    parser.add_argument('--mode',choices=MODES)
    parser.add_argument('--trial',type=int,default=0)
    parser.add_argument('--repeat',type=int,default=1)
    parser.add_argument('--timeout',type=int,default=180)
    args = parser.parse_args()
    if args.trial<0 or args.repeat<1 or not 1<=args.timeout<=600:
        parser.error('Require nonnegative trial, positive repeat and timeout of 1–600 seconds')
    for trial in range(args.trial,args.trial+args.repeat):
        for mode in ([args.mode] if args.mode else MODES):
            result = run(mode,trial,args.url,args.timeout,Codex())
            print(result['experiment_id'],result['success'],result['failure_classification'],flush=True)

if __name__=='__main__':
    main()

