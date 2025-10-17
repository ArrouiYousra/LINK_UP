import supabase from "../database/db.js";

const BUCKET = process.env.SUPABASE_BUCKET || "user_files";

async function uploadFileToSupabase(id_user, file_type, file) {
	// file: { originalname, buffer, mimetype }
	const filename = `${id_user}/${file_type}_${file.originalname.replace(/\s+/g, "_")}`;
	// upload to storage
	const { data: uploadData, error: uploadError } = await supabase.storage.from(BUCKET).upload(filename, file.buffer, { contentType: file.mimetype });

	if (uploadError) {
		console.error("Supabase upload error:", uploadError);
		throw uploadError;
	}

	// get public url (depends on your bucket policy)
	const { data: publicData } = supabase.storage.from(BUCKET).getPublicUrl(filename);
	const publicUrl = publicData && publicData.publicUrl ? publicData.publicUrl : null;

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
	const { data: removeData, error: removeError } = await supabase.storage.from(BUCKET).remove([file.file_url]);
	if (removeError) console.warn("Supabase remove warning:", removeError);

	// remove DB record
	const { data, error } = await supabase.from("user_files").delete().eq("id_user_files", id_user_files);
	if (error) throw error;
	return { deleted: true };
}

export { uploadFileToSupabase, listFilesForUser, findFileById, deleteFile };
