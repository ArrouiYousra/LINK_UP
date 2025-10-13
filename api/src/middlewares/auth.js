// api/src/middlewares/auth.js
const jwt = require('jsonwebtoken');

// Middleware pour vérifier le token
function auth(allowedRoles = null) {
    return (req, res, next) => {
        const header = req.headers.authorization || '';
        const [type, token] = header.split(' ');

        if (type !== 'Bearer' || !token) {
        return res.status(401).json({ error: 'Token manquant' });
        }

        try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        // payload → { sub, role, email, iat, exp }
        req.user = payload;

        if (allowedRoles && !allowedRoles.includes(payload.role)) {
            return res.status(403).json({ error: 'Accès interdit' });
        }
        next();
        } catch {
        return res.status(401).json({ error: 'Token invalide ou expiré' });
        }
    };
}

// Export du middleware
module.exports = { auth };