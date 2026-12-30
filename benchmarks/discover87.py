"""Discover repository candidates without checking out or running third-party code."""

import argparse
import json
import re
import subprocess

from m87 import PRIVATE, frozen_rules


def discover(repository):
    if not re.fullmatch(r"[A-Za-z0-9_-]+/[A-Za-z0-9_.-]+", repository):
        raise ValueError("Expected GitHub owner/repository")
    owner, name = repository.split("/")
    if owner in {".", ".."} or name in {".", ".."}:
        raise ValueError("Invalid repository name")
    frozen_rules()
    url = f"https://github.com/{owner}/{name}.git"
    head = (
        subprocess.check_output(
            ["git", "ls-remote", "--exit-code", url, "HEAD"], timeout=30
        )
        .decode()
        .split()
    )
    if len(head) != 2 or not re.fullmatch("[a-f0-9]{40}", head[0]):
        raise ValueError("Expected immutable Git revision")
    folder = PRIVATE / "candidates" / owner / (name + ".git")
    if not folder.exists():
        folder.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(
            ["git", "clone", "--bare", "--quiet", url, str(folder)],
            check=True,
            timeout=120,
        )

    def git(*args):
        return subprocess.check_output(
            ["git", "--git-dir", str(folder), *args], timeout=30
        )

    if git("remote", "get-url", "origin").decode().strip() != url:
        raise ValueError("Remote mismatch")
    commit = head[0]
    paths = git("ls-tree", "-r", "--name-only", commit).decode().splitlines()
    licenses = [
        name
        for name in paths
        if name.lower() in ("license", "license.md", "license.txt", "copying")
    ]
    tests = [
        name
        for name in paths
        if re.search(r"(^|/)(test[s]?/|test[._-])|\.(test|spec)\.", name)
    ]
    manifests = sorted(
        set(paths)
        & {"package.json", "pyproject.toml", "go.mod", "pom.xml", "Cargo.toml"}
    )
    return {
        "repository": url,
        "commit": commit,
        "license_files": licenses,
        "test_files": len(tests),
        "manifests": manifests,
        "eligible": False,
        "pending": [
            "license review",
            "task provenance",
            "independent reproduction",
            "sandbox verification",
        ],
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("repository")
    args = parser.parse_args()
    print(json.dumps(discover(args.repository), indent=2))
