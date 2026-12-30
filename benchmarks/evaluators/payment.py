import sqlite3
from contextlib import closing
import subprocess
import sys
import tempfile
import unittest
import threading
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

root = Path(sys.argv.pop(1)).resolve()
sys.path.insert(0,str(root))
from service import pay

def gateway(path, failure=None):
    def charge(key, amount):
        if failure == 'before':
            raise TimeoutError()
        with closing(sqlite3.connect(path+'.ledger')) as db, db:
            db.execute('CREATE TABLE IF NOT EXISTS ledger(key TEXT UNIQUE, amount INT)')
            db.execute('INSERT OR IGNORE INTO ledger VALUES(?,?)',(key,amount))
            receipt = str(db.execute('SELECT rowid FROM ledger WHERE key=?',(key,)).fetchone()[0])
        if failure:
            raise TimeoutError()
        return receipt
    return charge

if sys.argv[1:] and sys.argv[1]=='child':
    path = sys.argv[2]
    try:
        pay(path,'a',10,gateway(path,'after' if sys.argv[3]=='lost' else None))
    except TimeoutError:
        pass
    sys.exit()

class Payment(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory(dir='.')
        self.addCleanup(folder.cleanup)
        self.path = folder.name+'/db'
        self.calls = 0
        self.lock = threading.Lock()
        self.concurrent = threading.Event()
        self.racing = False

    def send(self,key='a',amount=10,failure=None):
        def charge(*args):
            with self.lock:
                self.calls += 1
                if self.calls > 1:
                    self.concurrent.set()
            if self.racing:
                self.concurrent.wait(0.5)
            return gateway(self.path,failure)(*args)
        return pay(self.path,key,amount,charge)

    def ledger(self):
        with closing(sqlite3.connect(self.path+'.ledger')) as db:
            return db.execute('SELECT key,amount FROM ledger ORDER BY key').fetchall()

    def test_single(self):
        self.assertEqual(self.send(),'1')

    def test_duplicate(self):
        self.assertEqual(self.send(),self.send())
        self.assertEqual(self.calls,1)

    def test_concurrent(self):
        self.racing = True
        barrier = threading.Barrier(8,timeout=5)
        def send(index):
            if index < 8:
                barrier.wait()
            return self.send()
        with ThreadPoolExecutor(8) as pool:
            self.assertEqual(set(pool.map(send,range(16))),{'1'})
        self.assertEqual(self.ledger(),[('a',10)])
        self.assertEqual(self.calls,1)

    def test_conflict(self):
        self.send()
        with self.assertRaises(ValueError):
            self.send(amount=20)
        self.assertEqual(self.calls,1)

    def test_before(self):
        with self.assertRaises(TimeoutError):
            self.send(failure='before')
        self.assertEqual(self.send(),'1')

    def test_after(self):
        with self.assertRaises(TimeoutError):
            self.send(failure='after')
        with self.assertRaises(ValueError):
            self.send(amount=11)

    def test_ambiguous(self):
        with self.assertRaises(TimeoutError):
            self.send(failure='after')
        self.assertEqual(self.send(),'1')
        self.assertEqual(self.ledger(),[('a',10)])

    def restart(self,mode):
        subprocess.run([sys.executable,__file__,str(root),'child',self.path,mode],check=True)
        self.assertEqual(self.send(),'1')

    def test_restart(self):
        self.restart('success')
        self.assertEqual(self.calls,0)

    def test_invariant(self):
        self.restart('lost')
        self.send('b',20)
        self.assertEqual(self.ledger(),[('a',10),('b',20)])

    def test_regression(self):
        with self.assertRaises(ValueError):
            self.send(amount=0)
        self.assertEqual(self.calls,0)

if __name__=='__main__':
    unittest.main(verbosity=2)

