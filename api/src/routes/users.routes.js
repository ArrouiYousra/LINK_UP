// api/src/routes/users.routes.js
import express from 'express';
import { auth } from '../middlewares/auth.js';
import { findById, getAllUsers, createUser, updateUser, deleteUser, findByEmail } from '../services/userStore.js';

const router = express.Router();

/**
 * @swagger
 * /users/me:
 *   get:
 *     summary: Récupérer mon profil
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Profil utilisateur récupéré avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id_user:
 *                   type: string
 *                 email:
 *                   type: string
 *                 firstname:
 *                   type: string
 *                 lastname:
 *                   type: string
 *                 role:
 *                   type: string
 *                 gender:
 *                   type: string
 *                 created_at:
 *                   type: string
 *       404:
 *         description: Utilisateur non trouvé
 *       500:
 *         description: Erreur serveur
 */
router.get('/me', auth(), async (req, res) => {
    try {
        const me = await findById(req.user.sub);
        if (!me) {
            return res.status(404).json({ error: 'User not found' });
        }
        // Ne renvoie pas password_hash
        return res.json({
            id_user: me.id_user,
            email: me.email,
            firstname: me.firstname,
            lastname: me.lastname,
            role: me.role,
            gender: me.gender,
            created_at: me.created_at,
        });
    } catch (error) {
        console.error('GET /users/me error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * GET /users
 * Header: Authorization: Bearer <token>
 * Rôle: admin seulement
 */
router.get('/', auth(['admin']), async (req, res) => {
    try {
        const users = await getAllUsers();
        // Ne pas renvoyer les mots de passe
        const safeUsers = users.map(user => ({
            id_user: user.id_user,
            email: user.email,
            firstname: user.firstname,
            lastname: user.lastname,
            role: user.role,
            gender: user.gender,
            created_at: user.created_at
        }));
        return res.json({ data: safeUsers });
    } catch (error) {
        console.error('GET /users error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * POST /users
 * Body: { email, password, firstname, lastname, role?, gender? }
 * Header: Authorization: Bearer <token>
 * Rôle: admin seulement
 */
router.post('/', auth(['admin']), async (req, res) => {
    try {
        const { email, password, firstname, lastname, role = 'user', gender = null } = req.body;
        
        // Validation
        if (!email || !password || !firstname || !lastname) {
            return res.status(400).json({ error: 'Email, password, firstname et lastname sont requis' });
        }
        
        // Vérifier si l'email existe déjà
        const existingUser = await findByEmail(email);
        if (existingUser) {
            return res.status(409).json({ error: 'Email déjà utilisé' });
        }
        
        // Créer l'utilisateur
        const bcrypt = await import('bcryptjs');
        const password_hash = bcrypt.hashSync(password, 10);
        
        const user = await createUser({
            email,
            password_hash,
            firstname,
            lastname,
            role,
            gender
        });
        
        // Retourner sans le mot de passe
        return res.status(201).json({
            id_user: user.id_user,
            email: user.email,
            firstname: user.firstname,
            lastname: user.lastname,
            role: user.role,
            gender: user.gender,
            created_at: user.created_at
        });
    } catch (error) {
        console.error('POST /users error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * PUT /users/:id
 * Body: { firstname?, lastname?, gender? }
 * Header: Authorization: Bearer <token>
 * Rôle: utilisateur propriétaire ou admin
 */
router.put('/:id', auth(), async (req, res) => {
    try {
        const userId = req.params.id;
        const { firstname, lastname, gender } = req.body;
        
        // Vérifier que l'utilisateur existe
        const user = await findById(userId);
        if (!user) {
            return res.status(404).json({ error: 'Utilisateur introuvable' });
        }
        
        // Vérifier les permissions (propriétaire ou admin)
        if (req.user.sub !== userId && req.user.role !== 'admin') {
            return res.status(403).json({ error: 'Accès interdit' });
        }
        
        // Mettre à jour l'utilisateur
        const updatedUser = await updateUser(userId, {
            firstname,
            lastname,
            gender
        });
        
        if (!updatedUser) {
            return res.status(500).json({ error: 'Erreur lors de la mise à jour' });
        }
        
        // Retourner sans le mot de passe
        return res.json({
            id_user: updatedUser.id_user,
            email: updatedUser.email,
            firstname: updatedUser.firstname,
            lastname: updatedUser.lastname,
            role: updatedUser.role,
            gender: updatedUser.gender,
            created_at: updatedUser.created_at
        });
    } catch (error) {
        console.error('PUT /users/:id error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * DELETE /users/:id
 * Header: Authorization: Bearer <token>
 * Rôle: admin seulement
 */
router.delete('/:id', auth(['admin']), async (req, res) => {
    try {
        const userId = req.params.id;
        
        // Vérifier que l'utilisateur existe
        const user = await findById(userId);
        if (!user) {
            return res.status(404).json({ error: 'Utilisateur introuvable' });
        }
        
        // Empêcher la suppression de l'admin
        if (user.role === 'admin') {
            return res.status(403).json({ error: 'Impossible de supprimer un administrateur' });
        }
        
        // Supprimer l'utilisateur
        const deleted = await deleteUser(userId);
        if (!deleted) {
            return res.status(500).json({ error: 'Erreur lors de la suppression' });
        }
        
        return res.json({ message: 'Utilisateur supprimé avec succès' });
    } catch (error) {
        console.error('DELETE /users/:id error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

// Export
export default router;