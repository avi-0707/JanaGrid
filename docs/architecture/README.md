# JanaGrid System Architecture

## 1. Executive Summary

**JanaGrid** is an AI-powered decision-intelligence platform built as a **Digital Public Good** (BRICS Track 1 — AI for Digital Public Infrastructure & Governance). Its core mandate is to ingest multi-channel, multilingual citizen feedback (voice, text, WhatsApp), extract structured civic infrastructure needs, cluster demand geographically, correlate demand with demographic indicators and investment plans, and present policymakers with transparent, evidence-backed priority recommendations.

---

## 2. Layered Architecture Overview

```text
+-----------------------------------------------------------------------+
|                         Policymaker Dashboard                         |
|  (React 18 + Vite + TypeScript + Command Center UI + Geo Visualization)|
+-----------------------------------------------------------------------+
                                   ▲
                                   │ HTTPS / REST API
+-----------------------------------------------------------------------+
|                    FastAPI Decision Engine & API                      |
|       (Priority Scoring, Recommendation Ranking, Explanation API)      |
+-----------------------------------------------------------------------+
                                   ▲
                                   │ Internal Pipeline Services
+-----------------------------------------------------------------------+
|                           AI Service Layer                            |
| (Whisper STT | NLLB Translation | Embeddings | Clustering Engine)      |
+-----------------------------------------------------------------------+
                                   ▲
                                   │ Normalized Records
+-----------------------------------------------------------------------+
|                        Data Ingestion Layer                           |
|       (Voice Audio, SMS, WhatsApp Webhooks, Synthetic Portal)         |
+-----------------------------------------------------------------------+
                                   ▲
                                   │ Raw Streams
+-----------------------------------------------------------------------+
|                   PostgreSQL + PostGIS Data Platform                  |
|   (Citizen Requests, Demographic Profiles, Infrastructure Indicators) |
+-----------------------------------------------------------------------+
```

---

## 3. Data Flow Pipeline Details

### Step 1: Multi-Channel Ingestion
Captures citizen feedback via voice notes, SMS, WhatsApp, and web forms across various native languages.

### Step 2: Language Processing & Translation
Speech-to-Text (STT) converts audio into text. Language detection identifies native dialects, translating content into a canonical language representation while preserving original regional metadata.

### Step 3: Classification & Deduplication
Machine learning classifiers categorize requests into infrastructure domains (Water, Roads, Electricity, Healthcare, Education, Sanitation, etc.). Semantic vector embeddings identify duplicate or highly similar complaints.

### Step 4: Spatial & Semantic Clustering
PostGIS geospatial indexing and density-based spatial clustering (DBSCAN/HDBSCAN) group complaints into geographic **Demand Hotspots**.

### Step 5: Demographic & Indicator Context
Clusters are joined with regional demographic data (population density, vulnerability index) and existing public investment plans to identify true **Infrastructure Gaps**.

### Step 6: Priority Scoring & Recommendation Engine
A multi-factor scoring algorithm evaluates:
$$\text{Priority Score} = f(\text{Affected Population}, \text{Urgency}, \text{Deficit}, \text{Demand}, \text{Impact})$$
Transparent, human-readable explanations are generated for policymakers.

---

## 4. BRICS Interoperability & Federated Learning Strategy

JanaGrid is designed for multi-country deployment:
- **Modular Data Schemas**: Standardized ISO geospatial and demographic metadata.
- **Privacy-Preserving Analytics**: Local deployment capabilities ensuring sensitive citizen data does not cross national borders.
- **Federated Model Fine-Tuning**: Cross-country sharing of model parameters for improved classification across diverse regional languages without centralized raw data aggregation.
