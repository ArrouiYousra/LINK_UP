import { randomUUID } from "crypto";
import pool from "../database/db.js";

async function createMessage({ id_sender, id_receiver, content }) {
	try {
		// La table message utilise Id_message COUNTER, on laisse la DB générer l'ID
		const { rows } = await pool.query(
			`INSERT INTO message (content, send_at, id_sender, id_receiver)
			VALUES ($1, NOW(), $2, $3)
			RETURNING *`,
			[String(content).trim(), id_sender, id_receiver]
		);
		return rows[0];
	} catch (err) {
		console.error("createMessage error:", err);
		throw err;
	}
}

async function getMessagesBetweenUsers(id_user1, id_user2) {
	try {
		const { rows } = await pool.query(
			`SELECT * FROM message
             WHERE (id_sender = $1 AND id_receiver = $2)
             OR (id_sender = $2 AND id_receiver = $1)
             ORDER BY send_at ASC`,
			[id_user1, id_user2]
		);
		return rows;
	} catch (err) {
		console.error("getMessagesBetweenUsers error:", err);
		throw err;
	}
}

async function getMessagesByUser(id_user) {
	try {
		const { rows } = await pool.query(
			`SELECT * FROM message 
             WHERE id_sender = $1 OR id_receiver = $1
             ORDER BY send_at DESC`,
			[id_user]
		);
		return rows;
	} catch (err) {
		console.error("getMessagesByUser error:", err);
		throw err;
	}
}

async function getConversationsForUser(id_user) {
	try {
		const { rows: messages } = await pool.query(
			`SELECT m.*,
                    CASE WHEN m.id_sender = $1 THEN m.id_receiver ELSE m.id_sender END as other_user_id,
                    COUNT(*) FILTER (WHERE m.id_receiver = $1 AND m.is_read = false) as unread_count
            FROM message m
            WHERE id_sender = $1 OR id_receiver = $1
            GROUP BY other_user_id, m.id_message
            ORDER BY m.send_at DESC`,
			[id_user]
		);

		// Grouper par correspondant
		const conversations = {};
		messages.forEach((msg) => {
			if (!conversations[msg.other_user_id]) {
				conversations[msg.other_user_id] = {
					other_user_id: msg.other_user_id,
					last_message: msg,
					unread_count: parseInt(msg.unread_count, 10),
				};
			}
		});

		return Object.values(conversations);
	} catch (err) {
		console.error("getConversationsForUser error:", err);
		throw err;
	}
}

async function markAsRead(id_message, id_user) {
	try {
		const { rows } = await pool.query(
			`UPDATE message 
             SET is_read = true, read_at = NOW()
             WHERE id_message = $1 AND id_receiver = $2
             RETURNING *`,
			[id_message, id_user]
		);
		return rows[0] || null;
	} catch (err) {
		console.error("markAsRead error:", err);
		throw err;
	}
}

async function deleteMessage(id_message, id_user) {
	try {
		const { rowCount } = await pool.query(
			`DELETE FROM message 
             WHERE id_message = $1 
             AND (id_sender = $2 OR id_receiver = $2)`,
			[id_message, id_user]
		);
		return rowCount > 0;
	} catch (err) {
		console.error("deleteMessage error:", err);
		throw err;
	}
}

export { createMessage, getMessagesBetweenUsers, getMessagesByUser, getConversationsForUser, markAsRead, deleteMessage };
