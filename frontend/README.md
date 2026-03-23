# 🖥️ Frontend – React + Vite

This folder contains the **frontend** of the application, built with **React** and **Vite**.  
It is a Single Page Application (SPA) that communicates with the backend microservices:

- `tasks-service`
- `expenses-service`

The frontend is optimized for:

- **fast development** (hot reload via Vite)
- **production builds** (served through Nginx)
- **containerization** (`Dockerfile.prod`)
- **integration with Docker Compose**

---

## 🚀 Development (Hot Reload)

In development mode, Vite provides:

- instant hot module replacement (HMR)
- extremely fast compilation
- a local dev server on `http://localhost:5173`

### Run the frontend locally

```bash
npm install
npm run dev
```

The frontend communicates with the backend through the following routes:

```
/api/tasks
/api/expenses
```

These routes are proxied by the reverse proxy (Nginx or Traefik depending on your setup).

---

## 🏗️ Production Build

The production build uses:

- `frontend/Dockerfile.prod`
- a multi‑stage Node → Nginx build
- the `nginxinc/nginx-unprivileged` image (non-root)

To build the production image:

```bash
docker build -f Dockerfile.prod -t frontend-prod .
```

The build generates an optimized `dist/` folder with:

- minification
- tree-shaking
- asset fingerprinting
- compression handled by Nginx

---

## 🐳 Docker (Production)

The production Dockerfile is located at:

```
frontend/Dockerfile.prod
```

It:

- compiles the React application using Node
- copies the optimized build into Nginx
- exposes port `8080`
- includes a `HEALTHCHECK`
- runs as a **non-root** user

The image is automatically pushed via CI/CD to:

```
<dockerhub-username>/team01-frontend:latest
<dockerhub-username>/team01-frontend:<sha>
```

---

## 🔧 Configuration

Environment variables are injected through:

- `.env` (local development)
- `.env.production` (optional)
- Docker Compose environment variables

Example:

```
VITE_API_TASKS_URL=/api/tasks
VITE_API_EXPENSES_URL=/api/expenses
```

---

## 📁 Folder Structure

```
frontend/
│
├── src/               # React source code
├── public/            # Static assets
├── Dockerfile.prod    # Production build
├── vite.config.js     # Vite configuration
└── package.json
```

---

## 🧪 ESLint & Code Quality

The project uses:

- ESLint
- recommended React rules
- optional Prettier formatting

Run linting with:

```bash
npm run lint
```

---

## 📦 Technologies Used

- **React 18**
- **Vite**
- **Nginx (unprivileged)**
- **Docker / Docker Compose**
- **Gitea Actions CI/CD**