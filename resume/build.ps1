# Rebuild Resume.pdf from resume.html using headless Chrome.
# Usage (from the repo root):  powershell -File resume/build.ps1
$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$html = (Resolve-Path (Join-Path $PSScriptRoot "resume.html")).Path -replace '\\', '/'
$out = Join-Path $root "Resume.pdf"

$chrome = @(
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1

if (-not $chrome) { throw "Chrome or Edge not found. Install one or set the path manually." }

& $chrome --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=3000 --print-to-pdf="$out" "file:///$html"
Write-Host "Wrote $out"
