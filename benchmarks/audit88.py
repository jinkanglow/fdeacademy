"""Rebuild the private qualification report from hash-checked ledger checkpoints."""

import json
import sqlite3
from contextlib import closing, contextmanager

from ledger86 import Ledger, digest, encode
from m87 import PRIVATE, compare


def audit(root):
    reports = []
    failures = []
    with closing(sqlite3.connect(root / "experiments/ledger.sqlite")) as db:
        runs = db.execute("SELECT key,config,state FROM runs ORDER BY key").fetchall()
    for key, config, state in runs:
        with closing_ledger(root, key, config) as ledger:
            artifacts = ledger.verify()
            if state != "COMPLETED":
                failures.append(
                    {
                        "id": ledger.id,
                        "state": state,
                        "reason": artifacts.get("failure"),
                    }
                )
                continue
            report = artifacts["REPORTING"]
            if set(report["hashes"]) != set(artifacts) - {"REPORTING"}:
                raise ValueError("Incomplete evidence")
            reports.append(report)
    return reports, failures


@contextmanager
def closing_ledger(root, key, config):
    ledger = Ledger(root / "experiments", key, json.loads(config))
    with closing(ledger.db):
        yield ledger


def generate():
    selected = []
    failed = []
    for folder, repeat in (("", 2), ("limit", 1), ("policy", 4)):
        root = PRIVATE / folder
        results, failures = audit(root)
        failed.extend(failures)
        rows = [r for r in results if r["repeat"] == repeat]
        expected = (
            {"baseline", "skill-only", "full"}
            if folder != "policy"
            else {"skill-only", "full", "ablation", "revised"}
        )
        if len(rows) != len(expected) or {r["mode"] for r in rows} != expected:
            raise ValueError("Incomplete cohort")
        selected.extend(rows)
    result = compare(selected)
    result.update(
        failed_runs=failed,
        model_trials=0,
        scope="Local deterministic adapters only",
        task_count=len({r["task"] for r in selected}),
    )
    path = PRIVATE / ("audit-" + digest(encode(result)) + ".json")
    if not path.exists():
        with path.open("xb") as out:
            out.write(encode(result))
    return path


if __name__ == "__main__":
    print(generate())
