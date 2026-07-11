# Azure AKS Deployment

This project is designed so you only need to provide Azure login credentials to GitHub.

## Required GitHub Secret

Create one repository secret:

```text
AZURE_CREDENTIALS
```

It must be the service principal JSON expected by the official `azure/login` GitHub Action.

## What The Pipeline Creates

The workflow automatically creates or reuses:

- Azure Resource Group
- Azure Container Registry
- Azure Kubernetes Service cluster

It then deploys:

- Website deployment
- Nginx metrics exporter
- Prometheus
- Grafana
- Elasticsearch
- Logstash
- Kibana
- Filebeat DaemonSet
- Kibana dashboard import job

## Optional Repository Variables

These are optional. Defaults are already in the workflow.

```text
AZURE_LOCATION=eastus
AKS_NODE_COUNT=1
AKS_NODE_SIZE=Standard_D2as_v7
```

## Why Separate Pods

Kubernetes should not run the website, Elasticsearch, Kibana, Prometheus, and Grafana inside one pod. This project deploys them as separate pods in one namespace, which is the correct pattern.
