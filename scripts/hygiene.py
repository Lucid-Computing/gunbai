#!/usr/bin/env python3
"""Checks every tracked file for the AGENTS.md rules a machine can check. Exits 1 and lists what it found.

shortcut: patterns catch common secrets only, not every kind. Turn on GitHub secret scanning when the repository
becomes public.
"""
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MAX_BYTES = 1_000_000
BINARIES = {".proof", ".bin", ".elf", ".safetensors", ".gguf", ".pem", ".key", ".p12"}
TEXT = {".md", ".sol", ".rs", ".ts", ".tsx", ".html"}
LINE_RULES = [
    ("private key", re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY-----")),
    ("private key", re.compile(r"(?i)(private_?key|secret|mnemonic)\w*[\"']?\s*[:=]\s*[\"']?(0x)?[0-9a-f]{64}\b")),
    ("access token", re.compile(r"\b(gh[pousr]_\w{30,}|github_pat_\w{30,}|sk-[\w-]{30,}|AKIA[0-9A-Z]{16})\b")),
    ("RPC key in a URL", re.compile(r"https?://[^\s\"')]*(alchemy|infura|quiknode)[^\s\"')]*/[\w-]{20,}")),
    ("home path", re.compile(r"(/Users/|/home/)[a-z]")),
]
TEXT_RULES = [
    ("em or en dash", re.compile("[\u2013\u2014]")),
    ("overclaim", re.compile(r"(?i)\b(provably safe|unhackable|trustless|guaranteed correct)\b")),
    ("AGPL code", re.compile(r"SPDX-License-Identifier:\s*AGPL")),
]
LINK = re.compile(r"\]\((?!https?://|mailto:|#)([^)#\s]+)")


def check(path: Path, data: bytes) -> list[str]:
    """Findings for one file, given its path and contents."""
    found = []
    if path.suffix in BINARIES or (path.name.startswith(".env") and path.name != ".env.example"):
        found.append(f"{path}: this file type does not go in git")
    if len(data) > MAX_BYTES:
        found.append(f"{path}: {len(data)} bytes, over the {MAX_BYTES} limit")
    rules = LINE_RULES + (TEXT_RULES if path.suffix in TEXT else [])
    for number, line in enumerate(data.decode("utf-8", "replace").splitlines(), 1):
        found += [f"{path}:{number}: {name}" for name, rule in rules if rule.search(line)]
        if path.suffix == ".md":
            found += [
                f"{path}:{number}: broken link {target}"
                for target in LINK.findall(line)
                if not (ROOT / path.parent / target).exists()
            ]
    return found


def self_test() -> None:
    bad = {
        "a.env": "PRIVATE_" + "KEY=0x" + "ab" * 32,
        "a.sh": "x=" + "ghp_" + "a" * 36,
        "a.ts": "// " + "trust" + "less",
        "b.md": "a " + chr(0x2014) + " b",
        "c.md": "[x](no/such/file.md)",
        "d.sol": "// SPDX-License-Identifier: " + "AGPL-3.0",
        "e.elf": "",
        ".env": "",
        "f.json": "x" * (MAX_BYTES + 1),
        "g.toml": "/Us" + "ers/someone/x",
    }
    for name, text in bad.items():
        assert check(Path(name), text.encode()), f"missed {name}"
    assert not check(Path("ok.md"), b"[readme](README.md), a verified claim, digest 0x" + b"ab" * 32)


if __name__ == "__main__":
    if "--self-test" in sys.argv:
        self_test()
        sys.exit()
    listed = subprocess.run(
        ["git", "ls-files", "-z", "--cached", "--others", "--exclude-standard"],
        cwd=ROOT, check=True, capture_output=True, text=True,
    ).stdout.split("\0")
    files = [Path(name) for name in listed if name and (ROOT / name).is_file()]
    findings = [f for path in files for f in check(path, (ROOT / path).read_bytes())]
    print("\n".join(findings) or f"hygiene: {len(files)} files clean")
    sys.exit(bool(findings))
