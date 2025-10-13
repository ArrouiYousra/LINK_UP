import pool from "../database/db.js";
import bcrypt from "bcryptjs";

/**
 * Trouve une entreprise par ID
 */
async function findById(id_company) {
	try {
		const { rows } = await pool.query(`SELECT * FROM company WHERE id_company = $1`, [id_company]);
		return rows[0] || null;
	} catch (err) {
		console.error("findById error:", err);
		throw err;
	}
}

/**
 * Trouve une entreprise par nom
 */
async function findByName(name) {
	try {
		const searchName = String(name).trim().toLowerCase();
		const { rows } = await pool.query(`SELECT * FROM company WHERE LOWER(name) = $1`, [searchName]);
		return rows[0] || null;
	} catch (err) {
		console.error("findByName error:", err);
		throw err;
	}
}

/**
 * Crée une nouvelle entreprise (avec mot de passe)
 */
async function createCompany({ name, description, website = null, password }) {
	try {
		if (!password) throw new Error("Le mot de passe est requis");

		const password_hash = await bcrypt.hash(String(password), 10);

		const { rows } = await pool.query(
			`INSERT INTO company (name, description, website, created_at, password)
			VALUES ($1, $2, $3, NOW(), $4)
			RETURNING id_company, name, description, website, created_at`,
			[String(name).trim(), String(description).trim(), website ? String(website).trim() : null, password_hash]
		);

		return rows[0];
	} catch (err) {
		console.error("createCompany error:", err);
		throw err;
	}
}

/**
 * Vérifie les identifiants d'une entreprise (login)
 */
async function verifyCompanyCredentials(name, password) {
	try {
		const company = await findByName(name);
		if (!company) return null;

		const ok = await bcrypt.compare(String(password), company.password);
		return ok ? company : null;
	} catch (err) {
		console.error("verifyCompanyCredentials error:", err);
		throw err;
	}
}

/**
 * Met à jour une entreprise
 */
async function updateCompany(id_company, changes = {}) {
	try {
		const fields = [];
		const values = [];
		let i = 1;

		for (const [key, value] of Object.entries(changes)) {
			if (["name", "description", "website", "password"].includes(key)) {
				if (key === "password") {
					const hash = await bcrypt.hash(String(value), 10);
					fields.push(`password = $${i++}`);
					values.push(hash);
				} else {
					fields.push(`${key} = $${i++}`);
					values.push(value !== null ? String(value).trim() : null);
				}
			}
		}

		if (fields.length === 0) return null;

		values.push(id_company);

		const { rows } = await pool.query(
			`UPDATE company
			SET ${fields.join(", ")}, created_at = created_at -- pas de updated_at dans ton schéma
			WHERE id_company = $${i}
			RETURNING *`,
			values
		);

		return rows[0] || null;
	} catch (err) {
		console.error("updateCompany error:", err);
		throw err;
	}
}

/**
 * Supprime une entreprise
 */
async function removeCompany(id_company) {
	try {
		const { rowCount } = await pool.query(`DELETE FROM company WHERE id_company = $1`, [id_company]);
		return rowCount > 0;
	} catch (err) {
		console.error("removeCompany error:", err);
		throw err;
	}
}

/**
 * Récupère toutes les entreprises avec pagination et recherche
 */
async function getAllCompanies({ page = 1, limit = 20, search = null } = {}) {
	try {
		page = Number(page) || 1;
		limit = Number(limit) || 20;

		let baseQuery = `SELECT * FROM company`;
		const params = [];
		if (search) {
			params.push(`%${String(search).toLowerCase()}%`);
			baseQuery += ` WHERE LOWER(name) LIKE $1 OR LOWER(description) LIKE $1`;
		}
		baseQuery += ` ORDER BY created_at DESC LIMIT ${limit} OFFSET ${(page - 1) * limit}`;

		const { rows } = await pool.query(baseQuery, params);

		// Compte total
		let totalQuery = `SELECT COUNT(*) FROM company`;
		if (search) totalQuery += ` WHERE LOWER(name) LIKE $1 OR LOWER(description) LIKE $1`;
		const { rows: totalRows } = await pool.query(totalQuery, params);
		const total = parseInt(totalRows[0].count, 10);

		return { items: rows, page, limit, total };
	} catch (err) {
		console.error("getAllCompanies error:", err);
		throw err;
	}
}

export { findById, findByName, createCompany, verifyCompanyCredentials, updateCompany, removeCompany, getAllCompanies };
