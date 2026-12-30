import unittest

import m87
import six87


class SuiteTests(unittest.TestCase):
    def test_distinct_pins(self):
        self.assertEqual(len(six87.TASKS) + 1, 6)
        commits = {m87.TASK["commit"]}
        for module, start, fix, hidden, task, anchor in six87.TASKS.values():
            self.assertRegex(start, "^[a-f0-9]{40}$")
            self.assertRegex(fix, "^[a-f0-9]{40}$")
            self.assertNotIn(start, commits)
            self.assertNotIn(fix, task)
            self.assertTrue(hidden.is_file())
            commits.add(start)

    def test_edit_boundaries(self):
        code = "const mapper = {\n\t\tmap: {\n\t\t\tvalue: 1,\n\t\t},\n};\n"
        before, target, after = six87.bounds(code, "map:")
        self.assertEqual(before + target + after, code)
        self.assertEqual(after, "};\n")
        with self.assertRaises(ValueError):
            six87.bounds(code + code, "map:")
