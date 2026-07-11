#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${BASE_URL:-http://localhost:8000}"

echo "Checking $BASE_URL/health"
curl --fail --silent "$BASE_URL/health"
echo

echo "Checking home page"
curl --fail --silent "$BASE_URL/" | grep -i "HealthTrack Operations" >/dev/null
echo
