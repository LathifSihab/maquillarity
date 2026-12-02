<!--
	Entry card for one service; the whole card is one link. The icon is decorative.
	Spec: .claude/design-system/components/service-card.md
-->
<script lang="ts">
	import type { ResolvedPathname } from '$app/types';
	import type { IconName } from '../icons.js';
	import Icon from './Icon.svelte';

	type ServiceCardProps = {
		name: string;
		href: ResolvedPathname;
		icon: IconName;
		description?: string;
		headingLevel?: 2 | 3;
	};

	let { name, href, icon, description, headingLevel = 3 }: ServiceCardProps = $props();
</script>

<a class="service-card" {href}>
	<span class="service-card__disc">
		<Icon name={icon} size={28} />
	</span>
	<svelte:element this={`h${headingLevel}`} class="service-card__name">{name}</svelte:element>
	{#if description}
		<p class="service-card__description">{description}</p>
	{/if}
</a>

<style>
	.service-card {
		display: grid;
		justify-items: center;
		align-content: start;
		gap: var(--space-4);
		height: 100%;
		padding: var(--space-6) var(--space-5);
		background: var(--color-canvas);
		border: var(--border-hairline);
		border-radius: var(--radius-sm);
		color: var(--color-text);
		text-align: center;
		text-decoration: none;
		transition: box-shadow var(--duration-base) var(--ease-standard);
	}

	.service-card:hover {
		box-shadow: var(--shadow-soft);
	}

	.service-card__disc {
		display: grid;
		place-items: center;
		width: 4rem;
		height: 4rem;
		border-radius: var(--radius-pill);
		background: var(--color-surface-soft);
	}

	.service-card__name {
		margin: 0;
		font-family: var(--font-body);
		font-size: var(--text-label);
		font-weight: var(--weight-semibold);
		letter-spacing: var(--tracking-label);
		line-height: 1.5;
		text-transform: uppercase;
	}

	.service-card__description {
		margin: 0;
		font-size: var(--text-small);
		color: var(--color-text-muted);
	}
</style>
