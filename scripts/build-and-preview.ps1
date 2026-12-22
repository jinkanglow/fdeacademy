#!/usr/bin/env pwsh
# Build the production site and preview it locally
Set-Location $PSScriptRoot\..

Write-Host "Building production site..." -ForegroundColor Cyan
npm run build
if ($LASTEXITCODE -ne 0) { Write-Host "Build failed." -ForegroundColor Red; exit 1 }

Write-Host ""
Write-Host "Previewing production build at http://localhost:4321 ..." -ForegroundColor Cyan
npm run preview
