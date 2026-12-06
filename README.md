# JanaGrid — AI Infrastructure Intelligence Network

<p>
  <img src="https://img.shields.io/badge/OBSIDIAN_SIGNAL-111315?style=for-the-badge&labelColor=111315" alt="Obsidian Signal"/>
  <img src="https://img.shields.io/badge/ACCENT-D7FF64?style=for-the-badge&labelColor=111315" alt="Accent"/>
</p>

> **Turn millions of fragmented citizen requests into evidence-backed infrastructure priorities.**

[![Phase 0 — Foundation](https://img.shields.io/badge/Status-Phase%200%20Foundation-blue.svg)](#current-status)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Python 3.12](https://img.shields.io/badge/Python-3.12-blue.svg)](.python-version)

**Track 1 — AI for Digital Public Infrastructure & Governance (BRICS Innovation Theme)**

---

## 1. Problem & Vision

Governments frequently struggle to consolidate citizen feedback and align it with national infrastructure investment priorities. Requests live in fragmented systems across multiple languages, voice recordings, messaging apps, and geographic regions.

**JanaGrid** is a multilingual AI decision-intelligence platform designed as a **Digital Public Good**. It ingests citizen requests, normalizes and clusters feedback geographically, enriches requests with demographic and infrastructure indicators, and provides transparent, explainable project recommendations to national policymakers across BRICS nations.

---

## 2. High-Level Architecture

```text
Citizen Voice / Text / Messaging
              ↓
      Ingestion Layer
              ↓
  Language Detect & Translate
              ↓
    Feedback Normalization
              ↓
       AI Classification
              ↓
  Duplicate Detect & Cluster
              ↓
     Geographic Mapping
              ↓
Demographic & Infra Indicators
              ↓
    Priority Scoring Engine
              ↓
    Project Recommendation
              ↓
      Policymaker Dashboard
```

---

## 3. Current Status

```text
Phase 0 — Foundation
```

This repository is currently in **Phase 0 (Foundation Baseline)**. Product functionality (AI pipelines, database setups, chatbots, WhatsApp integrations) is explicitly deferred to later phases.

---

## 4. Tech Stack Baseline

* **Backend**: Python 3.12, FastAPI, Uvicorn, Pytest
* **Frontend**: React 18, Vite, TypeScript, Plain CSS
* **Shared Packages**: Usable TypeScript types package (`@janagrid/types`)
* **CI/CD**: GitHub Actions (`npm ci`, `pytest`, `npm run build`)
* **Target Database (Future)**: PostgreSQL + PostGIS

---

## 5. Development Setup

### Prerequisites
* Python 3.12+
* Node.js v20+ / npm v10+
* Git

### Step-by-Step Setup

#### 1. Clone the repository
```bash
git clone <repo-url>
cd JanaGrid
```

#### 2. Environment Configuration
```bash
cp .env.example .env
```

#### 3. Backend Setup
```bash
cd apps/api
python -m venv .venv
# On Windows:
.venv\Scripts\activate
# On macOS/Linux:
source .venv/bin/activate

pip install -r requirements.txt
pytest
python -m app.main
```
Backend server will run at: `http://localhost:8000` (Healthcheck endpoint: `http://localhost:8000/health`)

#### 4. Shared Types & Frontend Setup
```bash
# Install & build shared types
cd ../../packages/types
npm install

# Install & run web frontend
cd ../../apps/web
npm install
npm run dev
```
Frontend development server will run at: `http://localhost:3000`

---

## 6. Git & Team Workflow

All technical work follows the **GitHub Single Source of Truth** model:
- `main`: Production baseline.
- `develop`: Integration branch.
- Feature branches: `feature/<issue-id>-<description>`

For detailed rules on pull requests, conventional commits, and ADR procedures, see [CONTRIBUTING.md](CONTRIBUTING.md).
