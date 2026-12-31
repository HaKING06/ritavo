# Run from an authenticated checkout with PowerShell 7 and Wrangler 4.
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
if ((git branch --show-current) -ne 'main' -or (git status --porcelain)) { throw 'Use a clean main branch' }
git push origin main
if ($LASTEXITCODE) { throw 'Push failed' }
$head = git rev-parse HEAD
if ((git ls-remote origin refs/heads/main) -notmatch "^$head\s") { throw 'Unexpected remote revision' }
$stage = Join-Path ([IO.Path]::GetTempPath()) ("ritavo-" + [guid]::NewGuid())
New-Item -ItemType Directory -Path $stage | Out-Null
git archive --format=zip --output="$stage/site.zip" $head site
if ($LASTEXITCODE) { throw 'Archive failed' }
Expand-Archive -LiteralPath "$stage/site.zip" -DestinationPath $stage
Push-Location $stage
try {
  npx --yes wrangler@4.177.0 deploy --name ritavo --assets ./site --compatibility-date 2026-01-01 --message "GitHub $head"
  if ($LASTEXITCODE) { throw 'Cloudflare deployment failed' }
} finally { Pop-Location }
