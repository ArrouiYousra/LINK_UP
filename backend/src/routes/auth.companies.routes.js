import express from "express";
import jwt from "jsonwebtoken";
import { createCompany, verifyCompanyCredentials } from "../services/companyStore.js";

const router = express.Router();

router.post("/signup", async (req, res) => {
	const { name, description, website, password } = req.body;
	try {
		const company = await createCompany({ name, description, website, password });
		res.status(201).json({ data: company });
	} catch (error) {
		console.error("Signup company error:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

router.post("/login", async (req, res) => {
	const { name, password } = req.body;
	try {
		const company = await verifyCompanyCredentials(name, password);
		if (!company) return res.status(401).json({ error: "Identifiants invalides" });

		const token = jwt.sign(
			{
				sub: company.id_company,
				type: "company",
				name: company.name,
			},
			process.env.JWT_SECRET,
			{ expiresIn: "7d" }
		);

		res.json({ token });
	} catch (error) {
		console.error("Login company error:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

export default router;
