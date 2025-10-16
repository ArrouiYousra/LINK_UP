import supabase from "../database/db.js";
/**
 * Crée une nouvelle candidature
 */
export async function createApplication({ id_user, id_job_offer, status = "pending" }) {
	try {
		// Vérifier si la candidature existe déjà
		const { data: existing } = await supabase
			.from('apply')
			.select('*')
			.eq('id_user', id_user)
			.eq('id_job_offer', id_job_offer)
			.single();

		if (existing) {
			return { error: "Vous avez déjà postulé à cette offre" };
		}

		// Insère la nouvelle candidature
		const { data, error } = await supabase
			.from('apply')
			.insert({
				id_user,
				id_job_offer,
				status: status.trim()
			})
			.select()
			.single();

		if (error) {
			console.error("createApplication error:", error);
			throw error;
		}

		return data;
	} catch (err) {
		console.error("createApplication error:", err);
		throw err;
	}
}

/**
 * Récupère toutes les candidatures d'un utilisateur
 */
export async function getApplicationsByUser(id_user) {
	try {
		const { data, error } = await supabase
			.from('apply')
			.select('*')
			.eq('id_user', id_user)
			.order('application_date', { ascending: false });

		if (error) {
			console.error("getApplicationsByUser error:", error);
			throw error;
		}

		return data || [];
	} catch (err) {
		console.error("getApplicationsByUser error:", err);
		throw err;
	}
}

/**
 * Récupère toutes les candidatures pour une offre donnée
 */
export async function getApplicationsByJob(id_job_offer) {
	try {
		const { data, error } = await supabase
			.from('apply')
			.select('*')
			.eq('id_job_offer', id_job_offer)
			.order('application_date', { ascending: false });

		if (error) {
			console.error("getApplicationsByJob error:", error);
			throw error;
		}

		return data || [];
	} catch (err) {
		console.error("getApplicationsByJob error:", err);
		throw err;
	}
}

/**
 * Met à jour le statut d'une candidature
 */
export async function updateApplicationStatus(id_user, id_job_offer, newStatus) {
	try {
		const { data, error } = await supabase
			.from('apply')
			.update({ status: newStatus.trim() })
			.eq('id_user', id_user)
			.eq('id_job_offer', id_job_offer)
			.select()
			.single();

		if (error) {
			console.error("updateApplicationStatus error:", error);
			throw error;
		}

		return data;
	} catch (err) {
		console.error("updateApplicationStatus error:", err);
		throw err;
	}
}

/**
 * Supprime une candidature
 */
export async function removeApplication(id_user, id_job_offer) {
	try {
		const { error } = await supabase
			.from('apply')
			.delete()
			.eq('id_user', id_user)
			.eq('id_job_offer', id_job_offer);

		if (error) {
			console.error("removeApplication error:", error);
			throw error;
		}

		return true;
	} catch (err) {
		console.error("removeApplication error:", err);
		throw err;
	}
}

/**
 * Statistiques globales sur les candidatures
 */
export async function getApplicationStats() {
	try {
		// Compter le total
		const { count: total, error: totalError } = await supabase
			.from('apply')
			.select('*', { count: 'exact', head: true });

		if (totalError) {
			console.error("getApplicationStats total error:", totalError);
			throw totalError;
		}

		// Compter par statut
		const { data: byStatusData, error: statusError } = await supabase
			.from('apply')
			.select('status');

		if (statusError) {
			console.error("getApplicationStats status error:", statusError);
			throw statusError;
		}

		const byStatus = {};
		if (byStatusData) {
			byStatusData.forEach(row => {
				byStatus[row.status] = (byStatus[row.status] || 0) + 1;
			});
		}

		return { total: total || 0, byStatus };
	} catch (err) {
		console.error("getApplicationStats error:", err);
		throw err;
	}
}

/**
 * Récupère toutes les candidatures (admin seulement)
 */
export async function getAllApplications() {
	try {
		const { data, error } = await supabase
			.from('apply')
			.select('*')
			.order('application_date', { ascending: false });

		if (error) {
			console.error("getAllApplications error:", error);
			throw error;
		}

		return data || [];
	} catch (err) {
		console.error("getAllApplications error:", err);
		throw err;
	}
}
