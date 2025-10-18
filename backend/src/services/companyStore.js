<<<<<<< HEAD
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
 * Récupère toutes les entreprises avec pagination et recherche
 */
// Cette fonction récupère toutes les entreprises avec la possibilité de paginer et de faire une recherche,
// Voici ce qu'elle fait ligne par ligne :

async function getAllCompanies({ page = 1, limit = 20, search = null, industry = null, city = null } = {}) {
	try {
		page = Number(page) || 1;
		limit = Number(limit) || 20;
		const offset = (page - 1) * limit;

		// Requête enrichie avec calcul du nombre d'offres actives, récupération des avantages et dernière activité
		let query = supabase
			.from("company")
			.select(`
				*,
				job_offer!inner(
					id_job_offer,
					published_at,
					benefits
				)
			`, { count: "exact" });

		// Filtres de recherche
		if (search) {
			query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%`);
		}

		if (industry) {
			query = query.eq("industry", industry);
		}

		if (city) {
			query = query.eq("city", city);
		}

		query = query.order("created_at", { ascending: false }).range(offset, offset + limit - 1);

		const { data, error, count } = await query;

		if (error) {
			console.error("getAllCompanies error:", error);
			throw error;
		}

		// Enrichir les données avec les calculs nécessaires
		const enrichedData = (data || []).map(company => {
			// Compter les offres actives (avec published_at non null)
			const activeJobs = company.job_offer?.filter(job => job.published_at)?.length || 0;
			
			// Extraire l'année de création
			const foundedYear = company.created_at ? new Date(company.created_at).getFullYear() : null;
			
			// Créer la localisation
			const location = [company.city, company.country].filter(Boolean).join(", ") || "Non spécifié";

			// Agréger les avantages depuis toutes les offres d'emploi
			const allBenefits = new Set();
			
			// Ajouter les avantages de l'entreprise (si existants)
			if (company.benefits && Array.isArray(company.benefits)) {
				company.benefits.forEach(benefit => allBenefits.add(benefit));
			}
			
			// Ajouter les avantages des offres d'emploi actives
			if (company.job_offer && Array.isArray(company.job_offer)) {
				const activeJobs = company.job_offer.filter(job => job.published_at);
				
				// Ajouter les avantages des offres d'emploi actives
				activeJobs
					.filter(job => job.benefits) // Seulement les offres avec avantages
					.forEach(job => {
						if (Array.isArray(job.benefits)) {
							job.benefits.forEach(benefit => allBenefits.add(benefit));
						}
					});
			}

			return {
				...company,
				// Données calculées pour le frontend
				jobsAvailable: activeJobs,
				founded: foundedYear?.toString() || "Non spécifié",
				location: location,
				benefits: Array.from(allBenefits), // Convertir Set en Array
				// Nettoyer les données
				job_offer: undefined // Retirer les données brutes
			};
		});

		return { items: enrichedData, page, limit, total: count || 0 };
	} catch (err) {
		console.error("getAllCompanies error:", err);
		throw err;
	}
}

=======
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
 * Récupère toutes les entreprises avec pagination et recherche
 */
// Cette fonction récupère toutes les entreprises avec la possibilité de paginer et de faire une recherche,
// Voici ce qu'elle fait ligne par ligne :

async function getAllCompanies({ page = 1, limit = 20, search = null } = {}) {
	try {
		page = Number(page) || 1;
		limit = Number(limit) || 20;
		const offset = (page - 1) * limit;

		let query = supabase.from("company").select("*", { count: "exact" });

		if (search) {
			query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%`);
		}

		query = query.order("created_at", { ascending: false }).range(offset, offset + limit - 1);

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

>>>>>>> main
export { findById, findByName, createCompany, verifyCompanyCredentials, updateCompany, removeCompany, getAllCompanies, findByMail };