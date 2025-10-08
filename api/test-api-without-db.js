// Test de l'API sans base de données (mode développement)
const express = require('express');
const app = require('./src/app');

const PORT = 3001; // Port différent pour éviter les conflits

// Démarrer le serveur
const server = app.listen(PORT, () => {
    console.log(`🚀 API de test démarrée sur http://localhost:${PORT}`);
    console.log('📋 Endpoints disponibles:');
    console.log('  GET  /health');
    console.log('  POST /auth/signup');
    console.log('  POST /auth/login');
    console.log('  GET  /users/me');
    console.log('  GET  /companies');
    console.log('  GET  /jobs');
    console.log('  POST /jobs');
    console.log('  GET  /jobs/:id');
    console.log('  PUT  /jobs/:id');
    console.log('  DELETE /jobs/:id');
    console.log('  POST /jobs/:id/apply');
    console.log('  GET  /users/:id/applications');
    console.log('\n💡 Testez avec curl ou Postman !');
    console.log('💡 Exemple: curl http://localhost:3001/health');
});

// Gestion propre de l'arrêt
process.on('SIGINT', () => {
    console.log('\n🛑 Arrêt du serveur...');
    server.close(() => {
        console.log('✅ Serveur arrêté');
        process.exit(0);
    });
});
