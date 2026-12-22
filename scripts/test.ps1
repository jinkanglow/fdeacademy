#!/usr/bin/env pwsh
# Run unit tests and optionally e2e tests
Set-Location $PSScriptRoot\..

Write-Host "Running unit tests..." -ForegroundColor Cyan
npm run test
if ($LASTEXITCODE -ne 0) { Write-Host "Unit tests failed." -ForegroundColor Red; exit 1 }

if ($args -contains "--e2e") {
    Write-Host ""
    Write-Host "Running e2e tests..." -ForegroundColor Cyan
    npm run test:e2e
    if ($LASTEXITCODE -ne 0) { Write-Host "E2E tests failed." -ForegroundColor Red; exit 1 }
}

Write-Host "All tests passed." -ForegroundColor Green
