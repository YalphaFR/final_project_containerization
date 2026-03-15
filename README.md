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

L’application suit l’architecture imposée :

- **Frontend** (React/Vue/Svelte) avec hot reload  
- **Expenses Service**  
- **Tasks Service**  
- **expenses-db** (base de données du service Expenses)  
- **tasks-db** (base de données du service Tasks)  
- **Network isolation stricte**  
- **Reverse proxy (optionnel)**

---

## 🗺️ Diagramme d’architecture

### ASCII

                         ┌──────────────────────┐
                         │      Frontend        │
                         │  (Hot Reload + UI)   │
                         └───────────┬──────────┘
                                     │
                                     ▼
                    ┌──────────────────────────────────┐
                    │            Backend APIs           │
                    ├──────────────────┬────────────────┤
                    │                  │                │
                    ▼                  ▼                │
        ┌──────────────────────┐   ┌──────────────────────┐
        │  Expenses Service    │   │    Tasks Service      │
        └──────────┬───────────┘   └──────────┬───────────┘
                   │                           │
                   ▼                           ▼
      ┌──────────────────────┐     ┌──────────────────────┐
      │     expenses-db      │     │       tasks-db        │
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
| Frontend | React / Vue / Svelte |
| Expenses Service | Node.js / Python / Go |
| Tasks Service | Node.js / Python / Go |
| Databases | PostgreSQL / MariaDB |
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

Le projet inclut des scripts dans le dossier `scripts/` :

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
| EXPENSES_DB_USER / EXPENSES_DB_PASS | Credentials expenses-db |
| TASKS_DB_USER / TASKS_DB_PASS | Credentials tasks-db |
| GITEA_TOKEN | Token pour CI/CD |
| DOCKERHUB_USERNAME | Push images |
| DOCKERHUB_TOKEN | Push images |

Un exemple complet est fourni dans `.env.example`.

---

## 🐳 Docker & Microservices

### Structure du repo

```
.
├── .gitea/
│   └── workflows/
│       └── ci.yaml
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

## 🖥️ Démo (Screenshots)

*(À ajouter après développement)*

- Dashboard général  
- Ajout d’une dépense  
- Liste des tâches  
- Résultat du pipeline CI/CD  
- Isolation réseau démontrée  

---

## 📚 Documentation API

### Expenses Service

- POST `/expenses`
- GET `/expenses`
- GET `/balance`

### Tasks Service

- POST `/tasks`
- GET `/tasks`
- PATCH `/tasks/:id/complete`

---

## 🧪 CI/CD Pipeline

Le pipeline Gitea Actions exécute :

1. **Scan Trivy** (fail si MEDIUM/HIGH/CRITICAL)
2. **Build images Docker**
3. **Push Docker Hub**
4. **Tests (optionnel)**
```