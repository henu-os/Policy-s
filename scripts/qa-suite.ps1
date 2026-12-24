# HENU OS Corporate Policies & Terms — Environment-Driven QA Verification Script
$ErrorActionPreference = "Stop"
$Base = if ($env:QA_BASE_URL) { $env:QA_BASE_URL } else { "http://localhost:3000" }

$health = Invoke-RestMethod -Uri "$Base/api/health"
$pubStatus = (Invoke-WebRequest -Uri "$Base/policies/public" -UseBasicParsing).StatusCode
Write-Host "HEALTH_AND_PUBLIC: health=$($health.ok) public=$pubStatus"

if ($env:QA_ADMIN_EMAIL -and $env:QA_ADMIN_PASSWORD) {
  $admSess = $null
  $body = @{ email = $env:QA_ADMIN_EMAIL; password = $env:QA_ADMIN_PASSWORD; loginType = "TEAM" } | ConvertTo-Json
  Invoke-RestMethod -Uri "$Base/api/auth/login" -Method POST -ContentType "application/json" -Body $body -SessionVariable admSess | Out-Null
  $admStatus = (Invoke-WebRequest -Uri "$Base/admin/content" -WebSession $admSess -UseBasicParsing).StatusCode
  Write-Host "ADMIN_LOGIN_AND_PORTAL: status=$admStatus"
}
