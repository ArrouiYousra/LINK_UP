// api/src/services/messageStore.js
import { randomUUID } from 'crypto';
import pool from '../database/db.js';

// Create message
async function createMessage({ id_sender, id_receiver, content }) {
    const id = randomUUID();
    const query = `
        INSERT INTO message (id_message, content, sent_at, id_sender, id_receiver, is_read)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *
    `;
    const values = [
        id,
        String(content).trim(),
        new Date().toISOString(),
        id_sender,
        id_receiver,
        false
    ];
    const result = await pool.query(query, values);
    return result.rows[0];
}

// Get messages between two users
async function getMessagesBetweenUsers(userId1, userId2) {
    const query = `
        SELECT * FROM message 
        WHERE (id_sender = $1 AND id_receiver = $2) 
           OR (id_sender = $2 AND id_receiver = $1)
        ORDER BY sent_at ASC
    `;
    const result = await pool.query(query, [userId1, userId2]);
    return result.rows;
}

// Get messages by user (all conversations)
async function getMessagesByUser(userId) {
    const query = `
        SELECT * FROM message 
        WHERE id_sender = $1 OR id_receiver = $1
        ORDER BY sent_at DESC
    `;
    const result = await pool.query(query, [userId]);
    return result.rows;
}

// Get conversations for user
async function getConversationsForUser(userId) {
    const query = `
        SELECT DISTINCT 
            CASE 
                WHEN id_sender = $1 THEN id_receiver 
                ELSE id_sender 
            END as other_user_id,
            u.firstname,
            u.lastname,
            u.email,
            m.content as last_message,
            m.sent_at as last_message_time,
            m.is_read
        FROM message m
        JOIN user_ u ON (
            CASE 
                WHEN m.id_sender = $1 THEN m.id_receiver 
                ELSE m.id_sender 
            END = u.id_user
        )
        WHERE m.id_sender = $1 OR m.id_receiver = $1
        ORDER BY last_message_time DESC
    `;
    const result = await pool.query(query, [userId]);
    return result.rows;
}

// Mark message as read
async function markAsRead(messageId, userId) {
    const query = `
        UPDATE message 
        SET is_read = true 
        WHERE id_message = $1 AND id_receiver = $2
        RETURNING *
    `;
    const result = await pool.query(query, [messageId, userId]);
    return result.rows[0] || null;
}

// Delete message
async function deleteMessage(messageId, userId) {
    const query = `
        DELETE FROM message 
        WHERE id_message = $1 AND (id_sender = $2 OR id_receiver = $2)
    `;
    const result = await pool.query(query, [messageId, userId]);
    return result.rowCount > 0;
}

// Export
export {
    createMessage,
    getMessagesBetweenUsers,
    getMessagesByUser,
    getConversationsForUser,
    markAsRead,
    deleteMessage
};