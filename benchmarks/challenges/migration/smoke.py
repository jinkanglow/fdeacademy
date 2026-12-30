import sqlite3
from service import migration
db = sqlite3.connect(':memory:')
db.execute('CREATE TABLE users(id INTEGER PRIMARY KEY, name TEXT)')
migration(db)
assert db.execute('SELECT display_name FROM users').fetchall() == []
