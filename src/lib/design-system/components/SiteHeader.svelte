<!--
	Header on every page: skip link, wordmark, navigation and the always-visible
	"Contact & Bookings" (D-05, NAV-01, NAV-02). Spec: .claude/design-system/components/site-header.md
-->
<script lang="ts">
	import type { ResolvedPathname } from '$app/types';
	import { designSystemMessages } from '../messages.js';
	import { isCurrentPage, type NavItem } from '../navigation.js';
	import Button from './Button.svelte';
	import MobileMenu from './MobileMenu.svelte';
	import Wordmark from './Wordmark.svelte';

	type SiteHeaderProps = {
		items: NavItem[];
		currentPath: string;
		contactHref: ResolvedPathname;
	};

	let { items, currentPath, contactHref }: SiteHeaderProps = $props();

	const messages = designSystemMessages.header;
</script>

<a class="skip-link" href="#main">{designSystemMessages.skipLink}</a>

<header class="site-header">
	<Wordmark />

	<nav class="site-header__nav" aria-label={messages.navLabel}>
		<ul>
			{#each items as item (item.href)}
				<li>
					<a
						class="site-header__link"
						href={item.href}
						aria-current={isCurrentPage(item.href, currentPath) ? 'page' : undefined}
					>
						{item.label}
					</a>
				</li>
			{/each}
		</ul>
	</nav>

	<div class="site-header__actions">
		<Button variant="primary" size="compact" href={contactHref} ariaLabel={messages.contact}>
			<span class="site-header__contact-long">{messages.contact}</span>
			<span class="site-header__contact-short">{messages.contactShort}</span>
		</Button>
		<MobileMenu {items} {currentPath} />
	</div>
</header>

<style>
	.skip-link {
		position: absolute;
		top: var(--space-2);
		left: var(--space-2);
		z-index: var(--z-dialog);
		padding: var(--space-2) var(--space-4);
		background: var(--color-canvas);
		color: var(--color-text);
		transform: translateY(-200%);
	}

	.skip-link:focus {
		transform: none;
	}

	.site-header {
		position: sticky;
		top: 0;
		z-index: var(--z-header);
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-4);
		padding: var(--space-4) var(--gutter);
		background: var(--color-canvas);
		border-block-end: var(--border-hairline);
	}

	.site-header__nav {
		display: none;
	}

	.site-header__actions {
		display: flex;
		align-items: center;
		gap: var(--space-2);
	}

	.site-header__contact-long {
		display: none;
	}

	@media (min-width: 1024px) {
		.site-header__nav {
			display: block;
			margin-inline-start: auto;
		}

		.site-header__contact-long {
			display: inline;
		}

		.site-header__contact-short {
			display: none;
		}
	}

	ul {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2) var(--space-5);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.site-header__link {
		display: inline-block;
		padding-block: var(--space-1);
		font-size: var(--text-label);
		font-weight: var(--weight-medium);
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
		color: var(--color-text);
		text-decoration: none;
	}

	.site-header__link:hover,
	.site-header__link[aria-current='page'] {
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 0.4em;
	}
</style>
