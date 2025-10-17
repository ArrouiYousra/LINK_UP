import supabase from "../database/db.js";
const TABLE = "save";

/**
 * Sauvegarder une offre
 */
export async function saveJob(id_user, id_job_offer) {
	try {
		// Ask Supabase to return the inserted row
		const { data, error } = await supabase.from(TABLE).insert([{ id_user, id_job_offer }]).select().single();

		if (error) {
			// Supabase wraps Postgres errors differently; check message/code
			const msg = error?.message || "";
			if (msg.toLowerCase().includes("duplicate") || msg.includes("23505")) {
				return { error: "Offre déjà sauvegardée" };
			}
			throw error;
		}

		return data || null;
	} catch (err) {
		throw new Error(err.message);
	}
}

/**
 * Récupérer toutes les offres sauvegardées d’un utilisateur
 */
export async function getSavedJobs(id_user) {
	try {
		const { data, error } = await supabase
			.from(TABLE)
		.select(
			`
			id,
			saved_at,
			job_offer:id_job_offer (
				id_job_offer,
				title,
				description,
				location,
				contract_type,
				salary_min,
				salary_max,
				published_at,
				industry,
				experience,
				company:id_company (
					id_company,
					name,
					industry,
					website
				)
			)
		`
		)
			.eq("id_user", id_user);

		if (error) throw error;

		return data;
	} catch (err) {
		throw new Error(err.message);
	}
}

/**
 * Supprimer une offre sauvegardée
 */
export async function removeSavedJob(id_user, id_job_offer) {
	try {
		const { data, error } = await supabase.from(TABLE).delete().eq("id_user", id_user).eq("id_job_offer", id_job_offer).select();

		if (error) throw error;

		return data.length > 0;
	} catch (err) {
		throw new Error(err.message);
	}
}
