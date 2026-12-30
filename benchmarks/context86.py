"""Local repository inspection. Store references and matched signals, never source excerpts."""

import hashlib
import io
import json
import os
import re
import tokenize
from pathlib import Path

LANGUAGES = {
    "py": "Python",
    "js": "JavaScript",
    "ts": "TypeScript",
    "tsx": "TypeScript",
    "java": "Java",
    "go": "Go",
    "rs": "Rust",
    "rb": "Ruby",
    "cs": "C#",
    "sql": "SQL",
    "astro": "Astro",
}
MANIFESTS = {
    "package.json",
    "requirements.txt",
    "pyproject.toml",
    "go.mod",
    "Cargo.toml",
    "pom.xml",
    "Gemfile",
    "build.gradle",
    "composer.json",
}
SIGNALS = {
    "frameworks": r"fastapi|django|flask|express|springframework|nestjs|astro",
    "persistence": r"sqlite3?|postgres(?:ql)?|mysql|redis|mongodb",
    "transactions": r"begin immediate|transaction(?:al)?|commit\s*\(|with [^\n]* as db, db",
    "messaging": r"kafka|rabbitmq|sqs|publish\s*\(",
    "concurrency": r"threading|asyncio|mutex|lock\s*\(|barrier\.wait|async def",
    "authentication": r"authenticate|oauth|jwt|bearer",
    "authorization": r"permissions?|authorize|rbac",
    "observability": r"opentelemetry|prometheus|logging|tracing",
    "api": r"@\w+\.(?:get|post|put|delete)|\brouter\.|\bapp\.(?:get|post|listen)",
    "services": r"^(?:async )?def \w+|\bclass \w+Service",
    "deployment": r"kind:\s*Deployment|^services:|\bFROM \S+",
}
SKIP = {
    ".git",
    "node_modules",
    "dist",
    "build",
    "venv",
    ".venv",
    "__pycache__",
    "reports",
    "vendor",
}


def digest(data):
    return hashlib.sha256(data).hexdigest()


def python_symbols(raw):
    try:
        for token in tokenize.tokenize(io.BytesIO(raw).readline):
            if token.type == tokenize.NAME:
                yield token.string.lower(), token.start[0]
            elif token.type == tokenize.STRING and re.search(
                r"\bALTER TABLE\b", token.string, re.IGNORECASE
            ):
                for line, sql in enumerate(token.string.splitlines(), token.start[0]):
                    if re.search(r"\bCOLUMN\b", sql, re.IGNORECASE):
                        yield "column", line
    except (SyntaxError, tokenize.TokenError, UnicodeError):
        return


def inspect(root):
    root = Path(root)
    facts, files, symbols = [], {}, {}

    def record(kind, value, line, inferred=False):
        facts.append(
            {
                "kind": kind,
                "value": value,
                "path": name,
                "line": line,
                "origin": "inferred" if inferred else "observed",
                "confidence": "heuristic" if inferred else "direct",
            }
        )

    for folder, dirs, names in os.walk(root):
        folder = Path(folder)
        dirs[:] = sorted(d for d in dirs if d not in SKIP and not d.startswith("."))
        for filename in sorted(names):
            file = folder / filename
            ext = file.suffix[1:]
            if (
                file.is_symlink()
                or filename.startswith(".")
                or file.stat().st_size > 1000000
            ):
                continue
            if (
                ext not in LANGUAGES
                and filename not in MANIFESTS | {"Dockerfile"}
                and ext not in ("yaml", "yml", "toml")
            ):
                continue
            name = file.relative_to(root).as_posix()
            raw = file.read_bytes()
            files[name] = digest(raw)
            if ext in LANGUAGES:
                record("languages", LANGUAGES[ext], 1)
            if filename in MANIFESTS:
                record("manifests", filename, 1)
            test = bool(
                re.search(r"(^|/)(tests?/|test_|smoke\.)|\.(test|spec)\.", name)
            )
            if test:
                record("tests", filename, 1)
                continue
            if ext == "py":
                for word, line in python_symbols(raw):
                    symbols.setdefault(word, {}).setdefault(name, line)
            for line, source in enumerate(
                raw.decode("utf8", "replace").splitlines(), 1
            ):
                if source.lstrip().startswith(("#", "//", "*")):
                    continue
                if ext in LANGUAGES and ext != "py":
                    for word in re.findall(r"\b\w+\b", source.lower()):
                        symbols.setdefault(word, {}).setdefault(name, line)
                for kind, pattern in SIGNALS.items():
                    if (
                        kind == "deployment"
                        and ext not in ("yaml", "yml")
                        and filename != "Dockerfile"
                    ):
                        continue
                    match = re.search(pattern, source, re.IGNORECASE)
                    if match:
                        record(kind, match.group(), line, True)
    unknowns = sorted(
        (set(SIGNALS) | {"tests", "languages", "manifests"})
        - {f["kind"] for f in facts}
    )
    return {
        "revision": digest(json.dumps(files, sort_keys=True).encode()),
        "files": files,
        "facts": facts,
        "unknowns": unknowns + ["production_topology", "provider_idempotency"],
        "symbols": symbols,
    }


