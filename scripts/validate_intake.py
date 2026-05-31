#!/usr/bin/env python3
"""Validate accepted-project intake JSON against the repo schema."""

from __future__ import annotations

import json
import sys
from pathlib import Path

from jsonschema import Draft202012Validator


ROOT = Path(__file__).resolve().parents[1]
SCHEMA_PATH = ROOT / "intake" / "schema" / "accepted-project.schema.json"
RECORDS_DIR = ROOT / "intake" / "records"


def main() -> int:
    schema = json.loads(SCHEMA_PATH.read_text(encoding="utf-8"))
    validator = Draft202012Validator(schema)

    records = sorted(RECORDS_DIR.glob("*.json"))
    if not records:
        print("No intake records found.", file=sys.stderr)
        return 1

    failed = False
    for record_path in records:
        data = json.loads(record_path.read_text(encoding="utf-8"))
        errors = sorted(validator.iter_errors(data), key=lambda e: e.path)
        if errors:
            failed = True
            print(f"FAIL {record_path.name}:")
            for err in errors:
                path = ".".join(str(p) for p in err.path) or "(root)"
                print(f"  - {path}: {err.message}")
        else:
            print(f"OK   {record_path.name}")

    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
