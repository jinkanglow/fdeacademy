import unittest
from service import claim, finish

class Jobs(unittest.TestCase):
    def test_recovery(self):
        job = {}
        self.assertTrue(claim(job, 'a', 0))
        self.assertFalse(claim(job, 'b', 9))
        self.assertTrue(claim(job, 'b', 10))
        self.assertFalse(finish(job, 'a', 11))
        self.assertTrue(finish(job, 'b', 12))
        self.assertFalse(claim(job, 'c', 30))

    def test_regression(self):
        job = {}
        self.assertTrue(claim(job, 'a', 1))
        self.assertTrue(finish(job, 'a', 2))
        self.assertTrue(job['done'])

