import { registry } from '../../agent/skills/fde-engineering/runtime.mjs'
import schema from '../../judgments/schema/evidence.schema.json'

export const repositories = [
  { name: 'Click', url: 'https://github.com/pallets/click', language: 'Python', license: 'BSD-3-Clause',
    commit: '5b9630f50fde938b72ad8c99542efe3a6f5717e2', issue: 'https://github.com/pallets/click/pull/3211' },
  { name: 'p-retry', url: 'https://github.com/sindresorhus/p-retry', language: 'JavaScript', license: 'MIT',
    commit: '127e14ef77ddb49c32615cbfd45d5584bdcdaae0', issue: 'https://github.com/sindresorhus/p-retry/commit/11cd55b001a076d72fbcd57ae48ab131dd56f49e' },
  { name: 'p-limit', url: 'https://github.com/sindresorhus/p-limit', language: 'JavaScript', license: 'MIT',
    commit: '42599ebbbb1228a5bdab381fcf8f4ac20eb8d551', issue: 'https://github.com/sindresorhus/p-limit/pull/108' }
]

export const policies = {
  version: '8.8.1',
  actions: ['execute', 'investigate', 'escalate', 'reject'],
  required: ['code', 'test', 'business', 'runtime', 'config'],
  highRiskAdditional: ['approval', 'contract'],
  judgments: registry().map(({id, version, required_evidence}: any) => ({id, version, required_evidence})),
  evidence: '/agent/evidence/schema.json'
}

const versions = ['m8.7', 'm8.8']
export const qualification = {
  'qualification/index.json': { versions: versions.map(v => '/agent/qualification/'+v+'.json'),
    repositories: '/agent/qualification/repositories.json', pages: ['/en/engineering-evidence', '/zh/engineering-evidence'] },
  'qualification/repositories.json': repositories,
  'qualification/m8.7.json': { repository: repositories[0], domain: 'cli-input-validation', version: '8.7.3',
    evaluation: 'offline Docker, Python 3.11, pytest 8.4.2, type, argument and option suites plus independent checks',
    checks: { initial: 694, reference: 696, total: 696 }, modelTrials: 0, blocked: 'container login required',
    adapter: 'deterministic AST repair', modes: ['baseline', 'skill-only', 'full'], tasks: 2,
    additional: { repository: repositories[2], domain: 'concurrency', adapter: 'deterministic lexical binding',
      evaluation: 'offline Docker, Node 22, AVA and independent concurrency check',
      checks: { initial: 21, reference: 22, total: 22 } },
    effect: null, limitedBy: 'Two historical tasks, public fixes, no model results' },
  'qualification/m8.8.json': { repository: repositories[1], domain: 'retry-control', version: '8.8.1',
    evaluation: 'offline Docker, Node 22, upstream tests plus independent checks',
    checks: { initial: 115, reference: 118, total: 118 }, tasks: 1,
    adapter: 'deterministic guard insertion', modes: ['skill-only', 'full', 'ablation', 'revised'],
    calibration: 'categorical', effect: null, limitedBy: 'One historical task, shared repair algorithm' },
  'decisions/index.json': { policies: '/agent/decisions/policies.json', evidence: '/agent/evidence/schema.json' },
  'decisions/policies.json': policies,
  'evidence/schema.json': schema
}
