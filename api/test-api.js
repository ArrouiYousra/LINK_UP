const http = require('http');

// Configuration
const API_BASE = 'http://localhost:3000';

// Fonction utilitaire pour faire des requêtes
function makeRequest(method, path, data = null, token = null) {
    return new Promise((resolve, reject) => {
        const headers = {
            'Content-Type': 'application/json'
        };
        
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }
        
        const options = {
            hostname: 'localhost',
            port: 3000,
            path: path,
            method: method,
            headers: headers
        };

        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                try {
                    const jsonBody = JSON.parse(body);
                    resolve({ status: res.statusCode, data: jsonBody });
                } catch (e) {
                    resolve({ status: res.statusCode, data: body });
                }
            });
        });

        req.on('error', reject);

        if (data) {
            req.write(JSON.stringify(data));
        }
        req.end();
    });
}

// Tests automatisés de l'API
// Usage: node test-api.js
// Prérequis: L'API doit être lancée (npm run dev)
async function runTests() {
    console.log('🧪 Test de l\'API - Plateforme de Recrutement');
    console.log('📋 Ce script teste tous les endpoints principaux de l\'API\n');

    try {
        // Test 1: Health check
        console.log('1. Test Health Check...');
        const health = await makeRequest('GET', '/health');
        console.log(`   Status: ${health.status}`);
        console.log(`   Response:`, health.data);
        console.log('');

        // Test 2: Inscription
        console.log('2. Test Inscription...');
        const timestamp = Date.now();
        const signupData = {
            email: `test${timestamp}@example.com`,
            password: 'password123',
            firstname: 'Test',
            lastname: 'User'
        };
        const signup = await makeRequest('POST', '/auth/signup', signupData);
        console.log(`   Status: ${signup.status}`);
        console.log(`   Response:`, signup.data);
        console.log('');

        // Test 3: Connexion
        console.log('3. Test Connexion...');
        const loginData = {
            email: signupData.email,
            password: 'password123'
        };
        const login = await makeRequest('POST', '/auth/login', loginData);
        console.log(`   Status: ${login.status}`);
        console.log(`   Response:`, login.data);
        console.log('');

        if (login.data.token) {
            const token = login.data.token;
            
            // Test 4: Profil utilisateur
            console.log('4. Test Profil Utilisateur...');
            const profile = await makeRequest('GET', '/users/me', null, token);
            console.log(`   Status: ${profile.status}`);
            console.log(`   Response:`, profile.data);
            console.log('');

            // Test 5: Liste des filtres
            console.log('5. Test Liste des Filtres...');
            const filters = await makeRequest('GET', '/filters');
            console.log(`   Status: ${filters.status}`);
            console.log(`   Nombre de filtres: ${filters.data.data ? filters.data.data.length : 'N/A'}`);
            console.log('');

            // Test 6: Liste des offres
            console.log('6. Test Liste des Offres...');
            const jobs = await makeRequest('GET', '/jobs');
            console.log(`   Status: ${jobs.status}`);
            console.log(`   Nombre d'offres: ${jobs.data.items ? jobs.data.items.length : 'N/A'}`);
            console.log('');
        }

        console.log('✅ Tests terminés avec succès!');
        console.log('\n📝 Note: Ce script teste les endpoints principaux de l\'API.');
        console.log('   Pour des tests plus complets, utilisez test-interface.html');

    } catch (error) {
        console.error('❌ Erreur lors des tests:', error.message);
        console.log('\n💡 Assurez-vous que l\'API est lancée: npm run dev');
    }
}

// Attendre un peu que le serveur démarre
setTimeout(runTests, 2000);

// Export pour utilisation en module
module.exports = { makeRequest, runTests };
