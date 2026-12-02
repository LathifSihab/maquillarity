<!-- Multi-line text input; use inside FormField. Spec: components/form-field.md -->
<script lang="ts">
	import './form-control.css';

	type TextAreaProps = {
		id: string;
		name: string;
		value?: string;
		rows?: number;
		required?: boolean;
		describedBy?: string;
		invalid?: boolean;
	};

	let {
		id,
		name,
		value = $bindable(''),
		rows = 5,
		required = true,
		describedBy,
		invalid = false
	}: TextAreaProps = $props();
</script>

<textarea
	class="field__control"
	{id}
	{name}
	{rows}
	{required}
	bind:value
	aria-describedby={describedBy || undefined}
	aria-invalid={invalid ? 'true' : undefined}></textarea>
