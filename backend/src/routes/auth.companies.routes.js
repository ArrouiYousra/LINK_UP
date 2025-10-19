import express from "express";
import jwt from "jsonwebtoken";
import auth from "../middlewares/auth.js";
import { createCompany, verifyCompanyCredentials } from "../services/companyStore.js";

const router = express.Router();

/**
 * POST /auth/companies/signup
 * Body: { name, description, website, password, recruiter_mail, recruiter_firstname, recruiter_lastname, recruiter_phone, industry, city, zip_code, country, employees_number }
 */
router.post("/signup", async (req, res) => {
	const {
		name,
		description,
		website,
		password,
		recruiter_mail,
		recruiter_firstname,
		recruiter_lastname,
		recruiter_phone,
		industry,
		city,
		zip_code,
		country,
		employees_number,
	} = req.body;

	try {
		const company = await createCompany({
			name,
			description,
			password,
			recruiter_mail,
			recruiter_firstname,
			recruiter_lastname,
			recruiter_phone,
			website,
			industry,
			city,
			zip_code,
			country,
			employees_number,
		});

		res.status(201).json({ data: company });
	} catch (error) {
		console.error("Signup company error:", error);
		res.status(500).json({ error: error.message || "Erreur serveur" });
	}
});

/**
 * POST /auth/companies/login
 * Body: { recruiter_mail, password }
 */
router.post("/login", async (req, res) => {
	// Debug incoming body
	try {
		console.debug("POST /auth/companies/login body:", JSON.stringify(req.body));
	} catch (e) {
		console.debug("POST /auth/companies/login body (non-serializable)");
	}

	const { recruiter_mail, password } = req.body || {};

	// Basic validation
	if (!recruiter_mail || !password) {
		return res.status(400).json({ error: "recruiter_mail et password sont requis" });
	}

	try {
		const company = await verifyCompanyCredentials(recruiter_mail, password);
		if (!company) return res.status(401).json({ error: "Identifiants invalides" });

		// Sign a token for the company account
		const token = jwt.sign(
			{
				sub: company.id_company,
				role: "company", // Utiliser 'role' pour la cohérence avec les utilisateurs
				recruiter_mail: company.recruiter_mail,
				name: company.name,
			},
			process.env.JWT_SECRET,
			{ expiresIn: "7d" }
		);

		res.json({
			message: "Connexion entreprise réussie",
			token: token,
			company: {
				id: company.id_company,
				name: company.name,
				recruiter_mail: company.recruiter_mail
			}
		});
	} catch (error) {
		console.error("Login company error:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

/**
 * POST /auth/companies/logout
 */
router.post("/logout", auth(), (req, res) => {
	try {
		const authHeader = req.headers.authorization;
		const token = authHeader && authHeader.startsWith('Bearer ') 
			? authHeader.slice(7) 
			: req.cookies?.linkup_token; // Utiliser le bon nom de cookie
		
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
		console.error("Logout company error:", err);
		return res.status(500).json({ error: "Erreur serveur" });
	}
});

export default router;