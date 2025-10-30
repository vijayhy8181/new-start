@echo off
echo ============================================================
echo GitHub Pages Setup for Photo Gallery
echo ============================================================
echo.
echo This script will help you deploy your gallery to GitHub Pages
echo.
echo Prerequisites:
echo   1. Git must be installed
echo   2. You need a GitHub account
echo.
pause
echo.
echo ============================================================
echo Step 1: Initializing Git Repository
echo ============================================================
git init
if errorlevel 1 (
    echo ERROR: Git is not installed or not in PATH
    echo Please install Git from: https://git-scm.com/download/win
    pause
    exit /b 1
)
echo.
echo ============================================================
echo Step 2: Adding files to Git
echo ============================================================
git add .
git commit -m "Initial commit: Photo gallery"
echo.
echo ============================================================
echo Step 3: Create GitHub Repository
echo ============================================================
echo.
echo Please follow these steps:
echo   1. Go to: https://github.com/new
echo   2. Repository name: photo-gallery
echo   3. Make it PUBLIC
echo   4. DO NOT initialize with README
echo   5. Click "Create repository"
echo.
echo Press any key when you've created the repository...
pause > nul
echo.
echo ============================================================
echo Step 4: Connect to GitHub
echo ============================================================
echo.
set /p username="Enter your GitHub username: "
echo.
echo Running: git remote add origin https://github.com/%username%/photo-gallery.git
git remote add origin https://github.com/%username%/photo-gallery.git
git branch -M main
echo.
echo ============================================================
echo Step 5: Push to GitHub
echo ============================================================
echo.
echo You may be asked to login to GitHub...
echo.
git push -u origin main
echo.
if errorlevel 1 (
    echo.
    echo ERROR: Push failed. This might be because:
    echo   - Wrong username
    echo   - Authentication failed
    echo   - Repository doesn't exist
    echo.
    echo Please check and try again manually.
    pause
    exit /b 1
)
echo.
echo ============================================================
echo SUCCESS! Your gallery is on GitHub!
echo ============================================================
echo.
echo Next steps:
echo   1. Go to: https://github.com/%username%/photo-gallery
echo   2. Click Settings ^> Pages
echo   3. Under Source, select: main branch, / (root)
echo   4. Click Save
echo.
echo Your gallery will be live at:
echo https://%username%.github.io/photo-gallery/
echo.
echo (Wait 1-2 minutes for deployment)
echo.
echo ============================================================
pause
