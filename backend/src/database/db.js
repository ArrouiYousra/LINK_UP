// src/database/db.js
import dotenv from "dotenv";
import { createClient } from '@supabase/supabase-js';
dotenv.config();

// Configuration Supabase
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

// Fonction pour tester la connexion
export async function initDB() {
	try {
		// Test de connexion avec une requête simple
		const { data, error } = await supabase.from('user_').select('count').limit(1);
		if (error) {
			throw error;
		}
		console.log("✅ Connexion à Supabase réussie");
	} catch (err) {
		console.error("❌ Erreur de connexion à Supabase :", err);
	}
}

export default supabase;
