import { randomUUID } from "crypto";
import pool from "../database/db.js";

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

	// Exécute la requête
	const result = await pool.query(query, values);
	const job = result.rows[0];

	return job;
}

// Find job by id
async function findById(id) {
	const query = "SELECT * FROM job_offer WHERE id_job_offer = $1";
	const result = await pool.query(query, [id]);
	const job = result.rows[0];

	if (job) {
		// Ajouter les champs supplémentaires pour la compatibilité
		job.views = 0;
		job.created_by = null;
		job.skills = [];
		job.salary_min = null;
		job.salary_max = null;
	}

	return job || null;
}

// Search jobs
async function searchJobs({ q, location, contractType, page = 1, limit = 20 }) {
	page = Number(page) || 1;
	limit = Number(limit) || 20;
	const offset = (page - 1) * limit;

	let whereConditions = [];
	let values = [];
	let paramCount = 1;

	// Construire les conditions WHERE dynamiquement
	if (q) {
		whereConditions.push(`(LOWER(title) LIKE LOWER($${paramCount}) OR LOWER(description) LIKE LOWER($${paramCount}))`);
		values.push(`%${q}%`);
		paramCount++;
	}
	if (location) {
		whereConditions.push(`LOWER(location) = LOWER($${paramCount})`);
		values.push(location);
		paramCount++;
	}
	if (contractType) {
		whereConditions.push(`LOWER(contract_type) = LOWER($${paramCount})`);
		values.push(contractType);
		paramCount++;
	}

	const whereClause = whereConditions.length > 0 ? `WHERE ${whereConditions.join(" AND ")}` : "";

	// Requête pour compter le total
	const countQuery = `SELECT COUNT(*) as total FROM job_offer ${whereClause}`;
	const countResult = await pool.query(countQuery, values);
	const total = parseInt(countResult.rows[0].total);

	// Requête pour récupérer les données avec pagination
	const dataQuery = `
        SELECT * FROM job_offer 
        ${whereClause}
        ORDER BY published_at DESC 
        LIMIT $${paramCount} OFFSET $${paramCount + 1}
    `;
	values.push(limit, offset);

	const result = await pool.query(dataQuery, values);

	// Ajouter les champs supplémentaires pour la compatibilité
	const items = result.rows.map((job) => ({
		...job,
		views: 0,
		created_by: null,
		skills: [],
		salary_min: null,
		salary_max: null,
	}));

	return { items, page, limit, total };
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
	const updates = [];
	const values = [];
	let paramCount = 1;

	// Construire dynamiquement la requête UPDATE
	Object.keys(changes).forEach((key) => {
		if (allowedFields.includes(key) && changes[key] !== undefined) {
			updates.push(`${key} = $${paramCount}`);
			values.push(changes[key]);
			paramCount++;
		}
	});

	if (updates.length === 0) return null;

	values.push(id); // ID en dernier paramètre
	const query = `UPDATE job_offer SET ${updates.join(", ")} WHERE id_job_offer = $${paramCount} RETURNING *`;

	const result = await pool.query(query, values);
	const job = result.rows[0];

	if (job) {
		// Ajouter les champs supplémentaires pour la compatibilité
		job.views = 0;
		job.created_by = null;
		job.skills = [];
		job.salary_min = null;
		job.salary_max = null;
	}

	return job || null;
}

// Remove job
async function removeJob(id) {
	const query = "DELETE FROM job_offer WHERE id_job_offer = $1";
	const result = await pool.query(query, [id]);
	return result.rowCount > 0;
}

async function getAllJobs({ page = 1, limit = 20, search = null } = {}) {
	try {
		page = Number(page) || 1;
		limit = Number(limit) || 20;

		let baseQuery = `SELECT * FROM job_offer`;
		const params = [];
		if (search) {
			params.push(`%${String(search).toLowerCase()}%`);
			baseQuery += ` WHERE LOWER(title) LIKE $1 OR LOWER(description) LIKE $1`;
		}
		baseQuery += ` ORDER BY published_at DESC LIMIT ${limit} OFFSET ${(page - 1) * limit}`;

		const { rows } = await pool.query(baseQuery, params);

		// Compte total
		let totalQuery = `SELECT COUNT(*) FROM job_offer`;
		if (search) totalQuery += ` WHERE LOWER(title) LIKE $1 OR LOWER(description) LIKE $1`;
		const { rows: totalRows } = await pool.query(totalQuery, params);
		const total = parseInt(totalRows[0].count, 10);

		return { items: rows, page, limit, total };
	} catch (err) {
		console.error("getAllJobs error:", err);
		throw err;
	}
}

// Export
export { createJob, findById, searchJobs, incrementViews, updateJob, removeJob, getAllJobs };
