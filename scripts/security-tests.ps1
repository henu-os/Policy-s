# HENU OS Corporate Hub — Production Security & IDOR Verification Suite
$ErrorActionPreference = "Stop"
$Port = 3022
$Base = "http://localhost:$Port"

$proc = Start-Process -FilePath "node" -ArgumentList "node_modules/next/dist/bin/next","start","-p","$Port" -PassThru -WindowStyle Hidden
Start-Sleep -Seconds 3

try {
  # 1. CSRF Origin Protection
  $csrfStatus = 0
  try {
    Invoke-WebRequest -Uri "$Base/api/auth/login" -Method POST -ContentType "application/json" -Headers @{ Origin = "https://evil.attacker.com" } -Body '{"email":"siddharth@henuos.in","password":"HenuOS@2026!"}' -UseBasicParsing | Out-Null
  } catch { $csrfStatus = $_.Exception.Response.StatusCode.value__ }
  Write-Host "1_CSRF_REJECTED:" $csrfStatus

  # 2. Account Lockout after 5 failed logins (create temp user via Super Admin)
  $saSess = $null
  Invoke-RestMethod -Uri "$Base/api/auth/login" -Method POST -ContentType "application/json" -Body '{"email":"siddharth@henuos.in","password":"HenuOS@2026!"}' -SessionVariable saSess | Out-Null
  $secEmail = "sec.test." + (Get-Random -Minimum 100 -Maximum 999) + "@henuos.in"
  Invoke-RestMethod -Uri "$Base/api/super-admin/users" -Method POST -ContentType "application/json" -WebSession $saSess -Body "{`"email`":`"$secEmail`",`"fullName`":`"Sec Test`",`"roleKey`":`"EMPLOYEE`"}" | Out-Null

  $lockCode = 0
  for ($i = 1; $i -le 5; $i++) {
    try {
      Invoke-WebRequest -Uri "$Base/api/auth/login" -Method POST -ContentType "application/json" -Body "{`"email`":`"$secEmail`",`"password`":`"WrongPass123!`"}" -UseBasicParsing | Out-Null
    } catch { $lockCode = $_.Exception.Response.StatusCode.value__ }
  }
  Write-Host "2_ACCOUNT_LOCKOUT_AT_5_FAILS:" $lockCode

  # Unlock via Admin Reactivate or wait -> test MFA on another fresh user
  $mfaEmail = "mfa.test." + (Get-Random -Minimum 100 -Maximum 999) + "@henuos.in"
  Invoke-RestMethod -Uri "$Base/api/super-admin/users" -Method POST -ContentType "application/json" -WebSession $saSess -Body "{`"email`":`"$mfaEmail`",`"fullName`":`"MFA Test`",`"roleKey`":`"EMPLOYEE`"}" | Out-Null
  $mfaSess = $null
  Invoke-RestMethod -Uri "$Base/api/auth/login" -Method POST -ContentType "application/json" -Body "{`"email`":`"$mfaEmail`",`"password`":`"HenuOS@2026!`"}" -SessionVariable mfaSess | Out-Null
  $enroll = Invoke-RestMethod -Uri "$Base/api/auth/mfa" -Method POST -ContentType "application/json" -WebSession $mfaSess -Body '{"action":"ENROLL"}'
  $totp = $enroll.data.currentCodeHintForTesting
  Invoke-RestMethod -Uri "$Base/api/auth/mfa" -Method POST -ContentType "application/json" -WebSession $mfaSess -Body "{`"action`":`"VERIFY_ENABLE`",`"code`":`"$totp`"}" | Out-Null

  $mfaBlocked = 0
  try {
    Invoke-WebRequest -Uri "$Base/api/auth/login" -Method POST -ContentType "application/json" -Body "{`"email`":`"$mfaEmail`",`"password`":`"HenuOS@2026!`"}" -UseBasicParsing | Out-Null
  } catch { $mfaBlocked = $_.Exception.Response.StatusCode.value__ }
  $mfaOk = Invoke-RestMethod -Uri "$Base/api/auth/login" -Method POST -ContentType "application/json" -Body "{`"email`":`"$mfaEmail`",`"password`":`"HenuOS@2026!`",`"mfaCode`":`"$totp`"}"
  Write-Host "3_MFA_ENFORCED: withoutCode=$mfaBlocked withValidTotp=$($mfaOk.ok)"

  # 4. IDOR & Role Isolation Checks
  $empSess = $null; $salSess = $null; $cliSess = $null; $admSess = $null
  Invoke-RestMethod -Uri "$Base/api/auth/login" -Method POST -ContentType "application/json" -Body '{"email":"dm.exec@henuos.in","password":"HenuOS@2026!"}' -SessionVariable empSess | Out-Null
  Invoke-RestMethod -Uri "$Base/api/auth/login" -Method POST -ContentType "application/json" -Body '{"email":"sales@henuos.in","password":"HenuOS@2026!"}' -SessionVariable salSess | Out-Null
  Invoke-RestMethod -Uri "$Base/api/auth/login" -Method POST -ContentType "application/json" -Body '{"email":"client@acme-tech.in","password":"HenuOS@2026!"}' -SessionVariable cliSess | Out-Null
  Invoke-RestMethod -Uri "$Base/api/auth/login" -Method POST -ContentType "application/json" -Body '{"email":"admin@henuos.in","password":"HenuOS@2026!"}' -SessionVariable admSess | Out-Null

  # Employee A trying to access Lakshita's payslip
  $accSess = $null
  Invoke-RestMethod -Uri "$Base/api/auth/login" -Method POST -ContentType "application/json" -Body '{"email":"accounts@henuos.in","password":"HenuOS@2026!"}' -SessionVariable accSess | Out-Null
  $runs = Invoke-RestMethod -Uri "$Base/api/payroll/runs" -WebSession $accSess
  $otherSlipId = ($runs.data[0].payslips | Where-Object { $_.user.email -ne "dm.exec@henuos.in" } | Select-Object -First 1).id
  $empIdor = 0
  try { Invoke-WebRequest -Uri "$Base/api/payroll/payslips/$otherSlipId/export" -WebSession $empSess -UseBasicParsing } catch { $empIdor = $_.Exception.Response.StatusCode.value__ }

  # Sales trying to access confidential HR records (/api/employees)
  $salToHr = 0
  try { Invoke-WebRequest -Uri "$Base/api/employees" -WebSession $salSess -UseBasicParsing } catch { $salToHr = $_.Exception.Response.StatusCode.value__ }

  # Admin trying to access Super Admin
  $admToSa = 0
  try { Invoke-WebRequest -Uri "$Base/api/super-admin" -WebSession $admSess -UseBasicParsing } catch { $admToSa = $_.Exception.Response.StatusCode.value__ }

  Write-Host "4_IDOR_ISOLATION: empOtherPayslip=$empIdor salesToHR=$salToHr adminToSuperAdmin=$admToSa"

  # 5. Suspicious Login Detection (new IP header)
  $suspLogin = Invoke-RestMethod -Uri "$Base/api/auth/login" -Method POST -ContentType "application/json" -Headers @{ "X-Forwarded-For" = "203.0.113.99" } -Body '{"email":"dm.exec@henuos.in","password":"HenuOS@2026!"}' -SessionVariable empSess
  $notifs = Invoke-RestMethod -Uri "$Base/api/notifications" -WebSession $empSess
  $hasAlert = @($notifs.data | Where-Object { $_.title -like "*Suspicious Login*" }).Count
  Write-Host "5_SUSPICIOUS_LOGIN_ALERT_CREATED:" ($hasAlert -gt 0)
} finally {
  Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
}
