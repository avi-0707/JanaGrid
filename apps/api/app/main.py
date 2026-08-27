"""
JanaGrid Backend API - Phase 0 Baseline
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="JanaGrid Infrastructure Intelligence API",
    description="AI-Powered Decision-Intelligence Platform for Digital Public Infrastructure",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def read_root():
    return {
        "name": "JanaGrid API",
        "version": "0.1.0",
        "status": "Phase 0 Foundation Baseline",
    }


@app.get("/health")
def get_health():
    return {"status": "ok"}
