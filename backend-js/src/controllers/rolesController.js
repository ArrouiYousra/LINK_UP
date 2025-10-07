import pkg from "@prisma/client";
const { PrismaClient } = pkg;
const prisma = new PrismaClient();

export const getAllRoles = async (req, res) => {
	try {
		const roles = await prisma.role_user.findMany();
		res.json(roles);
	} catch (error) {
		console.error("Erreur getAllRoles:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
};

export const createRole = async (req, res) => {
	const { role_user } = req.body;
	if (!role_user) return res.status(400).json({ error: "role_user requis" });
	try {
		const created = await prisma.role_user.create({ data: { role_user } });
		res.status(201).json(created);
	} catch (error) {
		console.error("Erreur createRole:", error);
		if (error?.code === "P2002") return res.status(409).json({ error: "role_user déjà existant" });
		res.status(500).json({ error: "Erreur serveur" });
	}
};
