# SiteFooter

The footer on every page (NAV-03): espresso surface with the wordmark, navigation, services,
contact details and legal links.

File: `src/lib/design-system/components/SiteFooter.svelte`

## Props (proposal)

```ts
type FooterProps = {
	navigation: NavItem[];
	services: NavItem[]; // all six services
	contact: { email: string; phone: string; address: string }; // OP-16 placeholders until known
	reduced?: boolean; // booking flow: legal links only
};
```

## Layout

- `--color-surface-inverse` background, `--color-text-inverse` text, padding
  `--space-8` `--gutter` `--space-6`.
- Top: Wordmark in ivory and the line "All-round makeup studio · Kortrijk, België" in Label style,
  `--color-accent`.
- Columns (1 → 2 at 640 px → 4 at 1024 px), each with a Label-style heading in `--color-accent`:
  Navigatie · Diensten · Contact (with `message` and `location` icons) · Volg ons (social links,
  when known).
- Bottom row below a 1 px `--color-line-strong` hairline (decorative): "© <year> MAQUILLARTY" ·
  Privacy · Juridische informatie.
- Links in `--color-text-inverse`, underlined on hover and focus.

## Accessibility

`<footer>` with a `<nav aria-label="Footer">`. Contact details in an `<address>` element. Phone and
email are `tel:` and `mailto:` links.
