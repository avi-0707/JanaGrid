# Changelog

All meaningful project changes to **JanaGrid** are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Initial Phase 0 Foundation establishing project repository, GitHub workflows, documentation, and baseline services.
- Monorepo directory structure (`apps/api`, `apps/web`, `packages/types`, `docs/`, `data/`).
- Python FastAPI backend shell (`apps/api`) with `/health` endpoint returning `{"status": "ok"}` and pytest smoke test.
- React + Vite + TypeScript web application shell (`apps/web`) with live system health check UI.
- Usable TypeScript shared types package (`packages/types`) consumed by frontend.
- Automated GitHub Actions CI workflow (`ci.yml`) enforcing Python 3.12 pytest and Node `npm ci` frontend build verification.
- Documentation suite including system architecture specification (`docs/architecture/README.md`) and initial ADR (`docs/decisions/001-project-architecture.md`).
- Developer governance directives (`CONTRIBUTING.md`, `CODEOWNERS`, `docs/TEAM_WORKFLOW.md`, Issue & PR templates).
