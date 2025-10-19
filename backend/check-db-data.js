// Vérification simple des données en base
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL || 'https://scajxzkmupurcjnuatoz.supabase.co';
const supabaseKey = process.env.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNjYWp4emttdXB1cmNqbnVhdG96Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzE5MjQ4NzIsImV4cCI6MjA0NzUwMDg3Mn0.8QZqZqZqZqZqZqZqZqZqZqZqZqZqZqZqZqZqZqZqZq';

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkData() {
  console.log('🔍 Vérification des données...\n');

  try {
    // Test simple de connexion
    const { data: testData, error: testError } = await supabase
      .from('user_')
      .select('count')
      .limit(1);
    
    if (testError) {
      console.error('❌ Erreur de connexion:', testError);
      return;
    }
    
    console.log('✅ Connexion à la base réussie');

    // Compter les utilisateurs
    const { count: userCount } = await supabase
      .from('user_')
      .select('*', { count: 'exact', head: true });
    
    console.log(`👥 Utilisateurs: ${userCount}`);

    // Compter les entreprises
    const { count: companyCount } = await supabase
      .from('company')
      .select('*', { count: 'exact', head: true });
    
    console.log(`🏢 Entreprises: ${companyCount}`);

    // Compter les offres
    const { count: jobCount } = await supabase
      .from('job_offer')
      .select('*', { count: 'exact', head: true });
    
    console.log(`💼 Offres: ${jobCount}`);

    // Compter les candidatures
    const { count: appCount } = await supabase
      .from('apply')
      .select('*', { count: 'exact', head: true });
    
    console.log(`📝 Candidatures: ${appCount}`);

  } catch (error) {
    console.error('❌ Erreur:', error);
  }
}

checkData();
