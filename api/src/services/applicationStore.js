// api/src/services/applicationStore.js
import { randomUUID } from 'crypto';
import pool from '../database/db.js';

// Create application
async function createApplication({ id_user, id_job_offer, status = 'pending', message = null }) {
    // Vérifier si l'utilisateur a déjà postulé
    const existingQuery = 'SELECT * FROM apply WHERE id_user = $1 AND id_job_offer = $2';
    const existingResult = await pool.query(existingQuery, [id_user, id_job_offer]);
    
    if (existingResult.rows.length > 0) {
        return { error: 'Vous avez déjà postulé à cette offre' };
    }

    const query = `
        INSERT INTO apply (id_user, id_job_offer, application_date, status, message)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *
    `;
    const values = [
        id_user,
        id_job_offer,
        new Date().toISOString(),
        status,
        message
    ];
    const result = await pool.query(query, values);
    return result.rows[0];
}

// Get applications by user
async function getApplicationsByUser(userId) {
    const query = `
        SELECT a.*, j.title, j.description, j.location, c.name as company_name
        FROM apply a
        JOIN job_offer j ON a.id_job_offer = j.id_job_offer
        JOIN company c ON j.id_company = c.id_company
        WHERE a.id_user = $1
        ORDER BY a.application_date DESC
    `;
    const result = await pool.query(query, [userId]);
    return result.rows;
}

// Get applications by job
async function getApplicationsByJob(jobId) {
    const query = `
        SELECT a.*, u.firstname, u.lastname, u.email
        FROM apply a
        JOIN user_ u ON a.id_user = u.id_user
        WHERE a.id_job_offer = $1
        ORDER BY a.application_date DESC
    `;
    const result = await pool.query(query, [jobId]);
    return result.rows;
}

// Update application status
async function updateApplicationStatus(userId, jobId, status) {
    const query = `
        UPDATE apply 
        SET status = $1 
        WHERE id_user = $2 AND id_job_offer = $3
        RETURNING *
    `;
    const result = await pool.query(query, [status, userId, jobId]);
    return result.rows[0] || null;
}

// Remove application
async function removeApplication(userId, jobId) {
    const query = 'DELETE FROM apply WHERE id_user = $1 AND id_job_offer = $2';
    const result = await pool.query(query, [userId, jobId]);
    return result.rowCount > 0;
}

// Get application statistics
async function getApplicationStats() {
    const query = `
        SELECT 
            status,
            COUNT(*) as count
        FROM apply 
        GROUP BY status
    `;
    const result = await pool.query(query);
    
    const stats = {};
    result.rows.forEach(row => {
        stats[row.status] = parseInt(row.count);
    });
    
    return stats;
}

// Export
export {
    createApplication,
    getApplicationsByUser,
    getApplicationsByJob,
    updateApplicationStatus,
    removeApplication,
    getApplicationStats
};