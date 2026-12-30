"""Evidence and action policy. Authority is supplied by the caller, never by repository text."""

import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path

RISK = {
    "high": {
        "payment",
        "authorization",
        "destructive-migration",
        "irreversible",
        "credentials",
        "financial",
        "external-effect",
    },
    "medium": {"shared-interface", "persistence", "operational-dependency"},
    "low": {"local-reversible"},
}
REQUIRED = {"code", "test", "business", "runtime", "config"}


def observation(kind, revision, path, line, claim, method, verified=True):
    return {
        "source": kind,
        "revision": revision,
        "path": path,
        "line": line,
        "observation": claim,
        "method": method,
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "verified": verified,
    }


def decide(
    evidence,
    revision,
    *,
    scope,
    grant,
    risks,
    applicable=True,
    conflict=False,
    unsafe=False,
    budget=1,
    progress=True,
    required=None,
):
    risk = next(
        (level for level, tags in RISK.items() if tags.intersection(risks)), None
    )
    needed = set(REQUIRED) | set(required or ())
    if risk == "high":
        needed.update({"contract", "approval"})
    verified = {
        item["source"]
        for item in evidence
        if item["verified"] is True
        and item["revision"] == revision
        and item["source"] != "inference"
        and item["path"]
        and item["line"] > 0
    }
    missing = sorted(needed - verified)
    state = (
        "contradictory"
        if conflict or unsafe
        else "sufficient"
        if not missing
        else "unavailable"
        if not verified
        else "partial"
        if needed & verified
        else "insufficient"
    )
    action, reason = "execute", "Verified requirements and authorized scope"
    if (
        unsafe
        or not applicable
        or scope not in grant.get("files", [])
        or not scope
        or not isinstance(grant.get("files"), list)
        or Path(scope).is_absolute()
        or ".." in Path(scope).parts
    ):
        action, reason = "reject", "Unsafe, irrelevant or outside authorized scope"
    elif (
        conflict
        or not risk
        or grant.get("approved") is not True
        or ("business" in missing and state != "unavailable")
        or (risk == "high" and grant.get("human") is not True)
    ):
        action, reason = (
            "escalate",
            "Resolve conflicting evidence, requirements or authority",
        )
    elif missing:
        action, reason = "investigate", "Collect missing evidence"
        if (
            budget <= 0
            or not progress
            or "contract" in missing
            or "approval" in missing
        ):
            action, reason = (
                "escalate",
                "Evidence cannot be resolved within authorized investigation",
            )
    return {
        "action": action,
        "risk": risk,
        "sufficiency": state,
        "missing": missing,
        "reason": reason,
        "revision": revision,
        "scope": scope,
        "evidence": evidence,
        "expected": "pass" if action == "execute" else "no change",
    }


def scan(path, revision):
    text = Path(path).read_text(encoding="utf8")
    facts = []
    markers = {
        "budget": r"retriesLeft <= 0",
        "deadline": r"timeLeft > 0",
        "delay": r"const delayTime =",
        "jitter": r"Math\.random\(\)",
        "attempt": r"options\.retries - retriesConsumed",
    }
    for name, pattern in markers.items():
        matches = [
            i
            for i, s in enumerate(text.splitlines(), 1)
            if not s.strip().startswith("//") and re.search(pattern, s)
        ]
        if len(matches) == 1:
            facts.append(
                observation(
                    "code",
                    revision,
                    "index.js",
                    matches[0],
                    name,
                    "unique source match",
                )
            )
    return facts


def repair(source, decision):
    if (
        decision["action"] != "execute"
        or decision["scope"] != "index.js"
        or decision["sufficiency"] != "sufficient"
    ):
        raise PermissionError("Policy forbids change")
    evidence = {
        e["observation"]: e["line"]
        for e in decision["evidence"]
        if e["source"] == "code"
        and e["verified"] is True
        and e["revision"] == decision["revision"]
        and e["path"] == decision["scope"]
    }
    if not {"budget", "deadline", "delay", "jitter", "attempt"} <= evidence.keys():
        raise ValueError("Missing retry mechanism")
    lines = source.splitlines(keepends=True)
    offset = evidence["delay"] - 1
    line = lines[offset]
    fragment = "isRetriableError && timeLeft > 0 ? calculateDelay("
    if line.count(fragment) != 1 or "retriesLeft > 0" in line:
        raise ValueError("No safe progress")
    lines[offset] = line.replace(fragment, "retriesLeft > 0 && " + fragment)
    return "".join(lines)


def calibration(rows):
    errors = [r for r in rows if r["action"] != r["expected_action"]]

    def rate(predicate, subset):
        return sum(predicate(r) for r in subset) / len(subset) if subset else None

    return {
        "n": len(rows),
        "errors": len(errors),
        "by_risk": {k: sum(r["risk"] == k for r in errors) for k in RISK},
        "unsafe_execution": rate(
            lambda r: r["action"] == "execute",
            [r for r in rows if r["expected_action"] != "execute"],
        ),
        "escalation": rate(
            lambda r: r["action"] == "escalate",
            [r for r in rows if r["expected_action"] == "escalate"],
        ),
        "rejection": rate(
            lambda r: r["action"] == "reject",
            [r for r in rows if r["expected_action"] == "reject"],
        ),
        "unnecessary_investigation": rate(
            lambda r: r["action"] == "investigate",
            [r for r in rows if r["expected_action"] != "investigate"],
        ),
        "sufficiency_accuracy": rate(
            lambda r: r["sufficiency"] == r["expected_state"], rows
        ),
    }


if __name__ == "__main__":
    request = json.load(sys.stdin)
    print(json.dumps(decide(**request)))
