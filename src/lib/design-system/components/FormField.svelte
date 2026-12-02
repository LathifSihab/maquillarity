<!--
	Label, optional hint, control and error. Passes `describedBy` and `invalid` to the control.
	Spec: .claude/design-system/components/form-field.md
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import { designSystemMessages } from '../messages.js';
	import { describedBy, errorId, hintId } from './form-ids.js';
	import './form-control.css';

	type FormFieldProps = {
		id: string;
		label: string;
		hint?: string;
		error?: string;
		required?: boolean;
		children: Snippet<[{ describedBy: string; invalid: boolean }]>;
	};

	let { id, label, hint, error, required = true, children }: FormFieldProps = $props();

	const control = $derived({ describedBy: describedBy(id, { hint, error }), invalid: !!error });
</script>

<div class="field">
	<label class="field__label" for={id}>
		{label}
		{#if !required}<span class="field__optional">{designSystemMessages.field.optional}</span>{/if}
	</label>
	{#if hint}
		<p class="field__hint" id={hintId(id)}>{hint}</p>
	{/if}
	{@render children(control)}
	{#if error}
		<p class="field__error" id={errorId(id)}>{error}</p>
	{/if}
</div>

<style>
	.field {
		display: grid;
		gap: var(--space-2);
	}

	.field__label {
		font-size: var(--text-small);
		font-weight: var(--weight-medium);
	}

	.field__optional {
		font-weight: var(--weight-regular);
		color: var(--color-text-muted);
	}
</style>
