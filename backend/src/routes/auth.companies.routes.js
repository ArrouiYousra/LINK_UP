import express from "express";
import jwt from "jsonwebtoken";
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
    const { recruiter_mail, password } = req.body;

    try {
        const company = await verifyCompanyCredentials(recruiter_mail, password);
        if (!company) return res.status(401).json({ error: "Identifiants invalides" });

        const token = jwt.sign(
            {
                sub: company.id_company,
                type: "company",
                recruiter_mail: company.recruiter_mail,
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