# GitHub bootstrap checklist (post-intake acceptance)

Run after the intake pipeline creates or templates this repository.

## 1. Repository settings

- [ ] Set default branch to `main`
- [ ] Enable branch protection: require PR, 1+ review, status checks (`validate-intake`, `pages`)
- [ ] Enable Dependabot security updates (`.github/dependabot.yml`)

## 2. GitHub Pages

- [ ] **Settings → Pages → Source:** Deploy from branch `main`, folder `/docs`
- [ ] Confirm site URL loads intake-driven dashboard

## 3. Labels (suggested)

| Label | Color | Purpose |
|-------|-------|---------|
| `intake:LP-AI-2026-0142` | `#0E8A16` | Traceability to intake record |
| `governance` | `#D93F0B` | HIPAA / AI risk reviews |
| `milestone` | `#1D76DB` | Delivery phase work |
| `pilot` | `#FBCA04` | Pilot hospital feedback |

## 4. Milestones

Create three milestones matching `intake/records/LP-AI-2026-0142.json`:

| Title | Due date |
|-------|----------|
| M1 — Foundation & guardrails | 2026-07-31 |
| M2 — Pilot in two service lines | 2026-10-15 |
| M3 — Enterprise rollout readiness | 2026-12-01 |

## 5. Teams & access

Map CODEOWNERS teams to real GitHub teams:

- `@lifepoint-health/enterprise-ai` — maintainers
- `@lifepoint-health/clinical-informatics` — reviewers

## 6. Optional integrations

- [ ] Link repo to intake portal webhook for status sync
- [ ] Project v2 board filtered by `milestone` label
- [ ] Slack notifications on `governance` label issues
