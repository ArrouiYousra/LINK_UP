import pkg from "@prisma/client";
const { PrismaClient } = pkg;
const prisma = new PrismaClient();

export const getAllUsers = async (req, res) => {
	try {
		const users = await prisma.user_.findMany({
			select: {
				id_user: true,
				firstname: true,
				lastname: true,
				email: true,
				created_at: true,
				gender: true,
				id_role_user: true,
			},
		});

		res.json(users);
	} catch (error) {
		console.error("Erreur getAllUsers:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
};

export const getUserById = async (req, res) => {
	const { id } = req.params;
	try {
		const user = await prisma.user_.findUnique({
			where: { id_user: Number(id) },
			select: {
				id_user: true,
				firstname: true,
				lastname: true,
				email: true,
				created_at: true,
				gender: true,
				id_role_user: true,
			},
		});

		if (!user) return res.status(404).json({ error: "Utilisateur introuvable" });

		res.json(user);
	} catch (error) {
		console.error("Erreur getUserById:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
};

export const createUser = async (req, res) => {
	const { firstname, lastname, email, password, id_role_user, gender } = req.body;

	if (!firstname || !lastname || !email || !password || !id_role_user) {
		return res.status(400).json({ error: "Champs requis manquants" });
	}

	try {
		// Vérifier que le rôle existe
		const role = await prisma.role_user.findUnique({ where: { id_role_user: Number(id_role_user) } });
		if (!role) {
			return res.status(400).json({ error: "role_user introuvable. Créez d'abord le rôle ou utilisez un id_role_user valide." });
		}

		const created = await prisma.user_.create({
			data: {
				firstname,
				lastname,
				email,
				password,
				created_at: new Date(),
				gender: gender ?? null,
				id_role_user: Number(id_role_user),
			},
			select: { id_user: true, firstname: true, lastname: true, email: true },
		});

		res.status(201).json(created);
	} catch (error) {
		console.error("Erreur createUser:", error?.message || error, error);
		if (error?.code === "P2002") {
			return res.status(409).json({ error: "Email déjà utilisé" });
		}
		if (error?.code === "P2003") {
			return res.status(400).json({ error: "Clé étrangère invalide (vérifiez id_role_user)." });
		}
		res.status(500).json({ error: "Erreur serveur" });
	}
};
