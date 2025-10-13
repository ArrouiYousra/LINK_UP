// api/src/routes/messages.routes.js
const express = require('express');
const { auth } = require('../middlewares/auth');
const { 
    createMessage, 
    getMessagesBetweenUsers, 
    getMessagesByUser, 
    getConversationsForUser,
    markAsRead,
    deleteMessage
} = require('../services/messageStore');

const router = express.Router();

/**
 * POST /messages (protected)
 * Body: { id_receiver, content }
 */
router.post('/', auth(), (req, res) => {
    try {
        const { id_receiver, content } = req.body || {};
        
        if (!id_receiver || !content) {
            return res.status(400).json({ error: 'id_receiver and content are required' });
        }

        if (id_receiver === req.user.sub) {
            return res.status(400).json({ error: 'You cannot send a message to yourself' });
        }

        const message = createMessage({
            id_sender: req.user.sub,
            id_receiver,
            content
        });

        res.status(201).json({ data: message });
    } catch (error) {
        console.error('POST /messages error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * GET /messages/conversations (protected)
 * Récupère les conversations de l'utilisateur connecté
 */
router.get('/conversations', auth(), (req, res) => {
    try {
        const conversations = getConversationsForUser(req.user.sub);
        res.json({ data: conversations });
    } catch (error) {
        console.error('GET /messages/conversations error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * GET /messages/:userId (protected)
 * Récupère les messages entre l'utilisateur connecté et un autre utilisateur
 */
router.get('/:userId', auth(), (req, res) => {
    try {
        const messages = getMessagesBetweenUsers(req.user.sub, req.params.userId);
        res.json({ data: messages });
    } catch (error) {
        console.error('GET /messages/:userId error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * PUT /messages/:messageId/read (protected)
 * Marque un message comme lu
 */
router.put('/:messageId/read', auth(), (req, res) => {
    try {
        const message = markAsRead(req.params.messageId, req.user.sub);
        if (!message) {
            return res.status(404).json({ error: 'Message not found or unauthorized' });
        }

        res.json({ data: message });
    } catch (error) {
        console.error('PUT /messages/:messageId/read error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

/**
 * DELETE /messages/:messageId (protected)
 * Supprime un message
 */
router.delete('/:messageId', auth(), (req, res) => {
    try {
        const deleted = deleteMessage(req.params.messageId, req.user.sub);
        if (!deleted) {
            return res.status(404).json({ error: 'Message not found or unauthorized' });
        }

        res.status(204).send(); // No Content
    } catch (error) {
        console.error('DELETE /messages/:messageId error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

// Export
module.exports = router;