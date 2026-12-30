"""Conservative bilingual detection of contradictory requirements in prose."""
import re
from itertools import combinations

# A match is a review candidate. Opposing recommendations can be valid in different contexts.
PATTERNS = {
    'consistency': {
        'immediate': r'\b(?:strong|strict|immediate|synchronous|linearizable|read.after.write)\b.{0,24}(?:consisten|read|visible)|(?:强一致|同步一致|立即可见|读到最新|写后即读)',
        'eventual': r'\b(?:eventual(?:ly)?|asynchronous)\b.{0,24}(?:consisten|replicat|visible)|(?:最终一致|异步一致|允许延迟|允许旧值)',
    },
    'dispatch': {
        'before_commit': r'(?:publish|send|dispatch|emit).{0,32}before.{0,15}commit|提交前.{0,10}(?:发送|发布|投递)',
        'after_commit': r'(?:publish|send|dispatch|emit).{0,32}after.{0,15}commit|提交后.{0,10}(?:发送|发布|投递)',
    },
    'authorization': {
        'allow': r'\b(?:allow|permit|accept|grant)\b.{0,30}(?:unknown|unauthorized|unverified|missing permissions)|(?:允许|接受|放行).{0,10}(?:未知|未授权|无权限)',
        'deny': r'\b(?:reject|block|deny|forbid)\b.{0,30}(?:unknown|unauthorized|unverified|missing permissions)|(?:拒绝|禁止|阻止).{0,10}(?:未知|未授权|无权限)',
    },
    'retry': {
        'retry': r'\b(?:always|must|should|automatically)\s+retry\b|(?:必须|总是|自动)重试',
        'stop': r'\b(?:never|do not|must not|cannot|avoid)\s+retry\b|(?:禁止|不得|不要)重试',
    },
}

def statements(rule):
    conditions = rule['applicability']['conditions']
    for clause in re.split(r'[.。;；\n]',rule['decision']['mechanism']):
        for criterion, options in PATTERNS.items():
            for value, pattern in options.items():
                hit = re.search(pattern,clause,re.I)
                if hit and not re.search(r'\b(?:not|never|avoid|without)\s*$|(?:不|禁止|避免)$',clause[:hit.start()],re.I):
                    yield dict(id=rule['id'],criterion=criterion,value=value,
                               conditions=conditions,excerpt=clause.strip(),match=hit.group())

def detect(rules):
    findings = []
    for a,b in combinations((s for rule in rules for s in statements(rule)),2):
        if a['criterion']!=b['criterion'] or a['value']==b['value']:
            continue
        shared = sorted(set(a['conditions']) & set(b['conditions']))
        findings.append(dict(criterion=a['criterion'],left=a,right=b,overlap=shared,
                             scope='shared' if shared else 'uncertain',review_required=True))
    return findings

