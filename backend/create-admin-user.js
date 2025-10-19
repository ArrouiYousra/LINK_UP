// Créer un utilisateur admin pour tester
import bcrypt from 'bcryptjs';
import { createUser } from './src/services/userStore.js';

async function createAdminUser() {
  try {
    console.log('🔧 Création de l\'utilisateur admin...');
    
    const password = 'admin123';
    const password_hash = await bcrypt.hash(password, 10);
    
    const adminData = {
      email: 'admin@example.com',
      password_hash: password_hash,
      firstname: 'Admin',
      lastname: 'User',
      role: 'admin',
      phone: '0123456789',
      bio_pro: 'Administrateur de la plateforme LinkUp',
      city: 'Paris',
      country: 'France'
    };
    
    const result = await createUser(adminData);
    
    if (result) {
      console.log('✅ Utilisateur admin créé avec succès:');
      console.log('- Email:', adminData.email);
      console.log('- Mot de passe:', password);
      console.log('- Rôle:', adminData.role);
    } else {
      console.log('❌ Erreur lors de la création de l\'utilisateur admin');
    }
    
  } catch (error) {
    console.error('❌ Erreur:', error.message);
  }
}

createAdminUser();
