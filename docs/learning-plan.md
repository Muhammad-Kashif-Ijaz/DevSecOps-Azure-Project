# Learning Plan

## Stage 1: Website

- Open the static website locally.
- Change text, colors, or animation timing.
- Rebuild the Docker image.

## Stage 2: Docker Compose

- Run the local stack.
- Open Prometheus, Grafana, Elasticsearch, and Kibana.
- Generate website traffic and watch logs appear in Kibana.

## Stage 3: Security Pipeline

- Push the repo to GitHub.
- Review CodeQL, Semgrep, Gitleaks, Trivy, Checkov, and ZAP results.
- Learn which checks are blocking and which are report-style.

## Stage 4: Azure AKS

- Add the `AZURE_CREDENTIALS` repository secret.
- Push to `main`.
- Watch the pipeline create Azure resources and deploy the stack.

## Stage 5: Kubernetes Operations

- Check pods and services.
- Port-forward Kibana and Grafana.
- Review Filebeat and Logstash logs.
- Roll back a deployment.

## Stage 6: Portfolio Demo

1. Show the animated website.
2. Show the GitHub Actions security pipeline.
3. Show the AKS pods.
4. Show Grafana metrics.
5. Show Kibana logs dashboard.
6. Explain how Azure deployment needs only the Azure credentials secret.

