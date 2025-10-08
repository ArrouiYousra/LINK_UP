const express = require('express');
const { auth } = require('../middlewares/auth');
const { 
    createApplication, 
    findByUserAndJob, 
    getApplicationsByUser, 
    getApplicationsByJob,
    updateApplication, 
    removeApplicationByUserAndJob 
} = require('../services/applicationStore');

const router = express.Router();

/**
 * POST /jobs/:jobId/apply
 * Postuler à un poste
 */
router.post('/apply/:jobId', (req, res) => { // Temporairement sans auth
    try {
        const jobId = req.params.jobId;
        const userId = req.user.sub;
        
        // Vérifier si l'utilisateur a déjà postulé
        const existingApplication = findByUserAndJob(userId, jobId);
        if (existingApplication) {
            return res.status(409).json({ error: 'Vous avez déjà postulé à cette offre' });
        }
        
        const application = createApplication({ userId, jobId });
        res.status(201).json({ data: application });
    } catch (error) {
        console.error('POST /jobs/:jobId/apply error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * GET /users/:userId/applications
 * Liste des candidatures d'un utilisateur
 */
router.get('/my-applications/:userId', (req, res) => { // Temporairement sans auth
    try {
        const userId = req.params.userId;
        
        // Vérifier que l'utilisateur peut voir ses propres candidatures
        if (req.user.sub !== userId && req.user.role !== 'admin') {
            return res.status(403).json({ error: 'Accès interdit' });
        }
        
        const { page, limit } = req.query;
        const result = getApplicationsByUser(userId, { page, limit });
        res.json(result);
    } catch (error) {
        console.error('GET /users/:userId/applications error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * GET /jobs/:jobId/applications
 * Liste des candidatures pour un job (admin/recruteur)
 */
router.get('/jobs/:jobId/applications', auth(['admin']), (req, res) => {
    try {
        const jobId = req.params.jobId;
        const { page, limit } = req.query;
        const result = getApplicationsByJob(jobId, { page, limit });
        res.json(result);
    } catch (error) {
        console.error('GET /jobs/:jobId/applications error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * DELETE /applications/:id
 * Retirer une candidature
 */
router.delete('/applications/:id', auth(), (req, res) => {
    try {
        const applicationId = req.params.id;
        
        // Pour simplifier, on utilise l'ID de l'application
        // En réalité, il faudrait vérifier que l'utilisateur peut supprimer sa candidature
        const deleted = removeApplicationByUserAndJob(req.user.sub, applicationId);
        if (!deleted) {
            return res.status(404).json({ error: 'Candidature introuvable' });
        }
        
        res.status(204).send(); // No Content
    } catch (error) {
        console.error('DELETE /applications/:id error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * PUT /applications/:id/status (protégé - admin seulement)
 * Modifier le statut d'une candidature
 */
router.put('/applications/:id/status', auth(['admin']), (req, res) => {
    try {
        const { status } = req.body || {};
        
        if (!status || !['pending', 'accepted', 'rejected'].includes(status)) {
            return res.status(400).json({ error: 'Statut invalide' });
        }
        
        const updated = updateApplication(req.params.id, { status });
        if (!updated) {
            return res.status(404).json({ error: 'Candidature introuvable' });
        }
        
        res.json({ data: updated });
    } catch (error) {
        console.error('PUT /applications/:id/status error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

module.exports = router;