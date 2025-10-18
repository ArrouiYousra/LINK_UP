import supabase from "../database/db.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

<<<<<<< HEAD:backend/src/services/passwordResetStore.js
export async function requestPasswordReset(email) {
	const { data: user } = await supabase.from("user_").select("*").eq("email", email).single();
=======
export async function requestPasswordResetMail(email) {
	const { data: user, error } = await supabase.from("user_").select("*").eq("email", email).single();
>>>>>>> main:backend/src/services/forgottenPasswordStore.js
	if (!user) return { error: "Aucun utilisateur trouvé avec cet email" };

	const token = jwt.sign({ id_user: user.id_user }, process.env.JWT_SECRET, { expiresIn: "15m" });

	// envoi du mail
	const transporter = nodemailer.createTransport({
		service: "gmail",
		auth: {
			user: process.env.EMAIL_USER,
			pass: process.env.EMAIL_PASS,
		},
	});

	const resetLink = `http://localhost:5173/reset-password?token=${token}`;

	await transporter.sendMail({
		from: `"Support LinkUp" <${process.env.EMAIL_USER}>`,
		to: email,
		subject: "Réinitialisation de votre mot de passe",
		html: `
        <p>Bonjour ${user.firstname},</p>
        <p>Cliquez sur ce lien pour réinitialiser votre mot de passe :</p>
        <a href="${resetLink}">${resetLink}</a>
        <p>Ce lien est valable 15 minutes.</p>
    `,
	});

	return { success: true };
}

export async function tokenUpdatePassword(token, newPassword) {
	try {
		const decoded = jwt.verify(token, process.env.JWT_SECRET);
		const hashed = await bcrypt.hash(newPassword, 10);

		const { error } = await supabase.from("user_").update({ password: hashed }).eq("id_user", decoded.id_user);
		if (error) throw error;

		return { success: true };
	} catch (err) {
		console.error("Erreur resetPassword:", err);
		return { error: "Lien invalide ou expiré" };
	}
}