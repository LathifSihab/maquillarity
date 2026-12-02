# Layout, shape and motion

Values live in `src/lib/design-system/tokens.css`. Mobile first: write the base styles for small
screens, then widen with `min-width` media queries.

## Spacing

4 px base. Use the scale; a value between steps means the layout needs rethinking.

| Token             | Size              | Typical use                                     |
| ----------------- | ----------------- | ----------------------------------------------- |
| `--space-1`       | 4 px              | Icon-to-text gap                                |
| `--space-2`       | 8 px              | Label above a title, tight stacks               |
| `--space-3`       | 12 px             | Form label to control                           |
| `--space-4`       | 16 px             | Default gap, grid gutter on mobile              |
| `--space-5`       | 24 px             | Card padding on mobile, gap between form fields |
| `--space-6`       | 32 px             | Card padding on desktop, button side padding    |
| `--space-7`       | 48 px             | Section heading to its content                  |
| `--space-8`       | 64 px             | Between large blocks within a section           |
| `--space-9`       | 96 px             | Hero padding on desktop                         |
| `--space-10`      | 128 px            | Largest breathing room                          |
| `--space-section` | 64 → 128 px fluid | Vertical padding of every page section          |

## Containers and grid

| Token                | Value      | Use                                |
| -------------------- | ---------- | ---------------------------------- |
| `--container-max`    | 1200 px    | Content width of most sections     |
| `--container-narrow` | 720 px     | Forms, the booking flow, long text |
| `--gutter`           | 20 → 40 px | Side padding of the page           |
| `--measure`          | 65ch       | Maximum line length of body text   |

```css
.container {
	width: min(100% - 2 * var(--gutter), var(--container-max));
	margin-inline: auto;
}
```

Grids use CSS grid with `gap: var(--space-4)` on mobile and `var(--space-6)` from 1024 px. Service
cards: 1 column → 2 at 640 px → 3 at 1024 px. Portfolio: 2 columns → 3 at 1024 px.

## Breakpoints

CSS custom properties do not work in media queries, so these values are written literally. Use
only these.

| Name | Min width | Changes                                                        |
| ---- | --------- | -------------------------------------------------------------- |
| sm   | 640 px    | Two-column cards and form rows                                 |
| lg   | 1024 px   | Full desktop navigation; three-column grids; side-by-side hero |
| xl   | 1280 px   | Fluid sizes reach their maximum                                |

## Shape

| Token           | Value             | Use                                                        |
| --------------- | ----------------- | ---------------------------------------------------------- |
| `--radius-none` | 0                 | Grid images, section blocks, panels                        |
| `--radius-sm`   | 2 px              | Buttons, inputs, cards                                     |
| `--radius-md`   | 4 px              | Dialogs, the mobile menu panel                             |
| `--radius-arch` | `999px 999px 0 0` | Arch-topped hero and portrait images — the signature shape |
| `--radius-pill` | 999 px            | Small icon discs only                                      |

Arches belong to imagery and decorative shapes. Buttons, cards and inputs stay near-square.

## Borders and depth

Borders, not shadows.

- `--border-hairline` (1 px `--color-line`): dividers, card outlines.
- `--border-strong` (1 px `--color-line-strong`): inputs and secondary buttons.
- `--shadow-soft`: only on hover of a clickable card. Nothing else has a shadow.

## Motion

Calm and short. Fade and move a few pixels; nothing bounces, spins, scales up or sparkles.

| Token             | Value  | Use                               |
| ----------------- | ------ | --------------------------------- |
| `--duration-fast` | 150 ms | Colour changes on hover and focus |
| `--duration-base` | 250 ms | Accordions, menu opening, shadows |
| `--duration-slow` | 400 ms | Section fade-in on first view     |
| `--ease-standard` | —      | Everything that changes state     |
| `--ease-out`      | —      | Elements entering the screen      |

`tokens.css` sets every duration to 0 ms under `prefers-reduced-motion: reduce`, so always use the
tokens. No autoplaying carousels or video.

## Focus and targets

```css
:focus-visible {
	outline: var(--focus-ring);
	outline-offset: var(--focus-offset);
}
```

- Every interactive element shows this ring on keyboard focus; never remove it.
- Targets are at least 24 × 24 px; buttons and inputs use `--control-height` (44 px).
- Links inside text are underlined.

## Layers

`--z-header` (sticky header) < `--z-menu` (mobile menu) < `--z-dialog` (dialogs).
