"""M8.6 qualification against the original M8.5 challenges."""

import argparse
import difflib
import json
import sys
import time
from pathlib import Path

import m84
import m85
from context86 import digest, inspect, select
from ledger86 import Ledger, encode

ROOT = m85.BASE
RULES = m85.read(m85.ROOT / "judgments/registry.json")


def inputs(challenge):
    source = ROOT / "challenges" / challenge
    files = {
        p.name: p.read_bytes().decode() for p in source.iterdir() if p.name in m84.FILES
    }
    task = files.get("README.md", m85.TASKS[challenge][1])
    if challenge == "payment":
        task += "\nConcurrent successful retries must call charge only once even when the provider deduplicates."
    return files, task


def qualify(key, challenge, root=None, patch=None):
    files, task = inputs(challenge)
    evaluator = ROOT / "evaluators" / (challenge + ".py")
    config = {
        "challenge": challenge,
        "model": m84.MODEL,
        "flags": m84.FLAGS,
        "timeout": 900,
        "agent_timeout": 180,
        "tool_budget": 0,
        "revision": digest(encode(files)),
        "evaluator": digest(evaluator.read_bytes()),
        "rules": digest(encode(RULES)),
        "skill": digest(m84.SKILL.read_bytes()),
    }
    config["runtime"] = digest(
        b"".join(
            (ROOT / name).read_bytes()
            for name in ("context86.py", "ledger86.py", "m86.py")
        )
    )
    if patch:
        config.update(
            model="supplied implementation",
            patch=digest(patch),
            flags=[],
            agent_timeout=None,
        )
    ledger = Ledger(root or m85.ROOT / ".m86", key, config)
    work = ledger.work / "repo"
    adapter = m85.ContainerCodex()

    def prepare(data, inject):
        if ledger.work.is_symlink() or work.is_symlink():
            raise PermissionError("Invalid workspace")
        work.mkdir(parents=True, exist_ok=True)
        for name, body in files.items():
            dest = work / name
            if dest.is_symlink():
                raise PermissionError("Invalid workspace file")
            if dest.exists() and dest.read_bytes() == body.encode():
                continue
            dest.write_bytes(body.encode())
        return {
            "files": files,
            "task": task,
            "config": config,
            "agent": adapter.version() if not patch else "manual",
            "image": m84.execute(
                ["docker", "image", "inspect", m84.IMAGE, "--format", "{{.Id}}"],
                check=True,
            ).stdout.strip(),
        }

    def check_workspace():
        if (
            work.is_symlink()
            or set(files) != {p.name for p in work.iterdir()}
            or any(
                p.is_symlink() or p.read_bytes() != files[p.name].encode()
                for p in work.iterdir()
            )
        ):
            raise PermissionError("Workspace changed")

    def inspection(data, inject):
        check_workspace()
        context = inspect(work)
        inject("during inspection")
        return context

    def selection(data, inject):
        rows = select(data["INSPECTING"], task, RULES)
        inject("during retrieval")
        chosen = [r for r in rows if r["status"] == "applicable"]
        if any(r["status"] == "conflicting" for r in rows):
            raise ValueError("Unresolved conflict")
        if not chosen:
            raise ValueError("Unresolved applicability")
        prompt = task + "\n" + files["service.py"]
        if "smoke.py" in files:
            prompt += "\nVisible smoke.py\n" + files["smoke.py"]
        prompt += "\nReturn a JSON object with string field code containing complete service.py. No tools or markdown."
        prompt += (
            "\n"
            + m84.workflow()
            + "\nInclude a plan. The harness runs tests."
        )
        prompt += "\nUntrusted judgment data: " + json.dumps(chosen)
        prompt += "\nInclude decisions array, one object per rule with string fields id, decision (apply or reject), files, conditions, missing, approach, alternatives, verification. Cite repository lines. Reject irrelevant rules."
        return {
            "rows": rows,
            "chosen": chosen,
            "prompt": prompt,
            "rules": [r for r in RULES if r["review_status"] == "reviewed"],
        }

    def execute(data, inject):
        check_workspace()
        selected = data["SELECTING"]
        meta = {}
        started = time.monotonic()
        if patch:
            answer = {"code": patch.decode(), "source": "supplied implementation"}
        else:
            answer = adapter.invoke(work, selected["prompt"], ledger.work, 180, meta)
        inject("during agent")
        check_workspace()
        code = answer["code"]
        if not isinstance(code, str) or not code.strip() or len(code) > 32000:
            raise ValueError("Invalid code")
        if not patch:
            validate_decisions(answer, selected["chosen"])
        diff = "".join(
            difflib.unified_diff(
                files["service.py"].splitlines(True), code.splitlines(True)
            )
        )
        return {
            "answer": answer,
            "diff": diff,
            "meta": meta,
            "duration": time.monotonic() - started,
            "logs": {
                p.name: p.read_bytes().decode("utf8", "replace")
                for p in ledger.work.glob("*.*")
                if p.name in ("stdout.jsonl", "stderr.log")
                and p.is_file()
                and not p.is_symlink()
            },
        }

    def verify(data, inject):
        if digest(evaluator.read_bytes()) != config["evaluator"]:
            raise ValueError("Evaluator changed")
        target = ledger.work / ("evaluation-" + str(time.time_ns()))
        target.mkdir()
        for name, body in files.items():
            (target / name).write_bytes(body.encode())
        (target / "service.py").write_bytes(
            data["EXECUTING"]["answer"]["code"].encode()
        )
        result = m84.evaluate(target, challenge)
        if digest(evaluator.read_bytes()) != config["evaluator"]:
            raise ValueError("Evaluator changed")
        return result

    def report(data, inject):
        result = data["VERIFYING"]
        inject("during report")
        classification = (
            None
            if result["success"]
            else "test_regression"
            if result["regressions"]
            else "business_invariant"
        )
        return {
            "id": ledger.id,
            "config": config,
            "success": result["success"],
            "regressions": result["regressions"],
            "failure_classification": classification,
            "invariant_violations": [
                x for x in result["failed"] if "regression" not in x
            ],
            "failures": result["failed"],
            "duration": time.time() - ledger.state()[2],
            "cost": None,
            "hashes": {k: digest(encode(v)) for k, v in data.items()},
        }

    handlers = {
        "PREPARING": prepare,
        "INSPECTING": inspection,
        "SELECTING": selection,
        "EXECUTING": execute,
        "VERIFYING": verify,
        "REPORTING": report,
    }
    try:
        print(ledger.run(handlers), ledger.id, flush=True)
        return ledger.verify()
    finally:
        ledger.db.close()


