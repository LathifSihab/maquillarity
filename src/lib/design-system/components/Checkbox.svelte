<!--
	Native checkbox with its label to the right; the whole label is clickable. Used on its own
	(e.g. the privacy consent, PRIV-02), so it renders its own error. Spec: components/form-field.md
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import { describedBy, errorId } from './form-ids.js';
	import './form-control.css';

	type CheckboxProps = {
		id: string;
		name: string;
		value?: string;
		checked?: boolean;
		required?: boolean;
		error?: string;
		children: Snippet;
	};

	let {
		id,
		name,
		value = 'on',
		checked = $bindable(false),
		required = false,
		error,
		children
	}: CheckboxProps = $props();
</script>

<div class="choice-field">
	<label class="choice" for={id}>
		<input
			type="checkbox"
			{id}
			{name}
			{value}
			{required}
			bind:checked
			aria-describedby={describedBy(id, { error }) || undefined}
			aria-invalid={error ? 'true' : undefined}
		/>
		<span>{@render children()}</span>
	</label>
	{#if error}
		<p class="field__error" id={errorId(id)}>{error}</p>
	{/if}
</div>

<style>
	.choice-field {
		display: grid;
		gap: var(--space-2);
	}

	.choice {
		display: flex;
		align-items: flex-start;
		gap: var(--space-3);
		cursor: pointer;
	}

	input {
		flex-shrink: 0;
		width: 1.25rem;
		height: 1.25rem;
		margin: 0.2em 0 0;
		accent-color: var(--color-action);
	}
</style>
