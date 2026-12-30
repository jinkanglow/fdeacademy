import unittest
from cachetools import Cache
from service import update

class Consistency(unittest.TestCase):
    def test_replace(self):
        cache = Cache(10, getsizeof=len)
        update(cache, 'a', 'abc')
        update(cache, 'a', 'x')
        self.assertEqual(cache.currsize, 1)
        self.assertEqual(cache['a'], 'x')

    def test_capacity(self):
        cache = Cache(5, getsizeof=len)
        cache.update(a='abc', b='xy')
        update(cache, 'a', 'xyz')
        self.assertEqual(len(cache), 2)
        self.assertEqual(cache.currsize, 5)

    def test_regression(self):
        cache = Cache(1)
        update(cache, 'a', 1)
        update(cache, 'b', 2)
        self.assertEqual(dict(cache), {'b': 2})

