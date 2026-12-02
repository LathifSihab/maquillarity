# Button

Every action and CTA on the site. Uppercase Montserrat, wide tracking, near-square corners.

File: `src/lib/design-system/components/Button.svelte`

## Variants

| Variant     | Look                                                       | Use                                                         |
| ----------- | ---------------------------------------------------------- | ----------------------------------------------------------- |
| `primary`   | `--color-action` fill, `--color-on-action` label           | The one action the view is for. **One per view.**           |
| `secondary` | Transparent, `--border-strong`, `--color-text` label       | Supporting actions: "Bespreek jouw look", "Neem contact op" |
| `text`      | `--color-action` label, underlined, trailing `arrow-right` | Navigation-like actions: "Bekijk volledig portfolio"        |
| `inverse`   | `--color-canvas` fill, `--color-text` label                | The strongest action on `--color-surface-inverse`           |

On `--color-surface-inverse`, a secondary button uses `--color-text-inverse` for label and border.

Sizes: `md` (`--control-height`, default) and `lg` (`--control-height-lg`, hero and closing CTA).

## Props (proposal)

```ts
type ButtonProps = {
	variant?: 'primary' | 'secondary' | 'text' | 'inverse'; // default 'secondary'
	size?: 'md' | 'lg'; // default 'md'
	href?: string; // renders <a> when set, <button> otherwise
	type?: 'button' | 'submit'; // default 'button'
	disabled?: boolean;
	pending?: boolean; // submit in progress: disables and shows pendingLabel
	pendingLabel?: string; // default 'Bezig met versturen…'
	fullWidth?: boolean;
	children: Snippet;
};
```

Navigation is a link (`href`), an action is a `<button>`. Never a `<div>` with a click handler.

## States

| State    | Change                                                                                                     |
| -------- | ---------------------------------------------------------------------------------------------------------- |
| Hover    | primary → `--color-action-hover`; secondary → `--color-surface-soft` fill; text → underline offset shrinks |
| Focus    | `--focus-ring` with `--focus-offset`                                                                       |
| Pending  | Label becomes `pendingLabel`, `aria-disabled="true"`, no spinner                                           |
| Disabled | Avoid; prefer an enabled button with validation. If needed: 50% opacity, `cursor: not-allowed`             |

## Reference CSS

```css
.button {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	gap: var(--space-2);
	min-height: var(--control-height);
	padding-inline: var(--space-6);
	border: 1px solid transparent;
	border-radius: var(--radius-sm);
	font-family: var(--font-body);
	font-size: var(--text-cta);
	font-weight: var(--weight-semibold);
	letter-spacing: var(--tracking-cta);
	line-height: 1.2;
	text-transform: uppercase;
	text-decoration: none;
	cursor: pointer;
	transition: background-color var(--duration-fast) var(--ease-standard);
}

.button--lg {
	min-height: var(--control-height-lg);
}

.button--primary {
	background: var(--color-action);
	color: var(--color-on-action);
}

.button--primary:hover {
	background: var(--color-action-hover);
}

.button--secondary {
	background: transparent;
	border-color: var(--color-line-strong);
	color: var(--color-text);
}

.button--secondary:hover {
	background: var(--color-surface-soft);
}

.button--text {
	padding-inline: 0;
	color: var(--color-action);
	text-decoration: underline;
	text-decoration-thickness: 1px;
	text-underline-offset: 6px;
}

.button--inverse {
	background: var(--color-canvas);
	color: var(--color-text);
}
```

## Content

Labels come from `brand/voice.md`: verb-led, short, no exclamation marks. Primary CTA by segment:
personal → "Beschikbaarheid aanvragen"; professional → "Start een projectaanvraag".

## Related

SVC-02 (CTA logic), A11Y-01, OP-10 (action colour). The brandbook's Dusty rose button fill is
replaced by `--color-action` for contrast.
