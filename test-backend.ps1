Write-Host "🔍 Test de connexion au backend..." -ForegroundColor Cyan

# Test 1: Vérifier si le backend répond
Write-Host "1️⃣ Test de santé du backend..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000/health" -UseBasicParsing -TimeoutSec 5
    if ($response.StatusCode -eq 200) {
        Write-Host "✅ Backend accessible" -ForegroundColor Green
    } else {
        Write-Host "⚠️  Backend répond avec le status: $($response.StatusCode)" -ForegroundColor Yellow
    }
} catch {
    Write-Host "❌ Backend non accessible" -ForegroundColor Red
    Write-Host "   → Vérifiez que le backend est démarré: npm start" -ForegroundColor Yellow
    Write-Host "   → Erreur: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}

# Test 2: Vérifier l'endpoint des emplois sauvegardés
Write-Host "2️⃣ Test de l'endpoint /saved-jobs..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000/saved-jobs" -UseBasicParsing -TimeoutSec 5
    Write-Host "✅ Endpoint accessible (Status: $($response.StatusCode))" -ForegroundColor Green
} catch {
    if ($_.Exception.Response.StatusCode -eq 401) {
        Write-Host "✅ Endpoint protégé correctement (401 Unauthorized)" -ForegroundColor Green
    } else {
        Write-Host "⚠️  Status inattendu: $($_.Exception.Response.StatusCode)" -ForegroundColor Yellow
    }
}

Write-Host "🎉 Tests terminés !" -ForegroundColor Green
