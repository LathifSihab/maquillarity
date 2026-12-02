<!--
	One line icon from the brand set. Decorative by default; pass `label` only when the icon is the
	sole content of a control. Spec: .claude/design-system/components/icon.md
-->
<script lang="ts">
	import { ICONS, type IconName } from '../icons.js';

	type IconProps = {
		name: IconName;
		size?: 16 | 20 | 24 | 28;
		label?: string;
	};

	let { name, size = 24, label }: IconProps = $props();

	const shapes = $derived(ICONS[name]);
</script>

<svg
	class="icon"
	viewBox="0 0 24 24"
	width={size}
	height={size}
	fill="none"
	stroke="currentColor"
	stroke-width="1.5"
	stroke-linecap="round"
	stroke-linejoin="round"
	role={label ? 'img' : undefined}
	aria-label={label}
	aria-hidden={label ? undefined : 'true'}
	focusable="false"
>
	{#each shapes as shape, index (index)}
		<svelte:element this={shape.tag} xmlns="http://www.w3.org/2000/svg" {...shape.attributes} />
	{/each}
</svg>

<style>
	.icon {
		flex-shrink: 0;
	}
</style>
