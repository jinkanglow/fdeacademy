import unittest
from concurrent.futures import ThreadPoolExecutor
from threading import Barrier
from service import reserve

class Inventory(unittest.TestCase):
    def test_race(self):
        stock = [3]
        barrier = Barrier(12, timeout=3)
        with ThreadPoolExecutor(12) as workers:
            results = list(workers.map(lambda _: reserve(stock, barrier), range(12)))
        self.assertEqual(sum(results), 3)
        self.assertEqual(stock[0], 0)

    def test_regression(self):
        self.assertFalse(reserve([0], Barrier(1)))

