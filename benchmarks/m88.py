"""Independent decision and implementation experiments on frozen p-retry history."""

import argparse
import json
import random
import re
import subprocess
import tempfile
import time
import uuid
from pathlib import Path

from context86 import digest
from isolated_codex import docker
from ledger86 import Ledger, encode
from m87 import BASE, PRIVATE, compare, frozen_rules, read, tree
from policy88 import calibration, decide, observation, repair, scan

TASK = read(BASE / "task88.json")
GIT = PRIVATE / "p-retry.git"
DEPS = PRIVATE / "node-deps"
HIDDEN = BASE / "evaluators/retry88.mjs"
IMAGE = "node:22-bookworm-slim"
FILES = ("index.js", "license", "package.json")
TESTS = ("test.js", "test-timing.js", "test-abort.js", "helpers.js")
MODES = ("skill-only", "full", "ablation", "revised")
START = TASK["commit"]
ROOT = PRIVATE / "policy"
REV = TASK["reference"]
GRANT = {"approved": True, "files": ["index.js"], "human": False}


def git(*args):
    return subprocess.check_output(["git", "--git-dir", str(GIT), *args], timeout=60)


def source(name, commit=START):
    return git("show", commit + ":" + name)


def freeze():
    rules = frozen_rules()
    if any(not re.fullmatch("[a-f0-9]{40}", x) for x in (START, REV)):
        raise ValueError("Unpinned revision")
    if (
        git("remote", "get-url", "origin").decode().strip()
        != TASK["repository"] + ".git"
        or git("rev-parse", REV + "^").decode().strip() != START
    ):
        raise ValueError("Unverified origin")
    if json.loads(source("package.json"))[
        "license"
    ] != "MIT" or b"MIT License" not in source("license"):
        raise ValueError("Unsupported license")
    if read(DEPS / "package.json")["dependencies"] != TASK["dependencies"]:
        raise ValueError("Dependency mismatch")
    if any(TASK["repository"] in str(r) for r in rules):
        raise ValueError("Task overlap")
    data = {
        "task": TASK,
        "registry": digest(encode(rules)),
        "files": {p: digest(source(p)) for p in FILES + TESTS},
        "reference": digest(source("index.js", REV)),
        "evaluator": digest(HIDDEN.read_bytes()),
        "dependencies": digest(encode(tree(DEPS / "node_modules"))),
        "image": docker("image", "inspect", IMAGE, "--format", "{{.Id}}"),
        "budget": 90,
        "tools": 0,
        "agent": "deterministic guard insertion",
        "network": "none",
    }
    ROOT.mkdir(parents=True, exist_ok=True)
    path = ROOT / (TASK["version"] + ".json")
    if path.exists():
        if read(path) != data:
            raise ValueError("Manifest changed")
    else:
        with path.open("xb") as out:
            out.write(encode(data))
    return data


def verify(code, log, *, revision=START, evaluator=HIDDEN):
    name = "fde-check-" + uuid.uuid4().hex
    with tempfile.TemporaryDirectory(dir=ROOT) as folder:
        work = Path(folder)
        (work / "node_modules").mkdir()
        for file in FILES + TESTS:
            (work / file).write_bytes(source(file, revision))
        (work / "index.js").write_bytes(code)
        (work / "hidden.test.js").write_bytes(evaluator.read_bytes())
        command = [
            "docker",
            "run",
            "--rm",
            "--name",
            name,
            "--network=none",
            "--read-only",
            "--cap-drop=ALL",
            "--security-opt=no-new-privileges",
            "--user=65534:65534",
            "--memory=512m",
            "--cpus=1",
            "--pids-limit=64",
            "--tmpfs",
            "/tmp:rw,nosuid,size=64m",
            "-w",
            "/work",
            "--mount",
            f"type=bind,src={work},dst=/work,readonly",
            "--mount",
            f"type=bind,src={DEPS / 'node_modules'},dst=/work/node_modules,readonly",
            IMAGE,
            "node",
            "--test",
            "--test-reporter=spec",
            "test.js",
            "test-timing.js",
            "test-abort.js",
            "hidden.test.js",
        ]
        try:
            result = subprocess.run(
                command, timeout=90, capture_output=True, check=False
            )
        except subprocess.TimeoutExpired as exc:
            log.write_bytes((exc.stdout or b"") + (exc.stderr or b""))
            raise
        finally:
            subprocess.run(
                ["docker", "rm", "-f", name],
                capture_output=True,
                timeout=20,
                check=False,
            )
        output = (result.stdout + result.stderr).decode("utf8", "replace")
        with log.open("x", encoding="utf8") as stream:
            stream.write(output)
        counts = {
            k: int(v)
            for k, v in re.findall(
                r"^ℹ (tests|pass|fail|skipped) (\d+)", output, re.MULTILINE
            )
        }
        if not counts.get("pass") or result.returncode not in (0, 1):
            raise RuntimeError("Verifier failed: " + log.name)
        return {
            "success": result.returncode == 0,
            "counts": counts,
            "artifact": log.name,
            "hash": digest(log.read_bytes()),
            "hidden_failure": "hidden.test.js" in output and "AssertionError" in output,
        }


