import { Router } from "express";
import { getAllJobOffers, getJobOfferById, createJobOffer } from "../controllers/jobOffersController.js";

const router = Router();

// GET toutes les offres
router.get("/", getAllJobOffers);

// GET une offre par ID
router.get("/:id", getJobOfferById);

// POST une nouvelle offre
router.post("/", createJobOffer);

export default router;
