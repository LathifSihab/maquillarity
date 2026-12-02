<!--
	Footer on every page (NAV-03). `reduced` shows only the legal links (booking flow).
	Spec: .claude/design-system/components/site-footer.md
-->
<script lang="ts">
	import type { ResolvedPathname } from '$app/types';
	import { designSystemMessages } from '../messages.js';
	import { FOOTER_NAVIGATION_ID, type NavItem } from '../navigation.js';
	import Icon from './Icon.svelte';
	import Wordmark from './Wordmark.svelte';

	type Contact = { email: string; phone: string; address: string };
	type LegalLinks = { privacy: ResolvedPathname; legal: ResolvedPathname };

	type FooterProps = {
		navigation: NavItem[];
		services: NavItem[];
		contact: Contact;
		legal: LegalLinks;
		social?: NavItem[];
		reduced?: boolean;
		year?: number;
	};

	let {
		navigation,
		services,
		contact,
		legal,
		social = [],
		reduced = false,
		year = new Date().getFullYear()
	}: FooterProps = $props();

	const messages = designSystemMessages.footer;
</script>

{#snippet linkList(links: NavItem[])}
	<ul>
		{#each links as link (link.href)}
			<li><a href={link.href}>{link.label}</a></li>
		{/each}
	</ul>
{/snippet}

<footer class="site-footer">
	{#if !reduced}
		<div class="site-footer__brand">
			<Wordmark inverse />
			<p class="site-footer__label">{messages.tagline}</p>
		</div>
		<nav class="site-footer__columns" id={FOOTER_NAVIGATION_ID} aria-label={messages.navLabel}>
			<div>
				<h2 class="site-footer__label">{messages.navigation}</h2>
				{@render linkList(navigation)}
			</div>
			<div>
				<h2 class="site-footer__label">{messages.services}</h2>
				{@render linkList(services)}
			</div>
			<div>
				<h2 class="site-footer__label">{messages.contact}</h2>
				<address>
					<a class="site-footer__contact" href="mailto:{contact.email}">
						<Icon name="message" size={20} />{contact.email}
					</a>
					<a class="site-footer__contact" href="tel:{contact.phone.replace(/\s/g, '')}">
						<Icon name="message" size={20} />{contact.phone}
					</a>
					<span class="site-footer__contact">
						<Icon name="location" size={20} />{contact.address}
					</span>
				</address>
			</div>
			{#if social.length > 0}
				<div>
					<h2 class="site-footer__label">{messages.social}</h2>
					{@render linkList(social)}
				</div>
			{/if}
		</nav>
	{/if}
	<div class="site-footer__bottom">
		<p>© {year} MAQUILLARTY</p>
		<ul>
			<li><a href={legal.privacy}>{messages.privacy}</a></li>
			<li><a href={legal.legal}>{messages.legal}</a></li>
		</ul>
	</div>
</footer>

<style>
	.site-footer {
		display: grid;
		gap: var(--space-7);
		padding: var(--space-8) var(--gutter) var(--space-6);
		background: var(--color-surface-inverse);
		color: var(--color-text-inverse);
	}

	.site-footer__brand {
		display: grid;
		gap: var(--space-3);
	}

	.site-footer__label {
		margin: 0;
		font-family: var(--font-body);
		font-size: var(--text-label);
		font-weight: var(--weight-medium);
		letter-spacing: var(--tracking-label);
		line-height: 1.5;
		text-transform: uppercase;
		color: var(--color-accent);
	}

	.site-footer__columns {
		display: grid;
		gap: var(--space-6);
	}

	@media (min-width: 640px) {
		.site-footer__columns {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (min-width: 1024px) {
		.site-footer__columns {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}

	ul,
	address {
		display: grid;
		gap: var(--space-2);
		margin: var(--space-3) 0 0;
		padding: 0;
		font-style: normal;
		list-style: none;
	}

	a,
	.site-footer__contact {
		color: var(--color-text-inverse);
		text-decoration: none;
	}

	a:hover,
	a:focus-visible {
		text-decoration: underline;
	}

	.site-footer__contact {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
	}

	.site-footer__bottom {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: var(--space-3) var(--space-5);
		padding-block-start: var(--space-5);
		border-block-start: var(--border-strong);
		font-size: var(--text-small);
	}

	.site-footer__bottom p {
		margin: 0;
	}

	.site-footer__bottom ul {
		display: flex;
		gap: var(--space-5);
		margin: 0;
	}

	:focus-visible {
		outline-color: var(--color-text-inverse);
	}
</style>
