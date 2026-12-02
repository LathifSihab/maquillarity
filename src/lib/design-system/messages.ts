/**
 * Interface copy owned by the shared components (nl-BE, .claude/design-system/brand/voice.md).
 * Feature-specific copy lives in each feature's own messages module.
 */
export const designSystemMessages = {
	skipLink: 'Naar de inhoud',
	button: { pending: 'Bezig met versturen…' },
	field: { optional: '(optioneel)' },
	faq: { title: 'Veelgestelde vragen' },
	ctaPanel: { title: 'Klaar om te beginnen?', lead: 'Ik help je graag verder.' },
	bookingSteps: {
		navLabel: 'Stappen van je aanvraag',
		progress: (position: number, total: number) => `Stap ${position} van ${total}`
	},
	header: {
		navLabel: 'Hoofdnavigatie',
		menu: 'Menu',
		closeMenu: 'Menu sluiten',
		contact: 'Contact & Bookings',
		contactShort: 'Contact'
	},
	footer: {
		navLabel: 'Footer',
		tagline: 'All-round makeup studio · Kortrijk, België',
		navigation: 'Navigatie',
		services: 'Diensten',
		contact: 'Contact',
		social: 'Volg ons',
		privacy: 'Privacy',
		legal: 'Juridische informatie'
	},
	wordmark: { homeLabel: 'MAQUILLARTY, naar de homepage' },
	portfolio: {
		caption: (look: string, credit: string) => `Makeup look: ${look} · Fotografie: ${credit}`
	}
} as const;
