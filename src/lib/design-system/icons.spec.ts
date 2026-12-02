import { describe, expect, it } from 'vitest';
import { ICON_NAMES, iconShapes, parseIconShapes } from './icons.js';

const SVG_OPEN =
	'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor">';

describe('parseIconShapes', () => {
	it('reads each shape element with its attributes', () => {
		const source = `${SVG_OPEN}<path d="M4 8h16"/><circle cx="12" cy="12" r="3.25"/></svg>`;

		expect(parseIconShapes(source)).toEqual([
			{ tag: 'path', attributes: { d: 'M4 8h16' } },
			{ tag: 'circle', attributes: { cx: '12', cy: '12', r: '3.25' } }
		]);
	});

	it('keeps hyphenated attributes', () => {
		const source = `${SVG_OPEN}<circle r="8" stroke-dasharray="5 2.4"/></svg>`;

		expect(parseIconShapes(source)[0]?.attributes).toEqual({
			r: '8',
			'stroke-dasharray': '5 2.4'
		});
	});

	it('ignores the outer svg element', () => {
		expect(parseIconShapes(`${SVG_OPEN}</svg>`)).toEqual([]);
	});
});

describe('iconShapes', () => {
	it.each(ICON_NAMES)('finds shapes in the brand file for "%s"', (name) => {
		expect(iconShapes(name).length).toBeGreaterThan(0);
	});
});
