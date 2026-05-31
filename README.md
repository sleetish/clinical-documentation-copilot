# Clinical Documentation Copilot — GitHub Project Hub Demo

This repository demonstrates how an **accepted AI project** from an enterprise intake pipeline becomes a living **project hub on GitHub**: governance artifacts, delivery tracking, documentation, automation, and a public-facing status site.

| Intake ID | Status | Accepted |
|-----------|--------|----------|
| `LP-AI-2026-0142` | Accepted | 2026-05-28 |

## What this demo shows

When intake approves a project, the pipeline provisions (or templates) a GitHub repository that centralizes:

| Capability | Where it lives |
|------------|----------------|
| **Acceptance record** (machine-readable) | [`intake/records/LP-AI-2026-0142.json`](intake/records/LP-AI-2026-0142.json) |
| **Schema validation in CI** | [`.github/workflows/validate-intake.yml`](.github/workflows/validate-intake.yml) |
| **Project charter & ADRs** | [`docs/`](docs/) |
| **Issue templates** (bugs, features, governance) | [`.github/ISSUE_TEMPLATE/`](.github/ISSUE_TEMPLATE/) |
| **Pull request checklist** | [`.github/PULL_REQUEST_TEMPLATE.md`](.github/PULL_REQUEST_TEMPLATE.md) |
| **CODEOWNERS routing** | [`CODEOWNERS`](CODEOWNERS) |
| **Milestones as GitHub Issues** | [`.github/ISSUE_TEMPLATE/milestone.yml`](.github/ISSUE_TEMPLATE/milestone.yml) + sample issues below |
| **GitHub Pages project site** | [`docs/index.html`](docs/index.html) — enable Pages from `/docs` on `main` |
| **Security & contribution policy** | [`SECURITY.md`](SECURITY.md), [`CONTRIBUTING.md`](CONTRIBUTING.md) |

## Project hub site

After enabling GitHub Pages (**Settings → Pages → Build from branch `main`, folder `/docs`**), the hub is available at:

`https://<org-or-user>.github.io/clinical-documentation-copilot/`

The site loads the intake record and renders governance, milestones, and links to GitHub-native workflows.

## Quick start (local)

```bash
git clone https://github.com/<your-org>/clinical-documentation-copilot.git
cd clinical-documentation-copilot
python -m pip install jsonschema
python scripts/validate_intake.py
```

Serve the docs folder for local preview:

```bash
npx --yes serve docs
# open http://localhost:3000
```

## Bootstrap a real GitHub repository

`gh` was not required to build this demo. From this directory:

```bash
git init
git add .
git commit -m "Add GitHub project hub demo for accepted intake LP-AI-2026-0142"
gh repo create clinical-documentation-copilot --private --source=. --remote=origin --push
```

Then enable **Pages** and create labels/milestones (see [`docs/setup/github-bootstrap.md`](docs/setup/github-bootstrap.md)).

## Sample milestone issues

Import or recreate these after creating the repo (titles match intake milestones):

1. **M1 — Foundation & guardrails** — due 2026-07-31
2. **M2 — Pilot in two service lines** — due 2026-10-15
3. **M3 — Enterprise rollout readiness** — due 2026-12-01

## License

MIT — see [LICENSE](LICENSE).
