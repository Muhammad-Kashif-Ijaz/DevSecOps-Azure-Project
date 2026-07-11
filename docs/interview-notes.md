# Interview Notes

## Project Pitch

I built a DevOps portfolio project around a realistic static website. The goal was to demonstrate containerization, CI/CD, cloud deployment, Kubernetes operations, security scanning, metrics, and centralized logging.

## Technologies Used

- HTML, CSS, JavaScript
- Nginx
- Docker
- Docker Compose
- Kubernetes
- Azure Container Registry
- Azure Kubernetes Service
- GitHub Actions
- Prometheus
- Grafana
- Elasticsearch
- Logstash
- Kibana
- Filebeat

## What I Would Explain

### CI/CD

The pipeline validates the website, runs security checks, creates or reuses Azure infrastructure, pushes the container image to ACR, and deploys to AKS.

### Security

The workflow includes SAST, secret scanning, IaC scanning, container vulnerability scanning, and DAST.

### Kubernetes

The stack runs in the `healthtrack` namespace. The website, monitoring, and logging components are separate workloads so they can be managed independently.

### Logging

Filebeat collects Kubernetes container logs. Logstash processes them. Elasticsearch stores them. Kibana imports a dashboard automatically.

### Monitoring

Prometheus scrapes Nginx metrics from the exporter sidecar. Grafana provisions a dashboard for request and connection metrics.

