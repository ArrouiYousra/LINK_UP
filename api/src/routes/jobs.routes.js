// const express = require('express');
// const { auth } = require('../middlewares/auth');
// const { createJob, findById, searchJobs, incrementViews, updateJob, removeJob } = require('../services/jobStore');
import { auth } from "../middlewares/auth.js";
import express from "express";
import { createJob, findById, searchJobs, incrementViews, updateJob, removeJob } from "../services/jobStore.js";
const router = express.Router();

/**
 * GET /jobs
 * Query: q, location, contractType, page, limit
 */
router.get("/", async (req, res) => {
	try {
		const { q, location, contractType, page, limit } = req.query;
		const result = await searchJobs({ q, location, contractType, page, limit });
		res.json(result); // { items, page, limit, total }
	} catch (error) {
		console.error("GET /jobs error:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

/**
 * POST /jobs  (protégée)
 * Body: { title, description, location?, contractType?, salaryMin?, salaryMax?, companyId? }
 * NOTE: pour démarrer, on accepte tout utilisateur connecté. Plus tard: auth(['recruiter','admin'])
 */
router.post("/", auth(), async (req, res) => {
	try {
		const {
			title,
			description,
			location,
			contract_type,
			min,
			max,
			salary,
			remote,
			experience,
			industry,
			contract_duration,
			working_time,
			formation_required,
			id_company,
		} = req.body || {};

		const job = await createJob({
			title,
			description,
			location,
			contract_type,
			min,
			max,
			salary,
			remote,
			experience,
			industry,
			contract_duration,
			working_time,
			formation_required,
			id_company,
		});

		res.status(201).json({ data: job });
	} catch (error) {
		console.error("POST /jobs error:", error);
		res.status(500).json({ error: "Erreur serveur lors de la création du job" });
	}
});

/**
 * GET /jobs/:id
 * Détail + incrémente compteur de vues
 */
router.get("/:id", async (req, res) => {
	try {
		const job = await findById(req.params.id);
		if (!job) return res.status(404).json({ error: "Offre introuvable" });
		await incrementViews(job.id_job_offer || job.id || job.id_job_offer);
		res.json({ data: job });
	} catch (error) {
		console.error("GET /jobs/:id error:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

/**
 * PUT /jobs/:id
 * Body: { title, description, location?, contractType?, salaryRange?, companyId?, skills? }
 */
router.put("/:id", auth(), async (req, res) => {
	try {
		const job = await findById(req.params.id);
		if (!job) return res.status(404).json({ error: "Offre introuvable" });

		const isOwner = job.created_by === req.user.sub;
		const isAdmin = req.user.role === "admin";
		if (!isOwner && !isAdmin) {
			return res.status(403).json({ error: "Vous ne pouvez pas modifier cette offre" });
		}

		const updated = await updateJob(job.id_job_offer || job.id || req.params.id, req.body || {});
		return res.json({ data: updated });
	} catch (error) {
		console.error("PUT /jobs/:id error:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

/**
 * DELETE /jobs/:id
 * Body: { title, description, location?, contractType?, salaryRange?, companyId?, skills? }
 */
router.delete("/:id", auth(), async (req, res) => {
	try {
		const job = await findById(req.params.id);
		if (!job) return res.status(404).json({ error: "Offre introuvable" });

		const isOwner = job.created_by === req.user.sub;
		const isAdmin = req.user.role === "admin";
		if (!isOwner && !isAdmin) {
			return res.status(403).json({ error: "Vous ne pouvez pas supprimer cette offre" });
		}

		const deleted = await removeJob(job.id_job_offer || job.id || req.params.id);
		if (!deleted) return res.status(500).json({ error: "Suppression impossible" });
		return res.status(204).send(); // No Content
	} catch (error) {
		console.error("DELETE /jobs/:id error:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

export default router;
