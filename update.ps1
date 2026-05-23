# ============================================================
# 🚀 GitHub Pages Auto Update Script (Clean + Tested)
# ============================================================

$projectPath = "E:\Portfolio"

Write-Host "📂 Switching to project folder: $projectPath" -ForegroundColor Cyan
Set-Location $projectPath

Write-Host "🧩 Adding all changes..." -ForegroundColor Yellow
git add .

$timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
$commitMessage = "Auto update on $timestamp"
Write-Host "📝 Commit message: $commitMessage" -ForegroundColor Green
git commit -m $commitMessage

Write-Host "☁️  Pushing changes to GitHub main branch..." -ForegroundColor Cyan
git push origin main

Write-Host "✅ Successfully pushed updates to GitHub!" -ForegroundColor Green
Start-Process "https://najeebullahr.github.io/"

Write-Host "------------------------------------------------------" -ForegroundColor DarkGray
Write-Host "🎉 Deployment Complete!" -ForegroundColor Green
Write-Host "💡 Tip: Press Ctrl + F5 in browser to refresh cache." -ForegroundColor Cyan
Write-Host "------------------------------------------------------" -ForegroundColor DarkGray
