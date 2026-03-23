# 🧩 Tasks Service – Backend (Node.js)

Ce dossier contient le **microservice Tasks**, responsable de la gestion des tâches de l’application.  
Il expose une API REST consommée par le frontend et isolée dans l’architecture microservices.

Ce service est conçu pour :

- être **totalement isolé** de la base de données des autres services  
- fonctionner en **conteneur Docker**  
- être déployé automatiquement via **Gitea Actions**  
- respecter les bonnes pratiques de sécurité (USER non-root, HEALTHCHECK, image alpine)

---

## 📌 Fonctionnalités principales

Le service permet :

- la création de tâches  
- la récupération de toutes les tâches  
- la mise à jour d’une tâche  
- la suppression d’une tâche  

L’API suit une structure REST classique :

```
GET    /tasks
POST   /tasks
PUT    /tasks/:id
DELETE /tasks/:id
```

---

## 🚀 Développement local

Pour lancer le service en local :

```bash
npm install
npm run dev
```

Le service démarre par défaut sur :

```
http://localhost:8001
```

---

## 🗄️ Base de données

Le service utilise **sa propre base de données**, conformément aux règles d’isolation du projet.

Dans `docker-compose.yaml`, la base est définie comme :

- un conteneur dédié  
- un volume nommé (ex : `tasks-db-data`)  
- un réseau isolé  

Exemple d’URL de connexion :

```
postgres://user:password@tasks-db:5432/tasks
```

---

## 🐳 Docker (Production)

Le Dockerfile de production se trouve ici :

```
tasks-service/Dockerfile
```

Il inclut :

- une image Node.js alpine (version fixée, pas de `latest`)
- un utilisateur non-root (`USER node`)
- un `HEALTHCHECK`
- un build minimal pour réduire la taille de l’image

### Construire l’image localement

```bash
docker build -t tasks-service .
```

### Lancer le conteneur

```bash
docker run -p 8001:8001 tasks-service
```

---

## 🔧 Configuration

Les variables d’environnement sont chargées via :

- `.env` (local)
- Docker Compose (production)

Variables typiques :

```
PORT=8001
DATABASE_URL=postgres://user:password@tasks-db:5432/tasks
```

---

## 📁 Structure du dossier

```
tasks-service/
│
├── src/                 # Code source du service
│   ├── routes/          # Routes Express
│   ├── controllers/     # Logique métier
│   ├── models/          # Accès DB
│   └── server.js        # Point d'entrée
│
├── Dockerfile           # Build de production
├── package.json
└── README-fr.md         # Documentation
```

---

## 🧪 Tests & Qualité

Pour lancer les tests (si configurés) :

```bash
npm test
```

Pour vérifier la qualité du code :

```bash
npm run lint
```

---

## 📦 Technologies utilisées

- **Node.js**
- **Express**
- **PostgreSQL**
- **Docker / Docker Compose**
- **Gitea Actions (CI/CD)**