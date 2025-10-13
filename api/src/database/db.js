// src/database/db.js
import pkg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pkg;

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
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