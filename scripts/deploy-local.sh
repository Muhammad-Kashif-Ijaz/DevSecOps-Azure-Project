#!/usr/bin/env bash
set -euo pipefail

IMAGE_NAME="${IMAGE_NAME:-healthtrack-web:local}"
NAMESPACE="${NAMESPACE:-healthtrack}"

docker build -t "$IMAGE_NAME" ./app
kubectl apply -k k8s
kubectl rollout status deployment/healthtrack-web -n "$NAMESPACE"

echo "Run: kubectl port-forward svc/healthtrack-web 8000:80 -n $NAMESPACE"
