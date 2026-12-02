<!--
	Grid of portfolio items with captions. Only consented items reach this component (PORT-02):
	the portfolio feature filters them. Spec: .claude/design-system/components/portfolio-grid.md
	Responsive `srcset` waits for the image pipeline decision; `src` is used as given until then.
-->
<script lang="ts">
	import { designSystemMessages } from '../messages.js';

	type PortfolioItem = {
		src: string;
		alt: string;
		look: string;
		credit: string;
		width: number;
		height: number;
	};

	type PortfolioGridProps = {
		items: PortfolioItem[];
		layout?: 'full' | 'preview' | 'service';
		eager?: number;
	};

	let { items, layout = 'full', eager = 0 }: PortfolioGridProps = $props();

	const PREVIEW_COUNT = 5;
	const shown = $derived(layout === 'preview' ? items.slice(0, PREVIEW_COUNT) : items);
</script>

<div class="portfolio-grid portfolio-grid--{layout}">
	{#each shown as item, index (item.src)}
		<figure class="portfolio-item">
			<img
				src={item.src}
				alt={item.alt}
				width={item.width}
				height={item.height}
				sizes="(min-width: 1024px) 33vw, 50vw"
				loading={index < eager ? 'eager' : 'lazy'}
			/>
			<figcaption>{designSystemMessages.portfolio.caption(item.look, item.credit)}</figcaption>
		</figure>
	{/each}
</div>

<style>
	.portfolio-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-4);
	}

	@media (min-width: 1024px) {
		.portfolio-grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
			gap: var(--space-6);
		}

		.portfolio-grid--preview .portfolio-item:first-child {
			grid-row: span 2;
		}

		.portfolio-grid--preview .portfolio-item:first-child img {
			height: 100%;
		}
	}

	.portfolio-item {
		display: grid;
		grid-template-rows: 1fr auto;
		gap: var(--space-2);
		margin: 0;
	}

	img {
		width: 100%;
		aspect-ratio: 4 / 5;
		object-fit: cover;
		border-radius: var(--radius-none);
		background: var(--color-surface-base);
		transition: opacity var(--duration-base) var(--ease-standard);
	}

	img:hover {
		opacity: 0.92;
	}

	figcaption {
		font-size: var(--text-label);
		font-weight: var(--weight-medium);
		letter-spacing: var(--tracking-label);
		line-height: 1.5;
		text-transform: uppercase;
		color: var(--color-text-muted);
	}
</style>
