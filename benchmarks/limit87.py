"""Held-out p-limit detached-map case using the M8.7 registry lock and ledger."""

import argparse
import json
import random
import subprocess
import tarfile
import tempfile
import time
import uuid
from pathlib import Path

from context86 import digest, inspect, select
from isolated_codex import docker
from ledger86 import Ledger, encode
from m87 import BASE, MODES, PRIVATE, SKILL, compare, frozen_rules, read, tree

ROOT = PRIVATE / "limit"
GIT = PRIVATE / "candidates/sindresorhus/p-limit.git"
DEPS = PRIVATE / "limit-deps/node_modules"
IMAGE = "node:22-bookworm-slim"
HIDDEN = BASE / "evaluators/limit87.mjs"
START = "42599ebbbb1228a5bdab381fcf8f4ac20eb8d551"
FIX = "ef37eb2f372d385883d113803c98ba0bf3828ad1"
TASK = "Support detached map calls while preserving concurrency, result order and callback indices."
FILES = ("index.js", "package.json", "license")
URL = "https://github.com/sindresorhus/p-limit"


def git(*args):
    return subprocess.check_output(["git", "--git-dir", str(GIT), *args], timeout=30)


def source(file, revision=START):
    return git("show", revision + ":" + file)


def frozen():
    if (
        git("remote", "get-url", "origin").decode().strip() != URL + ".git"
        or git("rev-parse", FIX + "^").decode().strip() != START
    ):
        raise ValueError("Bad source")
    if json.loads(source("package.json"))[
        "license"
    ] != "MIT" or b"MIT License" not in source("license"):
        raise ValueError("Bad license")
    rules = frozen_rules()
    if any(URL in str(r) for r in rules):
        raise ValueError("Task overlap")
    return {
        "repository": URL,
        "commit": START,
        "reference": FIX,
        "version": "8.7-limit.1",
        "issue": URL + "/pull/108",
        "task": TASK,
        "license": "MIT",
        "framework": "Node",
        "language": "JavaScript",
        "domain": "concurrency",
        "evaluator": digest(HIDDEN.read_bytes()),
        "image": docker("image", "inspect", IMAGE, "--format", "{{.Id}}"),
        "dependencies": digest(encode(tree(DEPS))),
        "registry": digest(encode(rules)),
        "skill": digest(SKILL.read_bytes()),
        "timeout": 90,
        "network": "none",
        "agent": "deterministic lexical binding",
        "files": {f: digest(source(f)) for f in FILES + ("test.js",)},
    }


def verify(code, *, revision=START, evaluator=HIDDEN, directory=ROOT):
    container = "fde-limit-" + uuid.uuid4().hex
    with tempfile.TemporaryDirectory(dir=directory) as temp:
        folder = Path(temp)
        for file in FILES + ("test.js",):
            (folder / file).write_bytes(source(file, revision))
        (folder / "index.js").write_bytes(code)
        (folder / "hidden.mjs").write_bytes(evaluator.read_bytes())

        args = [
            "docker",
            "run",
            "-i",
            "--rm",
            "--name",
            container,
            "--network=none",
            "--read-only",
            "--cap-drop=ALL",
            "--security-opt=no-new-privileges",
            "--user=65534:65534",
            "--memory=512m",
            "--cpus=1",
            "--pids-limit=64",
            "--tmpfs",
            "/tmp:rw,nosuid,size=128m",
            "-w",
            "/tmp",
            "-e",
            "CI=true",
            "--mount",
            f"type=bind,src={folder},dst=/work,readonly",
            IMAGE,
            "sh",
            "-c",
            "tar -xf - && cp /work/* . && node node_modules/ava/entrypoints/cli.mjs --serial test.js && node hidden.mjs",
        ]
        try:
            with tempfile.TemporaryFile() as archive:
                with tarfile.open(fileobj=archive, mode="w") as tar:
                    tar.add(DEPS, arcname="node_modules")
                archive.seek(0)
                result = subprocess.run(
                    args, stdin=archive, capture_output=True, timeout=90, check=False
                )
        except subprocess.TimeoutExpired as exc:
            (directory / (container + ".log")).write_bytes(
                (exc.stdout or b"") + (exc.stderr or b"")
            )
            raise
        finally:
            subprocess.run(
                ["docker", "rm", "-f", container],
                capture_output=True,
                timeout=20,
                check=False,
            )
        raw = result.stdout + result.stderr
        log = directory / (container + ".log")
        with log.open("xb") as out:
            out.write(raw)
        output = raw.decode("utf8", "replace")
        if "tests passed" not in output:
            raise RuntimeError("Upstream tests failed " + log.name)
        return {
            "success": result.returncode == 0
            and (
                "detached map verified" in output
                or "independent check passed" in output
            ),
            "artifact": log.name,
            "hash": digest(raw),
            "failure": None
            if result.returncode == 0
            else "hidden"
            if "hidden.mjs" in output
            else "other",
        }


