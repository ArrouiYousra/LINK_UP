import { randomUUID } from "crypto";
import supabase from "../database/db.js";

// Convert to number or null
function numOrNull(v) {
	const n = Number(v);
	return Number.isFinite(n) ? n : null;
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

	const query = `
        INSERT INTO job_offer (	title,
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
		id_company)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
        RETURNING *
    `;

	const values = [
		title,
		description,
		location,
		contract_type,
		min,
		max,
		salary,
		remote,
		experience,
		industry,
		contract_duration,
		working_time,
		formation_required,
		id_company,
	];

	const { data, error } = await supabase
		.from('job_offer')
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
			id_company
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
	const { data, error } = await supabase
		.from('job_offer')
		.select('*')
		.eq('id_job_offer', id)
		.single();

	if (error && error.code !== 'PGRST116') {
		console.error("[findById] error:", error);
		return null;
	}

	if (data) {
		// Ajouter les champs supplémentaires pour la compatibilité
		data.views = 0;
		data.created_by = null;
		data.skills = [];
	}

	return data || null;
}

// Search jobs
async function searchJobs({ q, location, contractType, page = 1, limit = 20 }) {
	page = Number(page) || 1;
	limit = Number(limit) || 20;
	const offset = (page - 1) * limit;

	let query = supabase
		.from('job_offer')
		.select('*', { count: 'exact' });

	// Appliquer les filtres
	if (q) {
		query = query.or(`title.ilike.%${q}%,description.ilike.%${q}%`);
	}
	if (location) {
		query = query.eq('location', location);
	}
	if (contractType) {
		query = query.eq('contract_type', contractType);
	}

	// Pagination et tri
	query = query
		.order('published_at', { ascending: false })
		.range(offset, offset + limit - 1);

	const { data, error, count } = await query;

	if (error) {
		console.error("[searchJobs] error:", error);
		throw error;
	}

	// Ajouter les champs supplémentaires pour la compatibilité
	const items = (data || []).map((job) => ({
		...job,
		views: 0,
		created_by: null,
		skills: [],
		salary_min: null,
		salary_max: null,
	}));

	return { items, page, limit, total: count || 0 };
}

// Increment views
async function incrementViews(id) {
	// Pour l'instant, on ne stocke pas les vues en base
	// Cette fonction est maintenue pour la compatibilité
	return true;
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

	const { data, error } = await supabase
		.from('job_offer')
		.update(updateData)
		.eq('id_job_offer', id)
		.select()
		.single();

	if (error) {
		console.error("[updateJob] error:", error);
		return null;
	}

	if (data) {
		// Ajouter les champs supplémentaires pour la compatibilité
		data.views = 0;
		data.created_by = null;
		data.skills = [];
		data.salary_min = null;
		data.salary_max = null;
	}

	return data || null;
}

// Remove job
async function removeJob(id) {
	const { error } = await supabase
		.from('job_offer')
		.delete()
		.eq('id_job_offer', id);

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

		let query = supabase
			.from('job_offer')
			.select('*', { count: 'exact' });

		if (search) {
			query = query.or(`title.ilike.%${search}%,description.ilike.%${search}%`);
		}

		query = query
			.order('published_at', { ascending: false })
			.range(offset, offset + limit - 1);

		const { data, error, count } = await query;

		if (error) {
			console.error("[getAllJobs] error:", error);
			throw error;
		}

		return { items: data || [], page, limit, total: count || 0 };
	} catch (err) {
		console.error("getAllJobs error:", err);
		throw err;
	}
}

// Export
export { createJob, findById, searchJobs, incrementViews, updateJob, removeJob, getAllJobs };
