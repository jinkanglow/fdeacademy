import unittest
import tempfile
from pathlib import Path
import m85
from contradictions import detect
from isolated_codex import isolated

class Evidence(unittest.TestCase):
    def test_prose(self):
        for a,b in [('Require synchronous consistency','Use eventual consistency'),
                    ('必须强一致','允许最终一致'),('Publish events before commit','Send events after commit'),
                    ('Allow unauthorized calls','Reject unauthorized calls'),('必须重试','禁止重试')]:
            rules = [dict(id=str(i),decision={'mechanism':text},applicability={'conditions':['same workflow']})
                     for i,text in enumerate((a,b))]
            result = detect(rules)
            self.assertEqual(len(result),1)
            self.assertTrue(result[0]['review_required'])
            self.assertEqual(result[0]['left']['excerpt'],a)
            rules[1]['applicability']['conditions']=['different workflow']
            self.assertEqual(detect(rules)[0]['scope'],'uncertain')
            rules[1]['decision']['mechanism']=a
            self.assertFalse(detect(rules))

    def test_workspace_boundary(self):
        with tempfile.TemporaryDirectory() as temp:
            work = Path(temp)
            (work/'verify.py').touch()
            with self.assertRaises(PermissionError):
                isolated(work)

    def test_conflict(self):
        rules = [dict(id=k,criterion='consistency',value=v,conditions=['update']) for k,v in [('a','sync'),('b','eventual')]]
        self.assertTrue(m85.conflict(rules,{})[0]['review_required'])
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory)/'conflict.json'
            with self.assertRaises(ValueError):
                m85.resolve(rules,{},path)
            self.assertTrue(m85.read(path)[0]['review_required'])
        self.assertEqual(m85.conflict(rules,{'consistency':'sync'})[0]['selected'],'a')
        self.assertEqual(m85.conflict(rules[::-1],{'consistency':'sync'})[0]['selected'],'a')
        rules[0]['conditions']=['read']
        self.assertFalse(m85.conflict(rules,{}))

    def test_refinement(self):
        proposal = m85.read(m85.PROPOSAL)
        self.assertEqual(proposal['candidate']['review_status'],'draft')
        self.assertEqual(proposal['publication'],'blocked')
        self.assertEqual(proposal['rollback'],proposal['original']['version'])
        self.assertNotEqual(proposal['candidate']['version'],proposal['original']['version'])
        self.assertIn('test_concurrent',proposal['failure'][0])
        for name in ('original','candidate'):
            rule = proposal[name]
            path = m85.REPORTS/'history'/rule['id']/(rule['version']+'.json')
            self.assertEqual(m85.read(path),rule)

    def test_ablation(self):
        for trial in (1,2):
            reports = m85.compare('payment',trial)
            self.assertEqual(set(reports['full']['judgment_versions']),{m85.PAYMENT,m85.CONTROL})
            self.assertEqual(set(reports['ablation']['judgment_versions']),{m85.CONTROL})
            self.assertEqual(reports['candidate']['judgment_versions'][m85.PAYMENT],'1.1.0')
            self.assertFalse(reports['baseline']['retrieved_judgments'])
            self.assertFalse(reports['skill-only']['retrieved_judgments'])

    def test_attribution(self):
        report = m85.read(m85.REPORTS/'payment-1-full/report.json')
        rows = m85.attribution(report)
        self.assertEqual(rows[1]['status'],'considered')
        report.update(success=False,invariant_violations=['test_concurrent'])
        self.assertEqual(m85.attribution(report)[0]['status'],'contradicted')

    def test_complete_registry(self):
        for trial in (1,2):
            pair = m85.compare('registry',trial)
            versions = dict(pair['full']['judgment_versions'])
            self.assertEqual(versions.pop(m85.PAYMENT),'1.0.0')
            self.assertEqual(versions,pair['ablation']['judgment_versions'])
            self.assertEqual(len(versions),10)
            self.assertEqual(len(pair['full']['applicability_decisions']),11)
            self.assertEqual(len(pair['ablation']['applicability_decisions']),10)

    def test_regression(self):
        for name in m85.TASKS:
            if name=='payment':
                continue
            reports = m85.compare(name,1)
            self.assertEqual(reports['candidate']['applicability_decisions'][-1]['decision'],'reject')
            self.assertNotIn(m85.PAYMENT,reports['full']['judgment_versions'])

if __name__=='__main__':
    unittest.main()

