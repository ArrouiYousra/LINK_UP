import dotenv from "dotenv";
dotenv.config();
import app from "./app.js";
import { initDB } from "./database/db.js";
import { createUser } from "./services/adminStore.js";

const PORT = process.env.PORT || 3000;

// Debug des variables d'environnement
console.log('🔍 Variables d\'environnement:');
console.log('📊 DATABASE_URL:', process.env.DATABASE_URL ? '✅ Configuré' : '❌ Manquant');
console.log('📊 JWT_SECRET:', process.env.JWT_SECRET ? '✅ Configuré' : '❌ Manquant');
console.log('📊 PORT:', PORT);

// Initialiser la connexion à la base de données
initDB();

// Créer un admin par défaut au démarrage
async function createDefaultAdmin() {
	try {
		console.log('🔧 Création de l\'admin par défaut...');
		
		// Hasher le mot de passe avant de l'envoyer
		const bcrypt = await import("bcryptjs");
		const password_hash = await bcrypt.hash('admin123', 10);
		
		await createUser({
			email: 'admin@test.com',
			password_hash: password_hash,
			firstname: 'Admin',
			lastname: 'Test',
			role: 'admin',
			phone: '0123456789'
		});
		
		console.log('✅ Admin par défaut créé: admin@test.com / admin123');
	} catch (error) {
		if (error.code === '23505') {
			console.log('ℹ️  Admin par défaut existe déjà');
		} else {
			console.error('❌ Erreur création admin par défaut:', error.message);
		}
	}
}

app.listen(PORT, async () => {
	console.log(`🚀 API running on http://localhost:${PORT}`);
	
	// Créer l'admin par défaut
	await createDefaultAdmin();
});