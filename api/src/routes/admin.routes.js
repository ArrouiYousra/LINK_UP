const express = require('express');
const { auth } = require('../middlewares/auth');
const { findByEmail, findById } = require('../services/userStore');
const { getAllCompanies } = require('../services/companyStore');
const { searchJobs } = require('../services/jobStore');
const { getApplicationStats } = require('../services/applicationStore');
const { getAllFilters } = require('../services/filterStore');

const router = express.Router();

// Middleware pour vérifier que l'utilisateur est admin
router.use(auth(['admin']));

/**
 * GET /admin/dashboard
 * Tableau de bord administrateur avec statistiques
 */
router.get('/dashboard', (req, res) => {
    try {
        const applicationStats = getApplicationStats();
        const filters = getAllFilters();
        
        // Statistiques basiques (à étendre selon les besoins)
        const stats = {
            applications: applicationStats,
            total_filters: filters.length,
            timestamp: new Date().toISOString()
        };

        res.json({ data: stats });
    } catch (error) {
        console.error('GET /admin/dashboard error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * GET /admin/users
 * Liste tous les utilisateurs (avec pagination)
 */
router.get('/users', (req, res) => {
    try {
        const { page = 1, limit = 20, search = null } = req.query;
        
        // Pour l'instant, on retourne une structure basique
        // Dans une vraie app, on ferait une requête à la DB avec pagination
        res.json({ 
            data: {
                message: 'Liste des utilisateurs - à implémenter avec la vraie DB',
                page: Number(page),
                limit: Number(limit),
                search
            }
        });
    } catch (error) {
        console.error('GET /admin/users error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * GET /admin/companies
 * Liste toutes les entreprises
 */
router.get('/companies', (req, res) => {
    try {
        const { page = 1, limit = 20, search = null } = req.query;
        const result = getAllCompanies({ page, limit, search });
        res.json({ data: result });
    } catch (error) {
        console.error('GET /admin/companies error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * GET /admin/jobs
 * Liste toutes les offres d'emploi
 */
router.get('/jobs', (req, res) => {
    try {
        const { page = 1, limit = 20, q, location, contractType } = req.query;
        const result = searchJobs({ q, location, contractType, page, limit });
        res.json({ data: result });
    } catch (error) {
        console.error('GET /admin/jobs error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * GET /admin/filters
 * Liste tous les filtres
 */
router.get('/filters', (req, res) => {
    try {
        const filters = getAllFilters();
        res.json({ data: filters });
    } catch (error) {
        console.error('GET /admin/filters error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * POST /admin/users/:userId/ban
 * Bannir un utilisateur
 */
router.post('/users/:userId/ban', (req, res) => {
    try {
        const { userId } = req.params;
        const { reason, duration } = req.body || {};
        
        const user = findById(userId);
        if (!user) {
            return res.status(404).json({ error: 'Utilisateur introuvable' });
        }

        // Logique de bannissement à implémenter
        res.json({ 
            data: { 
                message: 'Utilisateur banni avec succès',
                user_id: userId,
                reason,
                duration
            }
        });
    } catch (error) {
        console.error('POST /admin/users/:userId/ban error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * POST /admin/companies/:companyId/ban
 * Bannir une entreprise
 */
router.post('/companies/:companyId/ban', (req, res) => {
    try {
        const { companyId } = req.params;
        const { reason, duration } = req.body || {};
        
        // Logique de bannissement d'entreprise à implémenter
        res.json({ 
            data: { 
                message: 'Entreprise bannie avec succès',
                company_id: companyId,
                reason,
                duration
            }
        });
    } catch (error) {
        console.error('POST /admin/companies/:companyId/ban error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

module.exports = router;
