"""
Smoke Unit Tests for JanaGrid Healthcheck Endpoint
"""

from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_root_endpoint():
    response = client.get("/")
    assert response.status_code == 200
    data = response.json()
    assert data["name"] == "JanaGrid API"
    assert data["status"] == "Phase 0 Foundation Baseline"


def test_health_endpoint():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}
