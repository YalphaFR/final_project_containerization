# 🧩 Tasks Service – Backend (Node.js)

This folder contains the **Tasks microservice**, responsible for managing task-related operations within the application.  
It exposes a REST API consumed by the frontend and operates as an isolated microservice within the overall architecture.

This service is designed for:

- **full database isolation** (one DB per service)
- **containerized deployment** (Docker)
- **automatic CI/CD builds** (Gitea Actions)
- **secure production images** (non-root user, HEALTHCHECK, pinned versions)

---

## 📌 Main Features

The service provides CRUD operations for tasks:

```
GET    /tasks
POST   /tasks
PUT    /tasks/:id
DELETE /tasks/:id
```

It is fully independent from the other microservices and communicates only through HTTP.

---

## 🚀 Local Development

To run the service locally:

```bash
npm install
npm run dev
```

The service starts on:

```
http://localhost:8001
```

---

## 🗄️ Database

The Tasks service uses **its own dedicated database**, following the project’s network isolation rules.

In `docker-compose.yaml`, the database is defined as:

- a dedicated container  
- a named volume (e.g., `tasks-db-data`)  
- an isolated internal network  

Example connection string:

```
postgres://user:password@tasks-db:5432/tasks
```

---

## 🐳 Docker (Production)

The production Dockerfile is located at:

```
tasks-service/Dockerfile
```

It includes:

- a pinned Node.js Alpine base image  
- a **non-root** user (`USER node`)  
- a `HEALTHCHECK` instruction  
- a lightweight production build  

### Build the image locally

```bash
docker build -t tasks-service .
```

### Run the container

```bash
docker run -p 8001:8001 tasks-service
```

---

## 🔧 Environment Variables

Environment variables are loaded from:

- `.env` (local development)
- Docker Compose (production)

Typical variables:

```
PORT=8001
DATABASE_URL=postgres://user:password@tasks-db:5432/tasks
```

---

## 📁 Folder Structure

```
tasks-service/
│
├── src/                 # Service source code
│   ├── routes/          # Express routes
│   ├── controllers/     # Business logic
│   ├── models/          # Database access
│   └── server.js        # Entry point
│
├── Dockerfile           # Production build
├── package.json
└── README-en.md         # Documentation
```

---

## 🧪 Testing & Code Quality

Run tests (if configured):

```bash
npm test
```

Lint the code:

```bash
npm run lint
```

---

## 📦 Technologies Used

- **Node.js**
- **Express**
- **PostgreSQL**
- **Docker / Docker Compose**
- **Gitea Actions (CI/CD)**