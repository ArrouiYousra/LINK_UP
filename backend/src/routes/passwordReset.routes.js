import express from "express";
import { requestPasswordReset, resetPassword } from "../services/passwordResetStore.js";

const router = express.Router();

/**
 * POST /password/forgot
 * Envoie un mail avec un lien de réinitialisation
 */
router.post("/forgot", async (req, res) => {
	try {
		const { email } = req.body;
		if (!email) return res.status(400).json({ error: "Email requis" });

		const result = await requestPasswordReset(email);
		if (result.error) return res.status(400).json({ error: result.error });

		res.json({ message: "Email de réinitialisation envoyé" });
	} catch (error) {
		console.error("POST /password/forgot error:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

/**
 * POST /password/reset
 * Réinitialise le mot de passe avec le token reçu
 */
router.post("/reset", async (req, res) => {
	try {
		const { token, newPassword } = req.body;
		if (!token || !newPassword) {
			return res.status(400).json({ error: "Token et nouveau mot de passe requis" });
		}

		const result = await resetPassword(token, newPassword);
		if (result.error) return res.status(400).json({ error: result.error });

		res.json({ message: "Mot de passe mis à jour avec succès" });
	} catch (error) {
		console.error("POST /password/reset error:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

export default router;
