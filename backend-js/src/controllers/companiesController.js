import pkg from "@prisma/client";
const { PrismaClient } = pkg;
const prisma = new PrismaClient();

export const getAllCompanies = async (req, res) => {
	try {
		const companies = await prisma.company.findMany();
		res.json(companies);
	} catch (error) {
		console.error("Erreur getAllCompanies:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
};

export const getCompanyById = async (req, res) => {
	const { id } = req.params;
	try {
		const company = await prisma.company.findUnique({ where: { id_company: Number(id) } });
		if (!company) return res.status(404).json({ error: "Entreprise introuvable" });
		res.json(company);
	} catch (error) {
		console.error("Erreur getCompanyById:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
};

export const createCompany = async (req, res) => {
	const { name, description, website } = req.body;
	if (!name || !description) return res.status(400).json({ error: "Champs requis manquants" });
	try {
		const created = await prisma.company.create({
			data: { name, description, website: website ?? null, created_at: new Date() },
		});
		res.status(201).json(created);
	} catch (error) {
		console.error("Erreur createCompany:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
};
