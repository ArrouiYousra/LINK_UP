import pkg from "@prisma/client";
const { PrismaClient } = pkg;
const prisma = new PrismaClient();

export const getAllApplications = async (req, res) => {
	try {
		const apps = await prisma.apply.findMany();
		res.json(apps);
	} catch (error) {
		console.error("Erreur getAllApplications:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
};

export const createApplication = async (req, res) => {
	const { id_user, id_job_offer, status } = req.body;
	if (!id_user || !id_job_offer) return res.status(400).json({ error: "Champs requis manquants" });
	try {
		const created = await prisma.apply.create({
			data: {
				id_user: Number(id_user),
				id_job_offer: Number(id_job_offer),
				application_date: new Date(),
				status: status ?? "pending",
			},
		});
		res.status(201).json(created);
	} catch (error) {
		console.error("Erreur createApplication:", error);
		// PK composite conflict
		if (error?.code === "P2002") {
			return res.status(409).json({ error: "Application déjà existante" });
		}
		res.status(500).json({ error: "Erreur serveur" });
	}
};
