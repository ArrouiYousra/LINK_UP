import express from "express";
import { auth } from "../middlewares/auth.js";
import { findById } from "../services/userStore.js";

const router = express.Router();

/**
 * GET /users/me
 * Header: Authorization: Bearer <token>
 */
router.get("/me", auth(), (req, res) => {
	try {
		const me = findById(req.user.sub);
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
			gender: me.gender,
			created_at: me.created_at,
		});
	} catch (error) {
		console.error("GET /users/me error:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

export default router;
