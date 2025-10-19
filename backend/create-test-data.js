/**
 * Script pour créer des données de test pour les candidatures récentes
 */

import dotenv from "dotenv";
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function createTestData() {
  console.log("🔧 Création de données de test...");
  
  try {
    // 1. Vérifier les entreprises
    const { data: companies, error: companiesError } = await supabase
      .from('company')
      .select('id_company, name, recruiter_mail')
      .limit(1);

    if (companiesError) {
      console.error("❌ Erreur entreprises:", companiesError);
      return;
    }

    if (!companies || companies.length === 0) {
      console.log("⚠️  Aucune entreprise trouvée");
      return;
    }

    const company = companies[0];
    console.log(`🏢 Entreprise: ${company.name} (ID: ${company.id_company})`);

    // 2. Vérifier les offres
    const { data: jobs, error: jobsError } = await supabase
      .from('job_offer')
      .select('id_job_offer, title')
      .eq('id_company', company.id_company);

    if (jobsError) {
      console.error("❌ Erreur offres:", jobsError);
      return;
    }

    if (!jobs || jobs.length === 0) {
      console.log("⚠️  Aucune offre trouvée pour cette entreprise");
      return;
    }

    console.log(`📋 Offres trouvées: ${jobs.length}`);
    const jobId = jobs[0].id_job_offer;

    // 3. Vérifier les utilisateurs
    const { data: users, error: usersError } = await supabase
      .from('user_')
      .select('id_user, firstname, lastname, email')
      .limit(5);

    if (usersError) {
      console.error("❌ Erreur utilisateurs:", usersError);
      return;
    }

    if (!users || users.length === 0) {
      console.log("⚠️  Aucun utilisateur trouvé");
      return;
    }

    console.log(`👥 Utilisateurs trouvés: ${users.length}`);

    // 4. Vérifier les candidatures existantes
    const { data: existingApps, error: appsError } = await supabase
      .from('apply')
      .select('id_user, id_job_offer')
      .eq('id_job_offer', jobId);

    if (appsError) {
      console.error("❌ Erreur candidatures:", appsError);
      return;
    }

    console.log(`📝 Candidatures existantes: ${existingApps.length}`);

    // 5. Créer des candidatures de test récentes
    const testApplications = [];
    const now = new Date();
    
    for (let i = 0; i < Math.min(3, users.length); i++) {
      const user = users[i];
      
      // Vérifier si cette candidature existe déjà
      const exists = existingApps.some(app => 
        app.id_user === user.id_user && app.id_job_offer === jobId
      );
      
      if (!exists) {
        // Créer des dates récentes (dernières 3 jours)
        const applicationDate = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
        
        testApplications.push({
          id_user: user.id_user,
          id_job_offer: jobId,
          status: i === 0 ? 'pending' : i === 1 ? 'interview' : 'accepted',
          application_date: applicationDate.toISOString()
        });
      }
    }

    if (testApplications.length === 0) {
      console.log("✅ Toutes les candidatures de test existent déjà");
      return;
    }

    // 6. Insérer les candidatures
    const { data: newApps, error: insertError } = await supabase
      .from('apply')
      .insert(testApplications)
      .select();

    if (insertError) {
      console.error("❌ Erreur insertion:", insertError);
      return;
    }

    console.log(`✅ ${newApps.length} candidatures de test créées:`);
    newApps.forEach((app, index) => {
      const user = users.find(u => u.id_user === app.id_user);
      const appDate = new Date(app.application_date);
      console.log(`   ${index + 1}. ${user.firstname} ${user.lastname} - ${app.status} (${appDate.toLocaleDateString('fr-FR')})`);
    });

    console.log("\n🎯 Données de test créées !");
    console.log("💡 Rechargez le dashboard pour voir les candidatures récentes");
    console.log(`📧 Connectez-vous avec: ${company.recruiter_mail}`);

  } catch (error) {
    console.error("❌ Erreur générale:", error);
  }
}

createTestData();
