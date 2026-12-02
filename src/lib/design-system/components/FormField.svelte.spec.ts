import { createRawSnippet } from 'svelte';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import FormField from './FormField.svelte';

const nameInput = createRawSnippet<[{ describedBy: string; invalid: boolean }]>((control) => ({
	render: () =>
		`<input id="name" aria-describedby="${control().describedBy}" aria-invalid="${control().invalid}" />`
}));

describe('FormField', () => {
	it('labels the control', async () => {
		const screen = await render(FormField, { id: 'name', label: 'Naam', children: nameInput });

		await expect.element(screen.getByLabelText('Naam')).toBeInTheDocument();
	});

	it('links the hint and the error to the control and marks it invalid', async () => {
		const screen = await render(FormField, {
			id: 'name',
			label: 'Naam',
			hint: 'Zoals op je identiteitskaart.',
			error: 'Vul je naam in.',
			children: nameInput
		});
		const input = screen.getByLabelText('Naam');

		await expect.element(input).toHaveAttribute('aria-describedby', 'name-hint name-error');
		await expect.element(input).toHaveAttribute('aria-invalid', 'true');
		await expect.element(screen.getByText('Vul je naam in.')).toHaveAttribute('id', 'name-error');
	});

	it('marks optional fields in the label', async () => {
		const screen = await render(FormField, {
			id: 'name',
			label: 'Naam',
			required: false,
			children: nameInput
		});

		await expect.element(screen.getByText('(optioneel)')).toBeInTheDocument();
	});
});
