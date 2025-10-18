<<<<<<< HEAD
import supabase from "../database/db.js";
/**
 * Crée une nouvelle candidature
 * 
 * AMÉLIORATION FRONTEND: Cette fonction a été améliorée pour :
 * - Gérer les nouvelles colonnes (notes, interview_date, is_archived)
 * - Ajouter des logs détaillés pour le débogage
 * - Valider les données d'entrée
 * 
 * @param {Object} params - Paramètres de la candidature
 * @param {number} params.id_user - ID de l'utilisateur
 * @param {number} params.id_job_offer - ID de l'offre d'emploi
 * @param {string} params.status - Statut de la candidature (défaut: "pending")
 * @param {string} params.notes - Notes optionnelles sur la candidature
 * @param {string} params.interview_date - Date d'entretien optionnelle
 * @param {boolean} params.is_archived - Candidature archivée (défaut: false)
 * @returns {Object} Candidature créée ou erreur
 */
export async function createApplication({ 
	id_user, 
	id_job_offer, 
	status = "pending", 
	notes = null, 
	interview_date = null, 
	is_archived = false 
}) {
	try {
		console.log(`[createApplication] Création candidature - Utilisateur: ${id_user}, Offre: ${id_job_offer}, Statut: ${status}`);
		
		// VÉRIFICATION: S'assurer que l'utilisateur et l'offre existent
		if (!id_user || !id_job_offer) {
			return { error: "ID utilisateur et ID offre d'emploi requis" };
		}

		// VÉRIFICATION: Vérifier si la candidature existe déjà
		const { data: existing } = await supabase
			.from('apply')
			.select('*')
			.eq('id_user', id_user)
			.eq('id_job_offer', id_job_offer)
			.single();

		if (existing) {
			console.log(`[createApplication] Candidature déjà existante pour l'utilisateur ${id_user} et l'offre ${id_job_offer}`);
			return { error: "Vous avez déjà postulé à cette offre" };
		}

		// CRÉATION: Insérer la nouvelle candidature avec toutes les colonnes
		const { data, error } = await supabase
			.from('apply')
			.insert({
				id_user,
				id_job_offer,
				status: status.trim(),
				notes: notes || null,                    // Notes optionnelles
				interview_date: interview_date || null,  // Date d'entretien optionnelle
				is_archived: is_archived || false        // Archivage (défaut: false)
			})
			.select()
			.single();

		if (error) {
			console.error("[createApplication] Erreur Supabase lors de l'insertion:", error);
			throw error;
		}

		console.log(`[createApplication] Candidature créée avec succès - ID: ${data?.id_user}-${data?.id_job_offer}`);
		return data;
	} catch (err) {
		console.error("[createApplication] Erreur générale:", err);
		throw err;
	}
}

/**
 * Récupère toutes les candidatures d'un utilisateur avec les détails complets
 * 
 * AMÉLIORATION FRONTEND: Cette fonction a été améliorée pour inclure :
 * - Les détails de l'offre d'emploi (titre, description, localisation, etc.)
 * - Les informations de l'entreprise (nom, site web, industrie, etc.)
 * - Les nouvelles colonnes ajoutées (notes, date d'entretien, archivage)
 * 
 * @param {number} id_user - ID de l'utilisateur
 * @returns {Array} Liste des candidatures avec détails complets
 */
