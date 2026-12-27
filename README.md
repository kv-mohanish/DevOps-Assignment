# DevOps Assignment

FastAPI + Next.js integration demo, originally submitted as an assignment. The follow-up quality branch improves configuration, connection states, error recovery and endpoint tests; it does not alter the original submission history.

## Local development

Requirements: Python 3.11/3.12 and Node.js 20+.

Backend (Terminal 1):

```sh
cd backend
python -m venv .venv
# Linux/macOS: source .venv/bin/activate
# Windows PowerShell: .venv\Scripts\Activate.ps1
pip install -r requirements.txt -r requirements-dev.txt
python -m uvicorn app.main:app --port 8000
```

Frontend (Terminal 2):

```sh
cd frontend
npm ci
npm run dev
```

Open http://localhost:3000. Backend defaults to http://localhost:8000. Set NEXT_PUBLIC_API_URL in frontend/.env.local (see .env.example) if different; restart/rebuild the frontend. For non-local deployments set the backend's CORS_ORIGINS environment variable to the exact approved frontend origins, comma-separated.

## Verify

```sh
cd backend
python -m unittest discover -s tests
# In a separate terminal:
cd frontend
npm run lint
npm run build
```

The UI checks health, retrieves the integration message, shows connection failures with a retry button, and cancels in-flight requests when unmounted. API docs: http://localhost:8000/docs.

No credentials or paid services are required. The original remote frontend URL was removed from tracked configuration; local defaults are sufficient.
