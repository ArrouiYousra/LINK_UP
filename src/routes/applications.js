import { Router } from "express";
import { getAllApplications, createApplication } from "../controllers/applicationsController.js";

const router = Router();

router.get("/", getAllApplications);
router.post("/", createApplication);

export default router;
