// api/src/services/messageStore.js
const { randomUUID } = require('crypto');

// Messages
const messages = [];
// Format selon le schéma : { id_message, content, send_at, id_receiver, id_sender }

// Create message
function createMessage({ id_sender, id_receiver, content }) {
    const message = {
        id_message: randomUUID(),
        content: String(content).trim(),
        send_at: new Date().toISOString(),
        id_sender,
        id_receiver,
    };
    messages.push(message);
    return message;
}

// Get messages between users
function getMessagesBetweenUsers(id_user1, id_user2) {
    return messages
        .filter(m => 
            (m.id_sender === id_user1 && m.id_receiver === id_user2) ||
            (m.id_sender === id_user2 && m.id_receiver === id_user1)
        )
        .sort((a, b) => new Date(a.send_at) - new Date(b.send_at));
}

// Get messages by user
function getMessagesByUser(id_user) {
    return messages
        .filter(m => m.id_sender === id_user || m.id_receiver === id_user)
        .sort((a, b) => new Date(b.send_at) - new Date(a.send_at));
}

// Get conversations for user
function getConversationsForUser(id_user) {
    const userMessages = messages.filter(m => 
        m.id_sender === id_user || m.id_receiver === id_user
    );
    
    // Grouper par correspondant
    const conversations = {};
    userMessages.forEach(msg => {
        const otherUserId = msg.id_sender === id_user ? msg.id_receiver : msg.id_sender;
        if (!conversations[otherUserId]) {
            conversations[otherUserId] = {
                other_user_id: otherUserId,
                last_message: msg,
                unread_count: 0
            };
        }
        
        // Mettre à jour le dernier message
        if (new Date(msg.send_at) > new Date(conversations[otherUserId].last_message.send_at)) {
            conversations[otherUserId].last_message = msg;
        }
        
        // Compter les messages non lus (simplifié - en réalité il faudrait un champ is_read)
        if (msg.id_receiver === id_user) {
            conversations[otherUserId].unread_count++;
        }
    });
    
    return Object.values(conversations).sort((a, b) => 
        new Date(b.last_message.send_at) - new Date(a.last_message.send_at)
    );
}

// Mark as read
function markAsRead(id_message, id_user) {
    const message = messages.find(m => m.id_message === id_message);
    if (!message || message.id_receiver !== id_user) return null;
    
    message.is_read = true;
    message.read_at = new Date().toISOString();
    return message;
}

// Delete message
function deleteMessage(id_message, id_user) {
    const message = messages.find(m => m.id_message === id_message);
    if (!message || (message.id_sender !== id_user && message.id_receiver !== id_user)) {
        return false;
    }
    
    const idx = messages.findIndex(m => m.id_message === id_message);
    messages.splice(idx, 1);
    return true;
}

// Export
module.exports = { 
    createMessage, 
    getMessagesBetweenUsers, 
    getMessagesByUser, 
    getConversationsForUser,
    markAsRead,
    deleteMessage
};