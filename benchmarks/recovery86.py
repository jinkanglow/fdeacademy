"""Exercise the real payment pipeline at all eight interruption points with a supplied patch."""

import argparse
import json
import os
import subprocess
import sys
import uuid
from contextlib import closing
from pathlib import Path

from control86 import ROOT, open_run
from ledger86 import Ledger, digest, encode
from m86 import qualify

POINTS = (
    "PREPARING",
    "after PREPARING",
    "during inspection",
    "during retrieval",
    "during agent",
    "VERIFYING",
    "during report",
    "after REPORTING",
)


def interrupted(key, patch, point):
    original = Ledger.run

    def crash(name):
        if name == point:
            os._exit(17)

    def run(ledger, handlers):
        return original(ledger, handlers, crash)

    Ledger.run = run
    qualify(key, "payment", patch=patch)


def probe(patch_path):
    prefix = "recovery-" + uuid.uuid4().hex
    results = []
    for index, point in enumerate(POINTS):
        key = f"{prefix}-{index}"
        process = subprocess.run(
            [sys.executable, __file__, str(patch_path), "--key", key, "--point", point],
            check=False,
            timeout=180,
        )
        if process.returncode != 17:
            raise RuntimeError(f"Injection failed at {point}: {process.returncode}")
        patch = patch_path.read_bytes()
        run = open_run(ROOT, key)
        with closing(run.db):
            before = run.verify()
            if point == "during agent":
                if "EXECUTING" in qualify(key, "payment", patch=patch):
                    raise RuntimeError("Unexpected automatic replay")
                run.reconcile(
                    {
                        "answer": {
                            "code": patch.decode(),
                            "source": "supplied implementation",
                        }
                    },
                    "Local patch hash verified; no remote operation",
                )
            after = qualify(key, "payment", patch=patch)
            if not after["REPORTING"]["success"] or any(
                value != after[name] for name, value in before.items()
            ):
                raise RuntimeError("Invalid recovery")
            calls = run.db.execute(
                "SELECT count(*) FROM events WHERE id=? AND state='EXECUTING'",
                (run.id,),
            ).fetchone()[0]
            if calls != 1:
                raise RuntimeError("Duplicate execution")
            results.append(
                {
                    "key": key,
                    "point": point,
                    "executions": calls,
                    "report": digest(encode(after["REPORTING"])),
                }
            )
            print(point, "verified", flush=True)
    with (ROOT / (prefix + ".json")).open("x", encoding="utf8") as stream:
        json.dump(results, stream, indent=2)
    print(prefix)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("patch", type=Path)
    parser.add_argument("--key")
    parser.add_argument("--point", choices=POINTS)
    options = parser.parse_args()
    if options.key:
        interrupted(options.key, options.patch.read_bytes(), options.point)
    else:
        probe(options.patch)
