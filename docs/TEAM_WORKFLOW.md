# JanaGrid Team Workflow & Git Governance

> **Single Source of Truth Principle**: GitHub is the definitive repository for code, issues, pull requests, architectural decisions, and release tracking. Team chat is for lightweight coordination.

---

## 1. Feature & Bug Lifecycle

Every non-trivial task must follow this exact step-by-step lifecycle:

1. **Pick an Issue**: Select or create a tracked GitHub Issue (e.g., `#42 Add multilingual feedback schema`).
2. **Assign Yourself**: Set your GitHub username as the Issue assignee.
3. **Pull Latest Develop**:
   ```bash
   git checkout develop
   git pull origin develop
   ```
4. **Create Branch**: Name the branch using the standard convention (`<type>/<issue-id>-<short-description>`):
   ```bash
   git checkout -b feature/42-multilingual-feedback-schema
   ```
5. **Implement**: Make focused, modular code changes strictly related to the assigned Issue.
6. **Test**: Run local verification suites before committing:
   * Backend: `cd apps/api && pytest`
   * Frontend: `cd apps/web && npm ci && npm run build`
7. **Commit**: Use Conventional Commits (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`):
   ```bash
   git commit -m "feat(feedback): add multilingual request schema"
   ```
8. **Push**: Push your feature branch to GitHub:
   ```bash
   git push origin feature/42-multilingual-feedback-schema
   ```
9. **Open Pull Request**: Open a PR targeting `develop`. Include:
   * Summary of changes
   * Motivation & Context
   * Testing evidence
   * Issue closing reference (`Closes #42`)
10. **Request Review**: Notify code owners defined in `.github/CODEOWNERS`.
11. **CI Verification**: Ensure GitHub Actions (`.github/workflows/ci.yml`) passes all checks.
12. **Merge**: Merge PR into `develop` using squash or rebase merge.
13. **Update Documentation**: Update `CHANGELOG.md` and `docs/decisions/` (ADR) if architectural changes were introduced.

---

## 2. Daily Status Update Format

When sharing progress updates in team communication channels, use this standardized concise format:

```text
[WORKING]
#42 — Implementing citizen request schema and validation.

[DONE]
#42 — Multilingual request schema complete.
PR #51 opened targeting develop.
Backend & frontend tests passing cleanly.

[BLOCKED]
#42 — Waiting for location schema decision (ADR 002 needed).

[REVIEW]
PR #51 — Needs backend review (@backend-person).
```

---

## 3. Communication Guidelines

* **GitHub**: Source of truth for Requirements, Code, Issues, Pull Requests, Architecture Decisions (ADRs), and Release Status.
* **Team Chat**: Coordination, quick questions, blocker alerts, progress updates, and meeting announcements.
* **Rule**: If an architectural or technical decision is made in chat, record it immediately in a GitHub Issue or ADR.
