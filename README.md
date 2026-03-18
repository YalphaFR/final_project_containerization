# 🧩 Roommate Management App  
Final Project – Containerization (2025–2026)

A microservices‑based web application that helps roommates manage **shared expenses** and **household tasks**.  
The project meets all module requirements: Docker, microservices, CI/CD, security, network isolation, and professional documentation.

---

## 🎯 Project Goal

Roommates often face two recurring issues:

1. **Who owes what to whom?**  
2. **Who was supposed to do which task?**

Our application solves both problems through:

- an **Expenses Service** (expense tracking)
- a **Tasks Service** (household task management)
- a clean and simple **frontend**
- two **isolated databases**: `expenses-db` and `tasks-db`
- **Docker Compose orchestration**
- a **CI/CD pipeline** with Trivy + Docker build + Docker Hub push

---

## 🧱 Overall Architecture

The application follows a microservices architecture:

- **Frontend** (Vite + React)
- **Expenses Service** (Node.js + PostgreSQL)
- **Tasks Service** (Node.js + PostgreSQL)
- **Two isolated databases**
- **A dedicated Docker network**
- **Management scripts (start/stop)**
- **Gitea Actions CI/CD**

---

## 🗺️ Architecture Diagram

### ASCII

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

### Mermaid

```mermaid
flowchart TD
    FE[Frontend] --> EXP[Expenses Service]
    FE --> TASK[Tasks Service]

    EXP --> DB1[(expenses-db)]
    TASK --> DB2[(tasks-db)]
```

---

## 🧪 Technologies Used

| Component | Technology |
|----------|-------------|
| Frontend | React + Vite |
| Expenses Service | Node.js + Express |
| Tasks Service | Node.js + Express |
| Databases | PostgreSQL |
| Orchestration | Docker Compose |
| CI/CD | Gitea Actions |
| Security | Trivy |
| Registry | Docker Hub |

---

## 📦 Installation & Startup

### 1. Clone the project

```bash
git clone https://git.zohrabi.cloud/cdof4-final-project/team-01
cd team-01
```

### 2. Create the `.env` file

```bash
cp .env.example .env
```

### 3. Start the application using the scripts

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

## 🔧 Environment Variables

| Variable | Description |
|---------|-------------|
| FRONTEND_PORT | Frontend port |
| EXPENSES_API_PORT | Expenses Service port |
| TASKS_API_PORT | Tasks Service port |
| EXPENSES_DB_USER / EXPENSES_DB_PASSWORD | expenses-db credentials |
| TASKS_DB_USER / TASKS_DB_PASSWORD | tasks-db credentials |
| DOCKERHUB_USERNAME | Docker Hub username |
| DOCKERHUB_TOKEN | Docker Hub token |
| GITEA_TOKEN | CI/CD token |

A full example is provided in `.env.example`.

---

## 🐳 Docker & Microservices

### Repository Structure

```
.
├── .gitea/
│   └── workflows/
│       ├── build.yml
│       ├── issue-lifecycle.yml
│       ├── push.yml
│       └── security.yml
├── scripts/
│   ├── start.sh
│   └── stop.sh
├── frontend/
│   ├── Dockerfile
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

## 📚 API Documentation

### Expenses Service

- **POST** `/expenses`
- **GET** `/expenses`
- **GET** `/balance`

### Tasks Service

- **POST** `/tasks`
- **GET** `/tasks`
- **PATCH** `/tasks/:id/complete`

---

## 🧪 CI/CD Pipeline

The Gitea Actions pipeline performs:

1. **Trivy security scan** (fails on MEDIUM/HIGH/CRITICAL)
2. **Docker image build**
3. **Push to Docker Hub**
4. **Tests (optional)**

---

Bien sûr Clément — voici **la même table**, mais cette fois en **anglais**, propre et prête à être intégrée dans ta doc ou ta soutenance.

---

# 🌐 **Routing Table (English Version)**

| Service | Internal Port | Exposed Port | Accessible From |
|--------|----------------|--------------|------------------|
| **Frontend** | 5173 | 8080 | Web browser (host machine) |
| **Tasks API** | 8002 | ❌ | Frontend + `tasks_net` |
| **Expenses API** | 8001 | ❌ | Frontend + `expenses_net` |
| **Tasks Database (PostgreSQL)** | 5432 | ❌ | Tasks API only |
| **Expenses Database (PostgreSQL)** | 5432 | ❌ | Expenses API only |