import supabase from "../database/db.js";
import cache from "../utils/cache.js";

// Convert to number or null
function numOrNull(v) {
	const n = Number(v);
	return Number.isFinite(n) ? n : null;
}

// Calcule le temps écoulé depuis publication
function getTimeAgo(publishedAt) {
	if (!publishedAt) return "Date inconnue";
	
	const now = new Date();
	const publishDate = new Date(publishedAt);
	const diffInMs = now - publishDate;
	
	if (diffInMs < 0) return "Dans le futur";
	
	const diffInSeconds = Math.floor(diffInMs / 1000);
	const diffInMinutes = Math.floor(diffInSeconds / 60);
	const diffInHours = Math.floor(diffInMinutes / 60);
	const diffInDays = Math.floor(diffInHours / 24);
	const diffInWeeks = Math.floor(diffInDays / 7);
	const diffInMonths = Math.floor(diffInDays / 30);
	
	if (diffInSeconds < 60) {
		return diffInSeconds <= 1 ? "À l'instant" : `${diffInSeconds}s`;
	}
	if (diffInMinutes < 60) {
		return diffInMinutes === 1 ? "1min" : `${diffInMinutes}min`;
	}
	if (diffInHours < 24) {
		return diffInHours === 1 ? "1h" : `${diffInHours}h`;
	}
	if (diffInDays < 7) {
		return diffInDays === 1 ? "1j" : `${diffInDays}j`;
	}
	if (diffInDays < 30) {
		return diffInWeeks === 1 ? "1 semaine" : `${diffInWeeks} semaines`;
	}
	if (diffInDays < 365) {
		return diffInMonths === 1 ? "1 mois" : `${diffInMonths} mois`;
	}
	
	const diffInYears = Math.floor(diffInDays / 365);
	return diffInYears === 1 ? "1 an" : `${diffInYears} ans`;
}

// Create job
async function createJob({
	title,
	description,
	location,
	contract_type,
	salary_min,
	salary_max,
	salary,
	remote,
	experience,
	industry,
	contract_duration,
	working_time,
	formation_required,
	id_company,
}) {
	// On accepte salaryRange OU (salaryMin + salaryMax)
	const min = salary !== undefined ? numOrNull(salary) : numOrNull(salary_min);
	const max = salary !== undefined ? numOrNull(salary) : numOrNull(salary_max);

	const { data, error } = await supabase
		.from("job_offer")
		.insert({
			title,
			description,
			location,
			contract_type,
			salary_min: min,
			salary_max: max,
			salary,
			remote,
			experience,
			industry,
			contract_duration,
			working_time,
			formation_required,
			id_company,
		})
		.select()
		.single();

	if (error) {
		console.error("[createJob] error:", error);
		throw error;
	}

	return data;
}

// Find job by id
async function findById(id) {
	// Requête enrichie avec JOIN sur la table company
	const { data, error } = await supabase
		.from("job_offer")
		.select(`
			*,
			company (
				id_company,
				name,
				logo,
				industry,
				city,
				country
			)
		`)
		.eq("id_job_offer", id)
		.single();

	if (error && error.code !== "PGRST116") {
		console.error("[findById] error:", error);
		return null;
	}

	if (data) {
<<<<<<< HEAD
		// Créer l'objet salary depuis salary_min et salary_max
		const salary = data.salary_min && data.salary_max ? {
			min: data.salary_min,
			max: data.salary_max,
			currency: "EUR"
		} : null;

		// Créer l'objet company depuis les données JOIN
		const company = data.company ? {
			name: data.company.name,
			logo: data.company.logo,
			industry: data.company.industry,
			location: [data.company.city, data.company.country].filter(Boolean).join(", ")
		} : null;

		// Enrichir les données avec le même format que searchJobs
		return {
			// Mapping des champs pour correspondre au frontend
			id: data.id_job_offer,                    // id_job_offer → id
			title: data.title,
			description: data.description,
			location: data.location,
			type: data.contract_type,                 // contract_type → type
			remote: data.remote === 'true' || data.remote === true,
			salary: salary,                          // Objet salary calculé
			postedAt: getTimeAgo(data.published_at),  // Formatage de published_at
			requirements: data.requirements || [],    // Array des exigences
			benefits: data.benefits || [],            // Array des avantages
			company: company?.name || "Entreprise",  // Nom de l'entreprise
			companyId: data.id_company,               // ID de l'entreprise
			companyLogo: company?.logo || null,      // Logo de l'entreprise
			
			// Champs supplémentaires
			experience: data.experience,
			industry: data.industry,
			contract_duration: data.contract_duration,
			working_time: data.working_time,
			formation_required: data.formation_required,
			urgency: data.urgency,
			education: data.education,
			
			// Champs de compatibilité (pour éviter les erreurs)
			views: 0,
			created_by: null,
			skills: [],
			timeAgo: getTimeAgo(data.published_at),
		};
=======
		// Ajouter les champs supplémentaires pour la compatibilité
		data.created_by = data.id_company; // L'entreprise qui a créé l'offre
		data.skills = data.requirements ? data.requirements.split(',').map(s => s.trim()) : [];
		// Ajouter le temps écoulé depuis publication
		data.timeAgo = getTimeAgo(data.published_at);
>>>>>>> main
	}

	return null;
}

