# Runbook

## Service

Namespace: `healthtrack`

Main website deployment: `healthtrack-web`

## Check The Stack

```bash
kubectl get pods -n healthtrack
kubectl get svc -n healthtrack
```

## Website

Get the public website endpoint:

```bash
kubectl get svc healthtrack-web -n healthtrack
```

Check rollout:

```bash
kubectl rollout status deployment/healthtrack-web -n healthtrack
```

View website logs:

```bash
kubectl logs deployment/healthtrack-web -c web -n healthtrack
```

## Kibana

Open Kibana locally:

```bash
kubectl port-forward svc/kibana 5601:5601 -n healthtrack
```

Then open:

```text
http://localhost:5601
```

Dashboard:

```text
HealthTrack Logs Dashboard
```

If the dashboard is missing, rerun the import job:

```bash
kubectl delete job kibana-dashboard-import -n healthtrack --ignore-not-found
kubectl apply -f k8s/kibana-import-job.yaml
```

## Grafana

Open Grafana locally:

```bash
kubectl port-forward svc/grafana 3000:3000 -n healthtrack
```

Login:

```text
admin / admin
```

## Common Incidents

### Website Pods Are Not Ready

```bash
kubectl describe pod -l app=healthtrack-web -n healthtrack
kubectl logs deployment/healthtrack-web -c web -n healthtrack
```

### Logs Are Not Showing In Kibana

```bash
kubectl logs daemonset/filebeat -n healthtrack
kubectl logs deployment/logstash -n healthtrack
```

Also confirm Elasticsearch is running:

```bash
kubectl rollout status statefulset/elasticsearch -n healthtrack
```

### Roll Back Website

```bash
kubectl rollout undo deployment/healthtrack-web -n healthtrack
kubectl rollout status deployment/healthtrack-web -n healthtrack
```
