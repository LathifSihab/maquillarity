/** Which element in a focus trap receives focus on Tab (or Shift+Tab when `backwards`). */
export function nextFocusIndex(position: {
	current: number;
	count: number;
	backwards: boolean;
}): number {
	const { current, count, backwards } = position;
	if (current < 0) return backwards ? count - 1 : 0;
	return (current + (backwards ? count - 1 : 1)) % count;
}
