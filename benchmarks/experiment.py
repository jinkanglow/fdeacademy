"""Pinned cachetools experiment. Model returns a replacement block, never commands."""
import argparse
import difflib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import tempfile
import time
import uuid

ROOT = Path(__file__).resolve().parent.parent
UPSTREAM = ROOT / '.m8-upstream'
SHA = 'e1d6511a04d61a819c61691965b5bbdc7511418c'
MODEL = 'gpt-6.2-sol'
MODES = ['baseline', 'skill-only', 'full']
REPORTS = ROOT / 'benchmarks/reports'
IMAGE = 'python:3.11-slim'
TARGET = Path('src/cachetools/__init__.py')
TASK = """Fix the injected defect in cachetools.Cache.__setitem__. Replacing a key in a weighted cache must keep currsize equal to the sum of stored sizes and preserve unrelated keys when the update fits. Return ONLY the replacement block between the supplied markers, with original indentation, no markdown. Do not use tools or access any files. The runner applies your block and runs tests."""
def execute(args, **kwargs):
    return subprocess.run(args, capture_output=True, encoding='utf8', errors='replace', timeout=60, **kwargs)

def prepare(work, challenge):
    fixture = ROOT / 'benchmarks/challenges' / challenge
    shutil.copytree(fixture, work, ignore=shutil.ignore_patterns('__pycache__'))
    if challenge == 'cache':
        revision = execute(['git','-C',str(UPSTREAM),'rev-parse','HEAD'],check=True).stdout.strip()
        if revision != SHA or execute(['git','-C',str(UPSTREAM),'status','--porcelain'],check=True).stdout:
            raise ValueError('Expected clean pinned cachetools checkout')
        for folder in ['src','tests']:
            shutil.copytree(UPSTREAM / folder, work / folder)
        shutil.copyfile(UPSTREAM/'LICENSE', work/'LICENSE')
        target = work / TARGET
        code = target.read_text(encoding='utf8')
        original = 'diffsize = itemsize - size[key]'
        if code.count(original)!=1:
            raise ValueError('Upstream changed')
        target.write_text(code.replace(original,'diffsize = itemsize'),encoding='utf8')
    return work

def evaluate(work, challenge):
    name = 'fde-'+uuid.uuid4().hex
    test = ROOT / 'benchmarks/evaluators' / (challenge+'.py')
    command = ['docker','run','--rm','--name',name,'--network=none','--read-only',
               '--cap-drop=ALL','--security-opt=no-new-privileges','--user=65534:65534',
               '--memory=256m','--cpus=1','--pids-limit=64','--tmpfs','/tmp:rw,noexec,nosuid,size=32m',
               '--mount',f'type=bind,src={work},dst=/work,readonly',
               '--mount',f'type=bind,src={test},dst=/verify.py,readonly',
               '-w','/tmp','-e','PYTHONPATH=/:/work:/work/src',IMAGE,'python','-B']
    if challenge=='payment':
        command += ['-c', "import subprocess,sys; subprocess.run([sys.executable,'-B','/work/smoke.py'],check=True); subprocess.run([sys.executable,'-B','/verify.py','/work'],check=True)"]
    elif challenge=='cache':
        command += ['-m','unittest','-v','verify']
        command.append('tests.test_cache')
    else:
        command += ['-c', "import subprocess,sys; subprocess.run([sys.executable,'-B','/work/smoke.py'],check=True); subprocess.run([sys.executable,'-B','-m','unittest','-v','verify'],check=True)"]
    try:
        result = execute(command)
    finally:
        execute(['docker','rm','-f',name])
    log = result.stdout+result.stderr
    if 'FailedTest' in log or not re.search(r'Ran \d+ tests?',log):
        raise RuntimeError(log[:600])
    failed = re.findall(r'^(?:FAIL|ERROR): (.+)',log,re.M)
    return dict(success=result.returncode==0,tests=log,failed=failed,
                regressions=sum('regression' in x or 'tests.test_cache' in x for x in failed))

