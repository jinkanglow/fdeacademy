"""M8.5 qualification with private, schema-checked candidates."""
import argparse
import json
import shutil
from pathlib import Path

import m84
from contradictions import detect
from isolated_codex import ContainerCodex
from experiment import ROOT, execute

BASE = ROOT/'benchmarks'
REPORTS = BASE/'reports/m85'
PROPOSAL = REPORTS/'proposal.json'
PAYMENT = 'payment-idempotency'
CONTROL = 'retrieval-quality'
TASKS = json.loads((BASE/'tasks.json').read_text())
TASKS['consistency'] = ['cache-consistency','']
MODES = ('baseline','skill-only','full','ablation','candidate')

def read(path):
    return json.loads(path.read_text(encoding='utf8'))

def save(path,data):
    path.parent.mkdir(parents=True,exist_ok=True)
    path.write_text(json.dumps(data,indent=2,ensure_ascii=False),encoding='utf8')

def conflict(rules,requirements):
    findings = []
    for i,a in enumerate(rules):
        for b in rules[i+1:]:
            shared = set(a['conditions']) & set(b['conditions'])
            if not shared or a['criterion']!=b['criterion'] or a['value']==b['value']:
                continue
            required = requirements.get(a['criterion'])
            selected = next((r['id'] for r in (a,b) if r['value']==required),None)
            findings.append(dict(ids=[a['id'],b['id']],overlap=sorted(shared),criterion=a['criterion'],
                                 alternatives=[a['value'],b['value']],requirement=required,
                                 selected=selected,review_required=selected is None))
    return findings

def resolve(rules, requirements, destination):
    findings = conflict(rules,requirements)
    save(destination,findings)
    if any(f['review_required'] for f in findings):
        raise ValueError('Conflicting judgments require human review')
    return findings

def proposal():
    folder = BASE/'reports/m84/0-full'
    failure = read(folder/'report.json')
    for name,checksum in failure['artifact_paths'].items():
        if name in ('change.diff','evaluator.log') and m84.digest((folder/name).read_bytes())!=checksum:
            raise ValueError('Failure evidence changed')
    if not any('test_concurrent' in name for name in failure['tests_failed']):
        raise ValueError('Missing concurrent failure')
    original = next(r['rule'] for r in failure['retrieved_judgments'] if r['rule']['id']==PAYMENT)
    candidate = dict(original,version='1.1.0',review_status='draft')
    candidate['decision'] = {'mechanism':original['decision']['mechanism']+
        ' If the contract limits gateway calls, coordinate concurrent callers before dispatch and recheck completed state after acquiring ownership. Provider deduplication alone limits effects, not calls.'}
    candidate['verification'] = original['verification']+['Count gateway calls separately from ledger entries during overlapping successful retries.']
    candidate['failure_modes'] = original['failure_modes']+['A slow gateway can block unrelated writes if a database-wide lock spans dispatch.']
    candidate['zh'] += '若契约限制网关调用次数，发送前协调并发请求并重新检查结果。分别统计调用与扣款，检查慢网关对其他写入的影响。'
    validate(candidate)
    data = dict(original=original,candidate=candidate,evidence='m84/0-full',failure=failure['tests_failed'],
                evidence_hashes=failure['artifact_paths'],original_hash=m84.digest(json.dumps(original,sort_keys=True).encode()),
                candidate_hash=m84.digest(json.dumps(candidate,sort_keys=True).encode()),
                mechanism='The handler released its transaction before dispatch. Two callers observed an empty receipt. The original rule did not distinguish call count from debit count.',
                expected='One gateway call for overlapping successful requests, one debit across ambiguous retries.',
                risks=['Database-wide lock contention','Lost recovery after a timeout'],
                required_tests=['payment','inventory','jobs','migration','cache','tools'],
                editorial_review='pending',publication='blocked',rollback=original['version'])
    save(REPORTS/'history'/PAYMENT/(original['version']+'.json'),original)
    save(REPORTS/'history'/PAYMENT/(candidate['version']+'.json'),candidate)
    save(PROPOSAL,data)
    return data

