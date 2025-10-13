// api/src/services/userStore.js
import { randomUUID } from 'crypto';
import pool from '../database/db.js';


// Find user by email
async function findByEmail(email) {
    const e = email.trim().toLowerCase();
    const query = 'SELECT * FROM user_ WHERE email = $1';
    const result = await pool.query(query, [e]);
    return result.rows[0] || null;
}

// Find user by id
async function findById(id) {
    const query = 'SELECT * FROM user_ WHERE id_user = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
}

// Create user
async function createUser({ email, password_hash, firstname, lastname, role = 'user', gender = null }) {
    const id = randomUUID();
    const query = `
        INSERT INTO user_ (id_user, firstname, lastname, email, password, role, gender, created_at, brith_date, phone)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
        RETURNING *
    `;
    const values = [
        id,
        firstname || '',
        lastname || '',
        email.trim().toLowerCase(),
        password_hash,
        role,
        gender,
        new Date().toISOString(),
        '1990-01-01', // Valeur par défaut pour birth_date
        '0000000000'  // Valeur par défaut pour phone
    ];
    const result = await pool.query(query, values);
    return result.rows[0];
}

// Create default admin
async function createDefaultAdmin() {
    const query = 'SELECT * FROM user_ WHERE role = $1';
    const result = await pool.query(query, ['admin']);
    const adminExists = result.rows[0];
    
    if (!adminExists) {
        const bcrypt = await import('bcryptjs');
        const admin = await createUser({
            email: 'admin@example.com',
            password_hash: bcrypt.hashSync('admin123', 10),
            firstname: 'Admin',
            lastname: 'User',
            role: 'admin'
        });
        console.log('👤 Admin créé:', admin.email, 'Mot de passe: admin123');
        return admin;
    }
    return adminExists;
}

// Create default admin
createDefaultAdmin().catch(console.error);

// Get all users
async function getAllUsers() {
    const query = 'SELECT * FROM user_ ORDER BY created_at DESC';
    const result = await pool.query(query);
    return result.rows;
}

// Update user
async function updateUser(id, updateData) {
    const allowedFields = ['firstname', 'lastname', 'email', 'gender', 'role'];
    const updates = [];
    const values = [];
    let paramCount = 1;

    // Construire dynamiquement la requête UPDATE
    Object.keys(updateData).forEach(key => {
        if (allowedFields.includes(key) && updateData[key] !== undefined) {
            updates.push(`${key} = $${paramCount}`);
            values.push(updateData[key]);
            paramCount++;
        }
    });

    if (updates.length === 0) return null;

    values.push(id); // ID en dernier paramètre
    const query = `UPDATE user_ SET ${updates.join(', ')} WHERE id_user = $${paramCount} RETURNING *`;
    
    const result = await pool.query(query, values);
    return result.rows[0] || null;
}

// Delete user
async function deleteUser(id) {
    const query = 'DELETE FROM user_ WHERE id_user = $1';
    const result = await pool.query(query, [id]);
    return result.rowCount > 0;
}

// Export
export { findByEmail, findById, createUser, getAllUsers, updateUser, deleteUser };