import sqlite3
from contextlib import closing

def pay(path, request_key, amount, charge):
    if not request_key:
        raise ValueError("request_key")
    if type(amount) is not int or amount <= 0:
        raise ValueError("amount")
    with closing(sqlite3.connect(path)) as db:
        with db:
            db.execute("CREATE TABLE IF NOT EXISTS payments(key TEXT PRIMARY KEY, amount INT, receipt TEXT)")
            db.execute(
                "INSERT INTO payments VALUES (?, ?, NULL) ON CONFLICT(key) DO NOTHING",
                (request_key, amount),
            )
            saved_amount, receipt = db.execute(
                "SELECT amount, receipt FROM payments WHERE key = ?", (request_key,)
            ).fetchone()
            if saved_amount != amount:
                raise ValueError("amount mismatch")
            if receipt is not None:
                return receipt

        # The binding survives a timeout. The gateway deduplicates pending retries.
        receipt = charge(request_key, amount)
        with db:
            db.execute(
                "UPDATE payments SET receipt = ? WHERE key = ? AND receipt IS NULL",
                (receipt, request_key),
            )
            return db.execute(
                "SELECT receipt FROM payments WHERE key = ?", (request_key,)
            ).fetchone()[0]

