import { describe, expect, it } from 'vitest';
import { footerNavigation, headerNavigation, serviceLinks } from './site-navigation.js';

describe('headerNavigation (OP-06 proposal)', () => {
	it('follows the sitemap order without the contact link', () => {
		expect(headerNavigation.map((item) => item.label)).toEqual([
			'Home',
			'Over mij',
			'Services',
			'Bridal',
			'Portfolio',
			'Commercial, Film & TV'
		]);
	});

	it('nests all six services under Services', () => {
		const services = headerNavigation.find((item) => item.label === 'Services');

		expect(services?.children).toEqual(serviceLinks);
		expect(serviceLinks).toHaveLength(6);
	});

	it('points the shortcuts at their service pages', () => {
		const hrefOf = (label: string) => headerNavigation.find((item) => item.label === label)?.href;

		expect(hrefOf('Bridal')).toBe('/services/bridal-makeup-hair');
		expect(hrefOf('Commercial, Film & TV')).toBe('/services/commercial-film-tv');
	});
});

describe('footerNavigation', () => {
	it('lists the main pages and contact, without the service shortcuts', () => {
		expect(footerNavigation.map((item) => item.href)).toEqual([
			'/',
			'/over-mij',
			'/services',
			'/portfolio',
			'/contact'
		]);
	});
});
