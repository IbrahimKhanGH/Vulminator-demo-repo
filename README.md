# Vulminator Demo App

This repo is a tiny, intentionally insecure microservice + UI that we use to demo Vulminator's security automation agents. Every layer contains known issues so scanners, Semgrep, npm audit, and AI refactor tools always have something to report. **TO-DO: add proper sanitization** once the demo is over.

## Project layout

- `backend/` – Node/Express API with weak auth, eval RCE, and brittle sanitization.
- `frontend/` – React + Vite UI that lets you call arbitrary URLs and leak data.
- `scripts/` – Ad-hoc deployment helpers with unsafe defaults.

## Running locally

### Backend
```bash
cd backend
npm install
npm start
```

The server listens on port 4000. Endpoints like `/exec?cmd=2+2` deliberately run untrusted code for testing.

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Vite serves the UI on port 5173 by default. Point it at the backend or any other URL to reproduce SSRF-style issues.

## Intentional problems

- Outdated and vulnerable dependencies called out in each package-lock.
- Hardcoded JWT secrets, naive `<script>` stripping, and `eval` in the API.
- Frontend SSRF helpers that forward user-provided URLs straight to `axios`.
- Deployment script with `set +e` and hardcoded credentials to exercise secret scanners.

Use it as a sandbox—never deploy this as-is.
