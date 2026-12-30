import sqlite3
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

import m86
from context86 import inspect, select
from control86 import cleanup, open_run
from crash86 import worker
from ledger86 import STAGES, Ledger


class Selection(unittest.TestCase):
    def test_reviewed_cases(self):
        for case in m86.m85.read(m86.ROOT / "public-evidence.json")["challenges"]:
            name = case["id"]
            with self.subTest(name=name):
                context = inspect(m86.ROOT / "challenges" / name)
                rows = select(context, m86.inputs(name)[1], m86.RULES)
                applied = [r for r in rows if r["status"] == "applicable"]
                self.assertEqual([r["id"] for r in applied], [case["judgment"]])
                self.assertTrue(applied[0]["candidate"])
                for item in applied[0]["evidence"]:
                    source = (
                        (m86.ROOT / "challenges" / name / item["path"])
                        .read_text()
                        .splitlines()
                    )
                    self.assertIn(item["term"], source[item["line"] - 1].lower())
                self.assertIn("production_topology", context["unknowns"])
                self.assertEqual(context, inspect(m86.ROOT / "challenges" / name))

    def test_missing(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "service.py"
            path.write_text(
                '# charge request_key amount\nmessage="charge request_key amount"'
            )
            context = inspect(tmp)
            rows = select(context, "payment", m86.RULES)
            self.assertEqual(rows[0]["status"], "insufficient evidence")
            path.write_text("def pay(charge, request_key, amount): pass")
            rows = select(inspect(tmp), "payment", m86.RULES)
            self.assertEqual(rows[0]["status"], "conditionally applicable")
            self.assertEqual(
                next(r for r in rows if r["id"] == "outbox")["status"], "not applicable"
            )

    def test_scope(self):
        context = inspect(m86.ROOT / "challenges/payment")
        rule = next(r for r in m86.RULES if r["id"] == m86.m85.PAYMENT)
        rules = [
            dict(rule, id=key, decision={"mechanism": key + " retry"})
            for key in ("always", "never")
        ]
        task = m86.inputs("payment")[1]
        self.assertEqual(
            {r["status"] for r in select(context, task, rules)}, {"conflicting"}
        )
        self.assertEqual(
            {
                r["status"]
                for r in select(
                    context, task, rules, scope={"always": "read", "never": "charge"}
                )
            },
            {"applicable"},
        )
        rows = select(context, task, rules, constraints={"retry": "stop"})
        self.assertEqual(
            [r["id"] for r in rows if r["status"] == "applicable"], ["never"]
        )


class Recovery(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)

    def ledger(self, root=None):
        ledger = Ledger(root or self.root, "case", {"timeout": 120})
        self.addCleanup(ledger.db.close)
        return ledger

    def test_crashes(self):
        for point in (
            "PREPARING",
            "after PREPARING",
            "during INSPECTING",
            "during SELECTING",
            "during EXECUTING",
            "VERIFYING",
            "during REPORTING",
            "after REPORTING",
        ):
            with self.subTest(point=point):
                root = self.root / point
                proc = subprocess.run(
                    [
                        sys.executable,
                        str(Path(__file__).with_name("crash86.py")),
                        str(root),
                        point,
                    ],
                    timeout=15,
                    check=False,
                )
                self.assertEqual(proc.returncode, 17)
                ledger = self.ledger(root)
                earlier = ledger.verify()
                if point == "during EXECUTING":
                    self.assertEqual(worker(root, ""), "INTERRUPTED")
                    self.assertEqual(worker(root, ""), "INTERRUPTED")
                    ledger.reconcile(
                        {"stage": "EXECUTING"}, "Verified durable external result"
                    )
                self.assertEqual(worker(root, ""), "COMPLETED")
                self.assertEqual(worker(root, ""), "COMPLETED")
                self.assertEqual(
                    (ledger.work / "calls").read_text().splitlines(), ["executed"]
                )
                result = ledger.verify()
                self.assertEqual(set(result), set(STAGES[1:-1]))
                self.assertEqual(earlier, {k: result[k] for k in earlier})

    def test_lock_and_transitions(self):
        ledger = self.ledger()
        with self.assertRaises(ValueError):
            ledger.transition("EXECUTING")
        with self.assertRaises(ValueError):
            Ledger(self.root, "case", {"timeout": 10})

        def competing(point):
            if point == "PREPARING":
                with self.assertRaises(sqlite3.OperationalError):
                    self.ledger().run({})

        self.assertEqual(
            ledger.run({k: lambda data, inject: True for k in STAGES}, competing),
            "COMPLETED",
        )
        with self.assertRaises(ValueError):
            ledger.transition("FAILED")

    def test_cancel_and_timeout(self):
        ledger = self.ledger()
        ledger.cancel()
        self.assertEqual(ledger.run({}), "CANCELLED")
        timed = Ledger(self.root, "timed", {"timeout": 0})
        self.addCleanup(timed.db.close)
        self.assertEqual(timed.run({}), "FAILED")

    def test_cleanup_only_verified_copies(self):
        ledger = self.ledger()
        with self.assertRaises(ValueError):
            cleanup(ledger)
        repo = ledger.work / "repo"
        repo.mkdir(parents=True)
        service = repo / "service.py"
        service.write_text("original")
        handlers = {s: lambda data, inject: True for s in STAGES}
        handlers["REPORTING"] = lambda data, inject: {}
        handlers["PREPARING"] = lambda data, inject: {
            "files": {"service.py": "original"}
        }
        ledger.run(handlers)
        service.write_text("modified")
        with self.assertRaises(ValueError):
            cleanup(ledger)
        self.assertEqual(service.read_text(), "modified")
        service.write_text("original")
        cleanup(ledger)
        self.assertFalse(repo.exists())
        reopened = open_run(self.root, "case")
        self.addCleanup(reopened.db.close)
        self.assertEqual(reopened.verify(), ledger.verify())

    def test_integrity(self):
        ledger = self.ledger()
        worker(self.root, "")
        with ledger.db:
            ledger.db.execute("UPDATE artifacts SET data='{}' WHERE name='REPORTING'")
        with self.assertRaisesRegex(ValueError, "Corrupt"):
            ledger.run({})
