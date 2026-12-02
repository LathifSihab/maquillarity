import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Icon from './Icon.svelte';

describe('Icon', () => {
	it('is hidden from assistive technology by default', async () => {
		const { container } = await render(Icon, { name: 'calendar' });
		const svg = container.querySelector('svg');

		expect(svg?.getAttribute('aria-hidden')).toBe('true');
		expect(svg?.getAttribute('role')).toBeNull();
	});

	it('is an image with a name when it has a label', async () => {
		const screen = await render(Icon, { name: 'close', label: 'Sluiten' });

		await expect.element(screen.getByRole('img', { name: 'Sluiten' })).toBeInTheDocument();
	});

	it('draws the shapes of the brand icon at the requested size', async () => {
		const { container } = await render(Icon, { name: 'calendar', size: 16 });
		const svg = container.querySelector('svg');

		expect(svg?.getAttribute('width')).toBe('16');
		expect(svg?.querySelector('rect')).not.toBeNull();
	});
});
