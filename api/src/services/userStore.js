const { randomUUID } = require('crypto');

const users = []; 
// Format attendu : { id, email, password_hash, name, role, created_at }

function findByEmail(email) {
    const e = email.trim().toLowerCase();
    return users.find(u => u.email === e) || null;
}

function findById(id) {
    return users.find(u => u.id === id) || null;
}

function createUser({ email, password_hash, name, role = 'user' }) {
    const user = {
        id: randomUUID(),
        email: email.trim().toLowerCase(),
        password_hash,
        name: name || '',
        role,
        created_at: new Date().toISOString(),
    };
    users.push(user);
    return user;
}

module.exports = { findByEmail, findById, createUser };