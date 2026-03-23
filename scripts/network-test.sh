#!/bin/bash

RED="\e[31m"
GREEN="\e[32m"
YELLOW="\e[33m"
RESET="\e[0m"

echo -e "\n=============================="
echo -e "  🔍 DOCKER NETWORK TEST TOOL"
echo -e "==============================\n"

###############################################
# 1) TESTS EXTERNES (depuis l'hôte)
###############################################

echo -e "=== 🌐 External Access Test (Host → Services) ==="

external_tests=(
  "8001 expenses-service (API Expenses)"
  "8002 tasks-service (API Tasks)"
  "5432 expenses-db (DB Expenses)"
  "5432 tasks-db (DB Tasks)"
)

for test in "${external_tests[@]}"; do
  read PORT NAME <<< "$test"
  echo -n "Host → localhost:$PORT ($NAME) : "
  if nc -z localhost $PORT 2>/dev/null; then
    echo -e "${RED}OPEN (❌ Not isolated)${RESET}"
  else
    echo -e "${GREEN}CLOSED (✔ Isolated)${RESET}"
  fi
done

echo ""

###############################################
# 2) TESTS INTERNES (conteneurs → conteneurs)
###############################################

echo -e "=== 🔄 Internal Docker Network Test (Containers → Containers) ==="

internal_tests=(
  # FRONTEND → SERVICES
  "frontend-dev expenses-service 8001"
  "frontend-dev tasks-service 8002"

  # SERVICES → DATABASES
  "expenses-service-dev expenses-db 5432"
  "tasks-service-dev tasks-db 5432"

  # CROSS CHECKS
  "expenses-service-dev tasks-db 5432"
  "tasks-service-dev expenses-db 5432"
)

for test in "${internal_tests[@]}"; do
  read SRC DST PORT <<< "$test"
  echo -n "$SRC → $DST:$PORT : "
  if docker exec $SRC nc -z -w 2 $DST $PORT 2>/dev/null; then
    echo -e "${GREEN}OK${RESET}"
  else
    echo -e "${RED}FAIL${RESET}"
  fi
done

echo ""

###############################################
# 3) DIAGNOSTIC AUTOMATIQUE
###############################################

echo -e "=== 🧠 Automatic Diagnosis ==="

if docker exec frontend-dev nc -z -w 2 expenses-service 8001 2>/dev/null; then
  echo -e "${GREEN}✔ Frontend can reach expenses-service${RESET}"
else
  echo -e "${RED}❌ Frontend cannot reach expenses-service → Proxy 502 guaranteed${RESET}"
fi

if docker exec expenses-service-dev nc -z -w 2 expenses-db 5432 2>/dev/null; then
  echo -e "${GREEN}✔ expenses-service can reach its DB${RESET}"
else
  echo -e "${RED}❌ expenses-service cannot reach expenses-db → 500 errors guaranteed${RESET}"
fi

echo -e "\nDone.\n"
