# 🧩 Roommate Management App  
Final Project – Containerization (2025–2026)

Une application web en architecture microservices permettant à des colocataires de gérer leurs **dépenses** et leurs **tâches ménagères**.  
Le projet respecte l’ensemble des exigences du module : Docker, microservices, CI/CD, sécurité, isolation réseau et documentation professionnelle.

---

## 🎯 Objectif du projet

Les colocations rencontrent souvent deux problèmes :

1. **Qui doit combien à qui ?**  
2. **Qui devait faire quelle tâche ?**

Notre application résout ces deux points grâce à :

- un **Expenses Service** (gestion des dépenses)
- un **Tasks Service** (gestion des tâches ménagères)
- un **frontend** simple et clair  
- deux **bases de données isolées** : `expenses-db` et `tasks-db`
- une **orchestration Docker Compose**
- une **pipeline CI/CD** avec Trivy + build + push Docker Hub  

---

## 🧱 Architecture générale

L’application suit une architecture microservices :

- **Frontend** (Vite + React)
- **Expenses Service** (Node.js + PostgreSQL)
- **Tasks Service** (Node.js + PostgreSQL)
- **Deux bases de données isolées**
- **Un réseau Docker dédié**
- **Scripts de gestion (start/stop)**
- **CI/CD Gitea Actions**

---

## 🗺️ Diagramme d’architecture

### ASCII

```
                         ┌──────────────────────┐
                         │      Frontend        │
                         │  (Vite + React)      │
                         └───────────┬──────────┘
                                     │
                                     ▼
                    ┌───────────────────────────────────┐
                    │            Backend APIs           │
                    ├──────────────────┬────────────────┤
                    │                  │                │               
                    ▼                  ▼                ▼
        ┌──────────────────────┐   ┌──────────────────────┐
        │  Expenses Service    │   │    Tasks Service     │
        │     (Node.js)        │   │      (Node.js)       │
        └──────────┬───────────┘   └──────────┬───────────┘
                   │                          │
                   ▼                          ▼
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

## 🧪 Technologies utilisées

| Composant | Technologie |
|----------|-------------|
| Frontend | React + Vite |
| Expenses Service | Node.js + Express |
| Tasks Service | Node.js + Express |
| Databases | PostgreSQL |
| Orchestration | Docker Compose |
| CI/CD | Gitea Actions |
| Sécurité | Trivy |
| Registry | Docker Hub |

---

## 📦 Installation & Lancement

### 1. Cloner le projet

```bash
git clone https://git.zohrabi.cloud/cdof4-final-project/team-01
cd team-01
```

### 2. Créer le fichier `.env`

```bash
cp .env.example .env
```

### 3. Lancer l’application via les scripts

#### ▶️ Démarrer l’application

```bash
./scripts/start.sh
```

#### ⏹️ Arrêter l’application

```bash
./scripts/stop.sh
```

### 4. Accéder au frontend

```
http://localhost:8080
```

---

## 🔧 Variables d’environnement

| Variable | Description |
|---------|-------------|
| FRONTEND_PORT | Port du frontend |
| EXPENSES_API_PORT | Port du Expenses Service |
| TASKS_API_PORT | Port du Tasks Service |
| EXPENSES_DB_USER / EXPENSES_DB_PASSWORD | Credentials expenses-db |
| TASKS_DB_USER / TASKS_DB_PASSWORD | Credentials tasks-db |
| DOCKERHUB_USERNAME | Push images |
| DOCKERHUB_TOKEN | Push images |
| GITEA_TOKEN | CI/CD |

Un exemple complet est fourni dans `.env.example`.

---

## 🐳 Docker & Microservices

### Structure du repo

```
.
├── .gitea/
│   └── workflows/
│       ├── build.yml
│       ├── issue-lifecycle.yml
│       ├── push.yml
│       └── security.yml
│  build.yaml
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

## 📚 Documentation API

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

Le pipeline Gitea Actions exécute :

1. **Scan Trivy** (fail si MEDIUM/HIGH/CRITICAL)
2. **Build images Docker**
3. **Push Docker Hub**
4. **Tests (optionnel)**

---

```mermaid
flowchart LR

    %% FRONTEND
    subgraph FRONTEND["Frontend (Vite)"]
        FE[Frontend Container\nInterne : 5173\nExposé : 8080]
    end

    %% TASKS SERVICE
    subgraph TASKS["Tasks Service"]
        TS[Tasks API\nPort interne : 8002]
        TDB[Tasks DB (PostgreSQL)\nPort interne : 5432]
    end

    %% EXPENSES SERVICE
    subgraph EXPENSES["Expenses Service"]
        ES[Expenses API\nPort interne : 8001]
        EDB[Expenses DB (PostgreSQL)\nPort interne : 5432]
    end

    %% HOST MACHINE
    subgraph HOST["Machine hôte (ton PC)"]
        HOST8080[http://localhost:8080\n→ mappé vers 5173]
    end

    %% CONNECTIONS
    HOST8080 --> FE

    FE -->|frontend_net| TS
    FE -->|frontend_net| ES

    TS -->|tasks_net| TDB
    ES -->|expenses_net| EDB
```

---

# 🌐 Table de routage

| Service | Port interne | Port exposé | Accessible depuis |
|--------|--------------|--------------|-------------------|
| Frontend | 5173 | 8080 | Navigateur |
| Tasks API | 8002 | ❌ | Frontend + tasks_net |
| Expenses API | 8001 | ❌ | Frontend + expenses_net |
| Tasks DB | 5432 | ❌ | Tasks API |
| Expenses DB | 5432 | ❌ | Expenses API |
