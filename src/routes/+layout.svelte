<script lang="ts">
	import '#lib/design-system/tokens.css';
	import '#lib/design-system/fonts.css';
	import '#lib/design-system/base.css';
	import { page } from '$app/state';
	import SiteFooter from '#lib/design-system/components/SiteFooter.svelte';
	import SiteHeader from '#lib/design-system/components/SiteHeader.svelte';
	import { siteMessages } from '#lib/site/messages.js';
	import {
		CONTACT_PATH,
		LEGAL_PATH,
		PRIVACY_PATH,
		footerNavigation,
		headerNavigation,
		serviceLinks
	} from '#lib/site/site-navigation.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const PRELOADED_FONTS = [
		'/fonts/cormorant-garamond-latin-400-normal.woff2',
		'/fonts/montserrat-latin-400-normal.woff2'
	];
</script>

<svelte:head>
	{#each PRELOADED_FONTS as href (href)}
		<link rel="preload" {href} as="font" type="font/woff2" crossorigin="anonymous" />
	{/each}
	<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
</svelte:head>

<SiteHeader items={headerNavigation} currentPath={page.url.pathname} contactHref={CONTACT_PATH} />

<main id="main">
	{@render children()}
</main>

<SiteFooter
	navigation={footerNavigation}
	services={serviceLinks}
	contact={siteMessages.contact}
	legal={{ privacy: PRIVACY_PATH, legal: LEGAL_PATH }}
/>
