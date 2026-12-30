"""Inspect and administer existing M8.6 runs without launching the agent."""

import argparse
import json
import sqlite3
from contextlib import closing
from pathlib import Path

from ledger86 import TERMINAL, Ledger, digest, encode

ROOT = Path(__file__).resolve().parents[1] / ".m86"


def open_run(root, key):
    with closing(sqlite3.connect(root / "ledger.sqlite")) as db:
        row = db.execute("SELECT config FROM runs WHERE key=?", (key,)).fetchone()
        if row is None:
            raise ValueError("Unknown execution key")
    return Ledger(root, key, json.loads(row[0]))


def cleanup(run):
    """Delete only verified scratch copies. Preserve the ledger and all agent logs."""
    with closing(sqlite3.connect(run.root / (run.id + ".lock"), timeout=0)) as lock:
        lock.execute("BEGIN EXCLUSIVE")
        if run.state()[0] not in TERMINAL:
            raise ValueError("Execution still active")
        data = run.verify()
        if "PREPARING" not in data or not run.work.exists():
            return
        if run.work.is_symlink() or run.work.resolve().parent != run.root.resolve():
            raise ValueError("Invalid scratch root")
        original = data["PREPARING"]["files"]
        for folder in run.work.iterdir():
            if folder.name != "repo" and not folder.name.startswith("evaluation-"):
                continue
            if folder.is_symlink() or not folder.is_dir():
                raise ValueError("Unexpected workspace")
            expected = original.copy()
            if folder.name != "repo":
                expected["service.py"] = data["EXECUTING"]["answer"]["code"]
            paths = list(folder.iterdir())
            if any(
                p.is_symlink()
                or not p.is_file()
                or p.name not in expected
                or p.read_bytes() != expected[p.name].encode()
                for p in paths
            ):
                raise ValueError("Unverified workspace content")
            for path in paths:
                path.unlink()
            folder.rmdir()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("key")
    parser.add_argument("action", choices=["verify", "cancel", "cleanup", "reconcile"])
    parser.add_argument("--result", type=Path)
    parser.add_argument("--review")
    args = parser.parse_args()
    run = open_run(ROOT, args.key)
    with closing(run.db):
        data = run.verify()
        if args.action == "cancel":
            run.cancel()
        elif args.action == "cleanup":
            cleanup(run)
        elif args.action == "reconcile":
            if not args.result or not args.review:
                parser.error("Expected --result and --review")
            result = json.loads(args.result.read_text(encoding="utf8"))
            answer = result["answer"]
            if (
                not isinstance(answer["code"], str)
                or not answer["code"].strip()
                or len(answer["code"]) > 32000
            ):
                raise ValueError("Invalid implementation")
            if "patch" in run.config:
                if digest(answer["code"].encode()) != run.config["patch"]:
                    raise ValueError("Patch mismatch")
            else:
                from m86 import validate_decisions

                validate_decisions(answer, data["SELECTING"]["chosen"])
            run.reconcile(result, args.review)
            data = run.verify()
        print(
            json.dumps(
                {
                    "id": run.id,
                    "state": run.state()[0],
                    "artifacts": {k: digest(encode(v)) for k, v in data.items()},
                }
            )
        )


if __name__ == "__main__":
    main()
