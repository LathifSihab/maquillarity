<!--
	Up to five questions on a blush surface, on native <details>, so it works without JavaScript.
	Spec: .claude/design-system/components/faq-accordion.md
-->
<script lang="ts">
	import { designSystemMessages } from '../messages.js';
	import Icon from './Icon.svelte';

	type FaqItem = { question: string; answer: string };

	type FaqAccordionProps = {
		title?: string;
		items: FaqItem[];
		openFirst?: boolean;
	};

	let {
		title = designSystemMessages.faq.title,
		items,
		openFirst = false
	}: FaqAccordionProps = $props();

	const MAX_ITEMS = 5;
	const titleId = $props.id();
</script>

<section class="faq" aria-labelledby={titleId}>
	<h2 class="faq__title" id={titleId}>{title}</h2>
	{#each items.slice(0, MAX_ITEMS) as item, index (item.question)}
		<details class="faq__item" open={openFirst && index === 0}>
			<summary>
				<span>{item.question}</span>
				<span class="faq__chevron"><Icon name="chevron-down" size={20} /></span>
			</summary>
			<p class="faq__answer">{item.answer}</p>
		</details>
	{/each}
</section>

<style>
	.faq {
		padding: var(--space-6);
		background: var(--color-surface-soft);
		color: var(--color-text);
	}

	.faq__title {
		margin-block-end: var(--space-4);
		font-family: var(--font-body);
		font-size: var(--text-label);
		font-weight: var(--weight-medium);
		letter-spacing: var(--tracking-label);
		line-height: 1.5;
		text-transform: uppercase;
	}

	.faq__item {
		border-block-end: 1px solid var(--color-text-muted);
	}

	summary {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: var(--space-4);
		padding-block: var(--space-4);
		font-weight: var(--weight-medium);
		cursor: pointer;
		list-style: none;
	}

	summary::-webkit-details-marker {
		display: none;
	}

	.faq__chevron {
		display: inline-flex;
		transition: transform var(--duration-base) var(--ease-standard);
	}

	details[open] .faq__chevron {
		transform: rotate(180deg);
	}

	.faq__answer {
		margin: 0 0 var(--space-4);
	}
</style>
