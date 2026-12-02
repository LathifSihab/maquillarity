import type { ResolvedPathname } from '$app/types';
import { createRawSnippet } from 'svelte';

/** Test data stands in for app paths that features resolve with `resolve()`. */
export function testPath(value: string): ResolvedPathname {
	return value as ResolvedPathname;
}

/** A snippet that renders fixed text, for components that take `children`. */
export function textSnippet(text: string) {
	return createRawSnippet(() => ({ render: () => `<span>${text}</span>` }));
}
