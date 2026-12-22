#!/usr/bin/env pwsh
# Start the Astro dev server with hot reload
Write-Host "Starting dev server at http://localhost:4321 ..." -ForegroundColor Cyan
Set-Location $PSScriptRoot\..
npm run dev
