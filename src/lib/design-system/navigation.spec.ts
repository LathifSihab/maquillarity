import { describe, expect, it } from 'vitest';
import { isCurrentPage } from './navigation.js';

describe('isCurrentPage', () => {
	it('matches the same path', () => {
		expect(isCurrentPage('/portfolio', '/portfolio')).toBe(true);
	});

	it('ignores a trailing slash', () => {
		expect(isCurrentPage('/portfolio', '/portfolio/')).toBe(true);
	});

	it('does not mark a parent section as the current page', () => {
		expect(isCurrentPage('/services', '/services/makeup')).toBe(false);
	});

	it('marks home only on the homepage', () => {
		expect(isCurrentPage('/', '/')).toBe(true);
		expect(isCurrentPage('/', '/portfolio')).toBe(false);
	});
});
