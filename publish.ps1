# Cloudflare Workers Builds publishes main. Do not deploy a second time locally.
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
if ((git branch --show-current) -ne 'main' -or (git status --porcelain)) { throw 'Use a clean main branch' }
git push origin main
if ($LASTEXITCODE) { throw 'Push failed' }
Write-Host "Check the Workers Builds status on GitHub for $(git rev-parse HEAD)."
