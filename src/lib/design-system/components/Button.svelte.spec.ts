import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Button from './Button.svelte';
import { testPath, textSnippet } from './test-helpers.js';

describe('Button', () => {
	it('is a link when it has an href', async () => {
		const screen = await render(Button, {
			href: testPath('/contact'),
			children: textSnippet('Contact')
		});

		await expect
			.element(screen.getByRole('link', { name: 'Contact' }))
			.toHaveAttribute('href', '/contact');
	});

	it('is a button of type button by default', async () => {
		const screen = await render(Button, { children: textSnippet('Verder') });

		await expect
			.element(screen.getByRole('button', { name: 'Verder' }))
			.toHaveAttribute('type', 'button');
	});

	it('shows the pending label and marks itself unavailable while submitting', async () => {
		const screen = await render(Button, {
			type: 'submit',
			pending: true,
			children: textSnippet('Verstuur')
		});
		const button = screen.getByRole('button');

		await expect.element(button).toHaveTextContent('Bezig met versturen…');
		await expect.element(button).toHaveAttribute('aria-disabled', 'true');
	});
});
