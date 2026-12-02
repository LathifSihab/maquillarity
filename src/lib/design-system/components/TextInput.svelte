<!-- Text, email or phone input; use inside FormField. Spec: components/form-field.md -->
<script lang="ts">
	import type { FullAutoFill, HTMLInputAttributes } from 'svelte/elements';
	import './form-control.css';

	type TextInputProps = {
		id: string;
		name: string;
		type?: 'text' | 'email' | 'tel';
		value?: string;
		autocomplete?: FullAutoFill;
		inputmode?: HTMLInputAttributes['inputmode'];
		required?: boolean;
		describedBy?: string;
		invalid?: boolean;
	};

	let {
		id,
		name,
		type = 'text',
		value = $bindable(''),
		autocomplete,
		inputmode,
		required = true,
		describedBy,
		invalid = false
	}: TextInputProps = $props();
</script>

<input
	class="field__control"
	{id}
	{name}
	{type}
	{autocomplete}
	{inputmode}
	{required}
	bind:value
	aria-describedby={describedBy || undefined}
	aria-invalid={invalid ? 'true' : undefined}
/>
