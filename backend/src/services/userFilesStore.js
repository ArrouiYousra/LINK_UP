import supabase from "../database/db.js";

const BUCKET = process.env.SUPABASE_BUCKET || "user_files";

async function uploadFileToSupabase(id_user, file_type, file) {
	// Vérifications préliminaires
	if (!id_user) {
		throw new Error("ID utilisateur manquant");
	}
	if (!file || !file.buffer) {
		throw new Error("Fichier manquant ou invalide");
	}
	
	console.log(`[uploadFileToSupabase] Début upload - User: ${id_user}, Type: ${file_type}, Bucket: ${BUCKET}`);
	
	// file: { originalname, buffer, mimetype }
	let filename;
	
	// Pour les photos de profil, utiliser un nom fixe et supprimer l'ancienne
	if (file_type === 'photo') {
		filename = `${id_user}/profile_picture.${file.originalname.split('.').pop()}`;
		
		// Supprimer l'ancienne photo de profil si elle existe
		try {
			await supabase.storage.from(BUCKET).remove([filename]);
			console.log(`[uploadFileToSupabase] Ancienne photo supprimée: ${filename}`);
		} catch (deleteError) {
			// Ignorer l'erreur si le fichier n'existe pas
			console.log(`[uploadFileToSupabase] Aucune ancienne photo à supprimer: ${filename}`);
		}
	} else {
		// Pour les autres fichiers, utiliser le nom original avec timestamp pour éviter les conflits
		const timestamp = Date.now();
		filename = `${id_user}/${file_type}_${timestamp}_${file.originalname.replace(/\s+/g, "_")}`;
	}
	
	// Vérifier que le bucket existe
	try {
		const { data: buckets, error: listError } = await supabase.storage.listBuckets();
		if (listError) {
			console.error("Erreur lors de la vérification des buckets:", listError);
			throw new Error("Impossible de vérifier les buckets de stockage");
		}
		
		const bucketExists = buckets.some(b => b.name === BUCKET);
		if (!bucketExists) {
			console.error(`Bucket '${BUCKET}' n'existe pas. Buckets disponibles:`, buckets.map(b => b.name));
			throw new Error(`Bucket de stockage '${BUCKET}' non configuré`);
		}
		
		console.log(`[uploadFileToSupabase] Bucket '${BUCKET}' vérifié avec succès`);
	} catch (bucketError) {
		console.error("Erreur de vérification du bucket:", bucketError);
		throw bucketError;
	}
	
	// upload to storage
	console.log(`[uploadFileToSupabase] Upload vers ${BUCKET}/${filename}`);
	const { error: uploadError } = await supabase.storage.from(BUCKET).upload(filename, file.buffer, { contentType: file.mimetype });

	if (uploadError) {
		console.error("Supabase upload error:", uploadError);
		throw uploadError;
	}

	// get public url (depends on your bucket policy)
	const { data: publicData } = supabase.storage.from(BUCKET).getPublicUrl(filename);
	const publicUrl = publicData && publicData.publicUrl ? publicData.publicUrl : null;

	// Pour les photos de profil, supprimer l'ancien enregistrement avant d'insérer le nouveau
	if (file_type === 'photo') {
		try {
			await supabase
				.from("user_files")
				.delete()
				.eq('id_user', id_user)
				.eq('file_type', 'photo');
			console.log(`[uploadFileToSupabase] Ancien enregistrement photo supprimé pour l'utilisateur ${id_user}`);
		} catch (deleteError) {
			console.log(`[uploadFileToSupabase] Aucun ancien enregistrement photo à supprimer pour l'utilisateur ${id_user}`);
		}
	}

	// Insert metadata into user_files table
	const { data: insertData, error: insertError } = await supabase
		.from("user_files")
		.insert([
			{
				file_type,
				file_url: filename, // store the path in DB (schema limits varchar length)
				uploaded_at: new Date().toISOString(),
				id_user: id_user,
			},
		])
		.select()
		.single();

	if (insertError) {
		console.error("DB insert error:", insertError);
		// try to cleanup storage
		await supabase.storage
			.from(BUCKET)
			.remove([filename])
			.catch(() => {});
		throw insertError;
	}

	return { record: insertData, publicUrl };
}

/**
 * List files metadata for a user.
 */
async function listFilesForUser(id_user) {
	const { data, error } = await supabase.from("user_files").select("*").eq("id_user", id_user);
	if (error) throw error;
	return data || [];
}

async function findFileById(id_user_files) {
	const { data, error } = await supabase.from("user_files").select("*").eq("id_user_files", id_user_files).maybeSingle();
	if (error) throw error;
	return data || null;
}

