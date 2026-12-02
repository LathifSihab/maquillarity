import { userEvent } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import MobileMenu from './MobileMenu.svelte';
import { testPath } from './test-helpers.js';

const ITEMS = [
	{ label: 'Home', href: testPath('/') },
	{
		label: 'Services',
		href: testPath('/services'),
		children: [{ label: 'Makeup', href: testPath('/services/makeup') }]
	},
	{ label: 'Portfolio', href: testPath('/portfolio') }
];

function renderMenu() {
	return render(MobileMenu, { items: ITEMS, currentPath: '/portfolio' });
}

describe('MobileMenu', () => {
	it('starts closed', async () => {
		const screen = await renderMenu();

		await expect
			.element(screen.getByRole('button', { name: 'Menu' }))
			.toHaveAttribute('aria-expanded', 'false');
		await expect.element(screen.getByRole('link', { name: 'Home' })).not.toBeInTheDocument();
	});

	it('opens and moves focus to the first link', async () => {
		const screen = await renderMenu();

		await screen.getByRole('button', { name: 'Menu' }).click();

		await expect.element(screen.getByRole('link', { name: 'Home' })).toHaveFocus();
		await expect
			.element(screen.getByRole('button', { name: 'Menu' }))
			.toHaveAttribute('aria-expanded', 'true');
	});

	it('closes on Escape and returns focus to the menu button', async () => {
		const screen = await renderMenu();
		const toggle = screen.getByRole('button', { name: 'Menu' });
		await toggle.click();

		await userEvent.keyboard('{Escape}');

		await expect.element(toggle).toHaveAttribute('aria-expanded', 'false');
		await expect.element(toggle).toHaveFocus();
	});

	it('keeps Tab inside the menu while open', async () => {
		const screen = await renderMenu();
		const toggle = screen.getByRole('button', { name: 'Menu' });
		await toggle.click();

		await userEvent.keyboard('{Shift>}{Tab}{/Shift}');
		await expect.element(toggle).toHaveFocus();

		await userEvent.keyboard('{Shift>}{Tab}{/Shift}');
		await expect.element(screen.getByRole('link', { name: 'Portfolio' })).toHaveFocus();
	});

	it('marks the current page', async () => {
		const screen = await renderMenu();
		await screen.getByRole('button', { name: 'Menu' }).click();

		await expect
			.element(screen.getByRole('link', { name: 'Portfolio' }))
			.toHaveAttribute('aria-current', 'page');
	});
});