export async function getApplicationsByUser(id_user) {
	try {
		console.log(`[getApplicationsByUser] Récupération des candidatures pour l'utilisateur: ${id_user}`);
		
		// REQUÊTE AMÉLIORÉE: JOIN avec les tables job_offer et company
		// Cela permet d'obtenir toutes les informations nécessaires en une seule requête
		const { data, error } = await supabase
			.from('apply')
			.select(`
				*,
				job_offer (
					id_job_offer,
					title,
					description,
					location,
					contract_type,
					salary_min,
					salary_max,
					published_at,
					experience,
					industry,
					remote,
					contract_duration,
					working_time,
					formation_required,
					urgency,
					benefits,
					requirements,
					education,
					company (
						id_company,
						name,
						website,
						industry,
						city,
						country,
						logo,
						recruiter_name,
						recruiter_email
					)
				)
			`)
			.eq('id_user', id_user)
			.order('application_date', { ascending: false });

		if (error) {
			console.error("[getApplicationsByUser] Erreur Supabase:", error);
			throw error;
		}

		console.log(`[getApplicationsByUser] ${data?.length || 0} candidatures trouvées pour l'utilisateur ${id_user}`);
		
		// Retourner les données ou un tableau vide si aucune candidature
		return data || [];
	} catch (err) {
		console.error("[getApplicationsByUser] Erreur générale:", err);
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
 * Met à jour le statut d'une candidature et les informations associées
 * 
 * AMÉLIORATION FRONTEND: Cette fonction a été améliorée pour :
 * - Gérer les nouvelles colonnes (notes, interview_date, is_archived)
 * - Valider le statut avant la mise à jour
 * - Ajouter des logs détaillés pour le débogage
 * 
 * @param {number} id_user - ID de l'utilisateur
 * @param {number} id_job_offer - ID de l'offre d'emploi
 * @param {string} newStatus - Nouveau statut de la candidature
 * @param {Object} additionalData - Données supplémentaires optionnelles
 * @param {string} additionalData.notes - Notes sur la candidature
 * @param {string} additionalData.interview_date - Date d'entretien
 * @param {boolean} additionalData.is_archived - Candidature archivée
 * @returns {Object} Candidature mise à jour
 */
export async function updateApplicationStatus(id_user, id_job_offer, newStatus, additionalData = {}) {
	try {
		console.log(`[updateApplicationStatus] Mise à jour candidature - Utilisateur: ${id_user}, Offre: ${id_job_offer}, Statut: ${newStatus}`);
		
		// VALIDATION: Vérifier que les paramètres requis sont fournis
		if (!id_user || !id_job_offer || !newStatus) {
			throw new Error("ID utilisateur, ID offre d'emploi et statut requis");
		}

		// VALIDATION: Vérifier que le statut est valide
		const validStatuses = ["pending", "reviewed", "interview", "accepted", "rejected", "withdrawn", "archived"];
		if (!validStatuses.includes(newStatus.trim())) {
			throw new Error(`Statut invalide. Statuts acceptés: ${validStatuses.join(", ")}`);
		}

		// PRÉPARATION: Construire l'objet de mise à jour
		const updateData = {
			status: newStatus.trim()
		};

		// AJOUT: Inclure les données supplémentaires si fournies
		if (additionalData.notes !== undefined) {
			updateData.notes = additionalData.notes;
		}
		if (additionalData.interview_date !== undefined) {
			updateData.interview_date = additionalData.interview_date;
		}
		if (additionalData.is_archived !== undefined) {
			updateData.is_archived = additionalData.is_archived;
		}

		console.log(`[updateApplicationStatus] Données de mise à jour:`, updateData);

		// MISE À JOUR: Exécuter la requête de mise à jour
		const { data, error } = await supabase
			.from('apply')
			.update(updateData)
			.eq('id_user', id_user)
			.eq('id_job_offer', id_job_offer)
			.select()
			.single();

		if (error) {
			console.error("[updateApplicationStatus] Erreur Supabase:", error);
			throw error;
		}

		if (!data) {
			throw new Error("Candidature introuvable");
		}

		console.log(`[updateApplicationStatus] Candidature mise à jour avec succès - ID: ${data.id_user}-${data.id_job_offer}`);
		return data;
	} catch (err) {
		console.error("[updateApplicationStatus] Erreur générale:", err);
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
=======
import supabase from "../database/db.js";
/**
 * Crée une nouvelle candidature
 * 
 * AMÉLIORATION FRONTEND: Cette fonction a été améliorée pour :
 * - Gérer les nouvelles colonnes (notes, interview_date, is_archived)
 * - Ajouter des logs détaillés pour le débogage
 * - Valider les données d'entrée
 * 
 * @param {Object} params - Paramètres de la candidature
 * @param {number} params.id_user - ID de l'utilisateur
 * @param {number} params.id_job_offer - ID de l'offre d'emploi
 * @param {string} params.status - Statut de la candidature (défaut: "pending")
 * @param {string} params.notes - Notes optionnelles sur la candidature
 * @param {string} params.interview_date - Date d'entretien optionnelle
 * @param {boolean} params.is_archived - Candidature archivée (défaut: false)
 * @returns {Object} Candidature créée ou erreur
 */
export async function createApplication({ 
	id_user, 
	id_job_offer, 
	status = "pending", 
	notes = null, 
	interview_date = null, 
	is_archived = false 
}) {
	try {
		console.log(`[createApplication] Création candidature - Utilisateur: ${id_user}, Offre: ${id_job_offer}, Statut: ${status}`);
		
		// VÉRIFICATION: S'assurer que l'utilisateur et l'offre existent
		if (!id_user || !id_job_offer) {
			return { error: "ID utilisateur et ID offre d'emploi requis" };
		}

		// VÉRIFICATION: Vérifier si la candidature existe déjà
		const { data: existing } = await supabase
			.from('apply')
			.select('*')
			.eq('id_user', id_user)
			.eq('id_job_offer', id_job_offer)
			.single();

		if (existing) {
			console.log(`[createApplication] Candidature déjà existante pour l'utilisateur ${id_user} et l'offre ${id_job_offer}`);
			return { error: "Vous avez déjà postulé à cette offre" };
		}

		// CRÉATION: Insérer la nouvelle candidature avec toutes les colonnes
		const { data, error } = await supabase
			.from('apply')
			.insert({
				id_user,
				id_job_offer,
				status: status.trim(),
				notes: notes || null,                    // Notes optionnelles
				interview_date: interview_date || null,  // Date d'entretien optionnelle
				is_archived: is_archived || false        // Archivage (défaut: false)
			})
			.select()
			.single();

		if (error) {
			console.error("[createApplication] Erreur Supabase lors de l'insertion:", error);
			throw error;
		}

		console.log(`[createApplication] Candidature créée avec succès - ID: ${data?.id_user}-${data?.id_job_offer}`);
		return data;
	} catch (err) {
		console.error("[createApplication] Erreur générale:", err);
		throw err;
	}
}

/**
 * Récupère toutes les candidatures d'un utilisateur avec les détails complets
 * 
 * AMÉLIORATION FRONTEND: Cette fonction a été améliorée pour inclure :
 * - Les détails de l'offre d'emploi (titre, description, localisation, etc.)
 * - Les informations de l'entreprise (nom, site web, industrie, etc.)
 * - Les nouvelles colonnes ajoutées (notes, date d'entretien, archivage)
 * 
 * @param {number} id_user - ID de l'utilisateur
 * @returns {Array} Liste des candidatures avec détails complets
 */
export async function getApplicationsByUser(id_user) {
	try {
		console.log(`[getApplicationsByUser] Récupération des candidatures pour l'utilisateur: ${id_user}`);
		
		// REQUÊTE AMÉLIORÉE: JOIN avec les tables job_offer et company
		// Cela permet d'obtenir toutes les informations nécessaires en une seule requête
		const { data, error } = await supabase
			.from('apply')
			.select(`
				*,
				job_offer (
					id_job_offer,
					title,
					description,
					location,
					contract_type,
					salary_min,
					salary_max,
					published_at,
					experience,
					industry,
					remote,
					contract_duration,
					working_time,
					formation_required,
					company (
						id_company,
						name,
						website,
						industry,
						city,
						country,
						logo
					)
				)
			`)
			.eq('id_user', id_user)
			.order('application_date', { ascending: false });

		if (error) {
			console.error("[getApplicationsByUser] Erreur Supabase:", error);
			throw error;
		}

		console.log(`[getApplicationsByUser] ${data?.length || 0} candidatures trouvées pour l'utilisateur ${id_user}`);
		
		// Retourner les données ou un tableau vide si aucune candidature
		return data || [];
	} catch (err) {
		console.error("[getApplicationsByUser] Erreur générale:", err);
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
 * Met à jour le statut d'une candidature et les informations associées
 * 
 * AMÉLIORATION FRONTEND: Cette fonction a été améliorée pour :
 * - Gérer les nouvelles colonnes (notes, interview_date, is_archived)
 * - Valider le statut avant la mise à jour
 * - Ajouter des logs détaillés pour le débogage
 * 
 * @param {number} id_user - ID de l'utilisateur
 * @param {number} id_job_offer - ID de l'offre d'emploi
 * @param {string} newStatus - Nouveau statut de la candidature
 * @param {Object} additionalData - Données supplémentaires optionnelles
 * @param {string} additionalData.notes - Notes sur la candidature
 * @param {string} additionalData.interview_date - Date d'entretien
 * @param {boolean} additionalData.is_archived - Candidature archivée
 * @returns {Object} Candidature mise à jour
 */
export async function updateApplicationStatus(id_user, id_job_offer, newStatus, additionalData = {}) {
	try {
		console.log(`[updateApplicationStatus] Mise à jour candidature - Utilisateur: ${id_user}, Offre: ${id_job_offer}, Statut: ${newStatus}`);
		
		// VALIDATION: Vérifier que les paramètres requis sont fournis
		if (!id_user || !id_job_offer || !newStatus) {
			throw new Error("ID utilisateur, ID offre d'emploi et statut requis");
		}

		// VALIDATION: Vérifier que le statut est valide
		const validStatuses = ["pending", "reviewed", "interview", "accepted", "rejected", "withdrawn", "archived"];
		if (!validStatuses.includes(newStatus.trim())) {
			throw new Error(`Statut invalide. Statuts acceptés: ${validStatuses.join(", ")}`);
		}

		// PRÉPARATION: Construire l'objet de mise à jour
		const updateData = {
			status: newStatus.trim()
		};

		// AJOUT: Inclure les données supplémentaires si fournies
		if (additionalData.notes !== undefined) {
			updateData.notes = additionalData.notes;
		}
		if (additionalData.interview_date !== undefined) {
			updateData.interview_date = additionalData.interview_date;
		}
		if (additionalData.is_archived !== undefined) {
			updateData.is_archived = additionalData.is_archived;
		}

		console.log(`[updateApplicationStatus] Données de mise à jour:`, updateData);

		// MISE À JOUR: Exécuter la requête de mise à jour
		const { data, error } = await supabase
			.from('apply')
			.update(updateData)
			.eq('id_user', id_user)
			.eq('id_job_offer', id_job_offer)
			.select()
			.single();

		if (error) {
			console.error("[updateApplicationStatus] Erreur Supabase:", error);
			throw error;
		}

		if (!data) {
			throw new Error("Candidature introuvable");
		}

		console.log(`[updateApplicationStatus] Candidature mise à jour avec succès - ID: ${data.id_user}-${data.id_job_offer}`);
		return data;
	} catch (err) {
		console.error("[updateApplicationStatus] Erreur générale:", err);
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
>>>>>>> main
