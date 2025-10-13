import pool from "../database/db.js";
/**
 * Crée une nouvelle candidature
 */
export async function createApplication({ id_user, id_job_offer, status = "pending" }) {
	try {
		// Table dans le schéma fourni: Apply (on utilisera le nom lowercase 'apply')
		const { rows: existing } = await pool.query(`SELECT * FROM apply WHERE id_user = $1 AND id_job_offer = $2`, [id_user, id_job_offer]);

		if (existing.length > 0) {
			return { error: "Vous avez déjà postulé à cette offre" };
		}

		// Insère la nouvelle candidature
		const { rows } = await pool.query(
			`INSERT INTO apply (id_user, id_job_offer, application_date, status)
			VALUES ($1, $2, NOW(), $3)
			RETURNING *`,
			[id_user, id_job_offer, status.trim()]
		);

		return rows[0];
	} catch (err) {
		console.error("createApplication error:", err);
		throw err;
	}
}

/**
 * Récupère toutes les candidatures d’un utilisateur
 */
export async function getApplicationsByUser(id_user) {
	try {
		const { rows } = await pool.query(`SELECT * FROM apply WHERE id_user = $1 ORDER BY application_date DESC`, [id_user]);
		return rows;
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
		const { rows } = await pool.query(`SELECT * FROM apply WHERE id_job_offer = $1 ORDER BY application_date DESC`, [id_job_offer]);
		return rows;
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
		const { rows } = await pool.query(
			`UPDATE apply
			SET status = $3
			WHERE id_user = $1 AND id_job_offer = $2
			RETURNING *`,
			[id_user, id_job_offer, newStatus.trim()]
		);

		return rows[0] || null;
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
		const { rowCount } = await pool.query(`DELETE FROM apply WHERE id_user = $1 AND id_job_offer = $2`, [id_user, id_job_offer]);
		return rowCount > 0;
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
		const { rows: totalRows } = await pool.query(`SELECT COUNT(*) AS total FROM apply`);
		const total = parseInt(totalRows[0].total, 10);

		const { rows: byStatusRows } = await pool.query(`SELECT status, COUNT(*) AS count FROM apply GROUP BY status`);

		const byStatus = {};
		for (const row of byStatusRows) {
			byStatus[row.status] = parseInt(row.count, 10);
		}

		return { total, byStatus };
	} catch (err) {
		console.error("getApplicationStats error:", err);
		throw err;
	}
}

// export { createApplication, getApplicationsByUser, getApplicationsByJob, updateApplicationStatus, removeApplication, getApplicationStats };
