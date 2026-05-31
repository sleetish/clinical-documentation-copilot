# Contributing

This repository is the **delivery hub** for intake `LP-AI-2026-0142`. Contributions must respect governance in the intake record.

## Before you open a PR

1. Read [`intake/records/LP-AI-2026-0142.json`](intake/records/LP-AI-2026-0142.json) for approved and prohibited use cases.
2. Use the appropriate issue template (bug, feature, governance, milestone).
3. Run validation locally:

   ```bash
   pip install -r scripts/requirements.txt
   python scripts/validate_intake.py
   ```

## Branch naming

- `feature/<short-description>`
- `fix/<issue-number>-<short-description>`
- `docs/<short-description>`

## Reviews

CODEOWNERS automatically requests review from Enterprise AI and Clinical Informatics for intake and ADR changes.

## PHI and secrets

Never commit PHI, credentials, or production exports. Use synthetic fixtures only.
