/**
 * The brand line-icon set, copied from the reference files in ./icons/ (24 px grid, 1.5 px
 * stroke). Adding an icon means adding its shapes here (.claude/design-system/components/icon.md).
 */
export type IconShape = { tag: 'path' | 'circle' | 'ellipse' | 'rect'; attributes: object };

const path = (d: string): IconShape => ({ tag: 'path', attributes: { d } });

export const ICONS = {
	'makeup-brush': [
		path('M4 20l5.8-5.8'),
		path('M9.2 12.8l2 2 1.4-1.4-2-2z'),
		path('M11.4 11.6c.9-4 4.3-7.2 9.1-8.1-.9 4.8-4.1 8.2-8.1 9.1')
	],
	mirror: [
		{ tag: 'ellipse', attributes: { cx: 12, cy: 8.5, rx: 5.5, ry: 6 } },
		path('M12 14.5V21M10 21h4'),
		path('M9.2 7.2a3 3 0 0 1 2-2.1')
	],
	glow: [
		{ tag: 'circle', attributes: { cx: 12, cy: 12, r: 3.25 } },
		{ tag: 'circle', attributes: { cx: 12, cy: 12, r: 8, 'stroke-dasharray': '5 2.4' } }
	],
	calendar: [
		{ tag: 'rect', attributes: { x: 3.5, y: 5, width: 17, height: 15.5, rx: 1.5 } },
		path('M3.5 10h17M8 3v4M16 3v4')
	],
	location: [
		path('M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z'),
		{ tag: 'circle', attributes: { cx: 12, cy: 10, r: 2.25 } }
	],
	message: [
		path(
			'M4.5 5h15a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 3.5V17h-1A1.5 1.5 0 0 1 3 15.5v-9A1.5 1.5 0 0 1 4.5 5z'
		)
	],
	'arrow-right': [path('M4 12h16M14 6l6 6-6 6')],
	'chevron-down': [path('M6 9l6 6 6-6')],
	menu: [path('M4 8h16M4 16h16')],
	close: [path('M6 6l12 12M18 6L6 18')]
} satisfies Record<string, IconShape[]>;

export type IconName = keyof typeof ICONS;
