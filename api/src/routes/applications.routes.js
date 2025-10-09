const express = require('express');
const { auth } = require('../middlewares/auth');
const { 
    createApplication, 
    getApplicationsByUser, 
    getApplicationsByJob, 
    updateApplicationStatus, 
    removeApplication,
    getApplicationStats
} = require('../services/applicationStore');

const router = express.Router();

/**
 * POST /applications (protégée)
 * Body: { id_job_offer, status? }
 */
router.post('/', auth(), (req, res) => {
    try {
        const { id_job_offer, status = 'pending' } = req.body || {};
        
        if (!id_job_offer) {
            return res.status(400).json({ error: 'id_job_offer est requis' });
        }

        const application = createApplication({
            id_user: req.user.sub,
            id_job_offer,
            status
        });

        if (application.error) {
            return res.status(409).json({ error: application.error });
        }

        res.status(201).json({ data: application });
    } catch (error) {
        console.error('POST /applications error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * GET /applications/my (protégée)
 * Récupère les candidatures de l'utilisateur connecté
 */
router.get('/my', auth(), (req, res) => {
    try {
        const applications = getApplicationsByUser(req.user.sub);
        res.json({ data: applications });
    } catch (error) {
        console.error('GET /applications/my error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * GET /applications/job/:jobId (protégée)
 * Récupère les candidatures pour une offre d'emploi
 */
router.get('/job/:jobId', auth(), (req, res) => {
    try {
        const applications = getApplicationsByJob(req.params.jobId);
        res.json({ data: applications });
    } catch (error) {
        console.error('GET /applications/job/:jobId error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * PUT /applications/:jobId/status (protégée)
 * Body: { status }
 * Met à jour le statut d'une candidature
 */
router.put('/:jobId/status', auth(), (req, res) => {
    try {
        const { status } = req.body || {};
        
        if (!status) {
            return res.status(400).json({ error: 'status est requis' });
        }

        const validStatuses = ['pending', 'accepted', 'rejected', 'interview', 'hired'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ 
                error: 'Statut invalide. Valeurs acceptées: ' + validStatuses.join(', ')
            });
        }

        const updated = updateApplicationStatus(req.user.sub, req.params.jobId, status);
        if (!updated) {
            return res.status(404).json({ error: 'Candidature introuvable' });
        }

        res.json({ data: updated });
    } catch (error) {
        console.error('PUT /applications/:jobId/status error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * DELETE /applications/:jobId (protégée)
 * Supprime une candidature
 */
router.delete('/:jobId', auth(), (req, res) => {
    try {
        const deleted = removeApplication(req.user.sub, req.params.jobId);
        if (!deleted) {
            return res.status(404).json({ error: 'Candidature introuvable' });
        }

        res.status(204).send(); // No Content
    } catch (error) {
        console.error('DELETE /applications/:jobId error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * GET /applications/stats (protégée - admin seulement)
 * Statistiques des candidatures
 */
router.get('/stats', auth(['admin']), (req, res) => {
    try {
        const stats = getApplicationStats();
        res.json({ data: stats });
    } catch (error) {
        console.error('GET /applications/stats error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

module.exports = router;
