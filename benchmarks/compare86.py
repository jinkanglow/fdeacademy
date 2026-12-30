"""Compare archived M8.5 full trials to M8.6 checkpoints using approved challenge labels."""

import argparse
import json
import sqlite3

import m85
from ledger86 import Ledger, digest, encode


def metrics(cases):
    count = len(cases)
    applied = sum(len(row["applied"]) for row in cases)
    hits = sum(row["expected"] in row["applied"] for row in cases)
    retrieved = sum(row["expected"] in row["candidates"] for row in cases)
    return {
        "n": count,
        "precision": hits / applied if applied else None,
        "recall": hits / count,
        "candidate_recall": retrieved / count,
        "false_positive": applied - hits,
        "false_negative": count - hits,
        "evidence_coverage": sum(row["grounded"] for row in cases) / applied
        if applied
        else None,
        "successful": sum(row["success"] for row in cases),
        "regressions": sum(row["regressions"] for row in cases),
        "violations": sum(row["violations"] for row in cases),
        "cost_per_success": None,
        "seconds": sum(row["seconds"] for row in cases),
    }


def compare(root, prefix):
    old, new = [], []
    approved = m85.read(m85.BASE / "public-evidence.json")
    if approved["review"] != "approved-aggregate":
        raise ValueError("Review required")
    with sqlite3.connect(root / "ledger.sqlite") as db:
        for case in approved["challenges"]:
            name, expected = case["id"], case["judgment"]
            key = prefix + name
            config, state = db.execute(
                "SELECT config,state FROM runs WHERE key=?", (key,)
            ).fetchone()
            if state != "COMPLETED":
                raise ValueError("Incomplete run " + key)
            ledger = Ledger(root, key, json.loads(config))
            try:
                data = ledger.verify()
            finally:
                ledger.db.close()
            report = data["REPORTING"]
            files = data["PREPARING"]["files"]
            revision = digest(
                json.dumps(
                    {k: digest(v.encode()) for k, v in files.items()}, sort_keys=True
                ).encode()
            )
            folder = m85.REPORTS / (name + "-1-full")
            prior = m85.read(folder / "report.json")
            if (
                prior["challenge_revision"] != revision
                or prior["evaluator_hash"] != report["config"]["evaluator"]
            ):
                raise ValueError("Different inputs " + name)
            if (
                digest((folder / "change.diff").read_bytes())
                != prior["final_commit_or_diff_hash"]
            ):
                raise ValueError("Changed baseline diff " + name)
            decisions = prior["applicability_decisions"]
            applied = [d["id"] for d in decisions if d["decision"] == "apply"]
            records = prior["retrieved_judgments"]
            old.append(
                {
                    "name": name,
                    "expected": expected,
                    "applied": applied,
                    "candidates": [r["rule"]["id"] for r in records],
                    "grounded": sum(
                        bool(r["evidence"]) and all(e["line"] for e in r["evidence"])
                        for r in records
                        if r["rule"]["id"] in applied
                    ),
                    "success": prior["success"],
                    "regressions": prior["regressions"],
                    "violations": len(prior["invariant_violations"]),
                    "seconds": prior["execution_duration"],
                }
            )
            rows = data["SELECTING"]["rows"]
            chosen = [r for r in rows if r["status"] == "applicable"]
            new.append(
                {
                    "name": name,
                    "expected": expected,
                    "applied": [r["id"] for r in chosen],
                    "candidates": [r["id"] for r in rows if r["candidate"]],
                    "grounded": sum(
                        bool(r["evidence"]) and not r["missing"] for r in chosen
                    ),
                    "success": report["success"],
                    "regressions": report["regressions"],
                    "violations": len(report["failures"]) - report["regressions"],
                    "seconds": report["duration"],
                    "integrity": {
                        "id": ledger.id,
                        "hashes": report["hashes"],
                        "report": digest(encode(report)),
                    },
                }
            )
    proposals = []
    for row in new:
        extras = set(row["candidates"]) - {row["expected"]}
        if extras:
            proposals.append(
                {
                    "review": "pending",
                    "evidence": row["integrity"]["id"],
                    "challenge": row["name"],
                    "observed": "Off-target retrieval " + ", ".join(sorted(extras)),
                    "change": "Require a task anchor or two co-located predicates for high ranking",
                    "benefit": "Reduce review workload",
                    "risk": "Miss sparse implementations",
                    "experiments": "Repeat reviewed cases and test held-out sparse repositories",
                }
            )
    return {
        "labels": "public-evidence.json",
        "baseline": "M8.5 archived first full trial",
        "comparison": "M8.6 supplied code, generation excluded",
        "M85": metrics(old),
        "M86": metrics(new),
        "cases": new,
        "prior": old,
        "proposals": proposals,
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("prefix")
    args = parser.parse_args()
    root = m85.ROOT / ".m86"
    result = compare(root, args.prefix)
    output = root / ("comparison-" + digest(encode(result)) + ".json")
    if not output.exists():
        with output.open("x", encoding="utf8") as stream:
            json.dump(result, stream, indent=2)
    print(output)
    print(result["M85"], result["M86"])
