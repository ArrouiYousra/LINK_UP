// api/src/routes/auth.routes.js
import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { findByEmail, createUser } from '../services/userStore.js';

const router = express.Router();

// Check if the email is valid
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).toLowerCase());
}

/**
 * POST /auth/signup
 * Body: { email, password, name }
 */
router.post('/signup', async (req, res) => {
    try {
        const { email, password, name} = req.body || {};

        // 1) simple validations
        if (!email || !password) {
            return res.status(400).json({ error: 'email et password sont requis' });
        }
        if (!isValidEmail(email)) {
            return res.status(400).json({ error: 'email invalide' });
        }
        if (String(password).length < 6) {
            return res.status(400).json({ error: 'password must be at least 6 characters' });
        }

        // 2) doublon email
        const exists = findByEmail(email);
        if (exists) {
            return res.status(409).json({ error: 'Email already used' });
        }

        // 3) hash mdp
        const password_hash = bcrypt.hashSync(password, 10);

        // 4) create user (default role: 'user')
        const { firstname, lastname } = req.body;
        const user = await createUser({ 
            email, 
            password_hash, 
            firstname: firstname || '', 
            lastname: lastname || '', 
            role: 'user' 
        });

        // 5) response (never return the hash)
        return res.status(201).json({ 
            id_user: user.id_user, 
            email: user.email,
            firstname: user.firstname,
            lastname: user.lastname,
            role: user.role
        });
    } catch (error) {
        console.error('Signup error:', error);
        return res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * POST /auth/login
 * Body: { email, password }
 */
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body || {};

        if (!email || !password) {
            return res.status(400).json({ error: 'email and password are required' });
        }

        const user = await findByEmail(email);
        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const ok = bcrypt.compareSync(String(password), user.password_hash);
        if (!ok) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const token = jwt.sign(
            { 
                sub: user.id_user, 
                role: user.role, 
                email: user.email 
            },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
        );

        return res.json({ token });
    } catch (error) {
        console.error('Login error:', error);
        return res.status(500).json({ error: 'Erreur serveur' });
    }
});

// Export
export default router;