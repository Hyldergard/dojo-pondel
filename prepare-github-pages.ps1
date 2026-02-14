# Script PowerShell untuk menyiapkan GitHub Pages
# Jalankan: .\prepare-github-pages.ps1

Write-Host "🔧 Menyiapkan files untuk GitHub Pages..." -ForegroundColor Cyan

# Buat folder github-pages
if (Test-Path "github-pages") {
    Remove-Item "github-pages" -Recurse -Force
}
New-Item -ItemType Directory -Path "github-pages" | Out-Null

Write-Host "📋 Mengcopy files..." -ForegroundColor Yellow
Copy-Item "public\*" "github-pages\" -Recurse -Force

Write-Host "📝 Mengupdate path di HTML files..." -ForegroundColor Yellow

# Function untuk replace path
function Replace-PathInFile {
    param(
        [string]$FilePath,
        [string]$OldPath,
        [string]$NewPath
    )
    
    $content = Get-Content -Path $FilePath -Raw
    $content = $content -replace [regex]::Escape($OldPath), $NewPath
    Set-Content -Path $FilePath -Value $content
}

# Update semua .html files
Get-ChildItem "github-pages\*.html" | ForEach-Object {
    Replace-PathInFile $_.FullName "../src/" "src/"
    Write-Host "✏️  Updated: $($_.Name)"
}

Write-Host "📁 Mengcopy folder src, config, docs..." -ForegroundColor Yellow
Copy-Item "src\" "github-pages\src\" -Recurse -Force
Copy-Item "config\" "github-pages\config\" -Recurse -Force
Copy-Item "docs\" "github-pages\docs\" -Recurse -Force

Write-Host ""
Write-Host "✅ Siap untuk di-push ke GitHub!" -ForegroundColor Green
Write-Host ""
Write-Host "📌 Langkah selanjutnya:" -ForegroundColor Cyan
Write-Host "1. cd github-pages"
Write-Host "2. git init"
Write-Host "3. git add ."
Write-Host "4. git commit -m 'Initial commit - Dojo Pondsel'"
Write-Host "5. git branch -M main"
Write-Host "6. git remote add origin https://github.com/USERNAME/dojo-pondsel.git"
Write-Host "7. git push -u origin main"
Write-Host ""
Write-Host "Ganti USERNAME dengan username GitHub Anda!" -ForegroundColor Yellow
