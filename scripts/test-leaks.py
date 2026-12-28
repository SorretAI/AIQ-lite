"""One allowed and one refusal sample for the leak check."""

import importlib.util
import unittest
from pathlib import Path

SPEC = importlib.util.spec_from_file_location("check_leaks", Path(__file__).with_name("check-leaks.py"))
check_leaks = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(check_leaks)

HEADER = "diff --git a/notes.md b/notes.md\n--- a/notes.md\n+++ b/notes.md\n@@ -0,0 +1 @@\n"


class LeakCheckTests(unittest.TestCase):
    def test_allowed_sample(self):
        sample = HEADER + "+Clone it into /home/<name>/ and type your key at the prompt.\n"
        self.assertEqual(check_leaks.findings(sample), [])

    def test_refusal_sample(self):
        # Built from parts so that this file does not trip the check.
        added = [
            "+path: " + "/".join(["", "home", "someone", "notes"]),
            "+" + "-" * 5 + "BEGIN OPENSSH PRIVATE " + "KEY" + "-" * 5,
            "+token: " + "ghp_" + "a" * 36,
        ]
        found = check_leaks.findings(HEADER + "\n".join(added) + "\n")
        self.assertEqual(
            found,
            [("notes.md", "local home path"), ("notes.md", "private key header"), ("notes.md", "token")],
        )


if __name__ == "__main__":
    unittest.main()
