import supabase from "../database/db.js";

// Find user by email
async function findByEmail(email) {
	const e = email.trim().toLowerCase();
	console.log("[findByEmail] checking:", e);

	const { data, error } = await supabase.from("user_").select("*").eq("email", e).single();

	if (error && error.code !== "PGRST116") {
		console.error("[findByEmail] error:", error);
		return null;
	}

	console.log("[findByEmail] found:", data);
	return data;
}

// Find user by id
async function findById(id) {
	const { data, error } = await supabase.from("user_").select("*").eq("id_user", id).single();

	if (error && error.code !== "PGRST116") {
		console.error("[findById] error:", error);
		return null;
	}

	return data;
}

// Create user
async function createUser({ email, password_hash, firstname, lastname, role = "user", phone }) {
	const { data, error } = await supabase
		.from("user_")
		.insert({
			firstname: firstname || "",
			lastname: lastname || "",
			email: email.trim().toLowerCase(),
			password: password_hash,
			role: role,
			phone: phone || ""
		})
		.select()
		.single();

	if (error) {
		console.error("[createUser] error:", error);
		throw error;
	}

	return data;
}

// Get all users
async function getAllUsers() {
	try {
		const { data, error } = await supabase
			.from('user_')
			.select('*')
			.order('created_at', { ascending: false });

		if (error) {
			console.error("getAllUsers error:", error);
			throw error;
		}

		return data || [];
	} catch (err) {
		console.error("getAllUsers error:", err);
		throw err;
	}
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

		const { data, error } = await supabase.from("user_").update(updateFields).eq("id_user", id).select().single();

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
	try {
		const { error } = await supabase
			.from('user_')
			.delete()
			.eq('id_user', id);

		if (error) {
			console.error("deleteUser error:", error);
			throw error;
		}

		return true;
	} catch (err) {
		console.error("deleteUser error:", err);
		throw err;
	}
}

// Export
export { findByEmail, findById, createUser, getAllUsers, updateUser, deleteUser };