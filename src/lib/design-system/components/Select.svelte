<!-- Native select; use inside FormField. Spec: components/form-field.md -->
<script lang="ts">
	import './form-control.css';

	type SelectOption = { value: string; label: string };

	type SelectProps = {
		id: string;
		name: string;
		options: SelectOption[];
		value?: string;
		placeholder?: string;
		required?: boolean;
		describedBy?: string;
		invalid?: boolean;
	};

	let {
		id,
		name,
		options,
		value = $bindable(''),
		placeholder,
		required = true,
		describedBy,
		invalid = false
	}: SelectProps = $props();
</script>

<select
	class="field__control"
	{id}
	{name}
	{required}
	bind:value
	aria-describedby={describedBy || undefined}
	aria-invalid={invalid ? 'true' : undefined}
>
	{#if placeholder}
		<option value="" disabled>{placeholder}</option>
	{/if}
	{#each options as option (option.value)}
		<option value={option.value}>{option.label}</option>
	{/each}
</select>
