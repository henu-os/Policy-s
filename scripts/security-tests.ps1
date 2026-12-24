# HENU OS Corporate Policies & Terms — Security & CSRF Verification Script
$ErrorActionPreference = "Stop"
$Base = if ($env:QA_BASE_URL) { $env:QA_BASE_URL } else { "http://localhost:3000" }

# 1. CSRF Origin Protection
$csrfStatus = 0
try {
  Invoke-WebRequest -Uri "$Base/api/auth/login" -Method POST -ContentType "application/json" -Headers @{ Origin = "https://evil.attacker.com" } -Body '{"email":"test@example.com","password":"InvalidPassword123!","loginType":"CLIENT"}' -UseBasicParsing | Out-Null
} catch { $csrfStatus = $_.Exception.Response.StatusCode.value__ }
Write-Host "CSRF_REJECTED_STATUS:" $csrfStatus

# 2. Unauthenticated API Protection
$unauthStatus = 0
try {
  Invoke-WebRequest -Uri "$Base/api/policies" -UseBasicParsing | Out-Null
} catch { $unauthStatus = $_.Exception.Response.StatusCode.value__ }
Write-Host "UNAUTH_POLICIES_STATUS:" $unauthStatus
