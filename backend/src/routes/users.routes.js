import express from "express";
import { auth } from "../middlewares/auth.js";
import { findById, getAllUsers, updateUser, deleteUser } from "../services/userStore.js";

const router = express.Router();

/**
 * GET /users/me
 * Header: Authorization: Bearer <token>
 */
router.get("/me", auth(), async (req, res) => {
	try {
		const me = await findById(req.user.sub);
		if (!me) {
			return res.status(404).json({ error: "Utilisateur introuvable" });
		}
		// Ne renvoie pas password_hash
		return res.json({
			id_user: me.id_user,
			email: me.email,
			firstname: me.firstname,
			lastname: me.lastname,
			role: me.role,
			created_at: me.created_at,
		});
	} catch (error) {
		console.error("GET /users/me error:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

/**
 * PUT /users/me (protégée)
 * Body: { firstname?, lastname?, phone? }
 */
router.put("/me", auth(), async (req, res) => {
	try {
		const { firstname, lastname, phone } = req.body || {};
		
		const updated = await updateUser(req.user.sub, { firstname, lastname, phone });
		if (!updated) {
			return res.status(404).json({ error: "Utilisateur introuvable" });
		}

		res.json({
			id_user: updated.id_user,
			email: updated.email,
			firstname: updated.firstname,
			lastname: updated.lastname,
			role: updated.role,
			phone: updated.phone,
			updated_at: updated.updated_at
		});
	} catch (error) {
		console.error("PUT /users/me error:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

/**
 * DELETE /users/me (protégée)
 * Supprime le compte de l'utilisateur connecté
 */
router.delete("/me", auth(), async (req, res) => {
	try {
		const deleted = await deleteUser(req.user.sub);
		if (!deleted) {
			return res.status(404).json({ error: "Utilisateur introuvable" });
		}

		// Token sera révoqué automatiquement
		
		res.status(204).send(); // No Content
	} catch (error) {
		console.error("DELETE /users/me error:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

router.get("/", async (_, res) => {
	try {
		const users = await getAllUsers();
		res.json({ data: users });
	} catch (err) {
		console.error("GET /users error:", err);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

export default router;
