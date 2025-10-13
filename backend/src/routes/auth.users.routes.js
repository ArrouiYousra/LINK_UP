import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { findByEmail, createUser } from "../services/userStore.js";

const router = express.Router();

// Function to validate email format
function isValidEmail(email) {
	return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).toLowerCase());
}

/**
 * POST /auth/users/signup
 * Body: { email, password, name }
 */
router.post("/signup", async (req, res) => {
	const { email, password, firstname, lastname, role, birth_date, phone } = req.body || {};

	try {
		// validations
		if (!email || !password) {
			return res.status(400).json({ error: "email et password sont requis" });
		}

		// doublon email
		const exists = await findByEmail(email);
		if (exists) {
			return res.status(409).json({ error: "Email déjà utilisé" });
		}

		// hash du mot de passe
		const password_hash = await bcrypt.hash(String(password), 10);

		// création utilisateur avec tous les champs
		const user = await createUser({
			email,
			password_hash,
			firstname,
			lastname,
			role: role || "user",
			birth_date,
			phone,
		});

		// retour sans le mot de passe
		return res.status(201).json({
			id_user: user.id_user,
			email: user.email,
			firstname: user.firstname,
			lastname: user.lastname,
			role: user.role,
			birth_date: user.birth_date,
			phone: user.phone,
		});
	} catch (error) {
		console.error("Signup error:", error);
		return res.status(500).json({ error: "Erreur serveur" });
	}
});

/**
 * POST /auth/users/login
 * Body: { email, password }
 */
router.post("/login", async (req, res) => {
	const { email, password } = req.body || {};
	try {
		if (!email || !password) {
			return res.status(400).json({ error: "Email et password sont requis" });
		}

		const user = await findByEmail(email);
		if (!user) {
			return res.status(401).json({ error: "Identifiants invalides" });
		}

		const ok = await bcrypt.compare(String(password), user.password_hash);
		if (!ok) {
			return res.status(401).json({ error: "Identifiants invalides" });
		}

		const token = jwt.sign(
			{
				sub: user.id_user,
				role: user.role,
				email: user.email,
			},
			process.env.JWT_SECRET,
			{ expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
		);

		return res.json({ token });
	} catch (error) {
		console.error("Login error:", error);
		return res.status(500).json({ error: "Erreur serveur" });
	}
});

export default router;
