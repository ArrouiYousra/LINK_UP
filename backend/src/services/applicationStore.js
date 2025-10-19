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
		
		
		// Test 2: Requête avec JOIN job_offer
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
					id_company
				)
			`)
			.eq('id_user', id_user)
			.order('application_date', { ascending: false });

		if (error) {
			console.error("[getApplicationsByUser] Erreur Supabase:", error);
			throw error;
		}
		
		// Enrichir avec les informations de l'entreprise et les documents
		if (data && data.length > 0) {
			// Récupérer tous les IDs d'entreprises uniques
			const companyIds = [...new Set(data.map(app => app.job_offer?.id_company).filter(Boolean))];
			
			// Récupérer toutes les entreprises en une seule requête
			let companiesMap = {};
			if (companyIds.length > 0) {
				const { data: companies, error: companiesError } = await supabase
					.from('company')
					.select('id_company, name, website, industry, city, country, logo, recruiter_name, recruiter_email')
					.in('id_company', companyIds);
				
				if (!companiesError && companies) {
					companiesMap = companies.reduce((acc, company) => {
						acc[company.id_company] = company;
						return acc;
					}, {});
				}
			}
			
			// Enrichir chaque candidature
			for (const application of data) {
				try {
					// Ajouter les données de l'entreprise
					if (application.job_offer?.id_company) {
						application.job_offer.company = companiesMap[application.job_offer.id_company] || null;
					}
					
					// Récupérer les documents
					const { data: documents, error: docsError } = await supabase
						.from('application_documents')
						.select('*')
						.eq('id_user', id_user)
						.eq('id_job_offer', application.id_job_offer);
					
					if (docsError) {
						application.application_documents = [];
					} else {
						application.application_documents = documents || [];
					}
				} catch (enrichErr) {
					console.warn(`[getApplicationsByUser] Erreur enrichissement candidature ${application.id_job_offer}:`, enrichErr);
					application.application_documents = [];
				}
			}
		}
		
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
 * Récupère toutes les candidatures pour une entreprise donnée
 * 
 * AMÉLIORATION FRONTEND: Cette fonction a été créée pour :
 * - Permettre aux entreprises de voir toutes leurs candidatures
 * - Inclure les détails complets des candidats et des offres
 * - Gérer les filtres par statut et par offre
 * 
 * @param {number} id_company - ID de l'entreprise
 * @param {Object} filters - Filtres optionnels
 * @param {string} filters.status - Statut de la candidature
 * @param {number} filters.jobId - ID de l'offre spécifique
 * @returns {Array} Liste des candidatures avec détails complets
 */
export async function getApplicationsByCompany(id_company, filters = {}) {
	try {
		console.log(`[getApplicationsByCompany] Récupération candidatures pour entreprise: ${id_company}`);
		
		// Étape 1: Récupérer toutes les offres de l'entreprise
		const { data: companyJobs, error: jobsError } = await supabase
			.from('job_offer')
			.select('id_job_offer')
			.eq('id_company', id_company);

		if (jobsError) {
			console.error("[getApplicationsByCompany] Erreur récupération offres:", jobsError);
			throw jobsError;
		}

		if (!companyJobs || companyJobs.length === 0) {
			console.log(`[getApplicationsByCompany] Aucune offre trouvée pour l'entreprise ${id_company}`);
			return [];
		}

		// Étape 2: Récupérer les candidatures pour ces offres
		const jobIds = companyJobs.map(job => job.id_job_offer);
		
		let query = supabase
			.from('apply')
			.select(`
				*,
				user_!inner (
					id_user,
					firstname,
					lastname,
					email,
					phone,
					city,
					country,
					bio_pro,
					job_title,
					experience_level,
					skills,
					portfolio_link,
					linkedin_link
				),
				job_offer!inner (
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
					id_company
				)
			`)
			.in('id_job_offer', jobIds)
			.order('application_date', { ascending: false });

		// Appliquer les filtres
		if (filters.status) {
			query = query.eq('status', filters.status);
		}
		
		if (filters.jobId) {
			query = query.eq('id_job_offer', filters.jobId);
		}

		const { data, error } = await query;

		if (error) {
			console.error("[getApplicationsByCompany] Erreur Supabase:", error);
			throw error;
		}

		if (!data || data.length === 0) {
			console.log(`[getApplicationsByCompany] Aucune candidature trouvée`);
			return [];
		}

		// Étape 3: Récupérer les documents pour ces candidatures
		// Récupérer tous les IDs d'utilisateurs et d'offres d'emploi
		const userIds = [...new Set(data.map(app => app.id_user))];
		const jobOfferIds = [...new Set(data.map(app => app.id_job_offer))];
		
		const { data: documents, error: documentsError } = await supabase
			.from('application_documents')
			.select('*')
			.in('id_user', userIds)
			.in('id_job_offer', jobOfferIds);

		if (documentsError) {
			console.error("[getApplicationsByCompany] Erreur récupération documents:", documentsError);
			// Ne pas faire échouer la requête si les documents ne peuvent pas être récupérés
		}

		// Associer les documents aux candidatures
		const applicationsWithDocuments = data.map(app => {
			const appDocuments = (documents || []).filter(doc => 
				doc.id_user === app.id_user && doc.id_job_offer === app.id_job_offer
			);
			
			return {
				...app,
				application_documents: appDocuments
			};
		});

		console.log(`[getApplicationsByCompany] ${applicationsWithDocuments.length} candidatures trouvées avec documents`);
		return applicationsWithDocuments;
	} catch (err) {
		console.error("[getApplicationsByCompany] Erreur générale:", err);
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
			status: newStatus.trim(),
			...additionalData // Inclure les données supplémentaires (notes, interview_date, is_archived)
		};

		// MISE À JOUR: Effectuer la mise à jour dans la base de données
		const { data, error } = await supabase
			.from('apply')
			.update(updateData)
			.eq('id_user', id_user)
			.eq('id_job_offer', id_job_offer)
			.select()
			.single();

		if (error) {
			console.error("[updateApplicationStatus] Erreur Supabase lors de la mise à jour:", error);
			throw error;
		}

		console.log(`[updateApplicationStatus] Candidature mise à jour avec succès - Utilisateur: ${id_user}, Offre: ${id_job_offer}`);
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

		return { deleted: true };
	} catch (err) {
		console.error("removeApplication error:", err);
		throw err;
	}
}

/**
 * Récupère les statistiques des candidatures
 */
export async function getApplicationStats() {
	try {
		const { data, error } = await supabase
			.from('apply')
			.select('status');

		if (error) {
			console.error("getApplicationStats error:", error);
			throw error;
		}

		// Compter les statuts
		const stats = {
			total: data.length,
			pending: data.filter(app => app.status === 'pending').length,
			reviewed: data.filter(app => app.status === 'reviewed').length,
			interview: data.filter(app => app.status === 'interview').length,
			accepted: data.filter(app => app.status === 'accepted').length,
			rejected: data.filter(app => app.status === 'rejected').length,
		};

		return stats;
	} catch (err) {
		console.error("getApplicationStats error:", err);
		throw err;
	}
}

/**
 * Récupère toutes les candidatures (pour l'admin)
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