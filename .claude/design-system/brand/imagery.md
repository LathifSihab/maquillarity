# Imagery, graphics, icons and wordmark

## Photography

Images breathe craftsmanship, elegance and authenticity: soft skin textures, refined details and
human expression.

| Aspect      | Direction                                                        |
| ----------- | ---------------------------------------------------------------- |
| Light       | Warm and diffuse; natural or controlled daylight                 |
| Framing     | Close-up to medium; faces, hands, tools and brush strokes        |
| Composition | Calm, with negative space and natural lines                      |
| Skin        | Real texture, warm natural tones, subtle sheen                   |
| Mood        | Human expression and emotion; sophisticated beauty and editorial |

| Yes                                | No                                              |
| ---------------------------------- | ----------------------------------------------- |
| Sophisticated beauty and editorial | Generic salon stock and clichés                 |
| Warm, natural skin tones           | Heavy retouching or filters                     |
| Close-ups and detail shots         | Heavy glitter or loud effects                   |
| Hands, tools and brush strokes     | Dark, dramatic palettes; harsh artificial light |
| Calm compositions with white space | Busy props, cluttered sets                      |
| Subtle sheen                       | Too glossy, plastic look                        |
| Human expression                   | Childish pink, cliché romance                   |

Professional services (SFX & Grime, Commercial, Film & TV, Face & Body Art) may show bolder
transformations; keep the same light, calm framing and warm grade.

### In the interface

- Crops: 4:5 portrait for portfolio and cards, 3:2 landscape for wide blocks, arch top
  (`--radius-arch`) for the hero and the "Mijn verhaal" portrait.
- Placeholder while loading: `--color-surface-base`, no spinner.
- Serve responsive sizes (`srcset`, `sizes`) in AVIF/WebP with a JPEG fallback; lazy-load below the
  fold; set `width` and `height` to avoid layout shift.
- Never put text directly on a photo; use a solid panel beside or below it.
- Every image needs the consent of the person pictured before it is published (PORT-02).

### Alt text

Dutch, describing look and context in one sentence, without "afbeelding van":
"Bruid met zachte glow-makeup en losse krullen bij daglicht." Decorative images get `alt=""`.

## Graphic elements

Elements give structure and rhythm, never decorative noise.

- **Line motif**: a fine line inspired by brush and contour lines, in `--color-accent`, 1 px. At most
  one per section, as a divider or to frame a heading.
- **Hairline rules**: `--border-hairline` between blocks; the section number sits on a champagne rule.
- **Arches**: the signature shape, in images and occasional decorative shapes
  (`--color-accent-warm`, `--color-surface-soft`).
- **Textures**: natural — paper, skin, silk, stone — only inside photography, never as CSS patterns.
- Off-brand: glitter, sparkles, emoji, sticker-like labels, busy patterns, floating doodles,
  gradients, drop shadows on text.

## Icons

Thin line icons in `src/lib/design-system/icons/`: 24 px grid, 1.5 px stroke, round caps and
joins, `stroke="currentColor"` so they take the text colour. Use them through the Icon component
(`components/icon.md`).

| Icon            | Meaning                                                        |
| --------------- | -------------------------------------------------------------- |
| `makeup-brush`  | Makeup, craftsmanship                                          |
| `mirror`        | Bridal Makeup & Hair, personal beauty                          |
| `glow`          | Transformation, SFX & Grime (sparkle-free: never add sparkles) |
| `calendar`      | Dates, booking, availability                                   |
| `location`      | Studio or on-location information                              |
| `message`       | Contact, "Bespreek jouw look"                                  |
| `arrow-right`   | Text buttons and "Bekijk …" links                              |
| `chevron-down`  | FAQ accordion                                                  |
| `menu`, `close` | Mobile menu                                                    |

A new icon follows the same grid and stroke; propose it in chat first. No icon fonts or icon
libraries.

## Wordmark

The final wordmark, logo variants, favicon and minimum size are open (OP-15). Until they exist:

- Wordmark: "MAQUILLARTY" as text in `--font-display`, uppercase, letter-spacing 0.18em, linked
  to `/` with the accessible name "MAQUILLARTY, naar de homepage".
- Favicon: an "M" monogram in the display font on Warm ivory.
- Clear space: at least the height of the "M" on all sides.
- Place on `--color-canvas` or `--color-surface-inverse`, never over a photo.
- No stretching, rotating, outlines, shadows, glow or recolouring outside espresso and ivory.

Keep the wordmark in one component, `Wordmark.svelte` (see `components/site-header.md`), used by
SiteHeader and SiteFooter, so the final logo replaces it in one place.
