// src/database/db.js
import dotenv from 'dotenv';
import pkg from 'pg';
dotenv.config();
const { Pool } = pkg;

const pool = new Pool({
	connectionString: process.env.DATABASE_URL,
	ssl: { rejectUnauthorized: false },
});

pool
	.connect()
	.then(() => console.log("✅ Connexion à Supabase PostgreSQL réussie"))
	.catch((err) => console.error("❌ Erreur de connexion à la base :", err));

export default pool;
