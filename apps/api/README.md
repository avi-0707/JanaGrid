# JanaGrid API Service

Python FastAPI backend for JanaGrid Infrastructure Intelligence Network.

## Setup & Running

```bash
python -m venv .venv
source .venv/bin/activate # On Windows: .venv\Scripts\activate
pip install -r requirements.txt

# Run server
uvicorn app.main:app --reload --port 8000

# Run tests
pytest
```
