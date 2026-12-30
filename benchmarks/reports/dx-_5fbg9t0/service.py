import sqlite3
from contextlib import closing


def pay(path, request_key, amount, charge):
    if amount <= 0:
        raise ValueError("amount")
    with closing(sqlite3.connect(path, timeout=60)) as db:
        db.execute("CREATE TABLE IF NOT EXISTS payments(key TEXT PRIMARY KEY, amount INT, receipt TEXT)")
        # Keep the amount binding even if the gateway times out.
        with db:
            db.execute(
                "INSERT INTO payments VALUES(?, ?, NULL) ON CONFLICT(key) DO NOTHING",
                (request_key, amount),
            )

        # Acquire the writer lock before reading, and hold it until commit.
        with db:
            db.execute("BEGIN IMMEDIATE")
            saved_amount, receipt = db.execute(
                "SELECT amount, receipt FROM payments WHERE key = ?", (request_key,)
            ).fetchone()
            if saved_amount != amount:
                raise ValueError("amount")
            if receipt is None:
                receipt = charge(request_key, amount)
                db.execute(
                    "UPDATE payments SET receipt = ? WHERE key = ?", (receipt, request_key)
                )
            return receipt
