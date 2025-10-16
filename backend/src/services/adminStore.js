import supabase from "../database/db.js";
import { getGlobalStats, getCompanyStats, getIndustryStats, getApplicationStatusStats } from "./statsStore.js";
import { createUser, updateUser, deleteUser, getAllUsers } from "./userStore.js";
import { createCompany, updateCompany, removeCompany, getAllCompanies } from "./companyStore.js";
import { createJob, updateJob, removeJob, getAllJobs } from "./jobStore.js";
import { createApplication, updateApplicationStatus, removeApplication } from "./applicationStore.js";
import { createMessage, deleteMessage } from "./messageStore.js";
import { createFilter, updateFilter, removeFilter, getAllFilters } from "./filterStore.js";

// ===== STATS ADMIN =====

/**
 * Récupère les statistiques du dashboard admin
 */
async function getAdminDashboardStats() {
	try {
		console.log("getAdminDashboardStats - Début");

		// Récupérer toutes les stats en parallèle avec gestion d'erreur individuelle
		const [users, companies, jobs, applications, recentActivity] = await Promise.all([
			getGlobalStats().catch(err => {
				console.error("Erreur getGlobalStats:", err);
				return { totalUsers: 0, totalCompanies: 0, totalJobs: 0, totalApplications: 0 };
			}),
			getCompanyStats().catch(err => {
				console.error("Erreur getCompanyStats:", err);
				return [];
			}),
			getIndustryStats().catch(err => {
				console.error("Erreur getIndustryStats:", err);
				return [];
			}),
			getApplicationStatusStats().catch(err => {
				console.error("Erreur getApplicationStatusStats:", err);
				return [];
			}),
			getRecentActivity().catch(err => {
				console.error("Erreur getRecentActivity:", err);
				return [];
			})
		]);

		const stats = {
			users,
			companies,
			jobs,
			applications,
			recentActivity,
			generatedAt: new Date().toISOString()
		};

		console.log("getAdminDashboardStats - Succès:", Object.keys(stats));
		return stats;
	} catch (error) {
		console.error("getAdminDashboardStats error:", error);
		throw error;
	}
}

/**
 * Récupère l'activité récente (dernières 24h)
 */
async function getRecentActivity() {
	try {
		const yesterday = new Date();
		yesterday.setDate(yesterday.getDate() - 1);

		const { data, error } = await supabase
			.from('user_')
			.select('id_user, firstname, lastname, email, created_at')
			.gte('created_at', yesterday.toISOString())
			.order('created_at', { ascending: false })
			.limit(10);

		if (error) throw error;
		return data || [];
	} catch (err) {
		console.error("getRecentActivity error:", err);
		throw err;
	}
}

// getUsersList supprimé - utilise getAllUsers directement

/**
 * Change le mot de passe d'un utilisateur (fonction admin-spécifique)
 */
async function changeUserPassword(userId, newPassword) {
	try {
		const bcrypt = await import("bcryptjs");
		const password_hash = await bcrypt.hash(newPassword, 10);

		const { data, error } = await supabase
			.from('user_')
			.update({ password: password_hash })
			.eq('id_user', userId)
			.select()
			.single();

		if (error) throw error;
		return data;
	} catch (err) {
		console.error("changeUserPassword error:", err);
		throw err;
	}
}

// ===== EXPORTS =====

// Stats
export { getAdminDashboardStats };

// Users (réutilise les fonctions existantes)
export { createUser, updateUser, deleteUser, changeUserPassword, getAllUsers };

// Companies (réutilise les fonctions existantes)
export { createCompany, updateCompany, removeCompany };

// Jobs (réutilise les fonctions existantes)
export { createJob, updateJob, removeJob };

// Applications (réutilise les fonctions existantes)
export { createApplication, updateApplicationStatus, removeApplication };

// Messages (réutilise les fonctions existantes)
export { createMessage, deleteMessage };

// Filters (réutilise les fonctions existantes)
export { createFilter, updateFilter, removeFilter };