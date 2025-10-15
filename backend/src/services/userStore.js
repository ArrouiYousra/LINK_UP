import supabase from "../database/db.js";
import bcrypt from "bcryptjs";

// Find user by email
async function findByEmail(email) {
	const e = email.trim().toLowerCase();
	console.log("[findByEmail] checking:", e);
	
	const { data, error } = await supabase
		.from('user_')
		.select('*')
		.eq('email', e)
		.single();
	
	if (error && error.code !== 'PGRST116') {
		console.error("[findByEmail] error:", error);
		return null;
	}
	
	console.log("[findByEmail] found:", data);
	return data;
}

// Find user by id
async function findById(id) {
	const { data, error } = await supabase
		.from('user_')
		.select('*')
		.eq('id_user', id)
		.single();
	
	if (error && error.code !== 'PGRST116') {
		console.error("[findById] error:", error);
		return null;
	}
	
	return data;
}

// Create user
async function createUser({ email, password_hash, firstname, lastname, role = "user", phone }) {
	const { data, error } = await supabase
		.from('user_')
		.insert({
			firstname: firstname || "",
			lastname: lastname || "",
			email: email.trim().toLowerCase(),
			password: password_hash,
			role: role,
			phone: phone
		})
		.select()
		.single();
	
	if (error) {
		console.error("[createUser] error:", error);
		throw error;
	}
	
	return data;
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
			phone: "0000000000"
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
	try {
		const allowedFields = ["firstname", "lastname", "phone"];
		const updateFields = {};

		Object.keys(updateData).forEach((key) => {
			if (allowedFields.includes(key) && updateData[key] !== undefined) {
				updateFields[key] = updateData[key];
			}
		});

		if (Object.keys(updateFields).length === 0) return null;

		const { data, error } = await supabase
			.from('user_')
			.update(updateFields)
			.eq('id_user', id)
			.select()
			.single();

		if (error) {
			console.error("updateUser error:", error);
			throw error;
		}

		return data;
	} catch (err) {
		console.error("updateUser error:", err);
		throw err;
	}
}

// Delete user
async function deleteUser(id) {
	const query = "DELETE FROM user_ WHERE id_user = $1";
	const result = await pool.query(query, [id]);
	return result.rowCount > 0;
}

// Export
export { findByEmail, findById, createUser, getAllUsers, updateUser, deleteUser };
