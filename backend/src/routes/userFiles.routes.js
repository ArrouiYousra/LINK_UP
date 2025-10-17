import express from "express";
import multer from "multer";
<<<<<<< HEAD
import { auth } from "../middlewares/auth.js";
import { uploadFileToSupabase, listFilesForUser, deleteFile, getProfilePicture } from "../services/userFilesStore.js";
import supabase from "../database/db.js";
=======
import auth from "../middlewares/auth.js";
import { uploadFileToSupabase, listFilesForUser, deleteFile } from "../services/userFilesStore.js";
>>>>>>> merge-backend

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
 * GET /user-files/profile-picture
 * Header: Authorization
 * Returns the profile picture URL for the authenticated user
 */
router.get("/profile-picture", auth(), async (req, res) => {
	try {
		console.log(`[GET /user-files/profile-picture] Utilisateur: ${req.user.sub}`);
		const id_user = req.user.sub;
		const profilePicture = await getProfilePicture(id_user);
		
		console.log(`[GET /user-files/profile-picture] Photo de profil: ${profilePicture || 'Aucune'}`);
		res.json({ data: { profile_picture: profilePicture } });
	} catch (err) {
		console.error("GET /user-files/profile-picture error:", err);
		res.status(500).json({ error: "Erreur serveur" });
	}
});

/**
 * DELETE /user-files/profile-picture
 * Header: Authorization
 * Supprime la photo de profil de l'utilisateur authentifié
 */
router.delete("/profile-picture", auth(), async (req, res) => {
	try {
		const id_user = req.user.sub;
		console.log(`[DELETE /user-files/profile-picture] Suppression de la photo de profil pour l'utilisateur: ${id_user}`);
		
		// Trouver le fichier photo de profil
		const { data: profilePictureFile, error: findError } = await supabase
			.from('user_files')
			.select('id_user_files, file_url')
			.eq('id_user', id_user)
			.eq('file_type', 'photo')
			.order('uploaded_at', { ascending: false })
			.limit(1)
			.maybeSingle();
		
		if (findError) {
			console.error("Erreur lors de la recherche de la photo de profil:", findError);
			return res.status(500).json({ error: "Erreur serveur" });
		}
		
		if (!profilePictureFile) {
			console.log(`[DELETE /user-files/profile-picture] Aucune photo de profil trouvée pour l'utilisateur ${id_user} - considéré comme succès`);
			return res.status(200).json({ 
				message: "Aucune photo de profil à supprimer",
				success: true 
			});
		}
		
		// Supprimer le fichier de Supabase Storage
		const { error: storageError } = await supabase.storage
			.from('user-files')
			.remove([profilePictureFile.file_url]);
		
		if (storageError) {
			console.error("Erreur lors de la suppression du fichier de storage:", storageError);
			// Continuer même si la suppression du storage échoue
		}
		
		// Supprimer l'enregistrement de la base de données
		const { error: deleteError } = await supabase
			.from('user_files')
			.delete()
			.eq('id_user_files', profilePictureFile.id_user_files);
		
		if (deleteError) {
			console.error("Erreur lors de la suppression de l'enregistrement:", deleteError);
			return res.status(500).json({ error: "Erreur serveur" });
		}
		
		console.log(`[DELETE /user-files/profile-picture] Photo de profil supprimée avec succès pour l'utilisateur ${id_user}`);
		return res.status(200).json({ 
			message: "Photo de profil supprimée avec succès",
			success: true 
		});
	} catch (err) {
		console.error("DELETE /user-files/profile-picture error:", err);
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
