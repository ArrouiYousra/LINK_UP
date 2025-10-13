import pool from "../database/db.js";
import bcrypt from "bcryptjs";

// Find user by email
async function findByEmail(email) {
	const e = email.trim().toLowerCase();
	console.log("[findByEmail] checking:", e);
	// Alias password column as password_hash to keep API consistent
	const query = `SELECT
		id_user,
		firstname,
		lastname,
		email,
		password AS password_hash,
		role,
		created_at,
		birth_date,
		phone
		FROM user_
		WHERE email = $1`;
	const result = await pool.query(query, [e]);
	console.log("[findByEmail] found:", result.rows);
	return result.rows[0] || null;
}

// Find user by id
async function findById(id) {
	const query = `SELECT id_user, firstname, lastname, email, password AS password_hash, role, created_at, birth_date, phone FROM user_ WHERE id_user = $1`;
	const result = await pool.query(query, [id]);
	return result.rows[0] || null;
}

// Create user
async function createUser({ email, password_hash, firstname, lastname, role = "user", birth_date, phone }) {
	// Note: DB column is 'password' and 'birth_date' (typo in SQL schema). We alias password -> password_hash
	const query = `
	INSERT INTO user_ (firstname, lastname, email, password, role, created_at, birth_date, phone)
	VALUES ($1, $2, $3, $4, $5, NOW(), $6, $7)
	RETURNING id_user, firstname, lastname, email, password AS password_hash, role, created_at, birth_date, phone
	`;
	const values = [firstname || "", lastname || "", email.trim().toLowerCase(), password_hash, role, birth_date, phone];
	const result = await pool.query(query, values);
	return result.rows[0];
}

// Create default admin
async function createDefaultAdmin() {
	const query = "SELECT * FROM user_ WHERE role = $1";
	const result = await pool.query(query, ["admin"]);
	const adminExists = result.rows[0];

	if (!adminExists) {
		const hashed = await bcrypt.hash("admin123", 10);
		const admin = await createUser({
			email: "admin@example.com",
			password_hash: hashed,
			firstname: "Admin",
			lastname: "User",
			role: "admin",
		});
		console.log("👤 Admin créé:", admin.email, "Mot de passe: admin123");
		return admin;
	}
	return adminExists;
}

// NOTE: we do NOT call createDefaultAdmin() at module load anymore because
// that will attempt DB queries during import and can crash the server if the
// database is unreachable at startup. Call createDefaultAdmin() manually from
// a maintenance script or during a controlled bootstrap step.

// Get all users
async function getAllUsers() {
	const query = "SELECT * FROM user_ ORDER BY created_at DESC";
	const result = await pool.query(query);
	return result.rows;
}

// Update user
async function updateUser(id, updateData) {
	const allowedFields = ["firstname", "lastname", "email", "role"];
	const updates = [];
	const values = [];
	let paramCount = 1;

	// Construire dynamiquement la requête UPDATE
	Object.keys(updateData).forEach((key) => {
		if (allowedFields.includes(key) && updateData[key] !== undefined) {
			updates.push(`${key} = $${paramCount}`);
			values.push(updateData[key]);
			paramCount++;
		}
	});

	if (updates.length === 0) return null;

	values.push(id); // ID en dernier paramètre
	const query = `UPDATE user_ SET ${updates.join(", ")} WHERE id_user = $${paramCount} RETURNING *`;

	const result = await pool.query(query, values);
	return result.rows[0] || null;
}

// Delete user
async function deleteUser(id) {
	const query = "DELETE FROM user_ WHERE id_user = $1";
	const result = await pool.query(query, [id]);
	return result.rowCount > 0;
}

// Export
export { findByEmail, findById, createUser, getAllUsers, updateUser, deleteUser };