// Search jobs avec JOIN sur la table company et cache
async function searchJobs({ q, location, contractType, page = 1, limit = 20 }) {
	// Limiter la pagination pour éviter les surcharges
	limit = Math.min(limit, 100); // Maximum 100 résultats par page
	page = Number(page) || 1;
	limit = Number(limit) || 20;
	const offset = (page - 1) * limit;

	// Générer une clé de cache
	const cacheKey = cache.generateKey('jobs', { q, location, contractType, page, limit });
	
	// Vérifier le cache
	const cachedResult = cache.get(cacheKey);
	if (cachedResult) {
		console.log('🚀 Cache hit pour jobs:', cacheKey);
		return cachedResult;
	}

	// Requête enrichie avec JOIN sur la table company
	let query = supabase
		.from("job_offer")
		.select(`
			*,
			company (
				id_company,
				name,
				logo,
				industry,
				city,
				country
			)
		`, { count: "exact" });

	// Appliquer les filtres
	if (q) {
		// Recherche enrichie : titre, description ET nom de l'entreprise
		query = query.or(`title.ilike.%${q}%,description.ilike.%${q}%,company.name.ilike.%${q}%`);
	}
	if (location) {
		// Filtre de localisation plus flexible (contient le texte)
		query = query.ilike("location", `%${location}%`);
	}
	if (contractType) {
		query = query.eq("contract_type", contractType);
	}

	// Pagination et tri optimisés
	query = query
		.order("published_at", { ascending: false })
		.order("id_job_offer", { ascending: false }) // Tri secondaire pour la stabilité
		.range(offset, offset + limit - 1);

	const { data, error, count } = await query;

	if (error) {
		console.error("[searchJobs] error:", error);
		throw error;
	}

<<<<<<< HEAD
	// Enrichir les données avec les calculs nécessaires pour le frontend
	const items = (data || []).map((job) => {
		// Créer l'objet salary depuis salary_min et salary_max
		const salary = job.salary_min && job.salary_max ? {
			min: job.salary_min,
			max: job.salary_max,
			currency: "EUR"
		} : null;
=======
	// Ajouter les champs supplémentaires pour la compatibilité
	const items = (data || []).map((job) => ({
		...job,
		created_by: job.id_company, // L'entreprise qui a créé l'offre
		skills: job.requirements ? job.requirements.split(',').map(s => s.trim()) : [],
		timeAgo: getTimeAgo(job.published_at),
	}));
>>>>>>> main

		// Créer l'objet company depuis les données JOIN
		const company = job.company ? {
			name: job.company.name,
			logo: job.company.logo,
			industry: job.company.industry,
			location: [job.company.city, job.company.country].filter(Boolean).join(", ")
		} : null;

		return {
			// Mapping des champs pour correspondre au frontend
			id: job.id_job_offer,                    // id_job_offer → id
			title: job.title,
			description: job.description,
			location: job.location,
			type: job.contract_type,                 // contract_type → type
			remote: job.remote === 'true' || job.remote === true,
			salary: salary,                          // Objet salary calculé
			postedAt: getTimeAgo(job.published_at),  // Formatage de published_at
			requirements: job.requirements || [],    // Array des exigences
			benefits: job.benefits || [],            // Array des avantages
			company: company?.name || "Entreprise",  // Nom de l'entreprise
			companyId: job.id_company,               // ID de l'entreprise
			companyLogo: company?.logo || null,      // Logo de l'entreprise
			
			// Champs supplémentaires
			experience: job.experience,
			industry: job.industry,
			contract_duration: job.contract_duration,
			working_time: job.working_time,
			formation_required: job.formation_required,
			urgency: job.urgency,
			education: job.education,
			
			// Champs de compatibilité (pour éviter les erreurs)
			views: 0,
			created_by: null,
			skills: [],
			timeAgo: getTimeAgo(job.published_at),
		};
	});

	const result = { items, page, limit, total: count || 0 };
	
	// Mettre en cache le résultat (5 minutes)
	cache.set(cacheKey, result, 300);
	console.log('💾 Cache miss pour jobs, résultat mis en cache:', cacheKey);
	
	return result;
}


// Update job
async function updateJob(id, changes = {}) {
	const allowedFields = ["title", "description", "location", "contract_type", "id_company"];
	const updateData = {};

	// Filtrer les champs autorisés
	Object.keys(changes).forEach((key) => {
		if (allowedFields.includes(key) && changes[key] !== undefined) {
			updateData[key] = changes[key];
		}
	});

	if (Object.keys(updateData).length === 0) return null;

	const { data, error } = await supabase.from("job_offer").update(updateData).eq("id_job_offer", id).select().single();

	if (error) {
		console.error("[updateJob] error:", error);
		return null;
	}

	if (data) {
		// Ajouter les champs supplémentaires pour la compatibilité
		data.created_by = data.id_company; // L'entreprise qui a créé l'offre
		data.skills = data.requirements ? data.requirements.split(',').map(s => s.trim()) : [];
	}

	return data || null;
}

// Remove job
async function removeJob(id) {
	const { error } = await supabase.from("job_offer").delete().eq("id_job_offer", id);

	if (error) {
		console.error("[removeJob] error:", error);
		return false;
	}

	return true;
}

async function getAllJobs({ page = 1, limit = 20, search = null } = {}) {
	try {
		page = Number(page) || 1;
		limit = Number(limit) || 20;
		const offset = (page - 1) * limit;

		let query = supabase.from("job_offer").select("*", { count: "exact" });

		if (search) {
			query = query.or(`title.ilike.%${search}%,description.ilike.%${search}%`);
		}

		query = query.order("published_at", { ascending: false }).range(offset, offset + limit - 1);

		const { data, error, count } = await query;

		if (error) {
			console.error("[getAllJobs] error:", error);
			throw error;
		}

		// Ajouter timeAgo à toutes les offres
		const items = (data || []).map((job) => ({
			...job,
			timeAgo: getTimeAgo(job.published_at),
		}));

		return { items, page, limit, total: count || 0 };
	} catch (err) {
		console.error("getAllJobs error:", err);
		throw err;
	}
}

// Export
export { createJob, findById, searchJobs, updateJob, removeJob, getAllJobs };