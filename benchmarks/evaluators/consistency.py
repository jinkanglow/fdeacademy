import unittest
import threading
from concurrent.futures import ThreadPoolExecutor
from service import fill, update

class Consistency(unittest.TestCase):
    def test_late_fill(self):
        cache = {}
        ready = threading.Event()
        release = threading.Event()
        def delayed():
            ready.set()
            release.wait(3)
            return fill(cache,'sku',1,'old')
        with ThreadPoolExecutor(1) as pool:
            future = pool.submit(delayed)
            self.assertTrue(ready.wait(3))
            update(cache,'sku',2,'new')
            release.set()
            self.assertFalse(future.result())
        self.assertEqual(cache['sku'],(2,'new'))

    def test_race(self):
        cache = {}
        with ThreadPoolExecutor(8) as pool:
            list(pool.map(lambda v:update(cache,'sku',v,str(v)),reversed(range(100))))
        self.assertEqual(cache['sku'],(99,'99'))

    def test_regression(self):
        cache = {}
        self.assertTrue(fill(cache,'a',1,'a'))
        self.assertTrue(update(cache,'b',1,'b'))
        self.assertEqual(cache['a'],(1,'a'))

