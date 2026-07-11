$ErrorActionPreference = "Stop"

$BaseUrl = if ($env:BASE_URL) { $env:BASE_URL } else { "http://localhost:8000" }

Write-Host "Checking $BaseUrl/health"
Invoke-RestMethod "$BaseUrl/health"

Write-Host "Checking home page"
$Home = Invoke-WebRequest "$BaseUrl/"
if ($Home.Content -notmatch "HealthTrack Operations") {
  throw "Home page did not contain expected text"
}
