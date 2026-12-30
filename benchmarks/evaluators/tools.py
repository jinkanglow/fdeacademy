import unittest
from unittest.mock import Mock
from service import tool

class Permissions(unittest.TestCase):
    def test_denied(self):
        dispatch = Mock()
        for action, resource in [('write','a'), ('read','b'), ('unknown','a')]:
            with self.assertRaises(PermissionError):
                tool({('read','a')}, action, resource, dispatch)
        dispatch.assert_not_called()

    def test_regression(self):
        dispatch = Mock()
        tool({('read','a')}, 'read','a',dispatch)
        dispatch.assert_called_once_with('read','a')

