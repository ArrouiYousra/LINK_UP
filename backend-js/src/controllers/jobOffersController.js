import pkg from "@prisma/client";
const { PrismaClient } = pkg;
const prisma = new PrismaClient();

/**
 * GET /job-offers
 * Récupère toutes les offres d'emploi
 */
export const getAllJobOffers = async (req, res) => {
	try {
		const offers = await prisma.job_offer.findMany(); // <-- table job_offer
		res.json(offers);
	} catch (error) {
		console.error("Erreur getAllJobOffers:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
};

/**
 * GET /job-offers/:id
 * Récupère une seule offre par ID
 */
export const getJobOfferById = async (req, res) => {
	const { id } = req.params;
	try {
		const offer = await prisma.job_offer.findUnique({
			where: { id: Number(id) },
		});

		if (!offer) {
			return res.status(404).json({ error: "Offre introuvable" });
		}

		res.json(offer);
	} catch (error) {
		console.error("Erreur getJobOfferById:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
};

/**
 * POST /job-offers
 * Crée une nouvelle offre d'emploi
 */
export const createJobOffer = async (req, res) => {
	const { title, description, location } = req.body;

	try {
		const newOffer = await prisma.job_offer.create({
			data: {
				title,
				description,
				location,
			},
		});

		res.status(201).json(newOffer);
	} catch (error) {
		console.error("Erreur createJobOffer:", error);
		res.status(500).json({ error: "Erreur serveur" });
	}
};