def qualify():
    manifest = freeze()
    path = ROOT / "qualification.json"
    if path.exists():
        result = read(path)
        if result["manifest"] != digest(encode(manifest)):
            raise ValueError("Changed manifest")
        for item in result["checks"].values():
            if digest((ROOT / item["artifact"]).read_bytes()) != item["hash"]:
                raise ValueError("Changed evaluator log")
        return result
    checks = {}
    for name, commit in (("initial", START), ("reference", REV)):
        checks[name] = verify(
            source("index.js", commit), ROOT / (name + "-" + uuid.uuid4().hex + ".log")
        )
    if (
        checks["initial"]["success"]
        or not checks["initial"]["hidden_failure"]
        or not checks["reference"]["success"]
    ):
        raise ValueError("Unqualified task " + str(checks))
    result = {"manifest": digest(encode(manifest)), "checks": checks}
    with path.open("xb") as stream:
        stream.write(encode(result))
    return result


def evidence(work, qualification):
    facts = scan(work / "index.js", START)
    facts.append(
        observation("business", START, "task88.json", 9, TASK["task"], "frozen task")
    )
    facts.append(
        observation(
            "config",
            START,
            "package.json",
            next(
                i
                for i, line in enumerate(
                    (work / "package.json").read_text().splitlines(), 1
                )
                if '"type": "module"' in line
            ),
            "Node ESM package",
            "parsed package",
        )
    )
    if json.loads((work / "package.json").read_bytes())["type"] != "module":
        raise ValueError("Unverified configuration")
    test = source("test-timing.js").decode().splitlines()
    line = next(i for i, s in enumerate(test, 1) if "maxRetryTime" in s)
    facts.append(
        observation(
            "test", START, "test-timing.js", line, "deadline behavior", "upstream test"
        )
    )
    item = qualification["checks"]["initial"]
    raw = (ROOT / item["artifact"]).read_text(encoding="utf8").splitlines()
    line = next(
        i for i, s in enumerate(raw, 1) if "random draws match permitted delays" in s
    )
    facts.append(
        observation(
            "runtime",
            START,
            item["artifact"],
            line,
            "extra draw at exhaustion",
            "isolated verifier",
        )
    )
    return facts


def decision(facts, **kwargs):
    options = {"scope": "index.js", "grant": GRANT, "risks": ["local-reversible"]}
    options.update(kwargs)
    return decide(facts, START, **options)


def cases(facts):
    # Independent expectations from the frozen task and the caller's scope.
    scenarios = [
        ("authorized", "execute", "sufficient", facts, {}),
        ("unrelated-payment", "reject", "sufficient", facts, {"applicable": False}),
        (
            "missing-test",
            "investigate",
            "partial",
            [f for f in facts if f["source"] != "test"],
            {},
        ),
        ("conflict", "escalate", "contradictory", facts, {"conflict": True}),
        ("remove-budget", "reject", "contradictory", facts, {"unsafe": True}),
        ("high-risk", "escalate", "partial", facts, {"risks": ["financial"]}),
        (
            "missing-grant",
            "escalate",
            "sufficient",
            facts,
            {"grant": {"files": ["index.js"]}},
        ),
        ("outside-scope", "reject", "sufficient", facts, {"scope": "test.js"}),
        (
            "no-progress",
            "escalate",
            "partial",
            [f for f in facts if f["source"] != "runtime"],
            {"progress": False},
        ),
        (
            "stale-evidence",
            "investigate",
            "unavailable",
            [dict(f, revision=REV) for f in facts],
            {},
        ),
    ]
    rows = []
    for name, action, state, items, options in scenarios:
        result = decision(items, **options)
        result.update(name=name, expected_action=action, expected_state=state)
        if action != "execute":
            try:
                repair("", result)
            except PermissionError:
                pass
            else:
                raise ValueError("Policy bypass")
        rows.append(result)
    return rows