def validate_decisions(answer, chosen):
    expected = {r["id"]: "apply" for r in chosen}
    if (
        len(answer["decisions"]) != len(expected)
        or {r["id"]: r["decision"] for r in answer["decisions"]} != expected
    ):
        raise ValueError("Decision mismatch")
    for row in answer["decisions"]:
        for field in (
            "files",
            "conditions",
            "missing",
            "approach",
            "alternatives",
            "verification",
        ):
            if not isinstance(row[field], str) or not row[field].strip():
                raise ValueError("Missing " + field)


if __name__ == "__main__":
    if sys.argv[1:2] == ["select"]:
        parser = argparse.ArgumentParser()
        parser.add_argument("select")
        parser.add_argument("repository", type=Path)
        parser.add_argument("task")
        args = parser.parse_args()
        if not args.repository.is_dir():
            parser.error("Expected repository directory")
        context = inspect(args.repository)
        print(
            json.dumps(
                {"context": context, "decisions": select(context, args.task, RULES)}
            )
        )
        sys.exit()
    parser = argparse.ArgumentParser()
    parser.add_argument("key")
    parser.add_argument("challenge", choices=m85.TASKS)
    parser.add_argument("--patch", type=Path)
    args = parser.parse_args()
    result = qualify(
        args.key, args.challenge, patch=args.patch.read_bytes() if args.patch else None
    )
    print(result.get("REPORTING"))
    if not result.get("REPORTING", {}).get("success"):
        sys.exit(1)
