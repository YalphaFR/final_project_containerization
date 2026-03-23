# 🧩 Roommate Management App  
**Projet Final – Containerisation (2025–2026)**

Application web basée sur une architecture **microservices**, permettant aux colocataires de gérer facilement leurs **dépenses partagées** et leurs **tâches ménagères**.  
Le projet respecte l’ensemble des exigences du module : Docker, microservices, CI/CD, sécurité, isolation réseau et documentation professionnelle.

---

# 🎯 Objectif du projet

La vie en colocation soulève souvent deux questions :

1. **Qui doit de l’argent à qui ?**  
2. **Qui devait faire quelle tâche ?**

Notre application répond à ces problématiques grâce à :

- un **Expenses Service** (gestion des dépenses)
- un **Tasks Service** (gestion des tâches)
- un **frontend léger et moderne**
- deux **bases de données isolées** : `expenses-db` et `tasks-db`
- une orchestration via **Docker Compose**
- un pipeline **CI/CD** incluant Trivy, build Docker et push Docker Hub

---

# 🧱 Architecture générale

L’application suit une architecture microservices claire :

- **Frontend** (React + Vite, servi par Nginx en production)
- **Expenses Service** (Node.js + Express + PostgreSQL)
- **Tasks Service** (Node.js + Express + PostgreSQL)
- **Deux bases de données isolées**
- **Réseaux Docker dédiés**
- **CI/CD via Gitea Actions**

Chaque service backend possède :

- sa propre base de données  
- son propre Dockerfile  
- son propre réseau  
- aucune communication directe entre bases (isolation stricte)

---

# 🗺️ Diagramme d’architecture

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

# 🧪 Technologies utilisées

| Composant | Technologie |
|----------|-------------|
| Frontend | React + Vite + Nginx |
| Expenses Service | Node.js + Express |
| Tasks Service | Node.js + Express |
| Bases de données | PostgreSQL |
| Orchestration | Docker Compose |
| CI/CD | Gitea Actions |
| Sécurité | Trivy |
| Registry | Docker Hub |

---

# 📦 Installation & Lancement

### 1. Cloner le projet

```bash
git clone https://git.zohrabi.cloud/cdof4-final-project/team-01
cd team-01
```

### 2. Créer le fichier `.env`

```bash
cp .env.example .env
```

### 3. Lancer l’application

Via les scripts fournis :

#### ▶️ Démarrer

```bash
./scripts/start.sh
```

#### ⏹️ Arrêter

```bash
./scripts/stop.sh
```

### 4. Accéder au frontend

```
http://localhost:8080
```

---

# 🔧 Variables d’environnement

| Variable | Description |
|---------|-------------|
| FRONTEND_PORT | Port du frontend |
| EXPENSES_API_PORT | Port du Expenses Service |
| TASKS_API_PORT | Port du Tasks Service |
| EXPENSES_DB_USER / EXPENSES_DB_PASSWORD | Identifiants de expenses-db |
| TASKS_DB_USER / TASKS_DB_PASSWORD | Identifiants de tasks-db |
| DOCKERHUB_USERNAME | Nom d’utilisateur Docker Hub |
| DOCKERHUB_TOKEN | Token Docker Hub |
| GITEA_TOKEN | Token CI/CD |

Un exemple complet est disponible dans `.env.example`.

---

# 🐳 Docker & Microservices

### Structure du dépôt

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

# 📚 Documentation API

### Expenses Service

| Méthode | Route | Description |
|--------|--------|-------------|
| POST | `/expenses` | Créer une dépense |
| GET | `/expenses` | Lister les dépenses |
| GET | `/balance` | Calculer le solde par colocataire |

### Tasks Service

| Méthode | Route | Description |
|--------|--------|-------------|
| POST | `/tasks` | Créer une tâche |
| GET | `/tasks` | Lister les tâches |
| PATCH | `/tasks/:id/complete` | Marquer une tâche comme complétée |

---

# 🧪 Pipeline CI/CD (Gitea Actions)

Le pipeline CI/CD effectue :

1. **Scan de sécurité Trivy**  
   - Scan de configuration  
   - Scan d’images Docker  
   - Échec si vulnérabilité MEDIUM/HIGH/CRITICAL  

2. **Build des images Docker**  
   - Sur chaque pull request  

3. **Push Docker Hub**  
   - Uniquement lorsque la PR est mergée dans `main`  

4. **Tagging automatique**  
   - `latest`  
   - `<gitea.sha>`  

---

# 🌐 Tableau de routage

| Service | Port interne | Port exposé | Accessible depuis |
|--------|--------------|--------------|-------------------|
| **Frontend** | 5173 | 8080 | Machine hôte |
| **Tasks API** | 8002 | ❌ | Frontend + `tasks_net` |
| **Expenses API** | 8001 | ❌ | Frontend + `expenses_net` |
| **Tasks Database** | 5432 | ❌ | Tasks API uniquement |
| **Expenses Database** | 5432 | ❌ | Expenses API uniquement |