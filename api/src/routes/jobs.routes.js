// api/src/routes/jobs.routes.js
const express = require('express');
const { auth } = require('../middlewares/auth');
const { createJob, findById, searchJobs, incrementViews, updateJob, removeJob } = require('../services/jobStore');

const router = express.Router();

/**
 * GET /jobs
 * Query: q, location, contractType, page, limit
 */
router.get('/', (req, res) => {
    try {
        const { q, location, contractType, page, limit } = req.query;
        const result = searchJobs({ q, location, contractType, page, limit });
        res.json(result); // { items, page, limit, total }
    } catch (error) {
        console.error('GET /jobs error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * POST /jobs  (protected)
 * Body: { title, description, location?, contractType?, salaryMin?, salaryMax?, companyId? }
 * NOTE: for now, we accept all connected users. Later: auth(['recruiter','admin'])
 */
router.post('/', auth(), (req, res) => {
    try {
        const { title, description, location, contractType, salaryRange, id_company, skills } = req.body || {};
        if (!title || !description) {
            return res.status(400).json({ error: 'title and description are required' });
        }

        const job = createJob({
            id_company, title, description, location, contractType, salaryRange, skills,
            createdBy: req.user.sub
        });

        res.status(201).json({ data: job });
    } catch (error) {
        console.error('POST /jobs error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * GET /jobs/:id
 * Detail + increment views counter
 */
router.get('/:id', (req, res) => {
    try {
        const job = findById(req.params.id);
        if (!job) return res.status(404).json({ error: 'Job not found' });
        incrementViews(job.id);
        res.json({ data: job });
    } catch (error) {
        console.error('GET /jobs/:id error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * PUT /jobs/:id
 * Body: { title, description, location?, contractType?, salaryRange?, companyId?, skills? }
 */
router.put('/:id', auth(), (req, res) => {
    try {
        const job = findById(req.params.id);
        if (!job) return res.status(404).json({ error: 'Job not found' });

        const isOwner = job.created_by === req.user.sub;
        const isAdmin = req.user.role === 'admin';
        if (!isOwner && !isAdmin) {
            return res.status(403).json({ error: 'You cannot modify this job' });
        }

        const updated = updateJob(job.id, req.body || {});
        return res.json({ data: updated });
    } catch (error) {
        console.error('PUT /jobs/:id error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * DELETE /jobs/:id
 * Body: { title, description, location?, contractType?, salaryRange?, companyId?, skills? }
 */
router.delete('/:id', auth(), (req, res) => {
    try {
        const job = findById(req.params.id);
        if (!job) return res.status(404).json({ error: 'Job not found' });

        const isOwner = job.created_by === req.user.sub;
        const isAdmin = req.user.role === 'admin';
        if (!isOwner && !isAdmin) {
            return res.status(403).json({ error: 'You cannot delete this job' });
        }

        const deleted = removeJob(job.id);
        if (!deleted) return res.status(500).json({ error: 'Deletion impossible' });
        return res.status(204).send(); // No Content
    } catch (error) {
        console.error('DELETE /jobs/:id error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

// Export
module.exports = router;