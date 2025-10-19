/**
 * Script simple pour vérifier la base de données
 */

import supabase from '../src/database/db.js';

async function simpleCheck() {
  try {
    console.log('🔍 Vérification simple de la base de données...');
    
    // Vérifier les entreprises
    const { data: companies, error: companiesError } = await supabase
      .from('company')
      .select('id_company, name, industry, city');

    if (companiesError) {
      console.error('❌ Erreur entreprises:', companiesError);
      return;
    }

    console.log(`✅ ${companies.length} entreprises trouvées`);
    companies.forEach(c => console.log(`   - ${c.name} (${c.industry || 'Secteur non spécifié'})`));

    // Vérifier les offres d'emploi
    const { data: jobs, error: jobsError } = await supabase
      .from('job_offer')
      .select('id_job_offer, title, id_company');

    if (jobsError) {
      console.error('❌ Erreur offres:', jobsError);
      return;
    }

    console.log(`✅ ${jobs.length} offres d'emploi trouvées`);
    if (jobs.length > 0) {
      jobs.forEach(j => console.log(`   - "${j.title}" (Entreprise ID: ${j.id_company})`));
    } else {
      console.log('   ⚠️  Aucune offre d\'emploi !');
    }

    console.log('\n📊 RÉSUMÉ :');
    console.log(`🏢 Entreprises: ${companies.length}`);
    console.log(`💼 Offres: ${jobs.length}`);
    console.log(`📈 Entreprises qui recrutent: ${companies.filter(c => jobs.some(j => j.id_company === c.id_company)).length}`);

  } catch (error) {
    console.error('❌ Erreur:', error);
  }
}

simpleCheck();
