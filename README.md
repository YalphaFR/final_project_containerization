Bien sûr Clément — je te refais un **README complet, propre, professionnel et cohérent** avec l’ensemble de ton projet.  
Je l’ai restructuré pour qu’il soit clair, impactant, et parfaitement aligné avec les attentes de ton module *Final Project – Containerization*.

Voici la version **finale** du README du projet.

---

# 🧩 Roommate Management App  
**Final Project – Containerization (2025–2026)**

A microservices‑based web application that helps roommates manage **shared expenses** and **household tasks**.  
The project implements all required concepts: Docker, microservices, CI/CD, security scanning, network isolation, and professional documentation.

---

# 🎯 Project Goal

Roommates often struggle with two recurring questions:

1. **Who owes what?**  
2. **Who was supposed to do which task?**

Our application solves these problems through:

- an **Expenses Service** (expense tracking)
- a **Tasks Service** (task management)
- a lightweight **React + Vite frontend**
- two **fully isolated PostgreSQL databases**
- **Docker Compose orchestration**
- a **CI/CD pipeline** with Trivy, Docker build, and Docker Hub deployment

---

# 🧱 Architecture Overview

The system follows a clean microservices architecture:

- **Frontend** (React + Vite, served by Nginx in production)
- **Tasks Service** (Node.js + Express + PostgreSQL)
- **Expenses Service** (Node.js + Express + PostgreSQL)
- **Two isolated databases**
- **Dedicated Docker networks**
- **CI/CD with Gitea Actions**

Each backend service has:

- its own database  
- its own Dockerfile  
- its own network  
- no cross‑database communication (strict isolation)

---

# 🗺️ Architecture Diagram

### ASCII Diagram

```
                         ┌──────────────────────┐
                         │      Frontend        │
                         │    (Vite + React)    │
                         └───────────┬──────────┘
                                     │
                                     ▼
                    ┌───────────────────────────────────┐
                    │            Backend APIs           │
                    ├──────────────────┬────────────────┤
                    │                  │                │               
                    ▼                  ▼                ▼
        ┌──────────────────────┐   ┌──────────────────────┐
        │   Expenses Service   │   │     Tasks Service    │
        │       (Node.js)      │   │       (Node.js)      │
        └──────────┬───────────┘   └──────────┬───────────┘
                   │                           │
                   ▼                           ▼
      ┌──────────────────────┐     ┌──────────────────────┐
      │     expenses-db      │     │       tasks-db       │
      │     (PostgreSQL)     │     │      (PostgreSQL)    │
      └──────────────────────┘     └──────────────────────┘
```

### Mermaid Diagram

```mermaid
flowchart TD
    FE[Frontend] --> EXP[Expenses Service]
    FE --> TASK[Tasks Service]

    EXP --> DB1[(expenses-db)]
    TASK --> DB2[(tasks-db)]
```

---

# 🧪 Technologies Used

| Component | Technology |
|----------|-------------|
| Frontend | React + Vite + Nginx |
| Expenses Service | Node.js + Express |
| Tasks Service | Node.js + Express |
| Databases | PostgreSQL |
| Orchestration | Docker Compose |
| CI/CD | Gitea Actions |
| Security | Trivy |
| Registry | Docker Hub |

---

# 📦 Installation & Startup

### 1. Clone the project

```bash
git clone https://git.zohrabi.cloud/cdof4-final-project/team-01
cd team-01
```

### 2. Create your environment file

```bash
cp .env.example .env
```

### 3. Start the application

Using the provided scripts:

#### ▶️ Start

```bash
./scripts/start.sh
```

#### ⏹️ Stop

```bash
./scripts/stop.sh
```

### 4. Access the frontend

```
http://localhost:8080
```

---

# 🔧 Environment Variables

| Variable | Description |
|---------|-------------|
| FRONTEND_PORT | Frontend exposed port |
| EXPENSES_API_PORT | Expenses API port |
| TASKS_API_PORT | Tasks API port |
| EXPENSES_DB_USER / EXPENSES_DB_PASSWORD | Credentials for expenses-db |
| TASKS_DB_USER / TASKS_DB_PASSWORD | Credentials for tasks-db |
| DOCKERHUB_USERNAME | Docker Hub username |
| DOCKERHUB_TOKEN | Docker Hub access token |
| GITEA_TOKEN | CI/CD token |

A full example is available in `.env.example`.

---

# 🐳 Docker & Microservices

### Repository Structure

```
.
├── .gitea/
│   └── workflows/
│       ├── build.yml
│       ├── push.yml
│       ├── security.yml
│       └── issue-lifecycle.yml
├── scripts/
│   ├── network-test-dev.sh
│   ├── network-test-test.sh
│   └── start.sh
├── frontend/
│   ├── Dockerfile.prod
│   └── src/
├── expenses-service/
│   ├── Dockerfile
│   └── src/
├── tasks-service/
│   ├── Dockerfile
│   └── src/
├── docker-compose.yaml
├── .env.example
├── README.md
└── AUTHORS.md
```

---

# 📚 API Documentation

### Expenses Service

| Method | Route | Description |
|--------|--------|-------------|
| POST | `/expenses` | Create an expense |
| GET | `/expenses` | List all expenses |
| GET | `/balance` | Compute balance per roommate |

### Tasks Service

| Method | Route | Description |
|--------|--------|-------------|
| POST | `/tasks` | Create a task |
| GET | `/tasks` | List all tasks |
| PATCH | `/tasks/:id/complete` | Mark a task as completed |

---

# 🧪 CI/CD Pipeline (Gitea Actions)

Our CI/CD pipeline includes:

1. **Security Scan**  
   - Trivy config scan  
   - Trivy image scan  
   - Fails on MEDIUM/HIGH/CRITICAL vulnerabilities  

2. **Build Stage**  
   - Builds all Docker images on pull requests  

3. **Push Stage**  
   - Builds & pushes images to Docker Hub  
   - Triggered only when a PR is merged into `main`  

4. **Versioning**  
   - `latest`  
   - `<gitea.sha>`  

---

# 🌐 Routing Table

| Service | Internal Port | Exposed Port | Accessible From |
|--------|----------------|--------------|------------------|
| **Frontend** | 5173 | 8080 | Host machine |
| **Tasks API** | 8002 | ❌ | Frontend + `tasks_net` |
| **Expenses API** | 8001 | ❌ | Frontend + `expenses_net` |
| **Tasks Database** | 5432 | ❌ | Tasks API only |
| **Expenses Database** | 5432 | ❌ | Expenses API only |