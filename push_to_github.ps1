# PowerShell script to push MuscleBlaze project to GitHub
Write-Host "Setting up Git repository for MuscleBlaze E-Commerce website..." -ForegroundColor Green
Write-Host ""

# Configure Git user (you may need to update these with your actual details)
Write-Host "Configuring Git user..." -ForegroundColor Yellow
& "C:\Program Files\Git\bin\git.exe" config --global user.name "Your Name"
& "C:\Program Files\Git\bin\git.exe" config --global user.email "your.email@example.com"

Write-Host "Adding all files to Git..." -ForegroundColor Yellow
& "C:\Program Files\Git\bin\git.exe" add .

Write-Host "Committing changes..." -ForegroundColor Yellow
& "C:\Program Files\Git\bin\git.exe" commit -m "Initial commit: MuscleBlaze E-Commerce website"

Write-Host "Pushing to GitHub..." -ForegroundColor Yellow
& "C:\Program Files\Git\bin\git.exe" push -u origin main

Write-Host ""
Write-Host "Done! Your code has been pushed to GitHub." -ForegroundColor Green
Write-Host "Repository: https://github.com/lokeshmasram/E-Commerce-website" -ForegroundColor Cyan
Read-Host "Press Enter to continue" 