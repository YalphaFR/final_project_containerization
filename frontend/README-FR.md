# 🖥️ Frontend – React + Vite

Ce dossier contient le **frontend** de l’application, développé avec **React** et **Vite**.  
Il s’agit d’une Single Page Application (SPA) qui communique avec les microservices :

- `tasks-service`
- `expenses-service`

Le frontend est optimisé pour :

- **développement rapide** (hot reload via Vite)
- **build de production** (servi via Nginx)
- **containerisation** (Dockerfile.prod)
- **intégration dans Docker Compose**

---

## 🚀 Développement (Hot Reload)

En mode développement, Vite fournit :

- rechargement instantané (HMR)
- compilation ultra‑rapide
- serveur local sur `http://localhost:5173`

### Lancer le frontend en local

```bash
npm install
npm run dev
```

Le frontend communique avec les API via les routes :

```
/api/tasks
/api/expenses
```

Ces routes sont ensuite redirigées par le reverse proxy (Nginx ou Traefik selon ton setup).

---

## 🏗️ Build de production

Le build de production utilise :

- `frontend/Dockerfile.prod`
- un multi‑stage build Node → Nginx
- l’image `nginxinc/nginx-unprivileged` (non-root)

Pour builder l’image :

```bash
docker build -f Dockerfile.prod -t frontend-prod .
```

Le build génère un dossier `dist/` optimisé :

- minification
- tree-shaking
- assets fingerprintés
- compression activée côté Nginx

---

## 🐳 Docker (Production)

Le Dockerfile de production se trouve ici :

```
frontend/Dockerfile.prod
```

Il :

- compile l’application avec Node
- copie le build dans Nginx
- expose le port `8080`
- inclut un `HEALTHCHECK`
- tourne en **non-root**

L’image est ensuite poussée automatiquement via CI/CD dans :

```
<dockerhub-username>/team01-frontend:latest
<dockerhub-username>/team01-frontend:<sha>
```

---

## 🔧 Configuration

Les variables d’environnement sont injectées via :

- `.env` (local)
- `.env.production` (optionnel)
- variables Docker Compose

Exemple :

```
VITE_API_TASKS_URL=/api/tasks
VITE_API_EXPENSES_URL=/api/expenses
```

---

## 📁 Structure du dossier

```
frontend/
│
├── src/               # Code source React
├── public/            # Assets statiques
├── Dockerfile.prod    # Build de production
├── vite.config.js     # Config Vite
└── package.json
```

---

## 🧪 ESLint & Qualité

Le projet utilise :

- ESLint
- règles React recommandées
- formatage automatique via Prettier (si configuré)

Pour lancer l’analyse :

```bash
npm run lint
```

---

## 📦 Technologies utilisées

- **React 18**
- **Vite**
- **Nginx (unprivileged)**
- **Docker / Docker Compose**
- **CI/CD Gitea Actions**