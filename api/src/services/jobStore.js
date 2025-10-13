// api/src/services/jobStore.js
const pool = require('../database/db');

// { id_job_offer, title, description, location, contract_type, published_at, id_company, views, created_by }

// Convert to number or null
function numOrNull(v) {
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
}

// Create job
async function createJob({ id_company, title, description, location, contractType, salaryMin, salaryMax, salaryRange, createdBy, skills }) {
    // On accepte salaryRange OU (salaryMin + salaryMax)
    const min = salaryRange !== undefined ? numOrNull(salaryRange) : numOrNull(salaryMin);
    const max = salaryRange !== undefined ? numOrNull(salaryRange) : numOrNull(salaryMax);

    const id = randomUUID();
    const query = `
        INSERT INTO job_offer (id_job_offer, title, description, location, contract_type, published_at, id_company)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING *
    `;
    const values = [
        id,
        String(title).trim(),
        String(description).trim(),
        location ? String(location).trim() : null,
        contractType ? String(contractType).trim() : null,
        new Date().toISOString(),
        id_company || null
    ];
    
    const result = await pool.query(query, values);
    const job = result.rows[0];
    
    // Ajouter les champs supplémentaires pour la compatibilité
    job.views = 0;
    job.created_by = createdBy || null;
    job.skills = Array.isArray(skills) ? skills : [];
    job.salary_min = min;
    job.salary_max = max;
    
    return job;
}

// Find job by id
async function findById(id) {
    const query = 'SELECT * FROM job_offer WHERE id_job_offer = $1';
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

    const whereClause = whereConditions.length > 0 ? `WHERE ${whereConditions.join(' AND ')}` : '';
    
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
    const items = result.rows.map(job => ({
        ...job,
        views: 0,
        created_by: null,
        skills: [],
        salary_min: null,
        salary_max: null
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
    const allowedFields = ['title', 'description', 'location', 'contract_type', 'id_company'];
    const updates = [];
    const values = [];
    let paramCount = 1;

    // Construire dynamiquement la requête UPDATE
    Object.keys(changes).forEach(key => {
        if (allowedFields.includes(key) && changes[key] !== undefined) {
            updates.push(`${key} = $${paramCount}`);
            values.push(changes[key]);
            paramCount++;
        }
    });

    if (updates.length === 0) return null;

    values.push(id); // ID en dernier paramètre
    const query = `UPDATE job_offer SET ${updates.join(', ')} WHERE id_job_offer = $${paramCount} RETURNING *`;
    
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
    const query = 'DELETE FROM job_offer WHERE id_job_offer = $1';
    const result = await pool.query(query, [id]);
    return result.rowCount > 0;
}

// Export
module.exports = { createJob, findById, searchJobs, incrementViews, updateJob, removeJob };