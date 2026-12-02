import { describe, expect, it } from 'vitest';
import type { ResolvedPathname } from '$app/types';
import { describeSteps, progressLine, type BookingStep } from './booking-steps.js';

/** Test data stands in for paths that the booking feature will resolve. */
const path = (value: string) => value as ResolvedPathname;

const STEPS: BookingStep[] = [
	{ label: 'Dienst', href: path('/boeken/dienst') },
	{ label: 'Duur', href: path('/boeken/duur') },
	{ label: 'Datum & tijd' },
	{ label: 'Details' },
	{ label: 'Bevestiging' }
];

describe('describeSteps', () => {
	it('marks steps before the current one as done, then current, then upcoming', () => {
		const states = describeSteps(STEPS, 2).map((step) => step.state);

		expect(states).toEqual(['done', 'done', 'current', 'upcoming', 'upcoming']);
	});

	it('numbers steps from 1', () => {
		expect(describeSteps(STEPS, 0).map((step) => step.number)).toEqual([1, 2, 3, 4, 5]);
	});

	it('links only done steps that have an href', () => {
		const hrefs = describeSteps(STEPS, 1).map((step) => step.href);

		expect(hrefs).toEqual(['/boeken/dienst', undefined, undefined, undefined, undefined]);
	});
});

describe('progressLine', () => {
	it('names the position, the total and the current label', () => {
		expect(progressLine(STEPS, 2)).toBe('Stap 3 van 5 · Datum & tijd');
	});

	it('clamps a current index outside the list to the nearest step', () => {
		expect(progressLine(STEPS, 9)).toBe('Stap 5 van 5 · Bevestiging');
		expect(progressLine(STEPS, -1)).toBe('Stap 1 van 5 · Dienst');
	});
});
