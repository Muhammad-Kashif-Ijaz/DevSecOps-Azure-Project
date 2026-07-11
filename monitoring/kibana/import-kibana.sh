#!/bin/sh
set -eu

KIBANA_URL="${KIBANA_URL:-http://kibana:5601}"

echo "Waiting for Kibana at ${KIBANA_URL}"
until curl -fsS "${KIBANA_URL}/api/status" >/dev/null; do
  sleep 5
done

echo "Importing HealthTrack Kibana dashboard"
curl -fsS \
  -X POST "${KIBANA_URL}/api/saved_objects/_import?overwrite=true" \
  -H "kbn-xsrf: true" \
  -F file=@/kibana/healthtrack-dashboard.ndjson

echo "Kibana dashboard import complete"

