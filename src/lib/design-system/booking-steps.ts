import type { ResolvedPathname } from '$app/types';
import { designSystemMessages } from './messages.js';

/** `href` only for steps the client may go back to (.claude/design-system/components/booking-steps.md). */
export type BookingStep = { label: string; href?: ResolvedPathname };

export type StepState = 'done' | 'current' | 'upcoming';

export type DescribedStep = {
	number: number;
	label: string;
	state: StepState;
	href?: ResolvedPathname;
};

function stateOf(index: number, current: number): StepState {
	if (index < current) return 'done';
	return index === current ? 'current' : 'upcoming';
}

export function describeSteps(steps: BookingStep[], current: number): DescribedStep[] {
	return steps.map((step, index) => {
		const state = stateOf(index, current);
		return {
			number: index + 1,
			label: step.label,
			state,
			href: state === 'done' ? step.href : undefined
		};
	});
}

/** The one-line summary shown below 640 px, e.g. "Stap 3 van 5 · Datum & tijd". */
export function progressLine(steps: BookingStep[], current: number): string {
	const index = Math.min(Math.max(current, 0), steps.length - 1);
	const position = designSystemMessages.bookingSteps.progress(index + 1, steps.length);
	return `${position} · ${steps[index]?.label ?? ''}`;
}
