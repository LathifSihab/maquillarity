<!--
	Numbered section title from the service-page template. The number is decorative.
	Spec: .claude/design-system/components/section-heading.md
-->
<script lang="ts">
	type SectionHeadingProps = {
		title: string;
		number?: string;
		lead?: string;
		level?: 2 | 3;
		id?: string;
	};

	let { title, number, lead, level = 2, id }: SectionHeadingProps = $props();
</script>

<div class="section-heading" class:section-heading--numbered={number}>
	{#if number}
		<span class="section-heading__number" aria-hidden="true">{number}</span>
	{/if}
	<svelte:element this={`h${level}`} class="section-heading__title" {id}>{title}</svelte:element>
	{#if lead}
		<p class="section-heading__lead">{lead}</p>
	{/if}
</div>

<style>
	.section-heading {
		display: grid;
		gap: var(--space-2) var(--space-5);
		margin-block-end: var(--space-7);
		max-width: 40rem;
	}

	@media (min-width: 640px) {
		.section-heading--numbered {
			grid-template-columns: auto 1fr;
		}
	}

	.section-heading__number {
		align-self: start;
		padding-block-start: var(--space-3);
		border-block-start: 1px solid var(--color-accent);
		font-family: var(--font-display);
		font-size: var(--text-h3);
		line-height: var(--leading-heading);
		color: var(--color-text-muted);
	}

	.section-heading__title {
		font-size: var(--text-h2);
	}

	.section-heading__lead {
		grid-column: -2;
		margin: 0;
		font-size: var(--text-label);
		font-weight: var(--weight-medium);
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
	}
</style>
