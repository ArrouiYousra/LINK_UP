import supabase from "../database/db.js";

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
	const { data, error } = await supabase.from("job_offer").select("*").eq("id_job_offer", id).single();

	if (error && error.code !== "PGRST116") {
		console.error("[findById] error:", error);
		return null;
	}

	if (data) {
		// Ajouter les champs supplémentaires pour la compatibilité
		data.created_by = data.id_company; // L'entreprise qui a créé l'offre
		data.skills = data.requirements ? data.requirements.split(',').map(s => s.trim()) : [];
		// Ajouter le temps écoulé depuis publication
		data.timeAgo = getTimeAgo(data.published_at);
	}

	return data || null;
}

// Search jobs
async function searchJobs({ q, location, contractType, page = 1, limit = 20 }) {
	page = Number(page) || 1;
	limit = Number(limit) || 20;
	const offset = (page - 1) * limit;

	let query = supabase.from("job_offer").select("*", { count: "exact" });

	// Appliquer les filtres
	if (q) {
		query = query.or(`title.ilike.%${q}%,description.ilike.%${q}%`);
	}
	if (location) {
		query = query.eq("location", location);
	}
	if (contractType) {
		query = query.eq("contract_type", contractType);
	}

	// Pagination et tri
	query = query.order("published_at", { ascending: false }).range(offset, offset + limit - 1);

	const { data, error, count } = await query;

	if (error) {
		console.error("[searchJobs] error:", error);
		throw error;
	}

	// Ajouter les champs supplémentaires pour la compatibilité
	const items = (data || []).map((job) => ({
		...job,
		created_by: job.id_company, // L'entreprise qui a créé l'offre
		skills: job.requirements ? job.requirements.split(',').map(s => s.trim()) : [],
		timeAgo: getTimeAgo(job.published_at),
	}));

	return { items, page, limit, total: count || 0 };
}


// Update job
async function updateJob(id, changes = {}) {
	const allowedFields = [
		"title", "description", "location", "contract_type", "id_company",
		"salary_min", "salary_max", "salary", "remote", "experience", 
		"industry", "contract_duration", "working_time", "formation_required"
	];
	const updateData = {};

	// Filtrer les champs autorisés
	Object.keys(changes).forEach((key) => {
		if (allowedFields.includes(key) && changes[key] !== undefined) {
			// Traitement spécial pour les champs numériques
			if (["salary_min", "salary_max", "salary"].includes(key)) {
				updateData[key] = numOrNull(changes[key]);
			} else {
				updateData[key] = changes[key];
			}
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