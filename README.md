# HealthTrack DevOps Lab

A medium-sized DevOps portfolio project with a realistic animated website, local monitoring/logging, security scanning, and Azure Kubernetes deployment.

## What Is Inside

- Static HTML/CSS/JavaScript website served by Nginx
- Docker image for the website
- Docker Compose local stack
- Prometheus and Grafana metrics
- ELK logging stack: Elasticsearch, Logstash, Kibana, and Filebeat
- Automatic Kibana dashboard import
- Kubernetes manifests for AKS
- GitHub Actions CI/CD with SAST, DAST, secret scanning, IaC scanning, and image scanning
- Azure deployment that creates or reuses ACR and AKS automatically

## Local Run

From the project root:

```bash
docker compose up --build
```

Open:

- Website: http://localhost:8000
- Health check: http://localhost:8000/health
- Prometheus: http://localhost:10000
- Grafana: http://localhost:3000
- Elasticsearch: http://localhost:9200
- Kibana: http://localhost:5601

Grafana login:

```text
username: admin
password: admin
```

Kibana automatically imports:

```text
HealthTrack Logs Dashboard
```

Filebeat collects:

- Nginx website access logs
- Nginx error logs
- Docker container logs from the local stack

## Opening The Website File Directly

You can open:

```text
app/public/index.html
```

But direct file opening is only a visual preview. The full project needs Docker or Kubernetes because Nginx provides the `/health` endpoint, structured access logs, and the runtime environment used by monitoring and security scans.

## GitHub Actions CI/CD

The main pipeline is:

```text
.github/workflows/ci.yml
```

On every push to `main`, it:

1. Validates the website files.
2. Builds the Docker image.
3. Runs SAST checks with CodeQL and Semgrep.
4. Runs secret scanning with Gitleaks.
5. Runs IaC scanning with Checkov.
6. Runs filesystem and container vulnerability scanning with Trivy.
7. Runs DAST against the running website with OWASP ZAP.
8. Logs in to Azure.
9. Creates or reuses an Azure Resource Group, Azure Container Registry, and AKS cluster.
10. Pushes the image to Azure Container Registry.
11. Deploys the full Kubernetes stack to AKS.

## Only Azure Detail Required

Add this GitHub repository secret:

```text
AZURE_CREDENTIALS
```

That secret should contain the Azure service principal JSON used by `azure/login`.

Detailed setup guide:

```text
docs/azure-credentials.md
```

The workflow automatically chooses these Azure resource names from the GitHub repository ID:

- Resource Group: `healthtrack-<repo-id>-rg`
- ACR: `ht<repo-id>`
- AKS: `healthtrack-<repo-id>-aks`

Optional GitHub repository variables:

```text
AZURE_LOCATION=eastus
AKS_NODE_COUNT=2
AKS_NODE_SIZE=Standard_D2as_v7
```

If you do not set these variables, the pipeline uses those defaults.

## Kubernetes Stack

The AKS deployment creates separate pods for:

- Website
- Nginx Prometheus exporter
- Prometheus
- Grafana
- Elasticsearch
- Logstash
- Kibana
- Filebeat
- Kibana dashboard import job

This is better than putting everything into one pod because each system can restart, scale, and fail independently.

## Useful AKS Commands

After deployment:

```bash
kubectl get pods -n healthtrack
kubectl get svc -n healthtrack
```

Get the public website IP:

```bash
kubectl get svc healthtrack-web -n healthtrack
```

Open Kibana locally:

```bash
kubectl port-forward svc/kibana 5601:5601 -n healthtrack
```

Open Grafana locally:

```bash
kubectl port-forward svc/grafana 3000:3000 -n healthtrack
```

## Important Cost Note

AKS, ACR, load balancers, disks, and the ELK stack can create Azure charges. Destroy resources when you are done practicing.
