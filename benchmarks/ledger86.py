"""Single-host, durable checkpoints. A separate SQLite writer lock fences each run."""

import json
import sqlite3
import time
import uuid
from contextlib import closing
from pathlib import Path

from context86 import digest

STAGES = (
    "CREATED",
    "PREPARING",
    "INSPECTING",
    "SELECTING",
    "EXECUTING",
    "VERIFYING",
    "REPORTING",
    "COMPLETED",
)
TERMINAL = ("FAILED", "CANCELLED", "COMPLETED")


def encode(value):
    return json.dumps(value, sort_keys=True, ensure_ascii=False).encode()


class Ledger:
    def __init__(self, root, key, config):
        self.root = Path(root)
        self.root.mkdir(parents=True, exist_ok=True)
        self.db = sqlite3.connect(self.root / "ledger.sqlite", timeout=10)
        self.db.executescript("""
        CREATE TABLE IF NOT EXISTS runs(id TEXT PRIMARY KEY,key TEXT UNIQUE,config BLOB,state TEXT,
          next INTEGER,started REAL,cancel INTEGER DEFAULT 0,uncertain INTEGER DEFAULT 0);
        CREATE TABLE IF NOT EXISTS artifacts(id TEXT,name TEXT,data BLOB,hash TEXT,PRIMARY KEY(id,name));
        CREATE TABLE IF NOT EXISTS events(id TEXT,state TEXT,at REAL,detail TEXT);
        """)
        try:
            self.register(key, config)
        except BaseException:
            self.db.close()
            raise
        self.work = self.root / self.id
        self.config = config

    def register(self, key, config):
        with self.db:
            self.db.execute("BEGIN IMMEDIATE")
            row = self.db.execute(
                "SELECT id,config FROM runs WHERE key=?", (key,)
            ).fetchone()
            if row:
                self.id = row[0]
                if row[1] != encode(config):
                    raise ValueError("Configuration changed")
            else:
                self.id = uuid.uuid4().hex
                self.db.execute(
                    "INSERT INTO runs VALUES(?,?,?,?,?,?,0,0)",
                    (self.id, key, encode(config), "CREATED", 1, time.time()),
                )
                self.event("CREATED")

    def event(self, state, detail=""):
        self.db.execute(
            "INSERT INTO events VALUES(?,?,?,?)", (self.id, state, time.time(), detail)
        )

    def state(self):
        return self.db.execute(
            "SELECT state,next,started,cancel,uncertain FROM runs WHERE id=?",
            (self.id,),
        ).fetchone()

    def transition(self, target, detail=""):
        state, index, _, _, uncertain = self.state()
        if state in TERMINAL or target not in (
            "FAILED",
            "CANCELLED",
            "INTERRUPTED",
            STAGES[index],
        ):
            raise ValueError("Invalid transition")
        if target == STAGES[index] and state == target:
            raise ValueError("Duplicate transition")
        if target == STAGES[index] and uncertain:
            raise ValueError("Reconciliation required")
        self.db.execute(
            "UPDATE runs SET state=?,uncertain=? WHERE id=?",
            (target, int(target == "EXECUTING" or uncertain), self.id),
        )
        self.event(target, detail)

    def cancel(self):
        with self.db:
            self.db.execute("UPDATE runs SET cancel=1 WHERE id=?", (self.id,))

    def store(self, name, value):
        data = encode(value)
        self.db.execute(
            "INSERT INTO artifacts VALUES(?,?,?,?)", (self.id, name, data, digest(data))
        )

    def verify(self):
        result = {}
        for name, data, expected in self.db.execute(
            "SELECT name,data,hash FROM artifacts WHERE id=?", (self.id,)
        ):
            if not isinstance(data, bytes) or digest(data) != expected:
                raise ValueError("Corrupt artifact " + name)
            result[name] = json.loads(data)
        if any(stage not in result for stage in STAGES[1 : self.state()[1]]):
            raise ValueError("Missing checkpoint")
        if "REPORTING" in result and "hashes" in result["REPORTING"]:
            for name, expected in result["REPORTING"]["hashes"].items():
                if name not in result or digest(encode(result[name])) != expected:
                    raise ValueError("Report integrity failure " + name)
        return result

    def run(self, handlers, inject=lambda point: None):
        with closing(
            sqlite3.connect(self.root / (self.id + ".lock"), timeout=0)
        ) as lock:
            lock.execute("BEGIN EXCLUSIVE")
            data = self.verify()
            while True:
                state, index, start, cancel, uncertain = self.state()
                if state in TERMINAL:
                    return state
                if state not in ("CREATED", "INTERRUPTED") and state == STAGES[index]:
                    with self.db:
                        self.transition("INTERRUPTED", "Recovered abandoned stage")
                if cancel or time.time() - start >= self.config["timeout"]:
                    with self.db:
                        self.transition(
                            "CANCELLED" if cancel else "FAILED",
                            "cancelled" if cancel else "timeout",
                        )
                    return self.state()[0]
                if uncertain:
                    return "INTERRUPTED"
                stage = STAGES[index]
                with self.db:
                    self.transition(stage)
                if stage == "COMPLETED":
                    return stage
                try:
                    inject(stage)
                    value = handlers[stage](data, inject)
                    if time.time() - start >= self.config["timeout"]:
                        raise TimeoutError("Deadline exceeded")
                    with self.db:
                        self.store(stage, value)
                        self.db.execute(
                            "UPDATE runs SET next=next+1,uncertain=0 WHERE id=?",
                            (self.id,),
                        )
                    data[stage] = value
                    inject("after " + stage)
                except Exception as error:
                    with self.db:
                        self.transition("FAILED", type(error).__name__)
                        if self.work.exists():
                            self.store(
                                "logs",
                                {
                                    p.name: p.read_bytes().decode("utf8", "replace")
                                    for p in self.work.iterdir()
                                    if p.name in ("stdout.jsonl", "stderr.log")
                                    and not p.is_symlink()
                                },
                            )
                        self.store(
                            "failure", {"stage": stage, "error": str(error)[:500]}
                        )
                    raise

    def reconcile(self, result, review):
        with closing(
            sqlite3.connect(self.root / (self.id + ".lock"), timeout=0)
        ) as lock:
            lock.execute("BEGIN EXCLUSIVE")
            with self.db:
                if (
                    self.state()[0] != "INTERRUPTED"
                    or not self.state()[-1]
                    or not review.strip()
                ):
                    raise ValueError("Expected interrupted execution and review")
                self.store("EXECUTING", result)
                self.event("INTERRUPTED", review)
                self.db.execute(
                    "UPDATE runs SET next=next+1,uncertain=0 WHERE id=?", (self.id,)
                )
