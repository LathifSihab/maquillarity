# CtaPanel

The closing panel of every service page: "Klaar om te beginnen? Ik help je graag verder." An
espresso surface, a display-font title, one strong action and up to three secondary ones.

File: `src/lib/design-system/components/CtaPanel.svelte`

## Props (proposal)

```ts
type CtaLink = { label: string; href: string };

type CtaPanelProps = {
	title?: string; // default 'Klaar om te beginnen?'
	lead?: string; // default 'Ik help je graag verder.'
	primary: CtaLink;
	secondary?: CtaLink[]; // max 3
};
```

Which links appear follows SVC-02: the service page passes them in from its segment; the panel
holds no business logic.

## Layout

- `--color-surface-inverse` background, `--color-text-inverse` text, padding `--space-7`
  `--space-6`, no radius.
- Title in H2 style (display font); lead in Label style in `--color-accent`.
- Buttons stacked full width with `--space-3` between: primary as Button `inverse` size `lg`,
  the others as Button `secondary` in inverse colours (ivory label and border).
- Next to the FAQ from 1024 px (1/3 width); full width below it on mobile.

The brandbook draws each panel button in a different palette colour. Here they share two styles so
every label stays readable and the hierarchy is clear.

## Accessibility

A `<section aria-labelledby>` pointing to the title. Links, not buttons.
