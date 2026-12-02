/**
 * Copy for the site shell (header, footer, placeholder home). Labels keep the brandbook's English
 * where it uses English (OP-07). Contact details are placeholders until OP-16 is decided.
 */
export const siteMessages = {
	navigation: {
		home: 'Home',
		about: 'Over mij',
		services: 'Services',
		bridal: 'Bridal',
		portfolio: 'Portfolio',
		commercial: 'Commercial, Film & TV',
		contact: 'Contact & Bookings'
	},
	contact: {
		email: '[TODO] e-mailadres',
		phone: '[TODO] telefoonnummer',
		address: '[TODO] adres studio, Kortrijk'
	},
	home: {
		title: 'MAQUILLARTY',
		heading: 'Beauty. Artistry.',
		headingEmphasis: 'Transformation.',
		lead: 'Makeup met aandacht voor wie jij bent.'
	}
} as const;
