import sqlite3
from contextlib import closing

def pay(path, request_key, amount, charge):
    if amount <= 0:
        raise ValueError("amount")
    with closing(sqlite3.connect(path)) as db, db:
        db.execute("CREATE TABLE IF NOT EXISTS payments(key TEXT PRIMARY KEY, amount INT, receipt TEXT)")
        receipt = charge(request_key, amount)
        db.execute("INSERT OR REPLACE INTO payments VALUES(?,?,?)", (request_key, amount, receipt))
        return receipt

