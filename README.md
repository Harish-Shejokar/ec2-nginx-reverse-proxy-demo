# EC2 + nginx Reverse Proxy Setup

A minimal Express API + React (Vite) frontend, used as a testbed for a
single-box deployment pattern: nginx on port 80 serving the built static
frontend directly and reverse-proxying `/api` to a Node process managed by
pm2. No TypeScript, no database — kept intentionally small so the deployment
mechanics (process management, reverse proxy config, security groups) stay
the focus rather than app complexity.

## Local setup

**Backend:**
```bash
cd backend
npm install
cp .env.example .env
npm start
```
Runs on http://localhost:5000

**Frontend (separate terminal):**
```bash
cd frontend
npm install
npm run dev
```
Runs on http://localhost:3000 — Vite's dev proxy forwards `/api/*` to the
backend (see `vite.config.js`), so the client code never needs an
environment-specific API URL. Same `/api` paths are used in production
behind nginx — one code path for both environments.

## API

| Method | Route            | Description        |
|--------|-------------------|---------------------|
| GET    | /api/health       | Health check        |
| GET    | /api/todos        | List all todos      |
| POST   | /api/todos        | Add a todo `{text}` |
| PATCH  | /api/todos/:id    | Toggle done state   |
| DELETE | /api/todos/:id    | Delete a todo       |

## Deployment architecture