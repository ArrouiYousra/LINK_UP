<<<<<<< HEAD
import express from "express";
import auth from "../middlewares/auth.js";
import { findById, findByName, createCompany, updateCompany, removeCompany, getAllCompanies } from "../services/companyStore.js";

const router = express.Router();

/**
 * GET /companies
 * Query: page, limit, search, industry, city
 */
router.get("/", async (req, res) => {
	try {
		const { page, limit, search, industry, city } = req.query;
		const result = await getAllCompanies({ page, limit, search, industry, city });
		res.json(result);
	} catch (error) {
		console.error("GET /companies error:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

/**
 * GET /companies/:id
 */
router.get("/:id", async (req, res) => {
	try {
		const company = await findById(req.params.id);
		if (!company) {
			return res.status(404).json({ error: "Entreprise introuvable" });
		}
		res.json({ data: company });
	} catch (error) {
		console.error("GET /companies/:id error:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

/**
 * POST /companies (protégée)
 * Body: { name, description, website? }
 */
router.post("/", auth(["company", "admin"]), async (req, res) => {
	try {
		const { name, description, website, size, industry } = req.body || {};

		if (!name || !description) {
			return res.status(400).json({ error: "name et description sont requis" });
		}

		// Vérifier si l'entreprise existe déjà
		const existing = await findByName(name);
		if (existing) {
			return res.status(409).json({ error: "Cette entreprise existe déjà" });
		}

		const company = await createCompany({ name, description, website, size, industry });
		res.status(201).json({ data: company });
	} catch (error) {
		console.error("POST /companies error:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

/**
 * PUT /companies/:id (protégée)
 * Body: { name?, description?, website? }
 */
router.put("/:id", auth(["company", "admin"]), async (req, res) => {
	try {
		const company = await findById(req.params.id);
		if (!company) {
			return res.status(404).json({ error: "Entreprise introuvable" });
		}

		// Vérifier si l'utilisateur peut modifier (admin ou propriétaire)
		// Pour l'instant, on accepte tous les utilisateurs connectés
		const updated = await updateCompany(req.params.id, req.body || {});
		if (updated && updated.error) {
			return res.status(409).json({ error: updated.error });
		}

		res.json({ data: updated });
	} catch (error) {
		console.error("PUT /companies/:id error:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

/**
 * DELETE /companies/:id (protégée - admin seulement)
 */
router.delete("/:id", auth(["admin"]), async (req, res) => {
	try {
		const company = await findById(req.params.id);
		if (!company) {
			return res.status(404).json({ error: "Entreprise introuvable" });
		}

		const deleted = await removeCompany(req.params.id);
		if (!deleted) {
			return res.status(500).json({ error: "Suppression impossible" });
		}

		res.status(204).send(); // No Content
	} catch (error) {
		console.error("DELETE /companies/:id error:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

export default router;
=======
import express from "express";
import auth from "../middlewares/auth.js";
import { findById, findByName, createCompany, updateCompany, removeCompany, getAllCompanies } from "../services/companyStore.js";

const router = express.Router();

/**
 * GET /companies
 * Query: page, limit, search
 */
router.get("/", async (req, res) => {
	try {
		const { page, limit, search } = req.query;
		const result = await getAllCompanies({ page, limit, search });
		res.json({ data: result });
	} catch (error) {
		console.error("GET /companies error:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

/**
 * GET /companies/:id
 */
router.get("/:id", async (req, res) => {
	try {
		const company = await findById(req.params.id);
		if (!company) {
			return res.status(404).json({ error: "Entreprise introuvable" });
		}
		res.json({ data: company });
	} catch (error) {
		console.error("GET /companies/:id error:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

/**
 * POST /companies (protégée)
 * Body: { name, description, website? }
 */
router.post("/", auth(["company", "admin"]), async (req, res) => {
	try {
		const { name, description, website, size, industry } = req.body || {};

		if (!name || !description) {
			return res.status(400).json({ error: "name et description sont requis" });
		}

		// Vérifier si l'entreprise existe déjà
		const existing = await findByName(name);
		if (existing) {
			return res.status(409).json({ error: "Cette entreprise existe déjà" });
		}

		const company = await createCompany({ name, description, website, size, industry });
		res.status(201).json({ data: company });
	} catch (error) {
		console.error("POST /companies error:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

/**
 * PUT /companies/:id (protégée)
 * Body: { name?, description?, website? }
 */
router.put("/:id", auth(["company", "admin"]), async (req, res) => {
	try {
		const company = await findById(req.params.id);
		if (!company) {
			return res.status(404).json({ error: "Entreprise introuvable" });
		}

		// Vérifier si l'utilisateur peut modifier (admin ou propriétaire)
		// Pour l'instant, on accepte tous les utilisateurs connectés
		const updated = await updateCompany(req.params.id, req.body || {});
		if (updated && updated.error) {
			return res.status(409).json({ error: updated.error });
		}

		res.json({ data: updated });
	} catch (error) {
		console.error("PUT /companies/:id error:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

/**
 * DELETE /companies/me (protégée - entreprise seulement)
 * Supprime le compte de l'entreprise connectée
 */
router.delete("/me", auth(), async (req, res) => {
	try {
		// Vérifier que c'est bien une entreprise connectée
		const userType = req.user.type || req.user.role;
		if (userType !== "company") {
			return res.status(403).json({ error: "Seules les entreprises peuvent supprimer leur compte" });
		}

		const deleted = await removeCompany(req.user.sub);
		if (!deleted) {
			return res.status(404).json({ error: "Entreprise introuvable" });
		}

		// Token sera révoqué automatiquement
		
		res.status(204).send(); // No Content
	} catch (error) {
		console.error("DELETE /companies/me error:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

/**
 * DELETE /companies/:id (protégée - admin seulement)
 */
router.delete("/:id", auth(["admin"]), async (req, res) => {
	try {
		const company = await findById(req.params.id);
		if (!company) {
			return res.status(404).json({ error: "Entreprise introuvable" });
		}

		const deleted = await removeCompany(req.params.id);
		if (!deleted) {
			return res.status(404).json({ error: "Entreprise introuvable" });
		}

		res.status(204).send(); // No Content
	} catch (error) {
		console.error("DELETE /companies/:id error:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

export default router;
>>>>>>> main
