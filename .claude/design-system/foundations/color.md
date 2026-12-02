# Color

Soft, refined and timeless: warm neutrals with a touch of blush and rose. Values live in
`src/lib/design-system/tokens.css`.

## Brand palette

Referenced only inside `tokens.css`. The ratio is the brandbook's visual guide for any page or
composition, not a hard rule.

| Token                   | Hex       | Name          | Share | Role                                   |
| ----------------------- | --------- | ------------- | ----- | -------------------------------------- |
| `--brand-warm-ivory`    | `#FAF7F4` | Warm ivory    | 55%   | Canvas, the default ground             |
| `--brand-nude-beige`    | `#D8C5B5` | Nude beige    | 18%   | Skin and paper base, soft blocks       |
| `--brand-soft-blush`    | `#EBC9CC` | Soft blush    | 12%   | Soft surfaces, icon discs              |
| `--brand-deep-espresso` | `#332B2A` | Deep espresso | 7%    | Text, footer, dark panels              |
| `--brand-champagne`     | `#D7C2A0` | Champagne     | 4%    | Subtle accent: lines, ornaments        |
| `--brand-warm-taupe`    | `#76665F` | Warm taupe    | 3%    | Secondary text, control borders        |
| `--brand-dusty-rose`    | `#B9858C` | Dusty rose    | 1%    | Warmth: arches, ornaments, shapes      |
| `--brand-rose-deep`     | `#965660` | Rose deep     | —     | Derived for actions (open point OP-10) |

**Rose deep** is not in the brandbook. The brandbook's CTA (light text on Dusty rose) reaches only
3.1:1, below WCAG AA. Rose deep keeps the hue and reaches 5.2:1. It is a proposal until the brand
owner approves it.

## Semantic tokens

Components use only these.

| Token                     | Maps to       | Use for                                                                 |
| ------------------------- | ------------- | ----------------------------------------------------------------------- |
| `--color-canvas`          | Warm ivory    | Page background, cards, inputs                                          |
| `--color-surface-soft`    | Soft blush    | FAQ block, highlighted sections, icon discs, hover of secondary buttons |
| `--color-surface-base`    | Nude beige    | Soft blocks, image placeholders                                         |
| `--color-surface-inverse` | Deep espresso | Footer, CTA panel                                                       |
| `--color-text`            | Deep espresso | Headings and body text on every light surface                           |
| `--color-text-muted`      | Warm taupe    | Secondary text and captions, on canvas only                             |
| `--color-text-inverse`    | Warm ivory    | Text on `--color-surface-inverse` and on `--color-action`               |
| `--color-accent`          | Champagne     | Hairline ornaments, section-number rule, line motif                     |
| `--color-accent-warm`     | Dusty rose    | Arches, ornaments, large decorative shapes                              |
| `--color-action`          | Rose deep     | Primary button fill, text links, current booking step                   |
| `--color-action-hover`    | `#7E4750`     | Hover and pressed state of `--color-action`                             |
| `--color-on-action`       | Warm ivory    | Label on a `--color-action` fill                                        |
| `--color-line`            | Nude beige    | Decorative hairlines and dividers                                       |
| `--color-line-strong`     | Warm taupe    | Borders of inputs and secondary buttons (control boundaries)            |
| `--color-focus`           | Deep espresso | Focus ring                                                              |
| `--color-error`           | `#9B2C2C`     | Error text and invalid-field border                                     |
| `--color-success`         | `#3F6B4A`     | Success text                                                            |

## Contrast

Ratios against each background. **Bold** = passes 4.5:1 (normal text). Large text (24 px and up,
or 18.66 px bold) and non-text UI (control borders, icons, focus) need 3:1.

| Text ↓ / background → | Ivory    | Blush   | Nude    | Champagne | Espresso | Rose deep |
| --------------------- | -------- | ------- | ------- | --------- | -------- | --------- |
| Espresso              | **12.9** | **9.1** | **8.3** | **8.0**   | —        | 2.5       |
| Taupe                 | **5.1**  | 3.6     | 3.3     | 3.2       | 2.5      | —         |
| Rose deep             | **5.2**  | 3.6     | 3.3     | 3.2       | 2.5      | —         |
| Action hover          | **6.8**  | **4.7** | 4.3     | 4.2       | 1.9      | 1.3       |
| Dusty rose            | 2.9      | 2.0     | 1.8     | 1.8       | **4.5**  | 1.8       |
| Champagne             | 1.6      | 1.1     | 1.0     | 1.0       | **8.0**  | 3.2       |
| Ivory                 | —        | 1.4     | 1.6     | 1.6       | **12.9** | **5.2**   |
| Error                 | **7.1**  | **4.9** | **4.5** | 4.3       | 1.8      | 1.4       |
| Success               | **5.8**  | 4.0     | 3.7     | 3.5       | 2.2      | 1.1       |

## Approved pairs

Text uses only these combinations:

| Text                   | On                                            | For                                              |
| ---------------------- | --------------------------------------------- | ------------------------------------------------ |
| `--color-text`         | canvas, surface-soft, surface-base, champagne | All text                                         |
| `--color-text-muted`   | canvas                                        | Secondary text, captions                         |
| `--color-action`       | canvas                                        | Text links, text buttons                         |
| `--color-text-inverse` | surface-inverse, action                       | Text on dark panels, button labels               |
| `--color-accent`       | surface-inverse                               | Label-style eyebrows in the footer and CTA panel |
| `--color-error`        | canvas, surface-soft                          | Error messages                                   |
| `--color-success`      | canvas                                        | Success messages                                 |

On blush or nude surfaces, links use `--color-text` with an underline.

## Rules

- Dusty rose and champagne are decorative on light surfaces: lines, ornaments, arches, icon
  backgrounds. They never carry text there and never carry meaning on their own.
- A colour never carries meaning alone: errors, status and the current step also have text or an icon.
- The palette has no dark theme. Dark areas are sections on `--color-surface-inverse`.
- No gradients, no transparency over photos for text. Text over a photo sits on a solid panel.
- Off-brand: saturated pinks, pure black `#000`, pure white surfaces, neon or metallic effects.
