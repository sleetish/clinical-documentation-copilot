# ADR 0001: Use GitHub as the system of record for accepted AI projects

## Status

Accepted (2026-05-28)

## Context

Approved AI initiatives leave the intake portal with governance metadata, milestones, and ownership. Teams need a single place for code, docs, work tracking, and audit evidence without duplicating intake data in spreadsheets.

## Decision

Provision a GitHub repository per accepted intake record. The repository stores:

1. The signed intake JSON under `intake/records/`
2. Human-readable charter and ADRs under `docs/`
3. GitHub Issues and Milestones mapped to intake milestones
4. GitHub Actions for schema validation and Pages deployment
5. A lightweight hub site in `docs/` for stakeholders who do not browse the repo daily

## Consequences

- **Positive:** Traceability from intake ID → commits → releases; native PR review and CODEOWNERS; Pages for executive visibility.
- **Negative:** Requires GitHub Enterprise governance (SSO, branch protection) to match healthcare policy.
- **Neutral:** Intake portal remains submission UX; GitHub becomes post-acceptance hub.

## Alternatives considered

| Option | Rejected because |
|--------|------------------|
| SharePoint-only hub | Weak developer workflow integration |
| Jira-only | Splits code and delivery context |
| Monorepo for all AI projects | Blurs ownership and access boundaries |
