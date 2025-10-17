// Test complet de l'API Admin
const BASE_URL = 'http://localhost:3000';

async function test() {
    console.log('🧪 Test complet API Admin...\n');
    
    let adminToken = '';
    let userId1 = '';
    let userId2 = '';
    let companyId1 = '';
    let companyId2 = '';
    let jobId1 = '';
    let jobId2 = '';
    let jobId3 = '';
    let applicationId1 = '';
    let applicationId2 = '';
    
    try {
        // 1. Health check
        console.log('1. Health check...');
        const health = await fetch(`${BASE_URL}/health`);
        const healthData = await health.json();
        console.log('✅ Health:', healthData.status);
        
        // 2. Connexion admin
        console.log('\n2. Connexion admin...');
        const login = await fetch(`${BASE_URL}/auth/users/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'admin@test.com',
                password: 'admin123'
            })
        });
        
        const loginData = await login.json();
        if (loginData.token) {
            adminToken = loginData.token;
            console.log('✅ Connexion admin réussie');
        } else {
            console.log('❌ Erreur connexion:', loginData);
            return;
        }
        
        // 3. Dashboard admin
        console.log('\n3. Dashboard admin...');
        const dashboard = await fetch(`${BASE_URL}/admin/dashboard`, {
            headers: { 'Authorization': `Bearer ${adminToken}` }
        });
        
        if (dashboard.ok) {
            const dashboardData = await dashboard.json();
            console.log('✅ Dashboard accessible');
            console.log('📊 Stats disponibles:', Object.keys(dashboardData.data));
        } else {
            const error = await dashboard.json();
            console.log('❌ Erreur dashboard:', error);
        }
        
        // 4. Créer 2 utilisateurs
        console.log('\n4. Créer 2 utilisateurs...');
        const timestamp = Date.now();
        
        // Utilisateur 1
        const createUser1 = await fetch(`${BASE_URL}/admin/users`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${adminToken}`
            },
            body: JSON.stringify({
                email: `user1${timestamp}@test.com`,
                password: 'password123',
                firstname: 'John',
                lastname: 'Doe',
                role: 'user',
                phone: '0123456789'
            })
        });
        
        if (createUser1.ok) {
            const userData1 = await createUser1.json();
            userId1 = userData1.data.id_user;
            console.log('✅ Utilisateur 1 créé:', userData1.data.email);
        } else {
            const error = await createUser1.json();
            console.log('❌ Erreur création utilisateur 1:', error);
        }
        
        // Utilisateur 2
        const createUser2 = await fetch(`${BASE_URL}/admin/users`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${adminToken}`
            },
            body: JSON.stringify({
                email: `user2${timestamp}@test.com`,
                password: 'password123',
                firstname: 'Jane',
                lastname: 'Smith',
                role: 'user',
                phone: '0987654321'
            })
        });
        
        if (createUser2.ok) {
            const userData2 = await createUser2.json();
            userId2 = userData2.data.id_user;
            console.log('✅ Utilisateur 2 créé:', userData2.data.email);
        } else {
            const error = await createUser2.json();
            console.log('❌ Erreur création utilisateur 2:', error);
        }
        
        // 5. Modifier utilisateur 1 (nom, email, téléphone)
        if (userId1) {
            console.log('\n5. Modifier utilisateur 1...');
            const updateUser1 = await fetch(`${BASE_URL}/admin/users/${userId1}`, {
                method: 'PUT',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${adminToken}`
                },
                body: JSON.stringify({
                    firstname: 'John Updated',
                    lastname: 'Doe Updated',
                    email: `john.updated${timestamp}@test.com`,
                    phone: '0111111111'
                })
            });
            
            if (updateUser1.ok) {
                console.log('✅ Utilisateur 1 modifié');
            } else {
                const error = await updateUser1.json();
                console.log('❌ Erreur modification utilisateur 1:', error);
            }
        }
        
        // 6. Changer mot de passe utilisateur 1
        if (userId1) {
            console.log('\n6. Changer mot de passe utilisateur 1...');
            const changePassword = await fetch(`${BASE_URL}/admin/users/${userId1}/password`, {
                method: 'PUT',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${adminToken}`
                },
                body: JSON.stringify({
                    password: 'nouveau_mot_de_passe_123'
                })
            });
            
            if (changePassword.ok) {
                console.log('✅ Mot de passe utilisateur 1 changé');
            } else {
                const error = await changePassword.json();
                console.log('❌ Erreur changement mot de passe:', error);
            }
        }
        
        // 7. Créer 2 entreprises
        console.log('\n7. Créer 2 entreprises...');
        
        // Entreprise 1
        const createCompany1 = await fetch(`${BASE_URL}/admin/companies`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${adminToken}`
            },
            body: JSON.stringify({
                name: 'Tech Corp',
                description: 'Entreprise de technologie innovante',
                industry: 'Informatique',
                website: 'https://techcorp.com',
                size: '50-100',
                location: 'Paris',
                logo_url: 'https://example.com/logo1.png',
                password: 'password123',
                recruiter_mail: 'recruiter1@techcorp.com',
                recruiter_firstname: 'Marie',
                recruiter_lastname: 'Martin',
                recruiter_phone: '0123456789'
            })
        });
        
        if (createCompany1.ok) {
            const companyData1 = await createCompany1.json();
            companyId1 = companyData1.data.id_company;
            console.log('✅ Entreprise 1 créée:', companyData1.data.name);
        } else {
            const error = await createCompany1.json();
            console.log('❌ Erreur création entreprise 1:', error);
        }
        
        // Entreprise 2
        const createCompany2 = await fetch(`${BASE_URL}/admin/companies`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${adminToken}`
            },
            body: JSON.stringify({
                name: 'Digital Solutions',
                description: 'Solutions digitales pour entreprises',
                industry: 'Conseil',
                website: 'https://digitalsolutions.com',
                size: '20-50',
                location: 'Lyon',
                logo_url: 'https://example.com/logo2.png',
                password: 'password123',
                recruiter_mail: 'recruiter2@digitalsolutions.com',
                recruiter_firstname: 'Pierre',
                recruiter_lastname: 'Dupont',
                recruiter_phone: '0987654321'
            })
        });
        
        if (createCompany2.ok) {
            const companyData2 = await createCompany2.json();
            companyId2 = companyData2.data.id_company;
            console.log('✅ Entreprise 2 créée:', companyData2.data.name);
        } else {
            const error = await createCompany2.json();
            console.log('❌ Erreur création entreprise 2:', error);
        }
        
        // 8. Modifier entreprise 1
        if (companyId1) {
            console.log('\n8. Modifier entreprise 1...');
            const updateCompany1 = await fetch(`${BASE_URL}/admin/companies/${companyId1}`, {
                method: 'PUT',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${adminToken}`
                },
                body: JSON.stringify({
                    name: 'Tech Corp Updated',
                    description: 'Entreprise de technologie mise à jour',
                    industry: 'Intelligence Artificielle',
                    website: 'https://techcorp-updated.com',
                    size: '100-200',
                    location: 'Paris, France',
                    logo_url: 'https://example.com/logo1-updated.png'
                })
            });
            
            if (updateCompany1.ok) {
                console.log('✅ Entreprise 1 modifiée');
            } else {
                const error = await updateCompany1.json();
                console.log('❌ Erreur modification entreprise 1:', error);
            }
        }
        
        // 9. Supprimer entreprise 2
        if (companyId2) {
            console.log('\n9. Supprimer entreprise 2...');
            const deleteCompany2 = await fetch(`${BASE_URL}/admin/companies/${companyId2}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${adminToken}` }
            });
            
            if (deleteCompany2.ok) {
                console.log('✅ Entreprise 2 supprimée');
            } else {
                const error = await deleteCompany2.json();
                console.log('❌ Erreur suppression entreprise 2:', error);
            }
        }
        
        // 10. Créer 3 offres d'emploi
        console.log('\n10. Créer 3 offres d\'emploi...');
        
        // Offre 1
        if (companyId1) {
            const createJob1 = await fetch(`${BASE_URL}/admin/jobs`, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${adminToken}`
                },
                body: JSON.stringify({
                    title: 'Développeur Full Stack',
                    description: 'Développement d\'applications web modernes',
                    location: 'Paris',
                    contract_type: 'CDI',
                    salary_min: 45000,
                    salary_max: 60000,
                    remote: true,
                    experience: '3-5 ans',
                    industry: 'Informatique',
                    contract_duration: 'Permanent',
                    working_time: 'Temps plein',
                    formation_required: 'Bac+3',
                    id_company: companyId1
                })
            });
            
            if (createJob1.ok) {
                const jobData1 = await createJob1.json();
                jobId1 = jobData1.data.id_job_offer;
                console.log('✅ Offre 1 créée:', jobData1.data.title);
            } else {
                const error = await createJob1.json();
                console.log('❌ Erreur création offre 1:', error);
            }
        }
        
        // Offre 2
        if (companyId1) {
            const createJob2 = await fetch(`${BASE_URL}/admin/jobs`, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${adminToken}`
                },
                body: JSON.stringify({
                    title: 'Data Scientist',
                    description: 'Analyse de données et machine learning',
                    location: 'Paris',
                    contract_type: 'CDI',
                    salary_min: 50000,
                    salary_max: 70000,
                    remote: false,
                    experience: '2-4 ans',
                    industry: 'Data',
                    contract_duration: 'Permanent',
                    working_time: 'Temps plein',
                    formation_required: 'Bac+5',
                    id_company: companyId1
                })
            });
            
            if (createJob2.ok) {
                const jobData2 = await createJob2.json();
                jobId2 = jobData2.data.id_job_offer;
                console.log('✅ Offre 2 créée:', jobData2.data.title);
            } else {
                const error = await createJob2.json();
                console.log('❌ Erreur création offre 2:', error);
            }
        }
        
        // Offre 3
        if (companyId1) {
            const createJob3 = await fetch(`${BASE_URL}/admin/jobs`, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${adminToken}`
                },
                body: JSON.stringify({
                    title: 'DevOps Engineer',
                    description: 'Gestion de l\'infrastructure et déploiement',
                    location: 'Paris',
                    contract_type: 'CDI',
                    salary_min: 55000,
                    salary_max: 75000,
                    remote: true,
                    experience: '4-6 ans',
                    industry: 'Informatique',
                    contract_duration: 'Permanent',
                    working_time: 'Temps plein',
                    formation_required: 'Bac+3',
                    id_company: companyId1
                })
            });
            
            if (createJob3.ok) {
                const jobData3 = await createJob3.json();
                jobId3 = jobData3.data.id_job_offer;
                console.log('✅ Offre 3 créée:', jobData3.data.title);
            } else {
                const error = await createJob3.json();
                console.log('❌ Erreur création offre 3:', error);
            }
        }
        
        // 11. Supprimer offre 2
        if (jobId2) {
            console.log('\n11. Supprimer offre 2...');
            const deleteJob2 = await fetch(`${BASE_URL}/admin/jobs/${jobId2}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${adminToken}` }
            });
            
            if (deleteJob2.ok) {
                console.log('✅ Offre 2 supprimée');
            } else {
                const error = await deleteJob2.json();
                console.log('❌ Erreur suppression offre 2:', error);
            }
        }
        
        // 12. Modifier offre 3
        if (jobId3) {
            console.log('\n12. Modifier offre 3...');
            const updateJob3 = await fetch(`${BASE_URL}/admin/jobs/${jobId3}`, {
                method: 'PUT',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${adminToken}`
                },
                body: JSON.stringify({
                    title: 'Senior DevOps Engineer',
                    description: 'Gestion avancée de l\'infrastructure cloud',
                    location: 'Paris, France',
                    contract_type: 'CDI',
                    salary_min: 60000,
                    salary_max: 80000,
                    remote: true,
                    experience: '5-7 ans',
                    industry: 'Cloud Computing',
                    contract_duration: 'Permanent',
                    working_time: 'Temps plein',
                    formation_required: 'Bac+5'
                })
            });
            
            if (updateJob3.ok) {
                console.log('✅ Offre 3 modifiée');
            } else {
                const error = await updateJob3.json();
                console.log('❌ Erreur modification offre 3:', error);
            }
        }
        
        // 13. Créer 2 candidatures
        console.log('\n13. Créer 2 candidatures...');
        
        // Candidature 1
        if (userId1 && jobId1) {
            const createApplication1 = await fetch(`${BASE_URL}/admin/applications`, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${adminToken}`
                },
                body: JSON.stringify({
                    id_user: userId1,
                    id_job_offer: jobId1,
                    status: 'pending',
                    cover_letter: 'Lettre de motivation pour le poste de développeur',
                    cv_url: 'https://example.com/cv1.pdf'
                })
            });
            
            if (createApplication1.ok) {
                const applicationData1 = await createApplication1.json();
                applicationId1 = applicationData1.data.id_apply;
                console.log('✅ Candidature 1 créée');
            } else {
                const error = await createApplication1.json();
                console.log('❌ Erreur création candidature 1:', error);
            }
        }
        
        // Candidature 2
        if (userId2 && jobId3) {
            const createApplication2 = await fetch(`${BASE_URL}/admin/applications`, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${adminToken}`
                },
                body: JSON.stringify({
                    id_user: userId2,
                    id_job_offer: jobId3,
                    status: 'pending',
                    cover_letter: 'Lettre de motivation pour le poste DevOps',
                    cv_url: 'https://example.com/cv2.pdf'
                })
            });
            
            if (createApplication2.ok) {
                const applicationData2 = await createApplication2.json();
                applicationId2 = applicationData2.data.id_apply;
                console.log('✅ Candidature 2 créée');
            } else {
                const error = await createApplication2.json();
                console.log('❌ Erreur création candidature 2:', error);
            }
        }
        
        // 14. Modifier candidature 1
        if (applicationId1) {
            console.log('\n14. Modifier candidature 1...');
            const updateApplication1 = await fetch(`${BASE_URL}/admin/applications/${applicationId1}`, {
                method: 'PUT',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${adminToken}`
                },
                body: JSON.stringify({
                    status: 'accepted',
                    cover_letter: 'Lettre de motivation mise à jour',
                    cv_url: 'https://example.com/cv1-updated.pdf'
                })
            });
            
            if (updateApplication1.ok) {
                console.log('✅ Candidature 1 modifiée');
            } else {
                const error = await updateApplication1.json();
                console.log('❌ Erreur modification candidature 1:', error);
            }
        }
        
        // 15. Supprimer candidature 2
        if (applicationId2) {
            console.log('\n15. Supprimer candidature 2...');
            const deleteApplication2 = await fetch(`${BASE_URL}/admin/applications/${applicationId2}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${adminToken}` }
            });
            
            if (deleteApplication2.ok) {
                console.log('✅ Candidature 2 supprimée');
            } else {
                const error = await deleteApplication2.json();
                console.log('❌ Erreur suppression candidature 2:', error);
            }
        }
        
        // 16. Supprimer utilisateur 2
        if (userId2) {
            console.log('\n16. Supprimer utilisateur 2...');
            const deleteUser2 = await fetch(`${BASE_URL}/admin/users/${userId2}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${adminToken}` }
            });
            
            if (deleteUser2.ok) {
                console.log('✅ Utilisateur 2 supprimé');
            } else {
                const error = await deleteUser2.json();
                console.log('❌ Erreur suppression utilisateur 2:', error);
            }
        }
        
        // 17. Stats des utilisateurs
        console.log('\n17. Stats des utilisateurs...');
        const statsUsers = await fetch(`${BASE_URL}/admin/stats/users`, {
            headers: { 'Authorization': `Bearer ${adminToken}` }
        });
        
        if (statsUsers.ok) {
            const statsUsersData = await statsUsers.json();
            console.log('✅ Stats utilisateurs:', statsUsersData.data);
        } else {
            console.log('❌ Erreur stats utilisateurs');
        }
        
        // 18. Stats des entreprises
        console.log('\n18. Stats des entreprises...');
        const statsCompanies = await fetch(`${BASE_URL}/admin/stats/companies`, {
            headers: { 'Authorization': `Bearer ${adminToken}` }
        });
        
        if (statsCompanies.ok) {
            const statsCompaniesData = await statsCompanies.json();
            console.log('✅ Stats entreprises:', statsCompaniesData.data);
        } else {
            console.log('❌ Erreur stats entreprises');
        }
        
        // 19. Stats des offres
        console.log('\n19. Stats des offres...');
        const statsJobs = await fetch(`${BASE_URL}/admin/stats/jobs`, {
            headers: { 'Authorization': `Bearer ${adminToken}` }
        });
        
        if (statsJobs.ok) {
            const statsJobsData = await statsJobs.json();
            console.log('✅ Stats offres:', statsJobsData.data);
        } else {
            console.log('❌ Erreur stats offres');
        }
        
        // 20. Stats des candidatures
        console.log('\n20. Stats des candidatures...');
        const statsApplications = await fetch(`${BASE_URL}/admin/stats/applications`, {
            headers: { 'Authorization': `Bearer ${adminToken}` }
        });
        
        if (statsApplications.ok) {
            const statsApplicationsData = await statsApplications.json();
            console.log('✅ Stats candidatures:', statsApplicationsData.data);
        } else {
            console.log('❌ Erreur stats candidatures');
        }
        
        // 21. Stats des dernières 24h
        console.log('\n21. Stats des dernières 24h...');
        const statsActivity = await fetch(`${BASE_URL}/admin/stats/activity`, {
            headers: { 'Authorization': `Bearer ${adminToken}` }
        });
        
        if (statsActivity.ok) {
            const statsActivityData = await statsActivity.json();
            console.log('✅ Stats activité 24h:', statsActivityData.data);
        } else {
            console.log('❌ Erreur stats activité');
        }
        
        // 22. Stats globales finales
        console.log('\n22. Stats globales finales...');
        const statsGlobal = await fetch(`${BASE_URL}/stats/global`);
        
        if (statsGlobal.ok) {
            const statsGlobalData = await statsGlobal.json();
            console.log('✅ Stats globales finales:', statsGlobalData.data);
        } else {
            console.log('❌ Erreur stats globales');
        }
        
        // 23. Test de l'heure de publication des offres
        console.log('\n23. Test de l\'heure de publication des offres...');
        
        // Récupérer toutes les offres pour vérifier les dates
        const allJobs = await fetch(`${BASE_URL}/jobs`);
        if (allJobs.ok) {
            const jobsData = await allJobs.json();
            console.log('✅ Récupération des offres réussie');
            console.log('📊 Structure de la réponse:', Object.keys(jobsData));
            
            // L'endpoint /jobs retourne directement { items, page, limit, total }
            const jobs = jobsData.items || jobsData.data || jobsData;
            
            if (jobs && jobs.length > 0) {
                console.log('📅 Analyse des dates de publication:');
                jobs.forEach((job, index) => {
                    console.log(`\nOffre ${index + 1}:`);
                    console.log(`  - Titre: ${job.title}`);
                    console.log(`  - ID: ${job.id_job_offer}`);
                    console.log(`  - Date de publication: ${job.published_at}`);
                    console.log(`  - Temps écoulé: ${job.timeAgo || 'Non calculé'}`);
                    
                    // Vérifier si published_at est présent
                    if (!job.published_at) {
                        console.log('  - ⚠️  Aucune date de publication trouvée');
                    }
                });
            } else {
                console.log('❌ Aucune offre trouvée dans la réponse');
                console.log('📊 Contenu de la réponse:', JSON.stringify(jobsData, null, 2));
            }
        } else {
            console.log('❌ Erreur récupération des offres');
        }
        
        // 24. Test spécifique d'une offre avec timeAgo
        if (jobId1) {
            console.log('\n24. Test détaillé de l\'offre 1...');
            const jobDetail = await fetch(`${BASE_URL}/jobs/${jobId1}`);
            if (jobDetail.ok) {
                const jobData = await jobDetail.json();
                console.log('✅ Détails de l\'offre récupérés');
                console.log('📊 Données de l\'offre:');
                console.log(`  - Titre: ${jobData.data.title}`);
                console.log(`  - Date de publication: ${jobData.data.published_at}`);
                console.log(`  - TimeAgo: ${jobData.data.timeAgo}`);
                console.log(`  - Tous les champs:`, Object.keys(jobData.data));
            } else {
                console.log('❌ Erreur récupération détails offre');
            }
        }
        
        // 25. Statistiques détaillées complètes
        console.log('\n25. Statistiques détaillées complètes...');
        
        let globalData = null;
        let companyData = null;
        
        // Statistiques globales
        console.log('\n📊 Statistiques globales:');
        const globalStats = await fetch(`${BASE_URL}/stats/global`);
        if (globalStats.ok) {
            globalData = await globalStats.json();
            console.log('✅ Stats globales récupérées');
            console.log(`  - Nombre total d'entreprises: ${globalData.data.totalCompanies}`);
            console.log(`  - Nombre total d'offres: ${globalData.data.totalJobs}`);
            console.log(`  - Nombre total de candidatures: ${globalData.data.totalApplications}`);
            console.log(`  - Nombre total d'utilisateurs: ${globalData.data.totalUsers}`);
        } else {
            console.log('❌ Erreur stats globales');
        }

        // Statistiques par entreprise
        console.log('\n🏢 Statistiques par entreprise:');
        const companyStats = await fetch(`${BASE_URL}/stats/companies`);
        if (companyStats.ok) {
            companyData = await companyStats.json();
            console.log('✅ Stats entreprises récupérées');
            console.log(`  - Nombre d'entreprises avec offres: ${companyData.data.length}`);
            
            // Calculer le total des offres par entreprise
            let totalJobsByCompanies = 0;
            console.log('\n📋 Détail par entreprise:');
            companyData.data.forEach((company, index) => {
                console.log(`\n  ${index + 1}. ${company.name}`);
                console.log(`     - ID: ${company.id_company}`);
                console.log(`     - Industrie: ${company.industry}`);
                console.log(`     - Nombre d'offres: ${company.totalJobs}`);
                console.log(`     - Nombre de candidatures: ${company.totalApplications}`);
                totalJobsByCompanies += company.totalJobs;
            });
            console.log(`\n📊 Total des offres par entreprises: ${totalJobsByCompanies}`);
        } else {
            console.log('❌ Erreur stats entreprises');
        }

        // Statistiques par industrie
        console.log('\n🏭 Statistiques par industrie:');
        const industryStats = await fetch(`${BASE_URL}/stats/industries`);
        if (industryStats.ok) {
            const industryData = await industryStats.json();
            console.log('✅ Stats industries récupérées');
            console.log('📊 Répartition par industrie:', industryData.data);
        } else {
            console.log('❌ Erreur stats industries');
        }

        // Statistiques des candidatures
        console.log('\n📝 Statistiques des candidatures:');
        const applicationStats = await fetch(`${BASE_URL}/stats/applications/status`);
        if (applicationStats.ok) {
            const applicationData = await applicationStats.json();
            console.log('✅ Stats candidatures récupérées');
            console.log('📊 Répartition par statut:', applicationData.data);
        } else {
            console.log('❌ Erreur stats candidatures');
        }

        // Résumé final détaillé
        console.log('\n📋 RÉSUMÉ FINAL DES STATISTIQUES:');
        console.log('=====================================');
        console.log(`🏢 Nombre total d'entreprises: ${globalData?.data?.totalCompanies || 'N/A'}`);
        console.log(`👥 Nombre d'utilisateurs: ${globalData?.data?.totalUsers || 'N/A'}`);
        console.log(`💼 Nombre total d'offres: ${globalData?.data?.totalJobs || 'N/A'}`);
        console.log(`📝 Nombre total de candidatures: ${globalData?.data?.totalApplications || 'N/A'}`);
        
        // Calculer les entreprises avec et sans offres
        const totalCompanies = globalData?.data?.totalCompanies || 0;
        const companiesWithJobs = companyData?.data?.filter(company => company.totalJobs > 0).length || 0;
        const companiesWithoutJobs = totalCompanies - companiesWithJobs;
        
        console.log(`\n📊 ANALYSE DES ENTREPRISES:`);
        console.log(`   - Entreprises totales: ${totalCompanies}`);
        console.log(`   - Entreprises avec offres: ${companiesWithJobs}`);
        console.log(`   - Entreprises sans offres: ${companiesWithoutJobs}`);
        
        // Afficher le détail de chaque entreprise
        if (companyData?.data && companyData.data.length > 0) {
            console.log(`\n🏢 DÉTAIL PAR ENTREPRISE:`);
            console.log('=====================================');
            
            // Trier par nombre d'offres (décroissant)
            const sortedCompanies = companyData.data.sort((a, b) => b.totalJobs - a.totalJobs);
            
            sortedCompanies.forEach((company, index) => {
                const status = company.totalJobs > 0 ? '✅' : '❌';
                console.log(`${index + 1}. ${status} ${company.name}`);
                console.log(`   - ID: ${company.id_company}`);
                console.log(`   - Industrie: ${company.industry || 'Non spécifiée'}`);
                console.log(`   - Nombre d'offres: ${company.totalJobs}`);
                console.log(`   - Candidatures reçues: ${company.totalApplications}`);
                console.log(`   - Créée le: ${company.created_at}`);
                console.log('');
            });
            
            // Statistiques supplémentaires
            const totalJobsFromCompanies = sortedCompanies.reduce((sum, company) => sum + company.totalJobs, 0);
            const averageJobsPerCompany = companiesWithJobs > 0 ? (totalJobsFromCompanies / companiesWithJobs).toFixed(1) : 0;
            
            console.log(`📈 STATISTIQUES SUPPLÉMENTAIRES:`);
            console.log(`   - Total d'offres réparties: ${totalJobsFromCompanies}`);
            console.log(`   - Moyenne d'offres par entreprise active: ${averageJobsPerCompany}`);
            console.log(`   - Taux d'activité: ${totalCompanies > 0 ? ((companiesWithJobs / totalCompanies) * 100).toFixed(1) : 0}%`);
        }
        
        console.log('=====================================');

        console.log('\n🎉 Test complet terminé !');
        
    } catch (error) {
        console.error('❌ Erreur générale:', error.message);
    }
}

test();