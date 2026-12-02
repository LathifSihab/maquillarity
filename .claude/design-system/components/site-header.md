# SiteHeader

The header on every page: wordmark left, navigation right, "Contact & Bookings" always visible
(D-05, NAV-01, NAV-02).

Files: `src/lib/design-system/components/SiteHeader.svelte`, `MobileMenu.svelte`,
`Wordmark.svelte`

## Wordmark

`Wordmark.svelte` renders "MAQUILLARTY" in `--font-display`, uppercase, letter-spacing 0.18em,
24 px (20 px below 640 px), as a link to `/` with the accessible name "MAQUILLARTY, naar de
homepage". It is the single place the final logo will replace (OP-15).

## Props (proposal)

```ts
type NavItem = { label: string; href: string };

type SiteHeaderProps = {
	items: NavItem[]; // from the navigation config (OP-06)
	currentPath: string; // marks aria-current="page"
	contactHref?: string; // default '/contact'
};
```

## Layout

| Width     | Content                                                                                                                               |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| ≥ 1024 px | Wordmark · nav links in Label style, gap `--space-5` · primary Button "Contact & Bookings" (compact: 40 px high, `--space-4` padding) |
| < 1024 px | Wordmark · primary Button with visible label "Contact" (accessible name "Contact & Bookings") · menu button with the `menu` icon      |

- Canvas background, `--border-hairline` at the bottom, padding `--space-4` `--gutter`.
- Sticky (`position: sticky; top: 0; z-index: var(--z-header)`); no shrinking animation.
- Current page: `aria-current="page"` and a 1 px `--color-text` underline.

## Mobile menu

- Menu button: `aria-label="Menu"`, `aria-expanded`, `aria-controls` the panel.
- Panel: full-width under the header, canvas background, `--z-menu`; links stacked in H3 style
  (display font) with `--space-4` between them; the service links indented in Label style.
- Opening moves focus to the first link; Escape or the `close` button closes it and returns focus to
  the menu button; Tab stays inside while open; the page behind does not scroll.
- Without JavaScript: the menu button is a link to an anchored nav list in the footer.

## Accessibility

`<header>` with a `<nav aria-label="Hoofdnavigatie">`. A skip link "Naar de inhoud" before the
header, visible on focus.
