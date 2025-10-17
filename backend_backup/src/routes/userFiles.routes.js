import express from "express";
import multer from "multer";
import { auth } from "../middlewares/auth.js";
import { uploadFileToSupabase, listFilesForUser, deleteFile } from "../services/userFilesStore.js";

const router = express.Router();
const upload = multer(); // in-memory

/**
 * POST /user-files/upload
 * Header: Authorization
 * Form-Data: file (binary), file_type (pdf|photo)
 */
router.post("/upload", auth(), upload.single("file"), async (req, res) => {
	try {
		const id_user = req.user.sub;
		const file_type = req.body.file_type || req.file.mimetype;
		if (!req.file) return res.status(400).json({ error: "file is required" });

		const result = await uploadFileToSupabase(id_user, file_type, req.file);
		return res.status(201).json({ data: result });
	} catch (err) {
		console.error("/user-files/upload error:", err);
		return res.status(500).json({ error: "Erreur serveur" });
	}
});

/**
 * GET /user-files/me
 * Header: Authorization
 */
router.get("/me", auth(), async (req, res) => {
	try {
		const id_user = req.user.sub;
		const files = await listFilesForUser(id_user);
		res.json({ data: files });
	} catch (err) {
		console.error("GET /user-files/me error:", err);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

/**
 * DELETE /user-files/:id
 * Header: Authorization
 */
router.delete("/:id", auth(), async (req, res) => {
	try {
		const id_user = req.user.sub;
		const id = req.params.id;
		const result = await deleteFile(id, id_user);
		if (!result.deleted) {
			if (result.reason === "not_found") return res.status(404).json({ error: "Fichier introuvable" });
			if (result.reason === "forbidden") return res.status(403).json({ error: "Non autorisé" });
		}
		return res.status(204).send();
	} catch (err) {
		console.error("DELETE /user-files/:id error:", err);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

export default router;
