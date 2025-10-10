Write-Host "🚀 Starting LinkUp Frontend Development Server..." -ForegroundColor Green
Write-Host "📁 Working directory: $PWD" -ForegroundColor Yellow

# Vérifier si npm est installé
try {
    $npmVersion = npm --version
    Write-Host "✅ npm version: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ npm not found. Please install Node.js and npm." -ForegroundColor Red
    exit 1
}

# Vérifier si le package.json existe
if (Test-Path "package.json") {
    Write-Host "✅ package.json found" -ForegroundColor Green
} else {
    Write-Host "❌ package.json not found. Are you in the right directory?" -ForegroundColor Red
    exit 1
}

# Installer les dépendances si nécessaire
if (-not (Test-Path "node_modules")) {
    Write-Host "📦 Installing dependencies..." -ForegroundColor Yellow
    npm install
}

# Démarrer le serveur
Write-Host "🚀 Starting development server..." -ForegroundColor Green
npm run dev
