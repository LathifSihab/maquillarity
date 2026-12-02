<!--
	Every action and CTA. A link when `href` is set, a <button> otherwise. One primary per view.
	Spec: .claude/design-system/components/button.md
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ResolvedPathname } from '$app/types';
	import { designSystemMessages } from '../messages.js';
	import Icon from './Icon.svelte';

	type ButtonProps = {
		variant?: 'primary' | 'secondary' | 'text' | 'inverse';
		size?: 'md' | 'lg' | 'compact';
		href?: ResolvedPathname;
		type?: 'button' | 'submit';
		disabled?: boolean;
		pending?: boolean;
		pendingLabel?: string;
		fullWidth?: boolean;
		onInverse?: boolean;
		ariaLabel?: string;
		children: Snippet;
	};

	let {
		variant = 'secondary',
		size = 'md',
		href,
		type = 'button',
		disabled = false,
		pending = false,
		pendingLabel = designSystemMessages.button.pending,
		fullWidth = false,
		onInverse = false,
		ariaLabel,
		children
	}: ButtonProps = $props();

	const classes = $derived([
		'button',
		`button--${variant}`,
		`button--${size}`,
		{ 'button--full': fullWidth, 'button--on-inverse': onInverse }
	]);
</script>

{#snippet content()}
	{#if pending}
		{pendingLabel}
	{:else}
		{@render children()}
	{/if}
	{#if variant === 'text'}
		<Icon name="arrow-right" size={16} />
	{/if}
{/snippet}

{#if href}
	<a class={classes} {href} aria-label={ariaLabel}>{@render content()}</a>
{:else}
	<button
		class={classes}
		{type}
		{disabled}
		aria-label={ariaLabel}
		aria-disabled={pending ? 'true' : undefined}
		onclick={(event) => pending && event.preventDefault()}
	>
		{@render content()}
	</button>
{/if}

<style>
	.button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: var(--space-2);
		min-height: var(--control-height);
		padding-inline: var(--space-6);
		border: 1px solid transparent;
		border-radius: var(--radius-sm);
		font-family: var(--font-body);
		font-size: var(--text-cta);
		font-weight: var(--weight-semibold);
		letter-spacing: var(--tracking-cta);
		line-height: 1.2;
		text-transform: uppercase;
		text-decoration: none;
		cursor: pointer;
		transition: background-color var(--duration-fast) var(--ease-standard);
	}

	.button--lg {
		min-height: var(--control-height-lg);
	}

	/* Header CTA (site-header.md): 40 px high with --space-4 side padding. */
	.button--compact {
		min-height: 2.5rem;
		padding-inline: var(--space-4);
	}

	.button--full {
		width: 100%;
	}

	.button--primary {
		background: var(--color-action);
		color: var(--color-on-action);
	}

	.button--primary:hover {
		background: var(--color-action-hover);
	}

	.button--secondary {
		background: transparent;
		border-color: var(--color-line-strong);
		color: var(--color-text);
	}

	.button--secondary:hover {
		background: var(--color-surface-soft);
	}

	.button--secondary.button--on-inverse {
		border-color: var(--color-text-inverse);
		color: var(--color-text-inverse);
	}

	.button--secondary.button--on-inverse:hover {
		background: transparent;
		text-decoration: underline;
	}

	.button--text {
		min-height: 1.5rem;
		padding-inline: 0;
		color: var(--color-action);
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 6px;
	}

	.button--text:hover {
		text-underline-offset: 3px;
	}

	.button--inverse {
		background: var(--color-canvas);
		color: var(--color-text);
	}

	.button:disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}

	.button[aria-disabled='true'] {
		cursor: progress;
	}
</style>
