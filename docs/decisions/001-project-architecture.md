# ADR 001: Project Technology Baseline & Architecture Selection

* **Status**: Approved
* **Date**: 2026-08-27
* **Deciders**: Lead Software Architect, JanaGrid Engineering Team

---

## 1. Context and Problem Statement

JanaGrid requires a scalable, maintainable, and traceable software foundation capable of serving as a Digital Public Good across BRICS nations. The system must ingest multi-modal citizen input, process AI classification and geospatial clustering pipelines, and present high-density decision metrics to government policymakers.

---

## 2. Decision Drivers

* **Rapid Hackathon Iteration**: Need fast development loops for both API and UI.
* **AI & Data Science Ecosystem**: Python dominance in NLP, spatial analysis, and LLM orchestration.
* **Type Safety & Modularity**: TypeScript for reliable shared domain types between backend contracts and web UI.
* **Digital Public Good Standards**: Open-source, modular, un-opinionated deployment stack avoiding cloud vendor lock-in.

---

## 3. Considered Options

* **Option A**: Monolithic Node.js/TypeScript application.
* **Option B**: Microservices with Kubernetes and gRPC.
* **Option C (Selected)**: Monorepo with Python (FastAPI) API service, React + Vite + TypeScript web application, and shared TypeScript type packages.

---

## 4. Decision Outcome

Selected **Option C**.

### Architectural Baseline
1. **Backend**: Python 3.12 + FastAPI.
   * *Rationale*: Asynchronous performance, native OpenAPI documentation generation, and seamless integration with Python ML/geospatial libraries.
2. **Frontend**: React 18 + Vite + TypeScript.
   * *Rationale*: Fast HMR build times, type safety, modular component architecture suited for dashboard command centers.
3. **Database Architecture**: PostgreSQL + PostGIS (Intended for Phase 1+).
   * *Rationale*: Industry standard for geospatial indexing, spatial joins, and relational integrity.
4. **Shared Types**: `@janagrid/types` package.
   * *Rationale*: Enforces API contracts and shared entity definitions across web frontend and documentation.
5. **Phase 0 Scope Restriction**: Strictly zero product feature implementations until foundation is verified.

---

## 5. Consequences

* **Positive**:
  * Clean separation of concerns between web presentation and Python data/AI logic.
  * Deterministic builds enabled by `package-lock.json` (`npm ci`) and Python 3.12 pinning.
  * Immediate end-to-end traceability via Git, GitHub Actions CI, and ADR documentation.
* **Negative / Risks**:
  * Managing a monorepo requires disciplined branch management and clear CI workflows.