def tokens(value):
    return set(re.findall(r"[a-z0-9_]+", value.lower())) - {
        "a",
        "an",
        "the",
        "and",
        "or",
        "is",
        "to",
        "for",
        "in",
        "of",
        "with",
        "on",
        "how",
        "should",
        "when",
        "must",
        "be",
        "can",
        "by",
        "from",
        "after",
        "before",
        "only",
        "may",
        "key",
        "value",
        "existing",
        "same",
        "new",
        "use",
        "one",
        "each",
    }


def select(context, task, rules, domain=None, scope=None, constraints=None):
    from contradictions import detect

    scope, constraints = scope or {}, constraints or {}
    rows = []
    for rule in rules:
        if rule["review_status"] != "reviewed":
            continue
        key = rule["id"]
        terms = rule["applicability"]["predicates"]
        evidence = [
            {"term": t, "path": p, "line": n}
            for t in terms
            for p, n in context["symbols"].get(t.lower(), {}).items()
        ]
        missing = [t for t in terms if not any(e["term"] == t for e in evidence)]
        words = tokens(
            key
            + " "
            + rule["question"]
            + " "
            + " ".join(rule["applicability"]["conditions"] + terms)
        )
        overlap = sorted(tokens(task) & words)
        anchors = tokens(key + " " + " ".join(terms))
        task_match = bool(tokens(task) & anchors or len(overlap) >= 2)
        paths = {e["path"] for e in evidence}
        colocated = any(
            all(t in {e["term"] for e in evidence if e["path"] == p} for t in terms)
            for p in paths
        )
        candidate = bool(evidence or task_match or domain == rule["domain"])
        status = "not applicable"
        reason = "No task or repository anchor"
        if task_match or evidence:
            status, reason = "insufficient evidence", "Missing repository predicates"
            if evidence:
                status, reason = (
                    "conditionally applicable",
                    "Confirm scope and missing conditions",
                )
            if not missing and task_match and colocated:
                status, reason = "applicable", "Task overlap and all predicates found"
            if domain and domain != rule["domain"]:
                status, reason = "not applicable", "Outside requested domain"
        if (
            key == "payment-idempotency"
            and status == "applicable"
            and not re.search(
                r"(gateway|provider).{0,40}deduplicat", task, re.IGNORECASE
            )
        ):
            status, reason = (
                "conditionally applicable",
                "Confirm provider deduplication contract",
            )
        contract = []
        if key == "payment-idempotency":
            for line, text in enumerate(task.splitlines(), 1):
                if re.search(
                    r"(gateway|provider).{0,40}deduplicat", text, re.IGNORECASE
                ):
                    contract.append(
                        {
                            "source": "task",
                            "line": line,
                            "requirement": "provider idempotency",
                        }
                    )
        rows.append(
            {
                "id": key,
                "version": rule["version"],
                "revision": context["revision"],
                "task": task,
                "candidate": candidate,
                "keywords": overlap,
                "evidence": evidence,
                "missing": missing,
                "status": status,
                "reason": reason,
                "scope": scope.get(key),
                "constraints": constraints,
                "task_evidence": contract,
                "conditions": rule["applicability"]["conditions"],
                "required": rule["required_evidence"],
                "alternatives": rule["alternatives"],
                "approach": rule["decision"]["mechanism"],
                "failures": rule["failure_modes"],
                "verification": rule["verification"],
                "conflicts": [],
            }
        )
    active = {
        r["id"]: r
        for r in rows
        if r["status"] in ("applicable", "conditionally applicable")
    }
    for issue in detect([r for r in rules if r["id"] in active]):
        a, b = (active[issue[side]["id"]] for side in ("left", "right"))
        if a["scope"] and b["scope"] and a["scope"] != b["scope"]:
            continue
        issue["alternatives"] = {r["id"]: r["alternatives"] for r in (a, b)}
        required = constraints.get(issue["criterion"])
        for row, side in ((a, "left"), (b, "right")):
            row["conflicts"].append(issue)
            if required and required in (
                issue["left"]["value"],
                issue["right"]["value"],
            ):
                if required != issue[side]["value"]:
                    row.update(
                        status="not applicable",
                        reason="Excluded by explicit constraint",
                    )
            else:
                row.update(
                    status="conflicting",
                    reason="Overlapping or uncertain scope requires review",
                )
    return sorted(
        rows, key=lambda r: (-len(r["evidence"]), -len(r["keywords"]), r["id"])
    )
