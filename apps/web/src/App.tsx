import { useState, useEffect } from 'react';
import type { SystemStatusResponse } from '@janagrid/types';

export default function App() {
  const [health, setHealth] = useState<SystemStatusResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('http://localhost:8000/health')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((data: SystemStatusResponse) => {
        setHealth(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="container">
      <header className="header">
        <div>
          <h1 className="title">JanaGrid Platform</h1>
          <p className="tagline">AI Infrastructure Intelligence Network — Digital Public Good</p>
        </div>
        <span className="badge">BRICS Track 1</span>
      </header>

      <section className="status-card">
        <div className="status-header">
          <span
            className={`status-dot ${
              loading ? 'connecting' : health?.status === 'ok' ? 'ok' : 'error'
            }`}
          ></span>
          <span>
            API Connection Status:{' '}
            {loading ? 'Connecting...' : health?.status === 'ok' ? 'Healthy (200 OK)' : `Offline (${error})`}
          </span>
        </div>
        <p style={{ margin: '0.5rem 0 0 0', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          Backend Target: <code>http://localhost:8000/health</code>
        </p>
      </section>

      <section>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>System Module Baseline (Phase 0)</h2>
        <div className="grid">
          <div className="card">
            <h3 className="card-title">1. Citizen Ingestion Service</h3>
            <p className="card-desc">Multilingual voice, text & WhatsApp feedback channel ingestion.</p>
            <span className="phase-pill">Deferred to Phase 1</span>
          </div>

          <div className="card">
            <h3 className="card-title">2. AI Classification & Clustering</h3>
            <p className="card-desc">Language detection, translation, semantic vector embeddings.</p>
            <span className="phase-pill">Deferred to Phase 2</span>
          </div>

          <div className="card">
            <h3 className="card-title">3. Geospatial Infrastructure Map</h3>
            <p className="card-desc">Demand hotspots and regional infrastructure gap analysis.</p>
            <span className="phase-pill">Deferred to Phase 3</span>
          </div>

          <div className="card">
            <h3 className="card-title">4. Priority & Recommendation Engine</h3>
            <p className="card-desc">Evidence-backed scoring & transparent project ranking for policymakers.</p>
            <span className="phase-pill">Deferred to Phase 4</span>
          </div>
        </div>
      </section>
    </div>
  );
}
