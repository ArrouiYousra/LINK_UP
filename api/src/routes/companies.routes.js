const express = require('express');
const { auth } = require('../middlewares/auth');
const { 
    findById, 
    findByName, 
    createCompany, 
    updateCompany, 
    removeCompany, 
    getAllCompanies 
} = require('../services/companyStore');

const router = express.Router();

/**
 * GET /companies
 * Query: page, limit, search
 */
router.get('/', (req, res) => {
    try {
        const { page, limit, search } = req.query;
        const result = getAllCompanies({ page, limit, search });
        res.json(result);
    } catch (error) {
        console.error('GET /companies error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * GET /companies/:id
 */
router.get('/:id', (req, res) => {
    try {
        const company = findById(req.params.id);
        if (!company) {
            return res.status(404).json({ error: 'Entreprise introuvable' });
        }
        res.json({ data: company });
    } catch (error) {
        console.error('GET /companies/:id error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * POST /companies (protégée)
 * Body: { name, description, website? }
 */
router.post('/', auth(), (req, res) => {
    try {
        const { name, description, website } = req.body || {};
        
        if (!name || !description) {
            return res.status(400).json({ error: 'name et description sont requis' });
        }

        // Vérifier si l'entreprise existe déjà
        const existing = findByName(name);
        if (existing) {
            return res.status(409).json({ error: 'Cette entreprise existe déjà' });
        }

        const company = createCompany({ name, description, website });
        res.status(201).json({ data: company });
    } catch (error) {
        console.error('POST /companies error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * PUT /companies/:id (protégée)
 * Body: { name?, description?, website? }
 */
router.put('/:id', auth(), (req, res) => {
    try {
        const company = findById(req.params.id);
        if (!company) {
            return res.status(404).json({ error: 'Entreprise introuvable' });
        }

        // Vérifier si l'utilisateur peut modifier (admin ou propriétaire)
        // Pour l'instant, on accepte tous les utilisateurs connectés
        const updated = updateCompany(req.params.id, req.body || {});
        if (updated && updated.error) {
            return res.status(409).json({ error: updated.error });
        }

        res.json({ data: updated });
    } catch (error) {
        console.error('PUT /companies/:id error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * DELETE /companies/:id (protégée - admin seulement)
 */
router.delete('/:id', auth(['admin']), (req, res) => {
    try {
        const company = findById(req.params.id);
        if (!company) {
            return res.status(404).json({ error: 'Entreprise introuvable' });
        }

        const deleted = removeCompany(req.params.id);
        if (!deleted) {
            return res.status(500).json({ error: 'Suppression impossible' });
        }

        res.status(204).send(); // No Content
    } catch (error) {
        console.error('DELETE /companies/:id error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

module.exports = router;
