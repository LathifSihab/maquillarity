# ServiceCard

Entry card for one service on the homepage and the services overview: an icon on a blush disc, the
service name in Label style, optionally one line of description.

File: `src/lib/design-system/components/ServiceCard.svelte`

## Props (proposal)

```ts
type ServiceCardProps = {
	name: string; // navigation name, e.g. 'Bridal Makeup & Hair'
	href: string; // '/services/<slug>'
	icon: IconName;
	description?: string; // one line; shown on the services overview, not on the homepage
	headingLevel?: 2 | 3; // default 3
};
```

## Anatomy and CSS

The whole card is one link. Canvas surface, hairline border, centred content.

```css
.service-card {
	display: grid;
	justify-items: center;
	gap: var(--space-4);
	padding: var(--space-6) var(--space-5);
	background: var(--color-canvas);
	border: var(--border-hairline);
	border-radius: var(--radius-sm);
	color: var(--color-text);
	text-align: center;
	text-decoration: none;
	transition: box-shadow var(--duration-base) var(--ease-standard);
}

.service-card:hover {
	box-shadow: var(--shadow-soft);
}

.service-card__disc {
	display: grid;
	place-items: center;
	width: 4rem;
	height: 4rem;
	border-radius: var(--radius-pill);
	background: var(--color-surface-soft);
}

.service-card__name {
	margin: 0;
	font-family: var(--font-body);
	font-size: var(--text-label);
	font-weight: var(--weight-semibold);
	letter-spacing: var(--tracking-label);
	text-transform: uppercase;
}

.service-card__description {
	margin: 0;
	font-size: var(--text-small);
	color: var(--color-text-muted);
}
```

Grid: 1 column → 2 at 640 px → 3 at 1024 px, gap `--space-4` → `--space-6`.

## Icons per service (proposal)

| Service               | Icon                                                                  |
| --------------------- | --------------------------------------------------------------------- |
| Makeup                | `makeup-brush`                                                        |
| Bridal Makeup & Hair  | `mirror`                                                              |
| SFX & Grime           | `glow`                                                                |
| Commercial, Film & TV | Gap: the brand set has no fitting icon (a camera); ask before adding  |
| Face & Body Art       | Gap: the brand set has no fitting icon (a palette); ask before adding |
| Styling Support       | `message`                                                             |

## Accessibility

The name is a heading inside the link; the icon is decorative. Focus ring on the whole card.