def qualify():
    ROOT.mkdir(parents=True, exist_ok=True)
    manifest = frozen()
    path = ROOT / "manifest.json"
    if path.exists() and read(path) != manifest:
        raise ValueError("Frozen manifest changed")
    if not path.exists():
        with path.open("xb") as out:
            out.write(encode(manifest))
    evidence = ROOT / "qualification.json"
    if evidence.exists():
        report = read(evidence)
        if report["manifest"] != digest(encode(manifest)):
            raise ValueError("Changed manifest")
        for item in report["checks"].values():
            if digest((ROOT / item["artifact"]).read_bytes()) != item["hash"]:
                raise ValueError("Changed log")
        return report
    checks = {
        "initial": verify(source("index.js")),
        "reference": verify(source("index.js", FIX)),
    }
    if checks["initial"]["failure"] != "hidden" or not checks["reference"]["success"]:
        raise ValueError("Qualification failed " + str(checks))
    report = {"checks": checks, "manifest": digest(encode(manifest))}
    with evidence.open("xb") as out:
        out.write(encode(report))
    return report


def trial(mode, repeat, qualification):
    if mode not in MODES:
        raise ValueError("Invalid mode")
    config = {
        "mode": mode,
        "repeat": repeat,
        "manifest": qualification["manifest"],
        "timeout": 240,
        "runner": digest(Path(__file__).read_bytes()),
    }
    ledger = Ledger(ROOT / "experiments", digest(encode(config)), config)
    work = ledger.work / "source"

    def prepare(data, inject):
        work.mkdir(parents=True, exist_ok=True)
        for name in FILES:
            (work / name).write_bytes(source(name))
        return tree(work)

    def selection(data, inject):
        if mode != "full":
            return []
        return select(data["INSPECTING"], TASK, frozen_rules())

    def execute(data, inject):
        if tree(work) != data["PREPARING"]:
            raise PermissionError("Workspace changed")
        code = (work / "index.js").read_bytes().decode()
        if mode != "baseline":
            workflow = SKILL.read_text(encoding="utf8").split("## Workflow")[1]
        else:
            workflow = ""
        prompt = (
            TASK + "\n" + workflow + "\n" + json.dumps(data["SELECTING"]) + "\n" + code
        )
        call = "this(function_, value, index)"
        if code.count(call) != 1 or "const generator =" not in code:
            raise ValueError("Ambiguous receiver")
        return {
            "code": code.replace(call, "generator(function_, value, index)"),
            "prompt_hash": digest(prompt.encode()),
        }

    def evaluate(data, inject):
        if digest(HIDDEN.read_bytes()) != read(ROOT / "manifest.json")["evaluator"]:
            raise ValueError("Evaluator changed")
        return verify(data["EXECUTING"]["code"].encode())

    def report(data, inject):
        result = data["VERIFYING"]
        return {
            "task": "detached-map",
            "agent": "lexical binding",
            "mode": mode,
            "repeat": repeat,
            "domain": "concurrency",
            "repository": URL,
            "success": result["success"],
            "changed_lines": 1,
            "failure": result["failure"],
            "seconds": time.time() - ledger.state()[2],
            "cost": None,
            "hashes": {k: digest(encode(v)) for k, v in data.items()},
        }

    try:
        state = ledger.run(
            {
                "PREPARING": prepare,
                "INSPECTING": lambda d, i: inspect(work),
                "SELECTING": selection,
                "EXECUTING": execute,
                "VERIFYING": evaluate,
                "REPORTING": report,
            }
        )
        if state != "COMPLETED":
            raise RuntimeError(state)
        result = ledger.verify()["REPORTING"]
        print(mode, result["success"], flush=True)
        return result
    finally:
        ledger.db.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--repeat", type=int)
    args = parser.parse_args()
    qualification = qualify()
    print(qualification, flush=True)
    if args.repeat:
        modes = list(MODES)
        random.Random(args.repeat).shuffle(modes)
        result = compare([trial(m, args.repeat, qualification) for m in modes])
        path = ROOT / ("comparison-" + digest(encode(result)) + ".json")
        if not path.exists():
            with path.open("xb") as out:
                out.write(encode(result))
        print(path)