async function deleteFile(id_user_files, requestingUserId) {
	// verify ownership
	const file = await findFileById(id_user_files);
	if (!file) return { deleted: false, reason: "not_found" };
	if (file.id_user !== requestingUserId) return { deleted: false, reason: "forbidden" };

	// remove from storage (file.file_url stores the path/filename)
	const { error: removeError } = await supabase.storage.from(BUCKET).remove([file.file_url]);
	if (removeError) console.warn("Supabase remove warning:", removeError);

	// remove DB record
	const { error } = await supabase.from("user_files").delete().eq("id_user_files", id_user_files);
	if (error) throw error;
	return { deleted: true };
}

/**
 * Get the profile picture URL for a user.
 * Returns the most recent photo uploaded by the user.
 */
async function getProfilePicture(id_user) {
	try {
		console.log(`[getProfilePicture] Recherche de la photo de profil pour l'utilisateur ${id_user}`);
		
		const { data, error } = await supabase
			.from('user_files')
			.select('file_url')
			.eq('id_user', id_user)
			.eq('file_type', 'photo')
			.order('uploaded_at', { ascending: false })
			.limit(1)
			.maybeSingle();
		
		if (error) {
			console.error("getProfilePicture error:", error);
			return null;
		}
		
		// Si on trouve une photo, on retourne l'URL publique
		if (data && data.file_url) {
			const { data: publicData } = supabase.storage.from(BUCKET).getPublicUrl(data.file_url);
			const publicUrl = publicData && publicData.publicUrl ? publicData.publicUrl : null;
			console.log(`[getProfilePicture] Photo trouvée: ${publicUrl}`);
			return publicUrl;
		}
		
		console.log(`[getProfilePicture] Aucune photo trouvée pour l'utilisateur ${id_user}`);
		return null;
	} catch (err) {
		console.error("getProfilePicture error:", err);
		return null;
	}
}

/**
 * Upload du logo d'une entreprise vers Supabase Storage
 * @param {number} id_company - ID de l'entreprise
 * @param {Object} file - Fichier multer { originalname, buffer, mimetype }
 * @returns {Promise<Object>} - { url, filename }
 */
async function uploadCompanyLogoToSupabase(id_company, file) {
	// Vérifications préliminaires
	if (!id_company) {
		throw new Error("ID entreprise manquant");
	}
	if (!file || !file.buffer) {
		throw new Error("Fichier manquant ou invalide");
	}
	
	console.log(`[uploadCompanyLogoToSupabase] Début upload - Company: ${id_company}, Bucket: ${BUCKET}`);
	
	// Nom du fichier pour le logo d'entreprise
	const fileExtension = file.originalname.split('.').pop();
	const filename = `companies/${id_company}/logo.${fileExtension}`;
	
	// Vérifier que le bucket existe
	try {
		const { data: buckets, error: listError } = await supabase.storage.listBuckets();
		if (listError) {
			console.error("Erreur lors de la vérification des buckets:", listError);
			throw new Error("Impossible de vérifier les buckets de stockage");
		}
		
		const bucketExists = buckets.some(b => b.name === BUCKET);
		if (!bucketExists) {
			console.error(`Bucket '${BUCKET}' n'existe pas. Buckets disponibles:`, buckets.map(b => b.name));
			throw new Error(`Bucket de stockage '${BUCKET}' non configuré`);
		}
		
		console.log(`[uploadCompanyLogoToSupabase] Bucket '${BUCKET}' trouvé`);
	} catch (error) {
		console.error("[uploadCompanyLogoToSupabase] Erreur vérification bucket:", error);
		throw error;
	}
	
	// Supprimer l'ancien logo s'il existe
	try {
		await supabase.storage.from(BUCKET).remove([filename]);
		console.log(`[uploadCompanyLogoToSupabase] Ancien logo supprimé: ${filename}`);
	} catch (deleteError) {
		// Ignorer l'erreur si le fichier n'existe pas
		console.log(`[uploadCompanyLogoToSupabase] Aucun ancien logo à supprimer: ${filename}`);
	}
	
	// Upload du nouveau fichier
	try {
		const { data, error } = await supabase.storage
			.from(BUCKET)
			.upload(filename, file.buffer, {
				contentType: file.mimetype,
				upsert: true // Remplacer si existe déjà
			});
		
		if (error) {
			console.error("[uploadCompanyLogoToSupabase] Erreur upload:", error);
			throw new Error(`Erreur lors de l'upload: ${error.message}`);
		}
		
		console.log(`[uploadCompanyLogoToSupabase] Upload réussi:`, data);
		
		// Construire l'URL publique
		const { data: publicUrlData } = supabase.storage
			.from(BUCKET)
			.getPublicUrl(filename);
		
		const publicUrl = publicUrlData.publicUrl;
		console.log(`[uploadCompanyLogoToSupabase] URL publique: ${publicUrl}`);
		
		return {
			url: publicUrl,
			filename: filename,
			path: data.path
		};
		
	} catch (error) {
		console.error("[uploadCompanyLogoToSupabase] Erreur finale:", error);
		throw error;
	}
}

export { uploadFileToSupabase, listFilesForUser, findFileById, deleteFile, getProfilePicture, uploadCompanyLogoToSupabase };