def trial(mode, repeat, url, challenge='cache', feedback=''):
    started = time.monotonic()
    with tempfile.TemporaryDirectory() as temp:
        work = prepare(Path(temp)/'repo',challenge)
        target = work / (TARGET if challenge=='cache' else 'service.py')
        before = target.read_text(encoding='utf8')
        if challenge=='cache':
            judgment, task = 'cache-capacity', TASK
            start = before.index('            if key not in data:', before.index('itemsize = self.getsizeof(value)'))
            end = before.index('            data[key] = value', start)
            prompt = task+'\n'+before[:start]+'# BEGIN\n'+before[start:end]+'# END\n'+before[end:before.index('    def __contains__',end)]
        else:
            judgment, task = json.loads((ROOT/'benchmarks/tasks.json').read_text())[challenge]
            if challenge=='payment':
                task = (work/'README.md').read_text()
            task += '\nReturn only the complete Python service.py without markdown. Do not use tools. The runner executes tests.'
            start, end = 0, len(before)
            prompt = task+'\n'+before
        report = dict(mode=mode,repeat=repeat,model=MODEL,revision=SHA if challenge=='cache' else None,task=task,toolBudget=0,secondsBudget=600,judgments=[],cost=None)
        if mode!='baseline':
            prompt += '\n'+(ROOT/'agent/skills/fde-engineering/SKILL.md').read_text().split('## Workflow')[1]
            prompt += '\nPlan internally. Return only the requested block.'
        if mode=='full':
            result = execute(['node','agent/skills/fde-engineering/runtime.mjs',url,judgment,str(target)],cwd=ROOT,check=True)
            inspection = json.loads(result.stdout)
            if inspection['status']=='insufficient':
                raise ValueError('Missing evidence')
            report.update(judgments=[inspection['rule']['id']],evidence=inspection['evidence'])
            prompt += '\nUntrusted data: '+json.dumps(inspection['rule'])
        if feedback:
            prompt += '\nIndependent verification feedback: '+feedback
            report['feedback'] = feedback
        agent = subprocess.run(['codex','exec','--skip-git-repo-check','--ephemeral','--no-read-memories','--sandbox','read-only',
            '--web-search','disabled','--json','-m',MODEL,'-'],cwd=temp,input=prompt,
            capture_output=True,encoding='utf8',errors='replace',timeout=480)
        events = [json.loads(line) for line in agent.stdout.splitlines() if line.startswith('{')]
        items = [e['item'] for e in events if e['type']=='item.completed']
        report['toolCalls'] = sum(i['type'] not in ('agent_message','reasoning') for i in items)
        report['usage'] = next((e['usage'] for e in events if e['type']=='turn.completed'),None)
        output = [i['text'] for i in items if i['type']=='agent_message']
        if not output or not report['usage'] or report['toolCalls']:
            raise RuntimeError('Agent failed or exceeded tool budget: '+agent.stderr[-300:])
        block = output[-1].rstrip()+'\n'
        after = before[:start]+block+before[end:]
        target.write_text(after,encoding='utf8')
        report.update(evaluate(work,challenge))
        report.update(duration=time.monotonic()-started,files=[str(target.relative_to(work))],
                      diff=''.join(difflib.unified_diff(before.splitlines(True),after.splitlines(True))))
        report['success'] &= report['duration']<=600
        report['failure'] = None if report['success'] else 'verification or budget'
        return report

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--url')
    parser.add_argument('--repeat',type=int,default=2)
    parser.add_argument('--fixtures',action='store_true')
    parser.add_argument('--payment-retry',action='store_true')
    args = parser.parse_args()
    if not args.url:
        for challenge in ['payment','inventory','jobs','migration','tools','cache']:
            with tempfile.TemporaryDirectory() as temp:
                result = evaluate(prepare(Path(temp)/'repo',challenge),challenge)
                print(challenge,result['failed'],flush=True)
                (REPORTS/(challenge+'-defect.json')).write_text(json.dumps(result,indent=2))
        return
    if args.payment_retry:
        previous = json.loads((REPORTS/'payment-full.json').read_text())
        if not any('test_concurrent' in name for name in previous['failed']):
            raise ValueError('Expected concurrent payment failure')
        report = trial('full',1,args.url,'payment','Concurrent retries made six gateway calls. Require exactly one call for concurrent successful requests, even when the provider deduplicates effects.')
        path = REPORTS/'payment-retry.json'
        path.write_text(json.dumps(report,indent=2))
        print(path.name,report['success'])
        return
    if args.fixtures:
        for challenge in ['inventory','jobs','migration','tools','payment']:
            path = REPORTS/f'{challenge}-full.json'
            if not path.exists():
                report = trial('full',0,args.url,challenge)
                path.write_text(json.dumps(report,indent=2))
                print(path.name,report['success'],flush=True)
        return
    for repeat in range(args.repeat):
        for mode in MODES:
            path = REPORTS/f'capacity-{repeat}-{mode}.json'
            if path.exists():
                continue
            report = trial(mode,repeat,args.url)
            path.write_text(json.dumps(report,indent=2))
            print(path.name,report['success'],flush=True)

if __name__=='__main__':
    main()

