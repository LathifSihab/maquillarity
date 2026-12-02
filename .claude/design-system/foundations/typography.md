# Typography

Elegant headlines, calm body text: a refined serif for impact, a clean sans for readability.
Values live in `src/lib/design-system/tokens.css`.

## Families

| Token            | Font               | Use                                                 |
| ---------------- | ------------------ | --------------------------------------------------- |
| `--font-display` | Cormorant Garamond | Display, H1–H3, large quotes — only at 24 px and up |
| `--font-body`    | Montserrat         | Body, navigation, labels, forms, buttons, captions  |

The brandbook offers Playfair Display and DM Sans as alternatives; the pair above is the proposal
in open point OP-09.

**Loading.** Self-hosted `.woff2` files in `static/fonts/` with `@font-face` and
`font-display: swap` (no Google Fonts CDN: GDPR, PRIV-06). Faces needed:

| Family             | Weights / styles          |
| ------------------ | ------------------------- |
| Cormorant Garamond | 300, 400, 400 italic, 500 |
| Montserrat         | 400, 500, 600             |

Preload Cormorant Garamond 400 and Montserrat 400 in the root layout. Use the Latin subset; it
covers Dutch accents (ë, é).

## Type scale

Sizes are fluid (`clamp`) between a 375 px and a 1280 px viewport.

| Style   | Token            | Family  | Size (min → max) | Weight | Line height         | Tracking             | Case      |
| ------- | ---------------- | ------- | ---------------- | ------ | ------------------- | -------------------- | --------- |
| Display | `--text-display` | display | 48 → 80 px       | 300    | `--leading-tight`   | `--tracking-display` | Sentence  |
| H1      | `--text-h1`      | display | 40 → 60 px       | 400    | `--leading-tight`   | `--tracking-display` | Sentence  |
| H2      | `--text-h2`      | display | 32 → 44 px       | 400    | `--leading-heading` | normal               | Sentence  |
| H3      | `--text-h3`      | display | 24 → 30 px       | 500    | `--leading-heading` | normal               | Sentence  |
| Lead    | `--text-lead`    | body    | 17 → 20 px       | 400    | `--leading-body`    | normal               | Sentence  |
| Body    | `--text-body`    | body    | 16 px            | 400    | `--leading-body`    | normal               | Sentence  |
| Small   | `--text-small`   | body    | 14 px            | 400    | `--leading-body`    | normal               | Sentence  |
| Label   | `--text-label`   | body    | 12 px            | 500    | 1.5                 | `--tracking-label`   | UPPERCASE |
| CTA     | `--text-cta`     | body    | 13 px            | 600    | 1.2                 | `--tracking-cta`     | UPPERCASE |

## Rules

- One H1 per page; heading levels never skip. The visual style may differ from the level (an `h2`
  can use the H3 style), the level follows the document outline.
- Headings are sentence case. Only the Label and CTA styles are uppercase.
- Italic display is for one emphasised word, as in "Beauty. Artistry. _Transformation._"
- Body text: maximum line length `--measure` (65ch), left-aligned. Centre only short headings and
  card titles.
- Cormorant Garamond below 24 px is hard to read: use the body family there.
- Numbers in section headings ("01", "02") use the display family in `--color-text-muted`.
- Captions use the Label style: "Makeup look: Soft Glam · Fotografie: MAQUILLARTY Studio".
- Off-brand: script fonts, more than two families, all-caps paragraphs, letter-spaced body text,
  underlines for emphasis (underlines mean links).

## Reference CSS

Global base styles for the root stylesheet:

```css
body {
	font-family: var(--font-body);
	font-size: var(--text-body);
	line-height: var(--leading-body);
	color: var(--color-text);
	background: var(--color-canvas);
}

h1,
h2,
h3 {
	font-family: var(--font-display);
	font-weight: var(--weight-regular);
	letter-spacing: var(--tracking-display);
	text-wrap: balance;
}

h1 {
	font-size: var(--text-h1);
	line-height: var(--leading-tight);
}

h2 {
	font-size: var(--text-h2);
	line-height: var(--leading-heading);
}

h3 {
	font-size: var(--text-h3);
	line-height: var(--leading-heading);
	font-weight: var(--weight-medium);
}

p {
	max-width: var(--measure);
}

.label {
	font-size: var(--text-label);
	font-weight: var(--weight-medium);
	letter-spacing: var(--tracking-label);
	text-transform: uppercase;
}
```
