$ErrorActionPreference = "Stop"

$ImageName = if ($env:IMAGE_NAME) { $env:IMAGE_NAME } else { "healthtrack-web:local" }
$Namespace = if ($env:NAMESPACE) { $env:NAMESPACE } else { "healthtrack" }

docker build -t $ImageName ./app
kubectl apply -k k8s
kubectl rollout status deployment/healthtrack-web -n $Namespace

Write-Host "Run: kubectl port-forward svc/healthtrack-web 8000:80 -n $Namespace"
