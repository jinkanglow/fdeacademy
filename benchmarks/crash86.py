"""Crash worker exits without running Python cleanup handlers."""

import os
import sys
from pathlib import Path

from ledger86 import STAGES, Ledger


def worker(root, point):
    ledger = Ledger(root, "case", {"timeout": 120})

    def inject(name):
        if name == point:
            os._exit(17)

    def stage(data, inject):
        name = ledger.state()[0]
        if name == "PREPARING":
            ledger.work.mkdir(exist_ok=True)
        if name == "EXECUTING":
            with (ledger.work / "calls").open("a") as log:
                log.write("executed\n")
        inject("during " + name)
        return {"stage": name}

    try:
        return ledger.run({s: stage for s in STAGES[1:-1]}, inject)
    finally:
        ledger.db.close()


if __name__ == "__main__":
    print(worker(Path(sys.argv[1]), sys.argv[2]))
