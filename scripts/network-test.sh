#!/bin/bash

# Liste des tests : "source destination port"
tests=(
  "expenses-service expenses-db 5432"
  "expenses-service tasks-db 5432"
  "tasks-service tasks-db 5432"
  "tasks-service expenses-db 5432"
  "frontend expenses-db 5432"
  "frontend tasks-db 5432"
)

echo "=== Network Isolation Test ==="

for test in "${tests[@]}"; do
  set -- $test
  SRC=$1
  DST=$2
  PORT=$3

  echo -n "Test $SRC → $DST : "

  # On utilise nc (netcat) pour tester la connectivité
  if docker exec $SRC nc -z -w 2 $DST $PORT 2>/dev/null; then
    echo "OK"
  else
    echo "FAIL"
  fi
done
