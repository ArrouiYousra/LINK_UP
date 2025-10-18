import jwt from "jsonwebtoken";
import { isRevoked } from "../services/tokenRevokeStore.js";

function auth(allowedRoles = null) {
	return (req, res, next) => {
		// Récupérer le token depuis Authorization header (pour js-cookie)
		const authHeader = req.headers.authorization;
		const token = authHeader && authHeader.startsWith('Bearer ') 
			? authHeader.slice(7) 
			: null;

		if (!token) {
			return res.status(401).json({ error: "Token manquant" });
		}

		// Verify token signature and expiration
		try {
			const payload = jwt.verify(token, process.env.JWT_SECRET);
			// payload → { sub, role, email, iat, exp }

			// Reject tokens that were explicitly revoked server-side
			if (isRevoked(token)) return res.status(401).json({ error: "Token révoqué" });

			// Attach token payload to request for downstream handlers
			req.user = payload;

		// If allowedRoles is provided (array), ensure the role/type matches
		if (allowedRoles) {
			const userRole = payload.role || payload.type; // Support both 'role' (users) and 'type' (companies)
			if (!userRole || !allowedRoles.includes(userRole)) {
				return res.status(403).json({ error: "Accès interdit" });
			}
		}

			next();
		} catch (e) {
			// Could log e.message for debugging in dev
			return res.status(401).json({ error: "Token invalide ou expiré" });
		}
	};
<<<<<<< HEAD
}
=======
}

export default auth;
>>>>>>> main
