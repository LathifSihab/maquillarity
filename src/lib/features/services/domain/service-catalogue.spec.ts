import { describe, expect, it } from 'vitest';
import { SERVICES, servicePath } from './service-catalogue.js';

describe('the service catalogue', () => {
	it('lists the six services in the brandbook order', () => {
		expect(SERVICES.map((service) => service.name)).toEqual([
			'Makeup',
			'Bridal Makeup & Hair',
			'SFX & Grime',
			'Commercial, Film & TV',
			'Face & Body Art',
			'Styling Support'
		]);
	});

	it('assigns each service its segment', () => {
		expect(SERVICES.map((service) => service.segment)).toEqual([
			'personal',
			'personal',
			'professional',
			'professional',
			'professional',
			'both'
		]);
	});
});

describe('servicePath', () => {
	it('builds the service page URL from the slug', () => {
		expect(servicePath('bridal-makeup-hair')).toBe('/services/bridal-makeup-hair');
	});
});
