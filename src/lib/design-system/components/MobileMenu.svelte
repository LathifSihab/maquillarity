<!--
	Menu button and panel below 1024 px (NAV-02). Without JavaScript the button is a link to the
	footer navigation. Spec: .claude/design-system/components/site-header.md
-->
<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { designSystemMessages } from '../messages.js';
	import { FOOTER_NAVIGATION_ID, isCurrentPage, type NavItem } from '../navigation.js';
	import Icon from './Icon.svelte';

	type MobileMenuProps = { items: NavItem[]; currentPath: string };

	let { items, currentPath }: MobileMenuProps = $props();

	const fallbackHref = `#${FOOTER_NAVIGATION_ID}`;

	const messages = designSystemMessages.header;
	const DESKTOP_QUERY = '(min-width: 1024px)';
	const panelId = $props.id();
	let enhanced = $state(false);
	let open = $state(false);
	let toggle = $state<HTMLButtonElement>();
	let panel = $state<HTMLElement>();

	onMount(() => {
		enhanced = true;
	});

	$effect(() => {
		document.documentElement.classList.toggle('menu-open', open);
		return () => document.documentElement.classList.remove('menu-open');
	});

	$effect(() => {
		const desktop = window.matchMedia(DESKTOP_QUERY);
		const closeOnDesktop = () => desktop.matches && (open = false);
		desktop.addEventListener('change', closeOnDesktop);
		return () => desktop.removeEventListener('change', closeOnDesktop);
	});

	function closeAfterChoice() {
		open = false;
	}

	async function openMenu() {
		open = true;
		await tick();
		panel?.querySelector('a')?.focus();
	}

	function closeMenu() {
		open = false;
		toggle?.focus();
	}

	/** Keeps Tab inside the menu button and the panel: wraps at both ends. */
	function trapFocus(event: KeyboardEvent) {
		const links = panel?.querySelectorAll('a');
		const last = links?.[links.length - 1];
		const wrapTo = event.shiftKey
			? document.activeElement === toggle && last
			: document.activeElement === last && toggle;
		if (!wrapTo) return;
		event.preventDefault();
		wrapTo.focus();
	}

	function onKeydown(event: KeyboardEvent) {
		if (!open) return;
		if (event.key === 'Escape') closeMenu();
		if (event.key === 'Tab') trapFocus(event);
	}
</script>

<svelte:window onkeydown={onKeydown} />

{#if enhanced}
	<button
		bind:this={toggle}
		class="menu-button"
		type="button"
		aria-label={messages.menu}
		aria-expanded={open}
		aria-controls={panelId}
		onclick={() => (open ? closeMenu() : openMenu())}
	>
		<Icon name={open ? 'close' : 'menu'} />
	</button>
{:else}
	<a class="menu-button" href={fallbackHref} aria-label={messages.menu}><Icon name="menu" /></a>
{/if}

<nav
	bind:this={panel}
	id={panelId}
	class="mobile-menu"
	aria-label={messages.navLabel}
	hidden={!open}
>
	<ul class="mobile-menu__list">
		{#each items as item (item.href)}
			<li>
				<a
					class="mobile-menu__link"
					href={item.href}
					onclick={closeAfterChoice}
					aria-current={isCurrentPage(item.href, currentPath) ? 'page' : undefined}
				>
					{item.label}
				</a>
				{#if item.children}
					<ul class="mobile-menu__sublist">
						{#each item.children as child (child.href)}
							<li>
								<a
									class="mobile-menu__sublink"
									href={child.href}
									onclick={closeAfterChoice}
									aria-current={isCurrentPage(child.href, currentPath) ? 'page' : undefined}
								>
									{child.label}
								</a>
							</li>
						{/each}
					</ul>
				{/if}
			</li>
		{/each}
	</ul>
</nav>

<style>
	.menu-button {
		display: inline-grid;
		place-items: center;
		width: var(--control-height);
		height: var(--control-height);
		padding: 0;
		border: 0;
		background: transparent;
		color: var(--color-text);
		cursor: pointer;
	}

	.mobile-menu {
		position: absolute;
		top: 100%;
		inset-inline: 0;
		z-index: var(--z-menu);
		height: calc(100dvh - 100%);
		overflow-y: auto;
		padding: var(--space-6) var(--gutter) var(--space-8);
		background: var(--color-canvas);
		border-block-start: var(--border-hairline);
	}

	.mobile-menu[hidden] {
		display: none;
	}

	@media (min-width: 1024px) {
		.menu-button,
		.mobile-menu {
			display: none;
		}
	}

	ul {
		display: grid;
		gap: var(--space-4);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.mobile-menu__sublist {
		gap: var(--space-2);
		margin-block-start: var(--space-3);
		padding-inline-start: var(--space-5);
	}

	.mobile-menu__link {
		font-family: var(--font-display);
		font-size: var(--text-h3);
		line-height: var(--leading-heading);
		color: var(--color-text);
		text-decoration: none;
	}

	.mobile-menu__sublink {
		display: inline-block;
		padding-block: var(--space-1);
		font-size: var(--text-label);
		font-weight: var(--weight-medium);
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
		color: var(--color-text);
		text-decoration: none;
	}

	[aria-current='page'] {
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 0.25em;
	}

	:global(html.menu-open) {
		overflow: hidden;
	}
</style>
