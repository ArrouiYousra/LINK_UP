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

// Créer un admin par défaut au démarrage
function createDefaultAdmin() {
    const adminExists = users.find(u => u.role === 'admin');
    if (!adminExists) {
        const admin = createUser({
            email: 'admin@example.com',
            password_hash: require('bcryptjs').hashSync('admin123', 10),
            name: 'Admin User',
            role: 'admin'
        });
        console.log('👤 Admin créé:', admin.email, 'Mot de passe: admin123');
        return admin;
    }
    return adminExists;
}

// Créer l'admin au chargement du module
createDefaultAdmin();

module.exports = { findByEmail, findById, createUser };