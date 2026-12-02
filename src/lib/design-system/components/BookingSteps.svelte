<!--
	Progress indicator of the booking flow. The booking feature decides which steps exist; this
	component only shows them. Spec: .claude/design-system/components/booking-steps.md
-->
<script lang="ts">
	import { describeSteps, progressLine, type BookingStep } from '../booking-steps.js';
	import { designSystemMessages } from '../messages.js';

	type BookingStepsProps = { steps: BookingStep[]; current: number };

	let { steps, current }: BookingStepsProps = $props();

	const described = $derived(describeSteps(steps, current));
</script>

<nav class="booking-steps" aria-label={designSystemMessages.bookingSteps.navLabel}>
	<p class="booking-steps__summary" aria-hidden="true">{progressLine(steps, current)}</p>
	<progress
		class="booking-steps__bar"
		value={Math.min(current + 1, steps.length)}
		max={steps.length}
		aria-hidden="true"
	></progress>
	<ol class="booking-steps__list">
		{#each described as step (step.number)}
			<li
				class="step step--{step.state}"
				aria-current={step.state === 'current' ? 'step' : undefined}
			>
				{#if step.href}
					<a class="step__link" href={step.href}>
						<span class="step__disc" aria-hidden="true">{step.number}</span>
						<span class="step__label">{step.label}</span>
					</a>
				{:else}
					<span class="step__disc" aria-hidden="true">{step.number}</span>
					<span class="step__label">{step.label}</span>
				{/if}
			</li>
		{/each}
	</ol>
</nav>

<style>
	.booking-steps__summary {
		margin: 0 0 var(--space-2);
		font-size: var(--text-label);
		font-weight: var(--weight-medium);
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
	}

	.booking-steps__bar {
		display: block;
		width: 100%;
		height: 2px;
		border: 0;
		appearance: none;
		background: var(--color-line);
		color: var(--color-action);
	}

	.booking-steps__bar::-webkit-progress-bar {
		background: var(--color-line);
	}

	.booking-steps__bar::-webkit-progress-value {
		background: var(--color-action);
	}

	.booking-steps__bar::-moz-progress-bar {
		background: var(--color-action);
	}

	/* Below 640 px the list stays available to screen readers but is hidden visually. */
	.booking-steps__list {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	@media (min-width: 640px) {
		.booking-steps__summary,
		.booking-steps__bar {
			display: none;
		}

		.booking-steps__list {
			position: static;
			display: flex;
			flex-wrap: wrap;
			align-items: center;
			gap: var(--space-3);
			width: auto;
			height: auto;
			margin: 0;
			padding: 0;
			overflow: visible;
			clip-path: none;
			list-style: none;
		}
	}

	.step,
	.step__link {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		color: var(--color-text);
	}

	.step__link {
		text-decoration: none;
	}

	.step + .step::before {
		content: '';
		width: 1.5rem;
		border-block-start: var(--border-strong);
		margin-inline-end: var(--space-1);
	}

	.step__disc {
		display: grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		border-radius: var(--radius-pill);
		/* Body font: the display font is only used from 24 px (design-system rule). */
		font-size: var(--text-small);
		font-weight: var(--weight-medium);
	}

	.step__label {
		font-size: var(--text-label);
		font-weight: var(--weight-medium);
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
	}

	.step--done .step__disc {
		background: var(--color-surface-soft);
	}

	.step--done .step__link:hover .step__label {
		text-decoration: underline;
	}

	.step--current .step__disc {
		background: var(--color-action);
		color: var(--color-on-action);
	}

	.step--upcoming .step__disc {
		border: var(--border-strong);
	}

	.step--upcoming .step__label {
		color: var(--color-text-muted);
	}
</style>