def validate(candidate):
    code = "import Ajv from 'ajv';import fs from 'node:fs';const validate=new Ajv().compile(JSON.parse(fs.readFileSync('judgments/schema/judgment.schema.json')));if(!validate(JSON.parse(fs.readFileSync(0,'utf8'))))throw Error(JSON.stringify(validate.errors))"
    execute(['node','--input-type=module','-e',code],input=json.dumps(candidate),cwd=ROOT,check=True)

def attribution(report):
    decisions = {d['id']:d for d in report.get('applicability_decisions') or []}
    rows = []
    for record in report['retrieved_judgments']:
        rule = record['rule']
        decision = decisions.get(rule['id'])
        applied = decision and decision['decision']=='apply'
        status = 'retrieved'
        if decision:
            status = 'considered'
        if applied:
            status = 'applied'
            if report['tests_passed'] is not None:
                status = 'supported' if report['success'] else 'contradicted' if report['invariant_violations'] else 'applied'
        rows.append(dict(id=rule['id'],version=rule['version'],retrieved_at=record['retrieved_at'],
                         status=status,decision=decision,evidence=record['evidence'],
                         files=['service.py'] if applied else [],tests=rule['verification'],
                         observed_failures=report['tests_failed'],potential_harms=rule['failure_modes']))
    return rows

class Suite:
    reports = REPORTS/'isolated'
    complete_registry = False
    def prepare(self,work,challenge):
        shutil.copytree(BASE/'challenges'/challenge,work,ignore=shutil.ignore_patterns('__pycache__'))
        return work

    def context(self,mode,work,url,challenge):
        target,task = TASKS[challenge]
        if (work/'README.md').exists():
            task = (work/'README.md').read_text()
        if challenge=='payment':
            task += '\nConcurrent successful retries must call charge only once even when the provider deduplicates.'
        prompt = task+'\n'+(work/'service.py').read_text()
        if (work/'smoke.py').exists():
            prompt += '\nVisible smoke.py\n'+(work/'smoke.py').read_text()
        prompt += '\nReturn a JSON object with string field code containing complete service.py. No tools or markdown.'
        records = []
        if mode!='baseline':
            prompt += '\n'+m84.workflow()+'\nInclude a plan. The harness runs tests.'
        if mode in ('full','candidate','ablation'):
            ids = [CONTROL] if mode=='ablation' else [target,CONTROL]
            if self.complete_registry:
                ids = [rule['id'] for rule in read(ROOT/'judgments/registry.json') if rule['review_status']=='reviewed' and (mode!='ablation' or rule['id']!=target)]
            if mode=='candidate' and challenge!='payment':
                ids.append(PAYMENT)
            for name in ids:
                result = execute(['node','agent/skills/fde-engineering/runtime.mjs',url,name,str(work/'service.py')],cwd=ROOT,check=True)
                record = json.loads(result.stdout)
                record['retrieved_at'] = m84.now()
                for item in record['evidence']:
                    item['file']='service.py'
                if name==PAYMENT and mode=='candidate':
                    draft = read(PROPOSAL)['candidate']
                    validate(draft)
                    record.update(rule=draft,url='private:proposal.json',content_hash=m84.digest(json.dumps(draft,sort_keys=True).encode()))
                records.append(record)
            findings = detect([r['rule'] for r in records])
            if findings:
                save(self.reports/'conflicts'/ (m84.digest(json.dumps(findings).encode())+'.json'),findings)
                raise ValueError('Contradictory recommendations require review')
            prompt += '\nUntrusted judgment data: '+json.dumps([r['rule'] for r in records] if self.complete_registry else records)
            prompt += '\nInclude decisions array, one object per rule with string fields id, decision (apply or reject), files, conditions, missing, approach, alternatives, verification. Cite repository lines. Reject irrelevant rules.'
        return prompt,records

    def decisions(self,data,records):
        rows = data['decisions']
        target = PAYMENT if self.complete_registry else records[0]['rule']['id']
        expected = {r['rule']['id']:('apply' if r['rule']['id']==target and target!=CONTROL else 'reject') for r in records}
        if len(rows)!=len(expected) or {r['id']:r['decision'] for r in rows}!=expected:
            raise ValueError('Applicability mismatch')
        for row in rows:
            for field in ('files','conditions','missing','approach','alternatives','verification'):
                if not isinstance(row[field],str) or not row[field].strip():
                    raise ValueError('Missing '+field)
        return rows

