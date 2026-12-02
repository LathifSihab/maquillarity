<!--
	Closing call to action of a service page. Holds no business logic: the page passes the links
	that SVC-02 selects. Spec: .claude/design-system/components/cta-panel.md
-->
<script lang="ts">
	import type { ResolvedPathname } from '$app/types';
	import { designSystemMessages } from '../messages.js';
	import Button from './Button.svelte';

	type CtaLink = { label: string; href: ResolvedPathname };

	type CtaPanelProps = {
		title?: string;
		lead?: string;
		primary: CtaLink;
		secondary?: CtaLink[];
	};

	let {
		title = designSystemMessages.ctaPanel.title,
		lead = designSystemMessages.ctaPanel.lead,
		primary,
		secondary = []
	}: CtaPanelProps = $props();

	const MAX_SECONDARY = 3;
	const titleId = $props.id();
</script>

<section class="cta-panel" aria-labelledby={titleId}>
	<h2 class="cta-panel__title" id={titleId}>{title}</h2>
	<p class="cta-panel__lead">{lead}</p>
	<div class="cta-panel__actions">
		<Button variant="inverse" size="lg" href={primary.href} fullWidth>{primary.label}</Button>
		{#each secondary.slice(0, MAX_SECONDARY) as link (link.href)}
			<Button variant="secondary" href={link.href} fullWidth onInverse>{link.label}</Button>
		{/each}
	</div>
</section>

<style>
	.cta-panel {
		display: grid;
		gap: var(--space-4);
		align-content: start;
		padding: var(--space-7) var(--space-6);
		background: var(--color-surface-inverse);
		color: var(--color-text-inverse);
	}

	.cta-panel__lead {
		margin: 0;
		font-size: var(--text-label);
		font-weight: var(--weight-medium);
		letter-spacing: var(--tracking-label);
		line-height: 1.5;
		text-transform: uppercase;
		color: var(--color-accent);
	}

	.cta-panel__actions {
		display: grid;
		gap: var(--space-3);
		margin-block-start: var(--space-4);
	}
</style>
