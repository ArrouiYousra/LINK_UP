// api/src/services/companyStore.js
import { randomUUID } from 'crypto';
import pool from '../database/db.js';

// Find company by id
async function findById(id) {
    const query = 'SELECT * FROM company WHERE id_company = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
}

// Find company by name
async function findByName(name) {
    const searchName = String(name).trim().toLowerCase();
    const query = 'SELECT * FROM company WHERE LOWER(name) = $1';
    const result = await pool.query(query, [searchName]);
    return result.rows[0] || null;
}

// Create company
async function createCompany({ name, description, website = null, location = null, size = null }) {
    const id = randomUUID();
    const query = `
        INSERT INTO company (id_company, name, description, website, location, size, created_at)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING *
    `;
    const values = [
        id,
        String(name).trim(),
        String(description).trim(),
        website ? String(website).trim() : null,
        location ? String(location).trim() : null,
        size ? String(size).trim() : null,
        new Date().toISOString()
    ];
    const result = await pool.query(query, values);
    return result.rows[0];
}

// Update company
async function updateCompany(id, updateData) {
    const allowedFields = ['name', 'description', 'website', 'location', 'size'];
    const updates = [];
    const values = [];
    let paramCount = 1;

    // Construire dynamiquement la requête UPDATE
    Object.keys(updateData).forEach(key => {
        if (allowedFields.includes(key) && updateData[key] !== undefined) {
            updates.push(`${key} = $${paramCount}`);
            values.push(String(updateData[key]).trim());
            paramCount++;
        }
    });

    if (updates.length === 0) return null;

    values.push(id); // ID en dernier paramètre
    const query = `UPDATE company SET ${updates.join(', ')} WHERE id_company = $${paramCount} RETURNING *`;
    
    const result = await pool.query(query, values);
    return result.rows[0] || null;
}

// Remove company
async function removeCompany(id) {
    const query = 'DELETE FROM company WHERE id_company = $1';
    const result = await pool.query(query, [id]);
    return result.rowCount > 0;
}

// Get all companies with pagination and search
async function getAllCompanies({ page = 1, limit = 20, search = null } = {}) {
    let query = 'SELECT * FROM company';
    let values = [];
    let paramCount = 1;

    // Add search filter
    if (search) {
        query += ' WHERE LOWER(name) LIKE $1 OR LOWER(description) LIKE $1';
        values.push(`%${search.toLowerCase()}%`);
        paramCount++;
    }

    // Add ordering
    query += ' ORDER BY created_at DESC';

    // Add pagination
    const offset = (page - 1) * limit;
    query += ` LIMIT $${paramCount} OFFSET $${paramCount + 1}`;
    values.push(limit, offset);

    const result = await pool.query(query, values);
    
    // Get total count for pagination
    let countQuery = 'SELECT COUNT(*) FROM company';
    let countValues = [];
    if (search) {
        countQuery += ' WHERE LOWER(name) LIKE $1 OR LOWER(description) LIKE $1';
        countValues.push(`%${search.toLowerCase()}%`);
    }
    
    const countResult = await pool.query(countQuery, countValues);
    const total = parseInt(countResult.rows[0].count);

    return {
        items: result.rows,
        page: Number(page),
        limit: Number(limit),
        total,
        totalPages: Math.ceil(total / limit)
    };
}

// Export
export {
    findById,
    findByName,
    createCompany,
    updateCompany,
    removeCompany,
    getAllCompanies
};