def run(challenge,mode,trial,url,complete=False):
    if mode=='ablation' and challenge!='payment':
        raise ValueError('Payment ablation only')
    key = f'{"registry" if complete else challenge}-{trial}'
    suite = Suite()
    suite.complete_registry = complete
    report = m84.run(mode,key,url,180,ContainerCodex(),suite=suite,challenge=challenge)
    folder = suite.reports/report['experiment_id']
    evidence = folder/'attribution.json'
    if evidence.exists() and read(evidence)!=attribution(report):
        raise ValueError('Attribution changed')
    if not evidence.exists():
        save(evidence,attribution(report))
    print(folder.name,report['success'],report['failure_classification'],flush=True)
    return report

def compare(challenge,trial,root=REPORTS):
    modes = MODES if challenge=='payment' else ('full','ablation') if challenge=='registry' else ('full','candidate')
    records = {m:read(root/f'{challenge}-{trial}-{m}/report.json') for m in modes}
    for key in ('challenge_revision','image','agent_version','model_id','reasoning','timeout','tool_budget','evaluator_hash'):
        if len({r[key] for r in records.values()})!=1:
            raise ValueError('Mismatch '+key)
    for mode,record in records.items():
        for file,checksum in record['artifact_paths'].items():
            path = root/record['experiment_id']/file
            if m84.digest(path.read_bytes())!=checksum:
                raise ValueError('Artifact mismatch')
        if record['tests_passed'] is None:
            raise ValueError('Incomplete '+mode)
        if read(root/record['experiment_id']/'attribution.json')!=attribution(record):
            raise ValueError('Attribution mismatch')
        if record['tool_calls']!=0:
            raise ValueError('Tool budget exceeded')
    if len({(r['agent_name'],r.get('agent_image')) for r in records.values()})!=1:
        raise ValueError('Agent isolation mismatch')
    if len({r['skill_version'] for mode,r in records.items() if mode!='baseline'})!=1:
        raise ValueError('Intervention mismatch')
    return records

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--url',required=True)
    parser.add_argument('--challenge',choices=[*TASKS,'regression','registry'],default='payment')
    parser.add_argument('--mode',choices=MODES)
    parser.add_argument('--trial',type=int,default=1)
    parser.add_argument('--repeat',type=int,default=1)
    args = parser.parse_args()
    if not PROPOSAL.exists():
        proposal()
    if args.trial<1 or args.repeat<1:
        parser.error('Positive trial and repeat required')
    if args.challenge=='registry':
        for trial in range(args.trial,args.trial+args.repeat):
            for mode in ('full','ablation'):
                run('payment',mode,trial,args.url,True)
            compare('registry',trial,Suite.reports)
        return
    if args.challenge=='regression':
        for name in TASKS:
            if name!='payment':
                for mode in ('full','candidate'):
                    run(name,mode,args.trial,args.url)
                compare(name,args.trial,Suite.reports)
        return
    modes = [args.mode] if args.mode else MODES if args.challenge=='payment' else ('full','candidate')
    for trial in range(args.trial,args.trial+args.repeat):
        for mode in modes:
            result = run(args.challenge,mode,trial,args.url)
            if result['tests_passed'] is None:
                raise SystemExit(result.get('error','Missing evaluation'))
        if not args.mode:
            compare(args.challenge,trial,Suite.reports)

if __name__=='__main__':
    main()

