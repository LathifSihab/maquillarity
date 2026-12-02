import { describe, expect, it } from 'vitest';
import { applySecurityHeaders } from './security-headers.js';

describe('applySecurityHeaders', () => {
	it('sets the referrer, content-type and permissions headers', () => {
		const headers = new Headers();

		applySecurityHeaders(headers);

		expect(headers.get('Referrer-Policy')).toBe('strict-origin-when-cross-origin');
		expect(headers.get('X-Content-Type-Options')).toBe('nosniff');
		expect(headers.get('Permissions-Policy')).toBe(
			'camera=(), microphone=(), geolocation=(), payment=(), usb=()'
		);
	});

	it('keeps headers that are already set', () => {
		const headers = new Headers({ 'Content-Type': 'text/html' });

		applySecurityHeaders(headers);

		expect(headers.get('Content-Type')).toBe('text/html');
	});
});
