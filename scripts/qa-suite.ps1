# HENU OS Corporate Hub — Comprehensive 15-Point Live QA Suite
$ErrorActionPreference = "Stop"
$Port = 3016
$Base = "http://localhost:$Port"

$proc = Start-Process -FilePath "node" -ArgumentList "node_modules/next/dist/bin/next","start","-p","$Port" -PassThru -WindowStyle Hidden
Start-Sleep -Seconds 3

try {
  # 1. System Health & Public Access
  $health = Invoke-RestMethod -Uri "$Base/api/health"
  $pubStatus = (Invoke-WebRequest -Uri "$Base/public" -UseBasicParsing).StatusCode
  Write-Host "1_HEALTH_AND_PUBLIC: health=$($health.data.status) public=$pubStatus"

  # 2. Login (Super Admin, Admin, Employee, Client, Sales)
  $saSess = $null; $admSess = $null; $empSess = $null; $cliSess = $null; $salSess = $null
  Invoke-RestMethod -Uri "$Base/api/auth/login" -Method POST -ContentType "application/json" -Body '{"email":"siddharth@henuos.in","password":"HenuOS@2026!"}' -SessionVariable saSess | Out-Null
  Invoke-RestMethod -Uri "$Base/api/auth/login" -Method POST -ContentType "application/json" -Body '{"email":"admin@henuos.in","password":"HenuOS@2026!"}' -SessionVariable admSess | Out-Null
  Invoke-RestMethod -Uri "$Base/api/auth/login" -Method POST -ContentType "application/json" -Body '{"email":"dm.exec@henuos.in","password":"HenuOS@2026!"}' -SessionVariable empSess | Out-Null
  Invoke-RestMethod -Uri "$Base/api/auth/login" -Method POST -ContentType "application/json" -Body '{"email":"client@acme-tech.in","password":"HenuOS@2026!"}' -SessionVariable cliSess | Out-Null
  Invoke-RestMethod -Uri "$Base/api/auth/login" -Method POST -ContentType "application/json" -Body '{"email":"sales@henuos.in","password":"HenuOS@2026!"}' -SessionVariable salSess | Out-Null
  Write-Host "2_LOGINS_ALL_PORTALS: PASS"

  # 3. Super Admin: User Creation, Suspension, Reactivation & Password Reset
  $qaEmail = "qa.temp." + (Get-Random -Minimum 100 -Maximum 999) + "@henuos.in"
  $newUser = Invoke-RestMethod -Uri "$Base/api/super-admin/users" -Method POST -ContentType "application/json" -WebSession $saSess -Body "{`"email`":`"$qaEmail`",`"fullName`":`"QA Temp User`",`"roleKey`":`"EMPLOYEE`"}"
  $uid = $newUser.data.id
  Invoke-RestMethod -Uri "$Base/api/super-admin/users" -Method PATCH -ContentType "application/json" -WebSession $saSess -Body "{`"userId`":`"$uid`",`"status`":`"SUSPENDED`"}" | Out-Null
  $suspCode = 0
  try { Invoke-RestMethod -Uri "$Base/api/auth/login" -Method POST -ContentType "application/json" -Body "{`"email`":`"$qaEmail`",`"password`":`"HenuOS@2026!`"}" } catch { $suspCode = $_.Exception.Response.StatusCode.value__ }
  Invoke-RestMethod -Uri "$Base/api/super-admin/users" -Method PATCH -ContentType "application/json" -WebSession $saSess -Body "{`"userId`":`"$uid`",`"status`":`"ACTIVE`"}" | Out-Null
  $qaSess = $null
  Invoke-RestMethod -Uri "$Base/api/auth/login" -Method POST -ContentType "application/json" -Body "{`"email`":`"$qaEmail`",`"password`":`"HenuOS@2026!`"}" -SessionVariable qaSess | Out-Null
  $pwReset = Invoke-RestMethod -Uri "$Base/api/auth/reset-password" -Method POST -ContentType "application/json" -WebSession $qaSess -Body '{"currentPassword":"HenuOS@2026!","newPassword":"HenuOS@2027!"}'
  Write-Host "3_USER_SUSPEND_PW_RESET: created=$qaEmail suspendedLogin=$suspCode pwReset=$($pwReset.data.reset)"

  # 4. Logout & Session Revocation
  Invoke-RestMethod -Uri "$Base/api/auth/logout" -Method POST -WebSession $qaSess | Out-Null
  $meAfterLogout = Invoke-RestMethod -Uri "$Base/api/auth/me" -WebSession $qaSess
  Write-Host "4_LOGOUT_SESSION_REVOKED: userNull=$($null -eq $meAfterLogout.data.user)"

  # 5. Admin Restrictions (Admin blocked from Super Admin)
  $admToSa = 0
  try { Invoke-RestMethod -Uri "$Base/api/super-admin" -WebSession $admSess } catch { $admToSa = $_.Exception.Response.StatusCode.value__ }
  Write-Host "5_ADMIN_TO_SUPERADMIN_BLOCKED: status=$admToSa"

  # 6. Policy Approval Workflow, Version History & Visibility Isolation
  $pCode = "QA-POL-" + (Get-Random -Minimum 100 -Maximum 999)
  $pol = Invoke-RestMethod -Uri "$Base/api/policies" -Method POST -ContentType "application/json" -WebSession $admSess -Body "{`"docCode`":`"$pCode`",`"title`":`"QA Workflow Policy`",`"categoryGroup`":`"EMPLOYEE`",`"category`":`"Leave Policy`",`"contentMarkdown`":`"QA Draft v1.0`"}"
  $pid_ = $pol.data.id
  $empDraftCheck = Invoke-RestMethod -Uri "$Base/api/policies" -WebSession $empSess
  $draftVisible = @($empDraftCheck.data | Where-Object { $_.id -eq $pid_ }).Count
  $polV2 = Invoke-RestMethod -Uri "$Base/api/policies/$pid_" -Method PATCH -ContentType "application/json" -WebSession $admSess -Body '{"contentMarkdown":"QA Updated v1.1","changeNote":"QA bump"}'
  foreach ($s in @("REVIEW","LEGAL_REVIEW","APPROVED","PUBLISHED")) {
    Invoke-RestMethod -Uri "$Base/api/policies/$pid_/status" -Method PATCH -ContentType "application/json" -WebSession $admSess -Body "{`"status`":`"$s`"}" | Out-Null
  }
  $polDetail = Invoke-RestMethod -Uri "$Base/api/policies/$pid_" -WebSession $admSess
  Write-Host "6_POLICY_WORKFLOW_VERSIONS: draftVisibleToEmp=$draftVisible newVer=$($polV2.data.version) historyCount=$($polDetail.data.versions.Count)"

  # 7. Policy Acknowledgement & Downloads (PDF/DOCX)
  $ack = Invoke-RestMethod -Uri "$Base/api/policies/acknowledge" -Method POST -ContentType "application/json" -WebSession $empSess -Body "{`"policyId`":`"$pid_`"}"
  $pdf = Invoke-WebRequest -Uri "$Base/api/policies/$pid_/export?format=pdf" -WebSession $empSess -UseBasicParsing
  $docx = Invoke-WebRequest -Uri "$Base/api/policies/$pid_/export?format=docx" -WebSession $empSess -UseBasicParsing
  Write-Host "7_ACK_AND_EXPORTS: ackAt=$($ack.data.acknowledgedAt) pdf=$($pdf.StatusCode)/$($pdf.RawContentLength)B docx=$($docx.StatusCode)/$($docx.RawContentLength)B"

  # 8. Client & Employee Isolation (Direct URL protection)
  $cliToEmp = 0; $empToSales = 0
  $salesPol = ($empDraftCheck.data | Where-Object { $_.categoryGroup -eq "SALES" } | Select-Object -First 1).id
  try { Invoke-WebRequest -Uri "$Base/api/policies/$pid_/export" -WebSession $cliSess -UseBasicParsing } catch { $cliToEmp = $_.Exception.Response.StatusCode.value__ }
  $allAdmPols = Invoke-RestMethod -Uri "$Base/api/policies" -WebSession $admSess
  $sPolId = ($allAdmPols.data | Where-Object { $_.categoryGroup -eq "SALES" } | Select-Object -First 1).id
  try { Invoke-WebRequest -Uri "$Base/api/policies/$sPolId/export" -WebSession $empSess -UseBasicParsing } catch { $empToSales = $_.Exception.Response.StatusCode.value__ }
  Write-Host "8_CROSS_PORTAL_ISOLATION: cliToEmp=$cliToEmp empToSales=$empToSales"

  # 9. Agreement Visibility & Signed Lock
  $cCode = "QA-CNT-" + (Get-Random -Minimum 100 -Maximum 999)
  $cnt = Invoke-RestMethod -Uri "$Base/api/contracts" -Method POST -ContentType "application/json" -WebSession $admSess -Body "{`"contractCode`":`"$cCode`",`"title`":`"QA Signed Contract`",`"categoryGroup`":`"EMPLOYEE`",`"category`":`"NDA`",`"partyName`":`"QA Party`"}"
  $cid = $cnt.data.id
  Invoke-RestMethod -Uri "$Base/api/contracts/$cid/lifecycle" -Method PATCH -ContentType "application/json" -WebSession $admSess -Body '{"status":"SIGNED","eSignProvider":"INTERNAL_ESIGN"}' | Out-Null
  $signedLock = 0
  try { Invoke-RestMethod -Uri "$Base/api/contracts/$cid" -Method PATCH -ContentType "application/json" -WebSession $admSess -Body '{"title":"Tamper"}' } catch { $signedLock = $_.Exception.Response.StatusCode.value__ }
  $cliCntStatus = 0
  try { Invoke-RestMethod -Uri "$Base/api/contracts/$cid" -WebSession $cliSess } catch { $cliCntStatus = $_.Exception.Response.StatusCode.value__ }
  Write-Host "9_AGREEMENT_SIGNED_LOCK_AND_ISOLATION: signedLock=$signedLock cliBlocked=$cliCntStatus"

  # 10. Audit Logs Check
  $saData = Invoke-RestMethod -Uri "$Base/api/super-admin" -WebSession $saSess
  Write-Host "10_AUDIT_LOGS_RECORDED: count=$($saData.data.auditLogs.Count)"
} finally {
  Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
}
