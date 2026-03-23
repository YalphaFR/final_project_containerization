#!/usr/bin/env bash

set -e

# Résoudre le chemin réel du script
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Aller à la racine du projet
cd "$SCRIPT_DIR/.."

MODE=$1

DEV_COMPOSE="docker-compose.dev.yml"
PROD_COMPOSE="docker-compose.prod.yml"
ENV_FILE=".env"

stop_all() {
  echo "🛑 Arrêt des environnements DEV et PROD..."
  docker compose --env-file $ENV_FILE -f $DEV_COMPOSE down --remove-orphans || true
  docker compose --env-file $ENV_FILE -f $PROD_COMPOSE down --remove-orphans || true
  echo "✔ Tous les containers ont été arrêtés."
}

clean_all() {
  echo "🧹 Nettoyage complet : containers + volumes + orphelins..."
  docker compose --env-file $ENV_FILE -f $DEV_COMPOSE down -v --remove-orphans || true
  docker compose --env-file $ENV_FILE -f $PROD_COMPOSE down -v --remove-orphans || true
  echo "✔ Nettoyage terminé."
}

if [ -z "$MODE" ]; then
  echo "Usage: ./start.sh [dev|prod|stop|clean]"
  exit 1
fi

case "$MODE" in

  dev)
    stop_all
    echo "🚀 Démarrage de l'environnement DEV (hot reload ON)..."
    docker compose --env-file $ENV_FILE -f $DEV_COMPOSE up --build -d
    echo "✔ DEV lancé en arrière-plan."
    ;;

  prod)
    stop_all
    echo "🏭 Démarrage de l'environnement PROD (reverse proxy + build)..."
    docker compose --env-file $ENV_FILE -f $PROD_COMPOSE up --build -d
    echo "✔ PROD lancé en arrière-plan."
    ;;

  stop)
    stop_all
    ;;

  clean)
    clean_all
    ;;

  *)
    echo "❌ Mode inconnu : $MODE"
    echo "Usage: ./start.sh [dev|prod|stop|clean]"
    exit 1
    ;;
esac
