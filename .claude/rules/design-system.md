---
paths:
  - 'src/**/*.svelte'
  - 'src/**/*.css'
  - 'src/**/content/**'
  - 'src/**/messages*'
---

# Design system

The brand in one line: **calm luxury** — warm ivory space, fine serif headlines, quiet detail. When
unsure, choose more white space and less decoration.

Values live in `src/lib/design-system/tokens.css`. The full reference lives in
`.claude/design-system/`: open the file that matches the task before writing UI code or copy.

| Task                                               | Read in `.claude/design-system/`              |
| -------------------------------------------------- | --------------------------------------------- |
| Colours, contrast                                  | `foundations/color.md`                        |
| Headings, text styles, fonts                       | `foundations/typography.md`                   |
| Spacing, grid, breakpoints, corners, motion, focus | `foundations/layout.md`                       |
| Interface text, labels, errors, emails             | `brand/voice.md`                              |
| Photos, alt text, icons, ornaments, wordmark       | `brand/imagery.md`                            |
| A page                                             | `patterns/pages.md`                           |
| The booking flow                                   | `patterns/booking-flow.md`                    |
| A shared component                                 | `components/<name>.md` (index in `README.md`) |

## Rules for every UI change

- Style with the **semantic** tokens (`--color-*`, `--space-*`, `--text-*`, `--radius-*`,
  `--duration-*`). Raw colour, size or font values, and the `--brand-*` palette, stay inside
  `tokens.css`. A value the tokens lack is a gap: ask, then add a token.
- Text uses only these pairs: `--color-text` on any light surface; `--color-text-muted` and
  `--color-action` on `--color-canvas` only; `--color-text-inverse` on `--color-surface-inverse`
  or `--color-action`. Champagne and Dusty rose are decoration on light surfaces.
- One primary button per view. Labels come from `brand/voice.md`.
- Display font (Cormorant Garamond) only at 24 px and up; uppercase only in the Label and CTA styles.
- Every interactive element shows the focus ring (`--focus-ring`, `--focus-offset`) and is at least
  24 × 24 px; buttons and inputs use `--control-height`.
- Reuse the components in `src/lib/design-system/components/`; a new shared component is proposed in
  chat first.
- Interface copy is Dutch (nl-BE) with "je/jouw", in the feature's messages module.
