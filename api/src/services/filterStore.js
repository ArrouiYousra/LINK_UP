// api/src/services/filterStore.js
import { randomUUID } from 'crypto';
import pool from '../database/db.js';

// Create filter
async function createFilter(filter_name) {
    // Check if the filter already exists
    const existingQuery = 'SELECT * FROM filter_ WHERE LOWER(filter_name) = $1';
    const existingResult = await pool.query(existingQuery, [filter_name.toLowerCase()]);
    
    if (existingResult.rows.length > 0) {
        return { error: 'Ce filtre existe déjà' };
    }

    const id = randomUUID();
    const query = `
        INSERT INTO filter_ (id_filter, filter_name)
        VALUES ($1, $2)
        RETURNING *
    `;
    const values = [id, String(filter_name).trim()];
    const result = await pool.query(query, values);
    return result.rows[0];
}

// Get all filters
async function getAllFilters() {
    const query = 'SELECT * FROM filter_ ORDER BY filter_name ASC';
    const result = await pool.query(query);
    return result.rows;
}

// Find filter by id
async function findById(id) {
    const query = 'SELECT * FROM filter_ WHERE id_filter = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
}

// Find filter by name
async function findByName(filter_name) {
    const query = 'SELECT * FROM filter_ WHERE LOWER(filter_name) = $1';
    const result = await pool.query(query, [filter_name.toLowerCase()]);
    return result.rows[0] || null;
}

// Update filter
async function updateFilter(id, filter_name) {
    // Check if the new name already exists
    const existingQuery = 'SELECT * FROM filter_ WHERE LOWER(filter_name) = $1 AND id_filter != $2';
    const existingResult = await pool.query(existingQuery, [filter_name.toLowerCase(), id]);
    
    if (existingResult.rows.length > 0) {
        return { error: 'Ce nom de filtre existe déjà' };
    }

    const query = `
        UPDATE filter_ 
        SET filter_name = $1 
        WHERE id_filter = $2
        RETURNING *
    `;
    const result = await pool.query(query, [String(filter_name).trim(), id]);
    return result.rows[0] || null;
}

// Remove filter
async function removeFilter(id) {
    const query = 'DELETE FROM filter_ WHERE id_filter = $1';
    const result = await pool.query(query, [id]);
    return result.rowCount > 0;
}

// Export
export {
    createFilter,
    getAllFilters,
    findById,
    findByName,
    updateFilter,
    removeFilter
};