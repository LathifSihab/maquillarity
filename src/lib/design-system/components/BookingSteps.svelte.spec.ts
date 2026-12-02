import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import BookingSteps from './BookingSteps.svelte';
import { testPath } from './test-helpers.js';

const STEPS = [
	{ label: 'Dienst', href: testPath('/boeken/dienst') },
	{ label: 'Duur', href: testPath('/boeken/duur') },
	{ label: 'Details', href: testPath('/boeken/details') }
];

describe('BookingSteps', () => {
	it('lists every step in a labelled navigation landmark', async () => {
		const screen = await render(BookingSteps, { steps: STEPS, current: 1 });

		await expect
			.element(screen.getByRole('navigation', { name: 'Stappen van je aanvraag' }))
			.toBeInTheDocument();
		expect(screen.getByRole('listitem').elements()).toHaveLength(3);
	});

	it('marks the current step', async () => {
		const { container } = await render(BookingSteps, { steps: STEPS, current: 1 });

		expect(container.querySelector('[aria-current="step"]')?.textContent).toContain('Duur');
	});

	it('links back to done steps only', async () => {
		const screen = await render(BookingSteps, { steps: STEPS, current: 1 });

		await expect.element(screen.getByRole('link', { name: 'Dienst' })).toBeInTheDocument();
		expect(screen.getByRole('link').elements()).toHaveLength(1);
	});
});
