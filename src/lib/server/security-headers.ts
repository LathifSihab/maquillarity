/**
 * Response headers from 04-tech-setup "Security notes". The Content-Security-Policy is set by
 * SvelteKit's `csp` option in vite.config.ts, because it needs nonces for SvelteKit's own scripts.
 */
const SECURITY_HEADERS: Readonly<Record<string, string>> = {
	'Referrer-Policy': 'strict-origin-when-cross-origin',
	'X-Content-Type-Options': 'nosniff',
	'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()'
};

export function applySecurityHeaders(headers: Headers): void {
	for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
		headers.set(name, value);
	}
}
