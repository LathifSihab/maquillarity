import { describe, expect, it } from 'vitest';
import { nextFocusIndex } from './focus-cycle.js';

describe('nextFocusIndex', () => {
	it('moves forward', () => {
		expect(nextFocusIndex({ current: 0, count: 3, backwards: false })).toBe(1);
	});

	it('wraps from the last element to the first', () => {
		expect(nextFocusIndex({ current: 2, count: 3, backwards: false })).toBe(0);
	});

	it('wraps backwards from the first element to the last', () => {
		expect(nextFocusIndex({ current: 0, count: 3, backwards: true })).toBe(2);
	});

	it('starts at the first element when focus is outside the cycle', () => {
		expect(nextFocusIndex({ current: -1, count: 3, backwards: false })).toBe(0);
		expect(nextFocusIndex({ current: -1, count: 3, backwards: true })).toBe(2);
	});
});
