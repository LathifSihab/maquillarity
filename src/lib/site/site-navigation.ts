/**
 * Site-wide navigation. The structure is the proposal of open point OP-06 (not decided): change
 * it here only. URLs follow NAV-04.
 */
import { resolve } from '$app/paths';
import type { NavItem } from '#lib/design-system/navigation.js';
import { SERVICES, servicePath } from '#lib/features/services/domain/service-catalogue.js';
import { siteMessages } from './messages.js';
import { plannedPath } from './planned-path.js';

export const CONTACT_PATH = plannedPath('/contact');
export const PRIVACY_PATH = plannedPath('/privacy');
export const LEGAL_PATH = plannedPath('/juridisch');

const HOME_PATH = resolve('/');
const ABOUT_PATH = plannedPath('/over-mij');
const SERVICES_PATH = plannedPath('/services');
const PORTFOLIO_PATH = plannedPath('/portfolio');

export const serviceLinks: NavItem[] = SERVICES.map((service) => ({
	label: service.name,
	href: plannedPath(servicePath(service.slug))
}));

const labels = siteMessages.navigation;

export const headerNavigation: NavItem[] = [
	{ label: labels.home, href: HOME_PATH },
	{ label: labels.about, href: ABOUT_PATH },
	{ label: labels.services, href: SERVICES_PATH, children: serviceLinks },
	{ label: labels.bridal, href: plannedPath(servicePath('bridal-makeup-hair')) },
	{ label: labels.portfolio, href: PORTFOLIO_PATH },
	{ label: labels.commercial, href: plannedPath(servicePath('commercial-film-tv')) }
];

export const footerNavigation: NavItem[] = [
	{ label: labels.home, href: HOME_PATH },
	{ label: labels.about, href: ABOUT_PATH },
	{ label: labels.services, href: SERVICES_PATH },
	{ label: labels.portfolio, href: PORTFOLIO_PATH },
	{ label: labels.contact, href: CONTACT_PATH }
];
