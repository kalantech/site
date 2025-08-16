@echo off
echo ========================================
echo    Deploiement Kalantech Website
echo ========================================
echo.

echo 1. Verification des fichiers...
if not exist "index.html" (
    echo ERREUR: index.html introuvable!
    pause
    exit /b 1
)

if not exist "css\custom-colors.css" (
    echo ERREUR: custom-colors.css introuvable!
    pause
    exit /b 1
)

if not exist "css\menu-styles.css" (
    echo ERREUR: menu-styles.css introuvable!
    pause
    exit /b 1
)

echo ✓ Tous les fichiers sont presents
echo.

echo 2. Test du serveur local...
echo Demarrage du serveur Python sur http://localhost:8000
echo Appuyez sur Ctrl+C pour arreter le serveur
echo.
python -m http.server 8000

pause
