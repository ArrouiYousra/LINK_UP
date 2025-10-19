import { createClient } from '@supabase/supabase-js';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);

async function createAdmin() {
  console.log('🔍 Vérification de l\'admin...');
  
  // Vérifier si l'admin existe déjà
  const { data: existingAdmin, error: checkError } = await supabase
    .from('user_')
    .select('*')
    .eq('email', 'admin@example.com')
    .single();
  
  if (existingAdmin) {
    console.log('✅ Admin existe déjà:', {
      id: existingAdmin.id_user,
      email: existingAdmin.email,
      role: existingAdmin.role,
      firstname: existingAdmin.firstname,
      lastname: existingAdmin.lastname
    });
    return;
  }
  
  if (checkError && checkError.code !== 'PGRST116') {
    console.error('❌ Erreur lors de la vérification:', checkError);
    return;
  }
  
  console.log('🔧 Création de l\'admin...');
  
  // Hasher le mot de passe
  const password_hash = await bcrypt.hash('admin123', 10);
  
  // Créer l'admin
  const { data, error } = await supabase
    .from('user_')
    .insert({
      email: 'admin@example.com',
      password: password_hash,
      firstname: 'Admin',
      lastname: 'User',
      role: 'admin',
      phone: '0123456789',
      created_at: new Date().toISOString()
    })
    .select()
    .single();
  
  if (error) {
    console.error('❌ Erreur lors de la création:', error);
  } else {
    console.log('✅ Admin créé avec succès:', {
      id: data.id_user,
      email: data.email,
      role: data.role,
      firstname: data.firstname,
      lastname: data.lastname
    });
  }
}

createAdmin();
