#!/usr/bin/env node

// Script pour vérifier les offres d'emploi dans la base de données
import dotenv from "dotenv";
import { createClient } from '@supabase/supabase-js';

dotenv.config();

// Configuration Supabase
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("❌ Variables d'environnement Supabase manquantes");
  console.log("Vérifiez que SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY sont définies dans .env");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkJobs() {
  console.log("🔍 Vérification des offres d'emploi...\n");

  try {
    // 1. Compter le nombre total d'offres
    console.log("📊 1. Nombre total d'offres :");
    const { count, error: countError } = await supabase
      .from('job_offer')
      .select('*', { count: 'exact', head: true });

    if (countError) {
      console.error("❌ Erreur lors du comptage :", countError);
      return;
    }

    console.log(`   Total d'offres : ${count || 0}\n`);

    if (count === 0) {
      console.log("⚠️  Aucune offre d'emploi trouvée dans la base de données");
      console.log("💡 Pour ajouter des offres, utilisez l'API POST /jobs ou insérez directement en SQL\n");
      return;
    }

    // 2. Lister les 10 dernières offres
    console.log("📋 2. Dernières offres d'emploi :");
    const { data: jobs, error: jobsError } = await supabase
      .from('job_offer')
      .select(`
        id_job_offer,
        title,
        location,
        contract_type,
        published_at,
        salary_min,
        salary_max,
        company:company(id_company, name)
      `)
      .order('published_at', { ascending: false })
      .limit(10);

    if (jobsError) {
      console.error("❌ Erreur lors de la récupération des offres :", jobsError);
      return;
    }

    jobs.forEach((job, index) => {
      console.log(`   ${index + 1}. ${job.title}`);
      console.log(`      📍 ${job.location} | 📄 ${job.contract_type}`);
      console.log(`      💰 ${job.salary_min ? job.salary_min + '€' : 'Non spécifié'} - ${job.salary_max ? job.salary_max + '€' : 'Non spécifié'}`);
      console.log(`      🏢 ${job.company?.name || 'Entreprise non trouvée'}`);
      console.log(`      📅 ${new Date(job.published_at).toLocaleDateString('fr-FR')}`);
      console.log("");
    });

    // 3. Statistiques par type de contrat
    console.log("📈 3. Statistiques par type de contrat :");
    const { data: contractStats, error: statsError } = await supabase
      .from('job_offer')
      .select('contract_type')
      .not('contract_type', 'is', null);

    if (statsError) {
      console.error("❌ Erreur lors des statistiques :", statsError);
      return;
    }

    const contractCounts = contractStats.reduce((acc, job) => {
      acc[job.contract_type] = (acc[job.contract_type] || 0) + 1;
      return acc;
    }, {});

    Object.entries(contractCounts).forEach(([type, count]) => {
      console.log(`   ${type}: ${count} offres`);
    });

    console.log("");

    // 4. Vérifier les entreprises
    console.log("🏢 4. Vérification des entreprises :");
    const { data: companies, error: companiesError } = await supabase
      .from('company')
      .select('id_company, name')
      .limit(5);

    if (companiesError) {
      console.error("❌ Erreur lors de la récupération des entreprises :", companiesError);
      return;
    }

    console.log(`   ${companies.length} entreprises trouvées :`);
    companies.forEach(company => {
      console.log(`   - ${company.name} (ID: ${company.id_company})`);
    });

  } catch (error) {
    console.error("❌ Erreur générale :", error);
  }
}

// Exécuter le script
checkJobs().then(() => {
  console.log("✅ Vérification terminée");
  process.exit(0);
}).catch((error) => {
  console.error("❌ Erreur fatale :", error);
  process.exit(1);
});
