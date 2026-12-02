import type { ResolvedPathname } from '$app/types';

/**
 * Marks a link to a page that roadmap step 2 builds. SvelteKit's typed `resolve()` only accepts
 * routes that exist, so until then this single cast stands in for it (approved in chat on
 * 2026-12-02). Step 2: replace every call with `resolve()` from `$app/paths` and delete this file.
 */
export function plannedPath(path: `/${string}`): ResolvedPathname {
	return path as ResolvedPathname;
}
