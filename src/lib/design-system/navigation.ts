import type { ResolvedPathname } from '$app/types';

/**
 * A navigation link; `children` are shown indented in the mobile menu (e.g. the six services).
 * `href` is an app path already passed through SvelteKit's `resolve()`.
 */
export type NavItem = { label: string; href: ResolvedPathname; children?: NavItem[] };

/** Id of the footer navigation: the mobile menu links here when JavaScript is off. */
export const FOOTER_NAVIGATION_ID = 'footer-navigation';

function withoutTrailingSlash(path: string): string {
	return path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;
}

/** True when `href` is the page being shown; used for `aria-current="page"`. */
export function isCurrentPage(href: string, currentPath: string): boolean {
	return withoutTrailingSlash(href) === withoutTrailingSlash(currentPath);
}
