const { randomUUID } = require('crypto');

const users = []; 
// Format adapté au nouveau schéma : { id_user, firstname, lastname, email, password_hash, role, created_at, gender }

function findByEmail(email) {
    const e = email.trim().toLowerCase();
    return users.find(u => u.email === e) || null;
}

function findById(id) {
    return users.find(u => u.id_user === id) || null;
}

function createUser({ email, password_hash, firstname, lastname, role = 'user', gender = null }) {
    const user = {
        id_user: randomUUID(),
        firstname: firstname || '',
        lastname: lastname || '',
        email: email.trim().toLowerCase(),
        password_hash,
        role,
        gender,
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
            firstname: 'Admin',
            lastname: 'User',
            role: 'admin'
        });
        console.log('👤 Admin créé:', admin.email, 'Mot de passe: admin123');
        return admin;
    }
    return adminExists;
}

// Créer l'admin au chargement du module
createDefaultAdmin();

function getAllUsers() {
    return users;
}

module.exports = { findByEmail, findById, createUser, getAllUsers };