import dotenv from "dotenv";
dotenv.config();
import app from "./app.js";
import { initDB } from "./database/db.js";
import { createUser } from "./services/userStore.js";

const PORT = process.env.PORT || 3000;

// Affichage des variables d'environnement importantes
console.log("===== Vérification des variables d'environnement =====");
console.log(`SUPABASE_URL: ${process.env.SUPABASE_URL ? "[CONFIGURÉE]" : "[MANQUANTE]"}`);
console.log(`JWT_SECRET: ${process.env.JWT_SECRET ? "[CONFIGURÉ]" : "[MANQUANT]"}`);
console.log(`PORT: ${PORT}`);

// Initialiser la connexion à la base de données
initDB();

// Crée un administrateur par défaut au démarrage
async function createDefaultAdmin() {
	try {
		const { findByEmail } = await import("./services/userStore.js");
		const existingAdmin = await findByEmail('admin@example.com');
		if (existingAdmin) {
			console.log('L\'administrateur par défaut existe déjà.');
			return;
		}

		console.log('Création de l\'administrateur par défaut en cours...');

		// Hasher le mot de passe avant de l'envoyer
		const bcrypt = await import("bcryptjs");
		const password_hash = await bcrypt.hash('admin123', 10);

		await createUser({
			email: 'admin@example.com',
			password_hash: password_hash,
			firstname: 'Admin',
			lastname: 'User',
			role: 'admin',
			phone: '0123456789'
		});

		console.log('Administrateur par défaut créé : admin@example.com / admin123');
	} catch (error) {
		console.error('Erreur lors de la création de l\'administrateur par défaut:', error.message);
	}
}

app.listen(PORT, async () => {
	console.log(`--- API démarrée sur http://localhost:${PORT} ---`);
	
	// Création de l'administrateur par défaut
	await createDefaultAdmin();
});