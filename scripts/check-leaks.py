"""Fail when a change adds a local home path, a private key or a token."""

import re
import subprocess
import sys

PATTERNS = {
    "local home path": re.compile(r"/home/[A-Za-z0-9_][A-Za-z0-9._-]*/"),
    "private key header": re.compile(r"-----BEGIN [A-Z0-9 ]*PRIVATE KEY( BLOCK)?-----"),
    "token": re.compile(
        r"\b(gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{50,}|sk-[A-Za-z0-9_-]{32,}"
        r"|[sr]k_live_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|AIza[0-9A-Za-z_-]{35}"
        r"|xox[abprs]-[A-Za-z0-9-]{20,}|npm_[A-Za-z0-9]{36})"
    ),
}


def findings(diff):
    """Return (file, kind) for each added line of a unified diff that matches."""
    found = []
    name = "?"
    in_header = False
    for line in diff.splitlines():
        if line.startswith("diff --git "):
            in_header = True
        elif line.startswith("@@"):
            in_header = False
        elif in_header:
            if line.startswith("+++ "):
                name = line[4:].removeprefix("b/")
        elif line.startswith("+"):
            found += [(name, kind) for kind, pattern in PATTERNS.items() if pattern.search(line)]
    return found


def main(argv):
    if len(argv) != 1:
        print("usage: check-leaks.py BASE_COMMIT")
        return 2
    diff = subprocess.run(
        ["git", "diff", "--unified=0", "--no-color", "--no-ext-diff", f"{argv[0]}...HEAD", "--"],
        check=True,
        capture_output=True,
    ).stdout.decode("utf-8", errors="replace")
    found = findings(diff)
    # The matched text is not printed, so a real secret does not reach the log.
    for name, kind in found:
        print(f"{name}: added line holds a {kind}")
    print(f"Leak findings: {len(found)}.")
    return 1 if found else 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
