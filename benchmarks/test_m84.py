import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import m84

class Qualification(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.work = m84.prepare(self.root/'repo','payment')

    def test_boundaries(self):
        with patch.object(m84,'execute',side_effect=AssertionError('Unexpected retrieval')):
            baseline, records = m84.context('baseline',self.work,None)
            self.assertFalse(records)
            self.assertNotIn('Inspect the failing path',baseline)
            skill, records = m84.context('skill-only',self.work,None)
            self.assertFalse(records)
            self.assertIn('Inspect the failing path',skill)
            for prompt in (baseline,skill):
                self.assertNotIn('payment-idempotency',prompt)
                self.assertNotIn('test_concurrent',prompt)
        self.assertEqual(set(m84.snapshot(self.work)),set(m84.FILES))

    def test_isolation(self):
        initial = m84.snapshot(self.work)
        (self.work/'smoke.py').write_text('changed')
        with self.assertRaises(ValueError):
            m84.check_workspace(self.work,initial)
        fresh = m84.prepare(self.root/'fresh','payment')
        self.assertEqual(initial,m84.snapshot(fresh))
        (fresh/'extra').touch()
        with self.assertRaises(ValueError):
            m84.check_workspace(fresh,initial)

    def test_negative_control(self):
        rows = [dict(id=name,decision='apply',files='service.py',conditions='test',missing='none',
                     approach='test',alternatives='test',verification='test') for name in m84.IDS]
        with self.assertRaises(ValueError):
            m84.decisions(dict(decisions=rows),rows)
        rows[1]['decision'] = 'reject'
        self.assertEqual(m84.decisions(dict(decisions=rows),rows),rows)

    def test_exit_timeout(self):
        for command,expected in [("raise SystemExit(2)",RuntimeError),("import time;time.sleep(5)",subprocess.TimeoutExpired)]:
            report = {}
            with patch.object(m84,'FLAGS',['-c',command]),patch.object(m84.subprocess,'Popen',side_effect=self.python):
                with self.assertRaises(expected):
                    m84.Codex().invoke(self.work,'task',self.root,0.5,report)
            self.assertNotEqual(report['exit_status'],0)

    def test_cancel(self):
        report = {}
        with patch.object(m84,'FLAGS',['-c','import time;time.sleep(5)']),patch.object(m84.subprocess,'Popen',side_effect=self.python):
            with patch.object(self.process,'communicate',side_effect=KeyboardInterrupt):
                with self.assertRaises(KeyboardInterrupt):
                    m84.Codex().invoke(self.work,'task',self.root,10,report)
        self.assertIsNotNone(report['exit_status'])

    def python(self,args,**kwargs):
        return self.process([sys.executable,*args[1:]],**kwargs)

    process = staticmethod(subprocess.Popen)

    def test_interrupted(self):
        folder = self.root/'4-baseline'
        folder.mkdir()
        (folder/'partial').touch()
        with patch.object(m84,'REPORTS',self.root),patch.object(m84,'execute',side_effect=OSError('missing')):
            result = m84.run('baseline',4,None,10,m84.Codex())
            self.assertEqual(result['failure_classification'],'environment')
            self.assertEqual(result,m84.run('baseline',4,None,10,m84.Codex()))
        self.assertEqual(len(list(self.root.glob('*-interrupted-*'))),1)

    def test_reports(self):
        required = set('experiment_id challenge_id challenge_revision agent_name agent_version model_id experiment_mode skill_version judgment_versions start_time end_time execution_duration exit_status initial_commit final_commit_or_diff_hash tests_passed tests_failed invariant_violations regressions tool_calls tokens_used estimated_cost retrieved_judgments applicability_decisions artifact_paths failure_classification'.split())
        for path in m84.REPORTS.glob('*/report.json'):
            data = json.loads(path.read_text())
            self.assertFalse(required-set(data))
            for name,checksum in data['artifact_paths'].items():
                file = path.parent/name
                if file.exists() or name in ('change.diff','evaluator.log'):
                    self.assertEqual(checksum,m84.digest(file.read_bytes()))
            if data['experiment_mode']!='full':
                self.assertFalse(data['retrieved_judgments'])
            elif data['applicability_decisions']:
                m84.decisions(dict(decisions=data['applicability_decisions']),data['retrieved_judgments'])

if __name__=='__main__':
    unittest.main()