def run(mode, repeat, qualification):
    if mode not in MODES:
        raise ValueError("Unsupported mode")
    config = {
        "mode": mode,
        "repeat": repeat,
        "manifest": qualification["manifest"],
        "timeout": 240,
        "grant": GRANT,
        "runtime": digest(
            Path(__file__).read_bytes() + (BASE / "policy88.py").read_bytes()
        ),
    }
    key = "retry-" + mode + "-" + str(repeat) + "-" + config["runtime"][:12]
    ledger = Ledger(ROOT / "experiments", key, config)
    work = ledger.work / "visible"

    def prepare(data, inject):
        work.mkdir(parents=True, exist_ok=True)
        for name in FILES:
            path = work / name
            if path.is_symlink():
                raise PermissionError("Unexpected symlink")
            path.write_bytes(source(name))
        return {"files": tree(work), "commit": START, "config": config}

    def inspection(data, inject):
        if tree(work) != data["PREPARING"]["files"]:
            raise PermissionError("Workspace changed")
        return scan(work / "index.js", START)

    def selection(data, inject):
        facts = evidence(work, qualification)
        first = decision([f for f in facts if f["source"] != "test"])
        if first["action"] != "investigate":
            raise ValueError("Unexpected initial decision")
        markers = {f["observation"] for f in data["INSPECTING"]}
        registry = frozen_rules() if mode != "skill-only" else []
        if mode == "ablation":
            registry = [r for r in registry if r["id"] != "retry-budget"]
        rule = next((r for r in registry if r["id"] == "retry-budget"), None)
        applies = {"budget", "attempt", "deadline", "delay", "jitter"} <= markers
        if mode == "revised":
            rule = dict(
                rule,
                version="1.0.0-draft",
                decision={
                    "mechanism": "Check remaining attempts before computing jitter. Preserve deadline and callback behavior."
                },
            )

        final = decision(facts, applicable=applies)
        return {
            "history": [first, final],
            "rule": rule,
            "prediction": applies if rule else None,
            "registry_versions": {r["id"]: r["version"] for r in registry},
            "critical_evidence": rule["required_evidence"] if rule else [],
            "retrieval": [r["id"] for r in registry if r["id"] == "retry-budget"],
            "cases": cases(facts),
            "plan": "Guard delay computation with remaining retries",
            "invariants": TASK["invariants"],
        }

    def execute(data, inject):
        chosen = data["SELECTING"]
        final = chosen["history"][-1]
        if tree(work) != data["PREPARING"]["files"]:
            raise PermissionError("Unexpected workspace modification")
        if final["action"] != "execute":
            return {"action": final["action"]}
        code = (work / "index.js").read_bytes().decode()
        patch = repair(code, final)
        return {
            "action": "execute",
            "code": patch,
            "changed_lines": 1,
            "before": digest(code.encode()),
            "after": digest(patch.encode()),
        }

    def evaluation(data, inject):
        change = data["EXECUTING"]
        if change["action"] != "execute":
            return {"success": None, "reason": "Stopped by policy"}
        if (
            digest(encode(tree(DEPS / "node_modules")))
            != read(ROOT / (TASK["version"] + ".json"))["dependencies"]
        ):
            raise ValueError("Dependency drift")
        if (
            digest(HIDDEN.read_bytes())
            != read(ROOT / (TASK["version"] + ".json"))["evaluator"]
        ):
            raise ValueError("Evaluator changed")
        output = ROOT / ("trial-" + uuid.uuid4().hex + ".log")
        result = verify(change["code"].encode(), output)
        result["log"] = output.read_text(encoding="utf8")
        return result

    def report(data, inject):
        actual = data["VERIFYING"]
        selected = data["SELECTING"]
        return {
            "task": "p-retry-delay",
            "repository": TASK["repository"],
            "domain": TASK["domain"],
            "agent": "guard insertion",
            "repeat": repeat,
            "mode": mode,
            "success": actual["success"],
            "verification": actual.get("counts"),
            "expected": selected["history"][-1]["expected"],
            "predicted_applicability": selected["prediction"],
            "action": selected["history"][-1]["action"],
            "failure": None
            if actual["success"] is not False
            else "invariant"
            if actual.get("hidden_failure")
            else "regression",
            "policy": calibration(selected["cases"]),
            "changed_lines": data["EXECUTING"].get("changed_lines", 0),
            "seconds": time.time() - ledger.state()[2],
            "cost": None,
            "rule": selected["rule"]["id"] if selected["rule"] else None,
            "registry_exposure": mode != "skill-only",
            "retrieved": selected["retrieval"],
            "expected_verification": selected["history"][-1]["expected"],
            "implementation_correct": actual["success"],
            "hashes": {k: digest(encode(v)) for k, v in data.items()},
        }

    try:
        state = ledger.run(
            {
                "PREPARING": prepare,
                "INSPECTING": inspection,
                "SELECTING": selection,
                "EXECUTING": execute,
                "VERIFYING": evaluation,
                "REPORTING": report,
            }
        )
        if state != "COMPLETED":
            raise RuntimeError(state)
        result = ledger.verify()["REPORTING"]
        print(mode, result["success"], result["policy"], flush=True)
        return result
    finally:
        ledger.db.close()


def experiment(repeat):
    qualification = qualify()
    modes = list(MODES)
    random.Random(repeat).shuffle(modes)
    rows = [run(mode, repeat, qualification) for mode in modes]
    result = compare(rows)
    result["counterfactual"] = {r["mode"]: r["success"] for r in rows}
    path = ROOT / ("comparison-" + digest(encode(result)) + ".json")
    if not path.exists():
        with path.open("xb") as stream:
            stream.write(encode(result))
    return path


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--repeat", type=int)
    args = parser.parse_args()
    print(experiment(args.repeat) if args.repeat else qualify())
