import supabase from "../database/db.js";
import bcrypt from "bcryptjs";

/**
 * Trouve une entreprise par ID
 */
async function findById(id_company) {
	try {
		const { data, error } = await supabase.from("company").select("*").eq("id_company", id_company).single();

		if (error && error.code !== "PGRST116") {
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
		const { data, error } = await supabase.from("company").select("*").ilike("name", searchName).single();

		if (error && error.code !== "PGRST116") {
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
async function createCompany({
	name,
	description,
	password,
	recruiter_mail,
	recruiter_firstname = null,
	recruiter_lastname = null,
	recruiter_phone = null,
	website = null,
	industry = "Technology",
	employees_number = null,
	city = null,
	zip_code = null,
	country = null,
}) {
	try {
		// Vérifie les champs obligatoires
		if (!name || !description || !password || !recruiter_mail) {
			throw new Error("Champs obligatoires manquants");
		}

		const normalizedMail = String(recruiter_mail).trim().toLowerCase();
		const normalizedName = String(name).trim().toLowerCase();

		// ✅ Vérifie si un compte avec ce mail existe déjà
		const { data: existingMail, error: selectMailError } = await supabase
			.from("company")
			.select("id_company")
			.eq("recruiter_mail", normalizedMail)
			.maybeSingle();

		if (selectMailError) throw selectMailError;
		if (existingMail) throw new Error("Un compte avec cet email existe déjà.");

		// ✅ Vérifie si une entreprise avec le même nom existe déjà
		const { data: existingName, error: selectNameError } = await supabase
			.from("company")
			.select("id_company")
			.ilike("name", normalizedName) // insensible à la casse
			.maybeSingle();

		if (selectNameError) throw selectNameError;
		if (existingName) throw new Error("Une entreprise avec ce nom existe déjà.");

		// Hash du mot de passe
		const hashedPassword = await bcrypt.hash(String(password), 10);

		// Insertion dans Supabase
		const { data, error } = await supabase
			.from("company")
			.insert({
				name: String(name).trim(),
				description: String(description).trim(),
				password: hashedPassword,
				recruiter_mail: normalizedMail,
				recruiter_firstname: recruiter_firstname ? String(recruiter_firstname).trim() : null,
				recruiter_lastname: recruiter_lastname ? String(recruiter_lastname).trim() : null,
				recruiter_phone: recruiter_phone ? String(recruiter_phone).trim() : null,
				website: website ? String(website).trim() : null,
				industry: industry ? String(industry).trim() : null,
				employees_number: employees_number ? String(employees_number).trim() : null,
				city: city ? String(city).trim() : null,
				zip_code: zip_code ? String(zip_code).trim() : null,
				country: country ? String(country).trim() : null,
			})
			.select("id_company, name, recruiter_mail, created_at")
			.single();

		if (error) throw error;

		return data;
	} catch (err) {
		console.error("createCompany error:", err);
		throw err;
	}
}

/**
 * Vérifie les identifiants d'une entreprise (login via recruiter_mail)
 */
async function verifyCompanyCredentials(recruiter_mail, password) {
	try {
		const company = await findByMail(recruiter_mail);
		if (!company) return null;

		const ok = await bcrypt.compare(String(password), company.password);
		return ok ? company : null;
	} catch (err) {
		console.error("verifyCompanyCredentials error:", err);
		throw err;
	}
}

/**
 * Trouve une entreprise par l'email du recruteur
 */
async function findByMail(recruiter_mail) {
	try {
		const searchMail = String(recruiter_mail).trim().toLowerCase();

		const { data, error } = await supabase.from("company").select("*").ilike("recruiter_mail", searchMail).single();

		if (error && error.code !== "PGRST116") {
			console.error("findByRecruiterMail error:", error);
			return null;
		}

		return data || null;
	} catch (err) {
		console.error("findByRecruiterMail error:", err);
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
			if (["name", "description", "website", "password", "industry", "employees_number", "recruiter_firstname", "recruiter_lastname", "recruiter_phone", "recruiter_mail", "city", "zip_code", "country", "logo"].includes(key)) {
				if (key === "password") {
					const hash = await bcrypt.hash(String(value), 10);
					updateData[key] = hash;
				} else if (key === "recruiter_mail") {
					updateData[key] = value !== null ? String(value).trim().toLowerCase() : null;
				} else {
					updateData[key] = value !== null ? String(value).trim() : null;
				}
			}
		}

		if (Object.keys(updateData).length === 0) return null;

		const { data, error } = await supabase.from("company").update(updateData).eq("id_company", id_company).select().single();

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
		const { error } = await supabase.from("company").delete().eq("id_company", id_company);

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
 * Récupère toutes les entreprises avec pagination, recherche et filtres
 * 
 * AMÉLIORATION : Ajout du support des filtres industry et city
 * - Filtre par secteur d'activité (industry)
 * - Filtre par ville (city)
 * - Recherche textuelle sur nom et description
 * - Pagination avec offset/limit
 * 
 * @param {Object} options - Options de filtrage et pagination
 * @param {number} options.page - Numéro de page (défaut: 1)
 * @param {number} options.limit - Nombre d'éléments par page (défaut: 20)
 * @param {string} options.search - Recherche textuelle sur nom/description
 * @param {string} options.industry - Filtre par secteur d'activité
 * @param {string} options.city - Filtre par ville
 * @returns {Object} - { items: Array, page: number, limit: number, total: number }
 */
async function getAllCompanies({ page = 1, limit = 20, search = null, industry = null, city = null } = {}) {
	try {
		// Validation et conversion des paramètres
		page = Number(page) || 1;
		limit = Number(limit) || 20;
		const offset = (page - 1) * limit;

		// Initialisation de la requête Supabase avec comptage et jointure pour les offres d'emploi
		// On joint la table job_offer pour compter le nombre d'offres actives par entreprise
		let query = supabase.from("company").select(`
			*,
			job_offers:job_offer(count)
		`, { count: "exact" });

		// 🔍 FILTRE DE RECHERCHE TEXTUELLE
		// Recherche insensible à la casse sur le nom et la description
		if (search) {
			query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%`);
		}

		// 🏭 FILTRE PAR SECTEUR D'ACTIVITÉ
		// Recherche insensible à la casse sur le champ industry
		if (industry) {
			query = query.ilike("industry", `%${industry}%`);
		}

		// 🏙️ FILTRE PAR VILLE
		// Recherche insensible à la casse sur le champ city
		if (city) {
			query = query.ilike("city", `%${city}%`);
		}

		// 📊 EXÉCUTION DE LA REQUÊTE (sans tri final pour l'instant)
		// On récupère toutes les données d'abord pour pouvoir trier par nombre d'offres
		const { data, error, count } = await query;

		if (error) {
			console.error("getAllCompanies error:", error);
			throw error;
		}

		// Transformation des données pour inclure le nombre d'offres d'emploi
		const enrichedData = (data || []).map(company => ({
			...company,
			jobsAvailable: company.job_offers?.[0]?.count || 0 // Nombre d'offres d'emploi actives
		}));

		// 🎯 TRI PAR NOMBRE D'OFFRES (du plus grand au plus petit)
		enrichedData.sort((a, b) => b.jobsAvailable - a.jobsAvailable);

		// 📊 PAGINATION APRÈS TRI
		const startIndex = offset;
		const endIndex = startIndex + limit;
		const paginatedData = enrichedData.slice(startIndex, endIndex);

		return { 
			data: paginatedData, 
			pagination: {
				page, 
				limit, 
				total: count || 0,
				totalPages: Math.ceil((count || 0) / limit)
			}
		};
	} catch (err) {
		console.error("getAllCompanies error:", err);
		throw err;
	}
}

export { findById, findByName, createCompany, verifyCompanyCredentials, updateCompany, removeCompany, getAllCompanies, findByMail };