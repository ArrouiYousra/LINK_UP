// src/database/db.js
import dotenv from "dotenv";
import pkg from "pg";
dotenv.config();
const { Pool } = pkg;

// Parser l'URL pour extraire les composants
const dbUrl = new URL(process.env.DATABASE_URL);

const pool = new Pool({
	host: dbUrl.hostname,
	port: parseInt(dbUrl.port),
	database: dbUrl.pathname.slice(1), // Enlever le slash initial
	user: dbUrl.username,
	password: dbUrl.password,
	ssl: { rejectUnauthorized: false },
	// Forcer IPv4
	family: 4,
	// Désactiver le keep-alive IPv6
	keepAlive: false,
});

// NOTE: we avoid calling pool.connect() here at module import time because
// that triggers an immediate network connection attempt and can cause the
// process to log errors or fail to start when the DB is temporarily
// unreachable (ENETUNREACH, etc.). Instead, we export a helper to initialize
// the connection when desired.
export async function initDB() {
	try {
		await pool.connect();
		console.log("✅ Connexion à Supabase PostgreSQL réussie");
	} catch (err) {
		console.error("❌ Erreur de connexion à la base :", err);
		// Don't rethrow — caller may handle as needed.
	}
}

export default pool;
