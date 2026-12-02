/** The six top-level services (01-overview.md, "Services"). Names are navigation names. */
export type Segment = 'personal' | 'professional' | 'both';

export type ServiceSlug =
	| 'makeup'
	| 'bridal-makeup-hair'
	| 'sfx-grime'
	| 'commercial-film-tv'
	| 'face-body-art'
	| 'styling-support';

export type Service = { slug: ServiceSlug; name: string; segment: Segment };

export const SERVICES: readonly Service[] = [
	{ slug: 'makeup', name: 'Makeup', segment: 'personal' },
	{ slug: 'bridal-makeup-hair', name: 'Bridal Makeup & Hair', segment: 'personal' },
	{ slug: 'sfx-grime', name: 'SFX & Grime', segment: 'professional' },
	{ slug: 'commercial-film-tv', name: 'Commercial, Film & TV', segment: 'professional' },
	{ slug: 'face-body-art', name: 'Face & Body Art', segment: 'professional' },
	{ slug: 'styling-support', name: 'Styling Support', segment: 'both' }
];

export function servicePath(slug: ServiceSlug): `/services/${ServiceSlug}` {
	return `/services/${slug}`;
}
