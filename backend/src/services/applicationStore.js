import supabase from "../database/db.js";

/**
 * Créer une nouvelle candidature
 * @param {Object} applicationData - Données de la candidature
 * @returns {Object} - Candidature créée
 */
export async function createApplication(applicationData) {
	try {
		const { data, error } = await supabase
			.from("apply")
			.insert([applicationData])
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
 * Récupérer les candidatures d'un utilisateur
 * @param {number} userId - ID de l'utilisateur
 * @returns {Array} - Liste des candidatures
 */
export async function getApplicationsByUser(userId) {
	try {
		const { data, error } = await supabase
			.from("apply")
			.select(`
				*,
				job_offer!inner(
					id_job_offer,
					title,
					company!inner(
						id_company,
						name,
						logo
					)
				)
			`)
			.eq("id_user", userId)
			.order("application_date", { ascending: false });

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
 * Récupérer les candidatures pour une offre d'emploi
 * @param {number} jobId - ID de l'offre d'emploi
 * @returns {Array} - Liste des candidatures
 */
export async function getApplicationsByJob(jobId) {
	try {
		const { data, error } = await supabase
			.from("apply")
			.select(`
				*,
				user_!inner(
					id_user,
					firstname,
					lastname,
					email
				)
			`)
			.eq("id_job_offer", jobId)
			.order("application_date", { ascending: false });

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
 * Récupérer les candidatures pour une entreprise
 * @param {number} companyId - ID de l'entreprise
 * @returns {Array} - Liste des candidatures
 */
export async function getApplicationsByCompany(companyId) {
	try {
		const { data, error } = await supabase
			.from("apply")
			.select(`
				*,
				user_!inner(
					id_user,
					firstname,
					lastname,
					email
				),
				job_offer!inner(
					id_job_offer,
					title,
					company!inner(
						id_company,
						name
					)
				)
			`)
			.eq("job_offer.company.id_company", companyId)
			.order("application_date", { ascending: false });

		if (error) {
			console.error("getApplicationsByCompany error:", error);
			throw error;
		}

		return data || [];
	} catch (err) {
		console.error("getApplicationsByCompany error:", err);
		throw err;
	}
}

/**
 * Mettre à jour le statut d'une candidature
 * @param {number} userId - ID de l'utilisateur
 * @param {number} jobId - ID de l'offre d'emploi
 * @param {string} status - Nouveau statut
 * @param {string} notes - Notes optionnelles
 * @returns {Object} - Candidature mise à jour
 */
export async function updateApplicationStatus(userId, jobId, status, notes = null) {
	try {
		const updateData = { status };
		if (notes !== null) {
			updateData.notes = notes;
		}

		const { data, error } = await supabase
			.from("apply")
			.update(updateData)
			.eq("id_user", userId)
			.eq("id_job_offer", jobId)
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
 * Supprimer une candidature
 * @param {number} userId - ID de l'utilisateur
 * @param {number} jobId - ID de l'offre d'emploi
 * @returns {boolean} - Succès de la suppression
 */
export async function removeApplication(userId, jobId) {
	try {
		const { error } = await supabase
			.from("apply")
			.delete()
			.eq("id_user", userId)
			.eq("id_job_offer", jobId);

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
 * Récupérer les statistiques des candidatures
 * @param {number} companyId - ID de l'entreprise (optionnel)
 * @returns {Object} - Statistiques des candidatures
 */
export async function getApplicationStats(companyId = null) {
	try {
		let query = supabase
			.from("apply")
			.select("status, application_date");

		if (companyId) {
			query = query.eq("job_offer.company.id_company", companyId);
		}

		const { data, error } = await query;

		if (error) {
			console.error("getApplicationStats error:", error);
			throw error;
		}

		const stats = {
			total: data.length,
			pending: 0,
			accepted: 0,
			rejected: 0,
			interview: 0,
			withdrawn: 0,
			archived: 0,
			recent: 0 // Candidatures des 7 derniers jours
		};

		const sevenDaysAgo = new Date();
		sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

		data.forEach(application => {
			// Compter par statut
			if (stats.hasOwnProperty(application.status)) {
				stats[application.status]++;
			}

			// Compter les candidatures récentes
			const applicationDate = new Date(application.application_date);
			if (applicationDate >= sevenDaysAgo) {
				stats.recent++;
			}
		});

		return stats;
	} catch (err) {
		console.error("getApplicationStats error:", err);
		throw err;
	}
}

/**
 * Récupérer toutes les candidatures (pour l'admin)
 * @param {Object} options - Options de pagination et filtrage
 * @returns {Object} - Liste paginée des candidatures
 */
export async function getAllApplications(options = {}) {
	try {
		console.log('🔍 getAllApplications - Début avec options:', options);
		const { page = 1, limit = 20, search = null } = options;
		const offset = (page - 1) * limit;
		console.log('🔍 getAllApplications - Paramètres calculés:', { page, limit, offset, search });

		let query = supabase
			.from("apply")
			.select(`
				*,
				user_!inner(
					id_user,
					firstname,
					lastname,
					email
				),
				job_offer!inner(
					id_job_offer,
					title,
					company!inner(
						id_company,
						name
					)
				)
			`, { count: "exact" });

		// Filtre de recherche
		if (search) {
			console.log('🔍 getAllApplications - Ajout du filtre de recherche:', search);
			query = query.or(`user_.firstname.ilike.%${search}%,user_.lastname.ilike.%${search}%,job_offer.title.ilike.%${search}%,job_offer.company.name.ilike.%${search}%`);
		}

		query = query
			.order("application_date", { ascending: false })
			.range(offset, offset + limit - 1);

		console.log('🔍 getAllApplications - Exécution de la requête Supabase...');
		const { data, error, count } = await query;
		console.log('🔍 getAllApplications - Résultat Supabase:', { 
			dataLength: data?.length, 
			error: error?.message || error, 
			count,
			firstItem: data?.[0] ? {
				id_user: data[0].id_user,
				id_job_offer: data[0].id_job_offer,
				user_: data[0].user_,
				job_offer: data[0].job_offer
			} : null
		});

		if (error) {
			console.error("❌ getAllApplications error:", error);
			throw error;
		}

		// Enrichir les données avec les informations jointes
		console.log('🔍 getAllApplications - Enrichissement des données...');
		const enrichedData = (data || []).map(application => ({
			...application,
			user_name: `${application.user_?.firstname || ''} ${application.user_?.lastname || ''}`.trim(),
			job_title: application.job_offer?.title || '',
			company_name: application.job_offer?.company?.name || '',
			user_email: application.user_?.email || '',
			profile_picture: null // Pas de colonne profile_picture dans la table user_
		}));

		const result = {
			data: enrichedData,
			pagination: {
				page,
				limit,
				total: count || 0,
				totalPages: Math.ceil((count || 0) / limit)
			}
		};

		console.log('✅ getAllApplications - Résultat final:', {
			dataLength: result.data.length,
			pagination: result.pagination,
			firstItem: result.data[0] ? {
				id_user: result.data[0].id_user,
				id_job_offer: result.data[0].id_job_offer,
				user_name: result.data[0].user_name,
				job_title: result.data[0].job_title,
				company_name: result.data[0].company_name
			} : null
		});

		return result;
	} catch (err) {
		console.error("❌ getAllApplications error:", err);
		throw err;
	}
}
