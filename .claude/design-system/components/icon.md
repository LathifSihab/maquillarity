# Icon

Renders one line icon from the brand set (`src/lib/design-system/icons/`).

File: `src/lib/design-system/components/Icon.svelte`

## Props (proposal)

```ts
type IconName =
	| 'makeup-brush'
	| 'mirror'
	| 'glow'
	| 'calendar'
	| 'location'
	| 'message'
	| 'arrow-right'
	| 'chevron-down'
	| 'menu'
	| 'close';

type IconProps = {
	name: IconName;
	size?: 16 | 20 | 24 | 28; // px, default 24 (--icon-size)
	label?: string; // set only when the icon is the sole content of a control
};
```

Import the SVG files as raw strings or inline them in a map keyed by `IconName`, so a typo is a
type error. The union type is the list of available icons; adding an icon means adding the file
and the name.

## Rendering

- `<svg>` with `viewBox="0 0 24 24"`, `stroke="currentColor"`, `fill="none"`,
  `stroke-width="1.5"`, round caps and joins; `width`/`height` from `size`.
- Without `label`: `aria-hidden="true"` and `focusable="false"` (decorative, the default).
- With `label`: `role="img"` and `aria-label={label}`. Prefer giving the label to the surrounding
  button instead.
- Colour comes from the parent's `color`, so icons follow the text colour automatically.

## Use

- Next to text: gap `--space-1` or `--space-2`, vertically centred.
- In an icon disc (ServiceCard): 28 px icon in a 64 px `--color-surface-soft` disc with
  `--radius-pill`.
- Icon meanings: `brand/imagery.md`.
