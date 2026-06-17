# Auto deploy to GitHub Pages
# Usage:
#   $env:GITHUB_TOKEN = "ghp_xxx"
#   .\scripts\deploy-github.ps1

$ErrorActionPreference = "Stop"

$RepoName = "worldcup-quiz"
$ProjectRoot = Split-Path -Parent $PSScriptRoot
Set-Location $ProjectRoot

if (-not $env:GITHUB_TOKEN) {
    Write-Host "ERROR: Set GITHUB_TOKEN first." -ForegroundColor Red
    exit 1
}

$Headers = @{
    Authorization = "Bearer $env:GITHUB_TOKEN"
    Accept = "application/vnd.github+json"
    "X-GitHub-Api-Version" = "2022-11-28"
}

Write-Host ">> Fetching GitHub user..." -ForegroundColor Cyan
$User = Invoke-RestMethod -Uri "https://api.github.com/user" -Headers $Headers
$Owner = $User.login
Write-Host "   User: $Owner"

Write-Host ">> Checking repository..." -ForegroundColor Cyan
$RepoUrl = "https://api.github.com/repos/$Owner/$RepoName"
$RepoExists = $false
try {
    Invoke-RestMethod -Uri $RepoUrl -Headers $Headers | Out-Null
    $RepoExists = $true
    Write-Host "   Repository already exists"
} catch {
    $status = $_.Exception.Response.StatusCode.value__
    if ($status -ne 404) { throw }
}

if (-not $RepoExists) {
    Write-Host ">> Creating repository $Owner/$RepoName ..." -ForegroundColor Cyan
    $Body = @{
        name = $RepoName
        description = "World Cup fan DNA quiz H5"
        private = $false
        auto_init = $false
    } | ConvertTo-Json
    Invoke-RestMethod -Method Post -Uri "https://api.github.com/user/repos" -Headers $Headers -Body $Body -ContentType "application/json" | Out-Null
    Write-Host "   Created"
    Start-Sleep -Seconds 2
}

Write-Host ">> Pushing code..." -ForegroundColor Cyan
$RemoteUrl = "https://x-access-token:$($env:GITHUB_TOKEN)@github.com/$Owner/$RepoName.git"

git remote remove origin 2>$null
git remote add origin $RemoteUrl

git add DEPLOY.md scripts/deploy-github.ps1 package.json 2>$null
git diff --cached --quiet
if ($LASTEXITCODE -ne 0) {
    git commit -m "Add GitHub deploy script"
}

git push -u origin main
if ($LASTEXITCODE -ne 0) { throw "git push failed" }

git remote set-url origin "https://github.com/$Owner/$RepoName.git"

Write-Host ">> Configuring GitHub Pages..." -ForegroundColor Cyan
try {
    $PagesBody = @{ build_type = "workflow" } | ConvertTo-Json
    Invoke-RestMethod -Method Put -Uri "https://api.github.com/repos/$Owner/$RepoName/pages" -Headers $Headers -Body $PagesBody -ContentType "application/json" | Out-Null
    Write-Host "   Pages configured"
} catch {
    Write-Host "   Pages API skipped (may already be enabled)" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host " Done!" -ForegroundColor Green
Write-Host " Repo: https://github.com/$Owner/$RepoName" -ForegroundColor Green
Write-Host " Site: https://$Owner.github.io/$RepoName/" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
