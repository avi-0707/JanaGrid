# Contributing to JanaGrid — AI Infrastructure Intelligence Network

Thank you for contributing to JanaGrid! JanaGrid is designed as a **Digital Public Good** under BRICS Track 1 — AI for Digital Public Infrastructure & Governance.

> **Core Principle**: Every meaningful change must be traceable through Git history and GitHub Issues/PRs.

---

## 1. Single Source of Truth

GitHub is the single source of truth for code, issues, architecture decisions, and implementation state.

### Workflow Lifecycle
```text
Issue (#X) -> Branch (feature/X-...) -> Implementation -> Commit -> PR -> Review -> Merge -> CHANGELOG
```

---

## 2. Branching Strategy

- `main`: Production-ready baseline and stable demo state.
- `develop`: Primary integration branch for active development.
- `feature/<issue-id>-<description>`: Feature branches (e.g., `feature/42-multilingual-feedback-schema`).
- `fix/<issue-id>-<description>`: Bugfix branches (e.g., `fix/73-api-validation`).
- `docs/<topic>`: Documentation updates.

---

## 3. Commit Convention

Use [Conventional Commits](https://www.conventionalcommits.org/):

```text
feat: add citizen request ingestion schema
fix: handle malformed feedback payload
docs: update system architecture diagram
refactor: separate scoring logic into service
test: add health check endpoint smoke test
chore: configure Python 3.12 CI workflow
```

---

## 4. Pull Requests & Code Reviews

Every PR must:
1. Reference a tracking GitHub Issue (e.g., `Closes #42`).
2. Include a concise summary of changes and justification.
3. Pass all automated CI tests (`pytest` and `npm ci && npm run build`).
4. Be reviewed according to `.github/CODEOWNERS` guidelines.

---

## 5. Architectural Decisions

Any architectural decision MUST be documented in `docs/decisions/` as an Architecture Decision Record (ADR) using the standard format.

---

## 6. Communication Rules

- Team chat is for lightweight coordination, questions, and blocker notifications.
- Technical decisions, requirements, and implementation status must be recorded in GitHub Issues, PRs, and ADRs.
- Never send ambiguous progress messages like "pushed code". Always send actionable updates with issue & PR links (e.g. `Implemented #42 -> PR #51`).
