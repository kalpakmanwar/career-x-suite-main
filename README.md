# CareerX Suite

> Modern career assistant: resume analysis, skill gap insights, mock interviews, and a clean dashboard.

<p align="left">
  <a href="https://nodejs.org/"><img alt="Node" src="https://img.shields.io/badge/Node-18+-339933?logo=node.js&logoColor=white"></a>
  <a href="https://react.dev/"><img alt="React" src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=000"></a>
  <a href="https://vitejs.dev/"><img alt="Vite" src="https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white"></a>
  <a href="https://www.typescriptlang.org/"><img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white"></a>
  <a href="https://tailwindcss.com/"><img alt="Tailwind" src="https://img.shields.io/badge/Tailwind-3-06B6D4?logo=tailwindcss&logoColor=white"></a>
</p>

---

## Table of Contents

- Overview
- Features
- Tech Stack
- Quick Start
- Environments & Config
- Scripts
- API (Backend)
- Project Structure
- Troubleshooting
- Contributing
- License

## Overview

CareerX Suite provides a simple end‑to‑end workflow to upload resumes (mock analysis), explore skill/insight pages, and test authentication. It uses a Vite React front end with a proxied Express API.

## Features

- Resume upload with mock feedback
- Skill gap, company insights, and mock interviews pages
- Auth (register/login) with JWT
- Dashboard and profile pages
- Shadcn UI + Tailwind styling

## Tech Stack

- Frontend: Vite, React 18, TypeScript, Tailwind, shadcn‑ui, Radix UI
- Backend: Node.js, Express, MongoDB (Mongoose)
- Tooling: ESLint, SWC, Vite dev proxy

## Quick Start

### Prerequisites
- Node.js 18+ and npm
- MongoDB running locally (defaults to `mongodb://localhost:27017/careerx`)

### Install
```bash
# From project root
npm install
cd backend && npm install
```

### Run (two terminals)
```bash
# Terminal 1 – backend
cd backend
npm run start
# http://localhost:3001

# Terminal 2 – frontend (project root)
cd ..
npm run dev
# Open the printed URL (commonly http://localhost:8083)
```

### One‑click on Windows
- Double‑click `start-app.bat` to launch both servers
- Frontend: `http://localhost:8083` (or next available port)
- Backend: `http://localhost:3001`

## Environments & Config

Backend MongoDB connection (default):
```js
// backend/server.js
const mongoURI = 'mongodb://localhost:27017/careerx'
```
- No `.env` is required for development.
- You may add env vars later for JWT secrets, external APIs, etc.

## Scripts

Frontend (root `package.json`):
- `npm run dev` – start Vite dev server
- `npm run build` – production build
- `npm run preview` – preview production build
- `npm run lint` – run ESLint

Backend (`backend/package.json`):
- `npm run start` – start Express server
- `npm run dev` – start with nodemon (hot reload)

## API (Backend)

Base URL: `http://localhost:3001`

- `GET /` – health check
- `GET /api/test` – quick connectivity test
- `POST /api/auth/register` – `{ name, email, password }`
- `POST /api/auth/login` – `{ email, password }`
- `GET /api/user` – returns a mock user
- `POST /api/resume/upload` – accepts a file (mock response)

## Project Structure

```text
career-x-suite-main/
├─ backend/
│  ├─ server.js             # Main Express server
│  ├─ routes/               # auth, user, resume routes
│  ├─ models/               # Mongoose models
│  └─ start-server.js       # simple demo server (not used by npm scripts)
├─ src/
│  ├─ pages/                # React pages
│  ├─ components/           # UI components (shadcn-ui)
│  ├─ contexts/             # React contexts (e.g., Auth)
│  └─ services/             # API client, etc.
├─ public/                  # Static assets
├─ start-app.bat            # One-click starter (Windows)
├─ vite.config.ts           # Dev proxy /api → http://127.0.0.1:3001
└─ README.md
```

## Troubleshooting

- Port 3001 already in use (backend):
  - Find PID: `netstat -ano | findstr :3001`
  - Kill: `taskkill /PID <pid> /F`
- Vite EPERM on Windows:
  - Stop dev server, delete `node_modules/.vite`, then `npm run dev`
- Proxy issues:
  - Ensure backend is running on `http://localhost:3001`
- ESLint:
  - `npm run lint` at project root

## Contributing

- Fork the repo, create a feature branch, open a PR.
- Use clear commit messages. Keep code readable and lint‑clean.

## License

MIT (or add your preferred license).
