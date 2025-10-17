#!/bin/bash
echo "🔍 Test de connexion au backend..."

# Test 1: Vérifier si le backend répond
echo "1️⃣ Test de santé du backend..."
if curl -s http://localhost:3000/health > /dev/null; then
    echo "✅ Backend accessible"
else
    echo "❌ Backend non accessible"
    echo "   → Vérifiez que le backend est démarré: npm start"
    exit 1
fi

# Test 2: Vérifier l'endpoint des emplois sauvegardés
echo "2️⃣ Test de l'endpoint /saved-jobs..."
response=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/saved-jobs)
if [ "$response" = "401" ]; then
    echo "✅ Endpoint protégé correctement (401 Unauthorized)"
elif [ "$response" = "200" ]; then
    echo "✅ Endpoint accessible"
else
    echo "⚠️  Status inattendu: $response"
fi

echo "🎉 Tests terminés !"
