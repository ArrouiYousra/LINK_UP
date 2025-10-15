import supabase from "../database/db.js";
import bcrypt from "bcryptjs";

/**
 * Trouve une entreprise par ID
 */
async function findById(id_company) {
	try {
		const { data, error } = await supabase
			.from('company')
			.select('*')
			.eq('id_company', id_company)
			.single();

		if (error && error.code !== 'PGRST116') {
			console.error("findById error:", error);
			return null;
		}

		return data || null;
	} catch (err) {
		console.error("findById error:", err);
		throw err;
	}
}

/**
 * Trouve une entreprise par nom
 */
async function findByName(name) {
	try {
		const searchName = String(name).trim().toLowerCase();
		const { data, error } = await supabase
			.from('company')
			.select('*')
			.ilike('name', searchName)
			.single();

		if (error && error.code !== 'PGRST116') {
			console.error("findByName error:", error);
			return null;
		}

		return data || null;
	} catch (err) {
		console.error("findByName error:", err);
		throw err;
	}
}

/**
 * Crée une nouvelle entreprise
 */
async function createCompany({ name, description, website = null, industry = "Technology" }) {
	try {
		const { data, error } = await supabase
			.from('company')
			.insert({
				name: String(name).trim(),
				description: String(description).trim(),
				website: website ? String(website).trim() : null,
				industry: String(industry).trim()
			})
			.select('id_company, name, description, website, industry, created_at')
			.single();

		if (error) {
			console.error("createCompany error:", error);
			throw error;
		}

		return data;
	} catch (err) {
		console.error("createCompany error:", err);
		throw err;
	}
}

/**
 * Vérifie les identifiants d'une entreprise (login)
 */
async function verifyCompanyCredentials(name, password) {
	try {
		const company = await findByName(name);
		if (!company) return null;

		const ok = await bcrypt.compare(String(password), company.password);
		return ok ? company : null;
	} catch (err) {
		console.error("verifyCompanyCredentials error:", err);
		throw err;
	}
}

/**
 * Met à jour une entreprise
 */
async function updateCompany(id_company, changes = {}) {
	try {
		const updateData = {};

		for (const [key, value] of Object.entries(changes)) {
			if (["name", "description", "website", "password"].includes(key)) {
				if (key === "password") {
					const hash = await bcrypt.hash(String(value), 10);
					updateData[key] = hash;
				} else {
					updateData[key] = value !== null ? String(value).trim() : null;
				}
			}
		}

		if (Object.keys(updateData).length === 0) return null;

		const { data, error } = await supabase
			.from('company')
			.update(updateData)
			.eq('id_company', id_company)
			.select()
			.single();

		if (error) {
			console.error("updateCompany error:", error);
			return null;
		}

		return data || null;
	} catch (err) {
		console.error("updateCompany error:", err);
		throw err;
	}
}

/**
 * Supprime une entreprise
 */
async function removeCompany(id_company) {
	try {
		const { error } = await supabase
			.from('company')
			.delete()
			.eq('id_company', id_company);

		if (error) {
			console.error("removeCompany error:", error);
			return false;
		}

		return true;
	} catch (err) {
		console.error("removeCompany error:", err);
		throw err;
	}
}

/**
 * Récupère toutes les entreprises avec pagination et recherche
 */
// Cette fonction récupère toutes les entreprises avec la possibilité de paginer et de faire une recherche,
// Voici ce qu'elle fait ligne par ligne :

async function getAllCompanies({ page = 1, limit = 20, search = null } = {}) {
	try {
		page = Number(page) || 1;
		limit = Number(limit) || 20;
		const offset = (page - 1) * limit;

		let query = supabase
			.from('company')
			.select('*', { count: 'exact' });

		if (search) {
			query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%`);
		}

		query = query
			.order('created_at', { ascending: false })
			.range(offset, offset + limit - 1);

		const { data, error, count } = await query;

		if (error) {
			console.error("getAllCompanies error:", error);
			throw error;
		}

		return { items: data || [], page, limit, total: count || 0 };
	} catch (err) {
		console.error("getAllCompanies error:", err);
		throw err;
	}
}

export { findById, findByName, createCompany, verifyCompanyCredentials, updateCompany, removeCompany, getAllCompanies };
