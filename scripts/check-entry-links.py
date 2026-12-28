"""Check the tracked entry documents' relative Markdown links."""

import os
import posixpath
import subprocess
from pathlib import Path
from urllib.parse import unquote, urlsplit

from markdown_it import MarkdownIt


ROOT = Path(__file__).resolve().parents[1]
ENTRY_FILES = ("AGENTS.md", "CONTEXT.md", "README.md")


def relative_links(parser, document):
    for block in parser.parse(document):
        if block.type != "inline":
            continue
        for token in block.children:
            if token.type == "link_open":
                destination = token.attrGet("href")
            elif token.type == "image":
                destination = token.attrGet("src")
            else:
                continue
            url = urlsplit(destination)
            if not url.scheme and not url.netloc and url.path:
                yield block.map[0] + 1, url.path


def main():
    entries = subprocess.check_output(["git", "ls-files", "--cached", "-z"], cwd=ROOT)
    tracked = set(os.fsdecode(entries).split("\0"))
    parser = MarkdownIt("commonmark").enable("table")
    checked = 0
    errors = []
    for filename in ENTRY_FILES:
        document = (ROOT / filename).read_text(encoding="utf-8")
        for number, destination in relative_links(parser, document):
            checked += 1
            path = posixpath.normpath(unquote(destination).lstrip("/"))
            if path == "." or path in tracked:
                continue
            if not any(entry.startswith(path + "/") for entry in tracked):
                errors.append(f"{filename}:{number}: missing tracked target {destination}")
    for error in errors:
        print(error)
    print(f"Checked {checked} relative entry links. Broken links: {len(errors)}.")
    return bool(errors)


if __name__ == "__main__":
    raise SystemExit(main())
