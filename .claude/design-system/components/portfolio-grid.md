# PortfolioGrid

A grid of portfolio items with captions. Used on the portfolio page, the homepage preview and the
visual block of each service page.

File: `src/lib/design-system/components/PortfolioGrid.svelte`

## Props (proposal)

```ts
type PortfolioItem = {
	src: string; // base path; the component builds srcset
	alt: string; // Dutch, describes look and context
	look: string; // e.g. 'Soft Glam'
	credit: string; // e.g. 'MAQUILLARTY Studio'
	width: number;
	height: number;
};

type PortfolioGridProps = {
	items: PortfolioItem[];
	layout?: 'full' | 'preview' | 'service'; // default 'full'
	eager?: number; // items loaded eagerly (above the fold), default 0
};
```

Only items with recorded consent reach the component (PORT-02); filtering happens in the
portfolio feature, not here.

## Layouts

| Layout    | Grid                                                                                        |
| --------- | ------------------------------------------------------------------------------------------- |
| `full`    | 2 columns → 3 at 1024 px; all items 4:5                                                     |
| `preview` | 5 items: on desktop one large item (spans 2 rows) and four small; on mobile a 2-column grid |
| `service` | 3–6 items in 2 → 3 columns                                                                  |

Gap `--space-4` → `--space-6`. Images `object-fit: cover`, `--radius-none`, placeholder
background `--color-surface-base`.

## Item

```html
<figure class="portfolio-item">
	<img
		src="…"
		srcset="…"
		sizes="(min-width: 1024px) 33vw, 50vw"
		alt="…"
		loading="lazy"
		width="…"
		height="…"
	/>
	<figcaption>Makeup look: Soft Glam · Fotografie: MAQUILLARTY Studio</figcaption>
</figure>
```

Caption in Label style, `--color-text-muted`, `--space-2` above. No hover zoom; at most a
`--duration-base` opacity change.

## Accessibility

Captions are real text in `<figcaption>`. No lightbox in the first version; if one is added later,
it must trap focus, close on Escape and return focus.
