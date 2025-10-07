const express = require('express');
const { auth } = require('../middlewares/auth');
const { createJob, findById, searchJobs, incrementViews } = require('../services/jobStore');

const router = express.Router();

/**
 * GET /jobs
 * Query: q, location, contractType, page, limit
 */
router.get('/', (req, res) => {
    const { q, location, contractType, page, limit } = req.query;
    const result = searchJobs({ q, location, contractType, page, limit });
  res.json(result); // { items, page, limit, total }
});

/**
 * POST /jobs  (protégée)
 * Body: { title, description, location?, contractType?, salaryMin?, salaryMax?, companyId? }
 * NOTE: pour démarrer, on accepte tout utilisateur connecté. Plus tard: auth(['recruiter','admin'])
 */
router.post('/', auth(), (req, res) => {
    const { title, description, location, contractType, salaryMin, salaryMax, companyId } = req.body || {};
    if (!title || !description) {
        return res.status(400).json({ error: 'title et description sont requis' });
    }

    const job = createJob({
        companyId, title, description, location, contractType, salaryMin, salaryMax,
        createdBy: req.user.sub
    });

    res.status(201).json({ data: job });
});

/**
 * GET /jobs/:id
 * Détail + incrémente compteur de vues
 */
router.get('/:id', (req, res) => {
    const job = findById(req.params.id);
    if (!job) return res.status(404).json({ error: 'Offre introuvable' });
    incrementViews(job.id);
    res.json({ data: job });
});

module.exports = router;