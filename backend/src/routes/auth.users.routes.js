import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import auth from "../middlewares/auth.js";
import { findByEmail, createUser } from "../services/userStore.js";

const router = express.Router();

/**
 * POST /auth/users/signup
 * Body: { email, password, name }
 */
router.post("/signup", async (req, res) => {
	const { email, password, firstname, lastname, role, phone, bio_pro, city, country } = req.body || {};
	
	console.log("[POST /auth/users/signup] Données reçues:", { email, firstname, lastname, phone, bio_pro, city, country });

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

		// hash du mot de passe (bcrypt async)
		const password_hash = await bcrypt.hash(String(password), 10);

		// création utilisateur avec tous les champs
		const user = await createUser({
			email,
			password_hash,
			firstname,
			lastname,
			role: role || "user",
			phone,
			bio_pro,
			city,
			country,
		});

		// Sign JWT containing minimal claims
		const token = jwt.sign(
			{
				sub: user.id_user,
				role: user.role,
				email: user.email,
			},
			process.env.JWT_SECRET,
			{ expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
		);

		// Créer un cookie sécurisé avec le token
		const cookieOptions = {
			httpOnly: true, // Empêche l'accès JavaScript côté client
			secure: process.env.NODE_ENV === "production", // HTTPS en production
			sameSite: "strict", // Protection CSRF
			maxAge: 7 * 24 * 60 * 60 * 1000, // 7 jours en millisecondes
			path: "/", // Accessible sur tout le site
		};

		res.cookie("token", token, cookieOptions);

		// Retour: ne jamais renvoyer le hash du mot de passe
		return res.status(201).json({
			message: "Inscription réussie",
			user: {
				id: user.id_user,
				email: user.email,
				firstname: user.firstname,
				lastname: user.lastname,
				role: user.role,
				phone: user.phone,
			},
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
		console.debug(
			"/auth/users/login -> findByEmail result:",
			user && typeof user === "object" ? { id_user: user.id_user, email: user.email, password_present: !!user.password } : user
		);
		if (!user) {
			return res.status(401).json({ error: "Identifiants invalides" });
		}

		// Compare provided password with stored hash
		const ok = await bcrypt.compare(String(password), user.password);
		console.debug("/auth/users/login -> bcrypt.compare result:", !!ok);
		if (!ok) {
			return res.status(401).json({ error: "Identifiants invalides" });
		}

		// Sign JWT containing minimal claims
		const token = jwt.sign(
			{
				sub: user.id_user,
				role: user.role,
				email: user.email,
			},
			process.env.JWT_SECRET,
			{ expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
		);

		// Créer un cookie sécurisé avec le token
		const cookieOptions = {
			httpOnly: true, // Empêche l'accès JavaScript côté client
			secure: process.env.NODE_ENV === "production", // HTTPS en production
			sameSite: "strict", // Protection CSRF
			maxAge: 7 * 24 * 60 * 60 * 1000, // 7 jours en millisecondes
			path: "/", // Accessible sur tout le site
		};

		res.cookie("token", token, cookieOptions);

		return res.json({
			message: "Connexion réussie",
			user: {
				id: user.id_user,
				email: user.email,
				role: user.role,
			},
		});
	} catch (error) {
		console.error("Login error:", error);
		return res.status(500).json({ error: "Erreur serveur" });
	}
});

/**
 * POST /auth/users/logout
 * Cookie: token=<token>
 */
router.post("/logout", auth(), (req, res) => {
	try {
		const token = req.cookies?.token;
		const decoded = jwt.decode(token);
		const exp = decoded && decoded.exp ? decoded.exp : null;
		// revoke token server-side (non-blocking)
		import("../services/tokenRevokeStore.js")
			.then(({ revokeToken }) => {
				revokeToken(token, exp);
			})
			.catch((e) => console.warn("revoke import err", e));

		return res.json({ ok: true });
	} catch (err) {
		console.error("Logout error:", err);
		return res.status(500).json({ error: "Erreur serveur" });
	}
});

export default router;
