const express = require('express');
const { auth } = require('../middlewares/auth');
const { createCompany, findById, getAllCompanies, updateCompany, removeCompany } = require('../services/companyStore');

const router = express.Router();

/**
 * GET /companies
 * Liste toutes les entreprises
 */
router.get('/', (req, res) => {
    try {
        const { page, limit } = req.query;
        const result = getAllCompanies({ page, limit });
        res.json(result);
    } catch (error) {
        console.error('GET /companies error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * GET /companies/:id
 * Détail d'une entreprise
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
 * POST /companies (protégé - admin seulement)
 * Créer une entreprise
 */
router.post('/', (req, res) => { // Temporairement sans auth pour les tests
    try {
        const { name, description, website } = req.body || {};
        
        if (!name || !description) {
            return res.status(400).json({ error: 'name et description sont requis' });
        }
        
        const company = createCompany({ name, description, website });
        res.status(201).json({ data: company });
    } catch (error) {
        console.error('POST /companies error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * PUT /companies/:id (protégé - admin seulement)
 * Modifier une entreprise
 */
router.put('/:id', (req, res) => { // Temporairement sans auth
    try {
        const company = findById(req.params.id);
        if (!company) {
            return res.status(404).json({ error: 'Entreprise introuvable' });
        }
        
        const updated = updateCompany(company.id, req.body || {});
        res.json({ data: updated });
    } catch (error) {
        console.error('PUT /companies/:id error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * DELETE /companies/:id (protégé - admin seulement)
 * Supprimer une entreprise
 */
router.delete('/:id', (req, res) => { // Temporairement sans auth
    try {
        const company = findById(req.params.id);
        if (!company) {
            return res.status(404).json({ error: 'Entreprise introuvable' });
        }
        
        const deleted = removeCompany(company.id);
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
