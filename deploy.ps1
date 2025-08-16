# Script de déploiement Kalantech Website
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "    Déploiement Kalantech Website" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Vérification des fichiers
Write-Host "1. Vérification des fichiers..." -ForegroundColor Yellow
$requiredFiles = @(
    "index.html",
    "css\custom-colors.css",
    "css\menu-styles.css",
    "css\owl-theme-override.css",
    "js\color-override.js"
)

$allFilesExist = $true
foreach ($file in $requiredFiles) {
    if (Test-Path $file) {
        Write-Host "✓ $file" -ForegroundColor Green
    } else {
        Write-Host "✗ $file - MANQUANT!" -ForegroundColor Red
        $allFilesExist = $false
    }
}

if (-not $allFilesExist) {
    Write-Host ""
    Write-Host "ERREUR: Certains fichiers requis sont manquants!" -ForegroundColor Red
    Read-Host "Appuyez sur Entrée pour continuer"
    exit 1
}

Write-Host ""
Write-Host "2. Test du serveur local..." -ForegroundColor Yellow
Write-Host "Démarrage du serveur Python sur http://localhost:8000" -ForegroundColor Green
Write-Host "Appuyez sur Ctrl+C pour arrêter le serveur" -ForegroundColor Yellow
Write-Host ""

try {
    python -m http.server 8000
} catch {
    Write-Host ""
    Write-Host "Python n'est pas installé ou n'est pas dans le PATH" -ForegroundColor Red
    Write-Host "Alternatives:" -ForegroundColor Yellow
    Write-Host "- Installez Python depuis https://python.org" -ForegroundColor White
    Write-Host "- Ou utilisez un autre serveur local" -ForegroundColor White
    Read-Host "Appuyez sur Entrée pour continuer"
}
