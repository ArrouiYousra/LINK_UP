/**
 * Script pour vérifier directement la base de données
 * 
 * Vérifie les entreprises et leurs offres d'emploi en base
 * 
 * Usage: node backend/scripts/check-database-companies.js
 */

import supabase from '../src/database/db.js';

console.log('🔍 VÉRIFICATION DIRECTE DE LA BASE DE DONNÉES');
console.log('==============================================\n');

async function checkDatabase() {
  try {
    console.log('📊 1. Vérification des entreprises...');
    const { data: companies, error: companiesError } = await supabase
      .from('company')
      .select('id_company, name, industry, city, created_at');

    if (companiesError) {
      console.error('❌ Erreur lors de la récupération des entreprises:', companiesError);
      return;
    }

    console.log(`✅ ${companies.length} entreprises trouvées en base`);
    companies.forEach((company, index) => {
      console.log(`   ${index + 1}. ${company.name} (ID: ${company.id_company}) - ${company.industry || 'Secteur non spécifié'} - ${company.city || 'Ville non spécifiée'}`);
    });
    console.log('');

    console.log('💼 2. Vérification des offres d\'emploi...');
    const { data: jobs, error: jobsError } = await supabase
      .from('job_offer')
      .select('id_job_offer, title, id_company, published_at');

    if (jobsError) {
      console.error('❌ Erreur lors de la récupération des offres:', jobsError);
      return;
    }

    console.log(`✅ ${jobs.length} offres d'emploi trouvées en base`);
    if (jobs.length > 0) {
      jobs.forEach((job, index) => {
        console.log(`   ${index + 1}. "${job.title}" - Entreprise ID: ${job.id_company} - Publiée: ${job.published_at}`);
      });
    } else {
      console.log('   ⚠️  Aucune offre d\'emploi trouvée !');
    }
    console.log('');

    console.log('🔗 3. Vérification des relations entreprise-offres...');
    const { data: relations, error: relationsError } = await supabase
      .from('company')
      .select(`
        id_company,
        name,
        job_offer(id_job_offer, title, published_at)
      `);

    if (relationsError) {
      console.error('❌ Erreur lors de la vérification des relations:', relationsError);
      return;
    }

    console.log('📋 Relations entreprise-offres :');
    let totalOffers = 0;
    let companiesWithOffers = 0;

    relations.forEach(company => {
      const offers = company.job_offer || [];
      totalOffers += offers.length;
      if (offers.length > 0) companiesWithOffers++;

      console.log(`   🏢 ${company.name} (ID: ${company.id_company}):`);
      if (offers.length > 0) {
        offers.forEach(offer => {
          console.log(`      💼 "${offer.title}" (ID: ${offer.id_job_offer}) - ${offer.published_at}`);
        });
      } else {
        console.log(`      ❌ Aucune offre d'emploi`);
      }
    });

    console.log('');
    console.log('📊 RÉSUMÉ FINAL :');
    console.log('==================');
    console.log(`🏢 Total entreprises: ${companies.length}`);
    console.log(`💼 Entreprises avec offres: ${companiesWithOffers}`);
    console.log(`📋 Total offres: ${totalOffers}`);
    console.log(`📈 Taux de recrutement: ${companies.length > 0 ? ((companiesWithOffers / companies.length) * 100).toFixed(1) : 0}%`);

    if (totalOffers === 0) {
      console.log('');
      console.log('🚨 PROBLÈME : Aucune offre d\'emploi en base !');
      console.log('💡 SOLUTION : Créer des offres d\'emploi via l\'interface admin ou directement en base');
    }

  } catch (error) {
    console.error('❌ ERREUR GÉNÉRALE:', error);
    console.error('Stack trace:', error.stack);
  }
}

// Exécution de la vérification
checkDatabase();
