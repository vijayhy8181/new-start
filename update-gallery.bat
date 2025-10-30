@echo off
echo ============================================================
echo Updating Photo Gallery
echo ============================================================
echo.
echo This will push your changes to GitHub Pages
echo.
echo Make sure you have:
echo   1. Added new photos to this folder
echo   2. Updated gallery.js with new filenames
echo.
pause
echo.
echo Adding files...
git add .
echo.
echo Committing changes...
git commit -m "Update gallery with new photos - %date% %time%"
echo.
echo Pushing to GitHub...
git push
echo.
if errorlevel 1 (
    echo ERROR: Push failed!
    echo Please check your internet connection and GitHub credentials.
    pause
    exit /b 1
)
echo.
echo ============================================================
echo SUCCESS! Gallery updated!
echo ============================================================
echo.
echo Your changes will be live in 1-2 minutes at:
echo https://YOUR-USERNAME.github.io/photo-gallery/
echo.
echo ============================================================
pause
