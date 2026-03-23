# 🧩 Expenses Service – Backend (Node.js)

Ce dossier contient le **microservice Expenses**, responsable de la gestion des dépenses dans l’application.  
Il expose une API REST consommée par le frontend et fonctionne comme un service totalement isolé dans l’architecture microservices.

Ce service est conçu pour :

- une **isolation complète de la base de données** (1 service = 1 base)
- un déploiement **entièrement conteneurisé** (Docker)
- une intégration continue via **Gitea Actions**
- une image de production sécurisée (USER non-root, HEALTHCHECK, versions fixées)

---

## 📌 Fonctionnalités principales

Le service fournit des opérations CRUD pour les dépenses :

```
GET    /expenses
POST   /expenses
PUT    /expenses/:id
DELETE /expenses/:id
```

Il est totalement indépendant des autres microservices et communique uniquement via HTTP.

---

## 🚀 Développement local

Pour lancer le service en local :

```bash
npm install
npm run dev
```

Le service démarre sur :

```
http://localhost:8002
```

---

## 🗄️ Base de données

Le service Expenses utilise **sa propre base de données**, conformément aux règles d’isolation réseau du projet.

Dans `docker-compose.yaml`, la base est définie comme :

- un conteneur dédié  
- un volume nommé (ex : `expenses-db-data`)  
- un réseau interne isolé  

Exemple d’URL de connexion :

```
postgres://user:password@expenses-db:5432/expenses
```

---

## 🐳 Docker (Production)

Le Dockerfile de production se trouve ici :

```
expenses-service/Dockerfile
```

Il inclut :

- une image Node.js Alpine avec version fixée  
- un utilisateur **non-root** (`USER node`)  
- un `HEALTHCHECK`  
- un build minimal pour réduire la taille de l’image  

### Construire l’image localement

```bash
docker build -t expenses-service .
```

### Lancer le conteneur

```bash
docker run -p 8002:8002 expenses-service
```

---

## 🔧 Variables d’environnement

Les variables d’environnement sont chargées via :

- `.env` (développement local)
- Docker Compose (production)

Variables typiques :

```
PORT=8002
DATABASE_URL=postgres://user:password@expenses-db:5432/expenses
```

---

## 📁 Structure du dossier

```
expenses-service/
│
├── src/                 # Code source du service
│   ├── routes/          # Routes Express
│   ├── controllers/     # Logique métier
│   ├── models/          # Accès base de données
│   └── server.js        # Point d'entrée
│
├── Dockerfile           # Build de production
├── package.json
└── README-fr.md         # Documentation
```

---

## 🧪 Tests & Qualité

Lancer les tests (si configurés) :

```bash
npm test
```

Analyser la qualité du code :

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