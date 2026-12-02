# FormField

Label, optional hint, control and error message for the booking and contact forms.

Files: `src/lib/design-system/components/FormField.svelte` (wrapper), `TextInput.svelte`,
`TextArea.svelte`, `Select.svelte`, `Checkbox.svelte`, `RadioGroup.svelte`.

## Anatomy

```
Gewenste look of project          ← label (14 px, --weight-medium); "(optioneel)" when not required
Vertel ons wat je in gedachten hebt.   ← hint (14 px, --color-text-muted)
┌──────────────────────────────┐  ← control
└──────────────────────────────┘
Vertel ons iets meer over de look die je zoekt.   ← error (14 px, --color-error)
```

## Props (proposal)

```ts
type FormFieldProps = {
	id: string;
	label: string;
	hint?: string;
	error?: string; // from the server action's validation result
	required?: boolean; // default true; optional fields show '(optioneel)'
	children: Snippet<[{ describedBy: string; invalid: boolean }]>;
};
```

The wrapper renders label, hint and error and passes `describedBy` (hint and error ids) and
`invalid` to the control snippet.

## Reference CSS

```css
.field {
	display: grid;
	gap: var(--space-2);
}

.field__label {
	font-size: var(--text-small);
	font-weight: var(--weight-medium);
}

.field__hint {
	margin: 0;
	font-size: var(--text-small);
	color: var(--color-text-muted);
}

.field__control {
	min-height: var(--control-height);
	padding-inline: var(--space-4);
	border: var(--border-strong);
	border-radius: var(--radius-sm);
	background: var(--color-canvas);
	color: var(--color-text);
	font: inherit;
}

textarea.field__control {
	min-height: 7rem;
	padding-block: var(--space-3);
	resize: vertical;
}

.field__control[aria-invalid='true'] {
	border: 2px solid var(--color-error);
}

.field__error {
	margin: 0;
	font-size: var(--text-small);
	color: var(--color-error);
}
```

Checkbox and radio: native inputs at 20 × 20 px with `accent-color: var(--color-action)`, label to
the right, whole label clickable. Fields stack with `--space-5` between them; two short fields
(name, phone) may share a row from 640 px.

## Accessibility

- A visible `<label for>` on every control; placeholders are never the label.
- Hint and error linked with `aria-describedby`; invalid controls get `aria-invalid="true"`.
- Errors are written instructions (`brand/voice.md`), never colour alone.
- Correct `type`, `autocomplete` and `inputmode`: `name`, `email`, `tel`.
- Groups of radios or checkboxes in a `<fieldset>` with a `<legend>`.
- After a failed submit, focus moves to the error summary at the top of the form.

## Privacy consent

Every form with personal data ends with the required consent checkbox: "Ik ga akkoord dat
MAQUILLARTY mijn gegevens gebruikt om mijn aanvraag te behandelen. Lees de privacyverklaring."
with a link to `/privacy` (PRIV-02).
