# HENU OS Corporate Hub — Automated Database Backup Script
$ErrorActionPreference = "Stop"

$Timestamp = Get-Date -Format "yyyyMMdd_HHmmss"
$BackupDir = Join-Path $PSScriptRoot "..\backups"
$DbPath = Join-Path $PSScriptRoot "..\prisma\dev.db"

if (!(Test-Path $BackupDir)) {
    New-Item -ItemType Directory -Path $BackupDir | Out-Null
}

if (Test-Path $DbPath) {
    $Dest = Join-Path $BackupDir "henuos_hub_$Timestamp.db"
    Copy-Item -Path $DbPath -Destination $Dest
    $Hash = (Get-FileHash -Path $Dest -Algorithm SHA256).Hash
    "$Timestamp | $Dest | SHA256:$Hash" | Out-File -FilePath (Join-Path $BackupDir "backup_manifest.log") -Append
    Write-Host "Backup completed: $Dest (SHA256: $Hash)"
} else {
    Write-Warning "Database file not found at $DbPath"
}
