<!--
	A group of radio buttons in a fieldset with a legend. Spec: components/form-field.md
-->
<script lang="ts">
	import { designSystemMessages } from '../messages.js';
	import { describedBy, errorId, hintId } from './form-ids.js';
	import './form-control.css';

	type RadioOption = { value: string; label: string };

	type RadioGroupProps = {
		name: string;
		legend: string;
		options: RadioOption[];
		value?: string;
		hint?: string;
		error?: string;
		required?: boolean;
	};

	let {
		name,
		legend,
		options,
		value = $bindable(''),
		hint,
		error,
		required = true
	}: RadioGroupProps = $props();

	const groupId = $props.id();
</script>

<fieldset class="radio-group" aria-describedby={describedBy(groupId, { hint, error }) || undefined}>
	<legend class="radio-group__legend">
		{legend}
		{#if !required}<span class="radio-group__optional">
				{designSystemMessages.field.optional}
			</span>{/if}
	</legend>
	{#if hint}
		<p class="field__hint" id={hintId(groupId)}>{hint}</p>
	{/if}
	{#each options as option, index (option.value)}
		<label class="choice" for="{groupId}-{index}">
			<input
				type="radio"
				id="{groupId}-{index}"
				{name}
				value={option.value}
				{required}
				bind:group={value}
			/>
			<span>{option.label}</span>
		</label>
	{/each}
	{#if error}
		<p class="field__error" id={errorId(groupId)}>{error}</p>
	{/if}
</fieldset>

<style>
	.radio-group {
		display: grid;
		gap: var(--space-3);
		margin: 0;
		padding: 0;
		border: 0;
	}

	.radio-group__legend {
		margin-block-end: var(--space-2);
		padding: 0;
		font-size: var(--text-small);
		font-weight: var(--weight-medium);
	}

	.radio-group__optional {
		font-weight: var(--weight-regular);
		color: var(--color-text-muted);
	}

	.choice {
		display: flex;
		align-items: center;
		gap: var(--space-3);
		min-height: 1.5rem;
		cursor: pointer;
	}

	input {
		flex-shrink: 0;
		width: 1.25rem;
		height: 1.25rem;
		margin: 0;
		accent-color: var(--color-action);
	}
</style>
