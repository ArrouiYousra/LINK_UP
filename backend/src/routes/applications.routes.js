import express from "express";
import { auth } from "../middlewares/auth.js";
import {
	createApplication,
	getApplicationsByUser,
	getApplicationsByJob,
	updateApplicationStatus,
	removeApplication,
	getApplicationStats,
} from "../services/applicationStore.js";

const router = express.Router();

/**
 * POST /applications (protégée)
 * 
 * AMÉLIORATION FRONTEND: Cette route a été améliorée pour :
 * - Accepter les nouvelles colonnes (notes, interview_date, is_archived)
 * - Valider les données d'entrée
 * - Ajouter des logs détaillés pour le débogage
 * 
 * Body: { 
 *   id_job_offer, 
 *   status?, 
 *   notes?, 
 *   interview_date?, 
 *   is_archived? 
 * }
 */
router.post("/", auth(), async (req, res) => {
	try {
		console.log(`[POST /applications] Nouvelle candidature - Utilisateur: ${req.user.sub}`);
		console.log(`[POST /applications] Données reçues:`, req.body);

		// EXTRACTION: Récupérer les données de la requête
		const { 
			id_job_offer, 
			status = "pending", 
			notes = null, 
			interview_date = null, 
			is_archived = false 
		} = req.body || {};

		// VALIDATION: Vérifier que l'ID de l'offre est fourni
		if (!id_job_offer) {
			console.log(`[POST /applications] Erreur: id_job_offer manquant`);
			return res.status(400).json({ error: "id_job_offer est requis" });
		}

		// VALIDATION: Vérifier que le statut est valide
		const validStatuses = ["pending", "reviewed", "interview", "accepted", "rejected", "withdrawn", "archived"];
		if (!validStatuses.includes(status)) {
			console.log(`[POST /applications] Erreur: statut invalide - ${status}`);
			return res.status(400).json({ 
				error: `Statut invalide. Statuts acceptés: ${validStatuses.join(", ")}` 
			});
		}

		// CRÉATION: Créer la candidature avec toutes les données
		const application = await createApplication({
			id_user: req.user.sub,
			id_job_offer,
			status,
			notes,
			interview_date,
			is_archived
		});

		// GESTION ERREUR: Si la candidature existe déjà
		if (application.error) {
			console.log(`[POST /applications] Candidature déjà existante: ${application.error}`);
			return res.status(409).json({ error: application.error });
		}

		console.log(`[POST /applications] Candidature créée avec succès - ID: ${application.id_user}-${application.id_job_offer}`);
		res.status(201).json({ data: application });
	} catch (error) {
		console.error("[POST /applications] Erreur serveur:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

/**
 * GET /applications/my (protégée)
 * 
 * AMÉLIORATION FRONTEND: Cette route a été améliorée pour :
 * - Récupérer les candidatures avec tous les détails (offre + entreprise)
 * - Inclure les nouvelles colonnes (notes, interview_date, is_archived)
 * - Ajouter des logs détaillés pour le débogage
 * - Gérer les paramètres de filtrage (statut, archivage)
 * 
 * Query params: status?, is_archived?
 * Récupère les candidatures de l'utilisateur connecté
 */
router.get("/my", auth(), async (req, res) => {
	try {
		console.log(`[GET /applications/my] Récupération candidatures - Utilisateur: ${req.user.sub}`);
		
		// EXTRACTION: Récupérer les paramètres de filtrage
		const { status, is_archived } = req.query;
		
		// RÉCUPÉRATION: Obtenir toutes les candidatures de l'utilisateur
		const applications = await getApplicationsByUser(req.user.sub);
		
		// FILTRAGE: Appliquer les filtres si fournis
		let filteredApplications = applications;
		
		if (status) {
			filteredApplications = filteredApplications.filter(app => app.status === status);
			console.log(`[GET /applications/my] Filtrage par statut: ${status} - ${filteredApplications.length} candidatures`);
		}
		
		if (is_archived !== undefined) {
			const archivedFilter = is_archived === 'true';
			filteredApplications = filteredApplications.filter(app => app.is_archived === archivedFilter);
			console.log(`[GET /applications/my] Filtrage par archivage: ${archivedFilter} - ${filteredApplications.length} candidatures`);
		}
		
		console.log(`[GET /applications/my] ${filteredApplications.length} candidatures retournées pour l'utilisateur ${req.user.sub}`);
		res.json({ data: filteredApplications });
	} catch (error) {
		console.error("[GET /applications/my] Erreur serveur:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

/**
 * GET /applications/job/:jobId (protégée)
 * Récupère les candidatures pour une offre d'emploi
 */
router.get("/job/:jobId", auth(), async (req, res) => {
	try {
		const applications = await getApplicationsByJob(req.params.jobId);
		res.json({ data: applications });
	} catch (error) {
		console.error("GET /applications/job/:jobId error:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

/**
 * PUT /applications/:jobId/status (protégée)
 * 
 * AMÉLIORATION FRONTEND: Cette route a été améliorée pour :
 * - Accepter les nouvelles colonnes (notes, interview_date, is_archived)
 * - Étendre les statuts valides (reviewed, withdrawn, archived)
 * - Valider les données d'entrée
 * - Ajouter des logs détaillés pour le débogage
 * 
 * Body: { 
 *   status, 
 *   notes?, 
 *   interview_date?, 
 *   is_archived? 
 * }
 * Met à jour le statut d'une candidature et les informations associées
 */
router.put("/:jobId/status", auth(), async (req, res) => {
	try {
		console.log(`[PUT /applications/:jobId/status] Mise à jour candidature - Utilisateur: ${req.user.sub}, Job: ${req.params.jobId}`);
		console.log(`[PUT /applications/:jobId/status] Données reçues:`, req.body);

		// EXTRACTION: Récupérer les données de la requête
		const { 
			status, 
			notes, 
			interview_date, 
			is_archived 
		} = req.body || {};

		// VALIDATION: Vérifier que le statut est fourni
		if (!status) {
			console.log(`[PUT /applications/:jobId/status] Erreur: status manquant`);
			return res.status(400).json({ error: "status est requis" });
		}

		// VALIDATION: Vérifier que le statut est valide (statuts étendus)
		const validStatuses = ["pending", "reviewed", "interview", "accepted", "rejected", "withdrawn", "archived"];
		if (!validStatuses.includes(status)) {
			console.log(`[PUT /applications/:jobId/status] Erreur: statut invalide - ${status}`);
			return res.status(400).json({
				error: `Statut invalide. Valeurs acceptées: ${validStatuses.join(", ")}`,
			});
		}

		// PRÉPARATION: Construire les données supplémentaires
		const additionalData = {};
		if (notes !== undefined) additionalData.notes = notes;
		if (interview_date !== undefined) additionalData.interview_date = interview_date;
		if (is_archived !== undefined) additionalData.is_archived = is_archived;

		// MISE À JOUR: Exécuter la mise à jour avec toutes les données
		const updated = await updateApplicationStatus(
			req.user.sub, 
			req.params.jobId, 
			status, 
			additionalData
		);

		if (!updated) {
			console.log(`[PUT /applications/:jobId/status] Candidature introuvable - Utilisateur: ${req.user.sub}, Job: ${req.params.jobId}`);
			return res.status(404).json({ error: "Candidature introuvable" });
		}

		console.log(`[PUT /applications/:jobId/status] Candidature mise à jour avec succès - ID: ${updated.id_user}-${updated.id_job_offer}`);
		res.json({ data: updated });
	} catch (error) {
		console.error("[PUT /applications/:jobId/status] Erreur serveur:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

/**
 * DELETE /applications/:jobId (protégée)
 * Supprime une candidature
 */
router.delete("/:jobId", auth(), async (req, res) => {
	try {
		const deleted = await removeApplication(req.user.sub, req.params.jobId);
		if (!deleted) {
			return res.status(404).json({ error: "Candidature introuvable" });
		}

		res.status(204).send(); // No Content
	} catch (error) {
		console.error("DELETE /applications/:jobId error:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

/**
 * GET /applications/stats (protégée - admin seulement)
 * Statistiques des candidatures
 */
router.get("/stats", auth(["admin"]), async (req, res) => {
	try {
		const stats = await getApplicationStats();
		res.json({ data: stats });
	} catch (error) {
		console.error("GET /applications/stats error:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

export default router;
