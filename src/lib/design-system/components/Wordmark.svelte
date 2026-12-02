<!--
	Placeholder text wordmark (OP-15). The single place the final logo replaces.
	Spec: .claude/design-system/brand/imagery.md, components/site-header.md
-->
<script lang="ts">
	import { resolve } from '$app/paths';
	import { designSystemMessages } from '../messages.js';

	type WordmarkProps = { inverse?: boolean };

	let { inverse = false }: WordmarkProps = $props();
</script>

<a class="wordmark" class:wordmark--inverse={inverse} href={resolve('/')}>
	<span aria-hidden="true">MAQUILLARTY</span>
	<span class="visually-hidden">{designSystemMessages.wordmark.homeLabel}</span>
</a>

<style>
	.wordmark {
		display: inline-block;
		font-family: var(--font-display);
		font-size: 1.25rem;
		font-weight: var(--weight-medium);
		letter-spacing: 0.18em;
		line-height: var(--leading-tight);
		color: var(--color-text);
		text-decoration: none;
		white-space: nowrap;
	}

	@media (min-width: 640px) {
		.wordmark {
			font-size: 1.5rem;
		}
	}

	.wordmark--inverse {
		color: var(--color-text-inverse);
	}
</style>
