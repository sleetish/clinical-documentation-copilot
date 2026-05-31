"""Tests for intake record validation."""

from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
RECORD = ROOT / "intake" / "records" / "LP-AI-2026-0142.json"
SCRIPT = ROOT / "scripts" / "validate_intake.py"


def test_sample_record_exists():
    assert RECORD.is_file()


def test_validate_script_exits_zero():
    result = subprocess.run(
        [sys.executable, str(SCRIPT)],
        cwd=ROOT,
        capture_output=True,
        text=True,
    )
    assert result.returncode == 0, result.stderr or result.stdout


def test_intake_id_format():
    data = json.loads(RECORD.read_text(encoding="utf-8"))
    assert data["intakeId"].startswith("LP-AI-")
    assert data["status"] == "accepted"
    assert len(data["milestones"]) >= 1
