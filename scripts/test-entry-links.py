"""Exercise the link checker against a temporary Git repository."""

import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path


class EntryLinkTests(unittest.TestCase):
    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.root = Path(directory.name)
        self.scripts = self.root / "scripts"
        self.scripts.mkdir()
        shutil.copyfile(
            Path(__file__).with_name("check-entry-links.py"),
            self.scripts / "check-entry-links.py",
        )
        for filename in ("AGENTS.md", "CONTEXT.md", "README.md"):
            (self.root / filename).touch()
        self.git("init", "--quiet")

    def git(self, *args):
        subprocess.run(["git", *args], cwd=self.root, check=True, capture_output=True)

    def check_links(self, document):
        (self.root / "README.md").write_text(document, encoding="utf-8")
        return subprocess.run(
            [sys.executable, str(self.scripts / "check-entry-links.py")],
            cwd=self.root,
            capture_output=True,
            text=True,
        )

    def test_target_must_be_staged(self):
        (self.root / "local.md").touch()
        result = self.check_links("[Local](local.md)")
        self.assertEqual(result.returncode, 1, result.stderr)
        self.assertIn("README.md:1: missing tracked target local.md", result.stdout)

        self.git("add", "--", "local.md")
        result = self.check_links("[Local](local.md)")
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)

    def test_valid_markdown_destinations(self):
        (self.root / "docs").mkdir()
        (self.root / "docs" / "guide(v2).md").touch()
        (self.root / "docs" / "map image.png").touch()
        self.git("add", "--", "docs")
        result = self.check_links(
            """
| Guide |
| --- |
| [Version 2][guide] |

[guide]: docs/guide(v2).md

[Inline](docs/guide(v2).md?mode=read#heading) [Root](./) [Docs](/docs/)
![Map](<docs/map image.png>)

`[Code example](does-not-exist.md)` [Section](#section) [External](https://example.com)
"""
        )
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertIn("Checked 5 relative entry links. Broken links: 0.", result.stdout)

    def test_missing_reference_target(self):
        result = self.check_links("[Example][ref]\n\n[ref]: missing.md")
        self.assertEqual(result.returncode, 1, result.stderr)
        self.assertIn("README.md:1: missing tracked target missing.md", result.stdout)


if __name__ == "__main__":
    unittest.main()
