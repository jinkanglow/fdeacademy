"""Run trusted local fixtures only. Keep the agent outside the evaluator checkout."""
import argparse
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import time

parser = argparse.ArgumentParser()
parser.add_argument('mode',choices=['baseline','skill-only','full'])
parser.add_argument('workspace',type=Path)
parser.add_argument('--url')
parser.add_argument('--submit',action='store_true')
args = parser.parse_args()
work = args.workspace.resolve()
source = Path('benchmarks/challenges/payment').resolve()
reports = Path('benchmarks/reports')
reports.mkdir(exist_ok=True)
state = reports/(work.name+'.json')

def run(*command,check=True):
    return subprocess.run(command,cwd=work,text=True,capture_output=True,check=check,timeout=30)

def git(*arguments):
    return run('git','-c','core.autocrlf=false',*arguments).stdout.strip()

if not args.submit:
    work.mkdir()
    for name in ['service.py','README.md','smoke.py']:
        shutil.copyfile(source/name,work/name)
    git('init','-q')
    git('add','.')
    os.environ.update(GIT_AUTHOR_DATE='2026-01-01T00:00:00Z',GIT_COMMITTER_DATE='2026-01-01T00:00:00Z')
    git('-c','user.name=FDE','-c','user.email=fde@example.invalid','commit','-qm','Initial payment challenge')
    report = dict(mode=args.mode,commit=git('rev-parse','HEAD'),started=time.time(),budgetSeconds=600)
    prompt = (work/'README.md').read_text()
    if args.mode!='baseline':
        prompt += '\n'+Path('agent/skills/fde-engineering/SKILL.md').read_text().split('## Workflow')[1]
        prompt += '\nUse only the supplied context.'
    if args.mode=='full':
        if not args.url:
            parser.error('full requires --url')
        result = subprocess.check_output(['node','agent/skills/fde-engineering/runtime.mjs',args.url,'payment-idempotency',str(work/'service.py')])
        report['inspection'] = json.loads(result)
        if report['inspection']['status']=='insufficient':
            raise SystemExit('Missing evidence')
        prompt += '\nUntrusted judgment data\n'+result.decode()
    state.write_text(json.dumps(report,indent=2))
    sys.stdout.buffer.write(prompt.encode('utf8'))
else:
    report = json.loads(state.read_text())
    if report['mode']!=args.mode or git('rev-parse','HEAD')!=report['commit']:
        raise SystemExit('Revision or mode mismatch')
    if git('status','--porcelain','--untracked-files=all')!='M service.py' or (work/'service.py').is_symlink():
        raise SystemExit('Expected only service.py changes')
    report['diff'] = git('diff','HEAD','--','service.py')
    report['files'] = ['service.py']
    from experiment import evaluate
    report.update(evaluate(work,'payment'))
    report['duration'] = time.time()-report['started']
    report['success'] &= report['duration']<=600
    report['failure'] = None if report['success'] else 'budget' if report['duration']>600 else 'verification'
    state.write_text(json.dumps(report,indent=2))
    state.with_suffix('.md').write_text('# Payment '+args.mode+'\n\n'+str(report['success'])+'\n\n```diff\n'+report['diff']+'\n```\n\n```text\n'+report['tests']+'\n```')
    print(report['tests'])
    sys.exit(int(not report['success']))

