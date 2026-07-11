# Architecture

## Overview

HealthTrack DevOps Lab is a static website operated like a production service.

```text
Developer push
  |
  v
GitHub Actions
  |
  | validate, SAST, DAST, secret scan, IaC scan, image scan
  v
Azure Container Registry
  |
  | image pull
  v
Azure Kubernetes Service
  |
  | metrics
  v
Prometheus -> Grafana
  |
  | logs
  v
Filebeat -> Logstash -> Elasticsearch -> Kibana
```

## Components

### Website

The website is built with plain HTML, CSS, and JavaScript. Nginx serves the files and exposes `/health`.

### Container

The Docker image uses Nginx Alpine. It serves static files, writes JSON access logs, and exposes Nginx status for metrics.

### Kubernetes

The Kubernetes stack deploys:

- Website deployment
- Nginx Prometheus exporter sidecar
- Prometheus
- Grafana
- Elasticsearch
- Logstash
- Kibana
- Filebeat DaemonSet
- Automatic Kibana dashboard import job

### Azure

The pipeline creates or reuses Azure Resource Group, Azure Container Registry, and Azure Kubernetes Service.

### Logs

Filebeat collects Kubernetes container logs from AKS nodes and sends them to Logstash. Logstash indexes them into Elasticsearch. Kibana imports the `HealthTrack Logs Dashboard` automatically.

