import pool from "../database/db.js";

// Format selon le schéma : { id_filter, filter_name }

async function createFilter(filter_name) {
	try {
		// Vérifier si le filtre existe déjà
		const existing = await findByName(filter_name);
		if (existing) {
			return { error: "Ce filtre existe déjà" };
		}

		// Table SQL fournie : filter_ (avec COUNTER Id_filter)
		const { rows } = await pool.query(
			`INSERT INTO filter_ (filter_name)
			VALUES ($1)
			RETURNING *`,
			[String(filter_name).trim()]
		);

		return rows[0];
	} catch (err) {
		console.error("createFilter error:", err);
		throw err;
	}
}

async function getAllFilters() {
	try {
		const { rows } = await pool.query(
			`SELECT * FROM filter_
				ORDER BY filter_name ASC`
		);
		return rows;
	} catch (err) {
		console.error("getAllFilters error:", err);
		throw err;
	}
}

async function findById(id) {
	try {
		const { rows } = await pool.query("SELECT * FROM filter_ WHERE id_filter = $1", [id]);
		return rows[0] || null;
	} catch (err) {
		console.error("findById error:", err);
		throw err;
	}
}

async function findByName(name) {
	try {
		const searchName = String(name).toLowerCase();
		const { rows } = await pool.query("SELECT * FROM filter_ WHERE LOWER(filter_name) = $1", [searchName]);
		return rows[0] || null;
	} catch (err) {
		console.error("findByName error:", err);
		throw err;
	}
}

async function updateFilter(id, newName) {
	try {
		const filter = await findById(id);
		if (!filter) return null;

		// Vérifier si le nouveau nom existe déjà
		const existing = await findByName(newName);
		if (existing && existing.id_filter !== id) {
			return { error: "Ce nom de filtre existe déjà" };
		}

		const { rows } = await pool.query(
			`UPDATE filter_
				SET filter_name = $1,
				updated_at = NOW()
				WHERE id_filter = $2
				RETURNING *`,
			[String(newName).trim(), id]
		);

		return rows[0];
	} catch (err) {
		console.error("updateFilter error:", err);
		throw err;
	}
}

async function removeFilter(id) {
	try {
		const { rowCount } = await pool.query("DELETE FROM filter_ WHERE id_filter = $1", [id]);
		return rowCount > 0;
	} catch (err) {
		console.error("removeFilter error:", err);
		throw err;
	}
}

// Filtres prédéfinis pour une plateforme de recrutement
async function createDefaultFilters() {
	const defaultFilters = [
		"CDI",
		"CDD",
		"Stage",
		"Freelance",
		"Temps partiel",
		"Temps plein",
		"Remote",
		"Présentiel",
		"Hybride",
		"Débutant",
		"Intermédiaire",
		"Senior",
		"Expert",
		"Tech",
		"Marketing",
		"Ventes",
		"RH",
		"Finance",
		"Design",
		"Paris",
		"Lyon",
		"Marseille",
		"Toulouse",
		"Nantes",
		"Lille",
		"0-2 ans",
		"2-5 ans",
		"5-10 ans",
		"10+ ans",
	];

	try {
		// Vérifier si la table filter_ existe dans la base
		const { rows: tableRows } = await pool.query(`SELECT to_regclass('public.filter_') as exists_table`);
		if (!tableRows || !tableRows[0] || !tableRows[0].exists_table) {
			console.info("Table filter_ inexistante — seed des filtres ignoré");
			return;
		}

		for (const filterName of defaultFilters) {
			const existing = await findByName(filterName);
			if (!existing) {
				await createFilter(filterName);
			}
		}
	} catch (err) {
		console.error("createDefaultFilters error (during check/seed):", err);
		throw err;
	}
}

// Note: createDefaultFilters() is intentionally NOT called automatically here.
// Calling it at module import time would force a DB connection during server
// startup and cause noisy errors (ENETUNREACH, etc.) when the DB is not yet
// available. Keep the function exported so a bootstrap script or manual step
// can run the seed explicitly when the DB is ready.
export { createFilter, getAllFilters, findById, findByName, updateFilter, removeFilter, createDefaultFilters };
