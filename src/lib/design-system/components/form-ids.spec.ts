import { describe, expect, it } from 'vitest';
import { describedBy } from './form-ids.js';

describe('describedBy', () => {
	it('is empty without hint or error', () => {
		expect(describedBy('email', {})).toBe('');
	});

	it('lists the hint before the error', () => {
		expect(describedBy('email', { hint: 'Tip', error: 'Fout' })).toBe('email-hint email-error');
	});

	it('lists only the parts that are present', () => {
		expect(describedBy('email', { error: 'Fout' })).toBe('email-error');
	});
});
