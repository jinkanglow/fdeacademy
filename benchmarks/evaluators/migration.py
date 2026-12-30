import unittest
import sqlite3
from service import migration

class Migration(unittest.TestCase):
    def setUp(self):
        self.db = sqlite3.connect(':memory:')
        self.addCleanup(self.db.close)
        self.db.execute('CREATE TABLE users(id INTEGER PRIMARY KEY, name TEXT)')
        self.db.execute("INSERT INTO users VALUES(1,'Ada')")
        migration(self.db)

    def test_regression(self):
        self.assertEqual(self.db.execute('SELECT name FROM users').fetchone(), ('Ada',))

    def test_compatibility(self):
        self.db.execute("INSERT INTO users(id,name) VALUES(2,'Bob')")
        self.db.execute("UPDATE users SET display_name='C' WHERE id=1")
        self.assertEqual(self.db.execute('SELECT name,display_name FROM users ORDER BY id').fetchall(), [('C','C'),('Bob','Bob')])

