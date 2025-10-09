const http = require('http');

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

async function createSampleData() {
    console.log('🚀 Création de données d\'exemple...\n');
    
    try {
        // 1. Se connecter
        console.log('1. Connexion...');
        const login = await makeRequest('POST', '/auth/login', {
            email: 'admin@example.com',
            password: 'admin123'
        });
        
        if (login.status !== 200) {
            console.log('❌ Échec de la connexion');
            return;
        }
        
        const token = login.data.token;
        console.log('✅ Connecté avec succès');
        
        // 2. Créer une entreprise
        console.log('\n2. Création d\'une entreprise...');
        const timestamp = Date.now();
        const company = await makeRequest('POST', '/companies', {
            name: `TechCorp-${timestamp}`,
            description: 'Entreprise spécialisée dans le développement web',
            location: 'Paris',
            website: 'https://techcorp.com',
            size: '50-200 employés'
        }, token);
        
        if (company.status === 201) {
            console.log('✅ Entreprise créée:', company.data.name);
            const companyId = company.data.id_company;
            
            // 3. Créer une offre d'emploi
            console.log('\n3. Création d\'une offre d\'emploi...');
            const job = await makeRequest('POST', '/jobs', {
                title: `Développeur Full Stack - ${timestamp}`,
                description: 'Recherche développeur expérimenté en React et Node.js. Mission : développement d\'applications web modernes.',
                location: 'Paris',
                contractType: 'CDI',
                salary: 45000,
                id_company: companyId
            }, token);
            
            if (job.status === 201) {
                console.log('✅ Offre créée:', job.data.data.title);
                const jobId = job.data.data.id_job_offer;
                
                // 4. Créer une candidature
                console.log('\n4. Création d\'une candidature...');
                const application = await makeRequest('POST', '/applications', {
                    id_job_offer: jobId,
                    message: 'Je suis très intéressé par ce poste. J\'ai 3 ans d\'expérience en développement web.'
                }, token);
                
                if (application.status === 201) {
                    console.log('✅ Candidature créée');
                } else {
                    console.log('❌ Échec de la candidature:', application.data);
                }
            } else {
                console.log('❌ Échec de l\'offre:', job.data);
            }
        } else {
            console.log('❌ Échec de l\'entreprise:', company.data);
        }
        
        // 5. Afficher les données créées
        console.log('\n5. Vérification des données...');
        
        const companies = await makeRequest('GET', '/companies', null, token);
        console.log('📊 Entreprises:', companies.data.items?.length || 0);
        
        const jobs = await makeRequest('GET', '/jobs', null, token);
        console.log('📊 Offres:', jobs.data.items?.length || 0);
        
        const applications = await makeRequest('GET', '/applications/my', null, token);
        console.log('📊 Candidatures:', applications.data.length || 0);
        
        console.log('\n🎉 Données d\'exemple créées avec succès !');
        
    } catch (error) {
        console.error('❌ Erreur:', error.message);
    }
}

// Attendre un peu que le serveur soit prêt
setTimeout(createSampleData, 1000);
