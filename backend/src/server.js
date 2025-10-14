import dotenv from "dotenv";
dotenv.config();
import app from "./app.js";
import { initDB } from "./database/db.js";

const PORT = process.env.PORT || 3000;

// Debug des variables d'environnement
console.log('🔍 Variables d\'environnement:');
console.log('📊 DATABASE_URL:', process.env.DATABASE_URL ? '✅ Configuré' : '❌ Manquant');
console.log('📊 JWT_SECRET:', process.env.JWT_SECRET ? '✅ Configuré' : '❌ Manquant');
console.log('📊 PORT:', PORT);

// Initialiser la connexion à la base de données
initDB();

app.listen(PORT, () => {
	console.log(`🚀 API running on http://localhost:${PORT}`);
});
