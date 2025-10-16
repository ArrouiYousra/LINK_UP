/**
 * Simple in-memory token revocation store.
 * NOTE: this is only suitable for development or single-instance deployments.
 * For production use a shared store (Redis) so revocations propagate across instances.
 */
const revoked = new Map(); // token -> expiresAt (ms)

/** Remove expired tokens from the map. Called periodically and on checks. */
function cleanup() {
	const now = Date.now();
	for (const [token, exp] of revoked.entries()) {
		if (exp <= now) revoked.delete(token);
	}
}

// Periodically cleanup expired tokens every minute. unref() so it doesn't
// keep the process alive when shutting down.
setInterval(cleanup, 60 * 1000).unref();

/**
 * Mark a token as revoked until its expiry.
 * @param {string} token JWT string to revoke
 * @param {number|null} expSeconds token expiry as seconds since epoch (optional)
 */
export function revokeToken(token, expSeconds) {
	try {
		const expMs = expSeconds ? expSeconds * 1000 : Date.now() + 7 * 24 * 3600 * 1000;
		revoked.set(token, expMs);
	} catch (e) {
		console.warn("revokeToken error", e);
	}
}

/**
 * Check if a token has been revoked.
 * Cleans up expired entries before checking.
 */
export function isRevoked(token) {
	cleanup();
	return revoked.has(token);
}

export default { revokeToken, isRevoked };
