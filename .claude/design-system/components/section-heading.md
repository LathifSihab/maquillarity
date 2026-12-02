# SectionHeading

The numbered heading from the brandbook's service-page template: a small number over a champagne
rule, a display-font title and an optional lead line in Label style.

File: `src/lib/design-system/components/SectionHeading.svelte`

## Anatomy

```
 03            ← number: display font, --color-text-muted, champagne rule above (decorative)
 ──
 Voor wie      ← title: h2, H2 style
 VOOR WIE DEZE SERVICE IDEAAL IS…   ← lead (optional): Label style, max two lines
```

Mobile: number above the title. From 640 px: number in a narrow left column, title and lead to the
right.

## Props (proposal)

```ts
type SectionHeadingProps = {
	title: string;
	number?: string; // '01'…'06'; omitted outside service pages
	lead?: string;
	level?: 2 | 3; // default 2
	id?: string; // for aria-labelledby on the section
};
```

## Reference CSS

```css
.section-heading {
	display: grid;
	gap: var(--space-2) var(--space-5);
	margin-block-end: var(--space-7);
	max-width: 40rem;
}

@media (min-width: 640px) {
	.section-heading {
		grid-template-columns: auto 1fr;
	}
}

.section-heading__number {
	padding-block-start: var(--space-3);
	border-block-start: 1px solid var(--color-accent);
	font-family: var(--font-display);
	font-size: var(--text-h3);
	color: var(--color-text-muted);
}

.section-heading__lead {
	grid-column: -2;
	margin: 0;
	font-size: var(--text-label);
	font-weight: var(--weight-medium);
	letter-spacing: var(--tracking-label);
	text-transform: uppercase;
}
```

## Accessibility

The number is decorative (`aria-hidden="true"`); the title is a real heading at the right level.
The section uses `aria-labelledby` pointing to the title's `id`.

## Content

Service-page numbering is fixed: 01 Hero · 02 Visueel blok · 03 Voor wie · 04 Wat je kunt
verwachten · 05 Mogelijkheden · 06 Praktische informatie. Titles in sentence case.
