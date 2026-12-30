"""Run upstream Click stress cases in a disposable offline container."""

import argparse
import tempfile
from pathlib import Path

import m87


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--sharded",action="store_true")
    parser.add_argument(
        "--revision", choices=["initial", "reference"], default="reference"
    )
    args = parser.parse_args()
    commit = m87.TASK["commit"]
    with tempfile.TemporaryDirectory(dir=m87.PRIVATE) as temp:
        root = Path(temp)
        work = root / "src"
        m87.export(commit, work, ["src", "pyproject.toml", "LICENSE.txt"])
        m87.export(commit, root / "tests", ["tests"])
        if args.revision == "reference":
            (work / m87.TARGET).write_bytes(
                m87.git("show", m87.TASK["reference"] + ":" + m87.TARGET)
            )
        output = m87.PRIVATE / (m87.uuid_name("stress-" + args.revision) + ".log")
        result = m87.verify(work, root / "tests" / "tests", output, stress="sharded" if args.sharded else True)
        print(output, result)
        if not result["success"]:
            raise SystemExit(1)


if __name__ == "__main__":
    main()
