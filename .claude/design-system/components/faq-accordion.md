# FaqAccordion

Up to five questions per service page on a blush surface, built on native `<details>` and
`<summary>` so it works without JavaScript.

File: `src/lib/design-system/components/FaqAccordion.svelte`

## Props (proposal)

```ts
type FaqItem = { question: string; answer: string };

type FaqAccordionProps = {
	title?: string; // default 'Veelgestelde vragen'
	items: FaqItem[]; // 1–5
	openFirst?: boolean; // default false
};
```

## Layout

- `--color-surface-soft` background, padding `--space-6`.
- Title in Label style in `--color-text` (taupe is not readable on blush).
- Each item: `<details>` with a 1 px bottom border in `--color-text-muted`; `<summary>` in body
  size, `--weight-medium`, with a `chevron-down` icon on the right that rotates 180° when open
  (`--duration-base`).
- Answer: body text, `--space-4` bottom margin, two or three sentences.

```css
.faq summary {
	display: flex;
	justify-content: space-between;
	align-items: center;
	gap: var(--space-4);
	padding-block: var(--space-4);
	font-weight: var(--weight-medium);
	cursor: pointer;
	list-style: none;
}

.faq summary::-webkit-details-marker {
	display: none;
}

.faq details[open] summary .icon {
	transform: rotate(180deg);
}
```

## Accessibility

Native `details`/`summary` give keyboard and screen-reader support. Questions are not headings.
Add `FAQPage` structured data only if SEO asks for it.

## Content

Questions in the client's words ("Kom je ook ter plaatse?"); answers concrete and calm, in the
brand voice.
