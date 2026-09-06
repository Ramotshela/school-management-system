# School Management System

A fullstack school management system with a React client and an Express/Sequelize server, supporting real-time features via Socket.io.

## Structure
The app lives under `socket/`:
- **`socket/client/vite-project/`** — React + Vite frontend (React Router, Axios)
- **`socket/server/`** — Express API with:
  - JWT-based auth (`jsonwebtoken`, `bcrypt`)
  - Sequelize models for MySQL (`user`, `userprofile`, `attendance`, `classList`, `grades`, `subjects`, `variation`)
  - Real-time updates via `socket.io`
  - Routes currently wired up in `api/server.js`: `/register`, `/classes`, `/subjects`, `/variation`

## Running locally

**Server**
```
cd socket/server
npm install
node api/server.js
```
Requires a MySQL connection configured under `socket/server/config`. Runs on `http://localhost:5000`.

**Client**
```
cd socket/client/vite-project
npm install
npm run dev
```
